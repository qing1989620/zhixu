import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { studentProfile, genericPath, personalizedPath, statusConfig } from '../data/profileData'
import PageShell from './ui/PageShell'
import Card from './ui/Card'
import Pill from './ui/Pill'
import DemoNote from './ui/DemoNote'
import DemoBadge from './ui/DemoBadge'
import PrimaryButton from './ui/PrimaryButton'
import SceneHeader from './ui/SceneHeader'
import SceneConclusion from './ui/SceneConclusion'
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
    const t1 = setTimeout(() => setShowComparison(true), 600)
    const t2 = setTimeout(() => setShowInsight(true), 1700)
    return () => { clearTimeout(t1); clearTimeout(t2) }
  }, [])

  return (
    <PageShell>
      {/* 标题区 */}
      <SceneHeader
        align="center"
        pill="持续追踪 · 每次答题后自动更新"
        title={<>知序正在识别<span className="text-zx-brand">{studentProfile.name}</span>的知识结构</>}
        subtitle="基于答题记录、错题分布和追问过程，生成个人知识画像。"
      />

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
          <DemoBadge className="mb-3" />
          <h3 className="zx-card-title">学习路径对比</h3>
          <p className="text-xs text-zx-muted mt-1 mb-5">同一个学生，两条路径方案。</p>

          {/* 加载占位：showComparison 前避免空白 */}
          {!showComparison && (
            <div className="space-y-3 animate-pulse">
              <div className="h-3 rounded bg-zx-surfaceSoft w-1/2" />
              <div className="h-10 rounded-zx-sm bg-zx-surfaceSoft" />
              <div className="h-10 rounded-zx-sm bg-zx-surfaceSoft" />
              <div className="h-px bg-zx-border my-3" />
              <div className="h-3 rounded bg-zx-surfaceSoft w-1/3" />
              <div className="h-10 rounded-zx-sm bg-zx-surfaceSoft" />
              <p className="text-xs text-zx-muted pt-1">正在基于小李的缺口生成对比路径…</p>
            </div>
          )}

          <AnimatePresence>
            {showComparison && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-5">
                {/* 通用 AI 推荐 */}
                <div>
                  <div className="text-xs font-semibold text-zx-secondary mb-3">通用 AI 推荐</div>
                  <div className="space-y-2">
                    {genericPath.map((s, i) => (
                      <PathStep key={s.step} step={s} isZhixu={false} delay={0.1 + i * 0.1} />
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
                      <PathStep key={s.step} step={s} isZhixu={true} delay={0.35 + i * 0.1} />
                    ))}
                  </div>
                  <div className="text-xs text-zx-brand/80 mt-2 ml-9">基于小李实际缺口，每人不同</div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </Card>
      </div>

      {/* 底部结论 + CTA */}
      <SceneConclusion
        className="mt-10"
        title="知序的视角"
        action={
          <PrimaryButton variant="gradient" onClick={onNext}>
            看看小李用通用 AI 查题时发生了什么 <ArrowRightIcon className="w-4 h-4" />
          </PrimaryButton>
        }
      >
        知序不只看答题对错，而是持续为每个知识点建模真实掌握度——把"教材统一顺序"变成"属于你的顺序"。
      </SceneConclusion>
    </PageShell>
  )
}
