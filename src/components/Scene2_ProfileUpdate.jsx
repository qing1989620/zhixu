import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

// 节点数据
const initialNodes = [
  { id: 'force_analysis', label: '受力分析',       status: 'ok',     color: '#22C55E', x: 0, y: 0 },
  { id: 'ampere_force',   label: '安培力方向判断',  status: 'failed', color: '#EF4444', x: 0, y: 0 },
  { id: 'lenz_law',       label: '楞次定律',        status: 'failed', color: '#EF4444', x: 0, y: 0 },
  { id: 'faraday',        label: '法拉第定律',      status: 'weak',   color: '#F59E0B', x: 0, y: 0 },
  { id: 'em_induction',   label: '电磁感应',        status: 'weak',   color: '#F59E0B', x: 0, y: 0 },
]

// 旧路径
const oldPath = [
  { step: 1, nodeId: 'ampere_force',  label: '安培力方向判断', done: true },
  { step: 2, nodeId: 'lenz_law',      label: '楞次定律'       },
  { step: 3, nodeId: 'em_induction',  label: '电磁感应'       },
]

// 新路径
const newPath = [
  { step: 1, nodeId: 'ampere_force',  label: '安培力方向判断', done: true },
  { step: 2, nodeId: 'faraday',       label: '法拉第定律',     reason: '路径重算更优先' },
  { step: 3, nodeId: 'lenz_law',      label: '楞次定律'       },
  { step: 4, nodeId: 'em_induction',  label: '电磁感应'       },
]

// 置信度滚动数字组件
const RollingNumber = ({ from, to, duration = 1.2 }) => {
  const [value, setValue] = useState(from)

  useEffect(() => {
    const startTime = Date.now()
    const interval = setInterval(() => {
      const elapsed = (Date.now() - startTime) / 1000
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      const current = from + (to - from) * eased
      setValue(Math.round(current))
      if (progress >= 1) clearInterval(interval)
    }, 30)
    return () => clearInterval(interval)
  }, [from, to, duration])

  return (
    <motion.span
      className="text-3xl font-bold text-green-600 font-mono"
      animate={{ scale: [1, 1.1, 1] }}
      transition={{ duration: 0.3, delay: 0.5 }}
    >
      {value}%
    </motion.span>
  )
}

const PathColumn = ({ title, path, isNew, showReason }) => (
  <div className="space-y-3">
    <h4 className={`text-xs font-semibold uppercase tracking-wide ${isNew ? 'text-blue-600' : 'text-gray-500'}`}>
      {title}
    </h4>
    <div className="space-y-2">
      {path.map((step, i) => (
        <motion.div
          key={step.step}
          initial={{ opacity: 0, x: isNew ? 10 : -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1.8 + i * 0.2 }}
          className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs border ${
            step.done
              ? 'bg-green-50 border-green-200'
              : isNew
                ? 'bg-blue-50 border-blue-200'
                : 'bg-gray-50 border-gray-200'
          }`}
        >
          <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0 ${
            step.done
              ? 'bg-green-500 text-white'
              : isNew
                ? 'bg-blue-600 text-white'
                : 'bg-gray-400 text-white'
          }`}>
            {step.done ? '✓' : step.step}
          </span>
          <span className={`${step.done ? 'text-green-700 line-through' : isNew ? 'text-blue-800 font-medium' : 'text-gray-600'}`}>
            {step.label}
          </span>
          {step.reason && showReason && (
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2.5 }}
              className="text-[10px] text-blue-500 bg-blue-100 px-1.5 py-0.5 rounded ml-auto whitespace-nowrap"
            >
              {step.reason}
            </motion.span>
          )}
        </motion.div>
      ))}
    </div>
  </div>
)

export default function Scene2_ProfileUpdate({ onNext }) {
  const [nodes, setNodes] = useState(initialNodes)
  const [phase, setPhase] = useState(0) // 0: 初始，1: 节点更新，2: 置信度，3: 路径更新，4: 完成

  useEffect(() => {
    // 自动推进动画序列
    const t0 = setTimeout(() => {
      // 安培力节点红变绿
      setNodes(prev => prev.map(n =>
        n.id === 'ampere_force' ? { ...n, status: 'ok', color: '#22C55E' } : n
      ))
      setPhase(1)
    }, 600)

    const t1 = setTimeout(() => setPhase(2), 1200)
    const t2 = setTimeout(() => setPhase(3), 2200)
    const t3 = setTimeout(() => setPhase(4), 3200)

    return () => { clearTimeout(t0); clearTimeout(t1); clearTimeout(t2); clearTimeout(t3) }
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white py-12 px-6">
      <div className="max-w-6xl mx-auto">
        {/* 步骤指示器 */}
        <div className="flex items-center gap-2 mb-6">
          <span className="w-7 h-7 rounded-full bg-blue-600 text-white text-xs font-bold flex items-center justify-center">
            3/3
          </span>
          <span className="text-sm text-zx-muted">画像实时更新 + 路径重新规划</span>
        </div>

        {/* 三列并排 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* 列一：知识图谱更新 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl border border-zx-border p-6 shadow-sm"
          >
            <h3 className="text-sm font-semibold text-zx-muted uppercase tracking-wide mb-5">
              知识图谱更新
            </h3>
            <div className="space-y-3">
              {nodes.map((node, i) => (
                <motion.div
                  key={node.id}
                  animate={
                    node.id === 'ampere_force' && phase >= 1
                      ? { scale: [1, 1.08, 1] }
                      : {}
                  }
                  transition={{ duration: 0.4, delay: 0.1 }}
                  className="flex items-center gap-3"
                >
                  <motion.div
                    className="w-3 h-3 rounded-full shrink-0"
                    animate={{ backgroundColor: node.color }}
                    transition={{ duration: 0.5 }}
                  />
                  <span className="text-sm text-zx-primary flex-1">{node.label}</span>
                  <motion.span
                    className="text-xs font-medium"
                    animate={{ color: node.color }}
                    transition={{ duration: 0.5 }}
                  >
                    {node.status === 'ok' ? '✓' : node.status === 'failed' ? '✗' : '!'}
                  </motion.span>
                </motion.div>
              ))}
            </div>
            {/* 光晕效果 */}
            <AnimatePresence>
              {phase >= 1 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: [0, 0.3, 0] }}
                  transition={{ duration: 1.5, delay: 0.3 }}
                  className="mt-4 h-1 bg-gradient-to-r from-green-400 via-green-300 to-transparent rounded-full"
                />
              )}
            </AnimatePresence>
          </motion.div>

          {/* 列二：画像置信度跳变 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="bg-white rounded-2xl border border-zx-border p-6 shadow-sm"
          >
            <h3 className="text-sm font-semibold text-zx-muted uppercase tracking-wide mb-5">
              画像置信度跳变
            </h3>
            <div className="flex flex-col items-center justify-center h-48">
              <div className="text-xs text-zx-muted mb-3">安培力方向判断</div>

              <AnimatePresence mode="wait">
                {phase < 2 ? (
                  <motion.div
                    key="old"
                    exit={{ opacity: 0 }}
                    className="text-center"
                  >
                    <span className="text-3xl font-bold text-red-500 font-mono">23%</span>
                  </motion.div>
                ) : (
                  <motion.div
                    key="new"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-center"
                  >
                    <RollingNumber from={23} to={81} />
                  </motion.div>
                )}
              </AnimatePresence>

              {/* 跳变动画条 */}
              <div className="w-full max-w-xs mt-4 h-2 bg-gray-100 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: '23%' }}
                  animate={{ width: phase >= 2 ? '81%' : '23%' }}
                  transition={{ duration: 1.2, delay: 0.5, ease: 'easeOut' }}
                  className="h-full rounded-full"
                  style={{
                    background: phase >= 2
                      ? 'linear-gradient(90deg, #EF4444, #F59E0B, #22C55E)'
                      : '#EF4444'
                  }}
                />
              </div>

              <AnimatePresence>
                {phase >= 2 && (
                  <motion.p
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-xs text-green-600 mt-3 font-medium"
                  >
                    置信度提升 23% → 81%
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </motion.div>

          {/* 列三：学习路径重新规划 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-2xl border border-zx-border p-6 shadow-sm"
          >
            <h3 className="text-sm font-semibold text-zx-muted uppercase tracking-wide mb-5">
              学习路径重新规划
            </h3>

            <div className="space-y-5">
              {/* 旧路径 */}
              <AnimatePresence>
                {phase < 3 && (
                  <motion.div exit={{ opacity: 0.4, y: -5 }} transition={{ duration: 0.4 }}>
                    <PathColumn title="旧路径" path={oldPath} isNew={false} />
                  </motion.div>
                )}
              </AnimatePresence>

              {/* 新路径（出现时带洗牌效果） */}
              <AnimatePresence>
                {phase >= 3 && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                  >
                    <PathColumn title="新路径（更新）" path={newPath} isNew={true} showReason={true} />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>

        {/* 底部状态栏 */}
        <AnimatePresence>
          {phase >= 4 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mt-8"
            >
              <div className="bg-white rounded-2xl border border-zx-border p-5 shadow-sm">
                <div className="flex flex-wrap items-center gap-2 text-sm">
                  <span className="text-green-600 font-semibold">✓ 安培力方向判断</span>
                  <span className="text-zx-muted">已修复</span>
                  <span className="text-zx-muted mx-2">·</span>
                  <span className="text-zx-muted">置信度</span>
                  <span className="text-red-500 line-through">23%</span>
                  <span className="text-zx-muted">→</span>
                  <span className="text-green-600 font-semibold">81%</span>
                </div>
                <div className="mt-2 text-sm text-blue-600">
                  → 路径已更新：下一步 <span className="font-semibold">法拉第定律</span>（系统判断此节点对你更优先）
                </div>
              </div>

              <div className="mt-6 text-center">
                <p className="text-sm text-zx-primary leading-relaxed mb-4">
                  你的知识图谱已更新，路径已根据你的最新状态重新规划。
                </p>
                <button
                  onClick={onNext}
                  className="px-8 py-3 bg-zx-primary text-white rounded-xl font-medium
                             hover:bg-zx-primary/90 transition-all duration-200
                             shadow-lg shadow-zx-primary/20 hover:shadow-xl
                             active:scale-95"
                >
                  查看最终对比 →
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
