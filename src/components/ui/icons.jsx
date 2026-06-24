// 内联线性 SVG 图标（替代 emoji）。用 className 控制 w-/h-/text-color。
const Svg = ({ children, className = 'w-4 h-4' }) => (
  <svg
    viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
    strokeLinecap="round" strokeLinejoin="round" className={className}
  >
    {children}
  </svg>
)

export const CheckIcon      = (p) => <Svg {...p}><path d="M20 6 9 17l-5-5" /></Svg>
export const CrossIcon      = (p) => <Svg {...p}><path d="M18 6 6 18M6 6l12 12" /></Svg>
export const AlertIcon      = (p) => <Svg {...p}><path d="M12 9v4m0 4h.01M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z" /></Svg>
export const LockIcon       = (p) => <Svg {...p}><rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></Svg>
export const ArrowRightIcon = (p) => <Svg {...p}><path d="M5 12h14M13 6l6 6-6 6" /></Svg>
export const ClockIcon      = (p) => <Svg {...p}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></Svg>
export const InfoIcon       = (p) => <Svg {...p}><circle cx="12" cy="12" r="9" /><path d="M12 11v5m0-8h.01" /></Svg>
export const TargetIcon     = (p) => <Svg {...p}><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1" /></Svg>
