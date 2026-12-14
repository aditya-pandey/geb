import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Eye,
  Music,
  Play,
  RotateCcw,
  Sparkles,
  Undo2,
  Zap,
} from 'lucide-react';
import { ToyId } from '../types/story';
import { GEBInteractiveState } from '../three/gebSceneUtils';
import {
  playCrabCanonSequence,
  playRisingCanonSequence,
  playShatterEffect,
  playSoftClick,
} from '../utils/bachSynth';

interface TactileControlDockProps {
  toyId: ToyId;
  state: GEBInteractiveState;
  onPatchState: (patch: Partial<GEBInteractiveState>) => void;
}

const HILLARY_QUOTES = [
  '“Mindless ants up close — a Bach-loving mind when you zoom out!”',
  '“My thoughts steer my ants while my ants create my thoughts!”',
  '“Not a single ant knows English, yet here we are chatting!”',
];

export const TactileControlDock: React.FC<TactileControlDockProps> = ({
  toyId,
  state,
  onPatchState,
}) => {
  const [muHistory, setMuHistory] = useState<string[]>(['MI']);
  const [quined, setQuined] = useState(false);
  const [loopRunning, setLoopRunning] = useState(false);
  const stopAudioRef = useRef<(() => void) | null>(null);

  useEffect(() => () => stopAudioRef.current?.(), [toyId]);

  // Loop stepper for Act 8 BlooP / FlooP
  useEffect(() => {
    if (!loopRunning || toyId !== 'bloop-consciousness') return;
    const id = window.setInterval(() => {
      onPatchState({ loopStep: state.loopStep + 1 });
    }, 110);
    if (state.loopKind === 'bloop' && state.loopStep >= 12) {
      setLoopRunning(false);
      playSoftClick(9);
    } else if (state.loopKind === 'floop-good' && state.loopStep >= 18) {
      setLoopRunning(false);
      playSoftClick(7);
    }
    return () => window.clearInterval(id);
  }, [loopRunning, state.loopStep, state.loopKind, toyId, onPatchState]);

  const pillBtn =
    'rounded-full border border-rule-strong bg-card px-3 py-1.5 font-sans text-xs font-semibold text-ink hover:border-gold hover:text-gold transition disabled:opacity-35';
  const activePill =
    'rounded-full bg-gold px-3.5 py-1.5 font-sans text-xs font-bold text-stone-950 shadow-sm transition';

  /* ---------------- ACT 1: MU-PUZZLE & RISING CANON ---------------- */
  if (toyId === 'mu-puzzle') {
    const cur = state.muString;
    const iCount = (cur.match(/I/g) || []).length;
    const apply = (next: string, pitch = 0) => {
      if (next.length > 14) return;
      playSoftClick(pitch);
      setMuHistory((h) => [...h.slice(-8), next]);
      onPatchState({ muString: next });
    };
    const i3 = cur.indexOf('III');
    const uu = cur.indexOf('UU');

    const toggleCanon = () => {
      if (state.canonKeyIdx !== null) {
        stopAudioRef.current?.();
        onPatchState({ canonKeyIdx: null });
        return;
      }
      stopAudioRef.current = playRisingCanonSequence(
        (k) => onPatchState({ canonKeyIdx: k }),
        () => onPatchState({ canonKeyIdx: null })
      );
    };

    return (
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="rounded-lg border border-gold/40 bg-gold/12 px-2.5 py-1 font-mono text-xs font-bold text-gold">
            {cur}
          </span>
          <button
            onClick={() => cur.endsWith('I') && apply(cur + 'U', 0)}
            disabled={!cur.endsWith('I')}
            className={pillBtn}
          >
            +U (R1)
          </button>
          <button
            onClick={() => apply('M' + cur.slice(1) + cur.slice(1), 4)}
            disabled={cur.length * 2 - 1 > 14}
            className={pillBtn}
          >
            Double (R2)
          </button>
          <button
            onClick={() => i3 !== -1 && apply(cur.slice(0, i3) + 'U' + cur.slice(i3 + 3), 7)}
            disabled={i3 === -1}
            className={pillBtn}
          >
            III→U (R3)
          </button>
          <button
            onClick={() => uu !== -1 && apply(cur.slice(0, uu) + cur.slice(uu + 2), 9)}
            disabled={uu === -1}
            className={pillBtn}
          >
            Drop UU (R4)
          </button>
          <button
            onClick={() => {
              if (muHistory.length > 1) {
                const prev = muHistory.slice(0, -1);
                setMuHistory(prev);
                onPatchState({ muString: prev[prev.length - 1] });
              }
            }}
            disabled={muHistory.length <= 1}
            className={pillBtn}
            title="Undo"
          >
            <Undo2 className="h-3.5 w-3.5" />
          </button>
          <button
            onClick={() => {
              setMuHistory(['MI']);
              onPatchState({ muString: 'MI' });
            }}
            className={pillBtn}
            title="Reset to MI"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              playSoftClick(state.iModeLens ? 0 : 8);
              onPatchState({ iModeLens: !state.iModeLens });
            }}
            className={state.iModeLens ? activePill : pillBtn}
          >
            <span className="inline-flex items-center gap-1.5">
              <Eye className="h-3.5 w-3.5" />
              I-Mode ({iCount} I’s · mod 3 = {iCount % 3})
            </span>
          </button>
          <button
            onClick={toggleCanon}
            className={state.canonKeyIdx !== null ? 'rounded-full bg-vermilion px-3 py-1.5 font-mono text-[11px] font-bold text-white' : 'rounded-full bg-cobalt px-3 py-1.5 font-mono text-[11px] font-bold text-white hover:brightness-110'}
          >
            <span className="inline-flex items-center gap-1">
              <Music className="h-3.5 w-3.5" />
              {state.canonKeyIdx !== null ? 'Stop Bach' : 'Bach Canon ♪'}
            </span>
          </button>
        </div>
      </div>
    );
  }

  /* ---------------- ACT 2: PQ-ISOMORPHISM & CURVED SPACE ---------------- */
  if (toyId === 'pq-isomorphism') {
    const sum = state.pqCorrupted ? state.pqLeft + state.pqMid - 1 : state.pqLeft + state.pqMid;
    const deg = state.curvature > 0.2 ? Math.round(180 + state.curvature * 55) : state.curvature < -0.2 ? Math.round(180 + state.curvature * 50) : 180;
    return (
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => onPatchState({ act2Mode: 'bridge' })}
            className={state.act2Mode === 'bridge' ? activePill : pillBtn}
          >
            3D Bridge
          </button>
          <button
            onClick={() => onPatchState({ act2Mode: 'geometry' })}
            className={state.act2Mode === 'geometry' ? activePill : pillBtn}
          >
            3D Curved Space
          </button>
        </div>

        {state.act2Mode === 'bridge' ? (
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              onClick={() => {
                playSoftClick(4);
                onPatchState({ pqMid: state.pqMid >= 5 ? 1 : state.pqMid + 1, pqCorrupted: false });
              }}
              className={pillBtn}
            >
              + Growth Rule
            </button>
            <button
              onClick={() => {
                playSoftClick(state.pqLensOn ? 0 : 8);
                onPatchState({ pqLensOn: !state.pqLensOn });
              }}
              className={state.pqLensOn ? 'rounded-full bg-sage px-3.5 py-1.5 font-mono text-[11px] font-bold text-stone-950' : pillBtn}
            >
              {state.pqLensOn ? `Isomorphism ON: ${state.pqLeft}+${state.pqMid}=${sum}` : 'Ignite Isomorphism Beams ✨'}
            </button>
            <button
              onClick={() => {
                playSoftClick(-4);
                onPatchState({ pqCorrupted: !state.pqCorrupted, pqLensOn: true });
              }}
              className={state.pqCorrupted ? 'rounded-full bg-vermilion px-3 py-1.5 font-mono text-[11px] font-bold text-white' : pillBtn}
            >
              {state.pqCorrupted ? 'Fix Bad Axiom' : 'Sneak Bad Axiom'}
            </button>
          </div>
        ) : (
          <div className="flex flex-1 max-w-md items-center gap-3">
            <span className="font-mono text-[10px] text-sage shrink-0">Saddle</span>
            <input
              type="range"
              min={-1}
              max={1}
              step={0.05}
              value={state.curvature}
              onChange={(e) => onPatchState({ curvature: Number(e.target.value) })}
              className="w-full accent-amber-500"
            />
            <span className="font-mono text-[10px] text-cobalt shrink-0">Sphere</span>
            <span className="rounded-lg border border-gold/40 bg-gold/10 px-2 py-0.5 font-mono text-[11px] font-bold text-gold shrink-0">
              Δ = {deg}°
            </span>
          </div>
        )}
      </div>
    );
  }

  /* ---------------- ACT 3: FLY-THROUGH PORTALS & 3D CRYSTAL TREE ---------------- */
  if (toyId === 'recursion-labyrinth') {
    const names = ['0 · Tea Room', '1 · Escher Print', '2 · Genie Lamp', '3 · Base Case!'];
    return (
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => onPatchState({ act3Mode: 'portals' })}
            className={state.act3Mode === 'portals' ? activePill : pillBtn}
          >
            3D Portal Tunnel
          </button>
          <button
            onClick={() => onPatchState({ act3Mode: 'tree' })}
            className={state.act3Mode === 'tree' ? activePill : pillBtn}
          >
            3D Crystal Tree
          </button>
        </div>

        {state.act3Mode === 'portals' ? (
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-lg border border-sage/40 bg-sage/12 px-2.5 py-1 font-mono text-[11px] font-bold text-sage">
              Stack: {names[state.portalDepth]}
            </span>
            <button
              onClick={() => {
                if (state.portalDepth < 3) {
                  playSoftClick(state.portalDepth * 3 + 3);
                  onPatchState({ portalDepth: state.portalDepth + 1 });
                }
              }}
              disabled={state.portalDepth >= 3}
              className="inline-flex items-center gap-1 rounded-full bg-sage px-3.5 py-1.5 font-mono text-[11px] font-bold text-stone-950 disabled:opacity-35"
            >
              <ArrowDown className="h-3.5 w-3.5" /> PUSH Fly Deeper
            </button>
            <button
              onClick={() => {
                if (state.portalDepth > 0) {
                  playSoftClick((state.portalDepth - 1) * 3);
                  onPatchState({ portalDepth: state.portalDepth - 1 });
                }
              }}
              disabled={state.portalDepth <= 0}
              className={pillBtn}
            >
              <span className="inline-flex items-center gap-1">
                <ArrowUp className="h-3.5 w-3.5" /> POP Fly Out
              </span>
            </button>
          </div>
        ) : (
          <div className="flex flex-wrap items-center gap-4">
            <label className="flex items-center gap-2 font-mono text-[11px] text-body">
              Depth {state.treeDepth}
              <input
                type="range"
                min={2}
                max={5}
                value={state.treeDepth}
                onChange={(e) => onPatchState({ treeDepth: Number(e.target.value) })}
                className="w-20 accent-emerald-500"
              />
            </label>
            <label className="flex items-center gap-2 font-mono text-[11px] text-body">
              Angle {state.treeAngle}°
              <input
                type="range"
                min={14}
                max={44}
                value={state.treeAngle}
                onChange={(e) => onPatchState({ treeAngle: Number(e.target.value) })}
                className="w-24 accent-amber-500"
              />
            </label>
          </div>
        )}
      </div>
    );
  }

  /* ---------------- ACT 4: 3D BRASS PHONOGRAPH & CRAB CANON ---------------- */
  if (toyId === 'phonograph-crab') {
    const dropGodel = () => {
      onPatchState({ vinylState: 'shaking' });
      playShatterEffect();
      window.setTimeout(() => onPatchState({ vinylState: 'shattered' }), 420);
    };

    const runCrab = (mode: 'forward' | 'backward' | 'both') => {
      stopAudioRef.current?.();
      stopAudioRef.current = playCrabCanonSequence(
        mode,
        (b) => onPatchState({ crabBeat: b }),
        () => onPatchState({ crabBeat: null })
      );
    };

    return (
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => onPatchState({ act4Mode: 'phonograph' })}
            className={state.act4Mode === 'phonograph' ? activePill : pillBtn}
          >
            3D Phonograph
          </button>
          <button
            onClick={() => onPatchState({ act4Mode: 'crab' })}
            className={state.act4Mode === 'crab' ? activePill : pillBtn}
          >
            3D Crab Canon ♪
          </button>
        </div>

        {state.act4Mode === 'phonograph' ? (
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              onClick={() => {
                playSoftClick(4);
                onPatchState({ vinylState: 'bach' });
              }}
              className={state.vinylState === 'bach' ? 'rounded-full bg-sage px-3 py-1.5 font-mono text-[11px] font-bold text-stone-950' : pillBtn}
            >
              Play Bach Aria ♪
            </button>
            <button
              onClick={dropGodel}
              className="rounded-full bg-vermilion px-3.5 py-1.5 font-mono text-[11px] font-bold text-white hover:brightness-110"
            >
              Drop Record “Unplayable on v{state.playerGen}” 💥
            </button>
            <button
              onClick={() => {
                playSoftClick(2);
                onPatchState({ playerGen: state.playerGen + 1, vinylState: 'idle' });
              }}
              className={pillBtn}
            >
              Buy Stronger Player (v{state.playerGen + 1})
            </button>
          </div>
        ) : (
          <div className="flex flex-wrap items-center gap-1.5">
            <button onClick={() => runCrab('forward')} className={pillBtn}>
              Forward →
            </button>
            <button onClick={() => runCrab('backward')} className={pillBtn}>
              ← Backward
            </button>
            <button
              onClick={() => runCrab('both')}
              className="rounded-full bg-cobalt px-3.5 py-1.5 font-mono text-[11px] font-bold text-white hover:brightness-110"
            >
              Play Both Mirror Voices ♪
            </button>
          </div>
        )}
      </div>
    );
  }

  /* ---------------- ACT 5: 3D GÖDEL CIPHER CYLINDERS ---------------- */
  if (toyId === 'godel-encoder') {
    const presets = ['0=0', '(S0+S0)=SS0', '∀a:a=a', '~S0=0'];
    const codeMap: Record<string, string> = {
      '0': '666', S: '123', '=': '111', '+': '112', '(': '362', ')': '323', '∀': '626', a: '262', ':': '636', '~': '223',
    };
    const bigNum = state.tntFormula.split('').map((c) => codeMap[c] ?? '').join('');
    return (
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex flex-wrap items-center gap-1.5">
          {presets.map((p) => (
            <button
              key={p}
              onClick={() => {
                playSoftClick(3);
                onPatchState({ tntFormula: p });
              }}
              className={state.tntFormula === p ? activePill : pillBtn}
            >
              {p}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <span className="hidden xl:inline rounded-lg border border-gold/35 bg-gold/10 px-2.5 py-1 font-mono text-[10px] text-gold">
            Gödel # {bigNum.slice(0, 15)}{bigNum.length > 15 ? '…' : ''}
          </span>
          <button
            onClick={() => {
              playSoftClick(state.twoLevelFlip ? 0 : 7);
              onPatchState({ twoLevelFlip: !state.twoLevelFlip });
            }}
            className={state.twoLevelFlip ? 'rounded-full bg-cobalt px-3.5 py-1.5 font-mono text-[11px] font-bold text-white' : pillBtn}
          >
            {state.twoLevelFlip ? 'Viewing Proof Space ↺' : 'Flip 3D Two-Level View'}
          </button>
        </div>
      </div>
    );
  }

  /* ---------------- ACT 6: 3D DNA QUINE & INCOMPLETENESS SPHERES ---------------- */
  if (toyId === 'quine-incompleteness') {
    return (
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => onPatchState({ act6Mode: 'dna' })}
            className={state.act6Mode === 'dna' ? activePill : pillBtn}
          >
            3D DNA Quine
          </button>
          <button
            onClick={() => onPatchState({ act6Mode: 'spheres' })}
            className={state.act6Mode === 'spheres' ? activePill : pillBtn}
          >
            3D Incompleteness Trap
          </button>
        </div>

        {state.act6Mode === 'dna' ? (
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              onClick={() => {
                playSoftClick(4);
                onPatchState({ dnaMode: 'code' });
              }}
              className={state.dnaMode === 'code' ? 'rounded-full bg-sage px-3 py-1.5 font-mono text-[11px] font-bold text-stone-950' : pillBtn}
            >
              Active CODE (Builds Proteins)
            </button>
            <button
              onClick={() => {
                playSoftClick(8);
                onPatchState({ dnaMode: 'data' });
              }}
              className={state.dnaMode === 'data' ? activePill : pillBtn}
            >
              Passive DATA (Clones Helix)
            </button>
            <button
              onClick={() => {
                playSoftClick(10);
                setQuined((q) => !q);
              }}
              className={pillBtn}
            >
              <span className="inline-flex items-center gap-1">
                <Sparkles className="h-3 w-3 text-gold" />
                {quined ? '“has no proof” has no proof!' : 'Quine Demo'}
              </span>
            </button>
          </div>
        ) : (
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              onClick={() => {
                playShatterEffect();
                onPatchState({ incompState: 'contradiction' });
              }}
              className={state.incompState === 'contradiction' ? 'rounded-full bg-vermilion px-3 py-1.5 font-mono text-[11px] font-bold text-white' : pillBtn}
            >
              Suppose Proves G 💥
            </button>
            <button
              onClick={() => {
                playSoftClick(7);
                onPatchState({ incompState: 'unprovable' });
              }}
              className={state.incompState === 'unprovable' ? 'rounded-full bg-sage px-3 py-1.5 font-mono text-[11px] font-bold text-stone-950' : pillBtn}
            >
              Unprovable Truth ✨
            </button>
            <button
              onClick={() => {
                playSoftClick(9);
                onPatchState({
                  patchCount: Math.min(3, state.patchCount + 1),
                  incompState: 'patched',
                });
              }}
              className="inline-flex items-center gap-1 rounded-full bg-gold px-3.5 py-1.5 font-mono text-[11px] font-bold text-stone-950"
            >
              <Zap className="h-3.5 w-3.5" /> Patch TNT (+Axiom G)
            </button>
          </div>
        )}
      </div>
    );
  }

  /* ---------------- ACT 7: 3D ANT MOUND & GOLDEN MÖBIUS ---------------- */
  if (toyId === 'ant-colony-loop') {
    const quoteIdx = state.antZoom < 35 ? 0 : state.antZoom < 70 ? 1 : 2;
    return (
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => onPatchState({ act7Mode: 'ants' })}
            className={state.act7Mode === 'ants' ? activePill : pillBtn}
          >
            3D Ant Mound
          </button>
          <button
            onClick={() => onPatchState({ act7Mode: 'mobius' })}
            className={state.act7Mode === 'mobius' ? activePill : pillBtn}
          >
            3D Golden Möbius
          </button>
        </div>

        {state.act7Mode === 'ants' ? (
          <div className="flex flex-1 max-w-lg items-center gap-3">
            <span className="font-mono text-[10px] text-gold shrink-0">Micro Ants</span>
            <input
              type="range"
              min={0}
              max={100}
              value={state.antZoom}
              onChange={(e) => onPatchState({ antZoom: Number(e.target.value) })}
              className="w-full accent-emerald-400"
            />
            <span className="font-mono text-[10px] text-sage shrink-0">Macro Mind</span>
            <span className="hidden xl:inline truncate max-w-[200px] text-[11px] italic text-body">
              {HILLARY_QUOTES[quoteIdx]}
            </span>
          </div>
        ) : (
          <span className="font-mono text-[11px] text-body">
            Drag to orbit — crimson traveler visits both faces without crossing an edge!
          </span>
        )}
      </div>
    );
  }

  /* ---------------- ACT 8: 3D MIRROR "I" & BLOOP/FLOOP ---------------- */
  return (
    <div className="flex flex-wrap items-center justify-between gap-2.5">
      <div className="flex items-center gap-1.5">
        <button
          onClick={() => onPatchState({ act8Mode: 'mirror' })}
          className={state.act8Mode === 'mirror' ? activePill : pillBtn}
        >
          3D Mirror “I”
        </button>
        <button
          onClick={() => onPatchState({ act8Mode: 'bloop' })}
          className={state.act8Mode === 'bloop' ? activePill : pillBtn}
        >
          3D BlooP vs FlooP
        </button>
      </div>

      {state.act8Mode === 'mirror' ? (
        <div className="flex flex-wrap items-center gap-4">
          <label className="flex items-center gap-2 font-mono text-[11px] text-body">
            Depth {state.mirrorDepth}
            <input
              type="range"
              min={3}
              max={14}
              value={state.mirrorDepth}
              onChange={(e) => onPatchState({ mirrorDepth: Number(e.target.value) })}
              className="w-24 accent-amber-500"
            />
          </label>
          <label className="flex items-center gap-2 font-mono text-[11px] text-body">
            Twist {state.mirrorTwist}°
            <input
              type="range"
              min={-25}
              max={25}
              value={state.mirrorTwist}
              onChange={(e) => onPatchState({ mirrorTwist: Number(e.target.value) })}
              className="w-24 accent-blue-500"
            />
          </label>
        </div>
      ) : (
        <div className="flex flex-wrap items-center gap-1.5">
          {(
            [
              ['bloop', 'BlooP (Safe)'],
              ['floop-good', 'FlooP (Halts)'],
              ['floop-inf', 'FlooP (∞ Trap)'],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              onClick={() => {
                setLoopRunning(false);
                onPatchState({ loopKind: id, loopStep: 0 });
              }}
              className={state.loopKind === id ? activePill : pillBtn}
            >
              {label}
            </button>
          ))}
          <button
            onClick={() => {
              onPatchState({ loopStep: 0 });
              setLoopRunning(true);
            }}
            className="inline-flex items-center gap-1 rounded-full bg-sage px-3.5 py-1.5 font-mono text-[11px] font-bold text-stone-950"
          >
            <Play className="h-3 w-3" /> Run
          </button>
        </div>
      )}
    </div>
  );
};
