import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { studentProfile, genericPath, personalizedPath, statusConfig } from '../data/profileData'
import PageShell from './ui/PageShell'
import Card from './ui/Card'
import Pill from './ui/Pill'
import DemoNote from './ui/DemoNote'
import PrimaryButton from './ui/PrimaryButton'
import { ArrowRightIcon } from './ui/icons'

const ConfidenceBar = ({ confidence, status, label, index }) => {
  const pct = confidence !== null ? Math.round(confidence * 100) : null
  const cfg = statusConfig[status]

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.08 * index, duration: 0.5 }}
      className="flex items-center gap-4 py-2.5"
    >
      <div className="w-28 text-sm font-medium text-zx-primary truncate">{label}</div>
      <div className="flex-1 h-2 bg-zx-surfaceSoft rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: pct !== null ? `${pct}%` : '0%' }}
          transition={{ delay: 0.3 + 0.08 * index, duration: 0.8, ease: 'easeOut' }}
          className="h-full rounded-full"
          style={{ backgroundColor: cfg.color }}
        />
      </div>
      <div className="w-12 text-right text-sm font-bold tabular-nums" style={{ color: cfg.color }}>
        {pct !== null ? `${pct}%` : '—'}
      </div>
      <div className="w-20 text-xs" style={{ color: cfg.color }}>
        {cfg.label}
      </div>
    </motion.div>
  )
}

const PathStep = ({ step, isZhixu, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay, duration: 0.4 }}
    className={`flex items-center gap-2.5 px-3 py-2.5 rounded-zx-sm text-sm ${
      isZhixu
        ? 'bg-zx-brandSoft border border-zx-brand/30'
        : 'bg-zx-surfaceSoft border border-zx-border'
    }`}
  >
    <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
      isZhixu ? 'bg-zx-brand text-white' : 'bg-zx-muted text-white'
    }`}>
      {step.step}
    </span>
    <span className={isZhixu ? 'text-zx-brandActive font-medium' : 'text-zx-secondary'}>
      {step.label}
    </span>
    {step.reason && (
      <span className={`text-xs ml-auto ${isZhixu ? 'text-zx-brand' : 'text-zx-muted'}`}>
        {step.reason}
      </span>
    )}
  </motion.div>
)

export default function Scene0_Profile({ onNext }) {
  const [showComparison, setShowComparison] = useState(false)
  const [showInsight, setShowInsight] = useState(false)

  useEffect(() => {
    const t1 = setTimeout(() => setShowComparison(true), 1200)
    const t2 = setTimeout(() => setShowInsight(true), 2500)
    return () => { clearTimeout(t1); clearTimeout(t2) }
  }, [])

  return (
    <PageShell>
      {/* 标题区 */}
      <motion.div
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-10"
      >
        <Pill tone="brand" className="mb-4">持续追踪 · 每次答题后自动更新</Pill>
        <h2 className="text-[28px] font-bold text-zx-primary leading-tight">
          知序正在识别<span className="text-zx-brand">{studentProfile.name}</span>的知识结构
        </h2>
        <p className="text-sm text-zx-secondary mt-2">
          基于答题记录、错题分布和追问过程，生成个人知识画像。
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 items-start">
        {/* 左侧：个人知识图谱 */}
        <Card as={motion.div}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="lg:col-span-3 p-7"
        >
          <h3 className="zx-card-title">{studentProfile.name}的个人知识图谱</h3>
          <p className="text-xs text-zx-muted mt-1 mb-4">每个知识点的颜色和进度，代表当前掌握置信度。</p>
          <div className="space-y-1">
            {studentProfile.nodes.map((node, i) => (
              <ConfidenceBar key={node.id} confidence={node.confidence} status={node.status} label={node.label} index={i} />
            ))}
          </div>
          <p className="text-[13px] leading-relaxed text-zx-secondary mt-5 rounded-zx-sm bg-zx-surfaceSoft px-4 py-3">
            说明：知序不只看答题对错，而是结合知识点依赖关系、答题稳定性和追问表现，动态更新画像。
          </p>
        </Card>

        {/* 右侧：学习路径对比 */}
        <Card as={motion.div}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="lg:col-span-2 p-7"
        >
          <DemoNote title="路径规划 Demo 说明" className="mb-6">
            真实产品中，路径规划会结合完整知识库、错题记录、笔记内容、学习目标和时间安排，生成更细致的个性化路径。当前页面仅用一个简化案例演示核心逻辑。
          </DemoNote>

          <AnimatePresence>
            {showComparison && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-5">
                {/* 通用 AI 推荐 */}
                <div>
                  <div className="text-xs font-semibold text-zx-secondary mb-3">通用 AI 推荐</div>
                  <div className="space-y-2">
                    {genericPath.map((s, i) => (
                      <PathStep key={s.step} step={s} isZhixu={false} delay={0.2 + i * 0.12} />
                    ))}
                  </div>
                  <div className="text-xs text-zx-muted mt-2 ml-9">教材顺序，所有人相同</div>
                </div>

                {/* 分隔 */}
                <div className="relative flex items-center gap-2 py-1">
                  <div className="flex-1 border-t border-dashed border-zx-border" />
                  <span className="text-xs text-zx-muted whitespace-nowrap">同一个学生，两条不同的路</span>
                  <div className="flex-1 border-t border-dashed border-zx-brand/40" />
                </div>

                {/* 知序推荐 */}
                <div>
                  <div className="text-xs font-semibold text-zx-brand mb-3">知序推荐</div>
                  <div className="space-y-2">
                    {personalizedPath.map((s, i) => (
                      <PathStep key={s.step} step={s} isZhixu={true} delay={0.5 + i * 0.12} />
                    ))}
                  </div>
                  <div className="text-xs text-zx-brand/80 mt-2 ml-9">基于小李实际缺口，每人不同</div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <AnimatePresence>
            {showInsight && (
              <motion.div
                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="mt-6 pt-4 border-t border-zx-border"
              >
                <p className="text-sm text-zx-primary leading-relaxed">
                  不是给所有人同一条路，<br />
                  <span className="font-semibold text-zx-brand">是找到这个人真正缺的那一步。</span>
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </Card>
      </div>

      {/* 底部操作区 */}
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.5 }}
        className="mt-10 text-center"
      >
        <PrimaryButton variant="gradient" onClick={onNext}>
          看看小李用通用 AI 查题时发生了什么 <ArrowRightIcon className="w-4 h-4" />
        </PrimaryButton>
      </motion.div>
    </PageShell>
  )
}
