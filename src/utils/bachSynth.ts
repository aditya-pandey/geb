// Pure Web Audio API Baroque Harpsichord / Chamber Synthesizer for Bach Canons & Tactile Feedback

let sharedCtx: AudioContext | null = null;

function getCtx(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!sharedCtx) {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;
    sharedCtx = new AudioCtx();
  }
  if (sharedCtx.state === 'suspended') {
    sharedCtx.resume().catch(() => {});
  }
  return sharedCtx;
}

function midiToFreq(midi: number): number {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

export function playHarpsichordNote(midi: number, duration = 0.42, gainLevel = 0.14, delaySec = 0) {
  const ctx = getCtx();
  if (!ctx) return;

  const now = ctx.currentTime + delaySec;
  const freq = midiToFreq(midi);

  // Dual detuned triangle + sawtooth filtered pluck for warm chamber harpsichord tone
  const osc1 = ctx.createOscillator();
  const osc2 = ctx.createOscillator();
  osc1.type = 'triangle';
  osc2.type = 'sawtooth';
  osc1.frequency.setValueAtTime(freq, now);
  osc2.frequency.setValueAtTime(freq * 2, now); // octave harmonic shimmer

  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(2800, now);
  filter.frequency.exponentialRampToValueAtTime(650, now + duration);

  const env = ctx.createGain();
  env.gain.setValueAtTime(0.0001, now);
  env.gain.linearRampToValueAtTime(gainLevel, now + 0.015);
  env.gain.exponentialRampToValueAtTime(0.0008, now + duration);

  const subGain = ctx.createGain();
  subGain.gain.value = 0.25;

  osc1.connect(filter);
  osc2.connect(subGain);
  subGain.connect(filter);
  filter.connect(env);
  env.connect(ctx.destination);

  osc1.start(now);
  osc2.start(now);
  osc1.stop(now + duration + 0.05);
  osc2.stop(now + duration + 0.05);
}

export function playSoftClick(pitchOffset = 0) {
  playHarpsichordNote(67 + pitchOffset, 0.18, 0.08, 0);
}

export function playShatterEffect() {
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime;
  // Rising glass resonance whine + crystalline burst
  const whine = ctx.createOscillator();
  const gain = ctx.createGain();
  whine.type = 'sine';
  whine.frequency.setValueAtTime(980, now);
  whine.frequency.exponentialRampToValueAtTime(1640, now + 0.45);
  gain.gain.setValueAtTime(0.02, now);
  gain.gain.linearRampToValueAtTime(0.16, now + 0.35);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.55);
  whine.connect(gain);
  gain.connect(ctx.destination);
  whine.start(now);
  whine.stop(now + 0.56);

  // Shimmering glass shards
  [84, 91, 88, 95, 79, 93].forEach((m, idx) => {
    playHarpsichordNote(m, 0.22, 0.07, 0.38 + idx * 0.035);
  });
}

// Royal Theme inspired rising canon motif (modulates up a whole tone each phrase!)
export const RISING_CANON_KEYS = ['C minor', 'D minor', 'E minor', 'F♯ minor', 'G♯ minor', 'B♭ minor', 'C minor (Loop!)'];
const CANON_MOTIF = [0, 3, 7, 8, 7, 5, 3, 2]; // semitones relative to tonic

export function playRisingCanonSequence(
  onKeyStep: (keyIdx: number) => void,
  onDone: () => void
): () => void {
  const timers: number[] = [];
  const stepMs = 240;
  const phraseNotes = CANON_MOTIF.length;

  // Play 4 modulating ascents so the listener feels the unmistakable pitch climb + loop back
  const keySteps = [0, 1, 2, 3, 6];
  keySteps.forEach((kIdx, seqIdx) => {
    const baseMidi = 58 + (kIdx === 6 ? 12 : kIdx * 2);
    const phraseStartMs = seqIdx * phraseNotes * stepMs;
    timers.push(window.setTimeout(() => onKeyStep(kIdx), phraseStartMs));

    CANON_MOTIF.forEach((semi, nIdx) => {
      const tMs = phraseStartMs + nIdx * stepMs;
      timers.push(
        window.setTimeout(() => {
          playHarpsichordNote(baseMidi + semi, 0.38, 0.13);
          // Accompanying bass counterpoint fifth below
          if (nIdx % 2 === 0) {
            playHarpsichordNote(baseMidi + semi - 12, 0.6, 0.09);
          }
        }, tMs)
      );
    });
  });

  const totalMs = keySteps.length * phraseNotes * stepMs + 250;
  timers.push(window.setTimeout(onDone, totalMs));

  return () => timers.forEach((id) => window.clearTimeout(id));
}

// Bach-inspired 12-beat Palindromic Crab Canon motif (harmonizes cleanly with its own reverse!)
export const CRAB_MELODY = [60, 64, 67, 72, 71, 69, 67, 65, 64, 62, 67, 60]; // C4..C5 classical arch

export function playCrabCanonSequence(
  mode: 'forward' | 'backward' | 'both',
  onBeat: (beat: number) => void,
  onDone: () => void
): () => void {
  const timers: number[] = [];
  const beatMs = 310;
  const len = CRAB_MELODY.length;

  for (let i = 0; i < len; i++) {
    timers.push(
      window.setTimeout(() => {
        onBeat(i);
        const fwdNote = CRAB_MELODY[i];
        const bwdNote = CRAB_MELODY[len - 1 - i] - 12; // Lower voice marching backward!
        if (mode === 'forward' || mode === 'both') {
          playHarpsichordNote(fwdNote, 0.42, 0.13);
        }
        if (mode === 'backward' || mode === 'both') {
          playHarpsichordNote(bwdNote, 0.48, 0.12);
        }
      }, i * beatMs)
    );
  }

  timers.push(window.setTimeout(onDone, len * beatMs + 300));
  return () => timers.forEach((id) => window.clearTimeout(id));
}
