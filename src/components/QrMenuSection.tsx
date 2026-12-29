import { useState, useEffect, useMemo } from 'react';
import QRCode from 'qrcode';
import {
  Search,
  Plus,
  Minus,
  QrCode,
  Download,
  ExternalLink,
  X,
  ShoppingBag,
  Trash2,
  UtensilsCrossed,
  Smartphone,
} from 'lucide-react';
import {
  MENU_CATEGORIES,
  MENU_ITEMS,
  RESTAURANT_INFO,
  type MenuCategory,
  type MenuItem,
} from '../data/restaurantData';

const CART_STORAGE_KEY = 'isliyen_qr_menu_cart_v1';

type Lang = 'tr' | 'en';

export default function QrMenuSection() {
  const [lang, setLang] = useState<Lang>('tr');
  const [category, setCategory] = useState<MenuCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [showQrModal, setShowQrModal] = useState(false);
  const [showMobileCart, setShowMobileCart] = useState(false);
  const [previewItem, setPreviewItem] = useState<MenuItem | null>(null);
  const [tableNumber, setTableNumber] = useState('');

  const [cart, setCart] = useState<Record<string, number>>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // ignore storage errors
    }
  }, [cart]);

  const menuUrl = useMemo(() => {
    if (typeof window === 'undefined') return 'https://isliyenbalikevi.com/#qr-menu';
    return `${window.location.origin}${window.location.pathname}#qr-menu`;
  }, []);

  useEffect(() => {
    let active = true;
    QRCode.toDataURL(menuUrl, {
      width: 360,
      margin: 2,
      color: {
        dark: '#0B2239',
        light: '#FFFFFF',
      },
      errorCorrectionLevel: 'M',
    })
      .then((url) => {
        if (active) setQrDataUrl(url);
      })
      .catch(() => {
        if (active) setQrDataUrl('');
      });
    return () => {
      active = false;
    };
  }, [menuUrl]);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      const matchesCat = category === 'all' || item.category === category;
      if (!matchesCat) return false;
      if (!q) return true;
      const haystack = `${item.nameTr} ${item.nameEn} ${item.descTr} ${item.descEn} ${item.tagsTr.join(' ')} ${item.tagsEn.join(' ')}`.toLowerCase();
      return haystack.includes(q);
    });
  }, [category, searchQuery]);

  const updateQty = (id: string, delta: number) => {
    setCart((prev) => {
      const nextQty = (prev[id] || 0) + delta;
      if (nextQty <= 0) {
        const clone = { ...prev };
        delete clone[id];
        return clone;
      }
      return { ...prev, [id]: nextQty };
    });
  };

  const cartItems = useMemo(() => {
    return Object.entries(cart)
      .map(([id, qty]) => {
        const item = MENU_ITEMS.find((m) => m.id === id);
        return item ? { item, qty } : null;
      })
      .filter((entry): entry is { item: MenuItem; qty: number } => Boolean(entry));
  }, [cart]);

  const totalCount = cartItems.reduce((sum, entry) => sum + entry.qty, 0);
  const pricedSubtotal = cartItems.reduce(
    (sum, entry) =>
      sum + (typeof entry.item.price === 'number' ? entry.item.price * entry.qty : 0),
    0
  );
  const marketPricedCount = cartItems.filter(
    (entry) => typeof entry.item.price !== 'number'
  ).length;

  const whatsappOrderUrl = useMemo(() => {
    const lines = cartItems.map(({ item, qty }) => {
      const label = lang === 'tr' ? item.nameTr : item.nameEn;
      const priceLabel =
        item.price === 0
          ? lang === 'tr'
            ? 'İkram'
            : 'Complimentary'
          : typeof item.price === 'number'
          ? `${item.price * qty} TL`
          : lang === 'tr'
          ? 'Tezgâh fiyatı'
          : 'Market price';
      return `- ${qty}x ${label} (${priceLabel})`;
    });
    const header =
      lang === 'tr'
        ? `Merhaba İşliyen Balık Evi, QR menü üzerinden seçim listemi paylaşmak istiyorum${tableNumber ? ` (Masa: ${tableNumber})` : ''}:`
        : `Hello İşliyen Balık Evi, here is my selection from the QR menu${tableNumber ? ` (Table: ${tableNumber})` : ''}:`;
    const footer =
      pricedSubtotal > 0
        ? `\n${lang === 'tr' ? 'Etiketli ürünler toplamı' : 'Listed items subtotal'}: ${pricedSubtotal} TL${
            marketPricedCount > 0
              ? lang === 'tr'
                ? ' (+ tezgâh fiyatlı ürünler)'
                : ' (+ market-priced items)'
              : ''
          }`
        : '';
    return `https://wa.me/${RESTAURANT_INFO.whatsappNumber}?text=${encodeURIComponent(
      `${header}\n${lines.join('\n')}${footer}`
    )}`;
  }, [cartItems, lang, tableNumber, pricedSubtotal, marketPricedCount]);

  const handleDownloadQr = () => {
    if (!qrDataUrl) return;
    const link = document.createElement('a');
    link.href = qrDataUrl;
    link.download = 'isliyen-balik-evi-qr-menu.png';
    link.click();
  };

  const renderCartSummary = () => (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between border-b border-[#0B2239]/10 pb-3">
        <div className="flex items-center gap-2">
          <ShoppingBag className="h-4 w-4 text-[#0E7488]" />
          <h4 className="font-display text-lg font-semibold text-[#0B2239]">
            {lang === 'tr' ? 'Seçim Listem' : 'My Selection'}
          </h4>
        </div>
        {totalCount > 0 && (
          <button
            type="button"
            onClick={() => setCart({})}
            className="inline-flex items-center gap-1 text-xs font-medium text-[#0B2239]/60 transition-colors hover:text-red-700"
          >
            <Trash2 className="h-3.5 w-3.5" />
            {lang === 'tr' ? 'Temizle' : 'Clear'}
          </button>
        )}
      </div>

      {cartItems.length === 0 ? (
        <div className="rounded-lg bg-[#F1F5F8] px-4 py-6 text-center text-sm text-[#0B2239]/65">
          {lang === 'tr'
            ? 'Menüden ürün ekleyerek masanızda garsona gösterebilir veya WhatsApp üzerinden paylaşabilirsiniz.'
            : 'Add items from the menu to show your waiter or send via WhatsApp.'}
        </div>
      ) : (
        <>
          <ul className="max-h-64 space-y-3 overflow-y-auto pr-1">
            {cartItems.map(({ item, qty }) => (
              <li
                key={item.id}
                className="flex items-start justify-between gap-3 border-b border-[#0B2239]/8 pb-2.5 last:border-b-0"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-[#0B2239]">
                    {lang === 'tr' ? item.nameTr : item.nameEn}
                  </p>
                  <p className="text-xs text-[#0B2239]/60 tabular-nums">
                    {item.price === 0
                      ? lang === 'tr'
                        ? 'İkram'
                        : 'Complimentary'
                      : typeof item.price === 'number'
                      ? `${item.price * qty} TL`
                      : lang === 'tr'
                      ? item.unitTr
                      : item.unitEn}
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-1.5 rounded-md border border-[#0B2239]/15 bg-white px-1 py-0.5">
                  <button
                    type="button"
                    onClick={() => updateQty(item.id, -1)}
                    aria-label="Azalt"
                    className="flex h-6 w-6 items-center justify-center rounded text-[#0B2239] hover:bg-[#0B2239]/8"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="min-w-[1.25rem] text-center text-xs font-semibold tabular-nums text-[#0B2239]">
                    {qty}
                  </span>
                  <button
                    type="button"
                    onClick={() => updateQty(item.id, 1)}
                    aria-label="Artır"
                    className="flex h-6 w-6 items-center justify-center rounded text-[#0B2239] hover:bg-[#0B2239]/8"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>
              </li>
            ))}
          </ul>

          <div className="space-y-3 border-t border-[#0B2239]/10 pt-3">
            <input
              type="text"
              value={tableNumber}
              onChange={(e) => setTableNumber(e.target.value)}
              placeholder={
                lang === 'tr'
                  ? 'Masa No veya Paket Notu (isteğe bağlı)'
                  : 'Table No or Takeaway note (optional)'
              }
              className="w-full rounded-lg border border-[#0B2239]/15 bg-white px-3 py-2 text-sm text-[#0B2239] placeholder:text-[#0B2239]/45 focus:border-[#0E7488] focus:outline-none focus:ring-2 focus:ring-[#0E7488]/20"
            />
            <div className="flex items-baseline justify-between text-sm">
              <span className="text-[#0B2239]/70">
                {lang === 'tr' ? 'Etiketli toplam' : 'Listed subtotal'}
              </span>
              <span className="font-semibold text-[#0B2239] tabular-nums">
                {pricedSubtotal > 0
                  ? `${pricedSubtotal} TL`
                  : lang === 'tr'
                  ? 'Tezgâh fiyatı'
                  : 'Market price'}
              </span>
            </div>
            {marketPricedCount > 0 && (
              <p className="text-xs leading-relaxed text-[#0B2239]/60">
                {lang === 'tr'
                  ? `${marketPricedCount} ürün günlük tezgâh fiyatına tabidir; net fiyat masada veya telefonda teyit edilir.`
                  : `${marketPricedCount} item(s) follow daily market pricing; exact totals are confirmed at the table or by phone.`}
              </p>
            )}
            <a
              href={whatsappOrderUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#0B2239] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#133252]"
            >
              {lang === 'tr' ? 'WhatsApp ile Gönder' : 'Send via WhatsApp'}
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        </>
      )}
    </div>
  );

  return (
    <section id="qr-menu" className="border-t border-[#0B2239]/10 bg-[#F1F5F8] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header Row */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#0E7488]">
              {lang === 'tr' ? 'Dijital & Taranabilir QR Menü' : 'Digital & Scannable QR Menu'}
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#0B2239] sm:text-4xl">
              {lang === 'tr'
                ? 'Menüyü inceleyin veya telefonla okutun'
                : 'Explore the menu or scan from your phone'}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#0B2239]/75">
              {lang === 'tr'
                ? 'Günlük balık çeşitleri, ara sıcaklar, şiş tezgâhı ve soğuk mezelerimizi tek ekrandan kontrol edebilir, sipariş öncesi seçim listenizi oluşturabilirsiniz.'
                : 'Browse our daily fresh catch, hot starters, skewer counter, and cold mezes, and prepare your selection right from your table.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            {/* Language Switcher inside workspace toolbar */}
            <div
              role="group"
              aria-label="Menü dili"
              className="flex items-center rounded-lg border border-[#0B2239]/15 bg-white p-1"
            >
              <button
                type="button"
                onClick={() => setLang('tr')}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                  lang === 'tr'
                    ? 'bg-[#0B2239] text-white'
                    : 'text-[#0B2239]/70 hover:text-[#0B2239]'
                }`}
              >
                TR
              </button>
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                  lang === 'en'
                    ? 'bg-[#0B2239] text-white'
                    : 'text-[#0B2239]/70 hover:text-[#0B2239]'
                }`}
              >
                EN
              </button>
            </div>

            <button
              type="button"
              onClick={() => setShowQrModal(true)}
              className="inline-flex items-center gap-2 rounded-lg border border-[#0B2239]/20 bg-white px-4 py-2 text-sm font-semibold text-[#0B2239] transition-colors hover:bg-[#0B2239] hover:text-white whitespace-nowrap shrink-0"
            >
              <QrCode className="h-4 w-4" />
              {lang === 'tr' ? 'QR Kodu Göster' : 'Show QR Code'}
            </button>
          </div>
        </div>

        {/* Filter & Search Toolbar */}
        <div className="mt-8 flex flex-col gap-4 border-y border-[#0B2239]/10 py-4 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="tablist"
            aria-label={lang === 'tr' ? 'Menü kategorileri' : 'Menu categories'}
            className="flex items-center gap-1 overflow-x-auto no-scrollbar pb-1 lg:pb-0"
          >
            {MENU_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={category === cat.id}
                onClick={() => setCategory(cat.id)}
                className={`whitespace-nowrap shrink-0 rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                  category === cat.id
                    ? 'bg-[#0B2239] text-white'
                    : 'text-[#0B2239]/75 hover:bg-white hover:text-[#0B2239]'
                }`}
              >
                {lang === 'tr' ? cat.labelTr : cat.labelEn}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-72 shrink-0">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#0B2239]/45" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                lang === 'tr'
                  ? 'Lezzet ara (ör. levrek, karides, meze)'
                  : 'Search dishes (e.g. sea bass, shrimp)'
              }
              className="w-full rounded-lg border border-[#0B2239]/15 bg-white py-2 pl-9 pr-3 text-sm text-[#0B2239] placeholder:text-[#0B2239]/45 focus:border-[#0E7488] focus:outline-none focus:ring-2 focus:ring-[#0E7488]/20"
            />
          </div>
        </div>

        {/* Main Menu Grid + Sticky Sidebar (QR + Selection List) */}
        <div className="mt-8 grid items-start gap-8 lg:grid-cols-12">
          {/* Menu Items Column */}
          <div className="lg:col-span-8">
            {filteredItems.length === 0 ? (
              <div className="rounded-xl border border-[#0B2239]/10 bg-white px-6 py-12 text-center">
                <UtensilsCrossed className="mx-auto h-8 w-8 text-[#0B2239]/35" />
                <p className="mt-3 font-medium text-[#0B2239]">
                  {lang === 'tr'
                    ? 'Aramanıza uygun ürün bulunamadı.'
                    : 'No dishes matched your search.'}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setCategory('all');
                    setSearchQuery('');
                  }}
                  className="mt-4 rounded-lg bg-[#0B2239] px-4 py-2 text-xs font-semibold text-white hover:bg-[#133252]"
                >
                  {lang === 'tr' ? 'Filtreleri Sıfırla' : 'Reset Filters'}
                </button>
              </div>
            ) : (
              <div className="grid gap-3.5 sm:grid-cols-1">
                {filteredItems.map((item) => {
                  const qty = cart[item.id] || 0;
                  return (
                    <article
                      key={item.id}
                      className="group flex flex-col gap-4 rounded-xl border border-[#0B2239]/10 bg-white p-4 transition-all duration-200 hover:border-[#0E7488]/35 hover:shadow-md hover:shadow-[#0B2239]/5 sm:flex-row sm:items-center sm:justify-between sm:p-5"
                    >
                      <div className="flex flex-1 items-start gap-3.5 sm:gap-4 min-w-0">
                        {item.image && (
                          <button
                            type="button"
                            onClick={() => setPreviewItem(item)}
                            aria-label={`${lang === 'tr' ? item.nameTr : item.nameEn} görselini büyüt`}
                            className="relative h-20 w-24 shrink-0 overflow-hidden rounded-lg bg-[#F1F5F8] ring-1 ring-[#0B2239]/10 transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E7488] sm:h-24 sm:w-32"
                          >
                            <img
                              src={item.image}
                              alt={lang === 'tr' ? item.nameTr : item.nameEn}
                              loading="lazy"
                              referrerPolicy="no-referrer"
                              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                            />
                          </button>
                        )}
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#0E7488]">
                            {(lang === 'tr' ? item.tagsTr : item.tagsEn).map((tag, i) => (
                              <span key={tag} className="inline-flex items-center gap-2">
                                {i > 0 && <span aria-hidden="true">·</span>}
                                <span className="font-medium">{tag}</span>
                              </span>
                            ))}
                          </div>
                          <h3 className="mt-1 font-display text-lg font-semibold text-[#0B2239]">
                            {lang === 'tr' ? item.nameTr : item.nameEn}
                          </h3>
                          <p className="mt-1 text-sm leading-relaxed text-[#0B2239]/72">
                            {lang === 'tr' ? item.descTr : item.descEn}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end sm:justify-start shrink-0">
                        <div className="text-left sm:text-right">
                          <p className="text-base font-semibold text-[#0B2239] tabular-nums">
                            {item.price === 0
                              ? lang === 'tr'
                                ? 'İkram'
                                : 'Free'
                              : typeof item.price === 'number'
                              ? `${item.price} TL`
                              : lang === 'tr'
                              ? 'Günlük Fiyat'
                              : 'Market Price'}
                          </p>
                          <p className="text-[11px] text-[#0B2239]/55">
                            {lang === 'tr' ? item.unitTr : item.unitEn}
                          </p>
                        </div>

                        {qty === 0 ? (
                          <button
                            type="button"
                            onClick={() => updateQty(item.id, 1)}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-[#0B2239]/20 bg-white px-3 py-1.5 text-xs font-semibold text-[#0B2239] transition-colors hover:border-[#0B2239] hover:bg-[#0B2239] hover:text-white whitespace-nowrap shrink-0"
                          >
                            <Plus className="h-3.5 w-3.5" />
                            {lang === 'tr' ? 'Listeye Ekle' : 'Add'}
                          </button>
                        ) : (
                          <div className="flex items-center gap-1.5 rounded-lg bg-[#0B2239] px-1.5 py-1 text-white">
                            <button
                              type="button"
                              onClick={() => updateQty(item.id, -1)}
                              aria-label="Azalt"
                              className="flex h-6 w-6 items-center justify-center rounded hover:bg-white/15"
                            >
                              <Minus className="h-3.5 w-3.5" />
                            </button>
                            <span className="min-w-[1.25rem] text-center text-xs font-semibold tabular-nums">
                              {qty}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateQty(item.id, 1)}
                              aria-label="Artır"
                              className="flex h-6 w-6 items-center justify-center rounded hover:bg-white/15"
                            >
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>
            )}

            <p className="mt-4 text-xs leading-relaxed text-[#0B2239]/60">
              {lang === 'tr'
                ? 'Not: Günlük balık ve mevsimlik deniz ürünlerinin fiyatları tezgâh ağırlığına ve av durumuna göre değişmektedir. Paket servis ve güncel çevrimiçi menü için Yemeksepeti veya telefon hattımızdan bilgi alabilirsiniz.'
                : 'Note: Daily fish and seasonal seafood prices vary by weight and daily catch. Call us or check Yemeksepeti for live delivery menus.'}
            </p>
          </div>

          {/* Right Sidebar: Live Scannable QR Card + Selection Cart */}
          <aside className="hidden space-y-6 lg:sticky lg:top-24 lg:col-span-4 lg:block">
            {/* Scannable QR Code Card */}
            <div className="rounded-xl border border-[#0B2239]/10 bg-white p-6">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#0E7488]">
                <Smartphone className="h-4 w-4" />
                <span>{lang === 'tr' ? 'Masa QR Kodu' : 'Table QR Code'}</span>
              </div>
              <div className="mt-4 flex items-center gap-4">
                <div className="h-28 w-28 shrink-0 overflow-hidden rounded-lg border border-[#0B2239]/12 bg-white p-1.5">
                  {qrDataUrl ? (
                    <img
                      src={qrDataUrl}
                      alt="İşliyen Balık Evi QR Menü Kodu"
                      className="h-full w-full object-contain"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-[#F1F5F8]">
                      <QrCode className="h-8 w-8 text-[#0B2239]/40" />
                    </div>
                  )}
                </div>
                <div className="min-w-0">
                  <h3 className="font-display text-lg font-semibold text-[#0B2239]">
                    {lang === 'tr' ? 'Kamerayla okutun' : 'Scan with camera'}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#0B2239]/70">
                    {lang === 'tr'
                      ? 'Masanızdaki misafirler bu kodu taratarak menüyü kendi telefonundan açabilir.'
                      : 'Guests can scan this code to browse the full menu on their phone.'}
                  </p>
                  <button
                    type="button"
                    onClick={handleDownloadQr}
                    className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B2239] underline underline-offset-4 hover:text-[#0E7488]"
                  >
                    <Download className="h-3.5 w-3.5" />
                    {lang === 'tr' ? 'QR PNG İndir' : 'Download QR PNG'}
                  </button>
                </div>
              </div>
            </div>

            {/* Order Selection Summary */}
            <div className="rounded-xl border border-[#0B2239]/10 bg-white p-6">
              {renderCartSummary()}
            </div>
          </aside>
        </div>

        {/* Mobile Floating Selection Trigger (only visible when items are selected) */}
        {totalCount > 0 && (
          <div className="mt-6 lg:hidden">
            <button
              type="button"
              onClick={() => setShowMobileCart(true)}
              className="flex w-full items-center justify-between rounded-xl bg-[#0B2239] px-5 py-3.5 text-sm font-semibold text-white shadow-sm"
            >
              <span className="inline-flex items-center gap-2">
                <ShoppingBag className="h-4 w-4 text-[#E0983A]" />
                {lang === 'tr'
                  ? `Seçim Listem (${totalCount} ürün)`
                  : `My Selection (${totalCount} items)`}
              </span>
              <span className="tabular-nums">
                {pricedSubtotal > 0 ? `${pricedSubtotal} TL +` : lang === 'tr' ? 'Görüntüle' : 'View'}
              </span>
            </button>
          </div>
        )}
      </div>

      {/* Fullscreen QR Code Modal (great for printing/scanning at table) */}
      {showQrModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="İşliyen Balık Evi QR Menü Kodu"
          onClick={() => setShowQrModal(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#071626]/85 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-sm rounded-2xl bg-white p-8 text-center shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setShowQrModal(false)}
              aria-label="Kapat"
              className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full text-[#0B2239]/60 hover:bg-[#F1F5F8] hover:text-[#0B2239]"
            >
              <X className="h-5 w-5" />
            </button>

            <img
              src={RESTAURANT_INFO.logo}
              alt="İşliyen Balık Evi logosu"
              className="mx-auto h-16 w-16 rounded-full object-cover ring-1 ring-[#0B2239]/15"
              referrerPolicy="no-referrer"
            />
            <h3 className="mt-4 font-display text-2xl font-semibold text-[#0B2239]">
              {RESTAURANT_INFO.name}
            </h3>
            <p className="mt-1 text-sm text-[#0B2239]/70">
              {lang === 'tr' ? 'Dijital QR Menü · Konyaaltı' : 'Digital QR Menu · Konyaaltı'}
            </p>

            <div className="mx-auto mt-6 flex h-56 w-56 items-center justify-center rounded-xl border border-[#0B2239]/12 bg-white p-3">
              {qrDataUrl && (
                <img
                  src={qrDataUrl}
                  alt="İşliyen Balık Evi QR Kodu"
                  className="h-full w-full object-contain"
                />
              )}
            </div>

            <p className="mt-4 text-xs leading-relaxed text-[#0B2239]/65">
              {lang === 'tr'
                ? 'Telefon kameranızı QR koda tutarak güncel menüye anında ulaşabilirsiniz.'
                : 'Point your phone camera at the QR code to open our live menu.'}
            </p>

            <div className="mt-6 flex flex-col gap-2.5">
              <button
                type="button"
                onClick={handleDownloadQr}
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#0B2239] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#133252]"
              >
                <Download className="h-4 w-4" />
                {lang === 'tr' ? 'QR Kartını İndir (PNG)' : 'Download QR Card (PNG)'}
              </button>
              <a
                href={RESTAURANT_INFO.yemeksepetiUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-[#0B2239]/15 px-4 py-2.5 text-sm font-semibold text-[#0B2239] transition-colors hover:bg-[#F1F5F8]"
              >
                {lang === 'tr' ? 'Yemeksepeti Online Sipariş' : 'Order via Yemeksepeti'}
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Dish Photo Preview Lightbox */}
      {previewItem && previewItem.image && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lang === 'tr' ? previewItem.nameTr : previewItem.nameEn}
          onClick={() => setPreviewItem(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#071626]/88 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-xl overflow-hidden rounded-2xl bg-white shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setPreviewItem(null)}
              aria-label="Kapat"
              className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-[#071626]/70 text-white backdrop-blur-sm transition-colors hover:bg-[#071626]"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="aspect-[4/3] w-full bg-[#F1F5F8]">
              <img
                src={previewItem.image}
                alt={lang === 'tr' ? previewItem.nameTr : previewItem.nameEn}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="p-5 sm:p-6">
              <p className="text-xs font-medium text-[#0E7488]">
                {(lang === 'tr' ? previewItem.tagsTr : previewItem.tagsEn).join(' · ')}
              </p>
              <h3 className="mt-1 font-display text-2xl font-semibold text-[#0B2239]">
                {lang === 'tr' ? previewItem.nameTr : previewItem.nameEn}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#0B2239]/75">
                {lang === 'tr' ? previewItem.descTr : previewItem.descEn}
              </p>
              <div className="mt-5 flex items-center justify-between gap-4 border-t border-[#0B2239]/10 pt-4">
                <div>
                  <p className="text-base font-semibold text-[#0B2239] tabular-nums">
                    {previewItem.price === 0
                      ? lang === 'tr'
                        ? 'İkram'
                        : 'Free'
                      : typeof previewItem.price === 'number'
                      ? `${previewItem.price} TL`
                      : lang === 'tr'
                      ? 'Günlük Fiyat'
                      : 'Market Price'}
                  </p>
                  <p className="text-xs text-[#0B2239]/55">
                    {lang === 'tr' ? previewItem.unitTr : previewItem.unitEn}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    updateQty(previewItem.id, 1);
                    setPreviewItem(null);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#0B2239] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#133252]"
                >
                  <Plus className="h-4 w-4" />
                  {lang === 'tr' ? 'Listeye Ekle' : 'Add to List'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Selection Drawer Modal */}
      {showMobileCart && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Seçim listem"
          onClick={() => setShowMobileCart(false)}
          className="fixed inset-0 z-50 flex items-end justify-center bg-[#071626]/75 backdrop-blur-sm lg:hidden"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-t-2xl bg-white p-6 pb-8 shadow-2xl"
          >
            <div className="mb-3 flex justify-end">
              <button
                type="button"
                onClick={() => setShowMobileCart(false)}
                aria-label="Kapat"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#F1F5F8] text-[#0B2239]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            {renderCartSummary()}
          </div>
        </div>
      )}
    </section>
  );
}
