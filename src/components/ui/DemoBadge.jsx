import { InfoIcon } from './icons'

// 路径规划卡片左上角 Demo 定位徽标：明确当前为简化演示版，真实产品功能更全面。
export default function DemoBadge({ children = '简化演示版 · 真实产品功能更全面', className = '' }) {
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium bg-zx-brandSubtle text-zx-brandActive border border-zx-brandSoft ${className}`}>
      <InfoIcon className="w-3 h-3" />
      {children}
    </span>
  )
}
