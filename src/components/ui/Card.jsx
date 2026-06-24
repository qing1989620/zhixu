export default function Card({ children, className = '', as: Tag = 'div', ...rest }) {
  return (
    <Tag
      className={`bg-zx-surface border border-zx-border rounded-zx shadow-zx-card ${className}`}
      {...rest}
    >
      {children}
    </Tag>
  )
}
