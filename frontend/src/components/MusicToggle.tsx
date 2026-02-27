import { useState, useRef, useEffect } from 'react';
import { Music, Volume2, VolumeX } from 'lucide-react';

export default function MusicToggle() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [loadError, setLoadError] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Ensure the audio element is created once and reused
  const getOrCreateAudio = (): HTMLAudioElement => {
    if (!audioRef.current) {
      const audio = new Audio('/assets/Happy birthday 2.mp3');
      audio.loop = true;
      audio.volume = 0.5;
      audio.preload = 'auto';

      audio.addEventListener('error', () => {
        setLoadError(true);
        setIsPlaying(false);
      });

      audioRef.current = audio;
    }
    return audioRef.current;
  };

  // Attempt muted autoplay on mount; unmute if browser allows it
  useEffect(() => {
    const audio = getOrCreateAudio();

    // Start muted so browsers that require user gesture for unmuted audio still allow play
    audio.muted = true;

    const playPromise = audio.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          // Autoplay succeeded — unmute and mark as playing
          audio.muted = false;
          setIsPlaying(true);
          setHasInteracted(true);
        })
        .catch(() => {
          // Autoplay was blocked — silently fall back to click-to-play
          audio.muted = false;
        });
    }

    // Cleanup: pause on unmount
    return () => {
      audio.pause();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const toggleMusic = () => {
    if (!hasInteracted) setHasInteracted(true);

    const audio = getOrCreateAudio();

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      // Resume playback from current position (do NOT call audio.load())
      audio
        .play()
        .then(() => {
          setIsPlaying(true);
        })
        .catch((err) => {
          console.warn('Audio playback failed:', err);
          setLoadError(true);
          setIsPlaying(false);
        });
    }
  };

  return (
    <div className="fixed top-5 right-5 z-50">
      <button
        onClick={toggleMusic}
        aria-label={isPlaying ? 'Pause music' : 'Play music'}
        className="relative w-14 h-14 rounded-full flex items-center justify-center shadow-lg transition-all duration-300 hover:scale-110 active:scale-95"
        style={{
          background: 'linear-gradient(135deg, oklch(0.75 0.14 350), oklch(0.68 0.12 290))',
          boxShadow: '0 4px 20px oklch(0.62 0.18 350 / 0.4)',
        }}
      >
        {/* Ripple ring when playing */}
        {isPlaying && (
          <span
            className="absolute inset-0 rounded-full animate-ping"
            style={{ background: 'oklch(0.75 0.14 350 / 0.3)' }}
          />
        )}
        {loadError ? (
          <VolumeX className="w-6 h-6 text-white opacity-60" />
        ) : isPlaying ? (
          <Volume2 className="w-6 h-6 text-white" />
        ) : (
          <Music className="w-6 h-6 text-white" />
        )}
      </button>
      <div
        className="mt-1 text-center text-xs font-sans"
        style={{ color: 'oklch(0.55 0.12 350)' }}
      >
        {loadError ? 'Error' : isPlaying ? 'Playing' : 'Music'}
      </div>
    </div>
  );
}
