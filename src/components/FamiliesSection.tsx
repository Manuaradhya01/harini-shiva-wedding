import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { WEDDING } from '../data/wedding';
import { CornerFlourish, OrnateDivider, ToranaBorder } from './motifs/SouthIndianMotifs';

export function FamiliesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const leftCardY = useTransform(scrollYProgress, [0, 1], [18, -18]);
  const rightCardY = useTransform(scrollYProgress, [0, 1], [-12, 12]);

  return (
    <section
      id="families"
      ref={sectionRef}
      className="relative overflow-hidden border-y border-gold/25 bg-gradient-to-b from-champagne/25 via-orchid-light/70 to-champagne/25 py-24 sm:py-28 lg:py-32"
    >
      {/* Subtle Top Torana Garland */}
      <div className="pointer-events-none absolute inset-x-0 top-0 text-gold/55">
        <ToranaBorder className="mx-auto h-9 w-full max-w-5xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-5xl px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="font-body text-[10px] font-medium tracking-[0.3em] text-gold-deep uppercase sm:text-[11px]">
            With the Blessings of the Almighty &amp; Elders
          </p>
          <h2 className="mt-3 font-heading text-2xl font-normal tracking-[0.14em] text-espresso uppercase sm:text-3xl md:text-4xl">
            Our Families
          </h2>
          <OrnateDivider className="mx-auto my-5 w-52 text-gold sm:w-64" />
        </motion.div>

        {/* Symmetric Two-Column Parents Layout */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto mt-12 rounded-2xl border border-gold/45 bg-orchid-light/90 px-6 py-12 shadow-[0_20px_50px_-24px_rgba(44,36,30,0.16)] sm:px-10 sm:py-14 md:px-14"
        >
          <CornerFlourish className="pointer-events-none absolute top-2.5 left-2.5 h-8 w-8 text-gold/70 sm:h-10 sm:w-10" />
          <CornerFlourish className="pointer-events-none absolute top-2.5 right-2.5 h-8 w-8 rotate-90 text-gold/70 sm:h-10 sm:w-10" />
          <CornerFlourish className="pointer-events-none absolute bottom-2.5 left-2.5 h-8 w-8 -rotate-90 text-gold/70 sm:h-10 sm:w-10" />
          <CornerFlourish className="pointer-events-none absolute right-2.5 bottom-2.5 h-8 w-8 rotate-180 text-gold/70 sm:h-10 sm:w-10" />

          <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-[1fr_auto_1fr] md:gap-12">
            {/* Bride's Parents */}
            <motion.div style={{ y: leftCardY }} className="flex flex-col items-center">
              <p className="font-body text-[10px] font-semibold tracking-[0.28em] text-gold-deep uppercase">
                Bride&apos;s Parents
              </p>
              <span className="mt-2 font-serif text-sm text-bronze italic">
                {WEDDING.bride.relationLabel} {WEDDING.bride.name}
              </span>
              <div className="my-4 h-px w-12 bg-gold/60" />
              <p className="font-serif text-2xl font-medium tracking-[0.02em] text-espresso sm:text-[26px]">
                {WEDDING.bride.parents[0]}
              </p>
              <span className="royal-ampersand my-1.5 text-xl sm:text-2xl">&amp;</span>
              <p className="font-serif text-2xl font-medium tracking-[0.02em] text-espresso sm:text-[26px]">
                {WEDDING.bride.parents[1]}
              </p>
            </motion.div>

            {/* Center Gold Divider (Horizontal on Mobile, Vertical on Desktop) */}
            <div className="flex items-center justify-center md:flex-col">
              <div className="h-px w-20 bg-gradient-to-r from-transparent via-gold/70 to-gold/70 md:h-20 md:w-px md:bg-gradient-to-b" />
              <div className="mx-3 flex h-8 w-8 items-center justify-center rounded-full border border-gold/60 bg-champagne/40 md:mx-0 md:my-3">
                <span className="h-1.5 w-1.5 rotate-45 bg-gold-deep" />
              </div>
              <div className="h-px w-20 bg-gradient-to-l from-transparent via-gold/70 to-gold/70 md:h-20 md:w-px md:bg-gradient-to-t" />
            </div>

            {/* Groom's Parents */}
            <motion.div style={{ y: rightCardY }} className="flex flex-col items-center">
              <p className="font-body text-[10px] font-semibold tracking-[0.28em] text-gold-deep uppercase">
                Groom&apos;s Parents
              </p>
              <span className="mt-2 font-serif text-sm text-bronze italic">
                {WEDDING.groom.relationLabel} {WEDDING.groom.name}
              </span>
              <div className="my-4 h-px w-12 bg-gold/60" />
              <p className="font-serif text-2xl font-medium tracking-[0.02em] text-espresso sm:text-[26px]">
                {WEDDING.groom.parents[0]}
              </p>
              <span className="royal-ampersand my-1.5 text-xl sm:text-2xl">&amp;</span>
              <p className="font-serif text-2xl font-medium tracking-[0.02em] text-espresso sm:text-[26px]">
                {WEDDING.groom.parents[1]}
              </p>
            </motion.div>
          </div>

          {/* Warm Hosts / Brothers Line */}
          <div className="mt-12 border-t border-gold/30 pt-9">
            <p className="font-body text-[10px] font-medium tracking-[0.26em] text-gold-deep uppercase sm:text-[11px]">
              With love &amp; regards from brothers
            </p>
            <p className="mt-3 font-serif text-xl font-medium tracking-[0.02em] text-espresso sm:text-2xl">
              {WEDDING.brothers}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
