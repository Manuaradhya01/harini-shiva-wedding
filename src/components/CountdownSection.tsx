import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { WEDDING } from '../data/wedding';
import { CornerFlourish, LotusMandala, OrnateDivider } from './motifs/SouthIndianMotifs';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  hasPassed: boolean;
}

const TARGET_TIME = new Date(WEDDING.muhurthamIso).getTime();

function computeTimeLeft(): TimeLeft {
  const now = Date.now();
  const diff = TARGET_TIME - now;

  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, hasPassed: true };
  }

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    hasPassed: false,
  };
}

function pad(value: number, minDigits = 2): string {
  return String(value).padStart(minDigits, '0');
}

export function CountdownSection() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() => computeTimeLeft());
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const mandalaY = useTransform(scrollYProgress, [0, 1], [-45, 45]);
  const mandalaRotate = useTransform(scrollYProgress, [0, 1], [-12, 18]);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setTimeLeft(computeTimeLeft());
    }, 1000);
    return () => window.clearInterval(interval);
  }, []);

  const units = [
    { label: 'Days', value: pad(timeLeft.days, timeLeft.days >= 100 ? 3 : 2) },
    { label: 'Hours', value: pad(timeLeft.hours) },
    { label: 'Minutes', value: pad(timeLeft.minutes) },
    { label: 'Seconds', value: pad(timeLeft.seconds) },
  ];

  return (
    <section
      id="countdown"
      ref={sectionRef}
      className="relative overflow-hidden py-24 sm:py-28 lg:py-32"
    >
      {/* Parallax Lotus Mandala Watermark */}
      <motion.div
        style={{ y: mandalaY, rotate: mandalaRotate }}
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-gold opacity-[0.075]"
        aria-hidden="true"
      >
        <LotusMandala className="h-[460px] w-[460px] sm:h-[580px] sm:w-[580px]" />
      </motion.div>

      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="font-body text-[10px] font-medium tracking-[0.3em] text-gold-deep uppercase sm:text-[11px]">
            Counting Down to the Auspicious Hour
          </p>
          <h2 className="mt-3 font-heading text-2xl font-normal tracking-[0.14em] text-espresso uppercase sm:text-3xl md:text-4xl">
            The Muhurtham
          </h2>
          <OrnateDivider className="mx-auto my-5 w-52 text-gold sm:w-64" />
          <p className="font-serif text-lg text-bronze italic sm:text-xl">
            Thursday, 11 February 2027 · 10:30 AM IST
          </p>
        </motion.div>

        {timeLeft.hasPassed ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 'some' }}
            className="mx-auto mt-12 max-w-lg rounded-2xl border border-gold/50 bg-champagne/40 px-8 py-10"
          >
            <p className="font-serif text-2xl text-espresso italic">
              The auspicious Muhurtham has arrived.
            </p>
            <p className="mt-2 font-body text-xs tracking-[0.16em] text-bronze uppercase">
              With love and gratitude for your blessings
            </p>
          </motion.div>
        ) : (
          <div className="mt-12 grid grid-cols-2 gap-4 sm:mt-14 sm:grid-cols-4 sm:gap-6">
            {units.map((unit, index) => (
              <motion.div
                key={unit.label}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{
                  duration: 0.75,
                  delay: index * 0.09,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group relative flex flex-col items-center justify-center rounded-xl border border-gold/55 bg-gradient-to-b from-orchid-light/95 to-champagne/65 px-4 py-7 shadow-[0_14px_38px_-18px_rgba(44,36,30,0.16)] backdrop-blur-xs transition-transform duration-300 hover:-translate-y-1 sm:py-9"
              >
                {/* Delicate corner accents */}
                <CornerFlourish className="pointer-events-none absolute top-1.5 left-1.5 h-5 w-5 text-gold/70" />
                <CornerFlourish className="pointer-events-none absolute right-1.5 bottom-1.5 h-5 w-5 rotate-180 text-gold/70" />

                <span className="font-heading text-4xl font-normal tracking-[0.06em] text-espresso tabular-nums sm:text-[44px]">
                  {unit.value}
                </span>
                <span className="my-2.5 h-px w-8 bg-gold/60 transition-all duration-300 group-hover:w-12" />
                <span className="font-body text-[10px] font-medium tracking-[0.26em] text-gold-deep uppercase">
                  {unit.label}
                </span>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
