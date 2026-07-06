/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Graphite + Signal — dark-first systems-engineer palette.
        // Keys are retained from the previous theme so existing class names
        // keep working; only the values changed.
        retro: {
          black: '#0E0F13',  // dark base bg / light-mode ink text
          dark: '#16181D',   // dark surface / cards
          gray: '#5B616E',   // muted text
          cream: '#FAFAFB',  // light base bg / dark-mode text
          paper: '#EDEEF1',  // light surface / dark-mode body text (via opacities)
          orange: '#6366F1', // signal accent (electric indigo)
          rust: '#4F46E5',   // accent hover / pressed
          teal: '#38BDF8',   // complementary cyan accent
          green: '#22C55E',
          brown: '#8b6914',
          red: '#EF4444',
          purple: '#8B5CF6',
        },
        // Dedicated light-theme tokens. Kept separate from the `retro` keys
        // (which double as dark-mode text) so light mode can have proper
        // surface separation and readable, eye-friendly contrast without
        // affecting dark mode.
        light: {
          bg: '#EDEFF3',      // page background — soft cool gray, no glare
          surface: '#FFFFFF', // cards — pops against the gray bg
          fill: '#DFE3EA',    // chips / icon buttons — clearly distinct from bg
          ink: '#1B1F28',     // headings / strong text — softened near-black
          muted: '#4B5563',   // body / muted text — ~6.5:1 on bg
          border: '#CDD2DB',  // borders — visible but calm
        },
      },
      fontFamily: {
        sans: ['Geist', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['Geist Mono', 'JetBrains Mono', 'monospace'],
      },
    },
  },
  plugins: [],
}
