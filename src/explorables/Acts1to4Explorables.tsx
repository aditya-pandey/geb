import React from 'react';
import {
  AlertTriangle,
  Coffee,
  Disc3,
  Flame,
  Frame,
  Lock,
  Music,
  Sparkles,
} from 'lucide-react';
import { GEBInteractiveState } from '../types/interactive';
import { StageShell, getDiagramTheme } from './DiagramPrimitives';

interface ActExplorableProps {
  state: GEBInteractiveState;
  isDark: boolean;
}

/* ============================================================================
   ACT I: MU-PUZZLE TILE BENCH + ESCHER RISING STAIRCASE + MOD-3 INVARIANT LOCK
   ============================================================================ */
const CANON_KEYS = ['C', 'D', 'E', 'F♯', 'G♯', 'A♯', 'C′'];

export const Act1MuPuzzleExplorable: React.FC<ActExplorableProps> = ({ state, isDark }) => {
  const t = getDiagramTheme(isDark);
  const letters = state.muString.split('');
  const iCount = letters.filter((c) => c === 'I').length;
  const mod3 = iCount % 3;
  const activeKey = state.canonKeyIdx ?? 0;

  return (
    <StageShell
      eyebrow="Act I · MIU Formal System"
      badge={
        <>
          <span className="rounded-full border border-cobalt/40 bg-cobalt/12 px-2.5 py-0.5 font-mono text-[10.5px] font-bold text-cobalt">
            {iCount} “I” tiles
          </span>
          <span className="rounded-full border border-vermilion/40 bg-vermilion/12 px-2.5 py-0.5 font-mono text-[10.5px] font-bold text-vermilion">
            Goal: MU (0 “I”)
          </span>
        </>
      }
      footer={
        state.canonKeyIdx !== null ? (
          <span>
            Playing <strong className="text-gold">Key of {CANON_KEYS[state.canonKeyIdx]}</strong> —
            climbing six whole tones lands seamlessly back in C!
          </span>
        ) : (
          <span>
            Rule 2 (<strong className="text-ink">×2</strong>) bounces remainder{' '}
            <strong className="text-cobalt">1</strong> ⇄ <strong className="text-sage">2</strong>,
            and Rule 3 (<strong className="text-ink">−3</strong>) leaves mod 3 unchanged —{' '}
            <strong className="text-vermilion">0 is forever unreachable</strong>.
          </span>
        )
      }
    >
      <div className="flex w-full max-w-[660px] flex-col gap-3">
        {/* TOP: Tactile MIU Letter Tiles */}
        <div className="flex flex-wrap items-center justify-center gap-1.5 rounded-2xl border border-rule bg-card/90 px-3 py-2.5">
          {letters.map((ch, idx) => {
            const tone =
              ch === 'M'
                ? 'border-gold/60 bg-gold/15 text-gold'
                : ch === 'I'
                ? 'border-cobalt/60 bg-cobalt/15 text-cobalt'
                : 'border-sage/60 bg-sage/15 text-sage';
            return (
              <div
                key={`${idx}-${ch}`}
                className={`flex h-9 w-8 sm:h-10 sm:w-9 items-center justify-center rounded-xl border-2 font-mono text-base font-bold ${tone}`}
              >
                {ch}
              </div>
            );
          })}
        </div>

        {/* BOTTOM 2-PANEL GRID: Staircase + Mod-3 Invariant Machine */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-12 items-stretch">
          {/* Left: Clean Isometric Bach Rising Staircase */}
          <div className="sm:col-span-7 flex flex-col justify-between rounded-2xl border border-rule bg-card/85 p-3.5">
            <div className="flex items-center justify-between gap-2 mb-1">
              <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-whisper">
                Bach’s Rising Canon
              </span>
              <Music className="h-3.5 w-3.5 text-cobalt shrink-0" />
            </div>

            <svg viewBox="0 0 360 156" className="w-full h-auto">
              {CANON_KEYS.map((keyName, idx) => {
                const x = 18 + idx * 45;
                const y = 122 - idx * 14;
                const isPlaying = state.canonKeyIdx === idx;
                return (
                  <g key={keyName}>
                    <polygon
                      points={`${x},${y} ${x + 36},${y - 9} ${x + 52},${y - 1} ${x + 16},${y + 8}`}
                      fill={isPlaying ? t.gold : isDark ? '#232a3d' : '#eae4d8'}
                      stroke={isPlaying ? '#fff4cc' : t.borderStrong}
                      strokeWidth="1.2"
                    />
                    <polygon
                      points={`${x},${y} ${x + 16},${y + 8} ${x + 16},${y + 22} ${x},${y + 14}`}
                      fill={isPlaying ? '#c47f12' : isDark ? '#181e2d' : '#d8d1c4'}
                      stroke={t.border}
                      strokeWidth="1"
                    />
                    <polygon
                      points={`${x + 16},${y + 8} ${x + 52},${y - 1} ${x + 52},${y + 13} ${x + 16},${y + 22}`}
                      fill={isPlaying ? '#9e650d' : isDark ? '#131825' : '#c8c0b2'}
                      stroke={t.border}
                      strokeWidth="1"
                    />
                    <text
                      x={x + 26}
                      y={y + 2}
                      textAnchor="middle"
                      fill={isPlaying ? '#111318' : t.ink}
                      fontSize="9.5"
                      fontFamily="monospace"
                      fontWeight="700"
                    >
                      {keyName}
                    </text>
                  </g>
                );
              })}

              {/* Clean geometric position beacon on active step */}
              <g transform={`translate(${40 + activeKey * 45}, ${105 - activeKey * 14})`}>
                <circle cx="0" cy="-4" r="5" fill={t.sage} />
                <line x1="0" y1="1" x2="0" y2="9" stroke={t.sage} strokeWidth="2.2" strokeLinecap="round" />
              </g>

              {/* Dashed return arc C' -> C */}
              <path
                d="M 326 30 C 336 6, 36 8, 36 106"
                fill="none"
                stroke={t.gold}
                strokeWidth="1.5"
                strokeDasharray="4 4"
                opacity="0.7"
              />
            </svg>
          </div>

          {/* Right: Clean HTML Mod-3 Remainder Machine (Zero circle-text overflow!) */}
          <div
            className={`sm:col-span-5 flex flex-col justify-between rounded-2xl border p-3.5 transition ${
              state.iModeLens ? 'border-gold bg-gold/10' : 'border-rule bg-card/85'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-gold">
                {state.iModeLens ? 'Invariant X-Ray ON' : 'Mod-3 Remainder'}
              </span>
              <span className="font-mono text-xs font-bold text-ink">
                {iCount} % 3 = {mod3}
              </span>
            </div>

            {/* Node 0: Locked Goal Pill (Spacious, never overflows!) */}
            <div className="my-2.5 flex items-center justify-center gap-1.5 rounded-xl border border-vermilion/55 bg-vermilion/12 px-3 py-2 font-mono text-[11px] font-bold text-vermilion">
              <Lock className="h-3.5 w-3.5 shrink-0" />
              <span>0 · MU Target (Locked)</span>
            </div>

            {/* Active State Nodes 1 & 2 */}
            <div className="grid grid-cols-2 gap-2">
              <div
                className={`rounded-xl border py-2 text-center font-mono transition ${
                  mod3 === 1
                    ? 'border-cobalt bg-cobalt text-white shadow-sm'
                    : 'border-cobalt/40 bg-paper text-cobalt'
                }`}
              >
                <div className="text-sm font-extrabold">1</div>
                <div className="text-[9.5px] opacity-85">mod 3</div>
              </div>
              <div
                className={`rounded-xl border py-2 text-center font-mono transition ${
                  mod3 === 2
                    ? 'border-sage bg-sage text-stone-950 shadow-sm'
                    : 'border-sage/40 bg-paper text-sage'
                }`}
              >
                <div className="text-sm font-extrabold">2</div>
                <div className="text-[9.5px] opacity-85">mod 3</div>
              </div>
            </div>

            <div className="mt-2 text-center font-mono text-[10px] font-semibold text-gold">
              ×2 bounces 1 ⇄ 2 forever
            </div>
          </div>
        </div>
      </div>
    </StageShell>
  );
};

/* ============================================================================
   ACT II: PQ-ISOMORPHISM TRANSLATOR BRIDGE + CURVED TRIANGLE WORLD
   ============================================================================ */
export const Act2PqIsomorphismExplorable: React.FC<ActExplorableProps> = ({ state, isDark }) => {
  const t = getDiagramTheme(isDark);

  if (state.act2Mode === 'geometry') {
    const k = state.curvature;
    const angleSum = Math.round(180 + k * 54);
    const worldName =
      k < -0.2 ? 'Hyperbolic Saddle' : k > 0.2 ? 'Spherical Globe' : 'Flat Euclidean Plane';
    const worldColor = k < -0.2 ? t.vermilion : k > 0.2 ? t.sage : t.cobalt;
    const bend = k * 32;

    return (
      <StageShell
        eyebrow="Act II · Non-Euclidean Geometry"
        badge={
          <>
            <span
              className="rounded-full border px-2.5 py-0.5 font-sans text-[11px] font-bold"
              style={{
                borderColor: `${worldColor}66`,
                backgroundColor: `${worldColor}18`,
                color: worldColor,
              }}
            >
              {worldName}
            </span>
            <span className="rounded-full border border-gold/45 bg-gold/12 px-2.5 py-0.5 font-mono text-[11px] font-bold text-gold">
              Σ Angles = {angleSum}°
            </span>
          </>
        }
        footer={
          <span>
            The exact same word <strong className="text-ink">“straight line”</strong> produces a{' '}
            <strong style={{ color: worldColor }}>
              {angleSum < 180 ? 'pinched (< 180°)' : angleSum > 180 ? 'bulging (> 180°)' : 'exact (180°)'}
            </strong>{' '}
            triangle depending on the world’s geometry.
          </span>
        }
      >
        <div className="w-full max-w-[460px] rounded-2xl border border-rule bg-card/85 p-3">
          <svg viewBox="0 0 440 205" className="w-full h-auto">
            {/* Curved Surface Outline */}
            <ellipse
              cx="220"
              cy="104"
              rx={165 + k * 14}
              ry={84 - Math.abs(k) * 6}
              fill={`${worldColor}12`}
              stroke={worldColor}
              strokeWidth="1.6"
              strokeDasharray="5 4"
            />
            {[-38, 0, 38].map((off) => (
              <path
                key={off}
                d={`M 86 ${104 + off} Q 220 ${104 + off - bend * 0.85}, 354 ${104 + off}`}
                fill="none"
                stroke={worldColor}
                strokeOpacity="0.22"
                strokeWidth="1.2"
              />
            ))}

            {/* Morphing Geodesic Triangle (Pure vector, zero overlaid text!) */}
            <path
              d={`M 220 34 Q ${176 - bend} ${100 - bend * 0.25}, 140 162 Q 220 ${162 + bend}, 300 162 Q ${264 + bend} ${100 - bend * 0.25}, 220 34 Z`}
              fill={`${worldColor}24`}
              stroke={worldColor}
              strokeWidth="2.8"
              strokeLinejoin="round"
            />
            {[
              [220, 34],
              [140, 162],
              [300, 162],
            ].map(([cx, cy], idx) => (
              <circle key={idx} cx={cx} cy={cy} r="5.5" fill={t.gold} stroke={t.panel} strokeWidth="2" />
            ))}
          </svg>
        </div>
      </StageShell>
    );
  }

  // MODE: PQ-ISOMORPHISM BRIDGE
  const rightCount = state.pqLeft + state.pqMid + (state.pqCorrupted ? 1 : 0);
  const broken = state.pqCorrupted;
  const dashes = (n: number) => '-'.repeat(n);

  return (
    <StageShell
      eyebrow="Act II · Isomorphism Translator"
      badge={
        <span
          className={`rounded-full border px-2.5 py-0.5 font-mono text-[10.5px] font-bold ${
            broken
              ? 'border-vermilion/50 bg-vermilion/15 text-vermilion'
              : state.pqLensOn
              ? 'border-sage/50 bg-sage/15 text-sage'
              : 'border-rule-strong bg-card text-whisper'
          }`}
        >
          {broken ? 'Isomorphism Broken' : state.pqLensOn ? 'Meaning Lens Active' : 'Raw Symbol Mode'}
        </span>
      }
      footer={
        broken ? (
          <span className="text-vermilion font-medium">
            Bad Axiom detected: {state.pqLeft} + {state.pqMid} ≠ {rightCount}. One broken rule shatters the truth-mirror.
          </span>
        ) : state.pqLensOn ? (
          <span>
            Dictionary active: <code className="font-mono font-bold text-cobalt">-</code> = 1,{' '}
            <code className="font-mono font-bold text-gold">p</code> = +,{' '}
            <code className="font-mono font-bold text-gold">q</code> = =. Meaning emerges from structure!
          </span>
        ) : (
          <span>
            Toggle <strong className="text-ink">Ignite Isomorphism Beams</strong> below to map raw dashes onto addition.
          </span>
        )
      }
    >
      <div className="grid w-full max-w-[620px] grid-cols-1 gap-3 sm:grid-cols-11 items-center">
        {/* World A */}
        <div className="sm:col-span-5 rounded-2xl border border-cobalt/40 bg-card p-4 space-y-2.5 text-center">
          <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-cobalt">
            World A · Raw Symbols
          </div>
          <div className="flex flex-wrap items-center justify-center gap-1 rounded-xl border border-rule bg-paper px-3 py-3.5 font-mono text-lg sm:text-xl font-extrabold">
            <span className="text-cobalt">{dashes(state.pqLeft)}</span>
            <span className="text-gold px-1">p</span>
            <span className="text-sage">{dashes(state.pqMid)}</span>
            <span className="text-gold px-1">q</span>
            <span className={broken ? 'text-vermilion' : 'text-ink'}>{dashes(rightCount)}</span>
          </div>
        </div>

        {/* Center Bridge Icon */}
        <div className="sm:col-span-1 flex items-center justify-center">
          <span
            className={`flex h-9 w-9 items-center justify-center rounded-full border-2 font-mono text-sm font-extrabold ${
              broken
                ? 'border-vermilion bg-vermilion/15 text-vermilion'
                : 'border-gold bg-gold/15 text-gold'
            }`}
          >
            {broken ? '≠' : '⇄'}
          </span>
        </div>

        {/* World B */}
        <div
          className={`sm:col-span-5 rounded-2xl border p-4 space-y-2.5 text-center ${
            broken ? 'border-vermilion/60 bg-vermilion/8' : 'border-sage/45 bg-card'
          }`}
        >
          <div
            className={`font-mono text-[10px] font-bold uppercase tracking-wider ${
              broken ? 'text-vermilion' : 'text-sage'
            }`}
          >
            World B · Counting Blocks
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2 rounded-xl border border-rule bg-paper px-3 py-3">
            <div className="flex gap-1">
              {Array.from({ length: state.pqLeft }).map((_, i) => (
                <span key={i} className="h-5 w-3.5 rounded bg-cobalt" />
              ))}
            </div>
            <span className="font-mono text-sm font-extrabold text-gold">+</span>
            <div className="flex gap-1">
              {Array.from({ length: state.pqMid }).map((_, i) => (
                <span key={i} className="h-5 w-3.5 rounded bg-sage" />
              ))}
            </div>
            <span className={`font-mono text-sm font-extrabold ${broken ? 'text-vermilion' : 'text-gold'}`}>
              {broken ? '≠' : '='}
            </span>
            <div className="flex flex-wrap justify-center gap-1 max-w-[104px]">
              {Array.from({ length: rightCount }).map((_, i) => (
                <span
                  key={i}
                  className={`h-5 w-3.5 rounded ${
                    broken && i === rightCount - 1 ? 'bg-vermilion' : 'bg-gold'
                  }`}
                />
              ))}
            </div>
          </div>
          <div className="font-mono text-xs font-bold text-ink">
            {state.pqLeft} + {state.pqMid} {broken ? '≠' : '='} {rightCount}
          </div>
        </div>
      </div>
    </StageShell>
  );
};

/* ============================================================================
   ACT III: NESTED STORYBOOK FRAMES (PURE HTML NESTING — ZERO OVERLAP!) + TREE
   ============================================================================ */
interface BranchLine {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  depth: number;
}

function generateTreeBranches(
  x: number,
  y: number,
  len: number,
  angleDeg: number,
  depth: number,
  spread: number,
  out: BranchLine[]
) {
  if (depth <= 0) return;
  const rad = (angleDeg * Math.PI) / 180;
  const x2 = x + Math.cos(rad) * len;
  const y2 = y - Math.sin(rad) * len;
  out.push({ x1: x, y1: y, x2, y2, depth });
  generateTreeBranches(x2, y2, len * 0.72, angleDeg - spread, depth - 1, spread, out);
  generateTreeBranches(x2, y2, len * 0.72, angleDeg + spread, depth - 1, spread, out);
}

const PORTAL_STORIES = [
  {
    level: 0,
    title: 'Level 0 · Art Gallery',
    scene: 'Achilles & Tortoise inspect an Escher print on the museum wall.',
    border: 'border-cobalt/55',
    bg: 'bg-cobalt/8',
    text: 'text-cobalt',
    icon: Frame,
  },
  {
    level: 1,
    title: 'Level 1 · Inside Painting',
    scene: 'Stepping inside the print reveals a room holding a gleaming teapot.',
    border: 'border-sage/55',
    bg: 'bg-sage/8',
    text: 'text-sage',
    icon: Coffee,
  },
  {
    level: 2,
    title: 'Level 2 · Magic Lamp',
    scene: 'Rubbing the teapot summons a Genie who grants recursive wishes.',
    border: 'border-gold/55',
    bg: 'bg-gold/10',
    text: 'text-gold',
    icon: Flame,
  },
  {
    level: 3,
    title: 'Level 3 · Base Case!',
    scene: 'The Meta-Genie grants the wish and starts POPping safely back out.',
    border: 'border-vermilion/55',
    bg: 'bg-vermilion/10',
    text: 'text-vermilion',
    icon: Sparkles,
  },
];

export const Act3RecursionExplorable: React.FC<ActExplorableProps> = ({ state, isDark }) => {
  const t = getDiagramTheme(isDark);

  if (state.act3Mode === 'tree') {
    const branches: BranchLine[] = [];
    generateTreeBranches(220, 212, 58, 90, state.treeDepth, state.treeAngle, branches);

    return (
      <StageShell
        eyebrow="Act III · Recursive Fractal Tree"
        badge={
          <>
            <span className="rounded-full border border-gold/45 bg-gold/12 px-2.5 py-0.5 font-mono text-[10.5px] font-bold text-gold">
              Depth {state.treeDepth}
            </span>
            <span className="rounded-full border border-sage/45 bg-sage/12 px-2.5 py-0.5 font-mono text-[10.5px] font-bold text-sage">
              {branches.length} Branches
            </span>
          </>
        }
        footer={
          <span>
            One tiny rule (<strong className="text-ink">“split into two smaller copies at ±{state.treeAngle}°”</strong>)
            generates the entire canopy.
          </span>
        }
      >
        <div className="w-full max-w-[460px] rounded-2xl border border-rule bg-card/85 p-3">
          <svg viewBox="0 0 440 222" className="w-full h-auto">
            {branches.map((b, i) => {
              const isLeaf = b.depth === 1;
              const stroke = isLeaf ? t.sage : b.depth === 2 ? t.gold : '#b47818';
              return (
                <g key={i}>
                  <line
                    x1={b.x1}
                    y1={b.y1}
                    x2={b.x2}
                    y2={b.y2}
                    stroke={stroke}
                    strokeWidth={Math.max(1.2, b.depth * 1.15)}
                    strokeLinecap="round"
                  />
                  {isLeaf && <circle cx={b.x2} cy={b.y2} r="2.5" fill={t.sage} />}
                </g>
              );
            })}
            <line x1="110" y1="214" x2="330" y2="214" stroke={t.borderStrong} strokeWidth="1.5" />
          </svg>
        </div>
      </StageShell>
    );
  }

  // MODE: CLEAN NESTED HTML FRAMES + CALL STACK (100% ZERO TEXT COLLISION!)
  const d = state.portalDepth;
  const current = PORTAL_STORIES[d] ?? PORTAL_STORIES[0];

  const renderNestedFrame = (idx: number): React.ReactNode => {
    const p = PORTAL_STORIES[idx];
    const Icon = p.icon;
    const isActive = idx === d;
    if (idx > d) return null;

    return (
      <div
        className={`rounded-2xl border-2 p-2.5 sm:p-3 transition-all ${p.border} ${
          isActive ? p.bg : 'bg-card/80'
        }`}
      >
        <div className="flex items-center justify-between gap-2 mb-1.5">
          <span className={`inline-flex items-center gap-1.5 font-mono text-[10.5px] font-bold ${p.text}`}>
            <Icon className="h-3.5 w-3.5 shrink-0" />
            <span>{p.title}</span>
          </span>
          {isActive && (
            <span className="rounded-full bg-gold px-2 py-0.5 font-mono text-[9px] font-extrabold text-stone-950">
              YOU ARE HERE
            </span>
          )}
        </div>
        {isActive ? (
          <p className="text-xs leading-relaxed text-ink pt-0.5">{p.scene}</p>
        ) : (
          renderNestedFrame(idx + 1)
        )}
      </div>
    );
  };

  return (
    <StageShell
      eyebrow="Act III · Story-Inside-Story Recursion"
      badge={
        <span className="rounded-full border border-gold/45 bg-gold/12 px-2.5 py-0.5 font-mono text-[10.5px] font-bold text-gold">
          Stack Depth {d} / 3
        </span>
      }
      footer={
        <span>
          <strong className="text-ink">{current.title}:</strong> Use <strong className="text-sage">PUSH</strong> to
          enter a nested story and <strong className="text-ink">POP</strong> to unwind back to the gallery.
        </span>
      }
    >
      <div className="grid w-full max-w-[640px] grid-cols-1 gap-3 sm:grid-cols-12 items-start">
        <div className="sm:col-span-8">{renderNestedFrame(0)}</div>

        {/* Right: Clean Call Stack Tower */}
        <div className="sm:col-span-4 rounded-2xl border border-rule bg-card p-3 space-y-2">
          <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-gold">
            Call Stack Memory
          </div>
          <div className="flex flex-col-reverse gap-1.5">
            {PORTAL_STORIES.map((p, idx) => {
              const Icon = p.icon;
              const onStack = idx <= d;
              const top = idx === d;
              return (
                <div
                  key={p.level}
                  className={`flex items-center justify-between rounded-xl border px-2.5 py-1.5 text-xs ${
                    top
                      ? 'border-gold bg-gold/15 font-bold text-ink'
                      : onStack
                      ? 'border-sage/35 bg-sage/8 text-body'
                      : 'border-dashed border-rule bg-paper/40 text-whisper opacity-45'
                  }`}
                >
                  <span className="inline-flex items-center gap-1.5">
                    <Icon className="h-3.5 w-3.5 shrink-0" />
                    <span>Frame {p.level}</span>
                  </span>
                  <span className="font-mono text-[9.5px] font-bold">
                    {top ? 'ACTIVE' : onStack ? 'SAVED' : '—'}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </StageShell>
  );
};

/* ============================================================================
   ACT IV: ILLUSTRATED SHATTERING GRAMOPHONE + CRAB CANON SHEET MUSIC PALINDROME
   ============================================================================ */
const CRAB_NOTES = [
  { name: 'C4', y: 78 },
  { name: 'E4', y: 64 },
  { name: 'G4', y: 50 },
  { name: 'B4', y: 36 },
  { name: 'A4', y: 43 },
  { name: 'F4', y: 57 },
  { name: 'D4', y: 71 },
  { name: 'C4', y: 78 },
];

export const Act4PhonographCrabExplorable: React.FC<ActExplorableProps> = ({ state, isDark }) => {
  const t = getDiagramTheme(isDark);

  if (state.act4Mode === 'crab') {
    const beat = state.crabBeat;
    return (
      <StageShell
        eyebrow="Act IV · Bach’s Crab Canon (Palindrome)"
        badge={
          <>
            <span className="rounded-full border border-cobalt/45 bg-cobalt/12 px-2.5 py-0.5 font-sans text-[10.5px] font-bold text-cobalt">
              ▶ Achilles (Forward)
            </span>
            <span className="rounded-full border border-vermilion/45 bg-vermilion/12 px-2.5 py-0.5 font-sans text-[10.5px] font-bold text-vermilion">
              ◀ Crab (Backward)
            </span>
          </>
        }
        footer={
          <span>
            One single musical line played simultaneously <strong className="text-cobalt">forwards</strong> and{' '}
            <strong className="text-vermilion">backwards</strong> harmonizes cleanly across the central mirror axis.
          </span>
        }
      >
        <div className="w-full max-w-[580px] rounded-2xl border border-rule bg-card p-3.5 sm:p-4">
          <svg viewBox="0 0 540 142" className="w-full h-auto">
            {/* 5 Crisp Staff Lines */}
            {[32, 44, 56, 68, 80].map((y) => (
              <line key={y} x1="24" y1={y} x2="516" y2={y} stroke={t.borderStrong} strokeWidth="1" />
            ))}

            {/* Central Mirror Axis */}
            <line x1="270" y1="16" x2="270" y2="128" stroke={t.gold} strokeWidth="2" strokeDasharray="5 4" />

            {/* 8 Notes + Clean Directional Playheads */}
            {CRAB_NOTES.map((n, i) => {
              const x = 52 + i * 62;
              const fwdHit = beat === i;
              const bwdHit = beat !== null && 7 - beat === i;
              return (
                <g key={i}>
                  {i < CRAB_NOTES.length - 1 && (
                    <line
                      x1={x}
                      y1={n.y}
                      x2={x + 62}
                      y2={CRAB_NOTES[i + 1].y}
                      stroke={t.cobalt}
                      strokeOpacity="0.35"
                      strokeWidth="1.8"
                    />
                  )}
                  <ellipse
                    cx={x}
                    cy={n.y}
                    rx="8.5"
                    ry="6"
                    fill={fwdHit ? t.cobalt : bwdHit ? t.vermilion : t.panel}
                    stroke={fwdHit ? t.cobalt : bwdHit ? t.vermilion : t.gold}
                    strokeWidth="2"
                  />
                  <text
                    x={x}
                    y="108"
                    textAnchor="middle"
                    fill={fwdHit ? t.cobalt : bwdHit ? t.vermilion : t.ink}
                    fontSize="10"
                    fontFamily="monospace"
                    fontWeight="700"
                  >
                    {n.name}
                  </text>
                  {fwdHit && <polygon points={`${x - 5},120 ${x + 5},125 ${x - 5},130`} fill={t.cobalt} />}
                  {bwdHit && <polygon points={`${x + 5},120 ${x - 5},125 ${x + 5},130`} fill={t.vermilion} />}
                </g>
              );
            })}
          </svg>
        </div>
      </StageShell>
    );
  }

  // MODE: ILLUSTRATED GRAMOPHONE (PURE VECTOR, ZERO EMOJIS, ZERO OVERLAPPING TEXT!)
  const vs = state.vinylState;
  const shattered = vs === 'shattered';
  const shaking = vs === 'shaking';
  const playingBach = vs === 'bach';

  return (
    <StageShell
      eyebrow={`Act IV · Record Player Generation #${state.playerGen}`}
      badge={
        <span
          className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10.5px] font-bold ${
            shattered
              ? 'border-vermilion/55 bg-vermilion/15 text-vermilion'
              : shaking
              ? 'border-gold/55 bg-gold/15 text-gold'
              : playingBach
              ? 'border-sage/55 bg-sage/15 text-sage'
              : 'border-rule-strong bg-card text-ink'
          }`}
        >
          {shattered ? <AlertTriangle className="h-3 w-3" /> : <Disc3 className="h-3 w-3" />}
          <span>
            {shattered
              ? `Player #${state.playerGen} Shattered`
              : shaking
              ? 'Resonance Overload'
              : playingBach
              ? 'Playing Bach'
              : 'Ready'}
          </span>
        </span>
      }
      footer={
        shattered ? (
          <span>
            No matter how much you upgrade to <strong className="text-ink">Player #{state.playerGen + 1}</strong>,
            Tortoise can press a brand-new record that shatters it too — just like Gödel’s Theorem!
          </span>
        ) : (
          <span>
            Play Bach smoothly, or drop <strong className="text-vermilion">Record “G-v{state.playerGen}”</strong> to
            trigger the player’s fatal resonance frequency.
          </span>
        )
      }
    >
      <div className="w-full max-w-[480px] rounded-2xl border border-rule bg-card/90 p-4">
        <svg viewBox="0 0 460 190" className="w-full h-auto">
          <g transform={shaking ? 'translate(3, -2)' : ''}>
            {/* Walnut Cabinet */}
            <rect
              x="76"
              y="112"
              width="206"
              height="62"
              rx="12"
              fill={isDark ? '#322015' : '#6c4427'}
              stroke={t.gold}
              strokeWidth="1.8"
            />
            <text
              x="179"
              y="148"
              textAnchor="middle"
              fill="#f8d277"
              fontSize="11"
              fontFamily="monospace"
              fontWeight="700"
            >
              PHONOGRAPH #{state.playerGen}
            </text>

            {/* Spinning Vinyl or Shattered Shards */}
            {!shattered ? (
              <g>
                <ellipse cx="179" cy="112" rx="74" ry="16" fill="#18181b" stroke="#52525b" strokeWidth="1.8" />
                <ellipse cx="179" cy="112" rx="46" ry="10" fill="none" stroke="#3f3f46" strokeDasharray="6 4" />
                <ellipse
                  cx="179"
                  cy="112"
                  rx="20"
                  ry="5.5"
                  fill={playingBach ? t.sage : shaking ? t.vermilion : t.gold}
                />
              </g>
            ) : (
              <g>
                <polygon points="108,108 154,100 146,120 104,116" fill="#18181b" stroke={t.vermilion} strokeWidth="1.6" />
                <polygon points="172,96 220,104 205,122 168,114" fill="#18181b" stroke={t.vermilion} strokeWidth="1.6" />
                <polygon points="226,105 262,114 244,126 218,118" fill={t.vermilion} opacity="0.85" />
                <path d="M 155 72 L 166 86 L 159 94 M 204 68 L 194 84 L 201 92" stroke={t.vermilion} strokeWidth="2.2" fill="none" strokeLinecap="round" />
              </g>
            )}

            {/* Brass Horn */}
            <path
              d="M 258 112 C 276 80, 294 58, 344 36 L 358 98 C 312 92, 286 100, 266 112 Z"
              fill={shattered ? '#7f1d1d' : '#dfa430'}
              stroke="#f8d277"
              strokeWidth="1.8"
            />
            <ellipse
              cx="351"
              cy="67"
              rx="13"
              ry="31"
              fill={shattered ? '#450a0a' : '#8a5a0d'}
              stroke="#f8d277"
              strokeWidth="1.8"
            />
          </g>

          {/* Acoustic Waves or Fracture Bolts */}
          {playingBach && (
            <g fill="none" stroke={t.sage} strokeWidth="2.2" strokeLinecap="round">
              <path d="M 378 46 Q 396 67, 378 88" />
              <path d="M 396 34 Q 420 67, 396 100" opacity="0.65" />
            </g>
          )}
          {(shaking || shattered) && (
            <g fill="none" stroke={t.vermilion} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <path d="M 378 44 L 398 58 L 384 72 L 408 86" />
              <path d="M 396 32 L 414 44 L 402 56" opacity="0.7" />
            </g>
          )}
        </svg>
      </div>
    </StageShell>
  );
};
