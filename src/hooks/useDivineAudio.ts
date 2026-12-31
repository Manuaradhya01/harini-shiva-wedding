import { useCallback, useEffect, useRef, useState } from 'react';

// Carnatic Raga Mohanam scale notes (Hz) for gentle ambient chimes
const MOHANAM_NOTES = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 587.33, 659.25];

// Gentle tanpura drone frequencies (C / G / C)
const TANPURA_STRINGS = [
  { freq: 130.81, gain: 0.11, detune: -2 },
  { freq: 196.0, gain: 0.085, detune: 1.5 },
  { freq: 261.63, gain: 0.06, detune: 0 },
  { freq: 261.63, gain: 0.04, detune: 3 },
];

export type AudioSourceMode = 'mp3' | 'ambient';

export function useDivineAudio() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [sourceMode, setSourceMode] = useState<AudioSourceMode>(
    __HAS_DIVINE_MP3__ ? 'mp3' : 'ambient'
  );

  const audioElRef = useRef<HTMLAudioElement | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const chimeTimerRef = useRef<number | null>(null);
  const fadeTimerRef = useRef<number | null>(null);
  const isPlayingRef = useRef(false);

  const clearChimeTimer = useCallback(() => {
    if (chimeTimerRef.current !== null) {
      window.clearTimeout(chimeTimerRef.current);
      chimeTimerRef.current = null;
    }
  }, []);

  const clearFadeTimer = useCallback(() => {
    if (fadeTimerRef.current !== null) {
      window.clearInterval(fadeTimerRef.current);
      fadeTimerRef.current = null;
    }
  }, []);

  const scheduleAmbientChime = useCallback(() => {
    clearChimeTimer();
    const delay = 2800 + Math.random() * 2600;
    chimeTimerRef.current = window.setTimeout(() => {
      const ctx = audioCtxRef.current;
      const master = masterGainRef.current;
      if (!ctx || !master || !isPlayingRef.current || ctx.state !== 'running') {
        return;
      }

      const now = ctx.currentTime;
      const freq = MOHANAM_NOTES[Math.floor(Math.random() * MOHANAM_NOTES.length)];

      // Soft flute/veena-like sine + subtle harmonic
      const osc = ctx.createOscillator();
      const harmonic = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const env = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);

      harmonic.type = 'triangle';
      harmonic.frequency.setValueAtTime(freq * 2, now);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(980, now);
      filter.frequency.exponentialRampToValueAtTime(340, now + 3.6);

      const harmonicGain = ctx.createGain();
      harmonicGain.gain.setValueAtTime(0.18, now);

      env.gain.setValueAtTime(0.0001, now);
      env.gain.exponentialRampToValueAtTime(0.048, now + 0.18);
      env.gain.exponentialRampToValueAtTime(0.0001, now + 3.8);

      osc.connect(filter);
      harmonic.connect(harmonicGain);
      harmonicGain.connect(filter);
      filter.connect(env);
      env.connect(master);

      osc.start(now);
      harmonic.start(now);
      osc.stop(now + 4.0);
      harmonic.stop(now + 4.0);

      scheduleAmbientChime();
    }, delay);
  }, [clearChimeTimer]);

  const initAmbientSynth = useCallback(() => {
    if (audioCtxRef.current) return audioCtxRef.current;

    const AudioCtx =
      window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;

    const ctx = new AudioCtx();
    const master = ctx.createGain();
    master.gain.setValueAtTime(0.0001, ctx.currentTime);

    const warmthFilter = ctx.createBiquadFilter();
    warmthFilter.type = 'lowpass';
    warmthFilter.frequency.setValueAtTime(520, ctx.currentTime);
    warmthFilter.Q.setValueAtTime(1.1, ctx.currentTime);

    warmthFilter.connect(master);
    master.connect(ctx.destination);

    // Subtle slow breathing LFO on filter cutoff
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.type = 'sine';
    lfo.frequency.setValueAtTime(0.11, ctx.currentTime);
    lfoGain.gain.setValueAtTime(110, ctx.currentTime);
    lfo.connect(lfoGain);
    lfoGain.connect(warmthFilter.frequency);
    lfo.start();

    // Warm layered tanpura drone voices
    TANPURA_STRINGS.forEach((str, idx) => {
      const osc = ctx.createOscillator();
      const strGain = ctx.createGain();
      const ampLfo = ctx.createOscillator();
      const ampLfoGain = ctx.createGain();

      osc.type = idx === 0 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(str.freq, ctx.currentTime);
      osc.detune.setValueAtTime(str.detune, ctx.currentTime);

      strGain.gain.setValueAtTime(str.gain, ctx.currentTime);

      ampLfo.type = 'sine';
      ampLfo.frequency.setValueAtTime(0.18 + idx * 0.07, ctx.currentTime);
      ampLfoGain.gain.setValueAtTime(str.gain * 0.25, ctx.currentTime);

      ampLfo.connect(ampLfoGain);
      ampLfoGain.connect(strGain.gain);

      osc.connect(strGain);
      strGain.connect(warmthFilter);

      osc.start();
      ampLfo.start();
    });

    audioCtxRef.current = ctx;
    masterGainRef.current = master;
    setSourceMode('ambient');
    return ctx;
  }, []);

  const startAmbient = useCallback(async () => {
    const ctx = initAmbientSynth();
    if (!ctx || !masterGainRef.current) return false;

    if (ctx.state === 'suspended') {
      await ctx.resume();
    }

    const now = ctx.currentTime;
    masterGainRef.current.gain.cancelScheduledValues(now);
    masterGainRef.current.gain.setValueAtTime(Math.max(masterGainRef.current.gain.value, 0.0001), now);
    masterGainRef.current.gain.exponentialRampToValueAtTime(0.55, now + 1.4);

    isPlayingRef.current = true;
    setIsPlaying(true);
    scheduleAmbientChime();
    return true;
  }, [initAmbientSynth, scheduleAmbientChime]);

  const stopAmbient = useCallback(() => {
    clearChimeTimer();
    const ctx = audioCtxRef.current;
    const master = masterGainRef.current;
    if (!ctx || !master) return;

    const now = ctx.currentTime;
    master.gain.cancelScheduledValues(now);
    master.gain.setValueAtTime(Math.max(master.gain.value, 0.0001), now);
    master.gain.exponentialRampToValueAtTime(0.0001, now + 0.55);
  }, [clearChimeTimer]);

  const fadeAudioElement = useCallback(
    (el: HTMLAudioElement, targetVolume: number, durationMs: number, pauseAtEnd = false) => {
      clearFadeTimer();
      const startVol = el.volume;
      const delta = targetVolume - startVol;
      const steps = 20;
      const stepMs = durationMs / steps;
      let count = 0;

      fadeTimerRef.current = window.setInterval(() => {
        count += 1;
        const progress = Math.min(count / steps, 1);
        el.volume = Math.max(0, Math.min(1, startVol + delta * progress));
        if (progress >= 1) {
          clearFadeTimer();
          if (pauseAtEnd) el.pause();
        }
      }, stepMs);
    },
    [clearFadeTimer]
  );

  const play = useCallback(async () => {
    if (__HAS_DIVINE_MP3__) {
      try {
        if (!audioElRef.current) {
          const el = new Audio('/audio/divine-tune.mp3');
          el.loop = true;
          el.preload = 'auto';
          el.volume = 0;
          el.addEventListener('error', () => {
            setSourceMode('ambient');
            void startAmbient();
          });
          audioElRef.current = el;
        }
        const el = audioElRef.current;
        await el.play();
        setSourceMode('mp3');
        isPlayingRef.current = true;
        setIsPlaying(true);
        fadeAudioElement(el, 0.45, 1400, false);
        return;
      } catch {
        // Fallback seamlessly to Web Audio API ambient drone
      }
    }

    await startAmbient();
  }, [fadeAudioElement, startAmbient]);

  const pause = useCallback(() => {
    isPlayingRef.current = false;
    setIsPlaying(false);

    if (audioElRef.current && !audioElRef.current.paused) {
      fadeAudioElement(audioElRef.current, 0, 500, true);
    }
    stopAmbient();
  }, [fadeAudioElement, stopAmbient]);

  const toggle = useCallback(() => {
    if (isPlayingRef.current) {
      pause();
    } else {
      void play();
    }
  }, [pause, play]);

  useEffect(() => {
    return () => {
      clearChimeTimer();
      clearFadeTimer();
      if (audioElRef.current) {
        audioElRef.current.pause();
        audioElRef.current = null;
      }
      if (audioCtxRef.current) {
        void audioCtxRef.current.close();
        audioCtxRef.current = null;
      }
    };
  }, [clearChimeTimer, clearFadeTimer]);

  return { isPlaying, sourceMode, play, pause, toggle };
}
