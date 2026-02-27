import { useEffect, useRef, useState } from 'react';

interface Heart {
  id: number;
  left: number;
  size: number;
  duration: number;
  delay: number;
  emoji: string;
}

function generateHearts(count: number): Heart[] {
  const emojis = ['❤️', '💕', '💖', '💗', '💝', '🌸', '✨'];
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    size: 16 + Math.random() * 24,
    duration: 6 + Math.random() * 8,
    delay: Math.random() * 8,
    emoji: emojis[Math.floor(Math.random() * emojis.length)],
  }));
}

export default function HeroSection() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hearts] = useState<Heart[]>(() => generateHearts(18));
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="relative min-h-screen w-full flex items-center justify-center overflow-hidden hero-gradient">
      {/* Floating Hearts */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        {hearts.map((heart) => (
          <span
            key={heart.id}
            className="absolute bottom-0 select-none"
            style={{
              left: `${heart.left}%`,
              fontSize: `${heart.size}px`,
              animationName: 'floatUp',
              animationDuration: `${heart.duration}s`,
              animationDelay: `${heart.delay}s`,
              animationTimingFunction: 'linear',
              animationIterationCount: 'infinite',
              animationFillMode: 'both',
            }}
          >
            {heart.emoji}
          </span>
        ))}
      </div>

      {/* Soft overlay */}
      <div
        className="absolute inset-0 z-0"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(255,255,255,0.15) 0%, rgba(255,255,255,0) 70%)',
        }}
      />

      {/* Hero Banner Image (subtle background layer) */}
      <div className="absolute inset-0 z-0 opacity-10">
        <img
          src="/assets/generated/hero-banner.dim_1920x1080.png"
          alt=""
          className="w-full h-full object-cover"
        />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <div
          className={`transition-all duration-1000 delay-300 ${
            isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          {/* Decorative line */}
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="h-px w-16 md:w-24" style={{ background: 'oklch(0.55 0.16 350 / 0.5)' }} />
            <span className="text-2xl">🌸</span>
            <div className="h-px w-16 md:w-24" style={{ background: 'oklch(0.55 0.16 350 / 0.5)' }} />
          </div>

          <h1
            ref={titleRef}
            className="font-display font-bold leading-tight mb-4"
            style={{
              fontSize: 'clamp(2.5rem, 8vw, 6rem)',
              color: 'oklch(0.30 0.08 350)',
              textShadow: '0 2px 20px oklch(0.88 0.08 350 / 0.8)',
            }}
          >
            Happy Birthday
          </h1>

          <h2
            className="font-display italic font-bold mb-6"
            style={{
              fontSize: 'clamp(3rem, 10vw, 7.5rem)',
              background: 'linear-gradient(135deg, oklch(0.55 0.20 350), oklch(0.50 0.18 290))',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              textShadow: 'none',
              lineHeight: 1.1,
            }}
          >
            Pallavi ❤️
          </h2>

          <p
            ref={subtitleRef}
            className="font-sans font-light tracking-widest uppercase text-sm md:text-base mb-10"
            style={{ color: 'oklch(0.45 0.10 350)', letterSpacing: '0.25em' }}
          >
            Celebrating you on 28th February
          </p>

          {/* Decorative dots */}
          <div className="flex items-center justify-center gap-3">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="rounded-full"
                style={{
                  width: i === 1 ? '10px' : '6px',
                  height: i === 1 ? '10px' : '6px',
                  background: i === 1 ? 'oklch(0.62 0.18 350)' : 'oklch(0.75 0.12 290)',
                  opacity: 0.8,
                }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className={`absolute bottom-8 left-1/2 -translate-x-1/2 z-10 transition-all duration-1000 delay-1000 ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div className="flex flex-col items-center gap-2">
          <span
            className="text-xs font-sans tracking-widest uppercase"
            style={{ color: 'oklch(0.50 0.10 350)' }}
          >
            Scroll
          </span>
          <div className="animate-bounce">
            <svg
              className="w-5 h-5"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="oklch(0.62 0.18 350)"
            >
              <path d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
