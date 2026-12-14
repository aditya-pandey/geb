import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Brain,
  CheckCircle2,
  Compass,
  GitBranch,
  Layers,
  Lightbulb,
  Music,
  RefreshCw,
  Sparkles,
} from 'lucide-react';
import { ALL_ACTS } from '../data/acts';
import { DEFAULT_INTERACTIVE_STATE } from '../three/gebSceneUtils';
import { Interactive3DCanvas } from '../three/Interactive3DCanvas';
import { playSoftClick } from '../utils/bachSynth';
import { LogicLesson } from './LogicLesson';

export type GuideStep = 'intro' | 'logic';

interface BeginnersGuideProps {
  isDark: boolean;
  initialStep?: GuideStep;
  onSelectAct: (actId: string) => void;
  onBackToCover: () => void;
}

const DISCIPLINES = [
  { name: 'Mathematics (Gödel)', role: 'Limits of formal systems & self-reference' },
  { name: 'Art (Escher)', role: 'Visual paradoxes, perspective & strange loops' },
  { name: 'Music (Bach)', role: 'Recurring patterns, canons & counterpoint' },
  { name: 'Computer Science', role: 'Rules, symbols, recursion & computation' },
  { name: 'Neuroscience & Psych', role: 'How minds and meaning emerge from neurons' },
  { name: 'Philosophy', role: 'What is consciousness? What is the self “I”?' },
];

const SYLLABUS_MODULES = [
  { num: 1, title: 'Foundations of logic', goal: 'Formal systems, axioms, proofs, and how paradoxes arise.', actId: 'act-1-mu-puzzle' },
  { num: 2, title: 'Gödel & limits of math', goal: 'Why true statements exist that no finite system can prove.', actId: 'act-5-godel-code' },
  { num: 3, title: 'Recursion & computation', goal: 'Simple self-calling rules generating infinite depth.', actId: 'act-3-recursion' },
  { num: 4, title: 'Bach & mathematical music', goal: 'Canons, fugues, symmetry, and backward musical mirrors.', actId: 'act-4-phonograph' },
  { num: 5, title: 'Escher & visual paradoxes', goal: 'Impossible staircases and figure-ground illusions.', actId: 'act-2-pq-meaning' },
  { num: 6, title: 'Mind, brain & intelligence', goal: 'Mindless neurons & ants creating emergent active symbols.', actId: 'act-7-ant-colony' },
  { num: 7, title: 'Consciousness & the self', goal: 'How a physical brain sparks the feeling of being an “I”.', actId: 'act-8-bloop-mind' },
  { num: 8, title: 'The strange loop (Synthesis)', goal: 'Braid Gödel, Escher, and Bach into one unified thesis.', actId: 'act-6-incompleteness' },
];

const EMERGENCE_LAYERS = [
  { level: 'Level 4', title: 'Conscious Self (“I”)', detail: 'Reflects on its own thoughts', tone: 'gold' },
  { level: 'Level 3', title: 'Active Symbols & Concepts', detail: 'Trees, melodies, memories, language', tone: 'sage' },
  { level: 'Level 2', title: 'Networks of Billions of Neurons', detail: 'Firing electrical & chemical spikes', tone: 'cobalt' },
  { level: 'Level 1', title: 'Ordinary Physical Matter', detail: 'Atoms blindly obeying laws of physics', tone: 'neutral' },
];

export const BeginnersGuide: React.FC<BeginnersGuideProps> = ({
  isDark,
  initialStep = 'intro',
  onSelectAct,
}) => {
  const [step, setStep] = useState<GuideStep>(initialStep);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setStep(initialStep);
  }, [initialStep]);

  const switchStep = (next: GuideStep) => {
    playSoftClick();
    setStep(next);
    scrollRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Interactive Toy B: Self-reference paradox flipper
  const [paradoxTrue, setParadoxTrue] = useState(true);

  // Interactive Toy C: Recursion Russian Doll / Factorial unfolder (1..5)
  const [factDepth, setFactDepth] = useState(1);

  // Interactive Toy D: Mini Starling Murmuration canvas
  const flockRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    if (step !== 'intro') return;
    const canvas = flockRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const W = 320;
    const H = 148;
    canvas.width = W;
    canvas.height = H;

    const birds = Array.from({ length: 36 }, (_, i) => ({
      x: Math.random() * W,
      y: Math.random() * H,
      vx: Math.cos(i) * 1.4,
      vy: Math.sin(i) * 1.4,
    }));

    let raf = 0;
    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      ctx.fillStyle = isDark ? 'rgba(17, 20, 28, 0.34)' : 'rgba(255, 255, 253, 0.34)';
      ctx.fillRect(0, 0, W, H);

      const t = now * 0.0012;
      const cx = W / 2 + Math.cos(t) * 78;
      const cy = H / 2 + Math.sin(t * 1.4) * 32;

      birds.forEach((b) => {
        b.vx += (cx - b.x) * 0.0022 + (Math.random() - 0.5) * 0.14;
        b.vy += (cy - b.y) * 0.0022 + (Math.random() - 0.5) * 0.14;
        const sp = Math.hypot(b.vx, b.vy) || 1;
        b.vx = (b.vx / sp) * 1.75;
        b.vy = (b.vy / sp) * 1.75;
        b.x = (b.x + b.vx + W) % W;
        b.y = (b.y + b.vy + H) % H;

        ctx.fillStyle = isDark ? '#34d3a8' : '#0d9488';
        ctx.beginPath();
        ctx.arc(b.x, b.y, 2.2, 0, Math.PI * 2);
        ctx.fill();
      });
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [isDark, step]);

  // Section 5: "Where Are You Starting From?" 4-Question Check-In
  const [qMath, setQMath] = useState<number | null>(null);
  const [qCS, setQCS] = useState<number | null>(null);
  const [qPhil, setQPhil] = useState<number | null>(null);
  const [qInterest, setQInterest] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const getRecommendation = () => {
    if (qInterest === 0) {
      return {
        act: ALL_ACTS[6],
        note: 'Consciousness & the self excite you most! Take our 5-minute Lesson 1 on Logic first, or leap right into Act VII (Aunt Hillary’s Ant Colony) & Act VIII (The Mirror “I”).',
      };
    }
    if (qInterest === 1) {
      return {
        act: ALL_ACTS[0],
        note: 'Math, logic, and puzzles are your jam! Go straight into Lesson 1: Understanding Logic, then conquer Act I (The Impossible MU-Puzzle) in 3D.',
      };
    }
    if (qInterest === 2) {
      return {
        act: ALL_ACTS[7],
        note: 'For AI & computation, Lesson 1 (Formal Systems) leads right into Act III (Recursion) and Act VIII (BlooP/FlooP & Self-Reference).',
      };
    }
    return {
      act: ALL_ACTS[0],
      note: 'You’re ready for the complete Eternal Golden Braid! Flow naturally from Lesson 1: Understanding Logic straight into Act I (The MU-Puzzle).',
    };
  };

  const rec = getRecommendation();

  return (
    <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-6 sm:px-8 lg:py-8">
      <div className="mx-auto max-w-5xl space-y-8">
        {/* ================= FOUNDATION JOURNEY STEPPER BAR ================= */}
        <nav
          aria-label="Foundation Course Steps"
          className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-rule bg-card/90 p-2 sm:px-3 sm:py-2.5 backdrop-blur-md"
        >
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            <button
              onClick={() => switchStep('intro')}
              className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 font-sans text-xs font-semibold transition ${
                step === 'intro'
                  ? 'bg-gold text-stone-950 shadow-sm'
                  : 'text-body hover:bg-paper hover:text-ink'
              }`}
            >
              <span className="font-mono text-[10.5px] font-bold opacity-80">01</span>
              <BookOpen className="h-3.5 w-3.5" />
              <span>Beginner’s Introduction</span>
            </button>

            <ArrowRight className="hidden sm:block h-3.5 w-3.5 text-whisper" />

            <button
              onClick={() => switchStep('logic')}
              className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 font-sans text-xs font-semibold transition ${
                step === 'logic'
                  ? 'bg-gold text-stone-950 shadow-sm'
                  : 'text-body hover:bg-paper hover:text-ink'
              }`}
            >
              <span className="font-mono text-[10.5px] font-bold opacity-80">02</span>
              <GitBranch className="h-3.5 w-3.5" />
              <span>Lesson 1: Understanding Logic</span>
            </button>

            <ArrowRight className="hidden sm:block h-3.5 w-3.5 text-whisper" />

            <button
              onClick={() => onSelectAct('act-1-mu-puzzle')}
              className="inline-flex items-center gap-2 rounded-xl border border-rule-strong bg-paper/70 px-3.5 py-2 font-sans text-xs font-semibold text-ink hover:border-gold hover:text-gold transition"
            >
              <span className="font-mono text-[10.5px] font-bold text-gold">03</span>
              <span>Act I: The MU-Puzzle (3D)</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </nav>

        {/* ================= CONDITIONAL VIEW: PART 1 INTRO VS PART 2 LESSON 1 ================= */}
        {step === 'logic' ? (
          <LogicLesson
            isDark={isDark}
            onStartAct1={() => onSelectAct('act-1-mu-puzzle')}
            onBackToIntro={() => switchStep('intro')}
          />
        ) : (
          <div className="space-y-12 pb-16">
            {/* ================= HERO + 3D MATTER-TO-MIND SCULPTURE ================= */}
            <section className="space-y-6 border-b border-rule pb-10">
              <div className="space-y-3">
                <div className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-3.5 py-1 font-sans text-xs font-semibold text-gold">
                  <BookOpen className="h-3.5 w-3.5" />
                  <span>Part 1 · Beginner’s Visual Introduction · Zero Prerequisites</span>
                </div>

                <h1 className="font-display text-3xl font-semibold leading-tight tracking-tight text-ink sm:text-5xl">
                  Gödel, Escher, Bach:{' '}
                  <span className="italic text-gold">An Eternal Golden Braid</span>
                </h1>

                <div className="flex flex-wrap gap-x-4 gap-y-1 font-sans text-xs font-medium text-whisper">
                  <span>
                    Author: <strong className="text-ink">Douglas R. Hofstadter</strong>
                  </span>
                  <span>·</span>
                  <span>
                    First Published: <strong className="text-ink">1979</strong>
                  </span>
                  <span>·</span>
                  <span>1980 Pulitzer Prize Winner</span>
                </div>
              </div>

              {/* 2-Column Visual Showcase: Left = Central Question + 2D Emergence Stack | Right = Live 3D Neurons-to-Mind Sculpture */}
              <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 items-stretch">
                <div className="lg:col-span-6 rounded-2xl border border-rule bg-card p-5 sm:p-6 shadow-book flex flex-col justify-between space-y-5">
                  <div className="space-y-3">
                    <div className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-gold">
                      The Central Mystery Sitting at the Heart of GEB
                    </div>
                    <h2 className="font-display text-2xl sm:text-3xl font-semibold text-ink">
                      How does matter become mind?
                    </h2>
                    <p className="text-sm leading-[1.72] text-body">
                      Your brain is billions of biological cells firing tiny electrical pulses. None
                      of them individually writes poetry or wonders if it exists—yet together they
                      create <strong className="text-ink">you</strong>: an “I” who can reflect on
                      your own thoughts.
                    </p>
                  </div>

                  {/* 2D Visual Layered Emergence Flow */}
                  <div className="space-y-1.5">
                    <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-whisper mb-1">
                      Visual Ladder of Emergence (Bottom → Top)
                    </div>
                    {EMERGENCE_LAYERS.map((layer, idx) => (
                      <div key={layer.level} className="space-y-1">
                        <div
                          className={`flex items-center justify-between gap-2 rounded-xl border px-3.5 py-2 ${
                            layer.tone === 'gold'
                              ? 'border-gold/50 bg-gold/12'
                              : layer.tone === 'sage'
                              ? 'border-sage/35 bg-sage/8'
                              : layer.tone === 'cobalt'
                              ? 'border-cobalt/35 bg-cobalt/8'
                              : 'border-rule bg-paper/75'
                          }`}
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <span className="font-mono text-[10px] font-bold text-whisper shrink-0">
                              {layer.level}
                            </span>
                            <span className="font-sans text-xs font-bold text-ink truncate">
                              {layer.title}
                            </span>
                          </div>
                          <span className="hidden sm:inline font-sans text-[11px] text-body shrink-0">
                            {layer.detail}
                          </span>
                        </div>
                        {idx < EMERGENCE_LAYERS.length - 1 && (
                          <div className="flex justify-center text-[10px] font-mono text-gold leading-none">
                            ↑
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Live Interactive 3D Figure: Neurons -> Emergent Conscious Mind */}
                <div className="lg:col-span-6 rounded-2xl border border-rule bg-card overflow-hidden flex flex-col">
                  <div className="flex items-center justify-between border-b border-rule px-4 py-2.5 bg-cream/60">
                    <div className="flex items-center gap-2">
                      <Layers className="h-3.5 w-3.5 text-gold" />
                      <span className="font-sans text-xs font-bold text-ink">
                        3D Visual Guide · Matter Becoming Mind
                      </span>
                    </div>
                    <span className="font-mono text-[10px] text-whisper">Drag to orbit</span>
                  </div>
                  <div className="relative h-[300px] sm:h-[360px] lg:h-full lg:min-h-[360px] w-full flex-1">
                    <Interactive3DCanvas
                      worldKey="guide-neurons"
                      interactiveState={DEFAULT_INTERACTIVE_STATE}
                      isDark={isDark}
                    />
                  </div>
                </div>
              </div>
            </section>

            {/* ================= 1. WHY GÖDEL, ESCHER & BACH? (+ 2D BRAID FLOW SVG) ================= */}
            <section className="space-y-5">
              <div>
                <span className="font-mono text-xs font-bold text-gold">01 · THE GOLDEN BRAID</span>
                <h2 className="mt-1 font-display text-2xl font-semibold text-ink sm:text-3xl">
                  Why Gödel, Escher, and Bach?
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-body">
                  Three masters from completely different worlds—yet all three express the exact
                  same hidden symmetry: <strong className="text-ink">self-reference</strong>.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                {/* Gödel */}
                <div className="rounded-2xl border border-rule bg-card p-5 space-y-3 shadow-sm">
                  <div className="flex items-center gap-2 font-sans text-xs font-bold uppercase tracking-wider text-vermilion">
                    <Sparkles className="h-4 w-4" />
                    <span>Kurt Gödel · Math &amp; Logic</span>
                  </div>
                  <svg
                    viewBox="0 0 180 76"
                    className="w-full h-16 rounded-xl bg-paper border border-rule p-1.5"
                  >
                    <circle
                      cx="90"
                      cy="38"
                      r="26"
                      fill="none"
                      stroke="currentColor"
                      className="text-vermilion/50"
                      strokeWidth="2"
                      strokeDasharray="4 3"
                    />
                    <text
                      x="90"
                      y="34"
                      textAnchor="middle"
                      className="fill-ink font-mono text-[9px] font-bold"
                    >
                      G: “I have no
                    </text>
                    <text
                      x="90"
                      y="46"
                      textAnchor="middle"
                      className="fill-ink font-mono text-[9px] font-bold"
                    >
                      proof here”
                    </text>
                  </svg>
                  <p className="text-xs leading-relaxed text-body">
                    Discovered the <strong className="text-ink">Incompleteness Theorem</strong>: any
                    consistent math system rich enough for arithmetic contains true statements it
                    can never prove inside itself.
                  </p>
                </div>

                {/* Escher */}
                <div className="rounded-2xl border border-rule bg-card p-5 space-y-3 shadow-sm">
                  <div className="flex items-center gap-2 font-sans text-xs font-bold uppercase tracking-wider text-sage">
                    <Compass className="h-4 w-4" />
                    <span>M.C. Escher · Art &amp; Perception</span>
                  </div>
                  <svg
                    viewBox="0 0 180 76"
                    className="w-full h-16 rounded-xl bg-paper border border-rule p-1.5"
                  >
                    <path
                      d="M 38 56 L 62 42 L 86 42 L 110 28 L 134 28 L 146 42 L 122 56 L 98 56 L 74 42"
                      fill="none"
                      stroke="currentColor"
                      className="text-sage"
                      strokeWidth="2.5"
                      strokeLinejoin="round"
                    />
                    <circle cx="110" cy="22" r="4.5" className="fill-gold" />
                  </svg>
                  <p className="text-xs leading-relaxed text-body">
                    Drew impossible staircases (<strong className="text-ink">Relativity</strong>,{' '}
                    <strong className="text-ink">Ascending &amp; Descending</strong>) where climbing
                    upwards bends seamlessly back to where you started.
                  </p>
                </div>

                {/* Bach */}
                <div className="rounded-2xl border border-rule bg-card p-5 space-y-3 shadow-sm">
                  <div className="flex items-center gap-2 font-sans text-xs font-bold uppercase tracking-wider text-cobalt">
                    <Music className="h-4 w-4" />
                    <span>J.S. Bach · Music &amp; Patterns</span>
                  </div>
                  <svg
                    viewBox="0 0 180 76"
                    className="w-full h-16 rounded-xl bg-paper border border-rule p-1.5"
                  >
                    <path
                      d="M 16 50 Q 50 18, 90 38 T 164 26"
                      fill="none"
                      stroke="currentColor"
                      className="text-cobalt"
                      strokeWidth="2.5"
                    />
                    <path
                      d="M 16 28 Q 50 60, 90 40 T 164 52"
                      fill="none"
                      stroke="currentColor"
                      className="text-gold"
                      strokeWidth="2.5"
                    />
                  </svg>
                  <p className="text-xs leading-relaxed text-body">
                    Wove independent melodies in <strong className="text-ink">fugues &amp; canons</strong>{' '}
                    that imitate, mirror, and climb endlessly back to their starting key.
                  </p>
                </div>
              </div>

              {/* 2D Golden Braid Convergence Diagram */}
              <div className="rounded-2xl border border-rule bg-card p-4 sm:p-5">
                <div className="mb-2 text-center font-mono text-[10.5px] font-bold uppercase tracking-wider text-whisper">
                  How the Eternal Golden Braid Connects Them
                </div>
                <svg viewBox="0 0 680 118" className="w-full h-auto max-h-[120px]">
                  <path
                    d="M 110 22 C 230 22, 260 59, 340 59 C 420 59, 450 59, 510 59"
                    fill="none"
                    stroke="#ff5c42"
                    strokeWidth="2.5"
                    strokeOpacity="0.85"
                  />
                  <path
                    d="M 110 59 L 510 59"
                    fill="none"
                    stroke="#34d3a8"
                    strokeWidth="2.5"
                    strokeOpacity="0.85"
                  />
                  <path
                    d="M 110 96 C 230 96, 260 59, 340 59 C 420 59, 450 59, 510 59"
                    fill="none"
                    stroke="#5c94ff"
                    strokeWidth="2.5"
                    strokeOpacity="0.85"
                  />

                  {/* Left Nodes */}
                  <rect x="10" y="9" width="106" height="26" rx="13" fill="rgba(255,92,66,0.16)" stroke="#ff5c42" />
                  <text x="63" y="26" textAnchor="middle" fill="#ff5c42" fontSize="11" fontWeight="700">
                    Gödel · Logic
                  </text>

                  <rect x="10" y="46" width="106" height="26" rx="13" fill="rgba(52,211,168,0.16)" stroke="#34d3a8" />
                  <text x="63" y="63" textAnchor="middle" fill="#34d3a8" fontSize="11" fontWeight="700">
                    Escher · Art
                  </text>

                  <rect x="10" y="83" width="106" height="26" rx="13" fill="rgba(92,148,255,0.16)" stroke="#5c94ff" />
                  <text x="63" y="100" textAnchor="middle" fill="#5c94ff" fontSize="11" fontWeight="700">
                    Bach · Music
                  </text>

                  {/* Convergence Knot */}
                  <circle cx="340" cy="59" r="16" fill="rgba(240,180,68,0.22)" stroke="#f0b444" strokeWidth="2.5" />
                  <text x="340" y="64" textAnchor="middle" fill="#f0b444" fontSize="15" fontWeight="700">
                    ∞
                  </text>

                  {/* Right Destination Pill */}
                  <rect x="505" y="34" width="165" height="50" rx="14" fill="rgba(240,180,68,0.16)" stroke="#f0b444" strokeWidth="2" />
                  <text x="587" y="55" textAnchor="middle" fill="#f0b444" fontSize="11.5" fontWeight="700">
                    STRANGE LOOPS
                  </text>
                  <text x="587" y="72" textAnchor="middle" fill="currentColor" className="fill-body" fontSize="10">
                    Self-Reference &amp; Mind
                  </text>
                </svg>
              </div>
            </section>

            {/* ================= 2. THE FIVE BIG IDEAS (VISUAL DIAGRAMS + INTERACTIVE TOYS) ================= */}
            <section className="space-y-5">
              <div>
                <span className="font-mono text-xs font-bold text-gold">
                  02 · FIVE IDEAS TO KNOW FIRST
                </span>
                <h2 className="mt-1 font-display text-2xl font-semibold text-ink sm:text-3xl">
                  The 5 Big Concepts (Play &amp; Visualize Each One)
                </h2>
              </div>

              <div className="space-y-4">
                {/* A. Formal Systems + 2D Flow */}
                <div className="rounded-2xl border border-rule bg-card p-5 space-y-3.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="font-sans text-xs font-bold uppercase tracking-wider text-gold">
                      A · Formal Systems
                    </div>
                    <button
                      onClick={() => switchStep('logic')}
                      className="inline-flex items-center gap-1 rounded-full border border-gold/45 bg-gold/10 px-3 py-1 font-sans text-[11px] font-semibold text-gold hover:bg-gold/20 transition"
                    >
                      <span>Deep-Dive in Lesson 1</span>
                      <ArrowRight className="h-3 w-3" />
                    </button>
                  </div>
                  <h3 className="font-display text-lg font-semibold text-ink">
                    Symbols + Starting Axioms + Shuffling Rules = A Self-Contained World
                  </h3>
                  <p className="text-sm leading-relaxed text-body">
                    Just like <strong className="text-ink">chess</strong> has pieces, an opening
                    board, and legal moves, mathematics builds entire worlds from symbols and rules.
                  </p>
                  {/* 2D Formal Machine Flow */}
                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 pt-1">
                    {[
                      { k: 'Symbols', v: '0, 1, +, →' },
                      { k: 'Axioms', v: 'Starting Truths' },
                      { k: 'Rules', v: 'Legal Moves' },
                      { k: 'Theorems', v: 'Proven Results!' },
                    ].map((node, i) => (
                      <div
                        key={node.k}
                        className={`rounded-xl border px-3 py-2 text-center ${
                          i === 3
                            ? 'border-sage/45 bg-sage/10'
                            : 'border-rule bg-paper/75'
                        }`}
                      >
                        <div className="font-mono text-[10px] font-bold uppercase text-whisper">
                          {i + 1}. {node.k}
                        </div>
                        <div className="mt-0.5 font-sans text-xs font-bold text-ink">{node.v}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* B. Self-Reference (Interactive Flip + 2D Feedback Loop Diagram) */}
                <div className="rounded-2xl border border-rule bg-card p-5 grid grid-cols-1 gap-4 md:grid-cols-12 items-center">
                  <div className="md:col-span-8 space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="font-sans text-xs font-bold uppercase tracking-wider text-vermilion">
                        B · Self-Reference
                      </div>
                      <button
                        onClick={() => {
                          playSoftClick();
                          setParadoxTrue((v) => !v);
                        }}
                        className="inline-flex items-center gap-1.5 rounded-full border border-rule-strong bg-paper px-3 py-1 text-xs font-semibold text-ink hover:border-vermilion transition"
                      >
                        <RefreshCw className="h-3.5 w-3.5 text-vermilion" />
                        Assume it’s {paradoxTrue ? 'TRUE' : 'FALSE'} → Flip!
                      </button>
                    </div>
                    <h3 className="font-display text-lg font-semibold text-ink">
                      “This sentence is false.”
                    </h3>
                    <p className="text-sm leading-relaxed text-body">
                      <span className="font-semibold text-vermilion">
                        {paradoxTrue
                          ? 'If it IS true, then what it claims (“I am false”) immediately forces it to be FALSE!'
                          : 'If it IS false, then its claim (“I am false”) is wrong—forcing it right back to TRUE!'}
                      </span>{' '}
                      Gödel turned this exact mirror trick into arithmetic about <em>provability</em>.
                    </p>
                  </div>

                  {/* 2D Oscillating Paradox Loop SVG */}
                  <div className="md:col-span-4 flex justify-center rounded-xl border border-rule bg-paper/75 p-3">
                    <svg viewBox="0 0 200 104" className="w-full max-w-[195px] h-auto">
                      <rect
                        x="10"
                        y="34"
                        width="64"
                        height="34"
                        rx="10"
                        fill={paradoxTrue ? 'rgba(52,211,168,0.22)' : 'rgba(148,163,184,0.12)'}
                        stroke={paradoxTrue ? '#34d3a8' : '#64748b'}
                        strokeWidth="2"
                      />
                      <text
                        x="42"
                        y="55"
                        textAnchor="middle"
                        fill={paradoxTrue ? '#34d3a8' : '#94a3b8'}
                        fontSize="11"
                        fontWeight="700"
                      >
                        TRUE
                      </text>

                      <rect
                        x="126"
                        y="34"
                        width="64"
                        height="34"
                        rx="10"
                        fill={!paradoxTrue ? 'rgba(255,92,66,0.22)' : 'rgba(148,163,184,0.12)'}
                        stroke={!paradoxTrue ? '#ff5c42' : '#64748b'}
                        strokeWidth="2"
                      />
                      <text
                        x="158"
                        y="55"
                        textAnchor="middle"
                        fill={!paradoxTrue ? '#ff5c42' : '#94a3b8'}
                        fontSize="11"
                        fontWeight="700"
                      >
                        FALSE
                      </text>

                      <path
                        d="M 48 32 Q 100 4, 152 32"
                        fill="none"
                        stroke="#ff5c42"
                        strokeWidth="2"
                      />
                      <text x="100" y="16" textAnchor="middle" fill="#ff5c42" fontSize="9.5" fontWeight="700">
                        forces →
                      </text>
                      <path
                        d="M 152 70 Q 100 98, 48 70"
                        fill="none"
                        stroke="#34d3a8"
                        strokeWidth="2"
                      />
                      <text x="100" y="96" textAnchor="middle" fill="#34d3a8" fontSize="9.5" fontWeight="700">
                        ← forces
                      </text>
                    </svg>
                  </div>
                </div>

                {/* C. Recursion (Interactive Factorial + Reactive Nested Russian Dolls SVG!) */}
                <div className="rounded-2xl border border-rule bg-card p-5 grid grid-cols-1 gap-4 md:grid-cols-12 items-center">
                  <div className="md:col-span-8 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="font-sans text-xs font-bold uppercase tracking-wider text-cobalt">
                        C · Recursion (Russian Nesting Dolls)
                      </div>
                      <button
                        onClick={() => {
                          playSoftClick();
                          setFactDepth((d) => (d >= 5 ? 1 : d + 1));
                        }}
                        className="rounded-full bg-cobalt px-3.5 py-1 text-xs font-semibold text-white hover:brightness-110 transition"
                      >
                        {factDepth < 5 ? 'Open Next Doll →' : 'Reset Dolls'}
                      </button>
                    </div>
                    <p className="text-sm leading-relaxed text-body">
                      Open one Russian doll and discover a smaller version of the exact same doll
                      inside. In math &amp; code, a rule calls a smaller copy of itself until it
                      hits the base case:
                    </p>
                    <div className="flex flex-wrap items-center gap-2 font-mono text-xs sm:text-sm bg-paper rounded-xl border border-rule px-4 py-3">
                      <span className="font-bold text-cobalt">5!</span>
                      {factDepth >= 2 && (
                        <span>
                          = 5 × <strong className="text-gold">4!</strong>
                        </span>
                      )}
                      {factDepth >= 3 && (
                        <span>
                          = 5 × 4 × <strong className="text-sage">3!</strong>
                        </span>
                      )}
                      {factDepth >= 4 && (
                        <span>
                          = 5 × 4 × 3 × <strong className="text-vermilion">2!</strong>
                        </span>
                      )}
                      {factDepth >= 5 && (
                        <span>
                          = 5 × 4 × 3 × 2 × 1 = <strong className="text-ink">120</strong>
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Reactive Nested Dolls SVG */}
                  <div className="md:col-span-4 flex justify-center rounded-xl border border-rule bg-paper/75 p-3">
                    <svg viewBox="0 0 180 120" className="w-full max-w-[175px] h-auto">
                      {[
                        { lvl: 1, r: 50, color: '#5c94ff', label: '5!' },
                        { lvl: 2, r: 40, color: '#f0b444', label: '4!' },
                        { lvl: 3, r: 30, color: '#34d3a8', label: '3!' },
                        { lvl: 4, r: 20, color: '#ff5c42', label: '2!' },
                        { lvl: 5, r: 11, color: '#f8fafc', label: '1' },
                      ].map((doll) => {
                        const visible = factDepth >= doll.lvl;
                        return (
                          <g key={doll.lvl} opacity={visible ? 1 : 0.16}>
                            <circle
                              cx="90"
                              cy="62"
                              r={doll.r}
                              fill={visible ? `${doll.color}18` : 'none'}
                              stroke={doll.color}
                              strokeWidth={factDepth === doll.lvl ? '2.5' : '1.4'}
                            />
                            {visible && (
                              <text
                                x="90"
                                y={doll.lvl === 5 ? 66 : 62 - doll.r + 11}
                                textAnchor="middle"
                                fill={doll.lvl === 5 && !isDark ? '#0f172a' : doll.color}
                                fontSize="9.5"
                                fontWeight="700"
                              >
                                {doll.label}
                              </text>
                            )}
                          </g>
                        );
                      })}
                    </svg>
                  </div>
                </div>

                {/* D. Emergence (Live Starling Murmuration Canvas) */}
                <div className="rounded-2xl border border-rule bg-card p-5 grid grid-cols-1 gap-4 md:grid-cols-12 items-center">
                  <div className="md:col-span-7 space-y-2.5">
                    <div className="font-sans text-xs font-bold uppercase tracking-wider text-sage">
                      D · Emergence (Flocks &amp; Neurons)
                    </div>
                    <h3 className="font-display text-lg font-semibold text-ink">
                      Complex Collective Dance From 3 Tiny Local Rules
                    </h3>
                    <p className="text-sm leading-relaxed text-body">
                      No single starling choreographs the swirling cloud—each bird just watches its
                      neighbors. Could consciousness emerge the same way from non-conscious neurons?
                    </p>
                    <div className="flex flex-wrap gap-1.5 pt-0.5">
                      {['1. Stay near flock', '2. Avoid crash', '3. Match heading'].map((r) => (
                        <span
                          key={r}
                          className="rounded-full border border-sage/35 bg-sage/10 px-2.5 py-0.5 font-mono text-[10.5px] font-semibold text-sage"
                        >
                          {r}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="md:col-span-5 overflow-hidden rounded-xl border border-rule bg-paper">
                    <canvas ref={flockRef} className="w-full h-[140px] block" />
                  </div>
                </div>

                {/* E. Strange Loops + 2D Hierarchy-Bends-Back-To-Self SVG */}
                <div className="rounded-2xl border border-gold/45 bg-gold/8 p-5 grid grid-cols-1 gap-4 md:grid-cols-12 items-center">
                  <div className="md:col-span-7 space-y-2">
                    <div className="font-sans text-xs font-bold uppercase tracking-wider text-gold">
                      E · Strange Loops — The Central GEB Concept
                    </div>
                    <h3 className="font-display text-lg font-semibold text-ink">
                      Climbing Up Levels Only to Arrive Right Back Where You Started
                    </h3>
                    <p className="text-sm leading-relaxed text-body">
                      Think about a tree → think about your thought of the tree → think about{' '}
                      <em>yourself thinking about your thoughts</em>. The thinker becomes the thing
                      thought about. Hofstadter proposes that our vivid sense of{' '}
                      <strong className="text-ink">“I”</strong> emerges from just such a Strange Loop.
                    </p>
                  </div>

                  {/* 2D Strange Loop Ring Diagram */}
                  <div className="md:col-span-5 flex justify-center rounded-xl border border-gold/30 bg-card/85 p-3">
                    <svg viewBox="0 0 220 120" className="w-full max-w-[215px] h-auto">
                      <ellipse
                        cx="110"
                        cy="60"
                        rx="76"
                        ry="42"
                        fill="none"
                        stroke="#f0b444"
                        strokeWidth="2.2"
                        strokeDasharray="6 4"
                      />
                      <rect x="74" y="8" width="72" height="22" rx="11" fill="rgba(240,180,68,0.22)" stroke="#f0b444" />
                      <text x="110" y="22" textAnchor="middle" fill="#f0b444" fontSize="10" fontWeight="700">
                        Self (“I”)
                      </text>

                      <rect x="132" y="49" width="80" height="22" rx="11" fill="rgba(92,148,255,0.18)" stroke="#5c94ff" />
                      <text x="172" y="63" textAnchor="middle" fill="#5c94ff" fontSize="9.5" fontWeight="700">
                        Thinks of Tree
                      </text>

                      <rect x="58" y="90" width="104" height="22" rx="11" fill="rgba(52,211,168,0.18)" stroke="#34d3a8" />
                      <text x="110" y="104" textAnchor="middle" fill="#34d3a8" fontSize="9.5" fontWeight="700">
                        Reflects on Thought
                      </text>

                      <text x="20" y="64" textAnchor="middle" fill="#f0b444" fontSize="14" fontWeight="700">
                        ↺
                      </text>
                    </svg>
                  </div>
                </div>
              </div>
            </section>

            {/* ================= 3. BOOK STRUCTURE + SIX LENSES + THREE RULES ================= */}
            <section className="space-y-4">
              {/* Alternating Dialogue <-> Chapter Visual Strip */}
              <div className="rounded-2xl border border-rule bg-card p-5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display text-xl font-semibold text-ink">
                    How GEB Is Built: Playful Dialogues ⇄ Deep Chapters
                  </h3>
                  <span className="font-mono text-[10.5px] font-semibold text-gold">
                    Inspired by Lewis Carroll
                  </span>
                </div>
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-4">
                  {[
                    { kind: 'Dialogue', title: 'Achilles & Tortoise', sub: 'Wordplay, puzzles & humor', tone: 'gold' },
                    { kind: 'Chapter', title: 'Explanatory Essay', sub: 'Formal math, art & mind', tone: 'cobalt' },
                    { kind: 'Dialogue', title: 'Hidden Mirror Form', sub: 'Structure mimics the concept!', tone: 'gold' },
                    { kind: 'Chapter', title: 'Deeper Synthesis', sub: 'Connects rules to “I”', tone: 'cobalt' },
                  ].map((b, idx) => (
                    <div
                      key={idx}
                      className={`rounded-xl border p-3 ${
                        b.tone === 'gold'
                          ? 'border-gold/40 bg-gold/10'
                          : 'border-cobalt/35 bg-cobalt/8'
                      }`}
                    >
                      <div
                        className={`font-mono text-[10px] font-bold uppercase ${
                          b.tone === 'gold' ? 'text-gold' : 'text-cobalt'
                        }`}
                      >
                        {b.kind}
                      </div>
                      <div className="mt-0.5 font-sans text-xs font-bold text-ink">{b.title}</div>
                      <div className="mt-0.5 text-[11px] text-body">{b.sub}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <div className="rounded-2xl border border-rule bg-card p-5 space-y-3">
                  <h3 className="font-display text-xl font-semibold text-ink">
                    Six Lenses, One Big Question
                  </h3>
                  <div className="divide-y divide-rule text-xs">
                    {DISCIPLINES.map((d) => (
                      <div key={d.name} className="py-2 flex justify-between gap-3">
                        <span className="font-semibold text-ink shrink-0">{d.name}</span>
                        <span className="text-body text-right">{d.role}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl border border-rule bg-card p-5 space-y-3">
                  <h3 className="font-display text-xl font-semibold text-ink">
                    Three Rules Before You Begin
                  </h3>
                  <ul className="space-y-3 text-sm text-body">
                    <li className="flex gap-2.5">
                      <span className="font-mono font-bold text-gold">1.</span>
                      <span>
                        <strong className="text-ink">Don’t read for speed.</strong> Some passages
                        take multiple readings—that’s completely normal.
                      </span>
                    </li>
                    <li className="flex gap-2.5">
                      <span className="font-mono font-bold text-gold">2.</span>
                      <span>
                        <strong className="text-ink">Don’t obsess over every math symbol.</strong>{' '}
                        Focus on the visual intuition first.
                      </span>
                    </li>
                    <li className="flex gap-2.5">
                      <span className="font-mono font-bold text-gold">3.</span>
                      <span>
                        <strong className="text-ink">Keep asking one question:</strong> How can
                        meaning emerge from parts that don’t understand what they’re building?
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </section>

            {/* ================= 4. 8-MODULE COURSE ROADMAP ================= */}
            <section className="space-y-4">
              <div className="flex flex-wrap items-end justify-between gap-2">
                <div>
                  <span className="font-mono text-xs font-bold text-gold">03 · COURSE SYLLABUS</span>
                  <h2 className="mt-1 font-display text-2xl font-semibold text-ink">
                    Your 8-Act Interdisciplinary Roadmap
                  </h2>
                </div>
                <button
                  onClick={() => switchStep('logic')}
                  className="inline-flex items-center gap-1.5 font-sans text-xs font-semibold text-gold hover:underline"
                >
                  <span>Start with Lesson 1: Logic</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {SYLLABUS_MODULES.map((m) => (
                  <button
                    key={m.num}
                    onClick={() => onSelectAct(m.actId)}
                    className="group flex items-start justify-between gap-3 rounded-2xl border border-rule bg-card p-4 text-left hover:border-gold transition"
                  >
                    <div>
                      <div className="font-mono text-[10.5px] font-bold text-gold">
                        MODULE {m.num}
                      </div>
                      <div className="font-sans text-sm font-bold text-ink group-hover:text-gold transition">
                        {m.title}
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-body">{m.goal}</p>
                    </div>
                    <ArrowRight className="mt-1 h-4 w-4 text-whisper group-hover:text-gold shrink-0" />
                  </button>
                ))}
              </div>
            </section>

            {/* ================= 5. "WHERE ARE YOU STARTING FROM?" CHECK-IN ================= */}
            <section className="rounded-3xl border border-rule-strong bg-card p-6 shadow-book space-y-6">
              <div className="flex items-start gap-3">
                <Brain className="h-6 w-6 text-gold shrink-0 mt-0.5" />
                <div>
                  <h2 className="font-display text-2xl font-semibold text-ink">
                    Where Are You Starting From?
                  </h2>
                  <p className="text-xs sm:text-sm text-body mt-0.5">
                    Not an exam — pick what feels closest so we can suggest your ideal first step.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {[
                  {
                    label: '1. Comfort with mathematics?',
                    val: qMath,
                    set: setQMath,
                    opts: [
                      'Enjoy abstract math',
                      'School-level math',
                      'Basic arithmetic/algebra',
                      'Not comfortable yet',
                    ],
                  },
                  {
                    label: '2. Computer science / coding?',
                    val: qCS,
                    set: setQCS,
                    opts: [
                      'Reasonably well',
                      'A little Python/code',
                      'Conceptual understanding',
                      'Almost nothing',
                    ],
                  },
                  {
                    label: '3. Familiarity with philosophy?',
                    val: qPhil,
                    set: setQPhil,
                    opts: [
                      'Read regularly',
                      'Know some thinkers',
                      'Curious, never studied',
                      'Completely new',
                    ],
                  },
                  {
                    label: '4. What excites you most?',
                    val: qInterest,
                    set: setQInterest,
                    opts: [
                      'Consciousness & the self',
                      'Math, logic & puzzles',
                      'AI & intelligence',
                      'Art, music & philosophy',
                    ],
                  },
                ].map((q, qIdx) => (
                  <div key={qIdx} className="space-y-2">
                    <div className="font-sans text-xs font-bold text-ink">{q.label}</div>
                    <div className="space-y-1.5">
                      {q.opts.map((opt, oIdx) => (
                        <button
                          key={opt}
                          onClick={() => {
                            q.set(oIdx);
                            setSubmitted(false);
                          }}
                          className={`flex w-full items-center gap-2 rounded-xl border px-3 py-2 text-left text-xs transition ${
                            q.val === oIdx
                              ? 'border-gold bg-gold/12 font-semibold text-ink'
                              : 'border-rule bg-paper/70 text-body hover:border-rule-strong'
                          }`}
                        >
                          <span
                            className={`h-3 w-3 rounded-full border shrink-0 ${
                              q.val === oIdx ? 'border-gold bg-gold' : 'border-whisper'
                            }`}
                          />
                          <span>{opt}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-rule">
                <button
                  onClick={() => {
                    playSoftClick();
                    setSubmitted(true);
                  }}
                  className="inline-flex items-center gap-2 rounded-full bg-gold px-5 py-2.5 font-sans text-xs sm:text-sm font-bold text-stone-950 shadow-float hover:brightness-110 transition"
                >
                  <Lightbulb className="h-4 w-4" />
                  <span>Show My Starting Path</span>
                </button>

                {submitted && (
                  <div className="w-full rounded-2xl border border-sage/40 bg-sage/10 p-4 space-y-3 mt-2">
                    <div className="flex items-start gap-2 text-sm text-ink">
                      <CheckCircle2 className="h-5 w-5 text-sage shrink-0 mt-0.5" />
                      <span>{rec.note}</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <button
                        onClick={() => switchStep('logic')}
                        className="inline-flex items-center gap-2 rounded-full bg-gold px-4 py-2 font-sans text-xs font-bold text-stone-950 hover:brightness-110 transition"
                      >
                        <span>Begin Lesson 1: Understanding Logic</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                      <button
                        onClick={() => onSelectAct(rec.act.id)}
                        className="inline-flex items-center gap-2 rounded-full border border-sage/50 bg-card px-4 py-2 font-sans text-xs font-bold text-sage hover:bg-sage/15 transition"
                      >
                        <span>
                          Or Jump to Act {rec.act.actNumber}: {rec.act.title}
                        </span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </section>

            {/* ================= NATURAL TRANSITION BRIDGE TO LESSON 1 ================= */}
            <section className="rounded-2xl border border-gold/55 bg-gold/10 p-6 sm:p-7 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="space-y-1.5 max-w-xl">
                <div className="font-mono text-[11px] font-bold uppercase tracking-wider text-gold">
                  Ready for Your First Lesson?
                </div>
                <h3 className="font-display text-2xl font-semibold text-ink">
                  Lesson 1: Understanding Logic — How Do We Know Something Is True?
                </h3>
                <p className="text-xs sm:text-sm leading-relaxed text-body">
                  Before stepping into Gödel’s paradoxes and the MU-puzzle, take 5 visual minutes to
                  explore syllogisms, truth vs. validity, our 3D formal chessboard, and your first
                  3-question logic warm-up.
                </p>
              </div>
              <button
                onClick={() => switchStep('logic')}
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-gold px-6 py-3 font-sans text-xs sm:text-sm font-bold text-stone-950 shadow-float hover:brightness-110 transition"
              >
                <span>Start Lesson 1: Logic</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </section>
          </div>
        )}
      </div>
    </div>
  );
};
