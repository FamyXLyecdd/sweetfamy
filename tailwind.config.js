/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Zenless Zone Zero inspired color palette
        zzz: {
          dark: '#0a0a0f',
          darker: '#050508',
          accent: '#00d4ff',
          accent2: '#ff6b35',
          purple: '#9d4edd',
          pink: '#ff006e',
          yellow: '#ffbe0b',
          green: '#00f5d4',
          gray: {
            900: '#121218',
            800: '#1a1a24',
            700: '#252532',
            600: '#32324a',
            500: '#4a4a6a',
            400: '#6b6b8a',
            300: '#9090aa',
          }
        }
      },
      fontFamily: {
        'zzz': ['Rajdhani', 'sans-serif'],
        'cyber': ['Orbitron', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'zzz-gradient': 'linear-gradient(135deg, #0a0a0f 0%, #1a1a24 50%, #0a0a0f 100%)',
        'cyber-grid': 'linear-gradient(transparent 0%, rgba(0, 212, 255, 0.03) 50%, transparent 100%)',
      },
      boxShadow: {
        'zzz': '0 0 20px rgba(0, 212, 255, 0.3)',
        'zzz-lg': '0 0 40px rgba(0, 212, 255, 0.4)',
        'accent': '0 0 30px rgba(255, 107, 53, 0.4)',
      },
      animation: {
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
        'slide-up': 'slide-up 0.3s ease-out',
        'glitch': 'glitch 0.3s ease-in-out',
        'scan': 'scan 2s linear infinite',
      },
      keyframes: {
        'pulse-glow': {
          '0%, 100%': { boxShadow: '0 0 20px rgba(0, 212, 255, 0.3)' },
          '50%': { boxShadow: '0 0 40px rgba(0, 212, 255, 0.6)' },
        },
        'slide-up': {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        'glitch': {
          '0%, 100%': { transform: 'translate(0)' },
          '20%': { transform: 'translate(-2px, 2px)' },
          '40%': { transform: 'translate(2px, -2px)' },
          '60%': { transform: 'translate(-2px, -2px)' },
          '80%': { transform: 'translate(2px, 2px)' },
        },
        'scan': {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100%)' },
        },
      },
    },
  },
  plugins: [],
}
