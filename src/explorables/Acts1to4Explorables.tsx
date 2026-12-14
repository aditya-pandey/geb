import React from 'react';
import { GEBInteractiveState } from '../types/interactive';

interface ActExplorableProps {
  state: GEBInteractiveState;
  isDark: boolean;
}

/* ============================================================================
   ACT I: MU-PUZZLE TILE BENCH + ESCHER RISING STAIRCASE + MOD-3 INVARIANT LOCK
   ============================================================================ */
const CANON_KEYS = ['C', 'D', 'E', 'F♯', 'G♯', 'A♯', 'C′'];

export const Act1MuPuzzleExplorable: React.FC<ActExplorableProps> = ({ state, isDark }) => {
  const letters = state.muString.split('');
  const iCount = letters.filter((c) => c === 'I').length;
  const mod3 = iCount % 3;
  const activeKey = state.canonKeyIdx ?? 0;

  const ink = isDark ? '#f4f2ec' : '#18181b';
  const muted = isDark ? '#9ca3af' : '#52525b';
  const cardBg = isDark ? '#141824' : '#ffffff';
  const border = isDark ? 'rgba(255,255,255,0.12)' : 'rgba(24,24,27,0.12)';

  return (
    <div className="flex h-full w-full flex-col justify-between gap-2.5 p-3 pt-14 sm:p-5 sm:pt-14 select-none overflow-hidden">
      {/* TOP: Concrete MIU Letter Tile Tray */}
      <div className="flex flex-col items-center gap-1.5">
        <div className="flex items-center gap-2 font-mono text-[10.5px] font-bold uppercase tracking-wider text-whisper">
          <span>Active MIU String</span>
          <span>·</span>
          <span className="text-cobalt">{iCount} “I” tiles</span>
          <span>·</span>
          <span className="text-vermilion">Target: MU (0 “I”s)</span>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-1.5 rounded-2xl border border-rule bg-card/85 px-3 py-2.5 max-w-full">
          {letters.map((ch, idx) => {
            const tone =
              ch === 'M'
                ? 'border-gold/60 bg-gold/18 text-gold'
                : ch === 'I'
                ? 'border-cobalt/65 bg-cobalt/18 text-cobalt'
                : 'border-sage/60 bg-sage/18 text-sage';
            return (
              <div
                key={`${idx}-${ch}`}
                className={`flex h-9 w-8 sm:h-10 sm:w-9 items-center justify-center rounded-xl border-2 font-mono text-base sm:text-lg font-extrabold shadow-sm transition-transform ${tone}`}
              >
                {ch}
              </div>
            );
          })}
        </div>
      </div>

      {/* BOTTOM 2-PANEL VISUAL: Left = Escher/Bach Rising Staircase | Right = Mod-3 Invariant Clock */}
      <div className="grid flex-1 min-h-0 grid-cols-1 gap-3 sm:grid-cols-12 items-center">
        {/* Left: Concrete Isometric Endless Staircase synced to Bach Rising Canon */}
        <div className="sm:col-span-7 flex flex-col items-center justify-center h-full">
          <svg viewBox="0 0 380 215" className="w-full max-w-[380px] h-auto max-h-[210px]">
            <text x="190" y="18" textAnchor="middle" fill={muted} fontSize="10" fontFamily="monospace" fontWeight="700">
              BACH’S ENDLESSLY RISING CANON (6 KEYS → BACK HOME!)
            </text>

            {/* 7 Isometric Stair Steps ascending right-to-left loop */}
            {CANON_KEYS.map((keyName, idx) => {
              const x = 32 + idx * 45;
              const y = 166 - idx * 17;
              const isPlaying = state.canonKeyIdx === idx;
              return (
                <g key={keyName}>
                  {/* Top face */}
                  <polygon
                    points={`${x},${y} ${x + 38},${y - 11} ${x + 56},${y - 2} ${x + 18},${y + 9}`}
                    fill={isPlaying ? '#f0b444' : isDark ? '#252c40' : '#ece7dc'}
                    stroke={isPlaying ? '#fff3c4' : border}
                    strokeWidth="1.5"
                  />
                  {/* Front riser */}
                  <polygon
                    points={`${x},${y} ${x + 18},${y + 9} ${x + 18},${y + 26} ${x},${y + 17}`}
                    fill={isPlaying ? '#c9881b' : isDark ? '#181e2e' : '#d6cfc2'}
                    stroke={border}
                    strokeWidth="1"
                  />
                  {/* Right side */}
                  <polygon
                    points={`${x + 18},${y + 9} ${x + 56},${y - 2} ${x + 56},${y + 15} ${x + 18},${y + 26}`}
                    fill={isPlaying ? '#a36b11' : isDark ? '#131826' : '#c6bfb0'}
                    stroke={border}
                    strokeWidth="1"
                  />
                  <text
                    x={x + 28}
                    y={y + 1}
                    textAnchor="middle"
                    fill={isPlaying ? '#18181b' : ink}
                    fontSize="10"
                    fontFamily="monospace"
                    fontWeight="800"
                  >
                    {keyName}
                  </text>
                </g>
              );
            })}

            {/* Little Walking Figure on Active Step */}
            <g transform={`translate(${54 + activeKey * 45}, ${142 - activeKey * 17})`}>
              <circle cx="0" cy="-10" r="6" fill="#34d3a8" />
              <line x1="0" y1="-4" x2="0" y2="9" stroke="#34d3a8" strokeWidth="2.5" strokeLinecap="round" />
              <line x1="0" y1="0" x2="-6" y2="5" stroke="#34d3a8" strokeWidth="2" strokeLinecap="round" />
              <line x1="0" y1="0" x2="6" y2="5" stroke="#34d3a8" strokeWidth="2" strokeLinecap="round" />
            </g>

            {/* Curved return loop arrow from C' back to C */}
            <path
              d="M 340 52 C 365 20, 42 18, 46 144"
              fill="none"
              stroke="#f0b444"
              strokeWidth="1.8"
              strokeDasharray="5 4"
              opacity="0.7"
            />
            <text x="190" y="204" textAnchor="middle" fill={muted} fontSize="10">
              {state.canonKeyIdx !== null
                ? `♪ Playing Key of ${CANON_KEYS[state.canonKeyIdx]} — climbing seamlessly!`
                : 'Press “Bach Canon” below to hear the staircase climb!'}
            </text>
          </svg>
        </div>

        {/* Right: Concrete Mod-3 Invariant Lock Dial */}
        <div
          className={`sm:col-span-5 flex flex-col items-center justify-center rounded-2xl border p-3 transition-all ${
            state.iModeLens
              ? 'border-gold bg-gold/10 shadow-sm'
              : 'border-rule bg-card/75'
          }`}
        >
          <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-gold mb-1">
            {state.iModeLens ? '🔍 Outside-the-System X-Ray ON' : 'Count of I’s (Mod 3)'}
          </div>

          <svg viewBox="0 0 210 148" className="w-full max-w-[205px] h-auto">
            {/* Circular Mod-3 Track */}
            <circle cx="105" cy="76" r="50" fill="none" stroke={border} strokeWidth="2" strokeDasharray="4 4" />

            {/* Node 0: LOCKED MU GOAL */}
            <g>
              <circle
                cx="105"
                cy="24"
                r="20"
                fill={isDark ? 'rgba(255,92,66,0.16)' : 'rgba(224,60,31,0.12)'}
                stroke="#ff5c42"
                strokeWidth="2"
              />
              <text x="105" y="22" textAnchor="middle" fill="#ff5c42" fontSize="11" fontWeight="800" fontFamily="monospace">
                0 🔒
              </text>
              <text x="105" y="34" textAnchor="middle" fill="#ff5c42" fontSize="8" fontWeight="700">
                MU GOAL
              </text>
            </g>

            {/* Node 1: Remainder 1 */}
            <g>
              <circle
                cx="152"
                cy="106"
                r="20"
                fill={mod3 === 1 ? '#5c94ff' : cardBg}
                stroke="#5c94ff"
                strokeWidth="2.2"
              />
              <text
                x="152"
                y="104"
                textAnchor="middle"
                fill={mod3 === 1 ? '#ffffff' : '#5c94ff'}
                fontSize="12"
                fontWeight="800"
                fontFamily="monospace"
              >
                1
              </text>
              <text x="152" y="116" textAnchor="middle" fill={mod3 === 1 ? '#e0ecff' : muted} fontSize="8">
                mod 3
              </text>
            </g>

            {/* Node 2: Remainder 2 */}
            <g>
              <circle
                cx="58"
                cy="106"
                r="20"
                fill={mod3 === 2 ? '#34d3a8' : cardBg}
                stroke="#34d3a8"
                strokeWidth="2.2"
              />
              <text
                x="58"
                y="104"
                textAnchor="middle"
                fill={mod3 === 2 ? '#052e22' : '#34d3a8'}
                fontSize="12"
                fontWeight="800"
                fontFamily="monospace"
              >
                2
              </text>
              <text x="58" y="116" textAnchor="middle" fill={mod3 === 2 ? '#052e22' : muted} fontSize="8">
                mod 3
              </text>
            </g>

            {/* Bidirectional bounce arrow ONLY between 1 and 2! */}
            <path d="M 80 112 Q 105 128, 130 112" fill="none" stroke="#f0b444" strokeWidth="2.2" />
            <text x="105" y="139" textAnchor="middle" fill="#f0b444" fontSize="8.5" fontWeight="700">
              ×2 bounces 1 ⇄ 2 forever!
            </text>

            {/* Center Current Readout */}
            <text x="105" y="74" textAnchor="middle" fill={ink} fontSize="13" fontWeight="800" fontFamily="monospace">
              {iCount} % 3 = {mod3}
            </text>
            <text x="105" y="88" textAnchor="middle" fill={muted} fontSize="8.5">
              Never hits 0!
            </text>
          </svg>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
   ACT II: PQ-ISOMORPHISM TRANSLATOR BRIDGE + CURVED TRIANGLE WORLD
   ============================================================================ */
export const Act2PqIsomorphismExplorable: React.FC<ActExplorableProps> = ({ state, isDark }) => {
  const ink = isDark ? '#f4f2ec' : '#18181b';
  const muted = isDark ? '#9ca3af' : '#52525b';
  const cardBg = isDark ? '#141824' : '#ffffff';

  if (state.act2Mode === 'geometry') {
    const k = state.curvature; // -1 .. +1
    const angleSum = Math.round(180 + k * 54);
    const worldName =
      k < -0.2 ? 'Hyperbolic Saddle World' : k > 0.2 ? 'Spherical Globe World' : 'Flat Euclidean Paper';
    const worldColor = k < -0.2 ? '#ff5c42' : k > 0.2 ? '#34d3a8' : '#5c94ff';

    // Control point bend for the 3 sides of the triangle
    const bend = k * 34;

    return (
      <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-4 pt-14 select-none">
        <svg viewBox="0 0 500 250" className="w-full max-w-[490px] h-auto">
          {/* World Surface Backing */}
          <ellipse
            cx="250"
            cy="132"
            rx={175 + k * 15}
            ry={98 - Math.abs(k) * 8}
            fill={isDark ? 'rgba(92,148,255,0.08)' : 'rgba(37,99,235,0.07)'}
            stroke={worldColor}
            strokeWidth="2"
            strokeDasharray="6 4"
          />

          {/* Curved Grid Lines matching world curvature */}
          {[-45, 0, 45].map((off) => (
            <path
              key={off}
              d={`M 110 ${132 + off} Q 250 ${132 + off - bend * 0.9}, 390 ${132 + off}`}
              fill="none"
              stroke={worldColor}
              strokeOpacity="0.22"
              strokeWidth="1.2"
            />
          ))}

          {/* Live Morphing Geodesic Triangle */}
          <path
            d={`M 250 56 Q ${200 - bend} ${126 - bend * 0.3}, 164 190 Q 250 ${190 + bend}, 336 190 Q ${300 + bend} ${126 - bend * 0.3}, 250 56 Z`}
            fill={`${worldColor}26`}
            stroke={worldColor}
            strokeWidth="3.2"
            strokeLinejoin="round"
          />

          {/* 3 Corner Vertices */}
          {[
            [250, 56],
            [164, 190],
            [336, 190],
          ].map(([cx, cy], idx) => (
            <circle key={idx} cx={cx} cy={cy} r="6" fill="#f0b444" stroke={cardBg} strokeWidth="2" />
          ))}

          {/* Center Angle Sum Badge */}
          <rect x="190" y="124" width="120" height="44" rx="12" fill={cardBg} stroke={worldColor} strokeWidth="2" />
          <text x="250" y="144" textAnchor="middle" fill={worldColor} fontSize="15" fontWeight="800" fontFamily="monospace">
            Σ = {angleSum}°
          </text>
          <text x="250" y="160" textAnchor="middle" fill={muted} fontSize="9.5" fontWeight="600">
            {angleSum < 180 ? '< 180° (Skinny)' : angleSum > 180 ? '> 180° (Puffed)' : '= 180° (Exact)'}
          </text>

          <text x="250" y="24" textAnchor="middle" fill={ink} fontSize="13" fontWeight="700">
            {worldName}
          </text>
          <text x="250" y="242" textAnchor="middle" fill={muted} fontSize="10.5">
            Same word “straight line” — completely different truth depending on the world’s shape!
          </text>
        </svg>
      </div>
    );
  }

  // MODE: PQ-ISOMORPHISM BRIDGE
  const rightCount = state.pqLeft + state.pqMid + (state.pqCorrupted ? 1 : 0);
  const broken = state.pqCorrupted;
  const dashes = (n: number) => '-'.repeat(n);

  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-3 pt-14 sm:p-5 sm:pt-14 select-none">
      <div className="grid w-full max-w-[600px] grid-cols-1 gap-3 sm:grid-cols-11 items-center">
        {/* LEFT WORLD: MEANINGLESS PQ SCRATCHES */}
        <div className="sm:col-span-5 rounded-2xl border border-cobalt/40 bg-card/90 p-4 space-y-2.5 text-center">
          <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-cobalt">
            World A · Raw Symbol String
          </div>
          <div className="flex flex-wrap items-center justify-center gap-1 rounded-xl border border-rule bg-paper px-3 py-3 font-mono text-lg sm:text-xl font-extrabold">
            <span className="text-cobalt">{dashes(state.pqLeft)}</span>
            <span className="text-gold px-1">p</span>
            <span className="text-sage">{dashes(state.pqMid)}</span>
            <span className="text-gold px-1">q</span>
            <span className={broken ? 'text-vermilion' : 'text-ink'}>{dashes(rightCount)}</span>
          </div>
          <div className="text-[11px] text-body">
            Just mindless dashes and letters <span className="font-mono text-gold">p, q</span>!
          </div>
        </div>

        {/* CENTER: ISOMORPHISM TRANSLATION BRIDGE */}
        <div className="sm:col-span-1 flex flex-row sm:flex-col items-center justify-center gap-1">
          <span
            className={`rounded-full border px-2.5 py-1 font-mono text-xs font-extrabold ${
              broken
                ? 'border-vermilion bg-vermilion/15 text-vermilion'
                : 'border-gold bg-gold/15 text-gold'
            }`}
          >
            {broken ? '✗' : '⇄'}
          </span>
        </div>

        {/* RIGHT WORLD: REAL COUNTING BLOCKS (ARITHMETIC!) */}
        <div
          className={`sm:col-span-5 rounded-2xl border p-4 space-y-2.5 text-center ${
            broken ? 'border-vermilion/60 bg-vermilion/8' : 'border-sage/45 bg-card/90'
          }`}
        >
          <div
            className={`font-mono text-[10px] font-bold uppercase tracking-wider ${
              broken ? 'text-vermilion' : 'text-sage'
            }`}
          >
            World B · Living Arithmetic
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2 rounded-xl border border-rule bg-paper px-3 py-3">
            {/* Left Blocks */}
            <div className="flex gap-1">
              {Array.from({ length: state.pqLeft }).map((_, i) => (
                <span key={i} className="h-5 w-4 rounded bg-cobalt shadow-sm" />
              ))}
            </div>
            <span className="font-mono text-base font-extrabold text-gold">+</span>
            {/* Mid Blocks */}
            <div className="flex gap-1">
              {Array.from({ length: state.pqMid }).map((_, i) => (
                <span key={i} className="h-5 w-4 rounded bg-sage shadow-sm" />
              ))}
            </div>
            <span className={`font-mono text-base font-extrabold ${broken ? 'text-vermilion' : 'text-gold'}`}>
              {broken ? '≠' : '='}
            </span>
            {/* Sum Blocks */}
            <div className="flex flex-wrap justify-center gap-1 max-w-[110px]">
              {Array.from({ length: rightCount }).map((_, i) => (
                <span
                  key={i}
                  className={`h-5 w-4 rounded shadow-sm ${
                    broken && i === rightCount - 1 ? 'bg-vermilion ring-2 ring-vermilion/40' : 'bg-gold'
                  }`}
                />
              ))}
            </div>
          </div>

          <div className="font-mono text-sm font-extrabold text-ink">
            {state.pqLeft} + {state.pqMid} {broken ? '≠' : '='} {rightCount}
          </div>
        </div>
      </div>

      {/* Meaning Dictionary Ribbon (when Lens ON or Broken!) */}
      <div
        className={`w-full max-w-[600px] rounded-xl border px-4 py-2.5 text-center text-xs transition ${
          broken
            ? 'border-vermilion/50 bg-vermilion/12 text-vermilion font-semibold'
            : state.pqLensOn
            ? 'border-gold/50 bg-gold/12 text-ink'
            : 'border-rule bg-card/75 text-body'
        }`}
      >
        {broken ? (
          <span>
            💥 Isomorphism Shattered! Adding an extra dash breaks the truth-mirror ({state.pqLeft} +{' '}
            {state.pqMid} ≠ {rightCount}).
          </span>
        ) : state.pqLensOn ? (
          <span>
            <strong className="text-gold">Meaning Lens ON:</strong> Every{' '}
            <code className="font-mono font-bold text-cobalt">-</code> maps 1-to-1 to a block,{' '}
            <code className="font-mono font-bold text-gold">p</code> means{' '}
            <strong>“plus”</strong>, and <code className="font-mono font-bold text-gold">q</code>{' '}
            means <strong>“equals”</strong>!
          </span>
        ) : (
          <span>
            Click <strong>“Meaning Lens”</strong> below to watch meaningless scratches turn into
            true addition!
          </span>
        )}
      </div>
    </div>
  );
};

/* ============================================================================
   ACT III: NESTED STORYBOOK FRAMES (CALL STACK) + RECURSIVE GOLDEN TREE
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
    scene: '🏃 🐢 staring at Escher’s painting on the wall',
    color: '#5c94ff',
    icon: '🖼️',
  },
  {
    level: 1,
    title: 'Level 1 · Inside Painting',
    scene: 'Escher’s Convex & Concave Room holding a shiny Teapot',
    color: '#34d3a8',
    icon: '🫖',
  },
  {
    level: 2,
    title: 'Level 2 · Inside Teapot',
    scene: 'Aladdin’s Magic Lamp releasing a shimmering Genie',
    color: '#f0b444',
    icon: '🪔',
  },
  {
    level: 3,
    title: 'Level 3 · Meta-Wish!',
    scene: 'Genie calls a Meta-Genie — Stack Depth = 3!',
    color: '#ff5c42',
    icon: '✨',
  },
];

export const Act3RecursionExplorable: React.FC<ActExplorableProps> = ({ state, isDark }) => {
  const muted = isDark ? '#9ca3af' : '#52525b';
  const cardBg = isDark ? '#141824' : '#ffffff';

  if (state.act3Mode === 'tree') {
    const branches: BranchLine[] = [];
    generateTreeBranches(220, 232, 62, 90, state.treeDepth, state.treeAngle, branches);

    return (
      <div className="flex h-full w-full flex-col items-center justify-center p-3 pt-14 select-none">
        <svg viewBox="0 0 440 250" className="w-full max-w-[460px] h-auto">
          <text x="220" y="18" textAnchor="middle" fill={muted} fontSize="10" fontFamily="monospace" fontWeight="700">
            ONE RULE CALLING ITSELF · DEPTH {state.treeDepth} · {branches.length} BRANCHES
          </text>
          {branches.map((b, i) => {
            const isLeaf = b.depth === 1;
            const stroke = isLeaf ? '#34d3a8' : b.depth === 2 ? '#f0b444' : '#c9881b';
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
                {isLeaf && <circle cx={b.x2} cy={b.y2} r="2.6" fill="#34d3a8" opacity="0.9" />}
              </g>
            );
          })}
          <line x1="120" y1="234" x2="320" y2="234" stroke={muted} strokeOpacity="0.35" strokeWidth="1.5" />
        </svg>
      </div>
    );
  }

  // MODE: NESTED STORYBOOK PORTALS + VISUAL CALL STACK
  const d = state.portalDepth;
  const current = PORTAL_STORIES[d] ?? PORTAL_STORIES[0];

  return (
    <div className="grid h-full w-full grid-cols-1 gap-3 p-3 pt-14 sm:grid-cols-12 sm:p-5 sm:pt-14 items-center select-none">
      {/* Left: Concrete Picture-Inside-Picture Frames */}
      <div className="sm:col-span-8 flex flex-col items-center justify-center">
        <svg viewBox="0 0 380 230" className="w-full max-w-[380px] h-auto">
          {PORTAL_STORIES.map((p, idx) => {
            const inset = idx * 24;
            const isActive = idx === d;
            const visible = idx <= d + 1;
            return (
              <g key={p.level} opacity={visible ? (idx <= d ? 1 : 0.35) : 0.12}>
                <rect
                  x={18 + inset}
                  y={14 + inset * 0.72}
                  width={344 - inset * 2}
                  height={202 - inset * 1.44}
                  rx={16 - idx * 2}
                  fill={isActive ? `${p.color}1e` : cardBg}
                  stroke={p.color}
                  strokeWidth={isActive ? 3 : 1.5}
                />
                <text
                  x={30 + inset}
                  y={32 + inset * 0.72}
                  fill={p.color}
                  fontSize="9.5"
                  fontFamily="monospace"
                  fontWeight="700"
                >
                  {p.icon} {p.title}
                </text>
              </g>
            );
          })}

          {/* Center Spotlight on Active Story Inside */}
          <g>
            <text x="190" y="122" textAnchor="middle" fontSize="34">
              {current.icon}
            </text>
            <text x="190" y="148" textAnchor="middle" fill={current.color} fontSize="11.5" fontWeight="800">
              {current.title}
            </text>
          </g>
        </svg>
        <p className="mt-1 text-center text-xs text-body max-w-sm">{current.scene}</p>
      </div>

      {/* Right: Concrete Computer Science Call Stack Tower (PUSH / POP!) */}
      <div className="sm:col-span-4 rounded-2xl border border-rule bg-card/85 p-3 space-y-2">
        <div className="flex items-center justify-between font-mono text-[10px] font-bold uppercase text-gold">
          <span>Story Call Stack</span>
          <span>Depth: {d}</span>
        </div>
        <div className="flex flex-col-reverse gap-1.5">
          {PORTAL_STORIES.map((p, idx) => {
            const onStack = idx <= d;
            const top = idx === d;
            return (
              <div
                key={p.level}
                className={`flex items-center justify-between rounded-xl border px-2.5 py-2 text-xs transition ${
                  top
                    ? 'border-gold bg-gold/18 font-bold text-ink'
                    : onStack
                    ? 'border-sage/40 bg-sage/10 text-body'
                    : 'border-dashed border-rule bg-paper/40 text-whisper opacity-45'
                }`}
              >
                <span>
                  {p.icon} Frame {p.level}
                </span>
                <span className="font-mono text-[9.5px] font-bold">
                  {top ? 'ACTIVE' : onStack ? 'PAUSED' : '—'}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
   ACT IV: ILLUSTRATED SHATTERING GRAMOPHONE + DUAL-VOICE CRAB CANON SHEET MUSIC
   ============================================================================ */
const CRAB_NOTES = [
  { name: 'C4', y: 92 },
  { name: 'E4', y: 78 },
  { name: 'G4', y: 64 },
  { name: 'B4', y: 50 },
  { name: 'A4', y: 57 },
  { name: 'F4', y: 71 },
  { name: 'D4', y: 85 },
  { name: 'C4', y: 92 },
];

export const Act4PhonographCrabExplorable: React.FC<ActExplorableProps> = ({ state, isDark }) => {
  const ink = isDark ? '#f4f2ec' : '#18181b';
  const muted = isDark ? '#9ca3af' : '#52525b';
  const cardBg = isDark ? '#141824' : '#ffffff';
  const border = isDark ? 'rgba(255,255,255,0.14)' : 'rgba(24,24,27,0.14)';

  if (state.act4Mode === 'crab') {
    const beat = state.crabBeat;
    return (
      <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-3 pt-14 sm:p-5 sm:pt-14 select-none">
        <svg viewBox="0 0 560 220" className="w-full max-w-[560px] h-auto">
          <text x="280" y="18" textAnchor="middle" fill={muted} fontSize="10.5" fontFamily="monospace" fontWeight="700">
            BACH’S CRAB CANON · EXACT MUSICAL PALINDROME (FORWARD ⇄ BACKWARD)
          </text>

          {/* 5 Staff Lines */}
          {[46, 58, 70, 82, 94].map((y) => (
            <line key={y} x1="40" y1={y} x2="520" y2={y} stroke={border} strokeWidth="1.2" />
          ))}

          {/* Glowing Center Mirror Axis */}
          <line x1="280" y1="34" x2="280" y2="176" stroke="#f0b444" strokeWidth="2.2" strokeDasharray="5 4" />
          <rect x="242" y="178" width="76" height="22" rx="11" fill="rgba(240,180,68,0.16)" stroke="#f0b444" />
          <text x="280" y="193" textAnchor="middle" fill="#f0b444" fontSize="9.5" fontWeight="800">
            MIRROR AXIS
          </text>

          {/* Forward Voice (Achilles →) */}
          <text x="44" y="36" fill="#5c94ff" fontSize="11" fontWeight="700">
            🏃 Achilles plays Left → Right
          </text>
          <text x="516" y="36" textAnchor="end" fill="#ff5c42" fontSize="11" fontWeight="700">
            🦀 Crab plays Right → Left
          </text>

          {/* 8 Notes + Simultaneous Forward/Backward Playheads */}
          {CRAB_NOTES.map((n, i) => {
            const x = 68 + i * 60;
            const fwdHit = beat === i;
            const bwdHit = beat !== null && 7 - beat === i;
            return (
              <g key={i}>
                {/* Connecting line */}
                {i < CRAB_NOTES.length - 1 && (
                  <line
                    x1={x}
                    y1={n.y}
                    x2={x + 60}
                    y2={CRAB_NOTES[i + 1].y}
                    stroke="#5c94ff"
                    strokeOpacity="0.4"
                    strokeWidth="2"
                  />
                )}
                <ellipse
                  cx={x}
                  cy={n.y}
                  rx="9"
                  ry="6.5"
                  fill={fwdHit ? '#5c94ff' : bwdHit ? '#ff5c42' : cardBg}
                  stroke={fwdHit ? '#5c94ff' : bwdHit ? '#ff5c42' : '#f0b444'}
                  strokeWidth="2.2"
                />
                <text x={x} y="122" textAnchor="middle" fill={ink} fontSize="10" fontFamily="monospace" fontWeight="700">
                  {n.name}
                </text>
                {fwdHit && (
                  <text x={x} y="142" textAnchor="middle" fontSize="14">
                    🏃
                  </text>
                )}
                {bwdHit && (
                  <text x={x} y="162" textAnchor="middle" fontSize="14">
                    🦀
                  </text>
                )}
              </g>
            );
          })}
        </svg>
      </div>
    );
  }

  // MODE: ILLUSTRATED SHATTERING GRAMOPHONE
  const vs = state.vinylState;
  const shattered = vs === 'shattered';
  const shaking = vs === 'shaking';
  const playingBach = vs === 'bach';

  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-3 pt-14 sm:p-5 sm:pt-14 select-none">
      <svg viewBox="0 0 500 245" className="w-full max-w-[500px] h-auto">
        {/* Status Pill */}
        <rect
          x="145"
          y="8"
          width="210"
          height="26"
          rx="13"
          fill={
            shattered
              ? 'rgba(255,92,66,0.18)'
              : playingBach
              ? 'rgba(52,211,168,0.16)'
              : 'rgba(240,180,68,0.15)'
          }
          stroke={shattered ? '#ff5c42' : playingBach ? '#34d3a8' : '#f0b444'}
        />
        <text
          x="250"
          y="25"
          textAnchor="middle"
          fill={shattered ? '#ff5c42' : playingBach ? '#34d3a8' : '#f0b444'}
          fontSize="10.5"
          fontFamily="monospace"
          fontWeight="800"
        >
          {shattered
            ? `💥 PLAYER #${state.playerGen} SHATTERED!`
            : shaking
            ? `⚠️ RESONANCE OVERLOAD...`
            : playingBach
            ? `♪ PLAYER #${state.playerGen} PLAYING BACH`
            : `RECORD PLAYER GEN #${state.playerGen} READY`}
        </text>

        {/* Illustrated Walnut Cabinet & Brass Horn */}
        <g transform={shaking ? 'translate(3, -2)' : ''}>
          {/* Cabinet Base */}
          <rect
            x="95"
            y="144"
            width="210"
            height="68"
            rx="12"
            fill={isDark ? '#3a2417' : '#6b4226'}
            stroke="#d99b26"
            strokeWidth="2"
          />
          <text x="200" y="185" textAnchor="middle" fill="#f8d277" fontSize="11.5" fontFamily="monospace" fontWeight="700">
            PHONOGRAPH #{state.playerGen}
          </text>

          {/* Spinning Vinyl Record (or Shattered Pieces!) */}
          {!shattered ? (
            <g>
              <ellipse cx="200" cy="144" rx="76" ry="18" fill="#18181b" stroke="#52525b" strokeWidth="2" />
              <ellipse cx="200" cy="144" rx="48" ry="11" fill="none" stroke="#3f3f46" strokeDasharray="6 4" />
              <ellipse
                cx="200"
                cy="144"
                rx="22"
                ry="6"
                fill={playingBach ? '#34d3a8' : shaking ? '#ff5c42' : '#f0b444'}
              />
            </g>
          ) : (
            <g>
              <polygon points="130,138 175,130 165,152 124,148" fill="#18181b" stroke="#ff5c42" strokeWidth="1.5" />
              <polygon points="195,126 242,135 225,154 188,145" fill="#18181b" stroke="#ff5c42" strokeWidth="1.5" />
              <polygon points="248,136 286,144 268,158 242,148" fill="#ff5c42" opacity="0.85" />
              <text x="200" y="122" textAnchor="middle" fontSize="22">
                💥
              </text>
            </g>
          )}

          {/* Curved Brass Horn */}
          <path
            d="M 278 144 C 296 112, 312 88, 362 66 L 378 130 C 330 124, 305 132, 286 144 Z"
            fill={shattered ? '#7f1d1d' : '#e2a732'}
            stroke="#f8d277"
            strokeWidth="2"
          />
          <ellipse
            cx="370"
            cy="98"
            rx="14"
            ry="33"
            fill={shattered ? '#450a0a' : '#8a5a0d'}
            stroke="#f8d277"
            strokeWidth="2"
          />
        </g>

        {/* Sound Waves or Shatter Lightning */}
        {playingBach && (
          <g fill="none" stroke="#34d3a8" strokeWidth="2.5" strokeLinecap="round">
            <path d="M 398 76 Q 416 98, 398 120" />
            <path d="M 416 64 Q 440 98, 416 132" opacity="0.7" />
            <text x="444" y="88" fill="#34d3a8" fontSize="18">
              ♪
            </text>
            <text x="458" y="114" fill="#f0b444" fontSize="16">
              ♫
            </text>
          </g>
        )}

        {(shaking || shattered) && (
          <g fill="none" stroke="#ff5c42" strokeWidth="2.5" strokeLinecap="round">
            <path d="M 398 74 L 418 88 L 404 102 L 428 118" />
            <text x="440" y="96" fill="#ff5c42" fontSize="12" fontWeight="800" fontFamily="monospace">
              CRACK!
            </text>
          </g>
        )}

        <text x="250" y="232" textAnchor="middle" fill={muted} fontSize="10.5">
          {shattered
            ? `Even Player #${state.playerGen} has a custom “I Cannot Be Played on Player #${state.playerGen}” record!`
            : 'Play Bach safely—or drop Tortoise’s custom Anti-Player record to test its limit!'}
        </text>
      </svg>
    </div>
  );
};
