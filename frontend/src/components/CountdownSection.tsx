import { useEffect, useRef, useState } from 'react';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function getNextBirthday(): Date {
  const now = new Date();
  const year = now.getFullYear();
  let birthday = new Date(year, 1, 28, 0, 0, 0, 0); // Feb 28
  if (now >= birthday) {
    birthday = new Date(year + 1, 1, 28, 0, 0, 0, 0);
  }
  return birthday;
}

function getTimeLeft(): TimeLeft {
  const target = getNextBirthday();
  const now = new Date();
  const diff = target.getTime() - now.getTime();

  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

function isBirthday(): boolean {
  const now = new Date();
  return now.getMonth() === 1 && now.getDate() === 28;
}

function CountdownTile({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center">
      <div
        className="glass-card rounded-2xl flex items-center justify-center shadow-lg"
        style={{
          width: 'clamp(70px, 18vw, 110px)',
          height: 'clamp(70px, 18vw, 110px)',
          boxShadow: '0 4px 20px oklch(0.62 0.18 350 / 0.18)',
        }}
      >
        <span
          className="font-display font-bold tabular-nums"
          style={{
            fontSize: 'clamp(1.8rem, 5vw, 3rem)',
            color: 'oklch(0.40 0.12 350)',
            lineHeight: 1,
          }}
        >
          {String(value).padStart(2, '0')}
        </span>
      </div>
      <span
        className="font-sans text-xs tracking-widest uppercase mt-2"
        style={{ color: 'oklch(0.60 0.10 290)' }}
      >
        {label}
      </span>
    </div>
  );
}

export default function CountdownSection() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(getTimeLeft());
  const [birthday, setBirthday] = useState(isBirthday());
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) setIsVisible(true);
      },
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const tick = setInterval(() => {
      setTimeLeft(getTimeLeft());
      setBirthday(isBirthday());
    }, 1000);
    return () => clearInterval(tick);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-20 md:py-32 px-4"
      style={{
        background: 'linear-gradient(180deg, oklch(0.97 0.02 350) 0%, oklch(0.94 0.05 290) 50%, oklch(0.97 0.02 350) 100%)',
      }}
    >
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div
          className={`text-center mb-14 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <p
            className="font-sans text-sm tracking-widest uppercase mb-3"
            style={{ color: 'oklch(0.62 0.14 290)' }}
          >
            The special day
          </p>
          <h2
            className="font-display font-bold mb-4"
            style={{
              fontSize: 'clamp(1.8rem, 5vw, 3.2rem)',
              color: 'oklch(0.30 0.08 350)',
            }}
          >
            Counting Down to Your Special Day
          </h2>
          <div className="flex items-center justify-center gap-3">
            <div className="h-px w-12" style={{ background: 'oklch(0.80 0.10 350)' }} />
            <span className="text-lg">🎂</span>
            <div className="h-px w-12" style={{ background: 'oklch(0.80 0.10 350)' }} />
          </div>
        </div>

        {/* Countdown or celebration */}
        <div
          className={`transition-all duration-1000 delay-300 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          {birthday ? (
            <div className="text-center">
              <div
                className="glass-card rounded-3xl p-10 shadow-xl inline-block"
                style={{ boxShadow: '0 8px 40px oklch(0.62 0.18 350 / 0.2)' }}
              >
                <div className="text-6xl mb-4">🎉</div>
                <h3
                  className="font-display font-bold text-3xl md:text-4xl mb-3"
                  style={{ color: 'oklch(0.40 0.14 350)' }}
                >
                  It's Your Day!
                </h3>
                <p
                  className="font-sans text-lg"
                  style={{ color: 'oklch(0.50 0.10 290)' }}
                >
                  Happy Birthday, Pallavi! 🌸
                </p>
              </div>
            </div>
          ) : (
            <div className="text-center">
              <div className="flex items-center justify-center gap-4 md:gap-6 flex-wrap">
                <CountdownTile value={timeLeft.days} label="Days" />
                <span
                  className="font-display font-bold text-3xl md:text-4xl pb-6"
                  style={{ color: 'oklch(0.75 0.12 350)' }}
                >
                  :
                </span>
                <CountdownTile value={timeLeft.hours} label="Hours" />
                <span
                  className="font-display font-bold text-3xl md:text-4xl pb-6"
                  style={{ color: 'oklch(0.75 0.12 350)' }}
                >
                  :
                </span>
                <CountdownTile value={timeLeft.minutes} label="Minutes" />
                <span
                  className="font-display font-bold text-3xl md:text-4xl pb-6"
                  style={{ color: 'oklch(0.75 0.12 350)' }}
                >
                  :
                </span>
                <CountdownTile value={timeLeft.seconds} label="Seconds" />
              </div>
              <p
                className="font-sans text-sm mt-8"
                style={{ color: 'oklch(0.55 0.08 290)' }}
              >
                Until 28th February — Pallavi's Birthday 🌸
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
