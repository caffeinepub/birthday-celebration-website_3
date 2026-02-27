import { Heart } from 'lucide-react';

export default function Footer() {
  const appId = encodeURIComponent(
    typeof window !== 'undefined' ? window.location.hostname : 'pallavi-birthday'
  );

  return (
    <footer
      className="py-12 px-4"
      style={{
        background: 'linear-gradient(180deg, oklch(0.97 0.02 350) 0%, oklch(0.93 0.06 350) 100%)',
        borderTop: '1px solid oklch(0.88 0.06 350)',
      }}
    >
      <div className="max-w-3xl mx-auto text-center">
        {/* Main footer message */}
        <div className="mb-6">
          <p
            className="font-display font-bold text-2xl md:text-3xl mb-2"
            style={{ color: 'oklch(0.35 0.10 350)' }}
          >
            Made with{' '}
            <Heart
              className="inline-block w-7 h-7 mx-1 animate-pulse-heart"
              style={{ color: 'oklch(0.62 0.20 350)', fill: 'oklch(0.62 0.20 350)' }}
            />{' '}
            for Pallavi
          </p>
          <p
            className="font-sans text-sm"
            style={{ color: 'oklch(0.60 0.08 290)' }}
          >
            28th February — Forever your special day 🌸
          </p>
        </div>

        {/* Decorative hearts */}
        <div className="flex justify-center gap-3 text-xl mb-6">
          {['💕', '🌸', '✨', '💖', '🌷'].map((e, i) => (
            <span
              key={i}
              className="animate-pulse-heart"
              style={{ animationDelay: `${i * 0.3}s` }}
            >
              {e}
            </span>
          ))}
        </div>

        {/* Attribution */}
        <p
          className="font-sans text-xs"
          style={{ color: 'oklch(0.65 0.06 290)' }}
        >
          © {new Date().getFullYear()} · Built with{' '}
          <Heart className="inline-block w-3 h-3 mx-0.5" style={{ color: 'oklch(0.62 0.18 350)', fill: 'oklch(0.62 0.18 350)' }} />{' '}
          using{' '}
          <a
            href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${appId}`}
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2 hover:opacity-80 transition-opacity"
            style={{ color: 'oklch(0.55 0.14 350)' }}
          >
            caffeine.ai
          </a>
        </p>
      </div>
    </footer>
  );
}
