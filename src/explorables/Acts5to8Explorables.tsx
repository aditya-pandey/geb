import React, { useEffect, useRef } from 'react';
import {
  AlertTriangle,
  Binary,
  Copy,
  Cpu,
  Eye,
  Infinity as InfinityIcon,
  Lock,
  ShieldCheck,
  Timer,
} from 'lucide-react';
import { GEBInteractiveState } from '../types/interactive';
import { StageShell, getDiagramTheme } from './DiagramPrimitives';

interface ActExplorableProps {
  state: GEBInteractiveState;
  isDark: boolean;
}

/* ============================================================================
   ACT V: GÖDEL SPY-NUMBER CIPHER PRESS & TWO-LEVEL DECODER LENS
   ============================================================================ */
const GODEL_CODEBOOK: Record<string, { code: string; meaning: string }> = {
  '0': { code: '666', meaning: 'zero' },
  S: { code: '123', meaning: 'next (+1)' },
  '=': { code: '111', meaning: 'equals' },
  '+': { code: '112', meaning: 'plus' },
  '·': { code: '236', meaning: 'times' },
  '~': { code: '223', meaning: 'NOT' },
  '(': { code: '362', meaning: 'open' },
  ')': { code: '323', meaning: 'close' },
  a: { code: '262', meaning: 'var a' },
  '∀': { code: '626', meaning: 'for all' },
  ':': { code: '636', meaning: 'such that' },
};

export const Act5GodelEncoderExplorable: React.FC<ActExplorableProps> = ({ state }) => {
  const chars = state.tntFormula.replace(/\s+/g, '').split('').slice(0, 9);
  const encoded = chars.map((ch) => ({
    ch,
    ...(GODEL_CODEBOOK[ch] ?? { code: '999', meaning: 'sym' }),
  }));
  const fullNumber = encoded.map((e) => e.code).join('');

  return (
    <StageShell
      eyebrow="Act V · Gödel Numbering Cipher"
      badge={
        <span
          className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10.5px] font-bold ${
            state.twoLevelFlip
              ? 'border-gold bg-gold/15 text-gold'
              : 'border-cobalt/45 bg-cobalt/12 text-cobalt'
          }`}
        >
          {state.twoLevelFlip ? <Eye className="h-3 w-3" /> : <Binary className="h-3 w-3" />}
          <span>{state.twoLevelFlip ? 'Level 2 · Formula Space' : 'Level 1 · Raw Arithmetic'}</span>
        </span>
      }
      footer={
        state.twoLevelFlip ? (
          <span>
            Because every proof is now an ordinary number, arithmetic can inspect its{' '}
            <strong className="text-gold">own proofs</strong>—unlocking mathematical self-reference!
          </span>
        ) : (
          <span>
            To an ordinary calculator this is just one huge integer. Click{' '}
            <strong className="text-ink">Flip Two-Level View</strong> below to reveal its secret meaning.
          </span>
        )
      }
    >
      <div className="flex w-full max-w-[620px] flex-col items-center gap-4">
        {/* Concrete Cipher Columns */}
        <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2">
          {encoded.map((item, idx) => (
            <div
              key={`${idx}-${item.ch}`}
              className="flex flex-col items-center gap-1 rounded-xl border border-rule bg-card/85 p-2 min-w-[54px]"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-cobalt/55 bg-cobalt/12 font-mono text-base font-extrabold text-cobalt">
                {item.ch}
              </div>
              <span className="font-mono text-[10px] text-gold font-bold">↓</span>
              <div className="rounded-md border border-gold/45 bg-gold/12 px-1.5 py-0.5 font-mono text-[11px] font-bold text-gold">
                {item.code}
              </div>
              <span className="font-sans text-[9.5px] text-whisper whitespace-nowrap">
                {item.meaning}
              </span>
            </div>
          ))}
        </div>

        {/* Assembled Gödel Number */}
        <div
          className={`w-full rounded-2xl border p-3.5 text-center space-y-1 transition ${
            state.twoLevelFlip ? 'border-gold bg-gold/10' : 'border-rule bg-card/90'
          }`}
        >
          <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-whisper">
            Assembled Gödel Spy Number
          </div>
          <div className="font-mono text-sm sm:text-base font-extrabold tracking-widest text-ink break-all">
            {fullNumber}
          </div>
        </div>
      </div>
    </StageShell>
  );
};

/* ============================================================================
   ACT VI: DNA RIBOSOME QUINE FACTORY + GÖDEL'S UNPATCHABLE AXIOM FORTRESS
   ============================================================================ */
const DNA_PAIRS = [
  { top: 'A', bot: 'T', c1: '#609aff', c2: '#34d3a8' },
  { top: 'C', bot: 'G', c1: '#f0b444', c2: '#fb6a56' },
  { top: 'G', bot: 'C', c1: '#fb6a56', c2: '#f0b444' },
  { top: 'T', bot: 'A', c1: '#34d3a8', c2: '#609aff' },
  { top: 'A', bot: 'T', c1: '#609aff', c2: '#34d3a8' },
  { top: 'G', bot: 'C', c1: '#fb6a56', c2: '#f0b444' },
];

export const Act6DnaIncompletenessExplorable: React.FC<ActExplorableProps> = ({ state, isDark }) => {
  const t = getDiagramTheme(isDark);

  if (state.act6Mode === 'spheres') {
    const patches = state.patchCount;
    const isContra = state.incompState === 'contradiction';

    return (
      <StageShell
        eyebrow="Act VI · Gödel’s Unpatchable Fortress"
        badge={
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10.5px] font-bold ${
              isContra
                ? 'border-vermilion bg-vermilion/15 text-vermilion'
                : 'border-sage/50 bg-sage/12 text-sage'
            }`}
          >
            {isContra ? <AlertTriangle className="h-3 w-3" /> : <ShieldCheck className="h-3 w-3" />}
            <span>{isContra ? 'Consistency Broken' : `TNT v${patches + 1} · Consistent`}</span>
          </span>
        }
        footer={
          isContra ? (
            <span className="text-vermilion font-medium">
              Forcing G to be provable makes TNT prove a lie (1 = 0) — the entire fortress collapses!
            </span>
          ) : patches > 0 ? (
            <span>
              You added <strong className="text-sage">G{patches}</strong> as a new axiom—and Gödel
              immediately constructs a brand-new unprovable truth{' '}
              <strong className="text-gold">G{patches + 1}</strong> outside the new wall!
            </span>
          ) : (
            <span>
              Try proving G, leaving G outside, or patching TNT with new axioms below.
            </span>
          )
        }
      >
        {/* Clean HTML Containment Universe (Zero wall collision at any patch count!) */}
        <div className="w-full max-w-[600px] rounded-2xl border-2 border-dashed border-gold/50 bg-gold/6 p-3.5 sm:p-4 space-y-3">
          <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-gold">
            All Mathematical Truths (Infinite)
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-12 items-stretch">
            {/* Left: Nested Patched Axiom Walls */}
            <div className="sm:col-span-7 flex flex-col justify-center">
              <div
                className={`rounded-2xl border-2 p-3 transition-all ${
                  patches >= 2 ? 'border-sage/60 bg-sage/6' : 'border-transparent p-0'
                }`}
              >
                <div
                  className={`rounded-xl border-2 p-3 transition-all ${
                    patches >= 1 ? 'border-sage/50 bg-sage/8' : 'border-transparent p-0'
                  }`}
                >
                  <div
                    className={`rounded-xl border-2 p-4 text-center space-y-1.5 ${
                      isContra
                        ? 'border-vermilion bg-vermilion/15'
                        : 'border-cobalt/60 bg-card'
                    }`}
                  >
                    <div
                      className={`font-mono text-xs font-extrabold uppercase ${
                        isContra ? 'text-vermilion' : 'text-cobalt'
                      }`}
                    >
                      {isContra ? 'Contradiction!' : `Axiom Fortress v${patches + 1}`}
                    </div>
                    <div className="text-xs text-ink font-medium">
                      {isContra
                        ? 'System now proves false statements'
                        : patches === 0
                        ? 'Original TNT Axioms'
                        : `Original TNT + ${patches} patched axiom${patches > 1 ? 's' : ''}`}
                    </div>
                    {patches > 0 && !isContra && (
                      <div className="flex flex-wrap justify-center gap-1 pt-1">
                        {Array.from({ length: patches }).map((_, i) => (
                          <span
                            key={i}
                            className="rounded-md bg-sage/18 px-2 py-0.5 font-mono text-[10px] font-bold text-sage"
                          >
                            +G{i + 1}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Always-Escaping New Gödel Truth G_{n+1} */}
            <div className="sm:col-span-5 flex flex-col items-center justify-center rounded-2xl border-2 border-gold bg-card p-4 text-center space-y-2">
              <div className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-gold bg-gold/18 font-mono text-lg font-extrabold text-gold">
                G{patches + 1}
              </div>
              <div className="inline-flex items-center gap-1 rounded-full bg-vermilion/15 px-2.5 py-0.5 font-mono text-[10px] font-bold text-vermilion">
                <Lock className="h-3 w-3" />
                <span>STILL OUTSIDE</span>
              </div>
              <p className="text-[11.5px] leading-snug text-body">
                True statement unreachable inside Fortress v{patches + 1}.
              </p>
            </div>
          </div>
        </div>
      </StageShell>
    );
  }

  // MODE: DNA RIBOSOME QUINE (PURE VECTOR STRAND + CRISP HTML FACTORY CARD)
  const isCode = state.dnaMode === 'code';

  return (
    <StageShell
      eyebrow="Act VI · DNA & Quine Self-Reproduction"
      badge={
        <span
          className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10.5px] font-bold ${
            isCode
              ? 'border-cobalt/50 bg-cobalt/12 text-cobalt'
              : 'border-sage/50 bg-sage/12 text-sage'
          }`}
        >
          {isCode ? <Cpu className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
          <span>{isCode ? 'Active Code Mode' : 'Passive Data Mode'}</span>
        </span>
      }
      footer={
        <span>
          <strong className="text-gold">The Quine Trick:</strong> Use the exact same string twice—once
          executed as <strong className="text-cobalt">active code</strong>, once copied verbatim as{' '}
          <strong className="text-sage">passive data</strong>.
        </span>
      }
    >
      <div className="grid w-full max-w-[620px] grid-cols-1 gap-3 sm:grid-cols-12 items-center">
        {/* Left: Crisp Horizontal DNA Double-Strand Vector */}
        <div className="sm:col-span-7 rounded-2xl border border-rule bg-card p-4">
          <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-whisper mb-2">
            Single DNA Sequence (Unchanged)
          </div>
          <svg viewBox="0 0 320 96" className="w-full h-auto">
            <line x1="14" y1="22" x2="306" y2="22" stroke={t.gold} strokeWidth="3" strokeLinecap="round" />
            <line x1="14" y1="74" x2="306" y2="74" stroke={t.gold} strokeWidth="3" strokeLinecap="round" />
            {DNA_PAIRS.map((p, i) => {
              const x = 35 + i * 50;
              return (
                <g key={i}>
                  <line x1={x} y1="22" x2={x} y2="74" stroke={p.c1} strokeWidth="2.5" />
                  <circle cx={x} cy="22" r="11" fill={t.panel} stroke={p.c1} strokeWidth="2" />
                  <text x={x} y="26" textAnchor="middle" fill={p.c1} fontSize="10.5" fontFamily="monospace" fontWeight="800">
                    {p.top}
                  </text>
                  <circle cx={x} cy="74" r="11" fill={t.panel} stroke={p.c2} strokeWidth="2" />
                  <text x={x} y="78" textAnchor="middle" fill={p.c2} fontSize="10.5" fontFamily="monospace" fontWeight="800">
                    {p.bot}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Right: Crisp HTML Output Card */}
        <div
          className={`sm:col-span-5 rounded-2xl border-2 p-4 space-y-2 text-center transition ${
            isCode
              ? 'border-cobalt/55 bg-cobalt/10'
              : 'border-sage/55 bg-sage/10'
          }`}
        >
          <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-card border border-rule">
            {isCode ? (
              <Cpu className="h-5 w-5 text-cobalt" />
            ) : (
              <Copy className="h-5 w-5 text-sage" />
            )}
          </div>
          <div className="font-display text-base font-semibold text-ink">
            {isCode ? 'Ribosome Builds Enzymes' : 'Polymerase Clones Tape'}
          </div>
          <p className="text-xs leading-relaxed text-body">
            {isCode
              ? 'Reads the strand as live program instructions to assemble working cell machinery.'
              : 'Ignores what the symbols mean and duplicates the exact string verbatim.'}
          </p>
        </div>
      </div>
    </StageShell>
  );
};

/* ============================================================================
   ACT VII: LIVE ANT COLONY ZOOM (CANVAS ANTS + CRISP HTML SPEECH OVERLAY) + MÖBIUS
   ============================================================================ */
const HILLARY_LINES = [
  '“Hello! I’m Aunt Hillary—and I adore Bach’s fugues.”',
  '“Not one of my ants knows English, yet together we chat!”',
  '“Zoom in for mindless ants; zoom out to meet my mind.”',
];

export const Act7AntColonyMobiusExplorable: React.FC<ActExplorableProps> = ({ state, isDark }) => {
  const t = getDiagramTheme(isDark);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const zoomRef = useRef(state.antZoom);

  useEffect(() => {
    zoomRef.current = state.antZoom;
  }, [state.antZoom]);

  useEffect(() => {
    if (state.act7Mode !== 'ants') return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const W = 540;
    const H = 220;
    canvas.width = W;
    canvas.height = H;

    const ants = Array.from({ length: 48 }, (_, i) => ({
      x: (i * 37) % W,
      y: 26 + ((i * 53) % (H - 52)),
      ang: (i * 1.1) % (Math.PI * 2),
      team: i % 4,
    }));

    const teamCenters = [
      { x: 120, y: 110, color: '#609aff' },
      { x: 225, y: 85, color: '#34d3a8' },
      { x: 330, y: 128, color: '#f0b444' },
      { x: 430, y: 95, color: '#fb6a56' },
    ];

    let raf = 0;
    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const time = now * 0.001;
      const z = zoomRef.current;

      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = isDark ? '#111520' : '#faf7f2';
      ctx.fillRect(0, 0, W, H);

      const antScale = Math.max(0.5, 1.32 - z * 0.0085);
      const antAlpha = Math.max(0.28, 1 - z * 0.006);

      ants.forEach((a) => {
        const tc = teamCenters[a.team];
        const pull = z > 30 ? 0.024 : 0.005;
        const desired = Math.atan2(tc.y - a.y, tc.x - a.x);
        a.ang += Math.sin(desired - a.ang) * pull + (Math.random() - 0.5) * 0.16;
        a.x = (a.x + Math.cos(a.ang) * 1.45 + W) % W;
        a.y = Math.max(20, Math.min(H - 20, a.y + Math.sin(a.ang) * 1.45));

        ctx.save();
        ctx.translate(a.x, a.y);
        ctx.rotate(a.ang);
        ctx.globalAlpha = antAlpha;
        ctx.fillStyle = isDark ? '#f0b444' : '#78350f';
        ctx.beginPath();
        ctx.ellipse(-4 * antScale, 0, 2.4 * antScale, 1.7 * antScale, 0, 0, Math.PI * 2);
        ctx.ellipse(0, 0, 1.9 * antScale, 1.4 * antScale, 0, 0, Math.PI * 2);
        ctx.ellipse(3.5 * antScale, 0, 1.7 * antScale, 1.4 * antScale, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      if (z >= 30) {
        const teamAlpha = Math.min(0.85, (z - 30) / 35) * (z > 82 ? 0.45 : 1);
        teamCenters.forEach((tc, idx) => {
          const r = 32 + Math.sin(time * 2 + idx) * 4;
          ctx.save();
          ctx.globalAlpha = teamAlpha;
          ctx.strokeStyle = tc.color;
          ctx.lineWidth = 2;
          ctx.setLineDash([5, 4]);
          ctx.beginPath();
          ctx.arc(tc.x, tc.y, r, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        });
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [state.act7Mode, isDark]);

  if (state.act7Mode === 'mobius') {
    return (
      <StageShell
        eyebrow="Act VII · Möbius Strange Loop"
        badge={
          <span className="rounded-full border border-gold/45 bg-gold/12 px-2.5 py-0.5 font-mono text-[10.5px] font-bold text-gold">
            1 Continuous Surface
          </span>
        }
        footer={
          <span>
            Walk straight ahead without ever crossing an edge—and the{' '}
            <strong className="text-cobalt">bottom level (mindless ants)</strong> smoothly becomes
            the <strong className="text-gold">top level (conscious mind)</strong>.
          </span>
        }
      >
        <div className="w-full max-w-[520px] rounded-2xl border border-rule bg-card/90 p-4 space-y-3">
          <svg viewBox="0 0 460 156" className="w-full h-auto">
            <path
              d="M 86 78 C 86 24, 186 24, 230 78 C 274 132, 374 132, 374 78 C 374 24, 274 24, 230 78 C 186 132, 86 132, 86 78 Z"
              fill="none"
              stroke={t.gold}
              strokeWidth="22"
              strokeOpacity="0.22"
            />
            <path
              d="M 86 78 C 86 24, 186 24, 230 78 C 274 132, 374 132, 374 78 C 374 24, 274 24, 230 78 C 186 132, 86 132, 86 78 Z"
              fill="none"
              stroke={t.gold}
              strokeWidth="3"
              strokeDasharray="7 5"
            />
            {/* Clean glowing geometric explorer beacon (zero cartoon emoji!) */}
            <g>
              <circle r="9" fill={t.sage} opacity="0.28" />
              <circle r="5" fill={t.sage} stroke={t.panel} strokeWidth="1.8" />
              <animateMotion
                dur="6s"
                repeatCount="indefinite"
                path="M 86 78 C 86 24, 186 24, 230 78 C 274 132, 374 132, 374 78 C 374 24, 274 24, 230 78 C 186 132, 86 132, 86 78 Z"
              />
            </g>
          </svg>

          <div className="grid grid-cols-2 gap-2 text-center text-xs">
            <div className="rounded-xl border border-cobalt/35 bg-cobalt/8 px-3 py-1.5 font-semibold text-cobalt">
              Left Loop · Mindless Parts
            </div>
            <div className="rounded-xl border border-gold/45 bg-gold/10 px-3 py-1.5 font-semibold text-gold">
              Right Loop · Conscious Whole
            </div>
          </div>
        </div>
      </StageShell>
    );
  }

  const showCloud = state.antZoom >= 62;
  const lineIdx = state.antZoom < 75 ? 0 : state.antZoom < 90 ? 1 : 2;
  const zoomStage =
    state.antZoom < 35 ? 'Micro · Mindless Ants' : state.antZoom < 62 ? 'Mid · Active Teams' : 'Macro · Aunt Hillary';

  return (
    <StageShell
      eyebrow="Act VII · Aunt Hillary’s Ant Colony"
      badge={
        <span className="rounded-full border border-sage/45 bg-sage/12 px-2.5 py-0.5 font-mono text-[10.5px] font-bold text-sage">
          {zoomStage}
        </span>
      }
      footer={
        <span>
          Drag the <strong className="text-ink">Micro Ants ⇄ Macro Mind</strong> slider below to watch
          mindless local rules coalesce into a thinking personality.
        </span>
      }
    >
      <div className="relative w-full max-w-[560px] overflow-hidden rounded-2xl border border-rule shadow-sm">
        <canvas ref={canvasRef} className="block w-full h-auto" />

        {/* Crisp HTML Speech Card Overlay when Zoomed Out (Wraps cleanly, NEVER overflows!) */}
        {showCloud && (
          <div className="absolute inset-0 flex items-center justify-center p-4 bg-paper/25 backdrop-blur-[2px]">
            <div className="w-full max-w-[360px] rounded-2xl border-2 border-gold bg-card/95 px-4 py-3 text-center shadow-float space-y-1">
              <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-gold">
                Aunt Hillary · Emergent Colony Mind
              </div>
              <div className="font-display text-sm sm:text-base font-semibold leading-snug text-ink">
                {HILLARY_LINES[(lineIdx + state.antPulseCount) % HILLARY_LINES.length]}
              </div>
              <div className="text-[11px] font-medium text-sage">
                Same ants underneath — conscious personality on top.
              </div>
            </div>
          </div>
        )}
      </div>
    </StageShell>
  );
};

/* ============================================================================
   ACT VIII: BLOOP/FLOOP LOOP TRACK + VIDEO CAMERA POINTED AT LIVE TV ("I" LOOP)
   ============================================================================ */
export const Act8BloopMirrorExplorable: React.FC<ActExplorableProps> = ({ state, isDark }) => {
  const t = getDiagramTheme(isDark);

  if (state.act8Mode === 'bloop') {
    const kind = state.loopKind;
    const step = state.loopStep;
    const pct =
      kind === 'bloop'
        ? Math.min(100, (step / 12) * 100)
        : kind === 'floop-good'
        ? Math.min(100, (step / 18) * 100)
        : ((step % 24) / 24) * 100;

    return (
      <StageShell
        eyebrow="Act VIII · BlooP vs. FlooP Computation"
        badge={
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10.5px] font-bold ${
              kind === 'bloop'
                ? 'border-sage/50 bg-sage/12 text-sage'
                : kind === 'floop-good'
                ? 'border-cobalt/50 bg-cobalt/12 text-cobalt'
                : 'border-vermilion/50 bg-vermilion/12 text-vermilion'
            }`}
          >
            {kind === 'floop-inf' ? <InfinityIcon className="h-3.5 w-3.5" /> : <Timer className="h-3 w-3" />}
            <span>
              {kind === 'bloop'
                ? 'Bounded · Max 12'
                : kind === 'floop-good'
                ? 'Free Loop · Halts at 18'
                : 'Free Loop · Never Halts'}
            </span>
          </span>
        }
        footer={
          <span>
            {kind === 'bloop'
              ? 'BlooP loops always halt safely—but cannot compute every possible algorithm.'
              : kind === 'floop-good'
              ? 'FlooP unlocks full Turing power by allowing open-ended search until a target is found.'
              : 'The price of universal computing power (Turing’s Halting Problem): some loops run forever!'}
          </span>
        }
      >
        <div className="w-full max-w-[540px] rounded-2xl border border-rule bg-card p-5 space-y-4">
          <div className="flex items-center justify-between gap-2 font-mono text-xs">
            <span className="font-bold text-ink">Step Counter: {step}</span>
            <span
              className={`rounded-lg px-2.5 py-0.5 font-bold ${
                kind === 'bloop'
                  ? 'bg-sage/15 text-sage'
                  : kind === 'floop-good'
                  ? 'bg-cobalt/15 text-cobalt'
                  : 'bg-vermilion/15 text-vermilion'
              }`}
            >
              {kind === 'bloop'
                ? 'Gate: 12 Steps'
                : kind === 'floop-good'
                ? 'Target Found @ 18'
                : 'No Finish Gate (∞)'}
            </span>
          </div>

          {/* Crisp Progress Track (Pure HTML — 0% text collision on any viewport!) */}
          <div className="relative h-10 w-full overflow-hidden rounded-full border-2 border-rule-strong bg-paper p-1">
            <div
              className={`h-full rounded-full transition-all duration-150 flex items-center justify-end pr-2.5 font-mono text-xs font-extrabold ${
                kind === 'bloop'
                  ? 'bg-sage text-stone-950'
                  : kind === 'floop-good'
                  ? 'bg-cobalt text-white'
                  : 'bg-vermilion text-white'
              }`}
              style={{ width: `${Math.max(12, pct)}%` }}
            >
              {step}
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 text-center font-mono text-[10.5px]">
            <div className="rounded-xl border border-rule bg-paper/70 py-1.5 text-whisper">
              Start (0)
            </div>
            <div className="rounded-xl border border-rule bg-paper/70 py-1.5 text-ink font-semibold">
              {kind === 'floop-inf' ? 'Looping Forever' : `Progress ${Math.round(pct)}%`}
            </div>
            <div className="rounded-xl border border-rule bg-paper/70 py-1.5 text-gold font-bold">
              {kind === 'bloop' ? 'Halt (12)' : kind === 'floop-good' ? 'Halt (18)' : '∞'}
            </div>
          </div>
        </div>
      </StageShell>
    );
  }

  // MODE: VIDEO CAMERA ON TRIPOD POINTED AT LIVE TV SCREEN -> INFINITE SELF "I" LOOP
  const depth = state.mirrorDepth;
  const twist = state.mirrorTwist;

  return (
    <StageShell
      eyebrow="Act VIII · Video-Feedback Strange Loop"
      badge={
        <>
          <span className="rounded-full border border-gold/45 bg-gold/12 px-2.5 py-0.5 font-mono text-[10.5px] font-bold text-gold">
            Depth {depth}
          </span>
          <span className="rounded-full border border-cobalt/45 bg-cobalt/12 px-2.5 py-0.5 font-mono text-[10.5px] font-bold text-cobalt">
            Twist {twist}°
          </span>
        </>
      }
      footer={
        <span>
          Hofstadter’s metaphor for consciousness: when a video camera films its own live monitor,
          an infinite vortex of nested frames births a shimmering <strong className="text-gold">“I”</strong>.
        </span>
      }
    >
      <div className="w-full max-w-[560px] rounded-2xl border border-rule bg-card/90 p-3 sm:p-4">
        <svg viewBox="0 0 540 206" className="w-full h-auto">
          {/* LEFT: Illustrated Video Camera on Tripod */}
          <g>
            <line x1="84" y1="130" x2="52" y2="192" stroke={t.muted} strokeWidth="3.2" strokeLinecap="round" />
            <line x1="84" y1="130" x2="84" y2="196" stroke={t.muted} strokeWidth="3.2" strokeLinecap="round" />
            <line x1="84" y1="130" x2="116" y2="192" stroke={t.muted} strokeWidth="3.2" strokeLinecap="round" />
            <rect
              x="40"
              y="84"
              width="84"
              height="48"
              rx="10"
              fill={isDark ? '#252c40' : '#334155'}
              stroke={t.gold}
              strokeWidth="1.8"
            />
            <polygon points="124,94 150,86 150,130 124,122" fill="#18181b" stroke={t.gold} strokeWidth="1.8" />
            <circle cx="58" cy="100" r="4" fill={t.vermilion}>
              <animate attributeName="opacity" values="1;0.25;1" dur="1.1s" repeatCount="indefinite" />
            </circle>
            <text x="82" y="120" textAnchor="middle" fill="#f5f6fa" fontSize="9" fontFamily="monospace" fontWeight="700">
              CAM REC
            </text>
          </g>

          {/* Glowing Feedback Cone */}
          <polygon
            points="152,90 220,20 220,194 152,126"
            fill="rgba(240,180,68,0.11)"
            stroke={t.gold}
            strokeOpacity="0.4"
            strokeDasharray="5 4"
          />

          {/* RIGHT: Live TV Screen with Recursive Nested Frames */}
          <g>
            <rect
              x="220"
              y="10"
              width="302"
              height="186"
              rx="18"
              fill={isDark ? '#181e2c' : '#27272a'}
              stroke={t.gold}
              strokeWidth="2.2"
            />
            <rect x="234" y="22" width="274" height="162" rx="11" fill="#0b0e16" />

            <g transform="translate(371, 103)">
              {Array.from({ length: depth }).map((_, i) => {
                const scale = Math.pow(0.83, i);
                const rot = (twist * i) / 2.2;
                const stroke = i % 3 === 0 ? t.gold : i % 3 === 1 ? t.cobalt : t.sage;
                return (
                  <rect
                    key={i}
                    x={-120 * scale}
                    y={-70 * scale}
                    width={240 * scale}
                    height={140 * scale}
                    rx={9 * scale}
                    fill="none"
                    stroke={stroke}
                    strokeWidth={Math.max(1.2, 2.4 * scale)}
                    strokeOpacity={Math.max(0.35, 1 - i * 0.05)}
                    transform={`rotate(${rot})`}
                  />
                );
              })}

              <circle r="21" fill="rgba(240,180,68,0.2)" stroke={t.gold} strokeWidth="2" />
              <text y="8" textAnchor="middle" fill="#f8d277" fontSize="22" fontFamily="Georgia, serif" fontWeight="700">
                “I”
              </text>
            </g>
          </g>
        </svg>
      </div>
    </StageShell>
  );
};
