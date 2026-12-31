import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { CurtainOverlay } from './components/CurtainOverlay';
import { MusicToggle } from './components/MusicToggle';
import { CountdownSection } from './components/CountdownSection';
import { FamiliesSection } from './components/FamiliesSection';
import { EventsSection } from './components/EventsSection';
import { VenueSection } from './components/VenueSection';
import { FooterSection } from './components/FooterSection';
import {
  CornerMandala,
  GaneshaMotif,
  LotusMandala,
  MonogramCrest,
  OrnateDivider,
  ToranaBorder,
} from './components/motifs/SouthIndianMotifs';
import { WEDDING } from './data/wedding';
import { useDivineAudio } from './hooks/useDivineAudio';

export default function App() {
  const [curtainOpen, setCurtainOpen] = useState(false);
  const [curtainUnmounted, setCurtainUnmounted] = useState(false);
  const audio = useDivineAudio();

  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress: pageProgress } = useScroll();
  const smoothProgress = useSpring(pageProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroMandalaY = useTransform(heroScroll, [0, 1], [0, 130]);
  const heroArchY = useTransform(heroScroll, [0, 1], [0, 48]);
  const heroContentY = useTransform(heroScroll, [0, 1], [0, 72]);
  const heroOpacity = useTransform(heroScroll, [0, 0.85], [1, 0.15]);

  // Lock page scrolling while curtain overlay is closed
  useEffect(() => {
    if (!curtainOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [curtainOpen]);

  const handleOpenInvitation = useCallback(() => {
    setCurtainOpen(true);
    void audio.play();
    // Unmount curtains after silk drape animation completes
    window.setTimeout(() => {
      setCurtainUnmounted(true);
    }, 1700);
  }, [audio]);

  const scrollToCountdown = useCallback(() => {
    const el = document.getElementById('countdown');
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  return (
    <div className="paper-texture paper-grain relative min-h-[100svh] text-espresso">
      {/* Subtle Top Antique Gold Scroll Progress Bar */}
      <motion.div
        style={{ scaleX: smoothProgress }}
        className="fixed inset-x-0 top-0 z-30 h-[2px] origin-left bg-gradient-to-r from-gold-deep via-gold to-gold-soft"
        aria-hidden="true"
      />

      {/* Full-Screen Royal Curtain-Opening Intro */}
      <CurtainOverlay
        isOpen={curtainOpen}
        isUnmounted={curtainUnmounted}
        onOpen={handleOpenInvitation}
      />

      {/* Floating Circular Gold Music Toggle */}
      <MusicToggle
        isPlaying={audio.isPlaying}
        sourceMode={audio.sourceMode}
        visible={curtainOpen}
        onToggle={audio.toggle}
      />

      <main className="relative z-10">
        {/* ================= HERO SECTION ================= */}
        <section
          ref={heroRef}
          className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-4 pt-12 pb-12 text-center sm:px-8 sm:pt-16 sm:pb-16"
        >
          {/* Delicate Torana Mango-Leaf Garland at Top */}
          <div className="pointer-events-none absolute inset-x-0 top-0 text-gold/55">
            <ToranaBorder className="mx-auto h-9 w-full max-w-6xl sm:h-11" />
          </div>

          {/* Faint Corner South Indian Mandala Watermarks */}
          <CornerMandala className="pointer-events-none absolute top-0 left-0 h-36 w-36 text-gold/20 sm:h-52 sm:w-52 lg:h-64 lg:w-64" />
          <CornerMandala className="pointer-events-none absolute top-0 right-0 h-36 w-36 scale-x-[-1] text-gold/20 sm:h-52 sm:w-52 lg:h-64 lg:w-64" />
          <CornerMandala className="pointer-events-none absolute bottom-0 left-0 h-36 w-36 scale-y-[-1] text-gold/20 sm:h-52 sm:w-52 lg:h-64 lg:w-64" />
          <CornerMandala className="pointer-events-none absolute right-0 bottom-0 h-36 w-36 scale-[-1] text-gold/20 sm:h-52 sm:w-52 lg:h-64 lg:w-64" />

          {/* Faint Ambient Rotating Lotus Mandala Watermark */}
          <motion.div
            style={{ y: heroMandalaY }}
            className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-gold opacity-[0.065]"
            aria-hidden="true"
          >
            <LotusMandala className="mandala-spin h-[460px] w-[460px] sm:h-[640px] sm:w-[640px] lg:h-[760px] lg:w-[760px]" />
          </motion.div>

          {/* Royal Double-Rule Gold-Foil Stationery Card Frame */}
          <motion.div
            style={{ y: heroArchY }}
            className="relative z-10 mx-auto w-full max-w-[660px] rounded-2xl border border-gold/55 bg-gradient-to-b from-orchid-light/82 via-orchid/78 to-champagne/35 p-2 shadow-[0_26px_70px_-30px_rgba(154,123,62,0.28)] backdrop-blur-[2px] sm:p-2.5"
          >
            <div className="relative overflow-hidden rounded-xl border border-gold/35 px-5 py-10 sm:px-10 sm:py-12 md:px-14">
              {/* Subtle inner corner mandala accents */}
              <CornerMandala className="pointer-events-none absolute top-0 left-0 h-20 w-20 text-gold/25 sm:h-24 sm:w-24" />
              <CornerMandala className="pointer-events-none absolute top-0 right-0 h-20 w-20 scale-x-[-1] text-gold/25 sm:h-24 sm:w-24" />
              <CornerMandala className="pointer-events-none absolute bottom-0 left-0 h-20 w-20 scale-y-[-1] text-gold/25 sm:h-24 sm:w-24" />
              <CornerMandala className="pointer-events-none absolute right-0 bottom-0 h-20 w-20 scale-[-1] text-gold/25 sm:h-24 sm:w-24" />

              <motion.div
                style={{ y: heroContentY, opacity: heroOpacity }}
                className="relative z-10 flex flex-col items-center"
              >
                {/* Minimal Gold Ganesha Icon + Flanked Invocation */}
                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  animate={curtainOpen ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
                  transition={{ duration: 0.9, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="flex flex-col items-center"
                >
                  <GaneshaMotif className="h-12 w-12 text-gold-deep sm:h-14 sm:w-14" />
                  <div className="mt-2 flex items-center justify-center gap-2.5 sm:gap-3">
                    <span className="tapered-line-left w-7 sm:w-10" aria-hidden="true" />
                    <span className="h-1.5 w-1.5 rotate-45 border border-gold/80" aria-hidden="true" />
                    <p className="font-heading text-[10px] font-normal tracking-[0.26em] text-gold-deep uppercase sm:text-[11px]">
                      {WEDDING.invocation}
                    </p>
                    <span className="h-1.5 w-1.5 rotate-45 border border-gold/80" aria-hidden="true" />
                    <span className="tapered-line-right w-7 sm:w-10" aria-hidden="true" />
                  </div>
                </motion.div>

                {/* Intertwined Royal HS Monogram with White-and-Champagne Orchids */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={curtainOpen ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.92 }}
                  transition={{ duration: 0.95, delay: 0.65, ease: [0.22, 1, 0.36, 1] }}
                  className="my-5 sm:my-6"
                >
                  <MonogramCrest
                    size={240}
                    className="h-auto w-[195px] drop-shadow-[0_10px_24px_rgba(154,123,62,0.12)] sm:w-[235px] md:w-[255px]"
                  />
                </motion.div>

                {/* Bride & Groom Names in Exact Regal Roman Serif Hierarchy */}
                <motion.div
                  initial={{ opacity: 0, y: 22 }}
                  animate={curtainOpen ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 }}
                  transition={{ duration: 1, delay: 0.85, ease: [0.22, 1, 0.36, 1] }}
                  className="flex flex-col items-center"
                >
                  {/* Bride */}
                  <span className="font-serif text-base font-normal tracking-[0.1em] text-bronze italic sm:text-lg">
                    {WEDDING.bride.prefix}
                  </span>
                  <h1 className="gold-text mt-1 font-heading text-[30px] leading-[1.15] font-medium tracking-[0.16em] uppercase sm:text-[40px] md:text-[46px]">
                    {WEDDING.bride.name}
                  </h1>

                  {/* Refined Italic Royal Ampersand with Tapered Gold Divider Lines */}
                  <div className="my-3.5 flex items-center justify-center gap-4 sm:my-4 sm:gap-5">
                    <span className="tapered-line-left w-14 sm:w-20" aria-hidden="true" />
                    <span className="royal-ampersand text-[26px] sm:text-[32px]">&amp;</span>
                    <span className="tapered-line-right w-14 sm:w-20" aria-hidden="true" />
                  </div>

                  {/* Groom */}
                  <span className="font-serif text-base font-normal tracking-[0.1em] text-bronze italic sm:text-lg">
                    {WEDDING.groom.prefix}
                  </span>
                  <h2 className="gold-text mt-1 font-heading text-[26px] leading-[1.15] font-medium tracking-[0.13em] uppercase sm:text-[36px] md:text-[42px]">
                    {WEDDING.groom.name}
                  </h2>
                </motion.div>

                <OrnateDivider className="my-6 w-48 text-gold sm:w-60" />

                {/* Invitation Tagline */}
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={curtainOpen ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
                  transition={{ duration: 0.9, delay: 1.05, ease: [0.22, 1, 0.36, 1] }}
                  className="max-w-md"
                >
                  <p className="font-serif text-lg leading-relaxed text-espresso/85 italic sm:text-[21px]">
                    {WEDDING.tagline}
                  </p>
                  <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-gold/50 bg-champagne/45 px-5 py-1.5 font-body text-[10px] font-medium tracking-[0.24em] text-espresso uppercase sm:text-[11px]">
                    <span>{WEDDING.dateSummary}</span>
                    <span className="text-gold-deep">·</span>
                    <span>Bengaluru</span>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </motion.div>

          {/* Animated Scroll-Down Indicator */}
          <motion.button
            type="button"
            onClick={scrollToCountdown}
            initial={{ opacity: 0 }}
            animate={curtainOpen ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.8, delay: 1.4 }}
            className="relative z-10 mt-8 flex cursor-pointer flex-col items-center gap-1.5 text-gold-deep/85 transition-colors hover:text-gold-deep focus:outline-none"
            aria-label="Scroll down to countdown"
          >
            <span className="font-body text-[9px] font-medium tracking-[0.3em] uppercase">
              Scroll
            </span>
            <motion.span
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            >
              <ChevronDown className="h-5 w-5" strokeWidth={1.4} />
            </motion.span>
          </motion.button>
        </section>

        {/* ================= COUNTDOWN SECTION ================= */}
        <CountdownSection />

        {/* ================= FAMILIES / BLESSINGS SECTION ================= */}
        <FamiliesSection />

        {/* ================= WEDDING EVENTS SECTION ================= */}
        <EventsSection />

        {/* ================= VENUE & MAPS SECTION ================= */}
        <VenueSection />

        {/* ================= CLOSING BLESSINGS / FOOTER ================= */}
        <FooterSection />
      </main>
    </div>
  );
}
