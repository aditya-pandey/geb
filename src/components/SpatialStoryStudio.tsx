import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Hand,
  Lightbulb,
  Sparkles,
} from 'lucide-react';
import { ALL_ACTS, getActById } from '../data/acts';
import { DialogueLine } from '../types/story';
import { DEFAULT_INTERACTIVE_STATE, GEBInteractiveState } from '../three/gebSceneUtils';
import { Interactive3DCanvas } from '../three/Interactive3DCanvas';
import { TactileControlDock } from './TactileControlDock';
import { playSoftClick } from '../utils/bachSynth';

interface SpatialStoryStudioProps {
  actId: string;
  isDark: boolean;
  onBackToCover: () => void;
  onSelectAct: (actId: string) => void;
  onCompleteAct: (actId: string) => void;
}

const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'];

const SPEAKER_EMOJI: Record<DialogueLine['speaker'], string> = {
  Achilles: '🏃',
  Tortoise: '🐢',
  Crab: '🦀',
  Anteater: '🐜',
  Genie: '🪔',
};

export const SpatialStoryStudio: React.FC<SpatialStoryStudioProps> = ({
  actId,
  isDark,
  onBackToCover,
  onSelectAct,
  onCompleteAct,
}) => {
  const act = getActById(actId);
  const actIdx = ALL_ACTS.findIndex((a) => a.id === act.id);
  const nextAct = actIdx < ALL_ACTS.length - 1 ? ALL_ACTS[actIdx + 1] : null;

  // Paginated Scene Index: 0 = Opening Parable, 1..4 = Story Beats, 5 = Final Riddle!
  const totalScenes = act.beats.length + 2;
  const [sceneIdx, setSceneIdx] = useState(0);
  const [deepOpen, setDeepOpen] = useState(false);
  const [riddlePick, setRiddlePick] = useState<number | null>(null);
  const [state, setState] = useState<GEBInteractiveState>(DEFAULT_INTERACTIVE_STATE);

  // Reset scene & interactive state cleanly when switching Acts
  useEffect(() => {
    setSceneIdx(0);
    setDeepOpen(false);
    setRiddlePick(null);
    setState(DEFAULT_INTERACTIVE_STATE);
  }, [act.id]);

  // Auto-choreograph the 3D world to match the current story scene!
  useEffect(() => {
    setDeepOpen(false);
    if (act.toyId === 'mu-puzzle' && sceneIdx === 3) {
      setState((s) => ({ ...s, iModeLens: true }));
    } else if (act.toyId === 'pq-isomorphism') {
      if (sceneIdx === 2) setState((s) => ({ ...s, act2Mode: 'bridge', pqLensOn: true }));
      if (sceneIdx === 4) setState((s) => ({ ...s, act2Mode: 'geometry', curvature: 0.75 }));
    } else if (act.toyId === 'recursion-labyrinth') {
      if (sceneIdx === 1) setState((s) => ({ ...s, act3Mode: 'portals', portalDepth: 1 }));
      if (sceneIdx === 2) setState((s) => ({ ...s, act3Mode: 'portals', portalDepth: 2 }));
      if (sceneIdx === 4) setState((s) => ({ ...s, act3Mode: 'tree' }));
    } else if (act.toyId === 'phonograph-crab') {
      if (sceneIdx === 3) setState((s) => ({ ...s, act4Mode: 'crab' }));
      if (sceneIdx === 1) setState((s) => ({ ...s, act4Mode: 'phonograph' }));
    } else if (act.toyId === 'godel-encoder') {
      setState((s) => ({ ...s, twoLevelFlip: sceneIdx >= 3 }));
    } else if (act.toyId === 'quine-incompleteness') {
      setState((s) => ({ ...s, act6Mode: sceneIdx >= 3 ? 'spheres' : 'dna' }));
    } else if (act.toyId === 'ant-colony-loop') {
      if (sceneIdx === 1) setState((s) => ({ ...s, act7Mode: 'ants', antZoom: 20 }));
      if (sceneIdx === 2) setState((s) => ({ ...s, act7Mode: 'ants', antZoom: 82 }));
      if (sceneIdx === 4) setState((s) => ({ ...s, act7Mode: 'mobius' }));
    } else if (act.toyId === 'bloop-consciousness') {
      setState((s) => ({ ...s, act8Mode: sceneIdx >= 4 || sceneIdx === 0 ? 'mirror' : 'bloop' }));
    }
  }, [act.toyId, sceneIdx]);

  // Keyboard ← / → pagination
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement) return;
      if (e.key === 'ArrowRight' && sceneIdx < totalScenes - 1) setSceneIdx((i) => i + 1);
      else if (e.key === 'ArrowLeft' && sceneIdx > 0) setSceneIdx((i) => i - 1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [sceneIdx, totalScenes]);

  const patchState = useCallback((patch: Partial<GEBInteractiveState>) => {
    setState((prev) => ({ ...prev, ...patch }));
  }, []);

  // Only rebuild WebGL geometry when structural counts/modes change (keep smooth animations unbroken!)
  const rebuildKey = useMemo(() => {
    switch (act.toyId) {
      case 'mu-puzzle':
        return state.muString;
      case 'pq-isomorphism':
        return `${state.act2Mode}-${state.pqLeft}-${state.pqMid}-${state.pqCorrupted}`;
      case 'recursion-labyrinth':
        return `${state.act3Mode}-${state.treeDepth}-${state.treeAngle}`;
      case 'phonograph-crab':
        return `${state.act4Mode}-${state.playerGen}`;
      case 'godel-encoder':
        return state.tntFormula;
      case 'quine-incompleteness':
        return `${state.act6Mode}-${state.patchCount}`;
      case 'ant-colony-loop':
        return state.act7Mode;
      case 'bloop-consciousness':
        return `${state.act8Mode}-${state.loopKind}`;
    }
  }, [
    act.toyId,
    state.muString,
    state.act2Mode,
    state.pqLeft,
    state.pqMid,
    state.pqCorrupted,
    state.act3Mode,
    state.treeDepth,
    state.treeAngle,
    state.act4Mode,
    state.playerGen,
    state.tntFormula,
    state.act6Mode,
    state.patchCount,
    state.act7Mode,
    state.act8Mode,
    state.loopKind,
  ]);

  const activeBeat = sceneIdx >= 1 && sceneIdx <= act.beats.length ? act.beats[sceneIdx - 1] : null;
  const isDialogue = sceneIdx === 0;
  const isRiddle = sceneIdx === totalScenes - 1;

  return (
    <div className="flex flex-1 flex-col lg:min-h-0 lg:flex-row lg:overflow-hidden">
      {/* ================= LEFT / MAIN: 3D STAGE + TACTILE INSTRUMENT DOCK ================= */}
      <div className="relative flex flex-col lg:flex-1 lg:min-h-0 lg:w-[63%]">
        {/* Floating minimal top-left Act Badge + Quick Roman Switcher (Visible on both Mobile & Desktop!) */}
        <div className="pointer-events-none absolute left-3 top-3 z-10 flex items-center gap-1.5 max-w-[calc(100%-24px)] sm:left-4 sm:top-4 sm:gap-2 sm:max-w-[66%]">
          <button
            onClick={onBackToCover}
            className="pointer-events-auto inline-flex items-center gap-1 rounded-full border border-rule-strong bg-card/90 px-2.5 py-1.5 font-sans text-[11px] font-semibold text-ink backdrop-blur-md hover:border-gold transition shrink-0"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Gallery</span>
          </button>

          <div className="pointer-events-auto flex items-center gap-0.5 rounded-full border border-rule-strong bg-card/90 p-0.5 backdrop-blur-md overflow-x-auto max-w-full">
            {ALL_ACTS.map((a, idx) => (
              <button
                key={a.id}
                onClick={() => onSelectAct(a.id)}
                className={`rounded-full px-2 py-1 font-mono text-[10px] font-bold transition shrink-0 ${
                  a.id === act.id ? 'bg-gold text-stone-950' : 'text-whisper hover:text-ink'
                }`}
                title={`Act ${ROMAN[idx]}: ${a.title}`}
              >
                {ROMAN[idx]}
              </button>
            ))}
          </div>
        </div>

        {/* Live Interactive 3D World */}
        <div className="relative h-[340px] sm:h-[420px] lg:h-auto lg:flex-1 lg:min-h-[280px]">
          <Interactive3DCanvas
            worldKey={act.toyId}
            rebuildKey={rebuildKey}
            interactiveState={state}
            isDark={isDark}
          />
        </div>

        {/* Tactile 3D Instrument Control Dock pinned at bottom of stage */}
        <div className="shrink-0 border-t border-rule bg-cream/95 px-4 py-3 backdrop-blur-md">
          <TactileControlDock toyId={act.toyId} state={state} onPatchState={patchState} />
        </div>
      </div>

      {/* ================= RIGHT: STORYBOOK CARD DECK ================= */}
      <aside className="flex flex-col border-t border-rule bg-card lg:w-[37%] lg:max-w-[490px] lg:border-l lg:border-t-0 lg:min-h-0">
        {/* Act Title Header + Scene Progress Dots */}
        <div className="shrink-0 border-b border-rule px-5 py-3 space-y-2.5 select-none lg:px-6">
          <div className="flex items-center justify-between gap-2">
            <span className="font-sans text-[11px] font-semibold uppercase tracking-wider text-gold">
              Act {ROMAN[act.actNumber - 1]} · {act.lectureLabel}
            </span>
            <a
              href={act.videoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 font-sans text-xs font-medium text-gold hover:underline transition"
            >
              <span>MIT Video ({act.duration})</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>

          <h1 className="font-display text-[20px] font-semibold leading-snug tracking-[-0.015em] text-ink">
            {act.title}
          </h1>

          {/* Clickable 6-Scene Story Progress Pill Bar */}
          <div className="flex items-center gap-1.5">
            {Array.from({ length: totalScenes }).map((_, idx) => (
              <button
                key={idx}
                onClick={() => setSceneIdx(idx)}
                className={`h-1.5 flex-1 rounded-full transition-all ${
                  idx === sceneIdx
                    ? 'bg-gold'
                    : idx < sceneIdx
                    ? 'bg-sage/70'
                    : 'bg-wash hover:bg-rule-strong'
                }`}
                title={
                  idx === 0
                    ? 'Parable Dialogue'
                    : idx === totalScenes - 1
                    ? 'Final Riddle'
                    : `Story Beat ${idx}`
                }
              />
            ))}
          </div>
        </div>

        {/* Single Focused Paginated Story Scene */}
        <div className="px-5 py-3.5 space-y-3 lg:flex-1 lg:overflow-y-auto lg:px-6">
          {/* SCENE 0: ACHILLES & TORTOISE PARABLE DIALOGUE */}
          {isDialogue && (
            <div className="space-y-2.5">
              <div>
                <div className="font-sans text-[11px] font-semibold uppercase tracking-wider text-cobalt">
                  Scene 1 of {totalScenes} — Opening Story
                </div>
                <h2 className="mt-0.5 font-display text-lg font-semibold text-ink">
                  {act.dialogueTitle}
                </h2>
              </div>

              <div className="space-y-2">
                {act.dialogue.map((line, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-2.5 rounded-xl border border-rule bg-paper/80 px-3 py-2"
                  >
                    <span className="mt-0.5 text-sm shrink-0">{SPEAKER_EMOJI[line.speaker]}</span>
                    <div>
                      <div className="font-sans text-[10px] font-bold uppercase tracking-wide text-gold">
                        {line.speaker}
                      </div>
                      <p className="mt-0.5 text-[13px] leading-[1.52] text-ink/95">
                        “{line.text}”
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SCENES 1..4: FOCUSED VISUAL STORY BEAT */}
          {activeBeat && (
            <div className="space-y-3.5">
              <div>
                <div className="font-sans text-[11px] font-semibold uppercase tracking-wider text-gold">
                  Scene {sceneIdx + 1} of {totalScenes} — {activeBeat.eyebrow.replace(/^\d+\s*·\s*/, '')}
                </div>
                <h2 className="mt-0.5 font-display text-[21px] font-semibold leading-snug text-ink">
                  {activeBeat.heading}
                </h2>
              </div>

              <div className="space-y-2.5">
                {activeBeat.story.map((para, idx) => (
                  <p key={idx} className="text-[14.5px] leading-[1.68] text-body">
                    {para}
                  </p>
                ))}
              </div>

              {activeBeat.tryThis && (
                <div className="flex items-start gap-2.5 rounded-2xl border border-gold/40 bg-gold/10 px-3.5 py-3">
                  <Hand className="mt-0.5 h-4 w-4 text-gold shrink-0" />
                  <p className="text-xs leading-relaxed text-ink">
                    <strong className="font-mono text-[10px] uppercase tracking-wider text-gold mr-1.5">
                      Play With 3D Stage ←
                    </strong>
                    {activeBeat.tryThis}
                  </p>
                </div>
              )}

              {activeBeat.ahaTitle && activeBeat.ahaBody && (
                <div className="rounded-2xl border border-sage/40 bg-sage/10 p-3.5 space-y-1">
                  <div className="flex items-center gap-1.5 font-display text-xs font-bold text-sage">
                    <Lightbulb className="h-4 w-4" />
                    <span>AHA! — {activeBeat.ahaTitle}</span>
                  </div>
                  <p className="text-xs leading-relaxed text-ink/90">{activeBeat.ahaBody}</p>
                </div>
              )}

              {activeBeat.deepDiveTitle && activeBeat.deepDiveBody && (
                <div className="rounded-xl border border-rule bg-paper/70 overflow-hidden">
                  <button
                    onClick={() => setDeepOpen((v) => !v)}
                    className="flex w-full items-center justify-between px-3.5 py-2.5 text-left text-xs font-semibold text-ink hover:bg-wash/50"
                  >
                    <span className="inline-flex items-center gap-1.5">
                      <Sparkles className="h-3.5 w-3.5 text-cobalt" />
                      <span>Go Deeper: {activeBeat.deepDiveTitle}</span>
                    </span>
                    {deepOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                  </button>
                  {deepOpen && (
                    <div className="border-t border-rule px-3.5 py-3 text-xs leading-relaxed text-body">
                      {activeBeat.deepDiveBody}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* FINAL SCENE: INTERACTIVE HOFSTADTER RIDDLE */}
          {isRiddle && (
            <div className="space-y-4">
              <div>
                <div className="font-sans text-[11px] font-semibold uppercase tracking-wider text-sage">
                  Scene {totalScenes} of {totalScenes} — Think Like Hofstadter
                </div>
                <h2 className="mt-1 font-display text-lg font-bold leading-snug text-ink">
                  {act.riddle.question}
                </h2>
              </div>

              <div className="space-y-2">
                {act.riddle.choices.map((ch, idx) => {
                  const picked = riddlePick === idx;
                  const right = idx === act.riddle.correctIndex;
                  const showGreen = riddlePick !== null && right;
                  return (
                    <button
                      key={idx}
                      onClick={() => {
                        setRiddlePick(idx);
                        playSoftClick(right ? 9 : -4);
                        if (right) onCompleteAct(act.id);
                      }}
                      className={`flex w-full items-start gap-2.5 rounded-xl border px-3.5 py-3 text-left text-xs sm:text-[13px] leading-snug transition ${
                        showGreen
                          ? 'border-sage bg-sage/15 text-ink font-semibold'
                          : picked && !right
                          ? 'border-vermilion bg-vermilion/12 text-ink'
                          : 'border-rule bg-paper/75 text-body hover:border-rule-strong hover:text-ink'
                      }`}
                    >
                      <span className="font-mono text-xs font-bold text-gold">
                        {String.fromCharCode(65 + idx)}.
                      </span>
                      <span>{ch}</span>
                    </button>
                  );
                })}
              </div>

              {riddlePick !== null && (
                <div className="flex items-start gap-2 rounded-2xl border border-sage/40 bg-sage/10 p-3.5 text-xs leading-relaxed text-ink">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 text-sage shrink-0" />
                  <span>{act.riddle.reveal}</span>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Pinned Pagination Controls */}
        <div className="shrink-0 flex items-center justify-between gap-2.5 border-t border-rule bg-cream/75 px-5 py-3">
          <button
            onClick={() => setSceneIdx((i) => Math.max(0, i - 1))}
            disabled={sceneIdx === 0}
            className="inline-flex items-center gap-1.5 rounded-full border border-rule-strong bg-card px-4 py-2 font-sans text-xs font-semibold text-ink hover:border-gold disabled:opacity-55 transition"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Prev</span>
          </button>

          <span className="font-mono text-[10.5px] text-whisper">
            {sceneIdx + 1} / {totalScenes}
          </span>

          {sceneIdx < totalScenes - 1 ? (
            <button
              onClick={() => {
                playSoftClick(2);
                setSceneIdx((i) => i + 1);
              }}
              className="inline-flex items-center gap-1.5 rounded-full bg-gold px-5 py-2 font-display text-xs font-bold text-stone-950 shadow-sm hover:brightness-110 transition"
            >
              <span>Next Scene</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          ) : nextAct ? (
            <button
              onClick={() => {
                onCompleteAct(act.id);
                onSelectAct(nextAct.id);
              }}
              className="inline-flex items-center gap-1.5 rounded-full bg-sage px-5 py-2 font-display text-xs font-bold text-stone-950 shadow-sm hover:brightness-110 transition"
            >
              <span>Act {ROMAN[nextAct.actNumber - 1]} →</span>
            </button>
          ) : (
            <button
              onClick={() => {
                onCompleteAct(act.id);
                onBackToCover();
              }}
              className="inline-flex items-center gap-1.5 rounded-full bg-gold px-5 py-2 font-display text-xs font-bold text-stone-950"
            >
              <span>Complete ✨</span>
            </button>
          )}
        </div>
      </aside>
    </div>
  );
};
