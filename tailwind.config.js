/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        tvk: {
          red: '#E5121C',
          'red-deep': '#B30911',
          coral: '#FF6E5C',
          peach: '#FFC9BC',
          cream: '#FFF8F3',
        },
        ink: {
          DEFAULT: '#0F1115',
          2: '#4A4F5A',
          3: '#8A8F9B',
        },
        surface: {
          DEFAULT: '#FFFFFF',
          tint: '#FFF8F3',
        },
        status: {
          success: '#16A34A',
          warn: '#F59E0B',
          error: '#DC2626',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Satoshi', 'Inter', 'system-ui', 'sans-serif'],
        tamil: ['"Noto Sans Tamil"', 'Inter', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      fontSize: {
        // Type scale
        display: ['40px', { lineHeight: '44px', letterSpacing: '-0.02em', fontWeight: '700' }],
        h1: ['28px', { lineHeight: '34px', letterSpacing: '-0.01em', fontWeight: '600' }],
        h2: ['22px', { lineHeight: '28px', fontWeight: '600' }],
        body: ['16px', { lineHeight: '24px', fontWeight: '400' }],
        caption: ['13px', { lineHeight: '18px', fontWeight: '500' }],
      },
      borderRadius: {
        sm: '8px',
        md: '14px',
        lg: '20px',
        xl: '28px',
        '2xl': '36px',
      },
      boxShadow: {
        e1: '0 1px 2px rgba(15,17,21,0.04)',
        e2: '0 4px 16px rgba(15,17,21,0.06)',
        e3: '0 12px 32px rgba(229,18,28,0.18)',
        e4: '0 24px 60px rgba(15,17,21,0.10)',
      },
      spacing: {
        // 8px base; 4/8/12/16/20/24/32/40/56/80
        4.5: '18px',
        7.5: '30px',
        13: '52px',
      },
      backgroundImage: {
        'hero-gradient':
          'radial-gradient(120% 120% at 84% 8%, #E5121C 0%, #FF4F43 18%, #FF7867 38%, #FF9080 62%, #FFA694 100%)',
        'hero-gradient-soft':
          'linear-gradient(180deg, #FFF8F3 0%, #FFC9BC 100%)',
      },
      transitionTimingFunction: {
        'out-expo': 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
      transitionDuration: {
        280: '280ms',
        120: '120ms',
      },
    },
  },
  plugins: [],
};
