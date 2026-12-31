import { AnimatePresence, motion } from 'framer-motion';
import { WEDDING } from '../data/wedding';
import { MonogramCrest, OrnateDivider } from './motifs/SouthIndianMotifs';

interface CurtainOverlayProps {
  isOpen: boolean;
  isUnmounted: boolean;
  onOpen: () => void;
}

const DRAPE_EASE: [number, number, number, number] = [0.76, 0, 0.24, 1];

export function CurtainOverlay({ isOpen, isUnmounted, onOpen }: CurtainOverlayProps) {
  if (isUnmounted) return null;

  return (
    <div
      className={`fixed inset-0 z-50 overflow-hidden ${isOpen ? 'pointer-events-none' : ''}`}
      aria-modal="true"
      role="dialog"
      aria-label="Open wedding invitation"
    >
      {/* Left Royal Silk Curtain */}
      <motion.div
        initial={{ x: '0%' }}
        animate={{ x: isOpen ? '-100%' : '0%' }}
        transition={{ duration: 1.55, ease: DRAPE_EASE }}
        className="curtain-fabric-left absolute inset-y-0 left-0 w-1/2 shadow-[8px_0_40px_rgba(44,36,30,0.14)]"
      >
        <div className="curtain-damask absolute inset-0 opacity-75" />
        {/* Inner subtle antique gold border along meeting seam */}
        <div className="absolute inset-y-0 right-0 w-[10px] border-l border-gold/50 bg-gradient-to-l from-gold/25 via-gold-soft/15 to-transparent" />
        <div className="absolute inset-y-0 right-[14px] w-px bg-gold-deep/35" />
        {/* Subtle vertical shimmer */}
        <div className="absolute inset-0 bg-gradient-to-b from-orchid-light/50 via-transparent to-gold-deep/15" />
      </motion.div>

      {/* Right Royal Silk Curtain */}
      <motion.div
        initial={{ x: '0%' }}
        animate={{ x: isOpen ? '100%' : '0%' }}
        transition={{ duration: 1.55, ease: DRAPE_EASE }}
        className="curtain-fabric-right absolute inset-y-0 right-0 w-1/2 shadow-[-8px_0_40px_rgba(44,36,30,0.14)]"
      >
        <div className="curtain-damask absolute inset-0 opacity-75" />
        {/* Inner subtle antique gold border along meeting seam */}
        <div className="absolute inset-y-0 left-0 w-[10px] border-r border-gold/50 bg-gradient-to-r from-gold/25 via-gold-soft/15 to-transparent" />
        <div className="absolute inset-y-0 left-[14px] w-px bg-gold-deep/35" />
        {/* Subtle vertical shimmer */}
        <div className="absolute inset-0 bg-gradient-to-b from-orchid-light/50 via-transparent to-gold-deep/15" />
      </motion.div>

      {/* Soft top temple valance line */}
      <motion.div
        initial={{ opacity: 1, y: 0 }}
        animate={{ opacity: isOpen ? 0 : 1, y: isOpen ? -24 : 0 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        className="pointer-events-none absolute inset-x-0 top-0 h-2 border-b border-gold/50 bg-gradient-to-b from-gold/25 to-transparent"
      />

      {/* Center Embossed Royal Seal & CTA */}
      <AnimatePresence>
        {!isOpen && (
          <motion.div
            key="curtain-seal"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9, y: -12 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center"
          >
            <div className="relative flex w-full max-w-[348px] flex-col items-center rounded-2xl border border-gold/60 bg-orchid-light/90 p-2 shadow-[0_26px_72px_-20px_rgba(44,36,30,0.24)] backdrop-blur-xs sm:max-w-[392px] sm:p-2.5">
              <div className="relative flex w-full flex-col items-center rounded-xl border border-gold/40 px-6 py-9 sm:px-10 sm:py-11">
                <p className="font-heading text-[10px] tracking-[0.26em] text-gold-deep uppercase sm:text-[11px]">
                  {WEDDING.invocation}
                </p>

                <motion.div
                  animate={{ scale: [1, 1.02, 1] }}
                  transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                  className="my-4"
                >
                  <MonogramCrest
                    size={210}
                    className="h-auto w-[180px] drop-shadow-[0_8px_18px_rgba(154,123,62,0.14)] sm:w-[210px]"
                  />
                </motion.div>

                <p className="font-serif text-2xl font-medium tracking-[0.04em] text-espresso italic sm:text-[26px]">
                  Harini <span className="royal-ampersand mx-1 text-2xl">&amp;</span> Shiva Prasad
                </p>

                <OrnateDivider className="my-2.5 w-36 text-gold" />

                <p className="mb-6 font-body text-[10px] font-medium tracking-[0.24em] text-bronze uppercase">
                  {WEDDING.dateSummary}
                </p>

                <motion.button
                  type="button"
                  onClick={onOpen}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="gold-button cursor-pointer rounded-full border border-gold-deep/40 px-8 py-3 font-heading text-[11px] font-medium tracking-[0.22em] text-orchid-light uppercase shadow-[0_8px_24px_-8px_rgba(154,123,62,0.55)] focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-deep focus-visible:ring-offset-2 focus-visible:ring-offset-orchid-light"
                >
                  Open Invitation
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
