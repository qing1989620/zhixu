export default function PrimaryButton({ children, variant = 'gradient', className = '', ...rest }) {
  const base =
    'inline-flex items-center justify-center gap-2 h-11 px-7 rounded-zx-sm ' +
    'font-medium text-sm text-white transition-all duration-200 active:scale-95 ' +
    'disabled:opacity-40 disabled:cursor-not-allowed'
  const styles = {
    gradient: 'bg-gradient-to-r from-zx-brand to-zx-brandEnd shadow-zx-brand hover:brightness-105',
    solid:    'bg-zx-brand hover:bg-zx-brandHover shadow-zx-brand',
  }
  return (
    <button className={`${base} ${styles[variant]} ${className}`} {...rest}>
      {children}
    </button>
  )
}
