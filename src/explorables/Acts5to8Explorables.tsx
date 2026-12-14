import React, { useEffect, useRef } from 'react';
import { GEBInteractiveState } from '../types/interactive';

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
    <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-3 pt-14 sm:p-5 sm:pt-14 select-none">
      {/* Level Banner */}
      <div
        className={`rounded-full border px-3.5 py-1 font-mono text-[10.5px] font-bold uppercase tracking-wider transition ${
          state.twoLevelFlip
            ? 'border-gold bg-gold/18 text-gold'
            : 'border-cobalt/45 bg-cobalt/12 text-cobalt'
        }`}
      >
        {state.twoLevelFlip
          ? '👁️ LEVEL 2 VIEW: Secret Formula Talking About Proofs!'
          : '🔢 LEVEL 1 VIEW: Just Ordinary Arithmetic Symbols → Giant Number'}
      </div>

      {/* Concrete Cipher Columns: Symbol -> Codebook -> Spy Digits */}
      <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 max-w-[620px]">
        {encoded.map((item, idx) => (
          <div key={`${idx}-${item.ch}`} className="flex flex-col items-center gap-1">
            {/* Top Symbol Tile */}
            <div className="flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-xl border-2 border-cobalt/60 bg-cobalt/15 font-mono text-base sm:text-lg font-extrabold text-cobalt">
              {item.ch}
            </div>
            <span className="font-mono text-[10px] text-gold font-bold">↓</span>
            {/* Spy Code Block */}
            <div className="rounded-lg border border-gold/55 bg-gold/14 px-2 py-1 font-mono text-xs font-extrabold text-gold">
              {item.code}
            </div>
            <span className="font-sans text-[9.5px] text-whisper">{item.meaning}</span>
          </div>
        ))}
      </div>

      {/* Assembled Giant Gödel Spy Number Readout */}
      <div
        className={`w-full max-w-[580px] rounded-2xl border p-3.5 text-center space-y-1.5 transition ${
          state.twoLevelFlip
            ? 'border-gold bg-gold/10'
            : 'border-rule bg-card/85'
        }`}
      >
        <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-whisper">
          Assembled Gödel Spy Number
        </div>
        <div className="font-mono text-sm sm:text-base font-extrabold tracking-widest text-ink break-all">
          {fullNumber}
        </div>
        <p className="text-xs text-body">
          {state.twoLevelFlip
            ? 'Because every proof is now a plain number, arithmetic can inspect its OWN proofs—unlocking self-reference!'
            : 'To a calculator this is just one giant integer. Flip “Two-Level Vision” below to decode its secret meaning!'}
        </p>
      </div>
    </div>
  );
};

/* ============================================================================
   ACT VI: DNA RIBOSOME QUINE FACTORY + GÖDEL'S UNPATCHABLE AXIOM FORTRESS
   ============================================================================ */
const DNA_PAIRS = [
  { top: 'A', bot: 'T', c1: '#5c94ff', c2: '#34d3a8' },
  { top: 'C', bot: 'G', c1: '#f0b444', c2: '#ff5c42' },
  { top: 'G', bot: 'C', c1: '#ff5c42', c2: '#f0b444' },
  { top: 'T', bot: 'A', c1: '#34d3a8', c2: '#5c94ff' },
  { top: 'A', bot: 'T', c1: '#5c94ff', c2: '#34d3a8' },
  { top: 'G', bot: 'C', c1: '#ff5c42', c2: '#f0b444' },
];

export const Act6DnaIncompletenessExplorable: React.FC<ActExplorableProps> = ({ state, isDark }) => {
  const ink = isDark ? '#f4f2ec' : '#18181b';
  const muted = isDark ? '#9ca3af' : '#52525b';
  const cardBg = isDark ? '#141824' : '#ffffff';

  if (state.act6Mode === 'spheres') {
    const patches = state.patchCount;
    const isContra = state.incompState === 'contradiction';
    const isUnprov = state.incompState === 'unprovable' || state.incompState === 'patched';

    return (
      <div className="flex h-full w-full flex-col items-center justify-center p-3 pt-14 sm:p-4 sm:pt-14 select-none">
        <svg viewBox="0 0 540 245" className="w-full max-w-[540px] h-auto">
          {/* Outer Infinite Sea of Mathematical Truth */}
          <rect
            x="16"
            y="14"
            width="508"
            height="218"
            rx="22"
            fill={isDark ? 'rgba(240,180,68,0.06)' : 'rgba(240,180,68,0.09)'}
            stroke="#f0b444"
            strokeWidth="1.8"
            strokeDasharray="6 4"
          />
          <text x="270" y="34" textAnchor="middle" fill="#f0b444" fontSize="10.5" fontFamily="monospace" fontWeight="700">
            ALL MATHEMATICAL TRUTHS (INFINITE)
          </text>

          {/* Concentric Patched Fortress Walls! */}
          {Array.from({ length: Math.min(patches, 3) }).map((_, i) => {
            const grow = (i + 1) * 20;
            return (
              <rect
                key={i}
                x={124 - grow}
                y={84 - grow * 0.45}
                width={174 + grow * 2}
                height={102 + grow * 0.9}
                rx="18"
                fill="none"
                stroke="#34d3a8"
                strokeWidth="2"
                strokeDasharray="4 3"
                opacity={0.75}
              />
            );
          })}

          {/* Core Axiom Fortress */}
          <rect
            x="124"
            y="84"
            width="174"
            height="102"
            rx="16"
            fill={isContra ? 'rgba(255,92,66,0.2)' : 'rgba(92,148,255,0.16)'}
            stroke={isContra ? '#ff5c42' : '#5c94ff'}
            strokeWidth="2.5"
          />
          <text x="211" y="114" textAnchor="middle" fill={isContra ? '#ff5c42' : '#5c94ff'} fontSize="12" fontWeight="800">
            {isContra ? '💥 CONTRADICTION!' : `AXIOM FORTRESS v${patches + 1}`}
          </text>
          <text x="211" y="136" textAnchor="middle" fill={ink} fontSize="10.5" fontWeight="600">
            {isContra
              ? 'Proved a false statement!'
              : patches === 0
              ? 'Original TNT Axioms'
              : `Patched with +${patches} new axiom${patches > 1 ? 's' : ''}`}
          </text>
          <text x="211" y="158" textAnchor="middle" fill={muted} fontSize="9.5">
            {isContra ? 'Now proves 1 = 0 (broken!)' : 'Consistent · Never lies'}
          </text>

          {/* Always-Escaping New Gödel Star G_{patches+1} outside ALL walls! */}
          <g>
            <circle
              cx="428"
              cy="132"
              r="34"
              fill={isUnprov ? 'rgba(240,180,68,0.22)' : 'rgba(255,92,66,0.16)'}
              stroke="#f0b444"
              strokeWidth="2.5"
            />
            <text x="428" y="128" textAnchor="middle" fill="#f0b444" fontSize="16" fontWeight="800" fontFamily="monospace">
              G{patches + 1}
            </text>
            <text x="428" y="144" textAnchor="middle" fill={ink} fontSize="9" fontWeight="700">
              STILL OUTSIDE!
            </text>
          </g>

          <text x="270" y="220" textAnchor="middle" fill={muted} fontSize="10">
            {isContra
              ? 'Forcing G inside broke consistency — the fortress collapses!'
              : patches > 0
              ? `You patched G${patches} inside—and Gödel instantly built a brand-new unprovable truth G${patches + 1}!`
              : 'Try proving G, leaving G outside, or patching the fortress below!'}
          </text>
        </svg>
      </div>
    );
  }

  // MODE: DNA RIBOSOME QUINE (EXACT SAME STRAND = CODE vs DATA!)
  const isCode = state.dnaMode === 'code';

  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-3 pt-14 sm:p-4 sm:pt-14 select-none">
      <svg viewBox="0 0 540 235" className="w-full max-w-[540px] h-auto">
        <text x="270" y="18" textAnchor="middle" fill={isCode ? '#5c94ff' : '#34d3a8'} fontSize="11" fontFamily="monospace" fontWeight="800">
          {isCode
            ? '⚙️ MODE 1: DNA READ AS ACTIVE CODE (EXECUTED BY RIBOSOME)'
            : '📋 MODE 2: SAME DNA READ AS PASSIVE DATA (COPIED VERBATIM)'}
        </text>

        {/* Crisp Horizontal DNA Ladder */}
        <line x1="48" y1="68" x2="310" y2="68" stroke="#f0b444" strokeWidth="3.5" strokeLinecap="round" />
        <line x1="48" y1="128" x2="310" y2="128" stroke="#f0b444" strokeWidth="3.5" strokeLinecap="round" />
        {DNA_PAIRS.map((p, i) => {
          const x = 72 + i * 42;
          return (
            <g key={i}>
              <line x1={x} y1="68" x2={x} y2="128" stroke={p.c1} strokeWidth="3" />
              <circle cx={x} cy="68" r="11" fill={cardBg} stroke={p.c1} strokeWidth="2.2" />
              <text x={x} y="72" textAnchor="middle" fill={p.c1} fontSize="10.5" fontFamily="monospace" fontWeight="800">
                {p.top}
              </text>
              <circle cx={x} cy="128" r="11" fill={cardBg} stroke={p.c2} strokeWidth="2.2" />
              <text x={x} y="132" textAnchor="middle" fill={p.c2} fontSize="10.5" fontFamily="monospace" fontWeight="800">
                {p.bot}
              </text>
            </g>
          );
        })}

        {/* Arrow into Factory */}
        <line x1="322" y1="98" x2="358" y2="98" stroke="#f0b444" strokeWidth="3" />
        <polygon points="356,91 370,98 356,105" fill="#f0b444" />

        {/* Ribosome / Copier Output Box */}
        <rect
          x="376"
          y="46"
          width="144"
          height="108"
          rx="18"
          fill={isCode ? 'rgba(92,148,255,0.14)' : 'rgba(52,211,168,0.14)'}
          stroke={isCode ? '#5c94ff' : '#34d3a8'}
          strokeWidth="2.2"
        />
        <text x="448" y="80" textAnchor="middle" fontSize="28">
          {isCode ? '🧬' : '🖨️'}
        </text>
        <text x="448" y="106" textAnchor="middle" fill={ink} fontSize="12" fontWeight="800">
          {isCode ? 'Builds Enzymes' : 'Copies DNA Tape'}
        </text>
        <text x="448" y="124" textAnchor="middle" fill={muted} fontSize="9.5">
          {isCode ? '“Follow these steps!”' : '“Print these letters!”'}
        </text>

        {/* Bottom Quine Analogy Strip */}
        <rect x="44" y="170" width="452" height="52" rx="14" fill={cardBg} stroke="rgba(240,180,68,0.4)" />
        <text x="270" y="191" textAnchor="middle" fill="#f0b444" fontSize="10.5" fontWeight="800">
          THE QUINE SECRET (SELF-REPRODUCTION = SELF-REFERENCE)
        </text>
        <text x="270" y="210" textAnchor="middle" fill={muted} fontSize="10">
          Use the exact same string TWICE: once as passive quoted DATA, once as active CODE!
        </text>
      </svg>
    </div>
  );
};

/* ============================================================================
   ACT VII: LIVE ANT COLONY ZOOM (ANTS → TEAMS → AUNT HILLARY) + MÖBIUS ANT
   ============================================================================ */
const HILLARY_LINES = [
  '“Hello! I’m Aunt Hillary—and I love Bach!”',
  '“None of my ants know English, yet together we chat!”',
  '“Zoom in to see mindless ants; zoom out to meet my mind!”',
];

export const Act7AntColonyMobiusExplorable: React.FC<ActExplorableProps> = ({ state, isDark }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const zoomRef = useRef(state.antZoom);
  const pulseRef = useRef(state.antPulseCount);

  useEffect(() => {
    zoomRef.current = state.antZoom;
  }, [state.antZoom]);
  useEffect(() => {
    pulseRef.current = state.antPulseCount;
  }, [state.antPulseCount]);

  useEffect(() => {
    if (state.act7Mode !== 'ants') return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const W = 540;
    const H = 240;
    canvas.width = W;
    canvas.height = H;

    const ants = Array.from({ length: 48 }, (_, i) => ({
      x: (i * 37) % W,
      y: 30 + ((i * 53) % (H - 60)),
      ang: (i * 1.1) % (Math.PI * 2),
      team: i % 4,
    }));

    const teamCenters = [
      { x: 135, y: 120, color: '#5c94ff' },
      { x: 240, y: 95, color: '#34d3a8' },
      { x: 345, y: 135, color: '#f0b444' },
      { x: 420, y: 100, color: '#ff5c42' },
    ];

    let raf = 0;
    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const t = now * 0.001;
      const z = zoomRef.current; // 0 (ants) .. 100 (Aunt Hillary)

      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = isDark ? '#111520' : '#faf7f2';
      ctx.fillRect(0, 0, W, H);

      // Update & draw ants (scale down as you zoom out!)
      const antScale = Math.max(0.45, 1.35 - z * 0.009);
      const antAlpha = Math.max(0.25, 1 - z * 0.0065);

      ants.forEach((a) => {
        const tc = teamCenters[a.team];
        const pull = z > 30 ? 0.025 : 0.005;
        const desired = Math.atan2(tc.y - a.y, tc.x - a.x);
        a.ang += Math.sin(desired - a.ang) * pull + (Math.random() - 0.5) * 0.16;
        a.x = (a.x + Math.cos(a.ang) * 1.45 + W) % W;
        a.y = Math.max(22, Math.min(H - 22, a.y + Math.sin(a.ang) * 1.45));

        ctx.save();
        ctx.translate(a.x, a.y);
        ctx.rotate(a.ang);
        ctx.globalAlpha = antAlpha;
        ctx.fillStyle = isDark ? '#f0b444' : '#78350f';
        // 3-segment little ant body!
        ctx.beginPath();
        ctx.ellipse(-4 * antScale, 0, 2.5 * antScale, 1.8 * antScale, 0, 0, Math.PI * 2);
        ctx.ellipse(0, 0, 2 * antScale, 1.4 * antScale, 0, 0, Math.PI * 2);
        ctx.ellipse(3.6 * antScale, 0, 1.8 * antScale, 1.5 * antScale, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      // Mid-zoom (35..80): Show glowing Active Team Circles (like brain neurons!)
      if (z >= 30) {
        const teamAlpha = Math.min(0.85, (z - 30) / 35) * (z > 85 ? 0.55 : 1);
        teamCenters.forEach((tc, idx) => {
          const r = 34 + Math.sin(t * 2 + idx) * 4;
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

      // Macro-zoom (65..100): Emergent Aunt Hillary Glowing Thought Cloud!
      if (z >= 62) {
        const cloudAlpha = Math.min(1, (z - 62) / 28);
        ctx.save();
        ctx.globalAlpha = cloudAlpha;
        const grad = ctx.createRadialGradient(270, 120, 18, 270, 120, 145);
        grad.addColorStop(0, isDark ? 'rgba(240,180,68,0.28)' : 'rgba(240,180,68,0.34)');
        grad.addColorStop(1, 'rgba(240,180,68,0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(270, 120, 145, 0, Math.PI * 2);
        ctx.fill();

        // Friendly Emergent Thought Card
        ctx.fillStyle = isDark ? 'rgba(20, 24, 36, 0.92)' : 'rgba(255, 255, 255, 0.94)';
        ctx.strokeStyle = '#f0b444';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.roundRect(104, 68, 332, 102, 18);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#f0b444';
        ctx.font = 'bold 11px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('AUNT HILLARY · EMERGENT COLONY MIND', 270, 96);

        ctx.fillStyle = isDark ? '#f4f2ec' : '#18181b';
        ctx.font = 'bold 13.5px sans-serif';
        const line = HILLARY_LINES[pulseRef.current % HILLARY_LINES.length];
        ctx.fillText(line, 270, 126);

        ctx.fillStyle = '#34d3a8';
        ctx.font = '600 11px sans-serif';
        ctx.fillText('Same ants underneath — brand-new mind on top!', 270, 152);
        ctx.restore();
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [state.act7Mode, isDark]);

  if (state.act7Mode === 'mobius') {
    const ink = isDark ? '#f4f2ec' : '#18181b';
    const muted = isDark ? '#9ca3af' : '#52525b';
    return (
      <div className="flex h-full w-full flex-col items-center justify-center p-3 pt-14 select-none">
        <svg viewBox="0 0 500 230" className="w-full max-w-[500px] h-auto">
          <text x="250" y="20" textAnchor="middle" fill="#f0b444" fontSize="11" fontFamily="monospace" fontWeight="800">
            THE MÖBIUS STRIP · TWO SIDES THAT ARE REALLY ONE!
          </text>
          {/* Twisted Golden Figure-8 Möbius Path */}
          <path
            d="M 110 115 C 110 55, 210 55, 250 115 C 290 175, 390 175, 390 115 C 390 55, 290 55, 250 115 C 210 175, 110 175, 110 115 Z"
            fill="none"
            stroke="#f0b444"
            strokeWidth="22"
            strokeOpacity="0.28"
          />
          <path
            id="mobiusPath"
            d="M 110 115 C 110 55, 210 55, 250 115 C 290 175, 390 175, 390 115 C 390 55, 290 55, 250 115 C 210 175, 110 175, 110 115 Z"
            fill="none"
            stroke="#f0b444"
            strokeWidth="3.5"
            strokeDasharray="8 5"
          />
          {/* Animated Little Ant Crawling Smoothly Around Both Sides! */}
          <g>
            <circle r="11" fill="#34d3a8" />
            <text y="4" textAnchor="middle" fontSize="12">
              🐜
            </text>
            <animateMotion
              dur="6.5s"
              repeatCount="indefinite"
              path="M 110 115 C 110 55, 210 55, 250 115 C 290 175, 390 175, 390 115 C 390 55, 290 55, 250 115 C 210 175, 110 175, 110 115 Z"
            />
          </g>
          <text x="150" y="196" textAnchor="middle" fill={ink} fontSize="11" fontWeight="700">
            “Bottom” (Mindless Ants)
          </text>
          <text x="350" y="196" textAnchor="middle" fill={ink} fontSize="11" fontWeight="700">
            “Top” (Conscious Mind)
          </text>
          <text x="250" y="220" textAnchor="middle" fill={muted} fontSize="10">
            Walk straight ahead without ever crossing an edge—and the bottom smoothly becomes the top!
          </text>
        </svg>
      </div>
    );
  }

  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-3 pt-14 sm:p-4 sm:pt-14 select-none">
      <div className="w-full max-w-[560px] overflow-hidden rounded-2xl border border-rule shadow-sm">
        <canvas ref={canvasRef} className="block w-full h-auto" />
      </div>
      <div className="flex items-center gap-3 font-mono text-[10.5px] font-bold text-whisper">
        <span className={state.antZoom < 35 ? 'text-gold' : ''}>🐜 Micro: Mindless Ants</span>
        <span>→</span>
        <span className={state.antZoom >= 35 && state.antZoom < 65 ? 'text-sage' : ''}>
          ⚡ Mid: Teams
        </span>
        <span>→</span>
        <span className={state.antZoom >= 65 ? 'text-gold' : ''}>💭 Macro: Aunt Hillary</span>
      </div>
    </div>
  );
};

/* ============================================================================
   ACT VIII: BLOOP/FLOOP LOOP TRACK + VIDEO CAMERA POINTED AT LIVE TV ("I" LOOP)
   ============================================================================ */
export const Act8BloopMirrorExplorable: React.FC<ActExplorableProps> = ({ state, isDark }) => {
  const ink = isDark ? '#f4f2ec' : '#18181b';
  const muted = isDark ? '#9ca3af' : '#52525b';
  const cardBg = isDark ? '#141824' : '#ffffff';

  if (state.act8Mode === 'bloop') {
    const kind = state.loopKind;
    const step = state.loopStep;
    const pct =
      kind === 'bloop'
        ? Math.min(1, step / 12)
        : kind === 'floop-good'
        ? Math.min(1, step / 18)
        : ((step % 24) / 24);
    const runnerX = 72 + pct * 370;

    return (
      <div className="flex h-full w-full flex-col items-center justify-center p-3 pt-14 sm:p-5 sm:pt-14 select-none">
        <svg viewBox="0 0 540 230" className="w-full max-w-[540px] h-auto">
          <text
            x="270"
            y="24"
            textAnchor="middle"
            fill={kind === 'bloop' ? '#34d3a8' : kind === 'floop-good' ? '#5c94ff' : '#ff5c42'}
            fontSize="12"
            fontFamily="monospace"
            fontWeight="800"
          >
            {kind === 'bloop'
              ? '⏱️ BLOOP (BOUNDED LOOP) · GUARANTEED TO HALT AT 12!'
              : kind === 'floop-good'
              ? '🔓 FLOOP (FREE LOOP) · HALTS WHEN ANSWER FOUND (STEP 18)'
              : '∞ FLOOP (INFINITE SEARCH) · NO FINISH GATE — RUNS FOREVER!'}
          </text>

          {/* Main Racetrack */}
          <rect
            x="56"
            y="92"
            width="428"
            height="44"
            rx="22"
            fill={cardBg}
            stroke={kind === 'floop-inf' ? '#ff5c42' : '#f0b444'}
            strokeWidth="2.5"
          />

          {/* Progress Fill */}
          <rect
            x="60"
            y="96"
            width={Math.max(24, pct * 420)}
            height="36"
            rx="18"
            fill={
              kind === 'bloop'
                ? 'rgba(52,211,168,0.28)'
                : kind === 'floop-good'
                ? 'rgba(92,148,255,0.28)'
                : 'rgba(255,92,66,0.28)'
            }
          />

          {/* Finish Gate (BlooP has strict clockwork wall; FlooP-inf has Infinity portal!) */}
          {kind === 'bloop' ? (
            <g>
              <line x1="454" y1="64" x2="454" y2="162" stroke="#34d3a8" strokeWidth="4" />
              <rect x="412" y="44" width="84" height="22" rx="11" fill="#34d3a8" />
              <text x="454" y="59" textAnchor="middle" fill="#052e22" fontSize="10" fontWeight="800">
                MAX = 12 ✓
              </text>
            </g>
          ) : kind === 'floop-good' ? (
            <g>
              <rect x="412" y="44" width="90" height="22" rx="11" fill="#5c94ff" />
              <text x="457" y="59" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="800">
                FOUND! (18)
              </text>
            </g>
          ) : (
            <g>
              <circle cx="464" cy="114" r="24" fill="rgba(255,92,66,0.22)" stroke="#ff5c42" strokeWidth="2.5" />
              <text x="464" y="121" textAnchor="middle" fill="#ff5c42" fontSize="22" fontWeight="800">
                ∞
              </text>
            </g>
          )}

          {/* Runner Step Pill */}
          <g transform={`translate(${runnerX}, 114)`}>
            <circle r="15" fill="#f0b444" stroke={cardBg} strokeWidth="2.5" />
            <text y="4" textAnchor="middle" fill="#18181b" fontSize="11" fontWeight="800" fontFamily="monospace">
              {step}
            </text>
          </g>

          <text x="270" y="182" textAnchor="middle" fill={ink} fontSize="12" fontWeight="700">
            {kind === 'bloop'
              ? 'Safe, predictable—but cannot compute everything!'
              : kind === 'floop-good'
              ? 'Unlocking unbounded search grants full Turing power!'
              : 'The price of full power: you can never be 100% sure a loop will halt!'}
          </text>
          <text x="270" y="204" textAnchor="middle" fill={muted} fontSize="10">
            Press “Run Loop” below to watch the counter race!
          </text>
        </svg>
      </div>
    );
  }

  // MODE: VIDEO CAMERA ON TRIPOD POINTED AT LIVE TV SCREEN -> INFINITE SELF "I" LOOP!
  const depth = state.mirrorDepth;
  const twist = state.mirrorTwist;

  return (
    <div className="flex h-full w-full flex-col items-center justify-center p-3 pt-14 sm:p-4 sm:pt-14 select-none">
      <svg viewBox="0 0 560 250" className="w-full max-w-[560px] h-auto">
        {/* LEFT: Concrete Illustrated Video Camera on Tripod */}
        <g>
          {/* Tripod Legs */}
          <line x1="88" y1="152" x2="54" y2="218" stroke="#9ca3af" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="88" y1="152" x2="88" y2="222" stroke="#9ca3af" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="88" y1="152" x2="122" y2="218" stroke="#9ca3af" strokeWidth="3.5" strokeLinecap="round" />
          {/* Camera Body */}
          <rect x="44" y="106" width="84" height="48" rx="10" fill={isDark ? '#262d40' : '#334155'} stroke="#f0b444" strokeWidth="2" />
          {/* Lens Hood pointing RIGHT toward the TV */}
          <polygon points="128,116 154,108 154,152 128,144" fill="#18181b" stroke="#f0b444" strokeWidth="2" />
          {/* Recording Red Dot */}
          <circle cx="62" cy="122" r="4.5" fill="#ff5c42">
            <animate attributeName="opacity" values="1;0.25;1" dur="1.1s" repeatCount="indefinite" />
          </circle>
          <text x="86" y="142" textAnchor="middle" fill="#f4f2ec" fontSize="9" fontFamily="monospace" fontWeight="700">
            CAM REC
          </text>
          <text x="88" y="92" textAnchor="middle" fill={muted} fontSize="10" fontWeight="700">
            Video Camera
          </text>
        </g>

        {/* Glowing Video Feed Beam from Camera Lens → TV Screen! */}
        <polygon
          points="156,112 226,38 226,220 156,148"
          fill="rgba(240,180,68,0.12)"
          stroke="#f0b444"
          strokeOpacity="0.4"
          strokeDasharray="5 4"
        />

        {/* RIGHT: Live Television Screen showing Infinite Nested Self-Mirror ("I") */}
        <g>
          {/* TV Outer Frame */}
          <rect
            x="226"
            y="24"
            width="298"
            height="208"
            rx="20"
            fill={isDark ? '#181e2c' : '#27272a'}
            stroke="#f0b444"
            strokeWidth="2.5"
          />
          {/* Inner Screen Viewport */}
          <rect x="242" y="38" width="266" height="176" rx="12" fill="#0b0e16" />

          {/* Recursive Nested TV Screens spiraling inward with Depth & Twist! */}
          <g transform="translate(375, 126)">
            {Array.from({ length: depth }).map((_, i) => {
              const scale = Math.pow(0.83, i);
              const rot = (twist * i) / 2.2;
              const stroke = i % 3 === 0 ? '#f0b444' : i % 3 === 1 ? '#5c94ff' : '#34d3a8';
              return (
                <rect
                  key={i}
                  x={-118 * scale}
                  y={-76 * scale}
                  width={236 * scale}
                  height={152 * scale}
                  rx={10 * scale}
                  fill="none"
                  stroke={stroke}
                  strokeWidth={Math.max(1.2, 2.6 * scale)}
                  strokeOpacity={Math.max(0.35, 1 - i * 0.05)}
                  transform={`rotate(${rot})`}
                />
              );
            })}

            {/* Radiant Self "I" at the center of the feedback tunnel! */}
            <circle r="22" fill="rgba(240,180,68,0.22)" stroke="#f0b444" strokeWidth="2" />
            <text y="8" textAnchor="middle" fill="#f8d277" fontSize="24" fontFamily="Georgia, serif" fontWeight="700">
              “I”
            </text>
          </g>

          <text x="375" y="16" textAnchor="middle" fill="#f0b444" fontSize="10" fontFamily="monospace" fontWeight="700">
            LIVE TV FEEDBACK TUNNEL (DEPTH {depth} · TWIST {twist}°)
          </text>
        </g>

        <text x="280" y="246" textAnchor="middle" fill={muted} fontSize="10">
          Hofstadter’s video-feedback metaphor: a system pointing its lens at itself births a luminous “I”!
        </text>
      </svg>
    </div>
  );
};
