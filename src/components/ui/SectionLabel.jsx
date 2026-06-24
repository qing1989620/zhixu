export default function SectionLabel({ children, className = '' }) {
  return (
    <h3 className={`text-xs font-semibold uppercase tracking-wide text-zx-secondary ${className}`}>
      {children}
    </h3>
  )
}
