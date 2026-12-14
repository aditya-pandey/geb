import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Compass, ExternalLink, Music, Sparkles } from 'lucide-react';
import { ALL_ACTS } from '../data/acts';
import { BraidStrand, GEBAct } from '../types/story';
import { MobiusLoop3D } from './visuals/MobiusLoop3D';

interface JourneyMapProps {
  isDark: boolean;
  completedActIds: Set<string>;
  onSelectAct: (actId: string) => void;
}

const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'];

const STRAND_PILL: Record<BraidStrand, string> = {
  BACH: 'border-cobalt/35 bg-cobalt/10 text-cobalt',
  ESCHER: 'border-sage/35 bg-sage/10 text-sage',
  GÖDEL: 'border-vermilion/35 bg-vermilion/10 text-vermilion',
  BRAID: 'border-gold/40 bg-gold/12 text-gold',
};

const CARD_TOP_BAR: Record<GEBAct['color'], string> = {
  gold: 'bg-gold',
  cobalt: 'bg-cobalt',
  vermilion: 'bg-vermilion',
  sage: 'bg-sage',
};

export const JourneyMap: React.FC<JourneyMapProps> = ({
  isDark,
  completedActIds,
  onSelectAct,
}) => {
  const [filter, setFilter] = useState<'ALL' | BraidStrand>('ALL');

  const visibleActs =
    filter === 'ALL' ? ALL_ACTS : ALL_ACTS.filter((a) => a.strand === filter);

  const firstUnfinished =
    ALL_ACTS.find((a) => !completedActIds.has(a.id)) ?? ALL_ACTS[0];

  return (
    <main className="mx-auto max-w-6xl px-5 pb-20 pt-8 sm:px-8">
      {/* ================= EDITORIAL MUSEUM HERO ================= */}
      <section className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 pb-12 border-b border-rule">
        <div className="lg:col-span-7 space-y-5">
          <div className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-3.5 py-1 text-xs font-mono font-semibold text-gold">
            <Sparkles className="h-3.5 w-3.5" />
            <span>MIT OpenCourseWare · Beginner Visual Storybook</span>
          </div>

          <h1 className="font-serif text-4xl font-bold leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-[54px]">
            The Eternal{' '}
            <span className="italic text-gold">Golden Braid</span>
          </h1>

          <p className="text-base sm:text-lg leading-relaxed text-body max-w-xl">
            No math prerequisites. No intimidating jargon. Just{' '}
            <strong className="text-ink">Achilles, a clever Tortoise, playable puzzles, live Bach music, and 3D paradoxes</strong>{' '}
            guiding you gently from a 4-letter word game all the way to{' '}
            <strong className="text-ink">Gödel’s Incompleteness Theorem</strong> and the mystery of
            human consciousness.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              onClick={() => onSelectAct(firstUnfinished.id)}
              className="inline-flex items-center gap-2.5 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-paper shadow-float hover:opacity-90 transition"
            >
              <span>
                {completedActIds.size === 0
                  ? 'Begin Act I: The Impossible Word Game'
                  : `Continue Act ${ROMAN[firstUnfinished.actNumber - 1]}: ${firstUnfinished.title.slice(0, 26)}…`}
              </span>
              <ArrowRight className="h-4 w-4" />
            </button>

            <a
              href="https://www.youtube.com/playlist?list=PLdcw5wvaQEomvQjXjBo3L7cEqZ8xNECyA"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-rule-strong bg-card px-4 py-3 text-xs font-semibold text-body hover:text-ink transition"
            >
              <span>Watch MIT YouTube Playlist</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-5 pt-2 text-xs text-whisper font-mono">
            <span>8 Illustrated Acts</span>
            <span>·</span>
            <span>8 Playable Interactive Toys</span>
            <span>·</span>
            <span>Live Web Audio Bach Canons</span>
          </div>
        </div>

        {/* Interactive 3D Golden Möbius Sculpture Hero Showcase */}
        <div className="lg:col-span-5">
          <div className="relative rounded-3xl border border-rule bg-card/85 p-3 shadow-book overflow-hidden">
            <div className="flex items-center justify-between px-3 pt-2 pb-1">
              <span className="font-serif italic text-xs text-whisper">
                Fig. 0 — A Strange Loop in 3D Space
              </span>
              <span className="rounded-full border border-gold/30 bg-gold/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-gold">
                Interactive 3D
              </span>
            </div>
            <MobiusLoop3D isDark={isDark} heightClass="h-[300px]" compact />
          </div>
        </div>
      </section>

      {/* ================= THREE STRANDS INTRO ================= */}
      <section className="py-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-rule bg-card p-5 shadow-sm">
          <div className="flex items-center gap-2 font-mono text-xs font-bold text-cobalt">
            <Music className="h-4 w-4" />
            <span>BACH · MUSIC</span>
          </div>
          <h3 className="mt-2 font-serif text-lg font-bold text-ink">Canons & Mirrors</h3>
          <p className="mt-1 text-xs leading-relaxed text-body">
            Hear musical lines that rise forever in pitch or weave backwards into themselves like
            echoing palindromes.
          </p>
        </div>

        <div className="rounded-2xl border border-rule bg-card p-5 shadow-sm">
          <div className="flex items-center gap-2 font-mono text-xs font-bold text-sage">
            <Compass className="h-4 w-4" />
            <span>ESCHER · ART</span>
          </div>
          <h3 className="mt-2 font-serif text-lg font-bold text-ink">Worlds Inside Worlds</h3>
          <p className="mt-1 text-xs leading-relaxed text-body">
            Flip background into foreground, climb inside a painting’s nested stack, and watch
            mindless ants form a thinking mind.
          </p>
        </div>

        <div className="rounded-2xl border border-rule bg-card p-5 shadow-sm">
          <div className="flex items-center gap-2 font-mono text-xs font-bold text-vermilion">
            <Sparkles className="h-4 w-4" />
            <span>GÖDEL · LOGIC</span>
          </div>
          <h3 className="mt-2 font-serif text-lg font-bold text-ink">Truth Beyond Rules</h3>
          <p className="mt-1 text-xs leading-relaxed text-body">
            Watch dead symbols come alive, turn logic into spy-code integers, and see why no
            rulebook can ever capture all of truth.
          </p>
        </div>
      </section>

      {/* ================= 8-ACT JOURNEY MAP ================= */}
      <section className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="font-mono text-xs uppercase tracking-widest text-gold font-semibold">
              The 8-Act Reading & Play Map
            </div>
            <h2 className="mt-1 font-serif text-2xl font-bold text-ink sm:text-3xl">
              Follow the Golden Braid, One Story at a Time
            </h2>
          </div>

          {/* Strand Filter Pills */}
          <div className="flex flex-wrap gap-1.5">
            {(['ALL', 'BRAID', 'BACH', 'ESCHER', 'GÖDEL'] as const).map((st) => (
              <button
                key={st}
                onClick={() => setFilter(st)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-mono font-semibold transition ${
                  filter === st
                    ? 'bg-ink text-paper'
                    : 'border border-rule bg-card text-body hover:border-rule-strong'
                }`}
              >
                {st === 'ALL' ? 'All 8 Acts' : st}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {visibleActs.map((act) => {
            const done = completedActIds.has(act.id);
            return (
              <button
                key={act.id}
                onClick={() => onSelectAct(act.id)}
                className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-rule bg-card p-6 text-left shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-rule-strong hover:shadow-book"
              >
                {/* Top jewel accent bar */}
                <div className={`absolute inset-x-0 top-0 h-1.5 ${CARD_TOP_BAR[act.color]}`} />

                <div className="space-y-3 pt-1">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="font-serif text-sm font-bold text-ink">
                        Act {ROMAN[act.actNumber - 1]}
                      </span>
                      <span className="font-mono text-[11px] text-whisper">
                        · {act.lectureLabel} ({act.duration})
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      {done && <CheckCircle2 className="h-4 w-4 text-sage" />}
                      <span
                        className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-bold ${
                          STRAND_PILL[act.strand]
                        }`}
                      >
                        {act.strand}
                      </span>
                    </div>
                  </div>

                  <h3 className="font-serif text-xl font-bold leading-snug text-ink group-hover:text-gold transition">
                    {act.title}
                  </h3>

                  <p className="text-sm leading-relaxed text-body">{act.plainHook}</p>
                </div>

                <div className="mt-5 flex items-center justify-between gap-3 border-t border-rule pt-4">
                  <div className="min-w-0">
                    <div className="font-mono text-[10px] uppercase tracking-wider text-whisper">
                      Interactive Playground Inside
                    </div>
                    <div className="truncate text-xs font-semibold text-ink mt-0.5">
                      {act.toyName}
                    </div>
                  </div>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-rule bg-paper text-ink transition group-hover:bg-ink group-hover:text-paper">
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </main>
  );
};
