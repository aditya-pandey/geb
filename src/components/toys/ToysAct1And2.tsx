import React, { useEffect, useRef, useState } from 'react';
import { Eye, Music, RotateCcw, Sparkles, Undo2, AlertTriangle, Compass } from 'lucide-react';
import {
  RISING_CANON_KEYS,
  playRisingCanonSequence,
  playSoftClick,
} from '../../utils/bachSynth';

/* ============================================================================
   ACT 1 TOY: THE LIVE MU-PUZZLE WORKSHOP + BACH RISING CANON
   ============================================================================ */
export const MuPuzzleToy: React.FC = () => {
  const [history, setHistory] = useState<string[]>(['MI']);
  const [iModeLens, setIModeLens] = useState(false);
  const [playingCanon, setPlayingCanon] = useState(false);
  const [activeKeyIdx, setActiveKeyIdx] = useState<number | null>(null);
  const stopCanonRef = useRef<(() => void) | null>(null);

  const current = history[history.length - 1];
  const iCount = (current.match(/I/g) || []).length;
  const mod3 = iCount % 3;

  useEffect(() => {
    return () => stopCanonRef.current?.();
  }, []);

  const pushString = (next: string, pitch = 0) => {
    if (next.length > 26) return;
    playSoftClick(pitch);
    setHistory((h) => [...h.slice(-10), next]);
  };

  const canR1 = current.endsWith('I');
  const canR2 = current.startsWith('M') && current.length * 2 - 1 <= 26;
  const idxIII = current.indexOf('III');
  const canR3 = idxIII !== -1;
  const idxUU = current.indexOf('UU');
  const canR4 = idxUU !== -1;

  const handleToggleCanon = () => {
    if (playingCanon) {
      stopCanonRef.current?.();
      setPlayingCanon(false);
      setActiveKeyIdx(null);
      return;
    }
    setPlayingCanon(true);
    stopCanonRef.current = playRisingCanonSequence(
      (kIdx) => setActiveKeyIdx(kIdx),
      () => {
        setPlayingCanon(false);
        setActiveKeyIdx(null);
      }
    );
  };

  return (
    <div className="space-y-5">
      {/* Live String Workbench */}
      <div className="rounded-2xl border border-rule bg-paper/80 p-5 text-center space-y-4">
        <div className="flex items-center justify-between text-xs">
          <span className="font-mono uppercase tracking-wider text-whisper">
            Goal: Turn <strong className="text-ink">MI</strong> into <strong className="text-vermilion">MU</strong>
          </span>
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => history.length > 1 && setHistory((h) => h.slice(0, -1))}
              disabled={history.length <= 1}
              className="inline-flex items-center gap-1 rounded-full border border-rule bg-card px-2.5 py-1 text-[11px] text-body hover:border-rule-strong disabled:opacity-40"
            >
              <Undo2 className="h-3 w-3" /> Undo
            </button>
            <button
              onClick={() => setHistory(['MI'])}
              className="inline-flex items-center gap-1 rounded-full border border-rule bg-card px-2.5 py-1 text-[11px] text-body hover:border-rule-strong"
            >
              <RotateCcw className="h-3 w-3" /> Reset
            </button>
          </div>
        </div>

        {/* Big Tactile Letter Tiles */}
        <div className="flex flex-wrap items-center justify-center gap-1.5 py-3 min-h-[72px]">
          {current.split('').map((ch, idx) => (
            <span
              key={`${idx}-${ch}`}
              className={`inline-flex h-12 w-10 items-center justify-center rounded-xl border-2 font-mono text-xl font-bold shadow-sm transition-all ${
                ch === 'M'
                  ? 'border-gold/60 bg-gold/15 text-gold'
                  : ch === 'I'
                  ? 'border-cobalt/50 bg-cobalt/10 text-cobalt'
                  : 'border-sage/50 bg-sage/12 text-sage'
              }`}
            >
              {ch}
            </span>
          ))}
        </div>

        {/* Trail of derivations */}
        <div className="flex flex-wrap items-center justify-center gap-1.5 text-[11px] font-mono text-whisper">
          {history.map((s, i) => (
            <span key={i} className="inline-flex items-center gap-1">
              <span className={i === history.length - 1 ? 'text-ink font-semibold' : ''}>{s}</span>
              {i < history.length - 1 && <span>→</span>}
            </span>
          ))}
        </div>
      </div>

      {/* 4 Tactile Mechanical Rules (M-Mode) */}
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        <button
          onClick={() => canR1 && pushString(current + 'U', 0)}
          disabled={!canR1}
          className="rounded-xl border border-rule bg-card p-3 text-left transition hover:border-gold hover:shadow-float disabled:opacity-40"
        >
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs font-bold text-gold">Rule I · Add U</span>
            <span className="font-mono text-[11px] text-whisper">xI → xIU</span>
          </div>
          <p className="mt-1 text-xs text-body">Ends in I? Append a U to the end.</p>
        </button>

        <button
          onClick={() => canR2 && pushString('M' + current.slice(1) + current.slice(1), 4)}
          disabled={!canR2}
          className="rounded-xl border border-rule bg-card p-3 text-left transition hover:border-cobalt hover:shadow-float disabled:opacity-40"
        >
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs font-bold text-cobalt">Rule II · Double</span>
            <span className="font-mono text-[11px] text-whisper">Mx → Mxx</span>
          </div>
          <p className="mt-1 text-xs text-body">Double everything after the M.</p>
        </button>

        <button
          onClick={() =>
            canR3 && pushString(current.slice(0, idxIII) + 'U' + current.slice(idxIII + 3), 7)
          }
          disabled={!canR3}
          className="rounded-xl border border-rule bg-card p-3 text-left transition hover:border-sage hover:shadow-float disabled:opacity-40"
        >
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs font-bold text-sage">Rule III · Swap III</span>
            <span className="font-mono text-[11px] text-whisper">III → U</span>
          </div>
          <p className="mt-1 text-xs text-body">Turn any three I’s in a row into one U.</p>
        </button>

        <button
          onClick={() =>
            canR4 && pushString(current.slice(0, idxUU) + current.slice(idxUU + 2), 9)
          }
          disabled={!canR4}
          className="rounded-xl border border-rule bg-card p-3 text-left transition hover:border-vermilion hover:shadow-float disabled:opacity-40"
        >
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs font-bold text-vermilion">Rule IV · Drop UU</span>
            <span className="font-mono text-[11px] text-whisper">UU → (gone)</span>
          </div>
          <p className="mt-1 text-xs text-body">Delete any pair of U’s sitting together.</p>
        </button>
      </div>

      {/* Step Outside the System (I-Mode Invariant Lens) */}
      <div className="rounded-2xl border border-gold/40 bg-gold/8 p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Eye className="h-4 w-4 text-gold" />
            <span className="font-serif text-sm font-bold text-ink">
              Step Outside the Rules (I-Mode Lens)
            </span>
          </div>
          <button
            onClick={() => setIModeLens((v) => !v)}
            className={`rounded-full px-3.5 py-1 text-xs font-semibold transition ${
              iModeLens
                ? 'bg-gold text-white shadow-sm'
                : 'border border-gold/50 bg-card text-gold hover:bg-gold/10'
            }`}
          >
            {iModeLens ? 'I-Mode Active' : 'Activate I-Mode'}
          </button>
        </div>

        {iModeLens ? (
          <div className="space-y-2.5 pt-1">
            <div className="grid grid-cols-3 gap-2 text-center font-mono">
              <div className="rounded-xl border border-rule bg-card p-2">
                <div className="text-[10px] text-whisper">Count of I’s</div>
                <div className="text-lg font-bold text-cobalt">{iCount}</div>
              </div>
              <div className="rounded-xl border border-rule bg-card p-2">
                <div className="text-[10px] text-whisper">Remainder ÷ 3</div>
                <div className="text-lg font-bold text-gold">{mod3}</div>
              </div>
              <div className="rounded-xl border border-vermilion/40 bg-vermilion/10 p-2">
                <div className="text-[10px] text-vermilion">Target MU Needs</div>
                <div className="text-lg font-bold text-vermilion">0 (mod 3)</div>
              </div>
            </div>
            <p className="text-xs leading-relaxed text-body">
              <strong className="text-ink">Look closely!</strong> No matter how many times you double
              (Rule II) or subtract 3 (Rule III), your I-count remainder ÷ 3 bounces forever between{' '}
              <span className="font-mono font-bold text-gold">1</span> and{' '}
              <span className="font-mono font-bold text-gold">2</span> — it can{' '}
              <strong className="text-vermilion">NEVER reach 0</strong>! That proves MU is impossible!
            </p>
          </div>
        ) : (
          <p className="text-xs text-body">
            Stuck inside the rules? Click <strong>Activate I-Mode</strong> to climb onto the balcony
            and reveal the hidden mathematical invariant!
          </p>
        )}
      </div>

      {/* Playable Web Audio Bach Rising Canon */}
      <div className="rounded-2xl border border-cobalt/30 bg-cobalt/5 p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-1">
          <div className="flex items-center gap-2 font-serif text-sm font-bold text-ink">
            <Music className="h-4 w-4 text-cobalt" />
            <span>Bach’s Endlessly Rising Canon (Audio Strange Loop)</span>
          </div>
          <div className="flex flex-wrap gap-1.5 pt-1">
            {RISING_CANON_KEYS.map((k, idx) => (
              <span
                key={k}
                className={`rounded-full px-2 py-0.5 font-mono text-[10px] transition ${
                  activeKeyIdx === idx
                    ? 'bg-cobalt text-white font-bold scale-105'
                    : 'border border-rule bg-card text-whisper'
                }`}
              >
                {k}
              </span>
            ))}
          </div>
        </div>
        <button
          onClick={handleToggleCanon}
          className={`rounded-full px-4 py-2 text-xs font-semibold transition shrink-0 ${
            playingCanon
              ? 'bg-vermilion text-white'
              : 'bg-cobalt text-white hover:brightness-110 shadow-sm'
          }`}
        >
          {playingCanon ? 'Stop Canon' : 'Play Rising Canon ♪'}
        </button>
      </div>
    </div>
  );
};

/* ============================================================================
   ACT 2 TOY: THE PQ-SYSTEM ISOMORPHISM DECODER & CURVED GEOMETRY
   ============================================================================ */
export const PqIsomorphismToy: React.FC = () => {
  const [tab, setTab] = useState<'pq' | 'geometry'>('pq');
  const [leftDashes, setLeftDashes] = useState(2);
  const [midDashes, setMidDashes] = useState(3);
  const [corrupted, setCorrupted] = useState(false);
  const [lensOn, setLensOn] = useState(false);
  const [curvature, setCurvature] = useState<'flat' | 'sphere' | 'hyperbolic'>('flat');

  const rightDashes = corrupted ? leftDashes + midDashes - 1 : leftDashes + midDashes;
  const dash = (n: number) => '−'.repeat(Math.max(1, n));

  return (
    <div className="space-y-4">
      <div className="flex gap-1.5 rounded-full border border-rule bg-paper p-1">
        <button
          onClick={() => setTab('pq')}
          className={`flex-1 rounded-full py-1.5 text-xs font-semibold transition ${
            tab === 'pq' ? 'bg-card text-ink shadow-sm' : 'text-whisper hover:text-ink'
          }`}
        >
          1. Alien Tablet (pq-Isomorphism)
        </button>
        <button
          onClick={() => setTab('geometry')}
          className={`flex-1 rounded-full py-1.5 text-xs font-semibold transition ${
            tab === 'geometry' ? 'bg-card text-ink shadow-sm' : 'text-whisper hover:text-ink'
          }`}
        >
          2. Curved Universes (Axioms)
        </button>
      </div>

      {tab === 'pq' ? (
        <div className="space-y-4">
          {/* Interactive Tablet Display */}
          <div className="rounded-2xl border border-rule bg-paper/90 p-5 text-center space-y-4">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] uppercase tracking-wider text-whisper">
                {lensOn ? 'Isomorphism Lens: ON (Meaning Unlocked!)' : 'Pure Meaningless Symbols'}
              </span>
              <button
                onClick={() => {
                  playSoftClick(lensOn ? 0 : 7);
                  setLensOn((v) => !v);
                }}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                  lensOn
                    ? 'bg-cobalt text-white shadow-sm'
                    : 'border border-cobalt/50 bg-card text-cobalt hover:bg-cobalt/10'
                }`}
              >
                <Sparkles className="h-3.5 w-3.5" />
                {lensOn ? 'Hide Meaning' : 'Flip Isomorphism Lens'}
              </button>
            </div>

            {/* Alien String */}
            <div className="flex flex-wrap items-center justify-center gap-2 py-3 font-mono text-2xl sm:text-3xl font-bold">
              <span className="rounded-xl border border-cobalt/30 bg-cobalt/10 px-3 py-1.5 text-cobalt">
                {dash(leftDashes)}
              </span>
              <span className="rounded-xl border border-gold/40 bg-gold/15 px-3 py-1.5 text-gold">
                p
              </span>
              <span className="rounded-xl border border-cobalt/30 bg-cobalt/10 px-3 py-1.5 text-cobalt">
                {dash(midDashes)}
              </span>
              <span className="rounded-xl border border-sage/40 bg-sage/15 px-3 py-1.5 text-sage">
                q
              </span>
              <span
                className={`rounded-xl border px-3 py-1.5 ${
                  corrupted
                    ? 'border-vermilion/50 bg-vermilion/15 text-vermilion'
                    : 'border-cobalt/30 bg-cobalt/10 text-cobalt'
                }`}
              >
                {dash(rightDashes)}
              </span>
            </div>

            {/* Isomorphic Mirror Translation */}
            <div
              className={`rounded-xl border p-4 transition-all duration-300 ${
                lensOn
                  ? corrupted
                    ? 'border-vermilion/40 bg-vermilion/10 opacity-100'
                    : 'border-sage/40 bg-sage/10 opacity-100'
                  : 'border-dashed border-rule bg-cream/50 opacity-60'
              }`}
            >
              {lensOn ? (
                <div className="space-y-1.5">
                  <div className="font-serif text-3xl font-bold text-ink">
                    {leftDashes} <span className="text-gold">+</span> {midDashes}{' '}
                    <span className="text-sage">=</span>{' '}
                    <span className={corrupted ? 'text-vermilion' : 'text-sage'}>{rightDashes}</span>
                  </div>
                  <div className="text-xs font-medium text-body">
                    {corrupted ? (
                      <span className="text-vermilion font-semibold">
                        INCONSISTENT! That sneaky bad axiom breaks the truth bridge!
                      </span>
                    ) : (
                      <span>
                        Exact Isomorphism! Dictionary: <code className="font-mono">−</code> = 1,{' '}
                        <code className="font-mono">p</code> = +,{' '}
                        <code className="font-mono">q</code> = =
                      </span>
                    )}
                  </div>
                </div>
              ) : (
                <div className="text-xs text-whisper">
                  Without a dictionary, these are just carved dashes, p’s, and q’s. Flip the
                  Isomorphism Lens above to reveal the hidden world they mirror!
                </div>
              )}
            </div>
          </div>

          {/* Controls to grow or corrupt the system */}
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
            <button
              onClick={() => {
                playSoftClick(3);
                setCorrupted(false);
                setMidDashes((m) => (m >= 6 ? 1 : m + 1));
              }}
              className="rounded-xl border border-rule bg-card p-3 text-left hover:border-cobalt transition"
            >
              <div className="font-mono text-xs font-bold text-cobalt">+ Growth Rule</div>
              <div className="text-[11px] text-body mt-0.5">Add 1 dash after p & 1 at end</div>
            </button>

            <button
              onClick={() => {
                playSoftClick(5);
                setCorrupted(false);
                setLeftDashes((l) => (l >= 5 ? 1 : l + 1));
              }}
              className="rounded-xl border border-rule bg-card p-3 text-left hover:border-gold transition"
            >
              <div className="font-mono text-xs font-bold text-gold">Pick New Axiom</div>
              <div className="text-[11px] text-body mt-0.5">Change starting left dashes</div>
            </button>

            <button
              onClick={() => {
                playSoftClick(-5);
                setCorrupted((c) => !c);
                setLensOn(true);
              }}
              className={`rounded-xl border p-3 text-left transition ${
                corrupted
                  ? 'border-vermilion bg-vermilion/10'
                  : 'border-rule bg-card hover:border-vermilion'
              }`}
            >
              <div className="flex items-center gap-1 font-mono text-xs font-bold text-vermilion">
                <AlertTriangle className="h-3.5 w-3.5" />
                {corrupted ? 'Remove Bad Axiom' : 'Sneak Bad Axiom'}
              </div>
              <div className="text-[11px] text-body mt-0.5">See what breaks Consistency</div>
            </button>
          </div>
        </div>
      ) : (
        /* Curved Geometry Universe Explorer */
        <div className="rounded-2xl border border-rule bg-paper/90 p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 font-serif text-sm font-bold text-ink">
              <Compass className="h-4 w-4 text-cobalt" />
              <span>Flip Euclid’s Parallel Axiom → Invent a Universe!</span>
            </div>
            <div className="flex gap-1.5">
              {(
                [
                  ['flat', 'Flat (180°)'],
                  ['sphere', 'Sphere (>180°)'],
                  ['hyperbolic', 'Saddle (<180°)'],
                ] as const
              ).map(([id, label]) => (
                <button
                  key={id}
                  onClick={() => {
                    playSoftClick(id === 'flat' ? 0 : id === 'sphere' ? 4 : -3);
                    setCurvature(id);
                  }}
                  className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                    curvature === id
                      ? 'bg-cobalt text-white'
                      : 'border border-rule bg-card text-body hover:border-rule-strong'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col items-center justify-center rounded-xl border border-rule bg-card p-4">
            <svg viewBox="0 0 320 200" className="w-full max-w-[320px] h-[190px]">
              {/* Surface silhouette */}
              {curvature === 'sphere' && (
                <circle
                  cx="160"
                  cy="105"
                  r="82"
                  fill="none"
                  stroke="currentColor"
                  className="text-cobalt/25"
                  strokeWidth="2"
                  strokeDasharray="5 4"
                />
              )}
              {curvature === 'hyperbolic' && (
                <path
                  d="M 40 50 Q 160 120 280 50 M 40 160 Q 160 90 280 160"
                  fill="none"
                  stroke="currentColor"
                  className="text-sage/30"
                  strokeWidth="2"
                  strokeDasharray="5 4"
                />
              )}
              {curvature === 'flat' && (
                <rect
                  x="48"
                  y="24"
                  width="224"
                  height="156"
                  rx="10"
                  fill="none"
                  stroke="currentColor"
                  className="text-gold/30"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                />
              )}

              {/* Bending Geodesic Triangle */}
              <path
                d={
                  curvature === 'flat'
                    ? 'M 160 36 L 78 164 L 242 164 Z'
                    : curvature === 'sphere'
                    ? 'M 160 30 Q 82 80 76 160 Q 160 192 244 160 Q 238 80 160 30 Z'
                    : 'M 160 40 Q 145 115 74 166 Q 160 132 246 166 Q 175 115 160 40 Z'
                }
                fill={
                  curvature === 'flat'
                    ? 'rgba(194,120,3,0.16)'
                    : curvature === 'sphere'
                    ? 'rgba(29,78,216,0.16)'
                    : 'rgba(15,118,110,0.18)'
                }
                stroke={
                  curvature === 'flat'
                    ? '#c27803'
                    : curvature === 'sphere'
                    ? '#2563eb'
                    : '#0f766e'
                }
                strokeWidth="3"
                strokeLinejoin="round"
              />
              <text
                x="160"
                y="124"
                textAnchor="middle"
                className="fill-ink font-mono text-sm font-bold"
              >
                {curvature === 'flat'
                  ? 'Sum = 180°'
                  : curvature === 'sphere'
                  ? 'Sum = 230°!'
                  : 'Sum = 135°!'}
              </text>
            </svg>
            <p className="mt-2 text-center text-xs text-body max-w-md">
              {curvature === 'flat' &&
                'Euclidean Flat Paper: Parallel lines stay forever equal distance apart. Every triangle sums to exactly 180°.'}
              {curvature === 'sphere' &&
                'Elliptic / Spherical Universe (like Earth’s surface!): "Straight" lines are great circles—ALL parallel lines meet at the poles, and triangles bulge past 180°!'}
              {curvature === 'hyperbolic' &&
                'Hyperbolic Saddle Universe (used in Escher’s Circle Limit art!): Infinitely many parallel lines pass through a point, and triangles pinch below 180°!'}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
