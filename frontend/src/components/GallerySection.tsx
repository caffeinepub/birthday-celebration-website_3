import { useState, useRef, useEffect } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

interface Photo {
  src: string;
  caption: string;
}

const photos: Photo[] = [
  { src: '/assets/IMG-20260227-WA0000.jpg', caption: 'Radiant in red 🌹' },
  { src: '/assets/IMG-20260227-WA0001.jpg', caption: 'Sunshine smile ☀️' },
  { src: '/assets/IMG-20260227-WA0002.jpg', caption: 'Pure elegance 💫' },
  { src: '/assets/IMG-20260227-WA0003.jpg', caption: 'Festive glow ✨' },
  { src: '/assets/IMG-20260227-WA0004.jpg', caption: 'Captivating gaze 💖' },
  { src: '/assets/IMG-20260227-WA0005.jpg', caption: 'Dreamy eyes 🌸' },
  { src: '/assets/IMG-20260227-WA0006.jpg', caption: 'Simply beautiful 💕' },
  { src: '/assets/IMG-20260227-WA0007.jpg', caption: 'Sparkling moments ⭐' },
  { src: '/assets/IMG-20260227-WA0008.jpg', caption: 'Gorgeous always 💝' },
  { src: '/assets/IMG-20260227-WA0009.jpg', caption: 'Effortless grace 🌷' },
  { src: '/assets/IMG-20260227-WA0010.jpg', caption: 'Flower child 🌺' },
  { src: '/assets/IMG-20260227-WA0011.jpg', caption: 'Heart of gold 💛' },
  { src: '/assets/IMG-20260227-WA0013.jpg', caption: 'Timeless beauty 👑' },
  { src: '/assets/IMG-20260227-WA0014.jpg', caption: 'Mesmerizing 💜' },
  { src: '/assets/IMG-20260227-WA0015.jpg', caption: 'Stunning presence 🌟' },
  { src: '/assets/IMG-20260227-WA0016.jpg', caption: 'Cinematic soul 🎬' },
  { src: '/assets/IMG-20260227-WA0017.jpg', caption: 'Unforgettable smile 💗' },
  { src: '/assets/IMG-20260227-WA0018.jpg', caption: 'Precious moments 🌼' },
  { src: '/assets/IMG-20260227-WA0019.jpg', caption: 'Forever charming 💞' },
];

export default function GallerySection() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) setIsVisible(true);
      },
      { threshold: 0.05 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  // Keyboard navigation for lightbox
  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') setLightboxIndex((i) => (i !== null ? (i + 1) % photos.length : null));
      if (e.key === 'ArrowLeft') setLightboxIndex((i) => (i !== null ? (i - 1 + photos.length) % photos.length : null));
      if (e.key === 'Escape') setLightboxIndex(null);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIndex]);

  const prev = () => setLightboxIndex((i) => (i !== null ? (i - 1 + photos.length) % photos.length : null));
  const next = () => setLightboxIndex((i) => (i !== null ? (i + 1) % photos.length : null));

  return (
    <section
      ref={sectionRef}
      className="py-20 md:py-32 px-4"
      style={{ background: 'linear-gradient(180deg, oklch(0.99 0.005 340) 0%, oklch(0.96 0.03 290) 50%, oklch(0.99 0.005 340) 100%)' }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div
          className={`text-center mb-16 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <p
            className="font-sans text-sm tracking-widest uppercase mb-3"
            style={{ color: 'oklch(0.62 0.14 290)' }}
          >
            A collection of
          </p>
          <h2
            className="font-display font-bold mb-4"
            style={{
              fontSize: 'clamp(2rem, 5vw, 3.5rem)',
              color: 'oklch(0.30 0.08 350)',
            }}
          >
            Our Moments
          </h2>
          <div className="flex items-center justify-center gap-3">
            <div className="h-px w-12" style={{ background: 'oklch(0.80 0.10 350)' }} />
            <span className="text-lg">💕</span>
            <div className="h-px w-12" style={{ background: 'oklch(0.80 0.10 350)' }} />
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {photos.map((photo, index) => (
            <div
              key={index}
              className={`group relative overflow-hidden cursor-pointer transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
              }`}
              style={{
                transitionDelay: `${(index % 6) * 100}ms`,
                borderRadius: '16px',
                boxShadow: '0 4px 20px oklch(0.62 0.18 350 / 0.12)',
              }}
              onClick={() => setLightboxIndex(index)}
            >
              <div className="aspect-[3/4] overflow-hidden">
                <img
                  src={photo.src}
                  alt={photo.caption}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
              </div>
              {/* Hover overlay */}
              <div
                className="absolute inset-0 flex flex-col items-center justify-end p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-400"
                style={{
                  background: 'linear-gradient(to top, oklch(0.30 0.10 350 / 0.85) 0%, transparent 60%)',
                  borderRadius: '16px',
                }}
              >
                <p className="text-white font-sans text-sm font-medium text-center drop-shadow">
                  {photo.caption}
                </p>
              </div>
              {/* Always visible caption on mobile */}
              <div
                className="sm:hidden absolute bottom-0 left-0 right-0 p-3"
                style={{
                  background: 'linear-gradient(to top, oklch(0.30 0.10 350 / 0.75) 0%, transparent 100%)',
                  borderRadius: '0 0 16px 16px',
                }}
              >
                <p className="text-white font-sans text-xs font-medium text-center">{photo.caption}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background: 'oklch(0.10 0.02 350 / 0.92)', backdropFilter: 'blur(8px)' }}
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative max-w-2xl w-full animate-scale-in"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close */}
            <button
              onClick={() => setLightboxIndex(null)}
              className="absolute -top-12 right-0 text-white hover:text-pink-300 transition-colors z-10"
              aria-label="Close"
            >
              <X className="w-8 h-8" />
            </button>

            {/* Image */}
            <div
              className="overflow-hidden"
              style={{ borderRadius: '16px', boxShadow: '0 20px 60px oklch(0.10 0.02 350 / 0.5)' }}
            >
              <img
                src={photos[lightboxIndex].src}
                alt={photos[lightboxIndex].caption}
                className="w-full max-h-[75vh] object-contain"
                style={{ background: 'oklch(0.15 0.02 350)' }}
              />
            </div>

            {/* Caption */}
            <div className="text-center mt-4">
              <p className="font-sans text-white text-base font-medium">
                {photos[lightboxIndex].caption}
              </p>
              <p className="font-sans text-white/50 text-xs mt-1">
                {lightboxIndex + 1} / {photos.length}
              </p>
            </div>

            {/* Prev / Next */}
            <button
              onClick={prev}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-14 text-white hover:text-pink-300 transition-colors hidden sm:block"
              aria-label="Previous"
            >
              <ChevronLeft className="w-10 h-10" />
            </button>
            <button
              onClick={next}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-14 text-white hover:text-pink-300 transition-colors hidden sm:block"
              aria-label="Next"
            >
              <ChevronRight className="w-10 h-10" />
            </button>

            {/* Mobile prev/next */}
            <div className="flex justify-between mt-4 sm:hidden">
              <button
                onClick={prev}
                className="flex items-center gap-1 text-white/80 hover:text-white font-sans text-sm"
              >
                <ChevronLeft className="w-5 h-5" /> Prev
              </button>
              <button
                onClick={next}
                className="flex items-center gap-1 text-white/80 hover:text-white font-sans text-sm"
              >
                Next <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
