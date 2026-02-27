import { useEffect, useRef, useState, useCallback } from 'react';
import { X } from 'lucide-react';

interface ConfettiPiece {
  id: number;
  left: number;
  color: string;
  size: number;
  duration: number;
  delay: number;
  shape: 'circle' | 'square' | 'heart';
}

const CONFETTI_COLORS = [
  'oklch(0.75 0.18 350)',
  'oklch(0.72 0.16 290)',
  'oklch(0.80 0.14 60)',
  'oklch(0.78 0.16 320)',
  'oklch(0.82 0.12 200)',
  'oklch(0.85 0.10 130)',
];

function generateConfetti(count: number): ConfettiPiece[] {
  const shapes: ConfettiPiece['shape'][] = ['circle', 'square', 'heart'];
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
    size: 8 + Math.random() * 10,
    duration: 2.5 + Math.random() * 2,
    delay: Math.random() * 1.5,
    shape: shapes[Math.floor(Math.random() * shapes.length)],
  }));
}

export default function SurpriseSection() {
  const [showConfetti, setShowConfetti] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [confettiPieces, setConfettiPieces] = useState<ConfettiPiece[]>([]);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const confettiTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) setIsVisible(true);
      },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const handleSurprise = useCallback(() => {
    setConfettiPieces(generateConfetti(80));
    setShowConfetti(true);
    setShowModal(true);

    if (confettiTimeoutRef.current) clearTimeout(confettiTimeoutRef.current);
    confettiTimeoutRef.current = setTimeout(() => {
      setShowConfetti(false);
    }, 5000);
  }, []);

  const closeModal = () => {
    setShowModal(false);
    setShowConfetti(false);
  };

  return (
    <section
      ref={sectionRef}
      className="py-20 md:py-32 px-4 text-center"
      style={{
        background: 'linear-gradient(180deg, oklch(0.97 0.02 350) 0%, oklch(0.93 0.06 350) 50%, oklch(0.97 0.02 350) 100%)',
      }}
    >
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div
          className={`mb-12 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <p
            className="font-sans text-sm tracking-widest uppercase mb-3"
            style={{ color: 'oklch(0.62 0.14 290)' }}
          >
            Something special
          </p>
          <h2
            className="font-display font-bold mb-4"
            style={{
              fontSize: 'clamp(2rem, 5vw, 3.5rem)',
              color: 'oklch(0.30 0.08 350)',
            }}
          >
            A Little Surprise
          </h2>
          <div className="flex items-center justify-center gap-3 mb-8">
            <div className="h-px w-12" style={{ background: 'oklch(0.80 0.10 350)' }} />
            <span className="text-lg">🎁</span>
            <div className="h-px w-12" style={{ background: 'oklch(0.80 0.10 350)' }} />
          </div>
        </div>

        {/* Button */}
        <div
          className={`transition-all duration-1000 delay-300 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <button
            onClick={handleSurprise}
            className="relative inline-flex items-center gap-3 px-10 py-5 rounded-full font-sans font-semibold text-lg text-white shadow-xl transition-all duration-300 hover:scale-105 active:scale-95 overflow-hidden group"
            style={{
              background: 'linear-gradient(135deg, oklch(0.65 0.18 350), oklch(0.58 0.16 290))',
              boxShadow: '0 8px 30px oklch(0.62 0.18 350 / 0.4)',
            }}
          >
            <span className="text-2xl">🎁</span>
            Click for Surprise
            <span
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{
                background: 'linear-gradient(135deg, oklch(0.70 0.18 350), oklch(0.63 0.16 290))',
              }}
            />
          </button>
        </div>
      </div>

      {/* Confetti */}
      {showConfetti &&
        confettiPieces.map((piece) => (
          <div
            key={piece.id}
            className="confetti-piece pointer-events-none"
            style={{
              left: `${piece.left}%`,
              width: `${piece.size}px`,
              height: `${piece.size}px`,
              background: piece.shape !== 'heart' ? piece.color : 'transparent',
              borderRadius: piece.shape === 'circle' ? '50%' : piece.shape === 'square' ? '2px' : '0',
              animationDuration: `${piece.duration}s`,
              animationDelay: `${piece.delay}s`,
              fontSize: piece.shape === 'heart' ? `${piece.size}px` : undefined,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {piece.shape === 'heart' ? '❤️' : null}
          </div>
        ))}

      {/* Modal */}
      {showModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background: 'oklch(0.10 0.02 350 / 0.6)', backdropFilter: 'blur(6px)' }}
          onClick={closeModal}
        >
          <div
            className="relative max-w-lg w-full animate-scale-in overflow-y-auto"
            style={{
              background: 'linear-gradient(135deg, oklch(0.98 0.02 350), oklch(0.96 0.04 290))',
              borderRadius: '24px',
              padding: '2.5rem',
              boxShadow: '0 20px 60px oklch(0.30 0.10 350 / 0.3)',
              border: '1px solid oklch(0.90 0.06 350)',
              maxHeight: '90vh',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close button */}
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 rounded-full p-1 transition-colors hover:bg-pink-100"
              aria-label="Close"
            >
              <X className="w-5 h-5" style={{ color: 'oklch(0.55 0.12 350)' }} />
            </button>

            {/* Content */}
            <div className="text-center">
              <div className="text-5xl mb-4 animate-pulse-heart inline-block">🎉</div>
              <h3
                className="font-display font-bold text-2xl md:text-3xl mb-4"
                style={{ color: 'oklch(0.35 0.10 350)' }}
              >
                Surprise! 🎊
              </h3>
              <p
                className="font-sans text-base md:text-lg leading-relaxed mb-6 text-left"
                style={{ color: 'oklch(0.40 0.06 350)' }}
              >
                Happy Birthday to the one who knows me better than anyone else — my partner in crime, my secret keeper, my personal therapist, and my biggest cheerleader — today is your day!
                <br /><br />
                From endless laughter to deep talks at midnight, from crazy adventures to comforting silences, you've been with me through it all. I'm so grateful for every memory, every inside joke, and every moment we've shared. You deserve all the happiness, love, and success in the world because you're truly one of a kind.
                <br /><br />
                May your year ahead be full of blessings, unexpected surprises, and dreams that finally come true.
                <br /><br />
                No matter where life takes us, you'll always be my forever bestie.
                <br /><br />
                <strong>Happy Birthday, my favorite human!</strong>
                <br /><br />
                Love you infinity times more than words can say. 💖
              </p>
              <div className="flex justify-center gap-2 text-2xl mb-6">
                {['🌸', '💕', '✨', '💖', '🌹'].map((e, i) => (
                  <span key={i} className="animate-pulse-heart" style={{ animationDelay: `${i * 0.2}s` }}>
                    {e}
                  </span>
                ))}
              </div>
              <button
                onClick={closeModal}
                className="px-8 py-3 rounded-full font-sans font-semibold text-white transition-all duration-300 hover:scale-105"
                style={{
                  background: 'linear-gradient(135deg, oklch(0.65 0.18 350), oklch(0.58 0.16 290))',
                  boxShadow: '0 4px 16px oklch(0.62 0.18 350 / 0.3)',
                }}
              >
                Thank you! 💝
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
