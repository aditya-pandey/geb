import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  GitBranch,
  Layers,
  Lightbulb,
  Play,
  RotateCcw,
  ShieldAlert,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { DEFAULT_INTERACTIVE_STATE } from '../three/gebSceneUtils';
import { Interactive3DCanvas } from '../three/Interactive3DCanvas';
import { playSoftClick } from '../utils/bachSynth';

interface LogicLessonProps {
  isDark: boolean;
  onStartAct1: () => void;
  onBackToIntro: () => void;
}

type SyllogismKey = 'socrates' | 'misha' | 'tulips';

interface SyllogismExample {
  key: SyllogismKey;
  tabLabel: string;
  badge: string;
  badgeTone: 'sage' | 'gold' | 'vermilion';
  premise1: string;
  premise2: string;
  conclusion: string;
  verdict: string;
  explanation: string;
}

const SYLLOGISMS: SyllogismExample[] = [
  {
    key: 'socrates',
    tabLabel: 'Socrates (Valid & Sound)',
    badge: 'Valid + Sound',
    badgeTone: 'sage',
    premise1: 'All humans are mortal.',
    premise2: 'Socrates is human.',
    conclusion: 'Therefore, Socrates is mortal.',
    verdict: 'Valid structure & true premises → Sound argument!',
    explanation:
      'We never had to meet Socrates or watch him age. Because the Humans circle sits completely inside the Mortals circle, any dot inside Humans is forced to be inside Mortals.',
  },
  {
    key: 'misha',
    tabLabel: 'Misha the Cat (Valid, Unsound)',
    badge: 'Valid · False Premise',
    badgeTone: 'gold',
    premise1: 'All cats are reptiles. (False in reality!)',
    premise2: 'Misha is a cat.',
    conclusion: 'Therefore, Misha is a reptile.',
    verdict: 'Valid logical structure, but Unsound because Premise 1 is false.',
    explanation:
      'Logic only checks the plumbing: IF all cats were inside Reptiles, Misha would have to be one too. A valid argument can still produce a false conclusion when its starting premise is false!',
  },
  {
    key: 'tulips',
    tabLabel: 'Tulips & Roses (Invalid)',
    badge: 'Invalid Fallacy',
    badgeTone: 'vermilion',
    premise1: 'All roses are flowers.',
    premise2: 'Tulips are flowers.',
    conclusion: 'Therefore, tulips are roses.',
    verdict: 'Invalid argument — the conclusion does NOT follow!',
    explanation:
      'Both Roses and Tulips live inside the larger Flowers circle, but nothing forces them to overlap. True premises can still lead to a broken inference.',
  },
];

const FORMAL_INGREDIENTS = [
  {
    num: '01',
    title: 'Symbols',
    desc: 'The basic vocabulary of the world. In arithmetic: 0, 1, +, =. In chess: the pieces.',
    chip: 'A  B  →',
  },
  {
    num: '02',
    title: 'Rules of formation',
    desc: 'Grammar rules deciding which symbol combinations count as legal expressions.',
    chip: 'A → B ✓   →→A ✗',
  },
  {
    num: '03',
    title: 'Axioms',
    desc: 'Starting truths accepted inside the system without proof—like the opening chessboard setup.',
    chip: 'Axiom 1: A',
  },
  {
    num: '04',
    title: 'Rules of inference',
    desc: 'Legal moves that transform existing statements into brand-new proven theorems.',
    chip: 'A, A→B ⊢ B',
  },
];

interface LogicQuestion {
  id: number;
  text: string;
  correct: 'valid' | 'invalid';
  tag: string;
  why: string;
}

const LOGIC_QUESTIONS: LogicQuestion[] = [
  {
    id: 1,
    text: 'All mammals are animals. Dogs are mammals. Therefore, dogs are animals.',
    correct: 'valid',
    tag: 'Valid & Sound',
    why: 'Dogs ⊂ Mammals ⊂ Animals. The conclusion follows strictly from the premises, and both premises are true in reality.',
  },
  {
    id: 2,
    text: 'All roses are flowers. Tulips are flowers. Therefore, tulips are roses.',
    correct: 'invalid',
    tag: 'Invalid Argument',
    why: 'Roses and tulips are two separate circles inside the bigger Flowers circle. Sharing a category does not make them the same!',
  },
  {
    id: 3,
    text: 'All birds can fly. Penguins are birds. Therefore, penguins can fly.',
    correct: 'valid',
    tag: 'Valid (but Unsound!)',
    why: 'Careful! The reasoning structure IS logically valid—IF all birds could fly, penguins would have to fly. Because Premise 1 is false in reality, the argument is valid yet unsound.',
  },
];

export const LogicLesson: React.FC<LogicLessonProps> = ({
  isDark,
  onStartAct1,
  onBackToIntro,
}) => {
  const [activeSyl, setActiveSyl] = useState<SyllogismKey>('socrates');
  const [modusStep, setModusStep] = useState<0 | 1 | 2>(0);
  const [answers, setAnswers] = useState<Record<number, 'valid' | 'invalid'>>({});
  const [checked, setChecked] = useState(false);

  const syl = SYLLOGISMS.find((s) => s.key === activeSyl) ?? SYLLOGISMS[0];
  const allAnswered = LOGIC_QUESTIONS.every((q) => answers[q.id] !== undefined);
  const score = LOGIC_QUESTIONS.filter((q) => answers[q.id] === q.correct).length;

  const badgeStyles: Record<'sage' | 'gold' | 'vermilion', string> = {
    sage: 'border-sage/40 bg-sage/12 text-sage',
    gold: 'border-gold/40 bg-gold/12 text-gold',
    vermilion: 'border-vermilion/40 bg-vermilion/12 text-vermilion',
  };

  return (
    <div className="space-y-12 pb-16">
      {/* ================= HERO HEADER ================= */}
      <section className="space-y-5 border-b border-rule pb-10">
        <div className="inline-flex items-center gap-2 rounded-full border border-cobalt/40 bg-cobalt/10 px-3.5 py-1 font-sans text-xs font-semibold text-cobalt">
          <GitBranch className="h-3.5 w-3.5" />
          <span>GEB Course · Lesson 1 of Foundations</span>
        </div>

        <h1 className="font-display text-3xl font-semibold leading-tight tracking-tight text-ink sm:text-5xl">
          Understanding Logic:{' '}
          <span className="italic text-gold">How do we know something is true?</span>
        </h1>

        <p className="max-w-3xl text-sm sm:text-[15.5px] leading-[1.78] text-body">
          Before Gödel, before Escher, before Bach, we need to understand something fundamental:{' '}
          <strong className="text-ink">what does it mean to reason correctly?</strong> Humans form
          thousands of beliefs every day—but there is a huge difference between{' '}
          <em className="text-ink">thinking</em> something is true and{' '}
          <strong className="text-gold">proving that it follows logically from premises</strong>.
        </p>

        {/* Visual Roadmap Mini Strip */}
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 pt-1">
          {[
            { num: '1', label: 'Logic & Syllogisms' },
            { num: '2', label: 'Truth vs. Validity' },
            { num: '3', label: 'Formal Systems (3D)' },
            { num: '4', label: 'Gödel’s Gap & Quiz' },
          ].map((item) => (
            <div
              key={item.num}
              className="flex items-center gap-2.5 rounded-xl border border-rule bg-card px-3 py-2"
            >
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gold/15 font-mono text-[11px] font-bold text-gold">
                {item.num}
              </span>
              <span className="font-sans text-xs font-semibold text-ink">{item.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ================= 1. WHAT IS LOGIC? (INTERACTIVE EULER FLOW) ================= */}
      <section className="space-y-5">
        <div className="space-y-1.5">
          <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-gold">
            Section 1 · The Machinery of Reasoning
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-ink">
            What is logic?
          </h2>
          <p className="text-sm sm:text-[15px] leading-relaxed text-body">
            Logic is the study of how conclusions follow from premises. Switch between the three
            arguments below to <strong className="text-ink">see</strong> the difference between valid,
            unsound, and invalid reasoning.
          </p>
        </div>

        {/* Example Switcher Tabs */}
        <div className="flex flex-wrap gap-2">
          {SYLLOGISMS.map((item) => (
            <button
              key={item.key}
              onClick={() => {
                playSoftClick();
                setActiveSyl(item.key);
              }}
              className={`rounded-full border px-3.5 py-1.5 font-sans text-xs font-semibold transition ${
                activeSyl === item.key
                  ? 'border-gold bg-gold text-stone-950 shadow-sm'
                  : 'border-rule-strong bg-card text-body hover:border-gold hover:text-ink'
              }`}
            >
              {item.tabLabel}
            </button>
          ))}
        </div>

        {/* 2-Column Visual Flow + Live Euler SVG Diagram */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 rounded-2xl border border-rule bg-card p-5 sm:p-6">
          {/* Left: Structured Argument Pipeline */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-4">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-whisper">
                Structure of the Argument
              </span>
              <span
                className={`rounded-full border px-2.5 py-0.5 font-mono text-[10.5px] font-bold ${badgeStyles[syl.badgeTone]}`}
              >
                {syl.badge}
              </span>
            </div>

            <div className="space-y-2.5">
              {/* Premise 1 */}
              <div className="rounded-xl border border-rule bg-paper/70 px-4 py-3">
                <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-cobalt">
                  Premise 1
                </div>
                <div className="mt-0.5 font-display text-base sm:text-lg font-medium text-ink">
                  {syl.premise1}
                </div>
              </div>

              <div className="flex justify-center">
                <span className="rounded-full border border-rule bg-card px-2 py-0.5 font-mono text-[10px] text-whisper">
                  + AND
                </span>
              </div>

              {/* Premise 2 */}
              <div className="rounded-xl border border-rule bg-paper/70 px-4 py-3">
                <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-cobalt">
                  Premise 2
                </div>
                <div className="mt-0.5 font-display text-base sm:text-lg font-medium text-ink">
                  {syl.premise2}
                </div>
              </div>

              <div className="flex items-center justify-center gap-2 py-0.5">
                <div className="h-px flex-1 bg-rule-strong" />
                <span className="font-mono text-xs font-bold text-gold">∴ THEREFORE</span>
                <div className="h-px flex-1 bg-rule-strong" />
              </div>

              {/* Conclusion */}
              <div
                className={`rounded-xl border px-4 py-3 ${
                  syl.badgeTone === 'sage'
                    ? 'border-sage/50 bg-sage/10'
                    : syl.badgeTone === 'gold'
                    ? 'border-gold/50 bg-gold/10'
                    : 'border-vermilion/50 bg-vermilion/10'
                }`}
              >
                <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-whisper">
                  Conclusion
                </div>
                <div className="mt-0.5 font-display text-base sm:text-lg font-semibold text-ink">
                  {syl.conclusion}
                </div>
              </div>
            </div>

            <p className="text-xs sm:text-[13.5px] leading-relaxed text-body">
              <strong className="text-ink">{syl.verdict}</strong> {syl.explanation}
            </p>
          </div>

          {/* Right: Live 2D Euler Circle Visualization */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center rounded-xl border border-rule bg-paper/80 p-4">
            <div className="mb-2 font-mono text-[10px] font-bold uppercase tracking-wider text-whisper">
              Visual Set Logic (Euler Diagram)
            </div>

            <svg viewBox="0 0 280 230" className="w-full max-w-[270px] h-auto">
              {activeSyl === 'socrates' && (
                <g>
                  <circle
                    cx="140"
                    cy="115"
                    r="96"
                    fill="rgba(52, 211, 168, 0.10)"
                    stroke="#34d3a8"
                    strokeWidth="2"
                  />
                  <text x="140" y="38" textAnchor="middle" fill="#34d3a8" fontSize="12" fontWeight="700">
                    All Mortals
                  </text>
                  <circle
                    cx="140"
                    cy="128"
                    r="60"
                    fill="rgba(96, 165, 250, 0.14)"
                    stroke="#60a5fa"
                    strokeWidth="2"
                  />
                  <text x="140" y="88" textAnchor="middle" fill="#60a5fa" fontSize="12" fontWeight="700">
                    All Humans
                  </text>
                  <circle cx="140" cy="142" r="9" fill="#f0b444" />
                  <text x="140" y="168" textAnchor="middle" fill="#f0b444" fontSize="12" fontWeight="700">
                    • Socrates
                  </text>
                </g>
              )}

              {activeSyl === 'misha' && (
                <g>
                  <circle
                    cx="140"
                    cy="115"
                    r="96"
                    fill="rgba(240, 180, 68, 0.08)"
                    stroke="#f0b444"
                    strokeWidth="2"
                    strokeDasharray="6 4"
                  />
                  <text x="140" y="37" textAnchor="middle" fill="#f0b444" fontSize="11.5" fontWeight="700">
                    “Reptiles” (False premise!)
                  </text>
                  <circle
                    cx="140"
                    cy="128"
                    r="58"
                    fill="rgba(96, 165, 250, 0.14)"
                    stroke="#60a5fa"
                    strokeWidth="2"
                  />
                  <text x="140" y="90" textAnchor="middle" fill="#60a5fa" fontSize="12" fontWeight="700">
                    All Cats
                  </text>
                  <circle cx="140" cy="142" r="9" fill="#f0b444" />
                  <text x="140" y="168" textAnchor="middle" fill="#f0b444" fontSize="12" fontWeight="700">
                    • Misha
                  </text>
                </g>
              )}

              {activeSyl === 'tulips' && (
                <g>
                  <circle
                    cx="140"
                    cy="115"
                    r="96"
                    fill="rgba(96, 165, 250, 0.08)"
                    stroke="#60a5fa"
                    strokeWidth="2"
                  />
                  <text x="140" y="38" textAnchor="middle" fill="#60a5fa" fontSize="12" fontWeight="700">
                    All Flowers
                  </text>
                  <circle
                    cx="94"
                    cy="125"
                    r="38"
                    fill="rgba(240, 100, 118, 0.16)"
                    stroke="#f06476"
                    strokeWidth="2"
                  />
                  <text x="94" y="129" textAnchor="middle" fill="#f06476" fontSize="11.5" fontWeight="700">
                    Roses
                  </text>
                  <circle
                    cx="186"
                    cy="125"
                    r="38"
                    fill="rgba(240, 180, 68, 0.16)"
                    stroke="#f0b444"
                    strokeWidth="2"
                  />
                  <text x="186" y="129" textAnchor="middle" fill="#f0b444" fontSize="11.5" fontWeight="700">
                    Tulips
                  </text>
                  <text x="140" y="190" textAnchor="middle" fill="#f06476" fontSize="11" fontWeight="700">
                    No required overlap! ✗
                  </text>
                </g>
              )}
            </svg>

            <div className="mt-2 text-center font-sans text-[11.5px] text-whisper">
              {activeSyl === 'socrates'
                ? 'Containment guarantees the conclusion.'
                : activeSyl === 'misha'
                ? 'Valid container shape, false starting label.'
                : 'Two islands inside one bigger circle.'}
            </div>
          </div>
        </div>
      </section>

      {/* ================= 2. TRUTH VS. VALIDITY ================= */}
      <section className="space-y-5">
        <div className="space-y-1.5">
          <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-cobalt">
            Section 2 · The Crucial Distinction
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-ink">
            Truth versus validity
          </h2>
          <p className="text-sm sm:text-[15px] leading-relaxed text-body">
            <strong className="text-ink">Truth</strong> asks whether a statement matches reality.{' '}
            <strong className="text-ink">Validity</strong> asks whether the conclusion follows
            strictly from the premises—even if the premises are nonsense!
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-cobalt/35 bg-card p-5 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-cobalt">
                Concept 1
              </span>
              <span className="rounded-full bg-cobalt/12 px-2.5 py-0.5 font-mono text-[10px] font-bold text-cobalt">
                Form Only
              </span>
            </div>
            <h3 className="font-display text-xl font-semibold text-ink">Valid argument</h3>
            <p className="text-xs sm:text-sm leading-relaxed text-body">
              The conclusion follows logically from the premises. Like a flawless calculator: if you
              feed in wrong numbers, it still follows the arithmetic rules perfectly.
            </p>
            <div className="rounded-xl border border-rule bg-paper/70 px-3 py-2 font-mono text-[11px] text-whisper">
              Valid = Good Logical Plumbing
            </div>
          </div>

          <div className="rounded-2xl border border-sage/40 bg-card p-5 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-sage">
                Concept 2
              </span>
              <span className="rounded-full bg-sage/12 px-2.5 py-0.5 font-mono text-[10px] font-bold text-sage">
                Form + Reality
              </span>
            </div>
            <h3 className="font-display text-xl font-semibold text-ink">Sound argument</h3>
            <p className="text-xs sm:text-sm leading-relaxed text-body">
              The argument is <strong className="text-ink">valid AND all of its premises are true</strong>.
              Only a sound argument guarantees a true conclusion in the real world.
            </p>
            <div className="rounded-xl border border-sage/35 bg-sage/10 px-3 py-2 font-mono text-[11px] font-semibold text-sage">
              Sound = Valid Logic + True Premises
            </div>
          </div>
        </div>
      </section>

      {/* ================= 3. WHAT IS A FORMAL SYSTEM? (3D CHESS + MODUS PONENS) ================= */}
      <section className="space-y-6">
        <div className="space-y-1.5">
          <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-sage">
            Section 3 · Entering Gödel’s Territory
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-ink">
            What is a formal system?
          </h2>
          <p className="text-sm sm:text-[15px] leading-relaxed text-body">
            Imagine a chessboard. You have pieces (symbols), a starting setup (axioms), and strict
            rules for legal moves (rules of inference). You cannot slide a bishop sideways and claim
            you’re playing chess! Mathematics works the exact same way.
          </p>
        </div>

        {/* Live 3D Chessboard + Logic Crystals Guide Figure */}
        <div className="rounded-2xl border border-rule bg-card overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-rule px-5 py-3 bg-cream/60">
            <div className="flex items-center gap-2">
              <Layers className="h-4 w-4 text-gold" />
              <span className="font-sans text-xs font-bold text-ink">
                Interactive 3D Guide · Chess Rules = Formal Inference Rules
              </span>
            </div>
            <span className="font-mono text-[10.5px] text-whisper">Drag to orbit · Scroll to zoom</span>
          </div>
          <div className="relative h-[300px] sm:h-[360px] w-full">
            <Interactive3DCanvas
              worldKey="guide-chess"
              interactiveState={DEFAULT_INTERACTIVE_STATE}
              isDark={isDark}
            />
          </div>
          <div className="border-t border-rule px-5 py-3 text-xs text-body bg-paper/60">
            Watch the brass <strong className="text-gold">Bishop</strong> glide strictly along its
            legal emerald diagonal—just like the floating{' '}
            <span className="font-mono text-ink">A → B</span> inference rule legally derives theorem{' '}
            <span className="font-mono font-bold text-sage">B</span>.
          </div>
        </div>

        {/* 4 Ingredients Visual Flow */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {FORMAL_INGREDIENTS.map((ing) => (
            <div
              key={ing.num}
              className="flex flex-col justify-between rounded-2xl border border-rule bg-card p-4 space-y-2.5"
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-gold">{ing.num}</span>
                  <span className="rounded-md bg-paper px-2 py-0.5 font-mono text-[10px] font-semibold text-cobalt border border-rule">
                    {ing.chip}
                  </span>
                </div>
                <h3 className="font-display text-lg font-semibold text-ink">{ing.title}</h3>
                <p className="text-xs leading-relaxed text-body">{ing.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Interactive Tiny Formal System Sandbox (Modus Ponens: A, A → B ⊢ B) */}
        <div className="rounded-2xl border border-gold/40 bg-card p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-gold">
                Interactive Micro-Lab · Build a Proof Without Numbers!
              </span>
              <h3 className="font-display text-xl font-semibold text-ink">
                Our Tiny Formal System: Symbols <span className="font-mono text-cobalt">A</span>,{' '}
                <span className="font-mono text-sage">B</span>,{' '}
                <span className="font-mono text-gold">→</span>
              </h3>
            </div>
            {modusStep > 0 && (
              <button
                onClick={() => {
                  playSoftClick();
                  setModusStep(0);
                }}
                className="inline-flex items-center gap-1 rounded-full border border-rule-strong bg-paper px-3 py-1 font-sans text-xs font-semibold text-body hover:border-gold hover:text-ink transition"
              >
                <RotateCcw className="h-3 w-3" />
                Reset Proof
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-3 items-center">
            {/* Step 1: Axioms */}
            <div className="rounded-xl border border-cobalt/35 bg-paper/75 p-4 space-y-2">
              <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-cobalt">
                Starting Axioms (Given)
              </div>
              <div className="flex items-center gap-2">
                <span className="rounded-lg bg-cobalt/15 border border-cobalt/40 px-2.5 py-1 font-mono text-sm font-bold text-cobalt">
                  A
                </span>
                <span className="text-xs text-body">“A is true”</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="rounded-lg bg-gold/15 border border-gold/40 px-2.5 py-1 font-mono text-sm font-bold text-gold">
                  A → B
                </span>
                <span className="text-xs text-body">“If A, then B”</span>
              </div>
            </div>

            {/* Step 2: Inference Rule Button */}
            <div className="flex flex-col items-center justify-center gap-2.5 rounded-xl border border-rule bg-paper/60 p-4 text-center">
              <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-gold">
                Inference Rule (Modus Ponens)
              </div>
              <p className="text-[11.5px] leading-snug text-body">
                If <span className="font-mono text-ink">A</span> holds AND{' '}
                <span className="font-mono text-ink">A → B</span> holds, derive{' '}
                <span className="font-mono text-sage font-bold">B</span>.
              </p>
              <button
                onClick={() => {
                  playSoftClick();
                  setModusStep((s) => (s < 2 ? ((s + 1) as 0 | 1 | 2) : 2));
                }}
                disabled={modusStep === 2}
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 font-sans text-xs font-bold transition ${
                  modusStep === 2
                    ? 'bg-sage/20 text-sage border border-sage/40 cursor-default'
                    : 'bg-gold text-stone-950 hover:brightness-110 shadow-sm'
                }`}
              >
                <Play className="h-3.5 w-3.5" />
                <span>
                  {modusStep === 0
                    ? 'Step 1: Match Axioms'
                    : modusStep === 1
                    ? 'Step 2: Derive Theorem B!'
                    : 'Proof Complete ✓'}
                </span>
              </button>
            </div>

            {/* Step 3: Output Theorem */}
            <div
              className={`rounded-xl border p-4 text-center transition-all ${
                modusStep === 2
                  ? 'border-sage bg-sage/12 shadow-sm'
                  : modusStep === 1
                  ? 'border-gold/50 bg-gold/8'
                  : 'border-dashed border-rule-strong bg-paper/40'
              }`}
            >
              <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-whisper">
                Derived Theorem
              </div>
              {modusStep === 0 && (
                <div className="py-4 font-mono text-xs text-whisper">
                  Waiting for inference rule…
                </div>
              )}
              {modusStep === 1 && (
                <div className="py-3 space-y-1">
                  <div className="font-mono text-sm font-bold text-gold">
                    [A] matches left side of [A → B]
                  </div>
                  <div className="text-[11.5px] text-body">Ready to detach conclusion!</div>
                </div>
              )}
              {modusStep === 2 && (
                <div className="py-2 space-y-1">
                  <div className="font-mono text-2xl font-bold text-sage">⊢ B</div>
                  <div className="text-xs font-semibold text-ink">Therefore, B is proven!</div>
                  <div className="text-[11px] text-body">
                    Zero numbers used—pure symbol machinery!
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ================= 4. WHY DOES THIS MATTER FOR GÖDEL? (3D TRUTH DOME) ================= */}
      <section className="space-y-5">
        <div className="space-y-1.5">
          <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-vermilion">
            Section 4 · The Mind-Bending Twist
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-ink">
            Why does this matter for Gödel?
          </h2>
          <p className="text-sm sm:text-[15px] leading-relaxed text-body">
            Suppose we build a consistent formal system powerful enough to express ordinary
            arithmetic. Instinctively, you’d expect it to prove <em>every</em> mathematical truth.
            In 1931, Kurt Gödel proved the astonishing answer is{' '}
            <strong className="text-vermilion">no</strong>.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 items-stretch">
          {/* 3D Truth vs Provability Sculpture */}
          <div className="lg:col-span-7 rounded-2xl border border-rule bg-card overflow-hidden flex flex-col">
            <div className="flex items-center justify-between border-b border-rule px-4 py-2.5 bg-cream/60">
              <span className="font-sans text-xs font-bold text-ink">
                Interactive 3D Diagram · Truth vs. Provability
              </span>
              <span className="font-mono text-[10px] text-whisper">Orbit to inspect G</span>
            </div>
            <div className="relative h-[290px] sm:h-[340px] w-full flex-1">
              <Interactive3DCanvas
                worldKey="guide-godel-dome"
                interactiveState={DEFAULT_INTERACTIVE_STATE}
                isDark={isDark}
              />
            </div>
          </div>

          {/* Right Explanation Card */}
          <div className="lg:col-span-5 rounded-2xl border border-rule bg-card p-5 sm:p-6 flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-vermilion/12 border border-vermilion/35 px-3 py-1 font-mono text-[10.5px] font-bold text-vermilion">
                <ShieldAlert className="h-3.5 w-3.5" />
                <span>Gödel’s Core Discovery</span>
              </div>

              <h3 className="font-display text-xl sm:text-2xl font-semibold leading-snug text-ink">
                Truth is bigger than provability.
              </h3>

              <p className="text-xs sm:text-sm leading-relaxed text-body">
                Inside the <strong className="text-cobalt">Cobalt Vault</strong> sit all the
                theorems your axioms and inference rules can ever prove (green gems).
              </p>
              <p className="text-xs sm:text-sm leading-relaxed text-body">
                Outside the vault—yet still floating inside the golden sphere of{' '}
                <strong className="text-gold">All Mathematical Truths</strong>—shines Gödel’s
                statement <strong className="text-vermilion">G</strong>: undeniably true, yet forever
                unreachable by the system’s own rules.
              </p>
            </div>

            <div className="rounded-xl border border-gold/40 bg-gold/10 p-3.5 text-xs sm:text-[13px] font-medium text-ink">
              Remember this single sentence for all of GEB:{' '}
              <span className="text-gold font-semibold">
                There is a difference between something being true and a formal system being capable
                of proving it.
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ================= 5. SMALL EXPERIMENT: 3-QUESTION LOGIC EXERCISE ================= */}
      <section className="space-y-5 rounded-2xl border border-rule bg-card p-5 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-gold">
              Section 5 · Logic Exercise (3 Questions)
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-ink">
              Test your logical thinking
            </h2>
          </div>
          {checked && (
            <div className="inline-flex items-center gap-2 rounded-full border border-sage/45 bg-sage/12 px-4 py-1.5 font-mono text-xs font-bold text-sage">
              <Sparkles className="h-3.5 w-3.5" />
              <span>
                Score: {score}/{LOGIC_QUESTIONS.length}
              </span>
            </div>
          )}
        </div>

        <p className="text-xs sm:text-sm text-body">
          Decide whether each argument is <strong className="text-ink">Valid</strong> (the
          conclusion logically follows from the premises) or{' '}
          <strong className="text-ink">Invalid</strong>. Watch out for Question 3!
        </p>

        <div className="space-y-4">
          {LOGIC_QUESTIONS.map((q) => {
            const picked = answers[q.id];
            const isRight = picked === q.correct;

            return (
              <div
                key={q.id}
                className={`rounded-xl border p-4 space-y-3 transition ${
                  checked
                    ? isRight
                      ? 'border-sage/50 bg-sage/8'
                      : 'border-vermilion/50 bg-vermilion/8'
                    : 'border-rule bg-paper/65'
                }`}
              >
                <div className="flex items-start gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gold/15 font-mono text-xs font-bold text-gold mt-0.5">
                    {q.id}
                  </span>
                  <p className="font-display text-base sm:text-lg font-medium text-ink leading-snug">
                    {q.text}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 pl-9">
                  {(['valid', 'invalid'] as const).map((opt) => (
                    <button
                      key={opt}
                      onClick={() => {
                        playSoftClick();
                        setAnswers((prev) => ({ ...prev, [q.id]: opt }));
                        setChecked(false);
                      }}
                      className={`rounded-full border px-4 py-1.5 font-sans text-xs font-semibold transition ${
                        picked === opt
                          ? 'border-gold bg-gold text-stone-950'
                          : 'border-rule-strong bg-card text-body hover:border-gold hover:text-ink'
                      }`}
                    >
                      {opt === 'valid' ? 'Valid argument' : 'Invalid argument'}
                    </button>
                  ))}
                </div>

                {checked && (
                  <div className="pl-9 pt-1 flex items-start gap-2 text-xs sm:text-[13px] leading-relaxed">
                    {isRight ? (
                      <CheckCircle2 className="h-4 w-4 text-sage shrink-0 mt-0.5" />
                    ) : (
                      <XCircle className="h-4 w-4 text-vermilion shrink-0 mt-0.5" />
                    )}
                    <div className="text-body">
                      <strong className={isRight ? 'text-sage' : 'text-vermilion'}>
                        {q.tag}:
                      </strong>{' '}
                      {q.why}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <button
            onClick={() => {
              playSoftClick();
              setChecked(true);
            }}
            disabled={!allAnswered}
            className="inline-flex items-center gap-2 rounded-full bg-gold px-5 py-2.5 font-sans text-xs sm:text-sm font-bold text-stone-950 shadow-float hover:brightness-110 transition disabled:opacity-45 disabled:cursor-not-allowed"
          >
            <CheckCircle2 className="h-4 w-4" />
            <span>Check Answers</span>
          </button>
          {checked && (
            <button
              onClick={() => {
                setAnswers({});
                setChecked(false);
              }}
              className="inline-flex items-center gap-1.5 rounded-full border border-rule-strong bg-paper px-4 py-2 font-sans text-xs font-semibold text-body hover:border-gold hover:text-ink transition"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Try Again</span>
            </button>
          )}
        </div>
      </section>

      {/* ================= 6. TAKEAWAYS + READING ASSIGNMENT + NEXT LESSON CTA ================= */}
      <section className="space-y-6">
        <div className="space-y-3">
          <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-sage">
            Section 6 · What You Should Take Away
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-ink">
            Four ideas locked in for your journey
          </h2>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {[
              'Logic studies how conclusions follow from premises.',
              'Validity (good form) is different from truth (matching reality).',
              'Formal systems run on symbols, formation rules, axioms, and inference rules.',
              'Mathematical proof is deriving new theorems step-by-step using those rules.',
            ].map((item, idx) => (
              <div
                key={idx}
                className="flex items-start gap-3 rounded-xl border border-rule bg-card p-4"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0 text-sage mt-0.5" />
                <span className="text-xs sm:text-sm leading-relaxed text-ink font-medium">
                  {item}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Reading Assignment Card */}
        <div className="rounded-2xl border border-cobalt/40 bg-cobalt/8 p-5 sm:p-6 space-y-3">
          <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-cobalt">
            <BookOpen className="h-4 w-4" />
            <span>Your GEB Reading Assignment</span>
          </div>
          <ul className="space-y-1.5 text-sm text-ink list-disc list-inside">
            <li>
              <strong>Preface</strong> (if your edition includes it)
            </li>
            <li>
              <strong>Chapter I: The MU-puzzle</strong>
            </li>
          </ul>
          <p className="text-xs sm:text-sm leading-relaxed text-body">
            The MU-puzzle is Hofstadter’s cleverest introduction to formal systems: four tiny rules
            on three letters (<span className="font-mono text-ink">M, I, U</span>).{' '}
            <strong className="text-gold">
              Don’t look up the solution immediately—try playing with it yourself right now in our
              3D studio!
            </strong>
          </p>
        </div>

        {/* Seamless Bridge to Act I (The MU-Puzzle) */}
        <div className="rounded-2xl border border-gold/55 bg-gold/10 p-6 sm:p-7 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1.5 max-w-xl">
            <div className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-gold">
              <Lightbulb className="h-3.5 w-3.5" />
              <span>Next Lesson · Hands-On Formal Systems</span>
            </div>
            <h3 className="font-display text-2xl font-semibold text-ink">
              Act I: The MU-Puzzle &amp; Jumping Outside the System
            </h3>
            <p className="text-xs sm:text-sm leading-relaxed text-body">
              Now put Lesson 1 into action! Step into the 3D Spiral Staircase, test the MIU rules
              yourself, and discover the surprising boundary between what a formal system can
              generate and what it cannot.
            </p>
          </div>

          <div className="flex flex-wrap sm:flex-col gap-2.5 shrink-0">
            <button
              onClick={onStartAct1}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gold px-6 py-3 font-sans text-xs sm:text-sm font-bold text-stone-950 shadow-float hover:brightness-110 transition"
            >
              <span>Enter Act I: Play MU-Puzzle</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              onClick={onBackToIntro}
              className="inline-flex items-center justify-center gap-1.5 rounded-full border border-rule-strong bg-card px-4 py-2 font-sans text-xs font-semibold text-body hover:border-gold hover:text-ink transition"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to Part 1: Intro</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
