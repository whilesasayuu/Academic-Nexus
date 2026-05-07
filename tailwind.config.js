/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: {
          DEFAULT: '#18101c',
          dim: '#130b17',
          bright: '#3f3643',
        },
        neon: {
          purple: '#e6b4ff',
          cyan: '#00f5fc',
          green: '#2ae500',
        }
      },
      fontFamily: {
        sans: ['Space Grotesk', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
        pixel: ['"Press Start 2P"', 'cursive'],
      },
      boxShadow: {
        'neon-purple': '0 0 10px #e6b4ff, 0 0 20px #e6b4ff',
        'neon-cyan': '0 0 10px #00f5fc, 0 0 20px #00f5fc',
        'hard-retro': '4px 4px 0px 0px #18101c',
      },
      backgroundImage: {
        'scanlines': 'linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.25) 50%), linear-gradient(90deg, rgba(255, 0, 0, 0.06), rgba(0, 255, 0, 0.02), rgba(0, 0, 255, 0.06))',
      },
    },
  },
  plugins: [],
}
