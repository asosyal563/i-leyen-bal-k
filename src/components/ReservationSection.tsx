import { useState, useEffect } from 'react';
import {
  MapPin,
  Phone,
  Clock,
  CheckCircle2,
  ExternalLink,
  Instagram,
  ShoppingBag,
  Navigation,
} from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantData';

interface SavedReservation {
  id: string;
  fullName: string;
  phone: string;
  date: string;
  time: string;
  guests: string;
  area: string;
  note: string;
  createdAt: string;
}

const RESERVATION_STORAGE_KEY = 'isliyen_reservations_v1';

const AREA_OPTIONS = [
  'Alt Salon (Ana Mekân)',
  'Açık Alan / Teras',
  'Üst Kat VIP & Grup Salonu',
];

const TIME_SLOTS = [
  '12:00',
  '13:30',
  '15:00',
  '17:00',
  '18:30',
  '19:30',
  '20:30',
  '21:30',
  '22:30',
];

function getTodayIso() {
  const d = new Date();
  return d.toISOString().split('T')[0];
}

export default function ReservationSection() {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState(getTodayIso());
  const [time, setTime] = useState('19:30');
  const [guests, setGuests] = useState('4');
  const [area, setArea] = useState(AREA_OPTIONS[0]);
  const [note, setNote] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState<SavedReservation | null>(null);

  const [savedList, setSavedList] = useState<SavedReservation[]>(() => {
    try {
      const raw = localStorage.getItem(RESERVATION_STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(RESERVATION_STORAGE_KEY, JSON.stringify(savedList.slice(0, 5)));
    } catch {
      // ignore storage errors
    }
  }, [savedList]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedName = fullName.trim();
    const cleanedPhone = phone.replace(/\s+/g, '');

    if (cleanedName.length < 2) {
      setError('Lütfen adınızı ve soyadınızı girin.');
      return;
    }
    if (!/^(\+?\d{10,13})$/.test(cleanedPhone)) {
      setError('Lütfen geçerli bir telefon numarası girin (ör. 0535 000 00 00).');
      return;
    }
    if (!date) {
      setError('Lütfen rezervasyon tarihini seçin.');
      return;
    }

    setError('');
    const record: SavedReservation = {
      id: `RES-${Date.now().toString().slice(-5)}`,
      fullName: cleanedName,
      phone: phone.trim(),
      date,
      time,
      guests,
      area,
      note: note.trim(),
      createdAt: new Date().toLocaleDateString('tr-TR'),
    };
    setSubmitted(record);
    setSavedList((prev) => [record, ...prev].slice(0, 5));
  };

  const buildWhatsappLink = (r: SavedReservation) => {
    const text = `Merhaba İşliyen Balık Evi, rezervasyon talebim:\n- Ad Soyad: ${r.fullName}\n- Telefon: ${r.phone}\n- Tarih / Saat: ${r.date} / ${r.time}\n- Kişi Sayısı: ${r.guests} kişi\n- Bölüm: ${r.area}${
      r.note ? `\n- Not: ${r.note}` : ''
    }`;
    return `https://wa.me/${RESTAURANT_INFO.whatsappNumber}?text=${encodeURIComponent(text)}`;
  };

  return (
    <section
      id="rezervasyon"
      className="border-t border-[#0B2239]/10 bg-[#F8FAFC] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-12">
          {/* Left: Interactive Reservation Form */}
          <div className="lg:col-span-7">
            <p className="text-sm font-medium text-[#0E7488]">
              Online Masa Talebi
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#0B2239] sm:text-4xl">
              Masanızı şimdiden ayırtın
            </h2>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-[#0B2239]/75">
              Akşam yoğunluğu, grup yemekleri ve üst kat VIP salon için bilgilerinizi
              bırakın; talebinizi tek tıkla WhatsApp üzerinden de onaylatabilirsiniz.
            </p>

            {submitted ? (
              <div className="mt-8 rounded-2xl border border-[#0E7488]/25 bg-white p-6 sm:p-8">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#0E7488]" />
                  <div>
                    <h3 className="font-display text-2xl font-semibold text-[#0B2239]">
                      Talebiniz oluşturuldu
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#0B2239]/75">
                      {submitted.fullName}, <strong>{submitted.date}</strong> saat{' '}
                      <strong>{submitted.time}</strong> için{' '}
                      <strong>{submitted.guests} kişilik</strong> {submitted.area} talebiniz
                      kaydedildi. Kesin masa onayı için WhatsApp üzerinden iletebilir veya
                      bizi arayabilirsiniz.
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={buildWhatsappLink(submitted)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#0B2239] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#133252]"
                  >
                    WhatsApp&apos;tan Onayla
                    <ExternalLink className="h-4 w-4" />
                  </a>
                  <a
                    href={`tel:${RESTAURANT_INFO.primaryPhoneTel}`}
                    className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#0B2239]/20 bg-white px-5 py-2.5 text-sm font-semibold text-[#0B2239] transition-colors hover:bg-[#F1F5F8] tabular-nums"
                  >
                    <Phone className="h-4 w-4" />
                    {RESTAURANT_INFO.primaryPhone}
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(null);
                      setNote('');
                    }}
                    className="inline-flex items-center justify-center px-3 py-2.5 text-sm font-medium text-[#0B2239]/70 underline underline-offset-4 hover:text-[#0B2239]"
                  >
                    Yeni Talep Oluştur
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="mt-8 rounded-2xl border border-[#0B2239]/10 bg-white p-6 sm:p-8"
              >
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="res-name"
                      className="block text-sm font-medium text-[#0B2239]"
                    >
                      Ad Soyad
                    </label>
                    <input
                      id="res-name"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Örn. Ahmet Yılmaz"
                      className="mt-1.5 w-full rounded-lg border border-[#0B2239]/15 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0B2239] placeholder:text-[#0B2239]/40 focus:border-[#0E7488] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0E7488]/20"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="res-phone"
                      className="block text-sm font-medium text-[#0B2239]"
                    >
                      Telefon Numarası
                    </label>
                    <input
                      id="res-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="0535 000 00 00"
                      className="mt-1.5 w-full rounded-lg border border-[#0B2239]/15 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0B2239] placeholder:text-[#0B2239]/40 focus:border-[#0E7488] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0E7488]/20 tabular-nums"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="res-date"
                      className="block text-sm font-medium text-[#0B2239]"
                    >
                      Tarih
                    </label>
                    <input
                      id="res-date"
                      type="date"
                      min={getTodayIso()}
                      required
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="mt-1.5 w-full rounded-lg border border-[#0B2239]/15 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0B2239] focus:border-[#0E7488] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0E7488]/20 tabular-nums"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="res-time"
                      className="block text-sm font-medium text-[#0B2239]"
                    >
                      Saat (11:00 – 00:30)
                    </label>
                    <select
                      id="res-time"
                      value={time}
                      onChange={(e) => setTime(e.target.value)}
                      className="mt-1.5 w-full rounded-lg border border-[#0B2239]/15 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0B2239] focus:border-[#0E7488] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0E7488]/20 tabular-nums"
                    >
                      {TIME_SLOTS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="res-guests"
                      className="block text-sm font-medium text-[#0B2239]"
                    >
                      Kişi Sayısı
                    </label>
                    <select
                      id="res-guests"
                      value={guests}
                      onChange={(e) => setGuests(e.target.value)}
                      className="mt-1.5 w-full rounded-lg border border-[#0B2239]/15 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0B2239] focus:border-[#0E7488] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0E7488]/20 tabular-nums"
                    >
                      {['2', '3', '4', '5', '6', '8', '10', '12+'].map((n) => (
                        <option key={n} value={n}>
                          {n} kişi
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="res-area"
                      className="block text-sm font-medium text-[#0B2239]"
                    >
                      Bölüm Tercihi
                    </label>
                    <select
                      id="res-area"
                      value={area}
                      onChange={(e) => setArea(e.target.value)}
                      className="mt-1.5 w-full rounded-lg border border-[#0B2239]/15 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0B2239] focus:border-[#0E7488] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0E7488]/20"
                    >
                      {AREA_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="res-note"
                      className="block text-sm font-medium text-[#0B2239]"
                    >
                      Özel Not / Kutlama Bilgisi (isteğe bağlı)
                    </label>
                    <textarea
                      id="res-note"
                      rows={3}
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      placeholder="Doğum günü kutlaması, iş toplantısı, çocuk sandalyesi veya tercih ettiğiniz balıklar..."
                      className="mt-1.5 w-full rounded-lg border border-[#0B2239]/15 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0B2239] placeholder:text-[#0B2239]/40 focus:border-[#0E7488] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0E7488]/20"
                    />
                  </div>
                </div>

                {error && (
                  <p role="alert" className="mt-4 text-sm font-medium text-red-700">
                    {error}
                  </p>
                )}

                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center rounded-lg bg-[#0B2239] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#133252] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E0983A] focus-visible:ring-offset-2"
                  >
                    Rezervasyon Talebi Oluştur
                  </button>
                  <p className="text-xs text-[#0B2239]/60">
                    Doğrudan arama için:{' '}
                    <a
                      href={`tel:${RESTAURANT_INFO.primaryPhoneTel}`}
                      className="font-semibold text-[#0B2239] underline tabular-nums"
                    >
                      {RESTAURANT_INFO.primaryPhone}
                    </a>
                  </p>
                </div>
              </form>
            )}

            {/* Saved local requests summary */}
            {savedList.length > 0 && !submitted && (
              <div className="mt-6 border-t border-[#0B2239]/10 pt-5">
                <p className="text-xs font-semibold text-[#0B2239]/65">
                  Bu cihazda oluşturduğunuz son talepler
                </p>
                <div className="mt-2.5 space-y-2">
                  {savedList.slice(0, 2).map((item) => (
                    <div
                      key={item.id}
                      className="flex flex-wrap items-center justify-between gap-2 text-sm text-[#0B2239]/80"
                    >
                      <span className="tabular-nums">
                        {item.date} · {item.time} · {item.guests} kişi · {item.area}
                      </span>
                      <a
                        href={buildWhatsappLink(item)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-semibold text-[#0E7488] underline underline-offset-4"
                      >
                        WhatsApp&apos;ta aç
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right: Contact, Hours, Location & Online Channels */}
          <div id="iletisim" className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-[#0B2239]/10 bg-white">
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0B2239]">
                <img
                  src="/assets/processed/exterior-wide.jpg"
                  alt="İşliyen Balık Evi Altınkum gece dış cephe tabelası"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#071626]/85 via-[#071626]/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                  <p className="text-xs font-medium text-white/80">
                    Konyaaltı / Antalya
                  </p>
                  <p className="font-display text-xl font-semibold">
                    {RESTAURANT_INFO.name}
                  </p>
                </div>
              </div>

              <div className="space-y-5 p-6">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#0E7488]" />
                  <div>
                    <h3 className="text-sm font-semibold text-[#0B2239]">Adres</h3>
                    <p className="mt-0.5 text-sm leading-relaxed text-[#0B2239]/75">
                      {RESTAURANT_INFO.address}
                    </p>
                    <a
                      href={RESTAURANT_INFO.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0E7488] underline underline-offset-4 hover:text-[#0B2239]"
                    >
                      <Navigation className="h-3.5 w-3.5" />
                      Google Haritalar&apos;da Yol Tarifi Al
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3 border-t border-[#0B2239]/10 pt-5">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#0E7488]" />
                  <div>
                    <h3 className="text-sm font-semibold text-[#0B2239]">
                      Çalışma Saatleri
                    </h3>
                    <p className="mt-0.5 text-sm text-[#0B2239]/75 tabular-nums">
                      {RESTAURANT_INFO.hours}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 border-t border-[#0B2239]/10 pt-5">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#0E7488]" />
                  <div>
                    <h3 className="text-sm font-semibold text-[#0B2239]">
                      Telefon & Rezervasyon Hatları
                    </h3>
                    <div className="mt-1 flex flex-col gap-1 text-sm tabular-nums">
                      <a
                        href={`tel:${RESTAURANT_INFO.primaryPhoneTel}`}
                        className="font-semibold text-[#0B2239] hover:text-[#0E7488]"
                      >
                        {RESTAURANT_INFO.primaryPhone} (Ana Hat / WhatsApp)
                      </a>
                      <a
                        href={`tel:${RESTAURANT_INFO.secondaryPhoneTel}`}
                        className="text-[#0B2239]/75 hover:text-[#0B2239]"
                      >
                        {RESTAURANT_INFO.secondaryPhone}
                      </a>
                      <a
                        href={`tel:${RESTAURANT_INFO.landlinePhoneTel}`}
                        className="text-[#0B2239]/75 hover:text-[#0B2239]"
                      >
                        {RESTAURANT_INFO.landlinePhone}
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-2.5 border-t border-[#0B2239]/10 pt-5 sm:flex-row">
                  <a
                    href={RESTAURANT_INFO.yemeksepetiUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#E0983A] px-4 py-2.5 text-sm font-semibold text-[#071626] transition-colors hover:bg-[#c47e21] hover:text-white whitespace-nowrap"
                  >
                    <ShoppingBag className="h-4 w-4" />
                    Yemeksepeti Sipariş
                  </a>
                  <a
                    href={RESTAURANT_INFO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg border border-[#0B2239]/20 bg-white px-4 py-2.5 text-sm font-semibold text-[#0B2239] transition-colors hover:bg-[#F1F5F8] whitespace-nowrap"
                  >
                    <Instagram className="h-4 w-4" />
                    Instagram
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
