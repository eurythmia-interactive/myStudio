/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        // --- BACKGROUNDS (via CSS variables for dark/light toggle) ---
        bg: {
          DEFAULT: 'var(--bg)',
          raised: 'var(--bg-raised)',
          subtle: 'var(--bg-subtle)',
          cream: '#F5F5F0',       // light mode alternative (fixed)
        },
        // --- TEXT (via CSS variables for dark/light toggle) ---
        text: {
          DEFAULT: 'var(--text)',
          muted: 'var(--text-muted)',
          inverse: 'var(--text-inverse)',
        },
        // --- BORDERS (via CSS variables for dark/light toggle) ---
        border: {
          DEFAULT: 'var(--border)',
          strong: 'var(--border-strong)',
          subtle: 'var(--border-subtle)',
        },
        // --- ACCENT (brass/gold — use sparingly) ---
        accent: {
          DEFAULT: '#C5A059',     // bright brass — for fills, borders, icons
          hover: '#D4B06A',
          muted: '#8A7340',
          ink: 'var(--accent-ink)', // darkened brass — for text/links (theme-aware)
        },
      },
      fontFamily: {
        // Editorial serif — for headlines and display text
        display: ['"Fraunces"', 'Georgia', 'serif'],
        // Neutral sans — for UI, body, navigation
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        // Monospace — for technical readouts, code, data
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      fontSize: {
        // Display scale (headlines) — uses fluid-ish sizing
        'display-xl': ['clamp(3.5rem, 8vw, 7rem)', { lineHeight: '0.95', letterSpacing: '-0.02em' }],
        'display-lg': ['clamp(2.5rem, 5vw, 4.5rem)', { lineHeight: '1.0', letterSpacing: '-0.02em' }],
        'display-md': ['clamp(1.75rem, 3vw, 2.75rem)', { lineHeight: '1.1', letterSpacing: '-0.01em' }],
        // UI scale
        'ui-lg': ['1.125rem', { lineHeight: '1.5' }],
        'ui-base': ['1rem', { lineHeight: '1.6' }],
        'ui-sm': ['0.875rem', { lineHeight: '1.5' }],
        'ui-xs': ['0.75rem', { lineHeight: '1.5' }],
        // Label scale — tracked out, uppercase feel
        'label': ['0.6875rem', { lineHeight: '1', letterSpacing: '0.15em' }],
      },
      spacing: {
        // Extended spacing for generous "museum wall" whitespace
        '18': '4.5rem',
        '22': '5.5rem',
        '26': '6.5rem',
        '30': '7.5rem',
        '34': '8.5rem',
        '38': '9.5rem',
        'section': 'clamp(6rem, 12vh, 10rem)', // standard section padding
      },
      borderRadius: {
        'sm': '2px',   // micro corners — default for this aesthetic
        'DEFAULT': '2px',
        'md': '4px',
      },
      transitionTimingFunction: {
        // Motion tokens — slow, elegant, physical
        'museum': 'cubic-bezier(0.22, 1, 0.36, 1)',
        'museum-in': 'cubic-bezier(0.64, 0, 0.08, 1)',
      },
      transitionDuration: {
        'slow': '700ms',
        'museum': '500ms',
        'fast': '200ms',
      },
      animation: {
        'fade-in': 'fadeIn 700ms cubic-bezier(0.22, 1, 0.36, 1) both',
        'fade-up': 'fadeUp 700ms cubic-bezier(0.22, 1, 0.36, 1) both',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
};
