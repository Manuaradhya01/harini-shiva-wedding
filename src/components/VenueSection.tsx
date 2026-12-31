import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ExternalLink, MapPin, Navigation } from 'lucide-react';
import { WEDDING } from '../data/wedding';
import { CornerFlourish, OrnateDivider, TempleArchTop } from './motifs/SouthIndianMotifs';

export function VenueSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const archY = useTransform(scrollYProgress, [0, 1], [6, -4]);

  return (
    <section
      id="venue"
      ref={sectionRef}
      className="relative overflow-hidden border-t border-gold/25 bg-gradient-to-b from-champagne/25 via-orchid to-champagne/30 py-24 sm:py-28 lg:py-32"
    >
      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="font-body text-[10px] font-medium tracking-[0.3em] text-gold-deep uppercase sm:text-[11px]">
            Where We Celebrate
          </p>
          <h2 className="mt-3 font-heading text-2xl font-normal tracking-[0.14em] text-espresso uppercase sm:text-3xl md:text-4xl">
            The Venue
          </h2>
          <OrnateDivider className="mx-auto my-5 w-52 text-gold sm:w-64" />
        </motion.div>

        {/* Ornate Temple-Arch Gold-Bordered Venue Card */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto mt-10 max-w-3xl"
        >
          {/* Decorative Temple Arch Crown */}
          <motion.div
            style={{ y: archY }}
            className="pointer-events-none relative z-10 mx-auto -mb-1 w-[94%] max-w-2xl text-gold/85"
          >
            <TempleArchTop className="h-auto w-full" />
          </motion.div>

          <div className="relative overflow-hidden rounded-2xl border border-gold/60 bg-orchid-light/95 px-6 pt-12 pb-8 shadow-[0_24px_60px_-24px_rgba(44,36,30,0.2)] sm:px-10 sm:pt-14 sm:pb-10">
            <div className="pointer-events-none absolute inset-2.5 rounded-xl border border-gold/25" />

            <CornerFlourish className="pointer-events-none absolute bottom-2 left-2 h-7 w-7 -rotate-90 text-gold/70" />
            <CornerFlourish className="pointer-events-none absolute right-2 bottom-2 h-7 w-7 rotate-180 text-gold/70" />

            {/* Entire Venue Address Block is clickable */}
            <a
              href={WEDDING.venue.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex flex-col items-center rounded-xl px-4 py-3 transition-colors duration-300 hover:bg-champagne/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              aria-label="Open Sri Manjunatha Swamy Kalyana Mantapa in Google Maps"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-gold/55 bg-champagne/50 text-gold-deep transition-transform duration-300 group-hover:scale-105">
                <MapPin className="h-5 w-5" strokeWidth={1.6} />
              </div>

              <h3 className="font-heading text-xl font-medium tracking-[0.08em] text-espresso uppercase transition-colors group-hover:text-gold-deep sm:text-2xl md:text-[26px]">
                {WEDDING.venue.name}
              </h3>

              <p className="mt-3 font-serif text-lg leading-relaxed text-bronze sm:text-xl">
                {WEDDING.venue.addressLine1}
                <br />
                {WEDDING.venue.addressLine2}
              </p>

              <span className="mt-2 inline-flex items-center gap-1.5 font-body text-[10px] font-medium tracking-[0.2em] text-gold-deep/85 uppercase opacity-80 transition-opacity group-hover:opacity-100">
                Tap address for directions
                <ExternalLink className="h-3 w-3" />
              </span>
            </a>

            {/* Prominent Gold Open in Google Maps Button */}
            <div className="mt-6 flex justify-center">
              <a
                href={WEDDING.venue.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="gold-button inline-flex items-center gap-2.5 rounded-full border border-gold-deep/40 px-8 py-3.5 font-heading text-[11px] font-medium tracking-[0.2em] text-orchid-light uppercase shadow-[0_10px_28px_-10px_rgba(154,123,62,0.55)] hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-deep focus-visible:ring-offset-2 focus-visible:ring-offset-orchid-light"
              >
                <Navigation className="h-3.5 w-3.5" strokeWidth={1.8} />
                <span>Open in Google Maps</span>
              </a>
            </div>

            {/* Functional Embedded Google Map */}
            <div className="vintage-map-wrap relative mt-9">
              <iframe
                title="Sri Manjunatha Swamy Kalyana Mantapa"
                src={WEDDING.venue.embedUrl}
                width="100%"
                height="320"
                className="vintage-map block w-full bg-champagne/25"
                style={{
                  border: '1px solid #C5A059',
                  borderRadius: '8px',
                  filter: 'sepia(18%) contrast(95%)',
                  minHeight: '320px',
                }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
