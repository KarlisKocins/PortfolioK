import type { Config } from 'tailwindcss'
import animate from 'tailwindcss-animate'

const config: Config = {
  content: ['./app/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Linen, madder red and ink — the colours of a Lielvārde belt.
        paper: { DEFAULT: '#F2EBDD', deep: '#E9E0CE' },
        ink: '#1C1915',
        red: { DEFAULT: '#A8221A', deep: '#8A1B14' },
        mute: '#5F574B',
        line: '#D6CBB6',
      },
      fontFamily: {
        display: ['var(--font-gloock)', 'Georgia', 'serif'],
        serif: ['var(--font-newsreader)', 'Georgia', 'serif'],
        mono: ['var(--font-plex-mono)', 'ui-monospace', 'monospace'],
      },
      maxWidth: {
        shell: '1280px',
      },
      keyframes: {
        weave: {
          from: { opacity: '0', transform: 'translateY(2px)' },
          to: { opacity: '1', transform: 'none' },
        },
      },
      animation: {
        weave: 'weave 0.5s steps(4, end) forwards',
      },
    },
  },
  plugins: [animate],
}

export default config
