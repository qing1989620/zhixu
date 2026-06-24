export default function Pill({ children, tone = 'brand', className = '' }) {
  const tones = {
    brand:   'bg-zx-brandSoft text-zx-brandActive',
    success: 'bg-zx-successSoft text-zx-success',
    warning: 'bg-zx-warningSoft text-zx-warning',
    danger:  'bg-zx-dangerSoft text-zx-danger',
    neutral: 'bg-zx-surfaceSoft text-zx-secondary',
  }
  return (
    <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium ${tones[tone]} ${className}`}>
      {children}
    </span>
  )
}
