import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          primary: '#0a0a0a',
          secondary: '#141414',
          tertiary: '#1a1a1a',
        },
        text: {
          primary: '#fafafa',
          secondary: '#a1a1aa',
        },
        accent: {
          DEFAULT: '#22c55e',
          hover: '#16a34a',
        },
        border: '#27272a',
      },
    },
  },
  plugins: [],
}

export default config
