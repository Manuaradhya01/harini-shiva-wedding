import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { CalendarPlus, Clock, MapPin } from 'lucide-react';
import { buildGoogleCalendarUrl, WEDDING } from '../data/wedding';
import {
  CornerFlourish,
  DiyaMotif,
  KalashaMotif,
  LotusMandala,
  OrnateDivider,
} from './motifs/SouthIndianMotifs';

export function EventsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const lotusLeftY = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const lotusRightY = useTransform(scrollYProgress, [0, 1], [-50, 50]);

  return (
    <section
      id="events"
      ref={sectionRef}
      className="relative overflow-hidden py-24 sm:py-28 lg:py-32"
    >
      {/* Floating Parallax Lotus Watermarks */}
      <motion.div
        style={{ y: lotusLeftY }}
        className="pointer-events-none absolute -left-24 top-12 text-gold opacity-[0.075] sm:-left-16"
        aria-hidden="true"
      >
        <LotusMandala className="h-72 w-72 sm:h-96 sm:w-96" />
      </motion.div>
      <motion.div
        style={{ y: lotusRightY }}
        className="pointer-events-none absolute -right-24 bottom-8 text-gold opacity-[0.075] sm:-right-16"
        aria-hidden="true"
      >
        <LotusMandala className="h-72 w-72 sm:h-96 sm:w-96" />
      </motion.div>

      <div className="relative z-10 mx-auto max-w-5xl px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="font-body text-[10px] font-medium tracking-[0.3em] text-gold-deep uppercase sm:text-[11px]">
            Auspicious Celebrations
          </p>
          <h2 className="mt-3 font-heading text-2xl font-normal tracking-[0.14em] text-espresso uppercase sm:text-3xl md:text-4xl">
            Wedding Events
          </h2>
          <OrnateDivider className="mx-auto my-5 w-52 text-gold sm:w-64" />
          <p className="mx-auto max-w-xl font-serif text-lg text-bronze italic sm:text-xl">
            Join us as two souls unite in sacred tradition, joy, and togetherness.
          </p>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2 lg:gap-10">
          {WEDDING.events.map((event, idx) => {
            const isReception = event.id === 'reception';
            const calendarUrl = buildGoogleCalendarUrl(event);

            return (
              <motion.article
                key={event.id}
                initial={{ opacity: 0, y: 34 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{
                  duration: 0.85,
                  delay: idx * 0.14,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group relative flex flex-col items-center rounded-2xl border border-gold/55 bg-gradient-to-b from-orchid-light/95 via-orchid/95 to-champagne/55 px-7 py-11 shadow-[0_20px_50px_-24px_rgba(44,36,30,0.18)] transition-all duration-500 hover:-translate-y-1.5 hover:border-gold-deep/70 hover:shadow-[0_26px_60px_-22px_rgba(154,123,62,0.28)] sm:px-10 sm:py-12"
              >
                {/* Inner hairline frame */}
                <div className="pointer-events-none absolute inset-3 rounded-xl border border-gold/25" />

                {/* Corner flourishes */}
                <CornerFlourish className="pointer-events-none absolute top-2 left-2 h-7 w-7 text-gold/75" />
                <CornerFlourish className="pointer-events-none absolute top-2 right-2 h-7 w-7 rotate-90 text-gold/75" />
                <CornerFlourish className="pointer-events-none absolute bottom-2 left-2 h-7 w-7 -rotate-90 text-gold/75" />
                <CornerFlourish className="pointer-events-none absolute right-2 bottom-2 h-7 w-7 rotate-180 text-gold/75" />

                {/* Traditional Emblem */}
                <div className="flex h-16 w-16 items-center justify-center rounded-full border border-gold/50 bg-champagne/45 text-gold-deep transition-transform duration-500 group-hover:scale-105">
                  {isReception ? (
                    <DiyaMotif className="h-9 w-9" />
                  ) : (
                    <KalashaMotif className="h-9 w-9" />
                  )}
                </div>

                <h3 className="mt-6 font-heading text-2xl font-normal tracking-[0.16em] text-espresso uppercase sm:text-[26px]">
                  {event.title}
                </h3>
                <p className="mt-1.5 font-serif text-base text-gold-deep italic sm:text-lg">
                  {event.subtitle}
                </p>

                <OrnateDivider className="my-5 w-36 text-gold/80" />

                {/* Date & Time */}
                <p className="font-heading text-sm font-medium tracking-[0.14em] text-espresso uppercase sm:text-[15px]">
                  {event.date}
                </p>
                <div className="mt-2.5 flex items-center justify-center gap-2 font-body text-sm font-normal tracking-[0.06em] text-gold-deep">
                  <Clock className="h-4 w-4 text-gold" strokeWidth={1.6} />
                  <span>{event.time}</span>
                </div>

                <div className="mt-4 flex items-center justify-center gap-1.5 font-body text-xs tracking-[0.04em] text-bronze">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-gold" strokeWidth={1.6} />
                  <span>Sri Manjunatha Swamy Kalyana Mantapa</span>
                </div>

                <p className="mt-4 max-w-xs font-serif text-base leading-relaxed text-bronze italic">
                  {event.note}
                </p>

                {/* Add to Google Calendar CTA */}
                <a
                  href={calendarUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 inline-flex items-center gap-2.5 rounded-full border border-gold-deep/65 bg-orchid-light px-6 py-2.5 font-heading text-[10px] font-medium tracking-[0.2em] text-gold-deep uppercase shadow-xs transition-all duration-300 hover:border-gold-deep hover:bg-gold-deep hover:text-orchid-light focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                >
                  <CalendarPlus className="h-3.5 w-3.5" strokeWidth={1.7} />
                  <span>Add to Calendar</span>
                </a>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
