import { motion } from 'framer-motion'
import { TargetIcon } from './icons'

// 统一结论卡：每场景底部，左侧品牌强调条 + TargetIcon + 标题 + 核心价值文案，可带 CTA。
// 短页贴底传 className="mt-auto"，长页自然跟随默认 mt-8。
export default function SceneConclusion({ title = '核心价值', children, action, className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2, duration: 0.5 }}
      className={`mt-8 zx-card relative overflow-hidden ${className}`}
    >
      {/* 左侧品牌强调条 */}
      <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-gradient-to-b from-zx-brand to-zx-brandEnd" />
      <div className="pl-7 pr-6 py-5 flex flex-col md:flex-row md:items-center gap-4">
        <div className="flex items-start gap-3 flex-1">
          <div className="w-9 h-9 rounded-zx-sm bg-zx-brandSoft flex items-center justify-center shrink-0">
            <TargetIcon className="w-5 h-5 text-zx-brand" />
          </div>
          <div>
            <div className="text-xs font-semibold text-zx-brandActive mb-1 tracking-wide uppercase">{title}</div>
            <p className="text-sm text-zx-primary leading-relaxed">{children}</p>
          </div>
        </div>
        {action && <div className="shrink-0">{action}</div>}
      </div>
    </motion.div>
  )
}
