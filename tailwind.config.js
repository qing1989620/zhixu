/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // ── 品牌蓝紫（对齐知拾 WebColors）──
        zx: {
          brand:       '#6366F1',
          brandHover:  '#5558E8',
          brandActive: '#4F46E5',
          brandSoft:   '#EEF2FF',
          brandSubtle: '#F4F5FF',
          brandEnd:    '#7C3AED',
          // 文字（primary 重定义为 ink，修复双重占用）
          primary:   '#111827',
          secondary: '#6B7280',
          muted:     '#9CA3AF',
          // 背景 / 卡片
          bg:         '#F7F7FA',
          bgSubtle:   '#FAFAFC',
          surface:    '#FFFFFF',
          surfaceSoft:'#F9FAFB',
          border:     '#E5E7EB',
          borderSoft: '#EEF0F4',
          // 语义（仅状态提示）
          success: '#22C55E', successSoft: '#ECFDF3',
          warning: '#F59E0B', warningSoft: '#FFFBEB',
          danger:  '#EF4444', dangerSoft:  '#FEF2F2',
          info:    '#3B82F6', infoSoft:    '#EFF6FF',
          // 兼容旧 accent 用法，统一指向品牌
          accent:  '#6366F1',
        },
        // ── 把 blue / indigo 整体映射到品牌蓝紫，自动迁移场景里的 blue-*/indigo-* ──
        blue: {
          50:  '#F4F5FF',
          100: '#EEF2FF',
          200: '#E0E7FF',
          300: '#C7CCFF',
          400: '#9498F4',
          500: '#6366F1',
          600: '#6366F1',
          700: '#5558E8',
          800: '#4F46E5',
          900: '#4338CA',
        },
        indigo: {
          400: '#8B5CF6',
          500: '#7C3AED',
          600: '#7C3AED',
          700: '#6D28D9',
        },
      },
      borderRadius: {
        'zx':    '18px',
        'zx-sm': '14px',
      },
      boxShadow: {
        'zx-card':       '0 8px 24px rgba(15, 23, 42, 0.05)',
        'zx-card-hover': '0 12px 32px rgba(15, 23, 42, 0.08)',
        'zx-brand':      '0 12px 28px rgba(99, 102, 241, 0.18)',
      },
      fontFamily: {
        sans: ['Inter', '"SF Pro Display"', '"PingFang SC"', '"Microsoft YaHei"', '"Noto Sans SC"', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', '"Fira Code"', 'monospace'],
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'fade-in': 'fadeIn 0.6s ease-out',
        'slide-up': 'slideUp 0.5s ease-out',
      },
      keyframes: {
        fadeIn: { '0%': { opacity: '0' }, '100%': { opacity: '1' } },
        slideUp: { '0%': { opacity: '0', transform: 'translateY(20px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } },
      },
    },
  },
  plugins: [],
}
