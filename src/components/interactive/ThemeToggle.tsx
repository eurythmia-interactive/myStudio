import React, { useState, useEffect } from 'react';

interface ThemeToggleProps {
  toLightLabel?: string;
  toDarkLabel?: string;
}

export default function ThemeToggle({
  toLightLabel = 'Switch to light mode',
  toDarkLabel = 'Switch to dark mode',
}: ThemeToggleProps) {
  const [isLight, setIsLight] = useState(false);

  useEffect(() => {
    // Sync with initial state set by blocking script
    setIsLight(document.documentElement.classList.contains('light'));
  }, []);

  const toggle = () => {
    const next = !isLight;
    setIsLight(next);
    document.documentElement.classList.toggle('light', next);
    localStorage.setItem('theme', next ? 'light' : 'dark');
  };

  return (
    <button
      onClick={toggle}
      className="relative w-10 h-10 flex items-center justify-center text-text hover:text-accent-ink transition-colors border border-border hover:border-accent-ink"
      aria-label={isLight ? toDarkLabel : toLightLabel}
    >
      {/* Sun icon (shown in dark mode → click to go light) */}
      <svg
        className={`w-4 h-4 absolute transition-all duration-300 ${
          isLight ? 'opacity-0 rotate-90 scale-0' : 'opacity-100 rotate-0 scale-100'
        }`}
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        strokeWidth={1.5}
      >
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32l1.41-1.41" />
      </svg>

      {/* Moon icon (shown in light mode → click to go dark) */}
      <svg
        className={`w-4 h-4 absolute transition-all duration-300 ${
          isLight ? 'opacity-100 rotate-0 scale-100' : 'opacity-0 -rotate-90 scale-0'
        }`}
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        strokeWidth={1.5}
      >
        <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
      </svg>
    </button>
  );
}
