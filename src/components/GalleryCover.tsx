import React from 'react';
import { ArrowRight, CheckCircle2, ExternalLink, Sparkles } from 'lucide-react';
import { ALL_ACTS } from '../data/acts';
import { DEFAULT_INTERACTIVE_STATE } from '../three/gebSceneUtils';
import { Interactive3DCanvas } from '../three/Interactive3DCanvas';

interface GalleryCoverProps {
  isDark: boolean;
  completedActIds: Set<string>;
  onSelectAct: (actId: string) => void;
}

const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'];

export const GalleryCover: React.FC<GalleryCoverProps> = ({
  isDark,
  completedActIds,
  onSelectAct,
}) => {
  const nextAct = ALL_ACTS.find((a) => !completedActIds.has(a.id)) ?? ALL_ACTS[0];

  return (
    <div className="relative flex flex-1 flex-col lg:min-h-0 lg:overflow-hidden">
      {/* FULL-BLEED INTERACTIVE 3D GOLDEN BRAID CANVAS */}
      <div className="relative h-[320px] w-full shrink-0 lg:absolute lg:inset-0 lg:h-auto">
        <Interactive3DCanvas
          worldKey="hero-braid"
          interactiveState={DEFAULT_INTERACTIVE_STATE}
          isDark={isDark}
          hideHud
        />
      </div>

      {/* Subtle directional vignette on desktop so display title pops cleanly over 3D space */}
      <div className="pointer-events-none hidden lg:block absolute inset-0 bg-gradient-to-r from-paper/90 via-paper/45 to-transparent sm:via-paper/30" />

      {/* HERO TYPOGRAPHY */}
      <div className="pointer-events-none relative z-10 flex flex-1 items-center px-5 py-6 sm:px-10 lg:px-14 lg:py-0">
        <div className="pointer-events-auto max-w-xl space-y-5">
          <div className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-card/80 px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-gold backdrop-blur-md">
            <Sparkles className="h-3.5 w-3.5" />
            <span>MIT OCW · 8 Interactive 3D Visual Stories</span>
          </div>

          <h1 className="font-display text-5xl font-semibold leading-[1.04] tracking-[-0.025em] text-ink sm:text-6xl">
            Gödel, Escher,{' '}
            <span className="italic text-gold">Bach</span>
          </h1>

          <p className="max-w-md text-sm sm:text-[15.5px] leading-relaxed text-body">
            Learn the world’s wildest book from zero prerequisites — through{' '}
            <strong className="text-ink">
              Achilles &amp; Tortoise stories, real 3D paradox sculptures, live Bach canons, and
              hands-on worlds
            </strong>{' '}
            with zero endless scrolling.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              onClick={() => onSelectAct(nextAct.id)}
              className="inline-flex items-center gap-2.5 rounded-full bg-gold px-6 py-3 font-display text-sm font-bold tracking-tight text-stone-950 shadow-float hover:brightness-110 transition"
            >
              <span>
                {completedActIds.size === 0
                  ? 'Enter Act I · The MU-Puzzle'
                  : `Continue Act ${ROMAN[nextAct.actNumber - 1]}`}
              </span>
              <ArrowRight className="h-4 w-4" />
            </button>

            <a
              href="https://www.youtube.com/playlist?list=PLdcw5wvaQEomvQjXjBo3L7cEqZ8xNECyA"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-rule-strong bg-card/80 px-4 py-3 font-mono text-xs font-bold text-ink backdrop-blur-md hover:border-gold transition"
            >
              <span>MIT Playlist</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>

      {/* BOTTOM HORIZONTAL 8-ACT EXHIBITION FILMSTRIP DOCK (ALL 8 ACTS VISIBLE AT ONCE!) */}
      <div className="relative z-10 border-t border-rule bg-paper/82 px-5 py-3.5 backdrop-blur-xl sm:px-8">
        <div className="mb-2 flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-whisper">
          <span>Select Any Act to Enter Its 3D World</span>
          <span className="hidden sm:inline">Drag 3D Sculpture Above to Orbit</span>
        </div>

        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-8">
          {ALL_ACTS.map((act, idx) => {
            const done = completedActIds.has(act.id);
            return (
              <button
                key={act.id}
                onClick={() => onSelectAct(act.id)}
                className="group flex flex-col justify-between rounded-xl border border-rule bg-card/85 p-2.5 text-left transition hover:-translate-y-0.5 hover:border-gold hover:shadow-float"
              >
                <div className="flex items-center justify-between font-mono text-[10px]">
                  <span className="font-bold text-gold">ACT {ROMAN[idx]}</span>
                  {done ? (
                    <CheckCircle2 className="h-3.5 w-3.5 text-sage" />
                  ) : (
                    <span className="text-whisper">{act.strand}</span>
                  )}
                </div>
                <div className="mt-1.5 line-clamp-2 font-sans text-xs font-semibold leading-snug text-ink group-hover:text-gold transition">
                  {act.title}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
