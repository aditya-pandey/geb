import React, { useCallback, useEffect, useState } from 'react';
import { BookOpen, Moon, Sun } from 'lucide-react';
import { ALL_ACTS } from './data/acts';
import { GalleryCover } from './components/GalleryCover';
import { SpatialStoryStudio } from './components/SpatialStoryStudio';
import { BeginnersGuide, GuideStep } from './components/BeginnersGuide';

const STORAGE_ACTS_KEY = 'geb_odyssey_completed_acts_v2';
const STORAGE_THEME_KEY = 'geb_odyssey_theme_v2';

export default function App() {
  const [view, setView] = useState<'cover' | 'intro' | 'act'>('cover');
  const [guideStep, setGuideStep] = useState<GuideStep>('intro');
  const [activeActId, setActiveActId] = useState<string>(ALL_ACTS[0].id);

  // Default to Velvet Gallery Nocturne so 3D PBR reflections, portals & bloom look cinema-grade!
  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_THEME_KEY);
      return saved ? saved === 'dark' : true;
    } catch {
      return true;
    }
  });

  const [completedActIds, setCompletedActIds] = useState<Set<string>>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_ACTS_KEY);
      if (raw) return new Set(JSON.parse(raw) as string[]);
    } catch {
      // ignore
    }
    return new Set();
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) root.classList.add('dark');
    else root.classList.remove('dark');
    try {
      localStorage.setItem(STORAGE_THEME_KEY, isDark ? 'dark' : 'light');
    } catch {
      // ignore
    }
  }, [isDark]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [view, activeActId]);

  const openGuide = useCallback((step: GuideStep = 'intro') => {
    setGuideStep(step);
    setView('intro');
  }, []);

  const openAct = useCallback((id: string) => {
    setActiveActId(id);
    setView('act');
  }, []);

  const handleCompleteAct = useCallback((actId: string) => {
    setCompletedActIds((prev) => {
      if (prev.has(actId)) return prev;
      const next = new Set(prev);
      next.add(actId);
      try {
        localStorage.setItem(STORAGE_ACTS_KEY, JSON.stringify(Array.from(next)));
      } catch {
        // ignore
      }
      return next;
    });
  }, []);

  return (
    <div className="flex min-h-screen w-full flex-col bg-paper text-ink lg:h-screen lg:overflow-hidden">
      {/* Slim Architectural Top Chrome */}
      <header className="sticky top-0 z-30 flex h-12 shrink-0 items-center justify-between gap-2 border-b border-rule bg-paper/95 px-4 sm:px-5 backdrop-blur-md select-none">
        <button
          onClick={() => setView('cover')}
          className="flex items-center gap-2 text-left group shrink-0"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-full border border-gold/50 bg-gold/15 font-display text-base font-semibold text-gold group-hover:scale-105 transition">
            ∞
          </span>
          <span className="font-display text-sm sm:text-base font-semibold tracking-tight text-ink whitespace-nowrap">
            Gödel, Escher, Bach <span className="hidden md:inline italic text-gold font-medium text-sm ml-1">Visual Odyssey</span>
          </span>
        </button>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setView(view === 'intro' ? 'cover' : 'intro')}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-sans text-xs font-semibold transition ${
              view === 'intro'
                ? 'border-gold bg-gold text-stone-950'
                : 'border-rule-strong bg-card text-ink hover:border-gold'
            }`}
          >
            <BookOpen className="h-3.5 w-3.5" />
            <span>Beginner’s Guide</span>
          </button>

          <span className="hidden sm:inline font-mono text-[11px] font-semibold text-whisper">
            {completedActIds.size}/{ALL_ACTS.length}
          </span>
          <button
            onClick={() => setIsDark((d) => !d)}
            className="inline-flex items-center gap-1.5 rounded-full border border-rule-strong bg-card px-3 py-1 font-sans text-xs font-semibold text-ink hover:border-gold transition"
          >
            {isDark ? (
              <>
                <Sun className="h-3.5 w-3.5 text-gold" />
                <span className="hidden sm:inline">Daylight</span>
              </>
            ) : (
              <>
                <Moon className="h-3.5 w-3.5 text-cobalt" />
                <span className="hidden sm:inline">Nocturne</span>
              </>
            )}
          </button>
        </div>
      </header>

      {view === 'cover' ? (
        <GalleryCover
          isDark={isDark}
          completedActIds={completedActIds}
          onSelectAct={openAct}
          onOpenIntro={() => openGuide('intro')}
          onOpenLogic={() => openGuide('logic')}
        />
      ) : view === 'intro' ? (
        <BeginnersGuide
          isDark={isDark}
          initialStep={guideStep}
          onSelectAct={openAct}
          onBackToCover={() => setView('cover')}
        />
      ) : (
        <SpatialStoryStudio
          actId={activeActId}
          isDark={isDark}
          onBackToCover={() => setView('cover')}
          onSelectAct={openAct}
          onCompleteAct={handleCompleteAct}
        />
      )}
    </div>
  );
}
