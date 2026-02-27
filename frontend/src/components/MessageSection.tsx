import { useEffect, useRef, useState } from 'react';

const FULL_MESSAGE = `Dear Pallavi,

There are people who walk into your life and quietly rearrange everything — the way you see the world, the way you feel about yourself, the way you believe in tomorrow. You are that person for me.

On this beautiful day, I want you to know how deeply you are loved. Not just for the way you look — though you are breathtakingly beautiful — but for the warmth you carry in your heart, the kindness you show without thinking, and the light you bring into every room you enter.

You have this rare gift of making people feel seen. When you smile, it feels like the sun decided to show up just for that moment. When you laugh, the whole world seems lighter. And when you care, you do it with your whole heart — no half measures, no conditions.

I have watched you face hard days with grace, carry burdens without complaint, and still find reasons to smile. That strength is not ordinary, Pallavi. It is extraordinary.

On your birthday, I wish you everything your heart desires — peace that stays, joy that overflows, love that never fades, and dreams that come true one by one. You deserve every beautiful thing this world has to offer.

Thank you for existing. Thank you for being you. The world is a softer, more beautiful place because you are in it.

Happy Birthday, my dearest Pallavi. Today and always — you are so deeply, endlessly loved. ❤️`;

export default function MessageSection() {
  const [displayedText, setDisplayedText] = useState('');
  const [hasStarted, setHasStarted] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const indexRef = useRef(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasStarted) {
          setHasStarted(true);
        }
      },
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, [hasStarted]);

  useEffect(() => {
    if (!hasStarted) return;

    indexRef.current = 0;
    setDisplayedText('');
    setIsComplete(false);

    intervalRef.current = setInterval(() => {
      if (indexRef.current < FULL_MESSAGE.length) {
        setDisplayedText(FULL_MESSAGE.slice(0, indexRef.current + 1));
        indexRef.current += 1;
      } else {
        setIsComplete(true);
        if (intervalRef.current) clearInterval(intervalRef.current);
      }
    }, 18);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [hasStarted]);

  return (
    <section
      ref={sectionRef}
      className="py-20 md:py-32 px-4"
      style={{
        background: 'linear-gradient(180deg, oklch(0.97 0.02 350) 0%, oklch(0.95 0.04 290) 50%, oklch(0.97 0.02 350) 100%)',
      }}
    >
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <p
            className="font-sans text-sm tracking-widest uppercase mb-3"
            style={{ color: 'oklch(0.62 0.14 290)' }}
          >
            From the heart
          </p>
          <h2
            className="font-display font-bold mb-4"
            style={{
              fontSize: 'clamp(2rem, 5vw, 3.5rem)',
              color: 'oklch(0.30 0.08 350)',
            }}
          >
            A Special Message
          </h2>
          <div className="flex items-center justify-center gap-3">
            <div className="h-px w-12" style={{ background: 'oklch(0.80 0.10 350)' }} />
            <span className="text-lg">💌</span>
            <div className="h-px w-12" style={{ background: 'oklch(0.80 0.10 350)' }} />
          </div>
        </div>

        {/* Message card */}
        <div
          className="glass-card rounded-3xl p-8 md:p-12 shadow-xl"
          style={{ boxShadow: '0 8px 40px oklch(0.62 0.18 350 / 0.12)' }}
        >
          <div
            className="font-sans text-base md:text-lg leading-relaxed whitespace-pre-wrap min-h-[200px]"
            style={{ color: 'oklch(0.35 0.05 350)' }}
          >
            {displayedText}
            {!isComplete && (
              <span
                className="inline-block w-0.5 h-5 ml-0.5 align-middle animate-blink-cursor"
                style={{ background: 'oklch(0.62 0.18 350)' }}
              />
            )}
          </div>

          {isComplete && (
            <div className="mt-8 text-center">
              <p
                className="font-display italic text-2xl md:text-3xl"
                style={{ color: 'oklch(0.55 0.16 350)' }}
              >
                With all my love ❤️
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
