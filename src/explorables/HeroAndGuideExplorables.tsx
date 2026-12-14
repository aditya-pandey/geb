import React, { useState } from 'react';
import {
  Brain,
  CheckCircle2,
  Compass,
  Layers,
  Lock,
  MessageSquare,
  Music,
  ShieldAlert,
  Sparkles,
  Trees,
} from 'lucide-react';
import { playSoftClick } from '../utils/bachSynth';
import { StageShell, getDiagramTheme } from './DiagramPrimitives';

interface SimpleExplorableProps {
  isDark: boolean;
}

/* ============================================================================
   1. HERO CENTERPIECE: INTERACTIVE ETERNAL GOLDEN BRAID (HTML CARDS + PURE SVG BRAID)
   Zero SVG text collisions on any viewport width!
   ============================================================================ */
export const HeroBraidExplorable: React.FC<SimpleExplorableProps> = ({ isDark }) => {
  const [focus, setFocus] = useState<'all' | 'godel' | 'escher' | 'bach'>('all');
  const t = getDiagramTheme(isDark);

  const strands = [
    {
      id: 'godel' as const,
      name: 'Kurt Gödel',
      field: 'Math & Logic',
      formula: 'G ⇔ ¬Provable(G)',
      desc: 'Built a mathematical sentence about its own provability—showing Truth reaches beyond any fixed set of rules.',
      tone: 'vermilion',
      color: t.vermilion,
      icon: Sparkles,
    },
    {
      id: 'escher' as const,
      name: 'M.C. Escher',
      field: 'Art & Perception',
      formula: 'Climb ↑ → Return Home',
      desc: 'Drew impossible staircases and hands drawing themselves—turning flat hierarchies into visual Strange Loops.',
      tone: 'sage',
      color: t.sage,
      icon: Compass,
    },
    {
      id: 'bach' as const,
      name: 'J.S. Bach',
      field: 'Music & Canons',
      formula: 'C → D → E → … → C′',
      desc: 'Wove canons that mirror backwards and climb seamlessly across keys right back to where they began.',
      tone: 'cobalt',
      color: t.cobalt,
      icon: Music,
    },
  ];

  const active = strands.find((s) => s.id === focus);

  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-3.5 p-4 sm:p-6 select-none">
      {/* 3 Interactive HTML Strand Cards (Zero SVG text overflow!) */}
      <div className="grid w-full max-w-[580px] grid-cols-1 gap-2.5 sm:grid-cols-3">
        {strands.map((s) => {
          const Icon = s.icon;
          const isSelected = focus === s.id;
          const isDim = focus !== 'all' && !isSelected;
          return (
            <button
              key={s.id}
              onClick={() => {
                playSoftClick(isSelected ? 0 : 4);
                setFocus(isSelected ? 'all' : s.id);
              }}
              className={`group flex flex-col justify-between rounded-2xl border p-3.5 text-left transition-all ${
                isSelected
                  ? 'border-gold bg-card shadow-float -translate-y-0.5'
                  : 'border-rule bg-card/90 hover:border-rule-strong'
              } ${isDim ? 'opacity-50' : 'opacity-100'}`}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className="flex h-7 w-7 items-center justify-center rounded-lg border"
                  style={{
                    borderColor: `${s.color}55`,
                    backgroundColor: `${s.color}18`,
                    color: s.color,
                  }}
                >
                  <Icon className="h-3.5 w-3.5" />
                </span>
                <span className="font-mono text-[10px] font-semibold text-whisper">
                  {s.field}
                </span>
              </div>
              <div className="mt-2.5">
                <div className="font-display text-base font-semibold text-ink">{s.name}</div>
                <div
                  className="mt-1 font-mono text-[10.5px] font-bold"
                  style={{ color: s.color }}
                >
                  {s.formula}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Pure Vector Braided Convergence Diagram (Zero multi-word SVG text!) */}
      <div className="relative w-full max-w-[580px] flex flex-col items-center">
        <svg viewBox="0 0 560 120" className="w-full h-auto max-h-[120px]">
          <defs>
            <linearGradient id="heroGoldLoop" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor={t.vermilion} />
              <stop offset="50%" stopColor={t.gold} />
              <stop offset="100%" stopColor={t.cobalt} />
            </linearGradient>
          </defs>

          {/* 3 Smooth Converging Ribbons from the 3 cards into the central Infinity Knot */}
          <path
            d="M 94 4 C 94 56, 220 62, 280 62"
            fill="none"
            stroke={t.vermilion}
            strokeWidth={focus === 'godel' ? 3.5 : 2.2}
            strokeOpacity={focus === 'all' || focus === 'godel' ? 0.9 : 0.22}
            strokeLinecap="round"
          />
          <path
            d="M 280 4 L 280 62"
            fill="none"
            stroke={t.sage}
            strokeWidth={focus === 'escher' ? 3.5 : 2.2}
            strokeOpacity={focus === 'all' || focus === 'escher' ? 0.9 : 0.22}
            strokeLinecap="round"
          />
          <path
            d="M 466 4 C 466 56, 340 62, 280 62"
            fill="none"
            stroke={t.cobalt}
            strokeWidth={focus === 'bach' ? 3.5 : 2.2}
            strokeOpacity={focus === 'all' || focus === 'bach' ? 0.9 : 0.22}
            strokeLinecap="round"
          />

          {/* Infinity Strange-Loop Ribbon */}
          <path
            d="M 196 74 C 196 38, 250 38, 280 74 C 310 110, 364 110, 364 74 C 364 38, 310 38, 280 74 C 250 110, 196 110, 196 74 Z"
            fill="none"
            stroke="url(#heroGoldLoop)"
            strokeWidth="4.5"
            strokeLinecap="round"
          />
          <circle r="4.5" fill={t.gold}>
            <animateMotion
              dur="5.5s"
              repeatCount="indefinite"
              path="M 196 74 C 196 38, 250 38, 280 74 C 310 110, 364 110, 364 74 C 364 38, 310 38, 280 74 C 250 110, 196 110, 196 74 Z"
            />
          </circle>

          {/* Center Emblem Circle (pure single glyph — impossible to overflow!) */}
          <circle cx="280" cy="74" r="22" fill={t.panel} stroke={t.gold} strokeWidth="2.2" />
          <text
            x="280"
            y="81"
            textAnchor="middle"
            fill={t.gold}
            fontSize="20"
            fontFamily="Georgia, serif"
            fontWeight="700"
          >
            ∞
          </text>
        </svg>
      </div>

      {/* Unified Interactive Caption Card (Pure HTML, wraps gracefully!) */}
      <div className="w-full max-w-[580px] rounded-2xl border border-gold/35 bg-card/95 px-4 py-3 text-center">
        <div className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-gold">
          {active ? `${active.name} · ${active.field}` : 'Central Thesis · Strange Loops & Self “I”'}
        </div>
        <p className="mt-1 text-xs leading-relaxed text-body">
          {active
            ? active.desc
            : 'Tap Gödel, Escher, or Bach above to see how logic, visual art, and music weave into Hofstadter’s Eternal Golden Braid.'}
        </p>
      </div>
    </div>
  );
};

/* ============================================================================
   2. GUIDE EXPLORABLE 1: "HOW DOES MATTER BECOME MIND?" (CLEAN HTML STACK + VECTOR FLOW)
   ============================================================================ */
export const MatterToMindExplorable: React.FC<SimpleExplorableProps> = ({ isDark }) => {
  const [layer, setLayer] = useState<'all' | 'neurons' | 'symbols' | 'self'>('all');
  const t = getDiagramTheme(isDark);

  const dim = (target: 'neurons' | 'symbols' | 'self') =>
    layer === 'all' || layer === target ? 'opacity-100 scale-100' : 'opacity-30 scale-[0.99]';

  return (
    <StageShell
      eyebrow="Interactive Hierarchy · Tap Any Level"
      badge={
        <div className="flex flex-wrap gap-1">
          {(
            [
              { id: 'all', label: 'All' },
              { id: 'neurons', label: '1. Neurons' },
              { id: 'symbols', label: '2. Symbols' },
              { id: 'self', label: '3. Self “I”' },
            ] as const
          ).map((btn) => (
            <button
              key={btn.id}
              onClick={() => {
                playSoftClick();
                setLayer(btn.id);
              }}
              className={`rounded-full px-2.5 py-0.5 font-sans text-[11px] font-semibold transition ${
                layer === btn.id
                  ? 'bg-gold text-stone-950'
                  : 'border border-rule bg-card text-body hover:border-gold hover:text-ink'
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>
      }
    >
      <div className="flex w-full max-w-[480px] flex-col items-stretch gap-2">
        {/* LEVEL 3: CONSCIOUS SELF ("I") */}
        <div
          onClick={() => setLayer(layer === 'self' ? 'all' : 'self')}
          className={`cursor-pointer rounded-2xl border border-gold/55 bg-gold/10 p-3.5 transition-all ${dim('self')}`}
        >
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0 space-y-0.5">
              <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-gold">
                Level 3 · Conscious Self (“I”)
              </div>
              <div className="font-display text-sm sm:text-[15px] font-semibold text-ink">
                “I notice myself thinking about a tree.”
              </div>
              <p className="text-[11.5px] leading-snug text-body">
                The brain builds a self-referential model of itself — a Strange Loop.
              </p>
            </div>
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-gold bg-card font-display text-lg font-bold text-gold">
              “I”
            </div>
          </div>
        </div>

        {/* Clean Animated Connector Arrows */}
        <div className="flex justify-center">
          <svg viewBox="0 0 180 20" className="h-5 w-44">
            {[40, 90, 140].map((x, idx) => (
              <g key={x}>
                <line x1={x} y1="18" x2={x} y2="3" stroke={t.gold} strokeWidth="1.6" strokeDasharray="3 3" />
                <circle cx={x} cy="15" r="2.6" fill={t.gold}>
                  <animate attributeName="cy" values="18;3" dur={`${1.3 + idx * 0.25}s`} repeatCount="indefinite" />
                </circle>
              </g>
            ))}
          </svg>
        </div>

        {/* LEVEL 2: ACTIVE SYMBOLS */}
        <div
          onClick={() => setLayer(layer === 'symbols' ? 'all' : 'symbols')}
          className={`cursor-pointer rounded-2xl border border-sage/45 bg-sage/8 p-3.5 transition-all ${dim('symbols')}`}
        >
          <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-sage mb-2">
            Level 2 · Emergent Active Symbols (Meaning)
          </div>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {[
              { icon: Trees, label: 'Tree' },
              { icon: Music, label: 'Melody' },
              { icon: Layers, label: 'Mirror' },
              { icon: MessageSquare, label: 'Words' },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="flex items-center justify-center gap-1.5 rounded-xl border border-sage/35 bg-card px-2 py-1.5 text-xs font-semibold text-ink"
                >
                  <Icon className="h-3.5 w-3.5 text-sage shrink-0" />
                  <span>{item.label}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Clean Animated Connector Arrows */}
        <div className="flex justify-center">
          <svg viewBox="0 0 220 20" className="h-5 w-56">
            {[35, 85, 135, 185].map((x, idx) => (
              <g key={x}>
                <line x1={x} y1="18" x2={x} y2="3" stroke={t.cobalt} strokeWidth="1.6" />
                <circle cx={x} cy="15" r="2.5" fill={t.sage}>
                  <animate attributeName="cy" values="18;3" dur={`${1.1 + idx * 0.2}s`} repeatCount="indefinite" />
                </circle>
              </g>
            ))}
          </svg>
        </div>

        {/* LEVEL 1: BILLIONS OF MINDLESS NEURONS */}
        <div
          onClick={() => setLayer(layer === 'neurons' ? 'all' : 'neurons')}
          className={`cursor-pointer rounded-2xl border border-cobalt/45 bg-cobalt/8 p-3.5 transition-all ${dim('neurons')}`}
        >
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-cobalt">
              Level 1 · Billions of Mindless Neurons
            </span>
            <Brain className="h-3.5 w-3.5 text-cobalt shrink-0" />
          </div>
          {/* Pure Vector Synaptic Wave (Zero text inside SVG!) */}
          <svg viewBox="0 0 420 38" className="w-full h-9">
            <path
              d="M 16 19 Q 60 4, 104 20 T 192 18 T 280 22 T 368 16 T 404 20"
              fill="none"
              stroke={t.cobalt}
              strokeWidth="1.8"
              strokeOpacity="0.55"
            />
            {[24, 104, 192, 280, 368].map((nx, i) => (
              <g key={nx}>
                <circle cx={nx} cy={i % 2 === 0 ? 19 : 21} r="7" fill={t.panel} stroke={t.cobalt} strokeWidth="1.8" />
                <circle cx={nx} cy={i % 2 === 0 ? 19 : 21} r="2.8" fill={t.gold}>
                  <animate
                    attributeName="opacity"
                    values="0.25;1;0.25"
                    dur={`${1.1 + i * 0.25}s`}
                    repeatCount="indefinite"
                  />
                </circle>
              </g>
            ))}
          </svg>
          <p className="mt-1 text-[11px] leading-snug text-body">
            Individual cells only fire electrical spikes—none of them knows what a melody or a mind is.
          </p>
        </div>
      </div>
    </StageShell>
  );
};

/* ============================================================================
   3. GUIDE EXPLORABLE 2: PLAYABLE FORMAL SYSTEM CHESSBOARD (LESSON 1)
   ============================================================================ */
export const FormalChessExplorable: React.FC<SimpleExplorableProps> = ({ isDark }) => {
  const [bishop, setBishop] = useState<{ r: number; c: number }>({ r: 3, c: 0 });
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string }>({
    ok: true,
    text: 'Tap any green diagonal square to move legally—or test an illegal horizontal square.',
  });

  const isLegalMove = (r: number, c: number) => {
    if (r === bishop.r && c === bishop.c) return false;
    if (r === 3 && c === 3) return false;
    return Math.abs(r - bishop.r) === Math.abs(c - bishop.c);
  };

  const handleSquareClick = (r: number, c: number) => {
    const coord = `${String.fromCharCode(65 + c)}${4 - r}`;
    if (r === bishop.r && c === bishop.c) return;
    if (r === 3 && c === 3) {
      playSoftClick(-4);
      setFeedback({ ok: false, text: 'Square D1 is occupied by the Rook—pick an open diagonal.' });
      return;
    }
    if (isLegalMove(r, c)) {
      playSoftClick(7);
      setBishop({ r, c });
      setFeedback({
        ok: true,
        text: `Legal move to ${coord} — obeys the Bishop’s rule of inference.`,
      });
    } else {
      playSoftClick(-5);
      setFeedback({
        ok: false,
        text: `Illegal move to ${coord} — Bishops cannot slide off their diagonal!`,
      });
    }
  };

  return (
    <div className="grid w-full grid-cols-1 gap-5 p-4 sm:p-5 md:grid-cols-12 items-center select-none">
      {/* Left: Crisp Playable 4×4 Chessboard */}
      <div className="md:col-span-6 flex flex-col items-center gap-3">
        <div className="grid grid-cols-4 gap-1.5 rounded-2xl border border-rule-strong bg-card p-2.5 shadow-sm">
          {Array.from({ length: 16 }).map((_, idx) => {
            const r = Math.floor(idx / 4);
            const c = idx % 4;
            const light = (r + c) % 2 === 0;
            const hasBishop = bishop.r === r && bishop.c === c;
            const hasRook = r === 3 && c === 3;
            const legal = isLegalMove(r, c);
            const coord = `${String.fromCharCode(65 + c)}${4 - r}`;

            return (
              <button
                key={idx}
                onClick={() => handleSquareClick(r, c)}
                aria-label={coord}
                className={`relative flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-xl transition-all ${
                  hasBishop
                    ? 'bg-gold/25 ring-2 ring-gold'
                    : legal
                    ? 'bg-sage/20 ring-1 ring-sage/75 hover:bg-sage/35 cursor-pointer'
                    : light
                    ? isDark
                      ? 'bg-slate-800/85 hover:bg-vermilion/20'
                      : 'bg-amber-50 hover:bg-vermilion/15'
                    : isDark
                    ? 'bg-slate-950/90 hover:bg-vermilion/20'
                    : 'bg-stone-200/90 hover:bg-vermilion/15'
                }`}
              >
                {hasBishop && (
                  <span className="text-2xl sm:text-3xl leading-none text-gold">♗</span>
                )}
                {hasRook && (
                  <span className="text-2xl sm:text-3xl leading-none text-cobalt">♖</span>
                )}
                {legal && !hasBishop && (
                  <span className="h-2.5 w-2.5 rounded-full bg-sage" />
                )}
                <span className="pointer-events-none absolute bottom-1 right-1.5 font-mono text-[8.5px] font-semibold opacity-50">
                  {coord}
                </span>
              </button>
            );
          })}
        </div>

        <div
          className={`w-full max-w-[310px] rounded-xl border px-3.5 py-2 text-center text-xs font-medium leading-snug ${
            feedback.ok
              ? 'border-sage/40 bg-sage/10 text-ink'
              : 'border-vermilion/45 bg-vermilion/10 text-vermilion'
          }`}
        >
          {feedback.text}
        </div>
      </div>

      {/* Right: Chess -> Formal Mathematics Dictionary */}
      <div className="md:col-span-6 space-y-2.5">
        <div className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-gold">
          Chess ⇄ Formal System Mapping
        </div>
        {[
          { left: 'Pieces (♗, ♖)', right: 'Symbols (0, 1, +, →)', tone: 'text-cobalt' },
          { left: 'Opening Board', right: 'Axioms (Starting truths)', tone: 'text-gold' },
          { left: 'Legal Diagonals', right: 'Rules of Inference', tone: 'text-sage' },
          { left: 'Reachable Board', right: 'Proven Theorem', tone: 'text-sage' },
        ].map((row) => (
          <div
            key={row.left}
            className="flex items-center justify-between gap-2 rounded-xl border border-rule bg-card px-3.5 py-2.5 text-xs"
          >
            <span className="font-semibold text-ink">{row.left}</span>
            <span className="font-mono text-whisper">→</span>
            <span className={`font-semibold text-right ${row.tone}`}>{row.right}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

/* ============================================================================
   4. GUIDE EXPLORABLE 3: GÖDEL'S TRUTH VS PROVABILITY (CLEAN HTML CONTAINMENT MAP)
   Zero SVG text clipping or cramped pills on any screen size!
   ============================================================================ */
export const GodelTruthMapExplorable: React.FC<SimpleExplorableProps> = () => {
  const [triedProve, setTriedProve] = useState(false);

  return (
    <div className="flex h-full w-full flex-col justify-between gap-4 p-4 sm:p-5 select-none">
      {/* Outer Dashed Universe: ALL MATHEMATICAL TRUTHS */}
      <div className="rounded-2xl border-2 border-dashed border-gold/55 bg-gold/6 p-3.5 sm:p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-gold">
            Outer Universe · All Mathematical Truths
          </span>
          <span className="rounded-full bg-gold/15 px-2.5 py-0.5 font-mono text-[10px] font-bold text-gold">
            Truth &gt; Provability
          </span>
        </div>

        {/* 2-Column Clean Containment Grid: Left = Provable Vault | Right = Gödel Statement G */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-12 items-stretch">
          {/* Inner Cobalt Vault: PROVABLE BY RULES */}
          <div className="sm:col-span-7 rounded-xl border-2 border-cobalt/55 bg-card p-3.5 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-cobalt">
                Provable Inside System
              </span>
              <span className="rounded-md bg-cobalt/15 px-2 py-0.5 font-mono text-[9.5px] font-bold text-cobalt">
                Axioms + Rules
              </span>
            </div>

            <div className="grid grid-cols-2 gap-1.5">
              {['2 + 2 = 4', 'a² + b² = c²', '∞ Primes', 'A, A→B ⊢ B'].map((thm) => (
                <div
                  key={thm}
                  className="flex items-center gap-1.5 rounded-lg border border-sage/35 bg-sage/8 px-2.5 py-1.5 font-mono text-[11px] font-semibold text-sage"
                >
                  <CheckCircle2 className="h-3 w-3 shrink-0" />
                  <span className="truncate">{thm}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Outside Vault, Inside Truth: GÖDEL STATEMENT G */}
          <div
            className={`sm:col-span-5 flex flex-col justify-between rounded-xl border-2 p-3.5 transition-all ${
              triedProve
                ? 'border-vermilion bg-vermilion/12 shadow-sm'
                : 'border-vermilion/55 bg-card'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-vermilion font-mono text-xs font-extrabold text-white">
                G
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-vermilion/15 px-2 py-0.5 font-mono text-[9.5px] font-bold text-vermilion">
                {triedProve ? <ShieldAlert className="h-3 w-3" /> : <Lock className="h-3 w-3" />}
                <span>{triedProve ? 'BLOCKED' : 'UNPROVABLE'}</span>
              </span>
            </div>

            <div className="my-2">
              <div className="font-display text-sm font-semibold text-ink leading-snug">
                “This statement cannot be proved inside the vault.”
              </div>
            </div>

            <div className="font-mono text-[10px] font-bold text-gold">
              ✓ True in Reality · ✗ Unreachable by Rules
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Trigger Footer */}
      <div className="flex flex-col items-center gap-2">
        <button
          onClick={() => {
            playSoftClick(triedProve ? 0 : -3);
            setTriedProve((v) => !v);
          }}
          className={`rounded-full px-4 py-1.5 font-sans text-xs font-bold transition ${
            triedProve
              ? 'border border-vermilion/50 bg-vermilion/12 text-vermilion'
              : 'bg-gold text-stone-950 hover:brightness-110'
          }`}
        >
          {triedProve ? 'Reset Paradox Test' : 'Try to Prove G Inside the Vault →'}
        </button>
        {triedProve && (
          <p className="text-center text-xs leading-relaxed text-body max-w-md">
            Blocked! If the system proved <strong className="text-ink">G</strong>, then G’s claim
            (“I have no proof”) would become false—meaning the system just proved a lie!
          </p>
        )}
      </div>
    </div>
  );
};
