import { motion } from 'framer-motion'
import Pill from './Pill'

// 统一场景头：可选步骤徽章 + 标题（支持 ReactNode 品牌高亮）+ 副标题/Pill。
// align="center" 用于对照/总场景，align="left"（默认）用于带步骤的知序介入系列。
export default function SceneHeader({ step, total, title, subtitle, pill, align = 'left' }) {
  const center = align === 'center'
  return (
    <motion.div
      initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className={`mb-8 ${center ? 'text-center' : ''}`}
    >
      {pill && <Pill tone="brand" className="mb-4">{pill}</Pill>}
      {step != null && (
        <span className="inline-flex items-center gap-2">
          <span className="w-7 h-7 rounded-full bg-zx-brand text-white text-xs font-bold flex items-center justify-center shadow-zx-brand">
            {step}/{total}
          </span>
          {subtitle && <span className="text-sm text-zx-secondary">{subtitle}</span>}
        </span>
      )}
      {step != null && title && <div className="h-3" />}
      {title && (
        <h2 className="text-[28px] font-bold text-zx-primary leading-tight">
          {title}
        </h2>
      )}
      {step == null && subtitle && !pill && (
        <p className="text-sm text-zx-secondary mt-2">{subtitle}</p>
      )}
    </motion.div>
  )
}
