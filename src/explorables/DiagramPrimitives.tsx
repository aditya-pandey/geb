import React from 'react';

export interface DiagramTheme {
  ink: string;
  body: string;
  muted: string;
  surface: string;
  panel: string;
  border: string;
  borderStrong: string;
  gold: string;
  cobalt: string;
  sage: string;
  vermilion: string;
}

export function getDiagramTheme(isDark: boolean): DiagramTheme {
  return isDark
    ? {
        ink: '#f5f6fa',
        body: '#b8bfd0',
        muted: '#7d869b',
        surface: '#111520',
        panel: '#161b28',
        border: 'rgba(245, 246, 250, 0.10)',
        borderStrong: 'rgba(245, 246, 250, 0.20)',
        gold: '#f0b444',
        cobalt: '#609aff',
        sage: '#34d3a8',
        vermilion: '#fb6a56',
      }
    : {
        ink: '#111318',
        body: '#373c48',
        muted: '#6c7280',
        surface: '#f8f6f1',
        panel: '#ffffff',
        border: 'rgba(17, 19, 24, 0.10)',
        borderStrong: 'rgba(17, 19, 24, 0.20)',
        gold: '#c47f12',
        cobalt: '#2563eb',
        sage: '#0d9488',
        vermilion: '#dc352a',
      };
}

interface StageShellProps {
  eyebrow: string;
  badge?: React.ReactNode;
  footer?: React.ReactNode;
  children: React.ReactNode;
}

/**
 * Unified stage shell guaranteeing zero floating overlap, crisp HTML typography,
 * generous breathing room on both narrow 360px phones and desktop monitors, and
 * one unmistakable design system across every single diagram.
 */
export const StageShell: React.FC<StageShellProps> = ({
  eyebrow,
  badge,
  footer,
  children,
}) => {
  return (
    <div className="flex h-full w-full flex-col justify-between gap-3 p-3.5 sm:p-5 select-none">
      {/* Unified Header Row (HTML, wraps cleanly, never collides!) */}
      <div className="flex flex-wrap items-center justify-between gap-2 shrink-0">
        <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.08em] text-whisper">
          {eyebrow}
        </span>
        {badge && <div className="flex flex-wrap items-center gap-1.5">{badge}</div>}
      </div>

      {/* Main Visual Canvas Area */}
      <div className="flex flex-1 min-h-0 w-full flex-col items-center justify-center">
        {children}
      </div>

      {/* Optional Unified Footer Caption */}
      {footer && (
        <div className="shrink-0 rounded-xl border border-rule bg-card/90 px-3.5 py-2 text-center text-xs leading-relaxed text-body">
          {footer}
        </div>
      )}
    </div>
  );
};
