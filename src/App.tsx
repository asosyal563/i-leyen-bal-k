import { useState, useEffect } from 'react';
import { Star, ArrowRight, ArrowUp, Phone, QrCode, CalendarCheck } from 'lucide-react';
import Navbar from './components/Navbar';
import QrMenuSection from './components/QrMenuSection';
import GallerySection from './components/GallerySection';
import ReservationSection from './components/ReservationSection';
import {
  RESTAURANT_INFO,
  VENUE_HIGHLIGHTS,
  REVIEW_HIGHLIGHTS,
} from './data/restaurantData';

const SIGNATURE_SHOWCASE = [
  {
    name: 'Somon Izgara',
    note: 'Roka · Köz Limon',
    image: '/src/assets/images/menu_somon_izgara_1798565667300.jpg',
    alt: 'Közde ızgara edilmiş kalın dilim somon ve roka tabağı',
  },
  {
    name: 'Barbun Tava',
    note: 'Mısır Unu · Çıtır Tava',
    image: '/src/assets/images/menu_barbun_tava_1798565668346.jpg',
    alt: 'Altın sarısı kızartılmış barbun tava ve limon',
  },
  {
    name: 'Karides Tava',
    note: 'Bakır Tava · Tereyağlı',
    image: '/src/assets/images/menu_karides_tava_1798565670425.jpg',
    alt: 'Bakır tavada tereyağlı sarımsaklı karides tava',
  },
  {
    name: 'Balık Çorbası',
    note: 'Taze Dereotu · Sıcak',
    image: '/src/assets/images/menu_balik_corbasi_1798565672473.jpg',
    alt: 'Taze dereotlu ve kızarmış ekmekli sıcak balık çorbası',
  },
];

export default function App() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowScrollTop(window.scrollY > 480);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <div id="top" className="min-h-screen bg-[#F8FAFC] text-[#0B2239] pb-16 md:pb-0">
      <Navbar />

      <main>
        {/* HERO SECTION */}
        <section className="relative overflow-hidden bg-white">
          <div className="mx-auto max-w-7xl px-4 pb-12 pt-10 sm:px-6 sm:pb-16 sm:pt-14 lg:px-8 lg:pb-20 lg:pt-16">
            <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
              {/* Left Copy Column */}
              <div className="flex flex-col justify-center lg:col-span-5">
                <p className="text-sm font-medium text-[#0E7488]">
                  {RESTAURANT_INFO.shortLocation}
                </p>

                <h1 className="mt-4 font-display text-[clamp(2.25rem,4vw,3.65rem)] font-semibold leading-[1.08] tracking-tight text-[#0B2239]">
                  Akdeniz&apos;in taze lezzeti, Konyaaltı&apos;nın sofrası.
                </h1>

                <p className="mt-5 max-w-lg text-base leading-relaxed text-[#0B2239]/75 sm:text-lg">
                  Altınkum Atatürk Bulvarı&apos;nda her gün taze seçilen ızgara ve tava
                  balıklar, taş güveçte karides, kalamar, zengin meze vitrini ve üst kat
                  VIP salon ile hizmet veriyoruz.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <a
                    href="#rezervasyon"
                    className="inline-flex items-center justify-center rounded-lg bg-[#0B2239] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#133252] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E0983A] focus-visible:ring-offset-2"
                  >
                    Rezervasyon Yap
                  </a>
                  <a
                    href="#qr-menu"
                    className="inline-flex items-center gap-1.5 px-2 py-2 text-sm font-semibold text-[#0B2239] underline-offset-8 transition-colors hover:text-[#0E7488] hover:underline whitespace-nowrap"
                  >
                    QR Menüyü İncele
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </div>

              {/* Right Dominant Visual Column */}
              <div className="lg:col-span-7">
                <div className="relative h-full min-h-[280px] overflow-hidden rounded-2xl bg-[#0B2239] sm:min-h-[380px] lg:min-h-[460px]">
                  <img
                    src="/assets/processed/hero-feast.webp"
                    alt="İşliyen Balık Evi turkuaz masa üzerinde meze ve balık sofrası"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071626]/65 via-transparent to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 text-white sm:p-6">
                    <div>
                      <p className="text-xs font-medium text-white/80">
                        Günlük Tezgâh · Izgara &amp; Meze
                      </p>
                      <p className="mt-0.5 font-display text-lg font-medium sm:text-xl">
                        Yemek sonrası sıcak çay, kahve ve tatlı ikramı
                      </p>
                    </div>
                    <img
                      src={RESTAURANT_INFO.logo}
                      alt=""
                      aria-hidden="true"
                      className="hidden h-12 w-12 shrink-0 rounded-full object-cover ring-2 ring-white/80 sm:block"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* 4-Column Full-Width Key Info Strip */}
            <div className="mt-10 grid grid-cols-2 gap-6 border-t border-[#0B2239]/12 pt-8 lg:mt-14 lg:grid-cols-4">
              <div>
                <p className="text-xs font-medium text-[#0B2239]/60">Google Puanı</p>
                <p className="mt-1 flex items-center gap-1.5 font-display text-2xl font-semibold text-[#0B2239] tabular-nums">
                  <Star className="h-5 w-5 fill-[#E0983A] text-[#E0983A]" />
                  {RESTAURANT_INFO.rating} / 5
                </p>
                <p className="mt-0.5 text-xs text-[#0B2239]/65 tabular-nums">
                  {RESTAURANT_INFO.reviewCount} doğrulanmış yorum
                </p>
              </div>
              <div>
                <p className="text-xs font-medium text-[#0B2239]/60">Çalışma Saatleri</p>
                <p className="mt-1 font-display text-2xl font-semibold text-[#0B2239] tabular-nums">
                  11:00 – 00:30
                </p>
                <p className="mt-0.5 text-xs text-[#0B2239]/65">Haftanın her günü açık</p>
              </div>
              <div>
                <p className="text-xs font-medium text-[#0B2239]/60">Konum</p>
                <p className="mt-1 font-display text-2xl font-semibold text-[#0B2239]">
                  Altınkum
                </p>
                <p className="mt-0.5 text-xs text-[#0B2239]/65">
                  Atatürk Blv. No:163, Konyaaltı
                </p>
              </div>
              <div>
                <p className="text-xs font-medium text-[#0B2239]/60">Rezervasyon Hattı</p>
                <a
                  href={`tel:${RESTAURANT_INFO.primaryPhoneTel}`}
                  className="mt-1 block font-display text-2xl font-semibold text-[#0B2239] transition-colors hover:text-[#0E7488] tabular-nums"
                >
                  {RESTAURANT_INFO.primaryPhone}
                </a>
                <p className="mt-0.5 text-xs text-[#0B2239]/65">
                  Salon · Paket · Üst Kat VIP
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CULINARY STORY / 01-03 HIGHLIGHTS */}
        <section
          id="hikayemiz"
          className="border-t border-[#0B2239]/10 bg-[#F8FAFC] py-20 sm:py-24"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#0E7488]">
                İşliyen Balık Evi Deneyimi
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#0B2239] sm:text-4xl">
                Tezgâhtan masaya tazelik ve özen
              </h2>
            </div>

            <div className="mt-12 space-y-16">
              {VENUE_HIGHLIGHTS.map((item, idx) => {
                const reverse = idx % 2 === 1;
                return (
                  <article
                    key={item.id}
                    className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12"
                  >
                    <div
                      className={`lg:col-span-6 ${reverse ? 'lg:order-2' : ''}`}
                    >
                      <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-[#F1F5F8]">
                        <img
                          src={item.image}
                          alt={item.alt}
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.02]"
                        />
                      </div>
                    </div>
                    <div
                      className={`lg:col-span-6 ${reverse ? 'lg:order-1' : ''}`}
                    >
                      <p className="text-xs font-semibold text-[#E0983A] tabular-nums">
                        {item.number}. {item.subtitle}
                      </p>
                      <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#0B2239] sm:text-3xl">
                        {item.title}
                      </h3>
                      <p className="mt-4 max-w-xl text-base leading-relaxed text-[#0B2239]/75">
                        {item.description}
                      </p>
                      <div className="mt-6">
                        <a
                          href="#qr-menu"
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B2239] underline-offset-8 transition-colors hover:text-[#0E7488] hover:underline"
                        >
                          İlgili menü çeşitlerini gör
                          <ArrowRight className="h-4 w-4" />
                        </a>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* 4-Card Signature Dish Strip */}
            <div className="mt-20 border-t border-[#0B2239]/10 pt-14">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                  <p className="text-sm font-medium text-[#0E7488]">
                    Öne Çıkan Tabaklar
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-semibold tracking-tight text-[#0B2239] sm:text-3xl">
                    Misafirlerin en çok tercih ettiği lezzetler
                  </h3>
                </div>
                <a
                  href="#qr-menu"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B2239] underline-offset-8 transition-colors hover:text-[#0E7488] hover:underline whitespace-nowrap"
                >
                  Tüm 25 çeşidi incele
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>

              <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {SIGNATURE_SHOWCASE.map((dish) => (
                  <a
                    key={dish.name}
                    href="#qr-menu"
                    className="group overflow-hidden rounded-2xl border border-[#0B2239]/10 bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0E7488]/35 hover:shadow-lg hover:shadow-[#0B2239]/8"
                  >
                    <div className="aspect-[4/3] overflow-hidden bg-[#F1F5F8]">
                      <img
                        src={dish.image}
                        alt={dish.alt}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-4">
                      <p className="text-xs text-[#0E7488] font-medium">
                        {dish.note}
                      </p>
                      <h4 className="mt-1 font-display text-lg font-semibold text-[#0B2239]">
                        {dish.name}
                      </h4>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* INTERACTIVE QR MENU SECTION */}
        <QrMenuSection />

        {/* VIP SALON & BALIK MARKET SECTION */}
        <section
          id="vip-salon"
          className="border-t border-[#0B2239]/10 bg-[#0B2239] py-20 text-white sm:py-24"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="flex flex-col justify-center lg:col-span-5">
                <p className="text-sm font-medium text-[#E0983A]">
                  Mekân &amp; İmkânlar
                </p>
                <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
                  Üst kat VIP bölüm ve grup masaları
                </h2>
                <p className="mt-4 text-base leading-relaxed text-white/80">
                  Aile kutlamaları, iş yemekleri ve kalabalık toplantılar için özel
                  dekore edilmiş üst kat salonumuzda rahat ve ferah bir ağırlama
                  sunuyoruz.
                </p>

                <dl className="mt-8 space-y-5 border-t border-white/15 pt-6">
                  <div>
                    <dt className="text-sm font-semibold text-white">
                      Altınkum–Liman Balık Market Bağlantısı
                    </dt>
                    <dd className="mt-1 text-sm leading-relaxed text-white/72">
                      Restoranımız bölgedeki çiğ balık market şubeleriyle doğrudan
                      bağlantılı çalıştığı için günlük taze ürün çeşitliliği ve hızlı
                      tedarik avantajı sağlar.
                    </dd>
                  </div>
                  <div>
                    <dt className="text-sm font-semibold text-white">
                      Paket Servis &amp; Çevrimiçi Sipariş
                    </dt>
                    <dd className="mt-1 text-sm leading-relaxed text-white/72">
                      Evde veya ofiste aynı tazelik için telefonla sipariş verebilir ya
                      da Yemeksepeti üzerinden güncel teslimat menümüze ulaşabilirsiniz.
                    </dd>
                  </div>
                </dl>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <a
                    href="#rezervasyon"
                    className="inline-flex items-center justify-center rounded-lg bg-[#E0983A] px-5 py-3 text-sm font-semibold text-[#071626] transition-colors hover:bg-[#c47e21] hover:text-white whitespace-nowrap"
                  >
                    VIP &amp; Grup Rezervasyonu
                  </a>
                  <a
                    href={RESTAURANT_INFO.yemeksepetiUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-semibold text-white underline underline-offset-8 transition-colors hover:text-[#E0983A] whitespace-nowrap"
                  >
                    Yemeksepeti&apos;nden Sipariş Ver
                  </a>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
                <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-[#071626] sm:aspect-auto sm:min-h-[300px]">
                  <img
                    src="/assets/processed/vip-table.webp"
                    alt="Ahşap dalga duvarlı ve lacivert kadife sandalyeli VIP masa"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-[#071626] sm:aspect-auto sm:min-h-[300px]">
                  <img
                    src="/assets/processed/vip-chandeliers.jpg"
                    alt="Üst kat avizeli grup ve toplantı salonu"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="aspect-[16/9] overflow-hidden rounded-2xl bg-[#071626] sm:col-span-2">
                  <img
                    src="/assets/processed/skewers-wide.jpg"
                    alt="Taze hazırlanmış ahtapot şiş, karides şiş, fener şiş ve somon şiş tezgâhı"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* GUEST REVIEWS SUMMARY (4.8 / 5 across 2,601 reviews) */}
        <section className="border-t border-[#0B2239]/10 bg-[#F8FAFC] py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-6 border-b border-[#0B2239]/10 pb-8 md:flex-row md:items-end">
              <div>
                <p className="text-sm font-medium text-[#0E7488]">
                  Misafir Değerlendirmeleri
                </p>
                <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#0B2239] sm:text-4xl">
                  Yorumlarda öne çıkanlar
                </h2>
              </div>
              <div className="flex items-center gap-4 shrink-0">
                <span className="font-display text-4xl font-semibold text-[#0B2239] tabular-nums">
                  {RESTAURANT_INFO.rating}
                </span>
                <div>
                  <div className="flex items-center gap-0.5 text-[#E0983A]">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <p className="mt-0.5 text-xs font-medium text-[#0B2239]/65 tabular-nums">
                    Google · {RESTAURANT_INFO.reviewCount} yorum
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-10 grid gap-8 md:grid-cols-3">
              {REVIEW_HIGHLIGHTS.map((item, idx) => (
                <article key={item.id} className="flex flex-col">
                  <p className="text-xs font-semibold text-[#E0983A] tabular-nums">
                    0{idx + 1}
                  </p>
                  <h3 className="mt-2 font-display text-xl font-semibold text-[#0B2239]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#0B2239]/75">
                    {item.detail}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* VIDEO REELS & PHOTO GALLERY */}
        <GallerySection />

        {/* RESERVATION & CONTACT */}
        <ReservationSection />
      </main>

      {/* QUIET EDITORIAL FOOTER */}
      <footer className="border-t border-[#0B2239]/12 bg-white py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-start">
            <div className="max-w-sm">
              <div className="flex items-center gap-3">
                <img
                  src={RESTAURANT_INFO.logo}
                  alt="İşliyen Balık Evi logosu"
                  className="h-11 w-11 rounded-full object-cover ring-1 ring-[#0B2239]/15"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <p className="font-display text-lg font-semibold text-[#0B2239]">
                    {RESTAURANT_INFO.name}
                  </p>
                  <p className="text-xs text-[#0B2239]/65">
                    {RESTAURANT_INFO.shortLocation}
                  </p>
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-[#0B2239]/70">
                {RESTAURANT_INFO.address}
              </p>
              <p className="mt-1 text-sm text-[#0B2239]/70 tabular-nums">
                {RESTAURANT_INFO.hours}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
              <div>
                <h3 className="text-xs font-semibold text-[#0B2239]">Keşfet</h3>
                <ul className="mt-3 space-y-2 text-sm text-[#0B2239]/70">
                  <li>
                    <a href="#hikayemiz" className="hover:text-[#0B2239]">
                      Hikayemiz
                    </a>
                  </li>
                  <li>
                    <a href="#qr-menu" className="hover:text-[#0B2239]">
                      QR Menü
                    </a>
                  </li>
                  <li>
                    <a href="#vip-salon" className="hover:text-[#0B2239]">
                      VIP &amp; Grup
                    </a>
                  </li>
                  <li>
                    <a href="#galeri" className="hover:text-[#0B2239]">
                      Galeri
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-xs font-semibold text-[#0B2239]">Telefonlar</h3>
                <ul className="mt-3 space-y-2 text-sm text-[#0B2239]/70 tabular-nums">
                  <li>
                    <a
                      href={`tel:${RESTAURANT_INFO.primaryPhoneTel}`}
                      className="hover:text-[#0B2239]"
                    >
                      {RESTAURANT_INFO.primaryPhone}
                    </a>
                  </li>
                  <li>
                    <a
                      href={`tel:${RESTAURANT_INFO.secondaryPhoneTel}`}
                      className="hover:text-[#0B2239]"
                    >
                      {RESTAURANT_INFO.secondaryPhone}
                    </a>
                  </li>
                  <li>
                    <a
                      href={`tel:${RESTAURANT_INFO.landlinePhoneTel}`}
                      className="hover:text-[#0B2239]"
                    >
                      {RESTAURANT_INFO.landlinePhone}
                    </a>
                  </li>
                </ul>
              </div>

              <div className="col-span-2 sm:col-span-1">
                <h3 className="text-xs font-semibold text-[#0B2239]">Bağlantılar</h3>
                <ul className="mt-3 space-y-2 text-sm text-[#0B2239]/70">
                  <li>
                    <a
                      href={RESTAURANT_INFO.yemeksepetiUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#0B2239]"
                    >
                      Yemeksepeti
                    </a>
                  </li>
                  <li>
                    <a
                      href={RESTAURANT_INFO.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#0B2239]"
                    >
                      Instagram
                    </a>
                  </li>
                  <li>
                    <a
                      href={RESTAURANT_INFO.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#0B2239]"
                    >
                      Google Haritalar
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-[#0B2239]/10 pt-6 text-xs text-[#0B2239]/60 sm:flex-row sm:items-center">
            <p>
              © 2026 {RESTAURANT_INFO.name} · Konyaaltı, Antalya. Tüm hakları saklıdır.
            </p>
            <a
              href="https://www.instagram.com/ErdemDigitall/"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2.5 text-[#0B2239]/75 transition-colors hover:text-[#0B2239] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E7488] rounded"
            >
              <img
                src="/assets/processed/erdem-dijital-logo.png"
                alt="Erdem Dijital logosu"
                className="h-4 w-auto object-contain opacity-85 transition-opacity group-hover:opacity-100"
                referrerPolicy="no-referrer"
              />
              <span className="underline-offset-4 group-hover:underline">
                <strong className="font-semibold text-[#0B2239]">Erdem Dijital</strong>{' '}
                tarafından geliştirildi
              </span>
            </a>
          </div>
        </div>
      </footer>

      {/* Floating Scroll-To-Top Button */}
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Yukarı çık"
        className={`fixed bottom-20 right-4 z-30 flex h-11 w-11 items-center justify-center rounded-full bg-[#0B2239] text-white shadow-lg shadow-[#0B2239]/25 transition-all duration-200 hover:bg-[#0E7488] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E0983A] md:bottom-6 md:right-6 ${
          showScrollTop
            ? 'translate-y-0 opacity-100'
            : 'pointer-events-none translate-y-3 opacity-0'
        }`}
      >
        <ArrowUp className="h-5 w-5" />
      </button>

      {/* Compact Mobile Bottom Action Bar (well under 15% viewport height) */}
      <nav
        aria-label="Hızlı erişim"
        className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-3 border-t border-[#0B2239]/12 bg-white/95 backdrop-blur-md md:hidden"
      >
        <a
          href={`tel:${RESTAURANT_INFO.primaryPhoneTel}`}
          className="flex flex-col items-center justify-center gap-0.5 py-2.5 text-[11px] font-semibold text-[#0B2239] hover:bg-[#F1F5F8]"
        >
          <Phone className="h-4 w-4 text-[#0E7488]" />
          <span>Ara</span>
        </a>
        <a
          href="#qr-menu"
          className="flex flex-col items-center justify-center gap-0.5 border-x border-[#0B2239]/10 py-2.5 text-[11px] font-semibold text-[#0B2239] hover:bg-[#F1F5F8]"
        >
          <QrCode className="h-4 w-4 text-[#0E7488]" />
          <span>QR Menü</span>
        </a>
        <a
          href="#rezervasyon"
          className="flex flex-col items-center justify-center gap-0.5 bg-[#0B2239] py-2.5 text-[11px] font-semibold text-white hover:bg-[#133252]"
        >
          <CalendarCheck className="h-4 w-4 text-[#E0983A]" />
          <span>Rezervasyon</span>
        </a>
      </nav>
    </div>
  );
}
