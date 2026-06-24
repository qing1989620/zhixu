import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { studentProfile, genericPath, personalizedPath, statusConfig } from '../data/profileData'

const ConfidenceBar = ({ confidence, status, label, index }) => {
  const pct = confidence !== null ? Math.round(confidence * 100) : null
  const cfg = statusConfig[status]

  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.1 * index, duration: 0.5 }}
      className="flex items-center gap-3 py-2.5 group"
    >
      <div className="w-32 text-sm font-medium text-zx-primary truncate">{label}</div>
      <div className="flex-1 h-2.5 bg-gray-100 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: pct !== null ? `${pct}%` : '0%' }}
          transition={{ delay: 0.3 + 0.1 * index, duration: 0.8, ease: 'easeOut' }}
          className="h-full rounded-full"
          style={{ backgroundColor: cfg.color }}
        />
      </div>
      <div className="w-16 text-right">
        <span className="text-sm font-bold" style={{ color: cfg.color }}>
          {pct !== null ? `${pct}%` : '—'}
        </span>
      </div>
      <div className="w-20 text-xs text-zx-muted">
        <span style={{ color: cfg.color }}>{cfg.icon}</span> {cfg.label}
      </div>
    </motion.div>
  )
}

const PathStep = ({ step, isZhixu, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay, duration: 0.4 }}
    className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm ${
      isZhixu ? 'bg-blue-50 border border-blue-200' : 'bg-gray-50 border border-gray-200'
    }`}
  >
    <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
      isZhixu ? 'bg-blue-600 text-white' : 'bg-gray-400 text-white'
    }`}>
      {step.step}
    </span>
    <span className={isZhixu ? 'text-blue-800 font-medium' : 'text-gray-600'}>
      {step.label}
    </span>
    {step.reason && (
      <span className="text-xs text-blue-500 ml-auto">{step.reason}</span>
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
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white py-12 px-6">
      <div className="max-w-5xl mx-auto">
        {/* 标题区 */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-blue-50 rounded-full text-blue-700 text-xs font-medium mb-4">
            持续追踪 · 每次答题后自动更新
          </div>
          <h2 className="text-2xl font-bold text-zx-primary">
            知序认识<span className="text-blue-600">{studentProfile.name}</span>
          </h2>
          <p className="text-sm text-zx-muted mt-1">
            {studentProfile.grade} · {studentProfile.region}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* 左侧：个人知识图谱 */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-3 bg-white rounded-2xl border border-zx-border p-6 shadow-sm"
          >
            <h3 className="text-sm font-semibold text-zx-muted uppercase tracking-wide mb-5">
              {studentProfile.name}的个人知识图谱
            </h3>
            <div className="space-y-1">
              {studentProfile.nodes.map((node, i) => (
                <ConfidenceBar
                  key={node.id}
                  confidence={node.confidence}
                  status={node.status}
                  label={node.label}
                  index={i}
                />
              ))}
            </div>
            <p className="text-xs text-zx-muted mt-5 pt-4 border-t border-zx-border">
              每个节点 = 1个知识点 · 颜色+百分比 = LEKT实时置信度
            </p>
          </motion.div>

          {/* 右侧：学习路径对比 */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="lg:col-span-2 bg-white rounded-2xl border border-zx-border p-6 shadow-sm"
          >
            <h3 className="text-sm font-semibold text-zx-muted uppercase tracking-wide mb-5">
              学习路径对比
            </h3>

            <AnimatePresence>
              {showComparison && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="space-y-6"
                >
                  {/* 通用AI推荐 */}
                  <div>
                    <div className="text-xs font-medium text-gray-500 mb-3">通用AI推荐</div>
                    <div className="space-y-2">
                      {genericPath.map((s, i) => (
                        <PathStep key={s.step} step={s} isZhixu={false} delay={0.2 + i * 0.15} />
                      ))}
                    </div>
                    <div className="text-xs text-gray-400 mt-2 ml-9">教材顺序，所有人相同</div>
                  </div>

                  {/* 分隔线 + 差异标注 */}
                  <div className="relative flex items-center gap-2 py-1">
                    <div className="flex-1 border-t border-dashed border-red-300" />
                    <span className="text-xs text-red-500 whitespace-nowrap font-medium">
                      同一个学生，两条完全不同的路
                    </span>
                    <div className="flex-1 border-t border-dashed border-blue-300" />
                  </div>

                  {/* 知序推荐 */}
                  <div>
                    <div className="text-xs font-medium text-blue-600 mb-3">知序推荐</div>
                    <div className="space-y-2">
                      {personalizedPath.map((s, i) => (
                        <PathStep key={s.step} step={s} isZhixu={true} delay={0.5 + i * 0.15} />
                      ))}
                    </div>
                    <div className="text-xs text-blue-400 mt-2 ml-9">基于小李实际缺口，每人不同</div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* 核心文案 */}
            <AnimatePresence>
              {showInsight && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="mt-6 pt-4 border-t border-zx-border"
                >
                  <p className="text-sm text-zx-primary leading-relaxed">
                    不是给所有人同一条路，<br />
                    <span className="font-semibold text-blue-600">
                      是找到这个人真正缺的那一步。
                    </span>
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>

        {/* 底部操作区 */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3, duration: 0.5 }}
          className="mt-10 text-center"
        >
          <button
            onClick={onNext}
            className="px-8 py-3 bg-zx-primary text-white rounded-xl font-medium
                       hover:bg-zx-primary/90 transition-all duration-200
                       shadow-lg shadow-zx-primary/20 hover:shadow-xl hover:shadow-zx-primary/30
                       active:scale-95"
          >
            看看小李用通用AI查题时发生了什么 →
          </button>
        </motion.div>
      </div>
    </div>
  )
}
