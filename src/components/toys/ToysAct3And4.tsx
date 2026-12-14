import React, { useEffect, useRef, useState } from 'react';
import { Disc3, Layers, Music, RotateCcw, Sparkles, TreePine, ArrowDown, ArrowUp } from 'lucide-react';
import {
  CRAB_MELODY,
  playCrabCanonSequence,
  playShatterEffect,
  playSoftClick,
} from '../../utils/bachSynth';

/* ============================================================================
   ACT 3 TOY: LITTLE HARMONIC LABYRINTH (PUSH/POP, ESCHER FIGURE-GROUND, FRACTAL)
   ============================================================================ */
const WORLDS = [
  {
    level: 0,
    name: 'Real World · Cozy Tea Room',
    color: '#c27803',
    bg: 'rgba(194,120,3,0.12)',
    note: 'Home base! Achilles and Tortoise sip tea beside Escher’s print.',
  },
  {
    level: 1,
    name: 'Inside Escher’s Convex & Concave',
    color: '#1d4ed8',
    bg: 'rgba(29,78,216,0.12)',
    note: 'PUSH #1! Gravity flips upside-down; you discover a glowing brass lamp.',
  },
  {
    level: 2,
    name: 'Inside the Genie’s Golden Lamp',
    color: '#0f766e',
    bg: 'rgba(15,118,110,0.14)',
    note: 'PUSH #2! The Genie can’t grant meta-wishes—he rubs HIS lamp!',
  },
  {
    level: 3,
    name: 'The Meta-Genie’s Tiny Labyrinth (Base Case!)',
    color: '#d93829',
    bg: 'rgba(217,56,41,0.14)',
    note: 'PUSH #3! Deepest floor reached! Now POP back up cleanly so you don’t get trapped!',
  },
];

export const RecursionLabyrinthToy: React.FC = () => {
  const [tab, setTab] = useState<'stack' | 'escher' | 'tree'>('stack');
  const [depth, setDepth] = useState(0);
  const [morph, setMorph] = useState(50);
  const [treeDepth, setTreeDepth] = useState(6);
  const [branchAngle, setBranchAngle] = useState(26);

  // Recursive SVG fractal tree generator
  const renderBranch = (
    x: number,
    y: number,
    len: number,
    angleDeg: number,
    d: number,
    key: string
  ): React.ReactNode => {
    if (d === 0) return null;
    const rad = (angleDeg * Math.PI) / 180;
    const x2 = x + Math.sin(rad) * len;
    const y2 = y - Math.cos(rad) * len;
    const stroke = d <= 2 ? '#0f766e' : d <= 4 ? '#c27803' : '#78350f';
    return (
      <g key={key}>
        <line
          x1={x}
          y1={y}
          x2={x2}
          y2={y2}
          stroke={stroke}
          strokeWidth={Math.max(1.2, d * 1.15)}
          strokeLinecap="round"
        />
        {renderBranch(x2, y2, len * 0.72, angleDeg - branchAngle, d - 1, `${key}L`)}
        {renderBranch(x2, y2, len * 0.72, angleDeg + branchAngle, d - 1, `${key}R`)}
      </g>
    );
  };

  return (
    <div className="space-y-4">
      <div className="flex gap-1.5 rounded-full border border-rule bg-paper p-1">
        {(
          [
            ['stack', '1. PUSH / POP Stack'],
            ['escher', '2. Figure & Ground'],
            ['tree', '3. Fractal Tree'],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            onClick={() => setTab(id)}
            className={`flex-1 rounded-full py-1.5 text-xs font-semibold transition ${
              tab === id ? 'bg-card text-ink shadow-sm' : 'text-whisper hover:text-ink'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {tab === 'stack' && (
        <div className="space-y-4">
          {/* Nested Picture-Inside-Picture Visual */}
          <div className="rounded-2xl border border-rule bg-paper/90 p-5 space-y-4">
            <div className="relative mx-auto flex h-[230px] w-full items-center justify-center overflow-hidden rounded-xl border border-rule bg-card">
              {WORLDS.map((w) => {
                const isActive = w.level <= depth;
                const scale = Math.max(0.24, 1 - w.level * 0.21);
                return (
                  <div
                    key={w.level}
                    className="absolute flex flex-col items-center justify-start rounded-2xl border-2 p-2.5 transition-all duration-500"
                    style={{
                      width: `${scale * 92}%`,
                      height: `${scale * 90}%`,
                      borderColor: w.color,
                      backgroundColor: isActive ? w.bg : 'transparent',
                      opacity: isActive ? 1 : 0.14,
                      transform: `scale(${w.level === depth ? 1.02 : 1})`,
                    }}
                  >
                    <span
                      className="rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold"
                      style={{ color: w.color }}
                    >
                      Level {w.level}: {w.name}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="rounded-xl border border-rule bg-card p-3.5 text-xs text-body">
              <strong className="text-ink">Currently at Level {depth}:</strong> {WORLDS[depth].note}
            </div>

            {/* Stack Controls */}
            <div className="flex items-center justify-between gap-3">
              <button
                onClick={() => {
                  if (depth < 3) {
                    playSoftClick(depth * 3 + 2);
                    setDepth((d) => d + 1);
                  }
                }}
                disabled={depth >= 3}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-sage px-4 py-2.5 text-xs font-bold text-white shadow-sm hover:brightness-110 disabled:opacity-40 transition"
              >
                <ArrowDown className="h-4 w-4" />
                PUSH Deeper (Enter Story)
              </button>
              <button
                onClick={() => {
                  if (depth > 0) {
                    playSoftClick((depth - 1) * 3);
                    setDepth((d) => d - 1);
                  }
                }}
                disabled={depth <= 0}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl border border-rule-strong bg-card px-4 py-2.5 text-xs font-bold text-ink hover:bg-wash disabled:opacity-40 transition"
              >
                <ArrowUp className="h-4 w-4" />
                POP Back Out (Return!)
              </button>
            </div>
          </div>

          {/* Visual Stack Breadcrumbs */}
          <div className="rounded-xl border border-rule bg-card p-3.5">
            <div className="flex items-center gap-1.5 text-[11px] font-mono uppercase text-whisper mb-2">
              <Layers className="h-3.5 w-3.5 text-sage" />
              <span>Active Memory Stack ({depth + 1} frames saved)</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {WORLDS.slice(0, depth + 1).map((w) => (
                <span
                  key={w.level}
                  className="rounded-lg border px-2.5 py-1 font-mono text-[11px] font-semibold"
                  style={{ borderColor: w.color, color: w.color, backgroundColor: w.bg }}
                >
                  [{w.level}] {w.name.split('·')[0]}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}

      {tab === 'escher' && (
        <div className="rounded-2xl border border-rule bg-paper/90 p-5 space-y-4">
          <div className="flex items-center justify-between text-xs font-semibold">
            <span className="text-cobalt">Focus: Theorems (Sky Birds)</span>
            <span className="text-gold">Focus: Non-Theorems (Night Fish)</span>
          </div>
          <input
            type="range"
            min={0}
            max={100}
            value={morph}
            onChange={(e) => setMorph(Number(e.target.value))}
            className="w-full accent-amber-600"
          />

          {/* Interlocking Escher-Inspired Tessellation SVG */}
          <div className="overflow-hidden rounded-xl border border-rule">
            <svg viewBox="0 0 360 220" className="w-full h-[215px]">
              <rect
                width="360"
                height="220"
                fill={`rgb(${Math.round(245 - morph * 2.0)}, ${Math.round(240 - morph * 1.9)}, ${Math.round(228 - morph * 1.6)})`}
              />
              {[0, 1, 2, 3].map((row) =>
                [0, 1, 2, 3, 4].map((col) => {
                  const x = col * 80 - 20 + (row % 2 === 1 ? 40 : 0);
                  const y = row * 56 - 6;
                  const birdOpacity = 1 - morph / 130;
                  const fishOpacity = 0.25 + morph / 130;
                  return (
                    <g key={`${row}-${col}`} transform={`translate(${x}, ${y})`}>
                      {/* Interlocking positive tile (Bird silhouette) */}
                      <path
                        d="M 0 28 C 16 4, 34 4, 48 22 C 62 34, 72 20, 80 28 C 66 52, 48 52, 34 36 C 20 22, 10 38, 0 28 Z"
                        fill="#1d4ed8"
                        fillOpacity={birdOpacity}
                        stroke="#c27803"
                        strokeWidth="1"
                        strokeOpacity="0.4"
                      />
                      {/* Complementary negative-space tile (Fish silhouette) */}
                      <path
                        d="M 40 0 C 56 14, 70 16, 80 0 C 70 22, 56 26, 40 28 C 24 26, 10 22, 0 0 C 12 16, 26 14, 40 0 Z"
                        fill="#d97706"
                        fillOpacity={fishOpacity}
                      />
                    </g>
                  );
                })
              )}
            </svg>
          </div>
          <p className="text-xs leading-relaxed text-body">
            Notice that NOTHING in the geometry changed — only which half your eyes treat as{' '}
            <strong className="text-ink">Figure</strong> vs. <strong className="text-ink">Ground</strong>!
            In math, Gödel showed the "Ground" (non-theorems) can be infinitely more wild than the Figure!
          </p>
        </div>
      )}

      {tab === 'tree' && (
        <div className="rounded-2xl border border-rule bg-paper/90 p-5 space-y-4">
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div>
              <div className="flex justify-between font-mono mb-1">
                <span className="text-whisper">Recursion Depth</span>
                <span className="font-bold text-sage">{treeDepth} levels</span>
              </div>
              <input
                type="range"
                min={1}
                max={8}
                value={treeDepth}
                onChange={(e) => setTreeDepth(Number(e.target.value))}
                className="w-full accent-teal-700"
              />
            </div>
            <div>
              <div className="flex justify-between font-mono mb-1">
                <span className="text-whisper">Branch Angle</span>
                <span className="font-bold text-gold">{branchAngle}°</span>
              </div>
              <input
                type="range"
                min={12}
                max={48}
                value={branchAngle}
                onChange={(e) => setBranchAngle(Number(e.target.value))}
                className="w-full accent-amber-600"
              />
            </div>
          </div>

          <div className="rounded-xl border border-rule bg-card flex items-center justify-center p-2">
            <svg viewBox="0 0 340 220" className="w-full h-[215px]">
              {renderBranch(170, 208, 56, 0, treeDepth, 'root')}
            </svg>
          </div>
          <div className="flex items-center gap-2 text-xs text-body">
            <TreePine className="h-4 w-4 text-sage shrink-0" />
            <span>
              One 3-line recursive rule creates{' '}
              <strong className="font-mono text-ink">{Math.pow(2, treeDepth) - 1}</strong> organic
              branches automatically!
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

/* ============================================================================
   ACT 4 TOY: MR. CRAB'S SHATTERING PHONOGRAPH + PLAYABLE CRAB CANON MIRROR
   ============================================================================ */
export const PhonographCrabToy: React.FC = () => {
  const [tab, setTab] = useState<'phonograph' | 'crab'>('phonograph');
  const [playerGen, setPlayerGen] = useState(1);
  const [activeRecord, setActiveRecord] = useState<'none' | 'bach' | 'godel'>('none');
  const [shattered, setShattered] = useState(false);

  // Crab Canon audio player
  const [crabPlaying, setCrabPlaying] = useState(false);
  const [crabMode, setCrabMode] = useState<'forward' | 'backward' | 'both'>('both');
  const [activeBeat, setActiveBeat] = useState<number | null>(null);
  const stopCrabRef = useRef<(() => void) | null>(null);

  useEffect(() => () => stopCrabRef.current?.(), []);

  const playVinyl = (rec: 'bach' | 'godel') => {
    setActiveRecord(rec);
    if (rec === 'bach') {
      setShattered(false);
      playSoftClick(4);
      setTimeout(() => playSoftClick(7), 160);
      setTimeout(() => playSoftClick(11), 320);
    } else {
      playShatterEffect();
      setTimeout(() => setShattered(true), 320);
    }
  };

  const upgradePlayer = () => {
    playSoftClick(2);
    setPlayerGen((g) => g + 1);
    setActiveRecord('none');
    setShattered(false);
  };

  const triggerCrab = (mode: 'forward' | 'backward' | 'both') => {
    stopCrabRef.current?.();
    setCrabMode(mode);
    setCrabPlaying(true);
    stopCrabRef.current = playCrabCanonSequence(
      mode,
      (b) => setActiveBeat(b),
      () => {
        setCrabPlaying(false);
        setActiveBeat(null);
      }
    );
  };

  return (
    <div className="space-y-4">
      <div className="flex gap-1.5 rounded-full border border-rule bg-paper p-1">
        <button
          onClick={() => setTab('phonograph')}
          className={`flex-1 rounded-full py-1.5 text-xs font-semibold transition ${
            tab === 'phonograph' ? 'bg-card text-ink shadow-sm' : 'text-whisper hover:text-ink'
          }`}
        >
          1. Mr. Crab’s Phonograph Trap
        </button>
        <button
          onClick={() => setTab('crab')}
          className={`flex-1 rounded-full py-1.5 text-xs font-semibold transition ${
            tab === 'crab' ? 'bg-card text-ink shadow-sm' : 'text-whisper hover:text-ink'
          }`}
        >
          2. Playable Bach Crab Canon ♪
        </button>
      </div>

      {tab === 'phonograph' ? (
        <div className="rounded-2xl border border-rule bg-paper/90 p-5 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-wider text-whisper">
                Active Machine
              </span>
              <div className="font-serif text-base font-bold text-ink">
                Record Player X{playerGen > 1 ? ` (v${playerGen}.0 Titanium!)` : ''}
              </div>
            </div>
            <button
              onClick={upgradePlayer}
              className="inline-flex items-center gap-1 rounded-full border border-rule-strong bg-card px-3 py-1 text-xs font-semibold text-ink hover:bg-wash transition"
            >
              <RotateCcw className="h-3 w-3" /> Buy Stronger Player
            </button>
          </div>

          {/* Animated Spinning Turntable SVG */}
          <div
            className={`relative flex flex-col items-center justify-center rounded-2xl border p-5 transition-all ${
              shattered
                ? 'border-vermilion bg-vermilion/10'
                : 'border-rule bg-card'
            }`}
          >
            <div className="relative h-36 w-36 flex items-center justify-center">
              <div
                className={`h-32 w-32 rounded-full border-4 border-stone-800 bg-stone-900 shadow-lg flex items-center justify-center ${
                  activeRecord !== 'none' && !shattered ? 'animate-vinyl' : ''
                }`}
              >
                {/* Grooves */}
                <div className="h-24 w-24 rounded-full border border-stone-700/70 flex items-center justify-center">
                  <div
                    className={`h-11 w-11 rounded-full flex items-center justify-center font-mono text-[10px] font-bold text-white ${
                      activeRecord === 'godel'
                        ? 'bg-vermilion'
                        : activeRecord === 'bach'
                        ? 'bg-gold'
                        : 'bg-cobalt'
                    }`}
                  >
                    {activeRecord === 'godel' ? `G-v${playerGen}` : activeRecord === 'bach' ? 'BACH' : 'READY'}
                  </div>
                </div>
              </div>

              {/* Crack overlay when shattered! */}
              {shattered && (
                <svg viewBox="0 0 140 140" className="pointer-events-none absolute inset-0 h-full w-full">
                  <path
                    d="M 20 20 L 55 58 L 42 75 L 76 72 L 118 116 M 115 24 L 74 68 L 95 95 M 18 92 L 62 74"
                    fill="none"
                    stroke="#ef4444"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />
                </svg>
              )}
            </div>

            <div className="mt-3 text-center text-xs font-medium text-body max-w-md">
              {shattered ? (
                <span className="text-vermilion font-bold">
                  CRACK!! Resonant frequency hit! Record Player v{playerGen}.0 shattered! Try buying
                  an even stronger player—and watch the Tortoise immediately engineer Record G-v
                  {playerGen + 1}!
                </span>
              ) : activeRecord === 'godel' ? (
                <span className="text-vermilion font-semibold">
                  Spinning up Record G-v{playerGen}… resonant frequency climbing!!
                </span>
              ) : activeRecord === 'bach' ? (
                <span className="text-sage font-semibold">
                  Playing Bach smoothly! Safe acoustic frequencies — zero resonance hazard.
                </span>
              ) : (
                'Pick a vinyl record below to drop onto the turntable needle!'
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            <button
              onClick={() => playVinyl('bach')}
              className="rounded-xl border border-rule bg-card p-3.5 text-left hover:border-gold transition"
            >
              <div className="flex items-center gap-2 font-mono text-xs font-bold text-gold">
                <Disc3 className="h-4 w-4" /> Record A: "Bach Goldberg Aria"
              </div>
              <p className="mt-1 text-xs text-body">Beautiful harmless music. Plays cleanly!</p>
            </button>

            <button
              onClick={() => playVinyl('godel')}
              className="rounded-xl border border-vermilion/40 bg-vermilion/8 p-3.5 text-left hover:border-vermilion transition"
            >
              <div className="flex items-center gap-2 font-mono text-xs font-bold text-vermilion">
                <Sparkles className="h-4 w-4" /> Tortoise’s Record: "Unplayable on v{playerGen}"
              </div>
              <p className="mt-1 text-xs text-body">
                Tuned to Player v{playerGen}.0’s EXACT resonant frequency!
              </p>
            </button>
          </div>
        </div>
      ) : (
        /* Playable Bach Crab Canon Piano Roll */
        <div className="rounded-2xl border border-rule bg-paper/90 p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 font-serif text-sm font-bold text-ink">
              <Music className="h-4 w-4 text-cobalt" />
              <span>Bach’s Crab Canon (Forward ↔ Backward Mirror)</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  ['forward', 'Forward Only'],
                  ['backward', 'Backward Only'],
                  ['both', 'Play Both Together ♪'],
                ] as const
              ).map(([m, label]) => (
                <button
                  key={m}
                  onClick={() => triggerCrab(m)}
                  className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                    crabPlaying && crabMode === m
                      ? 'bg-vermilion text-white'
                      : m === 'both'
                      ? 'bg-cobalt text-white hover:brightness-110'
                      : 'border border-rule bg-card text-body hover:text-ink'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* 12-beat mirror piano-roll visualization */}
          <div className="rounded-xl border border-rule bg-card p-4 space-y-3">
            <div className="grid grid-cols-12 gap-1.5 h-32 items-end relative">
              {/* Center symmetry mirror line */}
              <div className="pointer-events-none absolute inset-y-0 left-1/2 w-0.5 -translate-x-1/2 bg-vermilion/40" />

              {CRAB_MELODY.map((note, idx) => {
                const fwdH = ((note - 57) / 17) * 100;
                const bwdNote = CRAB_MELODY[CRAB_MELODY.length - 1 - idx];
                const bwdH = ((bwdNote - 57) / 17) * 100;
                const isNow = activeBeat === idx;
                return (
                  <div key={idx} className="relative h-full flex flex-col justify-end items-center gap-1">
                    {/* Voice 1 (Forward - Cobalt) */}
                    <div
                      className={`w-full rounded-t-md transition-all ${
                        isNow ? 'bg-cobalt scale-y-105' : 'bg-cobalt/35'
                      }`}
                      style={{ height: `${Math.max(18, fwdH * 0.55)}%` }}
                      title={`Forward Beat ${idx + 1}`}
                    />
                    {/* Voice 2 (Backward Mirror - Gold) */}
                    <div
                      className={`w-full rounded-b-md transition-all ${
                        isNow ? 'bg-gold scale-y-105' : 'bg-gold/40'
                      }`}
                      style={{ height: `${Math.max(18, bwdH * 0.45)}%` }}
                      title={`Backward Mirror Beat ${idx + 1}`}
                    />
                  </div>
                );
              })}
            </div>
            <div className="flex items-center justify-between font-mono text-[10px] text-whisper">
              <span className="text-cobalt font-semibold">→ Voice 1 (Left to Right)</span>
              <span className="text-vermilion font-semibold">| Mirror Axis |</span>
              <span className="text-gold font-semibold">← Voice 2 (Right to Left)</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
