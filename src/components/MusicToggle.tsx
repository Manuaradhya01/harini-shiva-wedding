import { motion } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';
import type { AudioSourceMode } from '../hooks/useDivineAudio';

interface MusicToggleProps {
  isPlaying: boolean;
  sourceMode: AudioSourceMode;
  visible: boolean;
  onToggle: () => void;
}

export function MusicToggle({ isPlaying, sourceMode, visible, onToggle }: MusicToggleProps) {
  if (!visible) return null;

  const label = isPlaying
    ? 'Pause divine background music'
    : 'Play divine background music';

  const title =
    sourceMode === 'mp3'
      ? isPlaying
        ? 'Pause music'
        : 'Play music'
      : isPlaying
        ? 'Pause ambient tanpura'
        : 'Play ambient tanpura';

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="fixed right-5 bottom-5 z-40 sm:right-7 sm:bottom-7"
    >
      <button
        type="button"
        onClick={onToggle}
        aria-label={label}
        title={title}
        className="group relative flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-gold/70 bg-orchid-light/92 text-gold-deep shadow-[0_8px_28px_-6px_rgba(44,36,30,0.22)] backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:border-gold-deep hover:bg-champagne/80 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-orchid"
      >
        {isPlaying && (
          <span
            className="audio-pulse-ring pointer-events-none absolute inset-0 rounded-full border border-gold"
            aria-hidden="true"
          />
        )}
        {isPlaying ? (
          <Volume2 className="h-[18px] w-[18px] transition-transform duration-300 group-hover:scale-110" strokeWidth={1.6} />
        ) : (
          <VolumeX className="h-[18px] w-[18px] text-bronze transition-transform duration-300 group-hover:scale-110" strokeWidth={1.6} />
        )}
      </button>
    </motion.div>
  );
}
