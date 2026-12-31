import { motion } from 'framer-motion';
import { WEDDING } from '../data/wedding';
import { MonogramCrest, OrnateDivider, ToranaBorder } from './motifs/SouthIndianMotifs';

export function FooterSection() {
  return (
    <footer className="relative overflow-hidden border-t border-gold/30 bg-gradient-to-b from-orchid-light to-champagne/55 pt-20 pb-16 text-center sm:pt-24 sm:pb-20">
      <div className="pointer-events-none absolute inset-x-0 top-0 text-gold/50">
        <ToranaBorder className="mx-auto h-9 w-full max-w-5xl" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mx-auto flex max-w-2xl flex-col items-center px-6"
      >
        <p className="max-w-lg font-serif text-xl leading-relaxed text-espresso italic sm:text-2xl">
          &ldquo;{WEDDING.closingNote}&rdquo;
        </p>

        <OrnateDivider className="my-7 w-52 text-gold sm:w-64" />

        <MonogramCrest size={172} className="h-auto w-[150px] opacity-95 sm:w-[175px]" />

        <p className="mt-5 font-display text-lg tracking-[0.12em] text-espresso sm:text-xl">
          Harini <span className="royal-ampersand mx-1 text-2xl">&amp;</span> Shiva Prasad
        </p>

        <p className="mt-2 font-body text-[11px] font-medium tracking-[0.26em] text-gold-deep uppercase">
          {WEDDING.dateSummary}
        </p>

        <p className="mt-1 font-body text-[10px] tracking-[0.22em] text-bronze uppercase">
          Bengaluru
        </p>

        <div className="mt-10 h-px w-16 bg-gold/50" />

        <p className="mt-5 font-heading text-[10px] tracking-[0.32em] text-gold-deep/85 uppercase">
          {WEDDING.closingMantra}
        </p>
      </motion.div>
    </footer>
  );
}
