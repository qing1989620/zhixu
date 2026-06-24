import { InfoIcon } from './icons'

// 设计稿要求的「Demo 说明」组件：解释当前为高度简化演示，真实产品更完整。
export default function DemoNote({ title = 'Demo 说明', children, className = '' }) {
  return (
    <div className={`flex gap-3 zx-demo-note ${className}`}>
      <InfoIcon className="w-4 h-4 mt-0.5 shrink-0 text-zx-brand" />
      <div>
        <div className="text-xs font-semibold text-zx-brandActive mb-1">{title}</div>
        <p className="text-[13px] leading-relaxed text-zx-secondary">{children}</p>
      </div>
    </div>
  )
}
