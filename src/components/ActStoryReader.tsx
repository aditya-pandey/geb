import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Lightbulb,
  Sparkles,
  Hand,
} from 'lucide-react';
import { ALL_ACTS, getActById } from '../data/acts';
import { DialogueLine } from '../types/story';
import { ToyRouter } from './toys/ToyRouter';
import { playSoftClick } from '../utils/bachSynth';

interface ActStoryReaderProps {
  actId: string;
  isDark: boolean;
  onBackToMap: () => void;
  onSelectAct: (actId: string) => void;
  onCompleteAct: (actId: string) => void;
}

const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'];

const SPEAKER_STYLE: Record<
  DialogueLine['speaker'],
  { badge: string; ring: string; emoji: string }
> = {
  Achilles: { badge: 'bg-gold/15 text-gold border-gold/40', ring: 'border-gold/30', emoji: '🏃' },
  Tortoise: { badge: 'bg-sage/15 text-sage border-sage/40', ring: 'border-sage/30', emoji: '🐢' },
  Crab: { badge: 'bg-vermilion/15 text-vermilion border-vermilion/40', ring: 'border-vermilion/30', emoji: '🦀' },
  Anteater: { badge: 'bg-cobalt/15 text-cobalt border-cobalt/40', ring: 'border-cobalt/30', emoji: '🐜' },
  Genie: { badge: 'bg-purple-500/15 text-purple-600 dark:text-purple-400 border-purple-500/40', ring: 'border-purple-500/30', emoji: '🪔' },
};

export const ActStoryReader: React.FC<ActStoryReaderProps> = ({
  actId,
  isDark,
  onBackToMap,
  onSelectAct,
  onCompleteAct,
}) => {
  const act = getActById(actId);
  const actIdx = ALL_ACTS.findIndex((a) => a.id === act.id);
  const prevAct = actIdx > 0 ? ALL_ACTS[actIdx - 1] : null;
  const nextAct = actIdx < ALL_ACTS.length - 1 ? ALL_ACTS[actIdx + 1] : null;

  const [openDeepDives, setOpenDeepDives] = useState<Record<string, boolean>>({});
  const [riddlePick, setRiddlePick] = useState<number | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setOpenDeepDives({});
    setRiddlePick(null);
  }, [act.id]);

  const toggleDeepDive = (beatId: string) => {
    setOpenDeepDives((prev) => ({ ...prev, [beatId]: !prev[beatId] }));
  };

  const handleRiddlePick = (idx: number) => {
    setRiddlePick(idx);
    playSoftClick(idx === act.riddle.correctIndex ? 9 : -4);
    if (idx === act.riddle.correctIndex) {
      onCompleteAct(act.id);
    }
  };

  return (
    <div className="mx-auto max-w-[1340px] px-5 pb-24 pt-6 sm:px-8">
      {/* ================= FLOATING CHAPTER SUB-NAVIGATION ================= */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-rule pb-4">
        <button
          onClick={onBackToMap}
          className="inline-flex items-center gap-1.5 rounded-full border border-rule bg-card px-3.5 py-1.5 text-xs font-semibold text-body hover:border-rule-strong hover:text-ink transition"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Golden Braid Map</span>
        </button>

        {/* Compact Roman Numeral Act Switcher */}
        <div className="flex items-center gap-1 rounded-full border border-rule bg-card p-1 overflow-x-auto">
          {ALL_ACTS.map((a, i) => (
            <button
              key={a.id}
              onClick={() => onSelectAct(a.id)}
              className={`rounded-full px-2.5 py-1 font-serif text-xs font-bold transition ${
                a.id === act.id
                  ? 'bg-ink text-paper shadow-sm'
                  : 'text-whisper hover:text-ink'
              }`}
              title={`Act ${ROMAN[i]}: ${a.title}`}
            >
              {ROMAN[i]}
            </button>
          ))}
        </div>

        <a
          href={act.videoUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full border border-rule bg-card px-3.5 py-1.5 font-mono text-[11px] font-medium text-body hover:border-gold hover:text-gold transition"
        >
          <span>{act.lectureLabel} Video ({act.duration})</span>
          <ExternalLink className="h-3 w-3" />
        </a>
      </div>

      {/* ================= CHAPTER EDITORIAL MASTHEAD ================= */}
      <header className="mb-10 max-w-3xl space-y-3">
        <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs font-semibold uppercase tracking-widest text-gold">
          <span>Act {ROMAN[act.actNumber - 1]} of VIII</span>
          <span className="text-whisper">·</span>
          <span className="text-body">{act.essenceTag}</span>
        </div>

        <h1 className="font-serif text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl lg:text-[42px]">
          {act.title}
        </h1>

        <p className="text-base sm:text-lg leading-relaxed text-body">
          {act.plainHook}
        </p>
      </header>

      {/* ================= SPLIT-SCREEN SCROLLYTELLING + STICKY PLAYGROUND ================= */}
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
        {/* LEFT COLUMN: STORYBOOK DIALOGUE & SCROLLING VISUAL STORY BEATS */}
        <article className="lg:col-span-6 space-y-10">
          {/* Opening Achilles & Tortoise Dialogue Theater */}
          <section className="rounded-3xl border border-rule bg-card p-6 shadow-book space-y-4">
            <div className="flex items-center justify-between border-b border-rule pb-3">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-widest text-gold font-bold">
                  Opening Parable Dialogue
                </div>
                <h2 className="font-serif italic text-lg font-bold text-ink mt-0.5">
                  {act.dialogueTitle}
                </h2>
              </div>
              <span className="text-xl">🎭</span>
            </div>

            <div className="space-y-3.5">
              {act.dialogue.map((line, i) => {
                const style = SPEAKER_STYLE[line.speaker];
                return (
                  <div key={i} className="flex items-start gap-3">
                    <div
                      className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-sm ${style.badge}`}
                      title={line.speaker}
                    >
                      {style.emoji}
                    </div>
                    <div className={`flex-1 rounded-2xl border bg-paper/75 px-4 py-3 ${style.ring}`}>
                      <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-whisper mb-1">
                        {line.speaker}
                      </div>
                      <p className="font-serif text-[14.5px] leading-relaxed text-ink">
                        “{line.text}”
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* 4 Visual Story Beats */}
          {act.beats.map((beat) => {
            const isDeepOpen = !!openDeepDives[beat.id];
            return (
              <section key={beat.id} className="space-y-4 border-t border-rule pt-8">
                <div className="font-mono text-[11px] font-bold uppercase tracking-widest text-gold">
                  {beat.eyebrow}
                </div>
                <h2 className="font-serif text-2xl font-bold leading-snug text-ink">
                  {beat.heading}
                </h2>

                <div className="space-y-3.5">
                  {beat.story.map((para, pIdx) => (
                    <p key={pIdx} className="text-[15.5px] leading-[1.75] text-body">
                      {para}
                    </p>
                  ))}
                </div>

                {/* Playful Nudge pointing to the Sticky Toy */}
                {beat.tryThis && (
                  <div className="flex items-start gap-3 rounded-2xl border border-gold/40 bg-gold/10 px-4 py-3.5">
                    <Hand className="mt-0.5 h-4 w-4 text-gold shrink-0" />
                    <div className="text-xs sm:text-sm leading-relaxed text-ink">
                      <strong className="font-mono text-[11px] uppercase tracking-wider text-gold mr-1.5">
                        Try It Right Now →
                      </strong>
                      {beat.tryThis}
                    </div>
                  </div>
                )}

                {/* The "Aha!" Essence Card */}
                {beat.ahaTitle && beat.ahaBody && (
                  <div className="rounded-2xl border border-sage/40 bg-sage/10 p-4 space-y-1.5">
                    <div className="flex items-center gap-2 font-serif text-sm font-bold text-sage">
                      <Lightbulb className="h-4 w-4 shrink-0" />
                      <span>Aha! Essence — {beat.ahaTitle}</span>
                    </div>
                    <p className="text-sm leading-relaxed text-ink/90">{beat.ahaBody}</p>
                  </div>
                )}

                {/* Optional Collapsible "Go Deeper" Formal Essence Box */}
                {beat.deepDiveTitle && beat.deepDiveBody && (
                  <div className="rounded-2xl border border-rule bg-card overflow-hidden">
                    <button
                      onClick={() => toggleDeepDive(beat.id)}
                      className="flex w-full items-center justify-between gap-2 px-4 py-3 text-left text-xs font-semibold text-ink hover:bg-wash/50 transition"
                    >
                      <span className="inline-flex items-center gap-2">
                        <Sparkles className="h-3.5 w-3.5 text-cobalt" />
                        <span>Peek Behind the Curtain: {beat.deepDiveTitle}</span>
                      </span>
                      {isDeepOpen ? (
                        <ChevronUp className="h-4 w-4 text-whisper" />
                      ) : (
                        <ChevronDown className="h-4 w-4 text-whisper" />
                      )}
                    </button>
                    {isDeepOpen && (
                      <div className="border-t border-rule bg-paper/60 px-4 py-3.5 text-xs sm:text-sm leading-relaxed text-body">
                        {beat.deepDiveBody}
                      </div>
                    )}
                  </div>
                )}
              </section>
            );
          })}

          {/* End-of-Act "Think Like Hofstadter" Interactive Riddle */}
          <section className="rounded-3xl border border-rule-strong bg-card p-6 shadow-book space-y-4">
            <div className="font-mono text-[11px] font-bold uppercase tracking-widest text-cobalt">
              Quick “Aha!” Check · Think Like Hofstadter
            </div>
            <h3 className="font-serif text-xl font-bold text-ink leading-snug">
              {act.riddle.question}
            </h3>

            <div className="space-y-2.5">
              {act.riddle.choices.map((ch, idx) => {
                const picked = riddlePick === idx;
                const isRight = idx === act.riddle.correctIndex;
                const showGreen = riddlePick !== null && isRight;
                return (
                  <button
                    key={idx}
                    onClick={() => handleRiddlePick(idx)}
                    className={`flex w-full items-start gap-3 rounded-2xl border px-4 py-3 text-left text-sm leading-snug transition ${
                      showGreen
                        ? 'border-sage bg-sage/12 text-ink font-semibold'
                        : picked && !isRight
                        ? 'border-vermilion bg-vermilion/10 text-ink'
                        : 'border-rule bg-paper/70 text-body hover:border-rule-strong hover:text-ink'
                    }`}
                  >
                    <span className="mt-0.5 font-mono text-xs font-bold text-whisper">
                      {String.fromCharCode(65 + idx)}.
                    </span>
                    <span>{ch}</span>
                  </button>
                );
              })}
            </div>

            {riddlePick !== null && (
              <div className="flex items-start gap-2.5 rounded-2xl border border-sage/40 bg-sage/10 p-4 text-sm leading-relaxed text-ink">
                <CheckCircle2 className="mt-0.5 h-5 w-5 text-sage shrink-0" />
                <span>{act.riddle.reveal}</span>
              </div>
            )}
          </section>

          {/* Next / Previous Act Chapter Footer */}
          <nav className="flex flex-wrap items-center justify-between gap-3 pt-4">
            {prevAct ? (
              <button
                onClick={() => onSelectAct(prevAct.id)}
                className="inline-flex items-center gap-2 rounded-full border border-rule-strong bg-card px-5 py-3 text-xs font-semibold text-ink hover:bg-wash transition"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Act {ROMAN[prevAct.actNumber - 1]}</span>
              </button>
            ) : (
              <button
                onClick={onBackToMap}
                className="inline-flex items-center gap-2 rounded-full border border-rule bg-card px-5 py-3 text-xs font-semibold text-body hover:text-ink"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Back to Map</span>
              </button>
            )}

            {nextAct ? (
              <button
                onClick={() => {
                  onCompleteAct(act.id);
                  onSelectAct(nextAct.id);
                }}
                className="inline-flex items-center gap-2.5 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-paper shadow-float hover:opacity-90 transition"
              >
                <span>
                  Next · Act {ROMAN[nextAct.actNumber - 1]}: {nextAct.title.slice(0, 30)}…
                </span>
                <ArrowRight className="h-4 w-4" />
              </button>
            ) : (
              <button
                onClick={() => {
                  onCompleteAct(act.id);
                  onBackToMap();
                }}
                className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-bold text-white shadow-float hover:brightness-110 transition"
              >
                <span>Finish Odyssey & Return to Golden Braid Map ✨</span>
              </button>
            )}
          </nav>
        </article>

        {/* RIGHT COLUMN: STICKY LIVING INTERACTIVE PLAYGROUND */}
        <aside className="lg:col-span-6 lg:sticky lg:top-20">
          <div className="rounded-3xl border border-rule-strong bg-card p-5 sm:p-6 shadow-book space-y-4">
            <div className="flex items-start justify-between gap-3 border-b border-rule pb-3.5">
              <div>
                <div className="font-mono text-[10px] font-bold uppercase tracking-widest text-gold">
                  Interactive Visual Story Playground
                </div>
                <h3 className="font-serif text-lg font-bold text-ink mt-0.5">
                  {act.toyName}
                </h3>
              </div>
              <span className="rounded-full border border-rule bg-paper px-2.5 py-1 font-mono text-[10px] font-semibold text-whisper shrink-0">
                Hands-On
              </span>
            </div>

            <ToyRouter toyId={act.toyId} isDark={isDark} />
          </div>
        </aside>
      </div>
    </div>
  );
};
