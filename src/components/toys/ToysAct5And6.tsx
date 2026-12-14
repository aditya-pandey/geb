import React, { useState } from 'react';
import { Dna, Eye, KeyRound, Lock, ShieldAlert, Sparkles, Zap } from 'lucide-react';
import { playShatterEffect, playSoftClick } from '../../utils/bachSynth';

/* ============================================================================
   ACT 5 TOY: LIVE GÖDEL SPY-CODE ENCODER & TWO-LEVEL VISION
   ============================================================================ */
const GODEL_TABLE: Record<string, { code: string; meaning: string; color: string }> = {
  '0': { code: '666', meaning: 'zero', color: '#c27803' },
  S: { code: '123', meaning: 'successor (+1)', color: '#1d4ed8' },
  '=': { code: '111', meaning: 'equals', color: '#0f766e' },
  '+': { code: '112', meaning: 'plus', color: '#d93829' },
  '(': { code: '362', meaning: 'open paren', color: '#78716c' },
  ')': { code: '323', meaning: 'close paren', color: '#78716c' },
  '∀': { code: '626', meaning: 'for every', color: '#7c3aed' },
  a: { code: '262', meaning: 'number a', color: '#1d4ed8' },
  ':': { code: '636', meaning: 'such that', color: '#78716c' },
  '~': { code: '223', meaning: 'NOT', color: '#d93829' },
};

const PRESETS = [
  { label: '0 = 0', formula: '0=0', english: 'Zero equals zero (basic truth!)' },
  { label: '1 + 1 = 2', formula: '(S0+S0)=SS0', english: 'Successor(0) + Successor(0) = Successor(Successor(0))!' },
  { label: '∀a: a = a', formula: '∀a:a=a', english: 'Every number equals itself!' },
  { label: '~S0 = 0', formula: '~S0=0', english: '1 does NOT equal 0 (first Peano axiom!)' },
];

export const GodelEncoderToy: React.FC = () => {
  const [formula, setFormula] = useState('(S0+S0)=SS0');
  const [twoLevel, setTwoLevel] = useState(false);

  const symbols = formula.split('').filter((ch) => GODEL_TABLE[ch]);
  const fullNumber = symbols.map((s) => GODEL_TABLE[s].code).join('');

  const appendTile = (sym: string) => {
    if (formula.length >= 14) return;
    playSoftClick(sym === '0' ? 0 : sym === 'S' ? 4 : 7);
    setFormula((f) => f + sym);
  };

  return (
    <div className="space-y-4">
      {/* Formula Presets */}
      <div className="flex flex-wrap items-center gap-1.5">
        <span className="font-mono text-[11px] uppercase text-whisper mr-1">Try a formula:</span>
        {PRESETS.map((p) => (
          <button
            key={p.formula}
            onClick={() => {
              playSoftClick(3);
              setFormula(p.formula);
            }}
            className={`rounded-full px-3 py-1 font-mono text-xs font-semibold transition ${
              formula === p.formula
                ? 'bg-cobalt text-white'
                : 'border border-rule bg-card text-body hover:border-rule-strong'
            }`}
          >
            {p.label}
          </button>
        ))}
        <button
          onClick={() => setFormula('')}
          className="ml-auto rounded-full border border-rule bg-card px-2.5 py-1 font-mono text-[11px] text-whisper hover:text-ink"
        >
          Clear
        </button>
      </div>

      {/* Clickable Symbol Keypad */}
      <div className="flex flex-wrap gap-1.5 rounded-xl border border-rule bg-paper p-2.5">
        {Object.entries(GODEL_TABLE).map(([sym, info]) => (
          <button
            key={sym}
            onClick={() => appendTile(sym)}
            className="flex items-center gap-1.5 rounded-lg border border-rule bg-card px-2.5 py-1.5 font-mono text-xs hover:border-cobalt transition"
            title={info.meaning}
          >
            <span className="font-bold text-ink">{sym}</span>
            <span className="text-[10px] text-whisper">→ {info.code}</span>
          </button>
        ))}
      </div>

      {/* Symbol-to-Spy-Code Animated Bridge */}
      <div className="rounded-2xl border border-rule bg-paper/90 p-5 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5 font-mono text-[11px] uppercase text-whisper">
            <KeyRound className="h-3.5 w-3.5 text-gold" />
            <span>Hofstadter 3-Digit Gödel Spy Code</span>
          </div>
          <span className="font-mono text-[11px] text-cobalt font-semibold">
            {symbols.length} symbols → {fullNumber.length} digits
          </span>
        </div>

        <div className="flex flex-wrap justify-center gap-2 py-2">
          {symbols.length === 0 ? (
            <span className="text-xs text-whisper py-4">Click tiles above to build a TNT statement!</span>
          ) : (
            symbols.map((sym, idx) => {
              const info = GODEL_TABLE[sym];
              return (
                <div
                  key={idx}
                  className="flex flex-col items-center rounded-xl border border-rule bg-card px-2.5 py-2 shadow-sm min-w-[48px]"
                >
                  <span className="font-mono text-base font-bold" style={{ color: info.color }}>
                    {sym}
                  </span>
                  <span className="text-[9px] text-whisper my-0.5">↓</span>
                  <span className="font-mono text-xs font-semibold text-ink">{info.code}</span>
                </div>
              );
            })
          )}
        </div>

        {/* Assembled Giant Integer */}
        {fullNumber && (
          <div className="rounded-xl border border-gold/40 bg-gold/10 p-3.5 text-center space-y-1">
            <div className="font-mono text-[10px] uppercase tracking-wider text-gold font-bold">
              One Single Pure Integer (The Formula’s Gödel Number!)
            </div>
            <div className="break-all font-mono text-base sm:text-lg font-bold tracking-wider text-ink">
              {fullNumber}
            </div>
          </div>
        )}
      </div>

      {/* Two-Level Vision Switch */}
      <div className="rounded-2xl border border-cobalt/35 bg-cobalt/5 p-4 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 font-serif text-sm font-bold text-ink">
            <Eye className="h-4 w-4 text-cobalt" />
            <span>Two-Level Vision: How Numbers Talk About Proofs</span>
          </div>
          <button
            onClick={() => {
              playSoftClick(twoLevel ? 0 : 7);
              setTwoLevel((v) => !v);
            }}
            className={`rounded-full px-3.5 py-1 text-xs font-semibold transition ${
              twoLevel
                ? 'bg-cobalt text-white'
                : 'border border-cobalt/50 bg-card text-cobalt hover:bg-cobalt/10'
            }`}
          >
            {twoLevel ? 'Viewing Hidden Proof Level' : 'Flip to Proof Level'}
          </button>
        </div>

        <div className="rounded-xl border border-rule bg-card p-3.5 text-xs leading-relaxed text-body">
          {twoLevel ? (
            <span>
              <strong className="text-cobalt">HIDDEN LOGICAL LEVEL:</strong> Checking whether
              integer <code className="font-mono text-ink">p</code> is a valid step-by-step proof of
              formula <code className="font-mono text-ink">{fullNumber.slice(0, 12) || 'f'}…</code>{' '}
              is just testing if the digits of <code className="font-mono">p</code> transform cleanly
              by TNT’s rules! Thus an ordinary number equation can secretly ask:{' '}
              <em className="text-ink font-semibold">"Does a proof of this formula exist?"</em>
            </span>
          ) : (
            <span>
              <strong className="text-gold">SURFACE ARITHMETIC LEVEL:</strong> To a "prison guard"
              who only knows numbers, <code className="font-mono text-ink">{fullNumber.slice(0, 12) || '666111666'}…</code>{' '}
              is just an ordinary giant integer—you can add it, multiply it, or check its prime
              factors like any other number!
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
   ACT 6 TOY: THE QUINING MIRROR, LIVING DNA QUINE & INCOMPLETENESS TRAP
   ============================================================================ */
const QUINE_FRAGMENTS = [
  {
    id: 'classic',
    frag: 'yields falsehood when preceded by its quotation',
    note: 'Quine’s famous paradox — points straight at ITSELF without ever saying "I" or "this"!',
  },
  {
    id: 'fun',
    frag: 'is a delightfully tricky sentence when quined',
    note: 'Completely true AND self-referential — zero paradox, pure mirror magic!',
  },
  {
    id: 'godel',
    frag: 'has NO proof inside TNT when quined',
    note: 'THE GÖDEL SENTENCE G!! Swapping "false" for "unprovable" breaks completeness forever!',
  },
];

export const QuineIncompletenessToy: React.FC = () => {
  const [tab, setTab] = useState<'quine' | 'dna' | 'trap'>('quine');
  const [fragIdx, setFragIdx] = useState(0);
  const [quined, setQuined] = useState(false);

  // DNA mode toggle
  const [dnaMode, setDnaMode] = useState<'active' | 'passive'>('active');

  // Incompleteness Trap state
  const [trapOutcome, setTrapOutcome] = useState<'idle' | 'proves' | 'unprovable' | 'patched'>('idle');
  const [patchCount, setPatchCount] = useState(0);

  const chosen = QUINE_FRAGMENTS[fragIdx];

  return (
    <div className="space-y-4">
      <div className="flex gap-1.5 rounded-full border border-rule bg-paper p-1">
        {(
          [
            ['quine', '1. Quine Mirror'],
            ['dna', '2. Living DNA'],
            ['trap', '3. Incompleteness Trap'],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            onClick={() => setTab(id)}
            className={`flex-1 rounded-full py-1.5 text-xs font-semibold transition ${
              tab === id ? 'bg-card text-ink shadow-sm' : 'text-whisper hover:text-ink'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* TAB 1: QUINING MACHINE */}
      {tab === 'quine' && (
        <div className="rounded-2xl border border-rule bg-paper/90 p-5 space-y-4">
          <div className="flex flex-wrap gap-1.5">
            {QUINE_FRAGMENTS.map((f, idx) => (
              <button
                key={f.id}
                onClick={() => {
                  playSoftClick(idx * 3);
                  setFragIdx(idx);
                  setQuined(false);
                }}
                className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                  fragIdx === idx
                    ? 'bg-vermilion text-white'
                    : 'border border-rule bg-card text-body hover:text-ink'
                }`}
              >
                {idx === 0 ? 'Classic Paradox' : idx === 1 ? 'Playful Quine' : 'Gödel’s Blueprint!'}
              </button>
            ))}
          </div>

          <div className="rounded-xl border border-rule bg-card p-4 space-y-3 text-center">
            <div className="font-mono text-[10px] uppercase tracking-wider text-whisper">
              {quined ? 'SELF-REFERENTIAL SENTENCE CREATED!' : 'Ordinary Incomplete Fragment'}
            </div>

            {!quined ? (
              <div className="font-serif text-lg italic text-body py-2">
                "… {chosen.frag}."
              </div>
            ) : (
              <div className="font-serif text-lg leading-relaxed py-2 space-y-2">
                <div>
                  <span className="rounded-lg bg-gold/20 px-2 py-0.5 text-gold font-semibold">
                    “{chosen.frag}”
                  </span>{' '}
                  <span className="rounded-lg bg-vermilion/15 px-2 py-0.5 text-vermilion font-semibold">
                    {chosen.frag}.
                  </span>
                </div>
                <div className="flex justify-center gap-4 font-mono text-[10px] pt-1">
                  <span className="text-gold">↑ Passive Quoted Subject (Data)</span>
                  <span className="text-vermilion">↑ Active Predicate (Code)</span>
                </div>
              </div>
            )}

            <button
              onClick={() => {
                playSoftClick(quined ? 0 : 9);
                setQuined((q) => !q);
              }}
              className="inline-flex items-center gap-2 rounded-full bg-vermilion px-5 py-2 text-xs font-bold text-white shadow-sm hover:brightness-110 transition"
            >
              <Sparkles className="h-3.5 w-3.5" />
              {quined ? 'Reset Fragment' : 'QUINE IT! (Quote + Repeat)'}
            </button>
          </div>

          <p className="text-xs leading-relaxed text-body">{chosen.note}</p>
        </div>
      )}

      {/* TAB 2: LIVING DNA QUINE */}
      {tab === 'dna' && (
        <div className="rounded-2xl border border-rule bg-paper/90 p-5 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 font-serif text-sm font-bold text-ink">
              <Dna className="h-4 w-4 text-sage" />
              <span>One DNA Strand — Two Completely Different Jobs!</span>
            </div>
            <div className="flex gap-1.5">
              <button
                onClick={() => {
                  playSoftClick(4);
                  setDnaMode('active');
                }}
                className={`rounded-full px-3 py-1 text-xs font-semibold ${
                  dnaMode === 'active' ? 'bg-sage text-white' : 'border border-rule bg-card text-body'
                }`}
              >
                Use as CODE
              </button>
              <button
                onClick={() => {
                  playSoftClick(8);
                  setDnaMode('passive');
                }}
                className={`rounded-full px-3 py-1 text-xs font-semibold ${
                  dnaMode === 'passive' ? 'bg-gold text-white' : 'border border-rule bg-card text-body'
                }`}
              >
                Copy as DATA
              </button>
            </div>
          </div>

          <div className="rounded-xl border border-rule bg-card p-5 text-center space-y-3">
            {/* DNA Base Sequence */}
            <div className="flex justify-center gap-1.5 font-mono text-sm font-bold">
              {['A', 'T', 'G', 'C', 'C', 'A', 'T', 'G', 'A', 'C'].map((b, i) => (
                <span
                  key={i}
                  className={`flex h-9 w-7 items-center justify-center rounded-lg border ${
                    dnaMode === 'active'
                      ? 'border-sage/50 bg-sage/15 text-sage'
                      : 'border-gold/50 bg-gold/15 text-gold'
                  }`}
                >
                  {b}
                </span>
              ))}
            </div>

            <div className="text-xs font-mono text-whisper">
              {dnaMode === 'active'
                ? '↓ Ribosome EXECUTES DNA instructions ↓'
                : '↓ Polymerase PHOTOCOPIES DNA letters literally ↓'}
            </div>

            <div
              className={`rounded-xl border p-3.5 text-xs leading-relaxed ${
                dnaMode === 'active'
                  ? 'border-sage/40 bg-sage/10 text-ink'
                  : 'border-gold/40 bg-gold/10 text-ink'
              }`}
            >
              {dnaMode === 'active' ? (
                <>
                  <strong>ACTIVE CODE MODE (Translation):</strong> The cell reads codons as
                  instructions to assemble <strong>Proteins & Enzymes</strong> — including the very
                  Polymerase copying machine itself!
                </>
              ) : (
                <>
                  <strong>PASSIVE DATA MODE (Transcription/Replication):</strong> Now that enzyme
                  ignores what DNA "means" and photocopies{' '}
                  <code className="font-mono font-bold">ATGCCATGAC</code> verbatim into a brand-new
                  daughter cell — a living biological Quine!
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: PLAY SYSTEM DESIGNER — THE INCOMPLETENESS TRAP */}
      {tab === 'trap' && (
        <div className="rounded-2xl border border-rule bg-paper/90 p-5 space-y-4">
          <div className="rounded-xl border border-vermilion/40 bg-vermilion/8 p-4 text-center">
            <div className="font-mono text-[10px] uppercase tracking-wider text-vermilion font-bold">
              Gödel’s Sentence {patchCount === 0 ? 'G' : `G${'′'.repeat(patchCount)}`}
            </div>
            <div className="mt-1 font-serif text-lg font-bold text-ink">
              “This sentence has NO proof inside TNT{patchCount > 0 ? ` + ${patchCount} patch${patchCount > 1 ? 'es' : ''}` : ''}.”
            </div>
          </div>

          <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
            <button
              onClick={() => {
                playShatterEffect();
                setTrapOutcome('proves');
              }}
              className="rounded-xl border border-rule bg-card p-3 text-left hover:border-vermilion transition"
            >
              <div className="flex items-center gap-1.5 font-mono text-xs font-bold text-vermilion">
                <ShieldAlert className="h-3.5 w-3.5" /> Suppose TNT Proves G
              </div>
              <p className="mt-1 text-[11px] text-body">What happens if G gets proven?</p>
            </button>

            <button
              onClick={() => {
                playSoftClick(7);
                setTrapOutcome('unprovable');
              }}
              className="rounded-xl border border-rule bg-card p-3 text-left hover:border-sage transition"
            >
              <div className="flex items-center gap-1.5 font-mono text-xs font-bold text-sage">
                <Lock className="h-3.5 w-3.5" /> Suppose TNT Can’t Prove G
              </div>
              <p className="mt-1 text-[11px] text-body">Check whether G is TRUE!</p>
            </button>

            <button
              onClick={() => {
                playSoftClick(10);
                setPatchCount((c) => Math.min(4, c + 1));
                setTrapOutcome('patched');
              }}
              className="rounded-xl border border-rule bg-card p-3 text-left hover:border-gold transition"
            >
              <div className="flex items-center gap-1.5 font-mono text-xs font-bold text-gold">
                <Zap className="h-3.5 w-3.5" /> Patch TNT: Add G as Axiom!
              </div>
              <p className="mt-1 text-[11px] text-body">Try to outsmart Gödel!</p>
            </button>
          </div>

          {trapOutcome !== 'idle' && (
            <div
              className={`rounded-xl border p-4 text-xs leading-relaxed ${
                trapOutcome === 'proves'
                  ? 'border-vermilion/50 bg-vermilion/10 text-ink'
                  : trapOutcome === 'unprovable'
                  ? 'border-sage/50 bg-sage/10 text-ink'
                  : 'border-gold/50 bg-gold/10 text-ink'
              }`}
            >
              {trapOutcome === 'proves' && (
                <>
                  <strong className="text-vermilion">💥 BOOM! CONTRADICTION (INCONSISTENT)!</strong>{' '}
                  If TNT proves G, then G’s claim ("I have no proof") is FALSE! That means TNT just
                  proved a false statement—shattering the entire rulebook like Mr. Crab’s phonograph!
                </>
              )}
              {trapOutcome === 'unprovable' && (
                <>
                  <strong className="text-sage">✨ INCOMPLETE! G IS TRUE YET UNPROVABLE!</strong>{' '}
                  Because TNT never proves G, what G says ("I have no proof in TNT") is literally
                  100% TRUE! You just stepped OUTSIDE TNT (just like the MU-puzzle!) and saw a
                  mathematical truth that TNT itself can NEVER prove!
                </>
              )}
              {trapOutcome === 'patched' && (
                <>
                  <strong className="text-gold">
                    🌀 NICE TRY! MEET G{'′'.repeat(patchCount)}!
                  </strong>{' '}
                  Adding G as a new rule creates a slightly bigger consistent system — which
                  immediately has its OWN Gödel numbering and its OWN brand-new unprovable truth{' '}
                  <strong>G{'′'.repeat(patchCount)}</strong>! No finite rulebook can EVER catch all
                  of truth!
                </>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
