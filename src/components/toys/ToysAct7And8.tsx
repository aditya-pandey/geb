import React, { useEffect, useRef, useState } from 'react';
import { Bug, Cpu, Infinity as InfinityIcon, Play, RotateCcw, Sparkles } from 'lucide-react';
import { MobiusLoop3D } from '../visuals/MobiusLoop3D';
import { playSoftClick } from '../../utils/bachSynth';

/* ============================================================================
   ACT 7 TOY: AUNT HILLARY'S LIVING ANT COLONY + 3D GOLDEN MÖBIUS LOOP
   ============================================================================ */
const HILLARY_THOUGHTS = [
  '“Oh! A lovely visitor! Would you care to discuss Bach’s fugues?”',
  '“Individual ants? Never met one! I only feel shimmering waves of ideas!”',
  '“Notice how my thoughts steer my ants while my ants create my thoughts!”',
  '“Touch my nest again — watch a fresh Active Symbol ripple across my mind!”',
];

export const AntColonyLoopToy: React.FC<{ isDark: boolean }> = ({ isDark }) => {
  const [tab, setTab] = useState<'ants' | 'mobius'>('ants');
  const [zoomMacro, setZoomMacro] = useState(55); // 0 = pure micro ants, 100 = macro holistic Active Symbols
  const [thoughtIdx, setThoughtIdx] = useState(0);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const attractorRef = useRef<{ x: number; y: number; life: number }>({ x: 220, y: 120, life: 0 });
  const zoomRef = useRef(zoomMacro);

  useEffect(() => {
    zoomRef.current = zoomMacro;
  }, [zoomMacro]);

  useEffect(() => {
    if (tab !== 'ants') return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d')!;
    const W = 440;
    const H = 240;
    canvas.width = W;
    canvas.height = H;

    // 90 autonomous simple ants following local circular/attractor trails
    const ants = Array.from({ length: 90 }, (_, i) => ({
      x: Math.random() * W,
      y: Math.random() * H,
      angle: (i / 90) * Math.PI * 2,
      speed: 1.0 + Math.random() * 0.85,
      team: i % 3,
    }));

    const hubs = [
      { x: 110, y: 120, label: 'TEAM: BACH', col: '#2563eb' },
      { x: 220, y: 120, label: 'SYMBOL: CURIOUS', col: '#d97706' },
      { x: 330, y: 120, label: 'TEAM: HELLO', col: '#0f766e' },
    ];

    let raf = 0;
    const loop = () => {
      raf = requestAnimationFrame(loop);
      const macro = zoomRef.current / 100;

      // Soft warm trail fade
      ctx.fillStyle = isDark ? 'rgba(24, 21, 18, 0.24)' : 'rgba(255, 253, 249, 0.24)';
      ctx.fillRect(0, 0, W, H);

      const att = attractorRef.current;
      if (att.life > 0) att.life -= 1;

      // Draw holistic glowing Active Symbol halos when zoomed OUT!
      if (macro > 0.2) {
        hubs.forEach((hb, idx) => {
          const pulse = 36 + Math.sin(performance.now() * 0.003 + idx) * 6;
          const grad = ctx.createRadialGradient(hb.x, hb.y, 4, hb.x, hb.y, pulse * 1.45);
          grad.addColorStop(0, `${hb.col}${Math.round(macro * 75).toString(16).padStart(2, '0')}`);
          grad.addColorStop(1, 'transparent');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(hb.x, hb.y, pulse * 1.45, 0, Math.PI * 2);
          ctx.fill();

          if (macro > 0.45) {
            ctx.font = '700 10px "IBM Plex Mono", monospace';
            ctx.fillStyle = isDark ? `rgba(247,241,229,${macro})` : `rgba(27,25,23,${macro})`;
            ctx.textAlign = 'center';
            ctx.fillText(hb.label, hb.x, hb.y + pulse + 12);
          }
        });

        // Connect emergent active symbols with shimmering synaptic arcs
        ctx.strokeStyle = isDark
          ? `rgba(245, 158, 11, ${macro * 0.35})`
          : `rgba(194, 120, 3, ${macro * 0.35})`;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(hubs[0].x, hubs[0].y);
        ctx.quadraticCurveTo(165, 55, hubs[1].x, hubs[1].y);
        ctx.quadraticCurveTo(275, 185, hubs[2].x, hubs[2].y);
        ctx.stroke();
      }

      // Draw stimulus ripple on click
      if (att.life > 0) {
        ctx.strokeStyle = `rgba(217, 56, 41, ${att.life / 80})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(att.x, att.y, (80 - att.life) * 0.9, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Move and render individual mindless ants
      ants.forEach((a) => {
        const target = att.life > 0 ? att : hubs[a.team];
        const dx = target.x - a.x;
        const dy = target.y - a.y;
        const desired = Math.atan2(dy, dx) + 0.65; // gentle orbit around pheromone hub
        const diff = Math.atan2(Math.sin(desired - a.angle), Math.cos(desired - a.angle));
        a.angle += diff * 0.06 + (Math.random() - 0.5) * 0.35;
        a.x = (a.x + Math.cos(a.angle) * a.speed + W) % W;
        a.y = (a.y + Math.sin(a.angle) * a.speed + H) % H;

        // Ants fade slightly as you zoom out to the holistic mind view
        const antAlpha = Math.max(0.28, 1 - macro * 0.6);
        ctx.fillStyle = isDark
          ? `rgba(235, 224, 205, ${antAlpha})`
          : `rgba(41, 37, 36, ${antAlpha})`;
        ctx.beginPath();
        ctx.arc(a.x, a.y, macro < 0.35 ? 2.6 : 1.9, 0, Math.PI * 2);
        ctx.fill();
      });
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [tab, isDark]);

  const handleDropSignal = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 440;
    const y = ((e.clientY - rect.top) / rect.height) * 240;
    attractorRef.current = { x, y, life: 80 };
    playSoftClick(5);
    setThoughtIdx((i) => (i + 1) % HILLARY_THOUGHTS.length);
  };

  return (
    <div className="space-y-4">
      <div className="flex gap-1.5 rounded-full border border-rule bg-paper p-1">
        <button
          onClick={() => setTab('ants')}
          className={`flex-1 rounded-full py-1.5 text-xs font-semibold transition ${
            tab === 'ants' ? 'bg-card text-ink shadow-sm' : 'text-whisper hover:text-ink'
          }`}
        >
          1. Aunt Hillary’s Ant Colony
        </button>
        <button
          onClick={() => setTab('mobius')}
          className={`flex-1 rounded-full py-1.5 text-xs font-semibold transition ${
            tab === 'mobius' ? 'bg-card text-ink shadow-sm' : 'text-whisper hover:text-ink'
          }`}
        >
          2. 3D Golden Strange Loop
        </button>
      </div>

      {tab === 'ants' ? (
        <div className="rounded-2xl border border-rule bg-paper/90 p-5 space-y-4">
          <div>
            <div className="flex items-center justify-between text-xs font-semibold mb-1.5">
              <span className="inline-flex items-center gap-1 text-body">
                <Bug className="h-3.5 w-3.5 text-gold" /> Zoom IN: Blind Ants (Neurons)
              </span>
              <span className="text-sage">Zoom OUT: Aunt Hillary’s Mind</span>
            </div>
            <input
              type="range"
              min={0}
              max={100}
              value={zoomMacro}
              onChange={(e) => setZoomMacro(Number(e.target.value))}
              className="w-full accent-teal-700"
            />
          </div>

          <div className="overflow-hidden rounded-xl border border-rule bg-card">
            <canvas
              ref={canvasRef}
              onClick={handleDropSignal}
              className="w-full h-[225px] cursor-pointer block"
              title="Click anywhere to send a pheromone signal to Aunt Hillary!"
            />
          </div>

          <div className="rounded-xl border border-sage/35 bg-sage/8 p-3.5 text-xs leading-relaxed">
            {zoomMacro < 30 ? (
              <span className="text-body">
                <strong className="text-ink">Reductionist Microscope View:</strong> Zero words,
                zero intelligence—just 90 individual ants blindly following nearby trails! Slide
                right to zoom out!
              </span>
            ) : (
              <span className="text-ink font-serif italic text-sm">
                <strong className="not-italic font-sans text-xs text-sage mr-1.5">
                  Aunt Hillary says:
                </strong>
                {HILLARY_THOUGHTS[thoughtIdx]}
              </span>
            )}
          </div>
          <div className="text-center font-mono text-[10px] text-whisper">
            Tip: Click anywhere inside the ant colony to drop a new stimulus!
          </div>
        </div>
      ) : (
        <div className="rounded-2xl border border-rule bg-paper/90 p-4 space-y-3">
          <MobiusLoop3D isDark={isDark} heightClass="h-[310px]" />
          <p className="text-xs leading-relaxed text-body px-1">
            Watch the crimson orb travel continuously along the golden strip: it visits BOTH
            apparent "sides" without ever crossing the cobalt edge, returning right where it began
            after 4π — a physical 3D Strange Loop!
          </p>
        </div>
      )}
    </div>
  );
};

/* ============================================================================
   ACT 8 TOY: BLOOP vs. FLOOP MACHINE & VIDEO-FEEDBACK CONSCIOUSNESS MIRROR ("I")
   ============================================================================ */
export const BloopConsciousnessToy: React.FC<{ isDark: boolean }> = ({ isDark }) => {
  const [tab, setTab] = useState<'bloop' | 'mirror'>('bloop');

  // BlooP vs FlooP runner
  const [lang, setLang] = useState<'bloop' | 'floop-good' | 'floop-inf'>('bloop');
  const [stepCount, setStepCount] = useState(0);
  const [running, setRunning] = useState(false);
  const [status, setStatus] = useState('Ready to run!');

  // Consciousness Feedback Mirror
  const [depth, setDepth] = useState(9);
  const [twist, setTwist] = useState(14);
  const mirrorRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setStepCount((s) => {
        const next = s + 1;
        if (lang === 'bloop' && next >= 12) {
          setRunning(false);
          setStatus('✅ HALTED GUARANTEED at Ceiling = 12! (Computed 2¹² = 4,096)');
          playSoftClick(9);
          return 12;
        }
        if (lang === 'floop-good' && next >= 18) {
          setRunning(false);
          setStatus('✅ HALTED! Found first Goldbach pair (100 = 3 + 97) after open search!');
          playSoftClick(7);
          return 18;
        }
        if (lang === 'floop-inf' && next >= 40) {
          setStatus('♾️ STILL LOOPING FOREVER! (Searching for an odd number divisible by 2… Halting Problem!)');
          return next;
        }
        return next;
      });
    }, 90);
    return () => window.clearInterval(id);
  }, [running, lang]);

  // Video-Feedback Mirror Canvas ("I" emerging as a luminous self-referential vortex!)
  useEffect(() => {
    if (tab !== 'mirror') return;
    const canvas = mirrorRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d')!;
    const W = 440;
    const H = 250;
    canvas.width = W;
    canvas.height = H;

    let raf = 0;
    const draw = (now: number) => {
      raf = requestAnimationFrame(draw);
      const t = now * 0.001;
      ctx.fillStyle = isDark ? '#14110f' : '#1b1917';
      ctx.fillRect(0, 0, W, H);

      ctx.save();
      ctx.translate(W / 2, H / 2);

      for (let i = 0; i < depth; i++) {
        const frac = i / Math.max(1, depth);
        const scale = Math.pow(0.84, i);
        const angle = (i * twist * Math.PI) / 180 + Math.sin(t * 0.9 + i * 0.2) * 0.04;

        ctx.save();
        ctx.rotate(angle);
        ctx.scale(scale, scale);

        const hue = (38 + i * 18 + t * 14) % 360;
        ctx.strokeStyle = `hsla(${hue}, 82%, ${65 - frac * 15}%, ${0.92 - frac * 0.45})`;
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.roundRect(-145, -88, 290, 176, 18);
        ctx.stroke();

        // Subtle luminous self-symbol "I" crystallizing in the core when feedback depth >= 7!
        if (i === depth - 1 && depth >= 6) {
          ctx.fillStyle = '#fbbf24';
          ctx.font = 'italic 700 44px "Fraunces", Georgia, serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText('“I”', 0, 2);
        }
        ctx.restore();
      }
      ctx.restore();
    };
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, [tab, depth, twist, isDark]);

  return (
    <div className="space-y-4">
      <div className="flex gap-1.5 rounded-full border border-rule bg-paper p-1">
        <button
          onClick={() => setTab('bloop')}
          className={`flex-1 rounded-full py-1.5 text-xs font-semibold transition ${
            tab === 'bloop' ? 'bg-card text-ink shadow-sm' : 'text-whisper hover:text-ink'
          }`}
        >
          1. BlooP vs. FlooP (Halting)
        </button>
        <button
          onClick={() => setTab('mirror')}
          className={`flex-1 rounded-full py-1.5 text-xs font-semibold transition ${
            tab === 'mirror' ? 'bg-card text-ink shadow-sm' : 'text-whisper hover:text-ink'
          }`}
        >
          2. Mirror Self-Loop (“I”)
        </button>
      </div>

      {tab === 'bloop' ? (
        <div className="rounded-2xl border border-rule bg-paper/90 p-5 space-y-4">
          <div className="grid grid-cols-3 gap-2">
            {(
              [
                ['bloop', 'BlooP (Safe)', 'Fixed max = 12'],
                ['floop-good', 'FlooP (Found)', 'Unbounded search'],
                ['floop-inf', 'FlooP (∞ Trap)', 'Never halts!'],
              ] as const
            ).map(([id, title, sub]) => (
              <button
                key={id}
                onClick={() => {
                  setRunning(false);
                  setStepCount(0);
                  setLang(id);
                  setStatus('Press Run Machine to watch the loop execute!');
                }}
                className={`rounded-xl border p-2.5 text-left transition ${
                  lang === id
                    ? 'border-gold bg-gold/12'
                    : 'border-rule bg-card hover:border-rule-strong'
                }`}
              >
                <div className="font-mono text-xs font-bold text-ink">{title}</div>
                <div className="text-[10px] text-whisper">{sub}</div>
              </button>
            ))}
          </div>

          <div className="rounded-xl border border-rule bg-card p-4 space-y-3">
            <div className="flex items-center justify-between font-mono text-xs">
              <span className="inline-flex items-center gap-1.5 text-whisper">
                {lang === 'bloop' ? (
                  <Cpu className="h-4 w-4 text-sage" />
                ) : (
                  <InfinityIcon className="h-4 w-4 text-vermilion" />
                )}
                <span>
                  {lang === 'bloop'
                    ? 'LOOP AT MOST 12 TIMES (Bounded!)'
                    : 'MU-LOOP FOREVER UNTIL FOUND (Free!)'}
                </span>
              </span>
              <span className="font-bold text-ink">Step: {stepCount}</span>
            </div>

            <div className="h-3 w-full overflow-hidden rounded-full bg-wash">
              <div
                className={`h-full transition-all duration-100 ${
                  lang === 'bloop'
                    ? 'bg-sage'
                    : lang === 'floop-good'
                    ? 'bg-cobalt'
                    : 'bg-vermilion'
                }`}
                style={{
                  width: `${
                    lang === 'bloop'
                      ? (stepCount / 12) * 100
                      : lang === 'floop-good'
                      ? (stepCount / 18) * 100
                      : Math.min(100, (stepCount % 40) * 2.5 + 10)
                  }%`,
                }}
              />
            </div>

            <div className="text-xs font-medium text-ink min-h-[20px]">{status}</div>

            <div className="flex gap-2">
              <button
                onClick={() => {
                  setStepCount(0);
                  setStatus('Running loop…');
                  setRunning(true);
                }}
                className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-gold px-4 py-2 text-xs font-bold text-white shadow-sm hover:brightness-110"
              >
                <Play className="h-3.5 w-3.5" /> Run Machine
              </button>
              <button
                onClick={() => {
                  setRunning(false);
                  setStepCount(0);
                  setStatus('Reset!');
                }}
                className="inline-flex items-center gap-1 rounded-xl border border-rule bg-paper px-3 py-2 text-xs font-semibold text-body hover:text-ink"
              >
                <RotateCcw className="h-3.5 w-3.5" /> Stop
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="rounded-2xl border border-rule bg-paper/90 p-5 space-y-4">
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div>
              <div className="flex justify-between font-mono mb-1">
                <span className="text-whisper">Self-Model Depth</span>
                <span className="font-bold text-gold">{depth} reflections</span>
              </div>
              <input
                type="range"
                min={1}
                max={15}
                value={depth}
                onChange={(e) => setDepth(Number(e.target.value))}
                className="w-full accent-amber-600"
              />
            </div>
            <div>
              <div className="flex justify-between font-mono mb-1">
                <span className="text-whisper">Feedback Twist</span>
                <span className="font-bold text-cobalt">{twist}°</span>
              </div>
              <input
                type="range"
                min={-30}
                max={30}
                value={twist}
                onChange={(e) => setTwist(Number(e.target.value))}
                className="w-full accent-blue-600"
              />
            </div>
          </div>

          <div className="overflow-hidden rounded-xl border border-rule shadow-inner">
            <canvas ref={mirrorRef} className="w-full h-[235px] block" />
          </div>

          <div className="flex items-start gap-2 text-xs leading-relaxed text-body">
            <Sparkles className="h-4 w-4 text-gold shrink-0 mt-0.5" />
            <span>
              {depth < 6
                ? 'Low feedback depth (like a simple thermostat): no self-symbol emerges yet. Turn Self-Model Depth past 6!'
                : 'A stable, glowing self-referential vortex ("I") crystallizes out of pure feedback—Hofstadter’s vivid image of human consciousness!'}
            </span>
          </div>
        </div>
      )}
    </div>
  );
};
