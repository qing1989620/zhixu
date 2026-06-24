import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { statusColor, STATUS_HEX } from '../data/graphData'
import PageShell from './ui/PageShell'
import Card from './ui/Card'
import PrimaryButton from './ui/PrimaryButton'
import SceneHeader from './ui/SceneHeader'
import SceneConclusion from './ui/SceneConclusion'
import DemoBadge from './ui/DemoBadge'
import { ArrowRightIcon } from './ui/icons'

// 节点数据（颜色由 statusColor 派生，不再内联 hex）
const initialNodes = [
  { id: 'force_analysis', label: '受力分析',       status: 'ok',     x: 0, y: 0 },
  { id: 'ampere_force',   label: '安培力方向判断',  status: 'failed', x: 0, y: 0 },
  { id: 'lenz_law',       label: '楞次定律',        status: 'failed', x: 0, y: 0 },
  { id: 'faraday',        label: '法拉第定律',      status: 'weak',   x: 0, y: 0 },
  { id: 'em_induction',   label: '电磁感应',        status: 'weak',   x: 0, y: 0 },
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
      className="text-3xl font-bold text-zx-success font-mono"
      animate={{ scale: [1, 1.1, 1] }}
      transition={{ duration: 0.3, delay: 0.5 }}
    >
      {value}%
    </motion.span>
  )
}

const PathColumn = ({ title, path, isNew, showReason }) => (
  <div className="space-y-3">
    <h4 className={`text-xs font-semibold uppercase tracking-wide ${isNew ? 'text-zx-brand' : 'text-zx-secondary'}`}>
      {title}
    </h4>
    <div className="space-y-2">
      {path.map((step, i) => (
        <motion.div
          key={step.step}
          initial={{ opacity: 0, x: isNew ? 10 : -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1.8 + i * 0.2 }}
          className={`flex items-center gap-2 px-3 py-2 rounded-zx-sm text-xs border ${
            step.done
              ? 'bg-zx-successSoft border-zx-success/20'
              : isNew
                ? 'bg-zx-brandSoft border-zx-brand/20'
                : 'bg-zx-surfaceSoft border-zx-border'
          }`}
        >
          <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0 ${
            step.done
              ? 'bg-zx-success text-white'
              : isNew
                ? 'bg-zx-brand text-white'
                : 'bg-zx-muted text-white'
          }`}>
            {step.done ? '✓' : step.step}
          </span>
          <span className={`${step.done ? 'text-zx-success line-through' : isNew ? 'text-zx-brandActive font-medium' : 'text-zx-secondary'}`}>
            {step.label}
          </span>
          {step.reason && showReason && (
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2.5 }}
              className="text-[10px] text-zx-brand bg-zx-brandSoft px-1.5 py-0.5 rounded ml-auto whitespace-nowrap"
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
        n.id === 'ampere_force' ? { ...n, status: 'ok' } : n
      ))
      setPhase(1)
    }, 600)

    const t1 = setTimeout(() => setPhase(2), 1200)
    const t2 = setTimeout(() => setPhase(3), 2200)
    const t3 = setTimeout(() => setPhase(4), 3200)

    return () => { clearTimeout(t0); clearTimeout(t1); clearTimeout(t2); clearTimeout(t3) }
  }, [])

  return (
    <PageShell>
      <SceneHeader
        step={3}
        total={3}
        subtitle="画像实时更新 + 路径重新规划"
        title="画像实时更新，路径立刻重算"
      />

      {/* 三阶段进度指示（随 phase 推进高亮，避免早期阶段留白） */}
      <div className="flex items-center gap-2 mb-6 text-xs">
        {['图谱更新', '置信度跳变', '路径重规划'].map((label, i) => (
          <div key={label} className="flex items-center gap-2">
            <span className={`w-6 h-6 rounded-full flex items-center justify-center font-bold ${
              phase > i ? 'bg-zx-success text-white' : phase === i ? 'bg-zx-brand text-white' : 'bg-zx-surfaceSoft text-zx-muted'
            }`}>
              {phase > i ? '✓' : i + 1}
            </span>
            <span className={phase >= i ? 'text-zx-primary font-medium' : 'text-zx-muted'}>{label}</span>
            {i < 2 && <span className="w-6 h-px bg-zx-border mx-1" />}
          </div>
        ))}
      </div>

      {/* 三列并排 */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* 列一：知识图谱更新 */}
        <Card
          as={motion.div}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-6"
        >
          <h3 className="zx-card-title mb-5">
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
                  animate={{ backgroundColor: statusColor[node.status] }}
                  transition={{ duration: 0.5 }}
                />
                <span className="text-sm text-zx-primary flex-1">{node.label}</span>
                <motion.span
                  className="text-xs font-medium"
                  animate={{ color: statusColor[node.status] }}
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
                className="mt-4 h-1 bg-gradient-to-r from-zx-success via-zx-success/60 to-transparent rounded-full"
              />
            )}
          </AnimatePresence>
          {/* 列 caption：该列发生了什么 */}
          <div className={`mt-4 text-xs ${phase >= 1 ? 'text-zx-secondary' : 'text-zx-muted'}`}>
            {phase >= 1 ? '安培力方向判断由缺口转为已掌握' : '等待追问结果回写…'}
          </div>
        </Card>

        {/* 列二：画像置信度跳变 */}
        <Card
          as={motion.div}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="p-6"
        >
          <h3 className="zx-card-title mb-5">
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
                  <span className="text-3xl font-bold text-zx-danger font-mono">23%</span>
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
            <div className="w-full max-w-xs mt-4 h-2 bg-zx-surfaceSoft rounded-full overflow-hidden">
              <motion.div
                initial={{ width: '23%' }}
                animate={{ width: phase >= 2 ? '81%' : '23%' }}
                transition={{ duration: 1.2, delay: 0.5, ease: 'easeOut' }}
                className="h-full rounded-full"
                style={{
                  background: phase >= 2
                    ? `linear-gradient(90deg, ${STATUS_HEX.danger}, ${STATUS_HEX.warning}, ${STATUS_HEX.success})`
                    : STATUS_HEX.danger
                }}
              />
            </div>

            <AnimatePresence>
              {phase >= 2 && (
                <motion.p
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-xs text-zx-success mt-3 font-medium"
                >
                  置信度提升 23% → 81%
                </motion.p>
              )}
            </AnimatePresence>
          </div>
          {/* 列 caption */}
          <div className={`mt-4 text-xs ${phase >= 2 ? 'text-zx-secondary' : 'text-zx-muted'}`}>
            {phase >= 2 ? '置信度由 23% 跃升至 81%' : '等待画像置信度重算…'}
          </div>
        </Card>

        {/* 列三：学习路径重新规划 */}
        <Card
          as={motion.div}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="p-6"
        >
          <DemoBadge className="mb-3" />
          <h3 className="zx-card-title mb-5">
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
          {/* 列 caption */}
          <div className={`mt-4 text-xs ${phase >= 3 ? 'text-zx-secondary' : 'text-zx-muted'}`}>
            {phase >= 3 ? '下一步重算为法拉第定律（对你更优先）' : '等待路径重规划…'}
          </div>
        </Card>
      </div>

      {/* 底部结论卡 + CTA（phase >= 4） */}
      <AnimatePresence>
        {phase >= 4 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-8"
          >
            {/* 事实摘要 */}
            <div className="zx-card p-5 mb-4">
              <div className="flex flex-wrap items-center gap-2 text-sm">
                <span className="text-zx-success font-semibold">✓ 安培力方向判断</span>
                <span className="text-zx-muted">已修复</span>
                <span className="text-zx-muted mx-2">·</span>
                <span className="text-zx-muted">置信度</span>
                <span className="text-zx-danger line-through">23%</span>
                <span className="text-zx-muted">→</span>
                <span className="text-zx-success font-semibold">81%</span>
              </div>
              <div className="mt-2 text-sm text-zx-brand">
                → 路径已更新：下一步 <span className="font-semibold">法拉第定律</span>（系统判断此节点对你更优先）
              </div>
            </div>

            <SceneConclusion
              title="让学习路径可见的闭环"
              action={
                <PrimaryButton variant="gradient" onClick={onNext}>
                  查看最终对比 <ArrowRightIcon className="w-4 h-4" />
                </PrimaryButton>
              }
            >
              一次追问，画像、置信度、路径三者联动更新——这就是"让学习路径可见"的闭环。
            </SceneConclusion>
          </motion.div>
        )}
      </AnimatePresence>
    </PageShell>
  )
}
