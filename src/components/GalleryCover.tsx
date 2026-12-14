import React from 'react';
import { ArrowDown, ArrowRight, BookOpen, CheckCircle2, ExternalLink, Sparkles } from 'lucide-react';
import { ALL_ACTS } from '../data/acts';
import { DEFAULT_INTERACTIVE_STATE } from '../three/gebSceneUtils';
import { Interactive3DCanvas } from '../three/Interactive3DCanvas';

interface GalleryCoverProps {
  isDark: boolean;
  completedActIds: Set<string>;
  onSelectAct: (actId: string) => void;
  onOpenIntro: () => void;
  onOpenLogic: () => void;
}

const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'];

const SHORT_CARD_TITLES = [
  'The Impossible Word Game',
  'How Scratches Come Alive',
  'Worlds Inside Worlds',
  'The Shattering Phonograph',
  'Logic Into Spy Numbers',
  'Quines, DNA & Gödel',
  'Aunt Hillary’s Ant Colony',
  'BlooP, FlooP & Self “I”',
];

export const GalleryCover: React.FC<GalleryCoverProps> = ({
  isDark,
  completedActIds,
  onSelectAct,
  onOpenIntro,
  onOpenLogic,
}) => {
  const nextAct = ALL_ACTS.find((a) => !completedActIds.has(a.id)) ?? ALL_ACTS[0];

  return (
    <div className="relative flex flex-1 flex-col lg:min-h-0 lg:overflow-hidden">
      {/* CLEAN 2-COLUMN HERO STAGE (Unobstructed text left + Full 3D Möbius right on Desktop!) */}
      <div className="grid flex-1 grid-cols-1 items-center lg:min-h-0 lg:grid-cols-12">
        {/* Left Hero Typography */}
        <div className="order-2 lg:order-1 lg:col-span-5 flex flex-col justify-center px-5 pb-6 pt-2 sm:px-10 lg:py-6 lg:pl-12 lg:pr-4">
          <div className="max-w-lg space-y-4">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-gold/40 bg-card px-3 py-1 font-sans text-[11px] font-semibold tracking-wide text-gold">
              <Sparkles className="h-3.5 w-3.5 shrink-0" />
              <span>MIT OCW · 8 Interactive 3D Stories</span>
            </div>

            <h1 className="font-display text-4xl font-semibold leading-[1.06] tracking-[-0.02em] text-ink sm:text-5xl xl:text-[54px]">
              Gödel, Escher, <span className="italic text-gold">Bach</span>
            </h1>

            <p className="text-sm sm:text-[15px] leading-[1.68] text-body">
              Learn the world’s wildest book with zero math prerequisites — through{' '}
              <strong className="text-ink font-semibold">
                Achilles &amp; Tortoise dialogues, interactive 3D paradoxes, and live Bach canons
              </strong>
              .
            </p>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <button
                onClick={onOpenIntro}
                className="inline-flex items-center gap-2 rounded-full bg-gold px-5 py-2.5 font-sans text-xs sm:text-sm font-bold text-stone-950 shadow-float hover:brightness-110 transition"
              >
                <BookOpen className="h-4 w-4" />
                <span>Start Here: Beginner’s Intro</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                onClick={onOpenLogic}
                className="inline-flex items-center gap-1.5 rounded-full border border-gold/50 bg-gold/12 px-4 py-2.5 font-sans text-xs sm:text-sm font-semibold text-gold hover:bg-gold/20 transition"
              >
                <span>Lesson 1: Logic</span>
              </button>

              <button
                onClick={() => onSelectAct(nextAct.id)}
                className="inline-flex items-center gap-1.5 rounded-full border border-rule-strong bg-card px-4 py-2.5 font-sans text-xs font-semibold text-ink hover:border-gold transition"
              >
                <span>
                  {completedActIds.size === 0
                    ? 'Jump to Act I'
                    : `Continue Act ${ROMAN[nextAct.actNumber - 1]}`}
                </span>
              </button>

              <a
                href="https://www.youtube.com/playlist?list=PLdcw5wvaQEomvQjXjBo3L7cEqZ8xNECyA"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-rule-strong bg-card px-3.5 py-2.5 font-sans text-xs font-semibold text-whisper hover:text-ink hover:border-gold transition"
              >
                <span>MIT Playlist</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className="flex items-center gap-1.5 text-[11px] font-medium text-whisper lg:hidden pt-1">
              <ArrowDown className="h-3.5 w-3.5 text-gold" />
              <span>Scroll down to explore all 8 Acts</span>
            </div>
          </div>
        </div>

        {/* Right 3D Golden Möbius Sculpture (Zero overlap with text!) */}
        <div className="order-1 lg:order-2 lg:col-span-7 relative h-[250px] sm:h-[320px] lg:h-full w-full">
          <Interactive3DCanvas
            worldKey="hero-braid"
            interactiveState={DEFAULT_INTERACTIVE_STATE}
            isDark={isDark}
            hideHud
          />
          <div className="pointer-events-none absolute bottom-3 right-4 hidden sm:block rounded-full border border-rule bg-card/85 px-3 py-1 font-sans text-[10.5px] font-medium text-whisper backdrop-blur-md">
            Drag to orbit · 3D Strange Loop
          </div>
        </div>
      </div>

      {/* BOTTOM 8-ACT EXHIBITION STRIP (Zero ellipsis truncation on Desktop & Mobile!) */}
      <div className="relative z-10 shrink-0 border-t border-rule bg-cream/90 px-4 py-3.5 backdrop-blur-xl sm:px-8">
        <div className="mb-2 flex items-center justify-between font-sans text-[11px] font-semibold uppercase tracking-wider text-whisper">
          <span>Choose Any Act to Enter Its 3D World</span>
          <span className="hidden lg:inline">8 Interactive Chapters</span>
        </div>

        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-8">
          {ALL_ACTS.map((act, idx) => {
            const done = completedActIds.has(act.id);
            return (
              <button
                key={act.id}
                onClick={() => onSelectAct(act.id)}
                className="group flex flex-col justify-between rounded-xl border border-rule bg-card p-2.5 text-left transition hover:-translate-y-0.5 hover:border-gold hover:shadow-float"
              >
                <div className="flex items-center justify-between font-mono text-[10px]">
                  <span className="font-bold text-gold">ACT {ROMAN[idx]}</span>
                  {done ? (
                    <CheckCircle2 className="h-3.5 w-3.5 text-sage" />
                  ) : (
                    <span className="text-whisper">{act.strand}</span>
                  )}
                </div>
                <div className="mt-1.5 font-sans text-[11.5px] font-semibold leading-snug text-ink group-hover:text-gold transition">
                  {SHORT_CARD_TITLES[idx] ?? act.title}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
