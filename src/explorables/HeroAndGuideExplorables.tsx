import React, { useState } from 'react';
import { playSoftClick } from '../utils/bachSynth';

interface SimpleExplorableProps {
  isDark: boolean;
}

/* ============================================================================
   1. HERO CENTERPIECE: INTERACTIVE ETERNAL GOLDEN BRAID (GÖDEL · ESCHER · BACH)
   ============================================================================ */
export const HeroBraidExplorable: React.FC<SimpleExplorableProps> = ({ isDark }) => {
  const [focus, setFocus] = useState<'all' | 'godel' | 'escher' | 'bach'>('all');

  const ink = isDark ? '#f4f2ec' : '#18181b';
  const muted = isDark ? '#9ca3af' : '#52525b';
  const cardBg = isDark ? '#141824' : '#ffffff';
  const subtleStroke = isDark ? 'rgba(255,255,255,0.12)' : 'rgba(24,24,27,0.12)';

  const infoMap = {
    all: {
      title: 'The Eternal Golden Braid',
      desc: 'Tap Gödel, Escher, or Bach to inspect how logic, art, and music share one hidden pattern: Strange Loops.',
    },
    godel: {
      title: 'Kurt Gödel · Self-Referential Math',
      desc: 'Built a mathematical sentence that talks about its own provability—proving Truth is bigger than any finite set of rules.',
    },
    escher: {
      title: 'M.C. Escher · Visual Strange Loops',
      desc: 'Drew hands drawing each other and staircases that climb endlessly yet bring you right back where you began.',
    },
    bach: {
      title: 'J.S. Bach · Musical Mirrors & Canons',
      desc: 'Wove melodies that play forwards, backwards, and climb through keys until they seamlessly loop back home.',
    },
  };

  const activeInfo = infoMap[focus];

  return (
    <div className="flex h-full w-full flex-col items-center justify-center p-3 sm:p-5 select-none">
      <svg
        viewBox="0 0 640 420"
        className="w-full max-w-[600px] h-auto drop-shadow-sm"
        role="img"
        aria-label="Interactive Eternal Golden Braid connecting Gödel, Escher, and Bach"
      >
        <defs>
          <radialGradient id="braidGlow" cx="50%" cy="46%" r="48%">
            <stop offset="0%" stopColor="#f0b444" stopOpacity={isDark ? '0.24' : '0.18'} />
            <stop offset="100%" stopColor="#f0b444" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="goldRibbon" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f8d277" />
            <stop offset="50%" stopColor="#f0b444" />
            <stop offset="100%" stopColor="#d98a1c" />
          </linearGradient>
        </defs>

        {/* Soft studio halo */}
        <circle cx="320" cy="196" r="175" fill="url(#braidGlow)" />

        {/* Subtle architectural orbit rings */}
        <circle cx="320" cy="196" r="144" fill="none" stroke={subtleStroke} strokeDasharray="4 6" />
        <circle cx="320" cy="196" r="92" fill="none" stroke={subtleStroke} />

        {/* Three Braided Golden Ribbons connecting nodes into center */}
        <path
          d="M 145 108 C 215 108, 250 185, 320 196 C 390 207, 425 280, 495 284"
          fill="none"
          stroke="#ff5c42"
          strokeWidth={focus === 'godel' ? 5 : 3}
          strokeOpacity={focus === 'all' || focus === 'godel' ? 0.9 : 0.22}
          strokeLinecap="round"
        />
        <path
          d="M 495 108 C 425 108, 390 185, 320 196 C 250 207, 215 280, 145 284"
          fill="none"
          stroke="#34d3a8"
          strokeWidth={focus === 'escher' ? 5 : 3}
          strokeOpacity={focus === 'all' || focus === 'escher' ? 0.9 : 0.22}
          strokeLinecap="round"
        />
        <path
          d="M 320 54 C 370 115, 270 140, 320 196 C 370 252, 270 290, 320 340"
          fill="none"
          stroke="#5c94ff"
          strokeWidth={focus === 'bach' ? 5 : 3}
          strokeOpacity={focus === 'all' || focus === 'bach' ? 0.9 : 0.22}
          strokeLinecap="round"
        />

        {/* Animated traveling spark along Golden Infinity Loop */}
        <path
          id="infinityTrack"
          d="M 244 196 C 244 148, 294 148, 320 196 C 346 244, 396 244, 396 196 C 396 148, 346 148, 320 196 C 294 244, 244 244, 244 196 Z"
          fill="none"
          stroke="url(#goldRibbon)"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <circle r="5.5" fill="#fff7dc">
          <animateMotion
            dur="6s"
            repeatCount="indefinite"
            path="M 244 196 C 244 148, 294 148, 320 196 C 346 244, 396 244, 396 196 C 396 148, 346 148, 320 196 C 294 244, 244 244, 244 196 Z"
          />
        </circle>

        {/* Center Strange Loop Medallion */}
        <g
          onClick={() => {
            playSoftClick(2);
            setFocus('all');
          }}
          className="cursor-pointer"
        >
          <circle cx="320" cy="196" r="36" fill={cardBg} stroke="#f0b444" strokeWidth="2.5" />
          <text x="320" y="194" textAnchor="middle" fill="#f0b444" fontSize="13" fontWeight="700" fontFamily="monospace">
            SELF “I”
          </text>
          <text x="320" y="210" textAnchor="middle" fill={muted} fontSize="9.5" fontWeight="600">
            Strange Loop
          </text>
        </g>

        {/* MEDALLION 1: GÖDEL (Top-Left) */}
        <g
          onClick={() => {
            playSoftClick(4);
            setFocus(focus === 'godel' ? 'all' : 'godel');
          }}
          className="cursor-pointer"
        >
          <rect
            x="48"
            y="62"
            width="162"
            height="92"
            rx="16"
            fill={cardBg}
            stroke={focus === 'godel' ? '#ff5c42' : subtleStroke}
            strokeWidth={focus === 'godel' ? 2.5 : 1.5}
          />
          <circle cx="72" cy="85" r="8" fill="rgba(255,92,66,0.2)" />
          <text x="72" y="89" textAnchor="middle" fill="#ff5c42" fontSize="10" fontWeight="700">
            G
          </text>
          <text x="88" y="89" fill={ink} fontSize="12.5" fontWeight="700">
            Kurt Gödel
          </text>
          <text x="64" y="109" fill="#ff5c42" fontSize="10.5" fontFamily="monospace" fontWeight="700">
            G ⇔ “I am unprovable”
          </text>
          <text x="64" y="128" fill={muted} fontSize="10">
            Math &amp; Formal Logic
          </text>
          <text x="64" y="142" fill={muted} fontSize="9.5">
            Truth &gt; Provability
          </text>
        </g>

        {/* MEDALLION 2: ESCHER (Top-Right) — Isometric Penrose Staircase Icon */}
        <g
          onClick={() => {
            playSoftClick(7);
            setFocus(focus === 'escher' ? 'all' : 'escher');
          }}
          className="cursor-pointer"
        >
          <rect
            x="430"
            y="62"
            width="162"
            height="92"
            rx="16"
            fill={cardBg}
            stroke={focus === 'escher' ? '#34d3a8' : subtleStroke}
            strokeWidth={focus === 'escher' ? 2.5 : 1.5}
          />
          {/* Mini Impossible Staircase Drawing */}
          <path
            d="M 446 100 L 456 94 L 466 100 L 476 94 L 476 106 L 466 112 L 456 106 L 446 112 Z"
            fill="rgba(52,211,168,0.18)"
            stroke="#34d3a8"
            strokeWidth="1.6"
          />
          <text x="486" y="89" fill={ink} fontSize="12.5" fontWeight="700">
            M.C. Escher
          </text>
          <text x="486" y="107" fill="#34d3a8" fontSize="10" fontWeight="700">
            Impossible Stairs
          </text>
          <text x="446" y="130" fill={muted} fontSize="10">
            Art &amp; Visual Paradoxes
          </text>
          <text x="446" y="143" fill={muted} fontSize="9.5">
            Climb up → arrive home
          </text>
        </g>

        {/* MEDALLION 3: BACH (Bottom-Center) — Mini Musical Staff */}
        <g
          onClick={() => {
            playSoftClick(9);
            setFocus(focus === 'bach' ? 'all' : 'bach');
          }}
          className="cursor-pointer"
        >
          <rect
            x="220"
            y="292"
            width="200"
            height="94"
            rx="16"
            fill={cardBg}
            stroke={focus === 'bach' ? '#5c94ff' : subtleStroke}
            strokeWidth={focus === 'bach' ? 2.5 : 1.5}
          />
          <text x="238" y="316" fill={ink} fontSize="12.5" fontWeight="700">
            J.S. Bach · Music &amp; Canons
          </text>
          {/* Crisp 4-line musical staff + ascending canon notes */}
          {[332, 339, 346, 353].map((y) => (
            <line key={y} x1="238" y1={y} x2="402" y2={y} stroke={subtleStroke} strokeWidth="1" />
          ))}
          {[
            { x: 256, y: 353, c: '#5c94ff' },
            { x: 284, y: 346, c: '#5c94ff' },
            { x: 312, y: 339, c: '#f0b444' },
            { x: 340, y: 332, c: '#34d3a8' },
            { x: 368, y: 339, c: '#f0b444' },
            { x: 392, y: 346, c: '#5c94ff' },
          ].map((n, i) => (
            <g key={i}>
              <ellipse cx={n.x} cy={n.y} rx="4.5" ry="3.2" fill={n.c} />
              <line x1={n.x + 4} y1={n.y} x2={n.x + 4} y2={n.y - 16} stroke={n.c} strokeWidth="1.4" />
            </g>
          ))}
          <text x="238" y="374" fill={muted} fontSize="10">
            Fugues, Crab Mirrors &amp; Rising Loops
          </text>
        </g>

        {/* Bottom-left & Bottom-right subtle concept pills */}
        <g opacity="0.88">
          <rect x="48" y="256" width="136" height="44" rx="12" fill={cardBg} stroke={subtleStroke} />
          <text x="116" y="275" textAnchor="middle" fill="#f0b444" fontSize="10.5" fontWeight="700">
            8 Playable Acts
          </text>
          <text x="116" y="290" textAnchor="middle" fill={muted} fontSize="9.5">
            Zero math needed
          </text>

          <rect x="456" y="256" width="136" height="44" rx="12" fill={cardBg} stroke={subtleStroke} />
          <text x="524" y="275" textAnchor="middle" fill="#34d3a8" fontSize="10.5" fontWeight="700">
            Live Audio &amp; Visuals
          </text>
          <text x="524" y="290" textAnchor="middle" fill={muted} fontSize="9.5">
            Tap any medallion!
          </text>
        </g>
      </svg>

      {/* Interactive Inspector Caption Pill */}
      <div className="mt-1 w-full max-w-[540px] rounded-xl border border-rule bg-card/90 px-4 py-2.5 text-center">
        <div className="font-sans text-xs font-bold text-gold">{activeInfo.title}</div>
        <p className="mt-0.5 text-[11.5px] leading-snug text-body">{activeInfo.desc}</p>
      </div>
    </div>
  );
};

/* ============================================================================
   2. GUIDE EXPLORABLE 1: "HOW DOES MATTER BECOME MIND?" (INTERACTIVE LAYERS)
   ============================================================================ */
export const MatterToMindExplorable: React.FC<SimpleExplorableProps> = ({ isDark }) => {
  const [layer, setLayer] = useState<'all' | 'neurons' | 'symbols' | 'self'>('all');
  const ink = isDark ? '#f4f2ec' : '#18181b';
  const muted = isDark ? '#9ca3af' : '#52525b';
  const panelBg = isDark ? '#121622' : '#f8f6f1';

  const dim = (target: 'neurons' | 'symbols' | 'self') =>
    layer === 'all' || layer === target ? 1 : 0.22;

  return (
    <div className="flex h-full w-full flex-col justify-between p-3 sm:p-4 select-none">
      {/* Interactive Zoom Layer Buttons */}
      <div className="flex flex-wrap items-center justify-center gap-1.5 pb-2">
        {[
          { id: 'all', label: 'Full Emergence' },
          { id: 'neurons', label: '1. Neurons' },
          { id: 'symbols', label: '2. Active Symbols' },
          { id: 'self', label: '3. Conscious “I”' },
        ].map((btn) => (
          <button
            key={btn.id}
            onClick={() => {
              playSoftClick();
              setLayer(btn.id as typeof layer);
            }}
            className={`rounded-full px-3 py-1 font-sans text-[11px] font-semibold transition ${
              layer === btn.id
                ? 'bg-gold text-stone-950 shadow-sm'
                : 'border border-rule bg-paper text-body hover:border-gold hover:text-ink'
            }`}
          >
            {btn.label}
          </button>
        ))}
      </div>

      {/* Concrete Illustrated Brain-to-Mind Diagram */}
      <svg viewBox="0 0 520 310" className="w-full h-auto flex-1">
        {/* TOP LAYER: CONSCIOUS SELF ("I") REFLECTING ON ITSELF */}
        <g opacity={dim('self')} className="transition-opacity duration-300">
          <rect
            x="92"
            y="10"
            width="336"
            height="82"
            rx="20"
            fill={isDark ? 'rgba(240,180,68,0.12)' : 'rgba(240,180,68,0.16)'}
            stroke="#f0b444"
            strokeWidth="2"
          />
          <text x="112" y="31" fill="#f0b444" fontSize="10" fontFamily="monospace" fontWeight="700">
            LEVEL 3 · CONSCIOUS SELF (“I”)
          </text>
          <text x="112" y="53" fill={ink} fontSize="13.5" fontWeight="700">
            “I know that I’m thinking about a tree!”
          </text>
          <text x="112" y="72" fill={muted} fontSize="11">
            The system builds a mirror-model of itself → Strange Loop
          </text>
          {/* Mini Self-Loop Badge */}
          <circle cx="386" cy="51" r="22" fill={panelBg} stroke="#f0b444" strokeWidth="2" />
          <text x="386" y="56" textAnchor="middle" fill="#f0b444" fontSize="16" fontWeight="700">
            “I”
          </text>
        </g>

        {/* Ascending Emergence Arrows (Layer 2 -> 3) */}
        {[170, 260, 350].map((x, idx) => (
          <g key={x} opacity={layer === 'neurons' ? 0.25 : 0.9}>
            <line x1={x} y1="116" x2={x} y2="96" stroke="#f0b444" strokeWidth="2" strokeDasharray="3 3" />
            <circle cx={x} cy="108" r="3.2" fill="#f0b444">
              <animate
                attributeName="cy"
                values="116;96"
                dur={`${1.5 + idx * 0.3}s`}
                repeatCount="indefinite"
              />
            </circle>
          </g>
        ))}

        {/* MIDDLE LAYER: ACTIVE SYMBOLS (CONCRETE MEANING!) */}
        <g opacity={dim('symbols')} className="transition-opacity duration-300">
          <rect
            x="40"
            y="118"
            width="440"
            height="74"
            rx="16"
            fill={isDark ? 'rgba(52,211,168,0.09)' : 'rgba(16,185,129,0.09)'}
            stroke="#34d3a8"
            strokeWidth="1.6"
          />
          <text x="58" y="136" fill="#34d3a8" fontSize="9.5" fontFamily="monospace" fontWeight="700">
            LEVEL 2 · EMERGENT ACTIVE SYMBOLS (IDEAS &amp; MEMORIES)
          </text>

          {[
            { x: 64, icon: '🌳', label: 'Tree' },
            { x: 168, icon: '🎵', label: 'Melody' },
            { x: 272, icon: '🪞', label: 'Mirror' },
            { x: 376, icon: '💬', label: 'Words' },
          ].map((sym) => (
            <g key={sym.label}>
              <rect x={sym.x} y="145" width="84" height="36" rx="10" fill={panelBg} stroke="rgba(52,211,168,0.45)" />
              <text x={sym.x + 14} y="168" fontSize="15">
                {sym.icon}
              </text>
              <text x={sym.x + 36} y="167" fill={ink} fontSize="11.5" fontWeight="700">
                {sym.label}
              </text>
            </g>
          ))}
        </g>

        {/* Ascending Synaptic Pulses (Layer 1 -> 2) */}
        {[110, 200, 260, 320, 410].map((x, idx) => (
          <g key={x} opacity={layer === 'self' ? 0.25 : 0.9}>
            <line x1={x} y1="216" x2={x} y2="195" stroke="#5c94ff" strokeWidth="2" />
            <circle cx={x} cy="212" r="3" fill="#34d3a8">
              <animate
                attributeName="cy"
                values="216;195"
                dur={`${1.2 + idx * 0.25}s`}
                repeatCount="indefinite"
              />
            </circle>
          </g>
        ))}

        {/* BOTTOM LAYER: BILLIONS OF MINDLESS NEURONS FIRING SIGNALS */}
        <g opacity={dim('neurons')} className="transition-opacity duration-300">
          <rect
            x="24"
            y="218"
            width="472"
            height="82"
            rx="16"
            fill={isDark ? 'rgba(92,148,255,0.1)' : 'rgba(37,99,235,0.08)'}
            stroke="#5c94ff"
            strokeWidth="1.6"
          />
          <text x="42" y="236" fill="#5c94ff" fontSize="9.5" fontFamily="monospace" fontWeight="700">
            LEVEL 1 · BILLIONS OF MINDLESS NEURONS (ELECTRIC PULSES ONLY)
          </text>

          {/* Synaptic wiring between neuron cells */}
          <path
            d="M 70 268 Q 115 246, 155 270 T 240 264 T 325 272 T 410 262 T 460 272"
            fill="none"
            stroke="#5c94ff"
            strokeWidth="2"
            strokeOpacity="0.55"
          />
          <path
            d="M 90 282 Q 160 262, 220 282 T 360 278 T 450 260"
            fill="none"
            stroke="#34d3a8"
            strokeWidth="1.5"
            strokeOpacity="0.45"
          />

          {/* Neuron cell bodies */}
          {[70, 155, 240, 325, 410, 460].map((nx, i) => (
            <g key={nx}>
              <circle cx={nx} cy={i % 2 === 0 ? 268 : 272} r="9" fill={panelBg} stroke="#5c94ff" strokeWidth="2" />
              <circle cx={nx} cy={i % 2 === 0 ? 268 : 272} r="3.5" fill="#f0b444">
                <animate
                  attributeName="opacity"
                  values="0.3;1;0.3"
                  dur={`${1.1 + i * 0.25}s`}
                  repeatCount="indefinite"
                />
              </circle>
            </g>
          ))}
          <text x="260" y="293" textAnchor="middle" fill={muted} fontSize="10">
            No single neuron knows what a tree or a song is—it only fires electricity!
          </text>
        </g>
      </svg>
    </div>
  );
};

/* ============================================================================
   3. GUIDE EXPLORABLE 2: PLAYABLE FORMAL SYSTEM CHESSBOARD (LESSON 1)
   ============================================================================ */
export const FormalChessExplorable: React.FC<SimpleExplorableProps> = ({ isDark }) => {
  // 4×4 playable board: Bishop starts at (row 3, col 0) — can ONLY move on matching diagonals!
  const [bishop, setBishop] = useState<{ r: number; c: number }>({ r: 3, c: 0 });
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string }>({
    ok: true,
    text: 'Tap any square! Green diagonals follow the Bishop’s formal rule; others violate the system.',
  });

  const isLegalMove = (r: number, c: number) => {
    if (r === bishop.r && c === bishop.c) return false;
    if (r === 3 && c === 3) return false; // Occupied by Blue Rook
    return Math.abs(r - bishop.r) === Math.abs(c - bishop.c);
  };

  const handleSquareClick = (r: number, c: number) => {
    if (r === bishop.r && c === bishop.c) return;
    if (r === 3 && c === 3) {
      playSoftClick(-4);
      setFeedback({ ok: false, text: 'Square occupied by the Rook! Try an open diagonal square.' });
      return;
    }
    if (isLegalMove(r, c)) {
      playSoftClick(7);
      setBishop({ r, c });
      setFeedback({
        ok: true,
        text: `Legal move to (${String.fromCharCode(65 + c)}${4 - r})! Just like a valid rule of inference deriving a new theorem.`,
      });
    } else {
      playSoftClick(-5);
      setFeedback({
        ok: false,
        text: `Illegal move! A Bishop cannot slide straight to ${String.fromCharCode(65 + c)}${4 - r} — that breaks the formal system’s rules!`,
      });
    }
  };

  return (
    <div className="grid h-full w-full grid-cols-1 gap-4 p-4 sm:p-5 md:grid-cols-12 items-center select-none">
      {/* Left: Concrete Playable 4×4 Chessboard */}
      <div className="md:col-span-6 flex flex-col items-center gap-2.5">
        <div className="grid grid-cols-4 gap-1 rounded-2xl border-2 border-gold/40 bg-paper p-2 shadow-sm w-[236px] sm:w-[260px]">
          {Array.from({ length: 16 }).map((_, idx) => {
            const r = Math.floor(idx / 4);
            const c = idx % 4;
            const light = (r + c) % 2 === 0;
            const hasBishop = bishop.r === r && bishop.c === c;
            const hasRook = r === 3 && c === 3;
            const legal = isLegalMove(r, c);

            return (
              <button
                key={idx}
                onClick={() => handleSquareClick(r, c)}
                className={`relative flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-lg text-2xl sm:text-3xl transition-all ${
                  hasBishop
                    ? 'bg-gold/30 ring-2 ring-gold scale-[1.03]'
                    : legal
                    ? isDark
                      ? 'bg-sage/25 ring-1 ring-sage/70 hover:bg-sage/40 cursor-pointer'
                      : 'bg-sage/20 ring-1 ring-sage hover:bg-sage/35 cursor-pointer'
                    : light
                    ? isDark
                      ? 'bg-slate-700/70 hover:bg-vermilion/25'
                      : 'bg-amber-50 hover:bg-vermilion/15'
                    : isDark
                    ? 'bg-slate-900/90 hover:bg-vermilion/25'
                    : 'bg-stone-300/80 hover:bg-vermilion/15'
                }`}
                title={`${String.fromCharCode(65 + c)}${4 - r}`}
              >
                {hasBishop && <span className="drop-shadow text-gold">♗</span>}
                {hasRook && <span className="drop-shadow text-cobalt">♖</span>}
                {legal && !hasBishop && (
                  <span className="h-2.5 w-2.5 rounded-full bg-sage shadow-sm" />
                )}
                <span className="pointer-events-none absolute bottom-0.5 right-1 font-mono text-[8.5px] opacity-45">
                  {String.fromCharCode(65 + c)}
                  {4 - r}
                </span>
              </button>
            );
          })}
        </div>

        <div
          className={`w-full max-w-[300px] rounded-xl border px-3 py-2 text-center text-[11.5px] font-medium leading-snug ${
            feedback.ok
              ? 'border-sage/40 bg-sage/10 text-ink'
              : 'border-vermilion/45 bg-vermilion/10 text-vermilion'
          }`}
        >
          {feedback.text}
        </div>
      </div>

      {/* Right: Concrete Chess -> Mathematics Formal System Dictionary */}
      <div className="md:col-span-6 space-y-2.5">
        <div className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-gold">
          Chess ⇄ Formal Mathematics Mapping
        </div>
        {[
          { left: '♗ ♖ Pieces', right: 'Symbols (0, 1, +, →)', tone: 'cobalt' },
          { left: 'Starting Setup', right: 'Axioms (Given truths)', tone: 'gold' },
          { left: 'Green Diagonal Rule', right: 'Rule of Inference (A, A→B ⊢ B)', tone: 'sage' },
          { left: 'Legal Board State', right: 'Proven Theorem', tone: 'sage' },
        ].map((row) => (
          <div
            key={row.left}
            className="flex items-center justify-between gap-2 rounded-xl border border-rule bg-paper/80 px-3.5 py-2.5 text-xs"
          >
            <span className="font-semibold text-ink">{row.left}</span>
            <span className="font-mono text-gold font-bold">→</span>
            <span
              className={`font-semibold text-right ${
                row.tone === 'cobalt'
                  ? 'text-cobalt'
                  : row.tone === 'gold'
                  ? 'text-gold'
                  : 'text-sage'
              }`}
            >
              {row.right}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

/* ============================================================================
   4. GUIDE EXPLORABLE 3: GÖDEL'S TRUTH VS PROVABILITY INTERACTIVE MAP (LESSON 1)
   ============================================================================ */
export const GodelTruthMapExplorable: React.FC<SimpleExplorableProps> = ({ isDark }) => {
  const [triedProve, setTriedProve] = useState(false);
  const ink = isDark ? '#f4f2ec' : '#18181b';
  const muted = isDark ? '#9ca3af' : '#52525b';
  const cardBg = isDark ? '#141824' : '#ffffff';

  return (
    <div className="flex h-full w-full flex-col items-center justify-between p-3 sm:p-4 select-none">
      <svg viewBox="0 0 540 270" className="w-full h-auto flex-1 max-w-[540px]">
        {/* Outer Circle: ALL MATHEMATICAL TRUTHS */}
        <ellipse
          cx="270"
          cy="138"
          rx="246"
          ry="118"
          fill={isDark ? 'rgba(240,180,68,0.08)' : 'rgba(240,180,68,0.11)'}
          stroke="#f0b444"
          strokeWidth="2.2"
          strokeDasharray="6 4"
        />
        <text x="270" y="40" textAnchor="middle" fill="#f0b444" fontSize="11.5" fontFamily="monospace" fontWeight="700">
          ALL MATHEMATICAL TRUTHS
        </text>

        {/* Inner Box: PROVABLE INSIDE YOUR FORMAL SYSTEM */}
        <rect
          x="52"
          y="64"
          width="255"
          height="156"
          rx="18"
          fill={isDark ? 'rgba(92,148,255,0.12)' : 'rgba(37,99,235,0.09)'}
          stroke="#5c94ff"
          strokeWidth="2"
        />
        <text x="179" y="86" textAnchor="middle" fill="#5c94ff" fontSize="10.5" fontFamily="monospace" fontWeight="700">
          PROVABLE BY YOUR RULES
        </text>

        {/* Proven Theorem Pills inside the Vault */}
        {[
          { x: 74, y: 102, txt: '✓ 2 + 2 = 4' },
          { x: 186, y: 102, txt: '✓ a² + b² = c²' },
          { x: 74, y: 142, txt: '✓ ∞ Prime Numbers' },
          { x: 192, y: 142, txt: '✓ A, A→B ⊢ B' },
        ].map((t) => (
          <g key={t.txt}>
            <rect x={t.x} y={t.y} width="102" height="28" rx="8" fill={cardBg} stroke="rgba(52,211,168,0.55)" />
            <text x={t.x + 51} y={t.y + 18} textAnchor="middle" fill="#34d3a8" fontSize="10" fontWeight="700">
              {t.txt}
            </text>
          </g>
        ))}

        {/* Axioms Origin */}
        <rect x="122" y="182" width="114" height="26" rx="13" fill="rgba(92,148,255,0.22)" stroke="#5c94ff" />
        <text x="179" y="199" textAnchor="middle" fill={ink} fontSize="10.5" fontWeight="700">
          Axioms Engine
        </text>

        {/* Proof Beam Attempt (when user clicks Try to Prove G!) */}
        {triedProve && (
          <g>
            <line
              x1="308"
              y1="142"
              x2="352"
              y2="142"
              stroke="#ff5c42"
              strokeWidth="3"
              strokeDasharray="5 3"
            />
            <line x1="354" y1="112" x2="354" y2="172" stroke="#ff5c42" strokeWidth="3" strokeLinecap="round" />
            <text x="332" y="132" textAnchor="middle" fill="#ff5c42" fontSize="9.5" fontWeight="700">
              BLOCKED!
            </text>
          </g>
        )}

        {/* Gödel's Unprovable True Statement G — OUTSIDE Vault, INSIDE Truth! */}
        <g>
          <rect
            x="366"
            y="88"
            width="132"
            height="108"
            rx="16"
            fill={isDark ? 'rgba(255,92,66,0.14)' : 'rgba(224,60,31,0.1)'}
            stroke="#ff5c42"
            strokeWidth="2.2"
          />
          <circle cx="432" cy="112" r="14" fill="#ff5c42" />
          <text x="432" y="117" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="800" fontFamily="monospace">
            G
          </text>
          <text x="432" y="142" textAnchor="middle" fill={ink} fontSize="10.5" fontWeight="700">
            “This statement
          </text>
          <text x="432" y="156" textAnchor="middle" fill={ink} fontSize="10.5" fontWeight="700">
            has NO proof”
          </text>
          <text x="432" y="179" textAnchor="middle" fill="#f0b444" fontSize="9.5" fontWeight="700">
            TRUE · UNPROVABLE
          </text>
        </g>

        <text x="270" y="242" textAnchor="middle" fill={muted} fontSize="10">
          Consistent rules can never reach G without contradicting themselves.
        </text>
      </svg>

      {/* Interactive Trigger */}
      <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
        <button
          onClick={() => {
            playSoftClick(triedProve ? 0 : -3);
            setTriedProve((v) => !v);
          }}
          className={`rounded-full px-4 py-1.5 font-sans text-xs font-bold transition ${
            triedProve
              ? 'border border-vermilion/50 bg-vermilion/15 text-vermilion'
              : 'bg-gold text-stone-950 hover:brightness-110'
          }`}
        >
          {triedProve ? 'Reset Paradox Test' : 'Try to Prove G Inside the Vault →'}
        </button>
        {triedProve && (
          <span className="text-[11px] font-medium text-body text-center">
            If the vault proved <strong className="text-ink">G</strong>, it would prove a false statement — breaking consistency!
          </span>
        )}
      </div>
    </div>
  );
};
