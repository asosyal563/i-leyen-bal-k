import { useState, useRef } from 'react';
import { Play, Pause, Volume2, VolumeX, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { GALLERY_ITEMS, REEL_ITEMS, type GalleryItem } from '../data/restaurantData';

const GALLERY_FILTERS = ['Tümü', 'Lezzetler', 'Mekân & VIP', 'Tezgâh'] as const;
type GalleryFilter = (typeof GALLERY_FILTERS)[number];

function ReelCard({
  videoSrc,
  posterSrc,
  title,
  caption,
  duration,
}: {
  videoSrc: string;
  posterSrc: string;
  title: string;
  caption: string;
  duration: string;
}) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play().then(() => setIsPlaying(true)).catch(() => {});
    } else {
      v.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setIsMuted(v.muted);
  };

  return (
    <article className="group flex flex-col">
      <div
        onClick={togglePlay}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            togglePlay();
          }
        }}
        aria-label={`${title} videosunu ${isPlaying ? 'durdur' : 'oynat'}`}
        className="relative aspect-[9/14] w-full cursor-pointer overflow-hidden rounded-xl bg-[#0B2239] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E0983A] focus-visible:ring-offset-2"
      >
        <video
          ref={videoRef}
          src={videoSrc}
          poster={posterSrc}
          muted={isMuted}
          loop
          playsInline
          preload="metadata"
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071626]/85 via-transparent to-[#071626]/20" />

        {/* Play/Pause center affordance */}
        <div
          className={`pointer-events-none absolute inset-0 flex items-center justify-center transition-opacity duration-200 ${
            isPlaying ? 'opacity-0 group-hover:opacity-100' : 'opacity-100'
          }`}
        >
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/95 text-[#0B2239] shadow-lg transition-transform duration-200 group-hover:scale-105">
            {isPlaying ? (
              <Pause className="h-6 w-6" />
            ) : (
              <Play className="h-6 w-6 translate-x-0.5" />
            )}
          </span>
        </div>

        {/* Bottom metadata inside scrim */}
        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 text-white">
          <div className="min-w-0">
            <p className="text-xs font-medium text-white/80 tabular-nums">
              Video · {duration}
            </p>
            <h3 className="mt-0.5 font-display text-lg font-semibold leading-snug">
              {title}
            </h3>
          </div>
          <button
            type="button"
            onClick={toggleMute}
            aria-label={isMuted ? 'Sesi aç' : 'Sesi kapat'}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#071626]/70 text-white backdrop-blur-sm transition-colors hover:bg-[#071626]"
          >
            {isMuted ? (
              <VolumeX className="h-4 w-4" />
            ) : (
              <Volume2 className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-[#0B2239]/75">{caption}</p>
    </article>
  );
}

export default function GallerySection() {
  const [filter, setFilter] = useState<GalleryFilter>('Tümü');
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const filteredItems =
    filter === 'Tümü'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === filter);

  const currentIdx = lightboxItem
    ? filteredItems.findIndex((i) => i.id === lightboxItem.id)
    : -1;

  const navigateLightbox = (dir: -1 | 1) => {
    if (currentIdx === -1 || filteredItems.length === 0) return;
    const nextIdx = (currentIdx + dir + filteredItems.length) % filteredItems.length;
    setLightboxItem(filteredItems[nextIdx]);
  };

  return (
    <section id="galeri" className="border-t border-[#0B2239]/10 bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Reels showcase */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#0E7488]">
              Mutfak, Tezgâh ve Akşam Atmosferi
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#0B2239] sm:text-4xl">
              Soframızdan kısa görüntüler
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#0B2239]/70">
            Videolara dokunarak oynatabilir, ses düğmesiyle ortamı dinleyebilirsiniz.
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {REEL_ITEMS.map((reel) => (
            <ReelCard key={reel.id} {...reel} />
          ))}
        </div>

        {/* Photo Gallery */}
        <div className="mt-20 border-t border-[#0B2239]/10 pt-16">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <h3 className="font-display text-2xl font-semibold tracking-tight text-[#0B2239] sm:text-3xl">
                Fotoğraf galerisi
              </h3>
              <p className="mt-1.5 text-sm text-[#0B2239]/70">
                Gerçek servis, tezgâh ve üst kat VIP salon kareleri.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Galeri kategorileri"
              className="flex items-center gap-1 overflow-x-auto rounded-lg bg-[#F1F5F8] p-1 no-scrollbar"
            >
              {GALLERY_FILTERS.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={filter === cat}
                  onClick={() => setFilter(cat)}
                  className={`whitespace-nowrap shrink-0 rounded-md px-3.5 py-2 text-xs font-semibold transition-colors ${
                    filter === cat
                      ? 'bg-white text-[#0B2239] shadow-sm'
                      : 'text-[#0B2239]/65 hover:text-[#0B2239]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxItem(item)}
                className="group relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#F1F5F8] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E0983A]"
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#071626]/80 via-[#071626]/25 to-transparent p-4 opacity-95 transition-opacity sm:opacity-0 sm:group-hover:opacity-100">
                  <p className="text-xs text-white/80">{item.category}</p>
                  <p className="font-display text-base font-medium text-white">
                    {item.title}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
          onClick={() => setLightboxItem(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#071626]/92 p-4 backdrop-blur-sm"
        >
          <button
            type="button"
            onClick={() => setLightboxItem(null)}
            aria-label="Görseli kapat"
            className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/25"
          >
            <X className="h-6 w-6" />
          </button>

          {filteredItems.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  navigateLightbox(-1);
                }}
                aria-label="Önceki fotoğraf"
                className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/25 sm:left-6"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  navigateLightbox(1);
                }}
                aria-label="Sonraki fotoğraf"
                className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/25 sm:right-6"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            </>
          )}

          <div
            onClick={(e) => e.stopPropagation()}
            className="max-h-[88vh] w-full max-w-4xl overflow-hidden rounded-xl bg-[#0B2239]"
          >
            <img
              src={lightboxItem.src}
              alt={lightboxItem.alt}
              referrerPolicy="no-referrer"
              className="max-h-[75vh] w-full object-contain bg-[#071626]"
            />
            <div className="flex items-center justify-between gap-4 px-5 py-3.5 text-white">
              <div>
                <p className="font-display text-lg font-medium">{lightboxItem.title}</p>
                <p className="text-xs text-white/75">{lightboxItem.alt}</p>
              </div>
              <span className="shrink-0 text-xs text-white/70 tabular-nums">
                {currentIdx + 1} / {filteredItems.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
