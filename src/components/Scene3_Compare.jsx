import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import PageShell from './ui/PageShell'
import Card from './ui/Card'
import PrimaryButton from './ui/PrimaryButton'
import DemoNote from './ui/DemoNote'
import SceneHeader from './ui/SceneHeader'
import SceneConclusion from './ui/SceneConclusion'
import { CheckIcon, CrossIcon, ArrowRightIcon } from './ui/icons'

const RollingCounter = ({ target, label, suffix = '%', duration = 1.5, delay = 0, decimals }) => {
  const [value, setValue] = useState(0)
  const dps = decimals !== undefined ? decimals : (target < 1 ? 3 : 1)

  useEffect(() => {
    const startTime = Date.now()
    const timer = setTimeout(() => {
      const interval = setInterval(() => {
        const elapsed = (Date.now() - startTime) / 1000
        const progress = Math.min(elapsed / duration, 1)
        const eased = 1 - Math.pow(1 - progress, 3)
        const current = target * eased
        setValue(current)
        if (progress >= 1) clearInterval(interval)
      }, 30)
      return () => clearInterval(interval)
    }, delay * 1000)
    return () => clearTimeout(timer)
  }, [target, duration, delay])

  return (
    <div className="text-center">
      <div className="text-3xl font-bold font-mono text-zx-primary">
        {value.toFixed(dps)}{suffix}
      </div>
      <div className="text-xs text-zx-muted mt-1">{label}</div>
    </div>
  )
}

const CompareCard = ({ title, items, isZhixu, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
    transition={{ delay, duration: 0.5 }}
    className={`rounded-zx border p-6 ${
      isZhixu
        ? 'border-zx-brand/40 bg-zx-brandSubtle shadow-zx-brand'
        : 'border-zx-border bg-zx-surface shadow-zx-card'
    }`}
  >
    <h3 className={`text-lg font-bold mb-5 ${isZhixu ? 'text-zx-brand' : 'text-zx-secondary'}`}>{title}</h3>
    <div className="space-y-4">
      {items.map((item, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, x: isZhixu ? 10 : -10 }} animate={{ opacity: 1, x: 0 }}
          transition={{ delay: delay + 0.3 + i * 0.2 }}
          className="flex items-start gap-3"
        >
          <span className={`mt-0.5 shrink-0 ${item.pass ? 'text-zx-success' : 'text-zx-danger'}`}>
            {item.pass ? <CheckIcon className="w-4 h-4" /> : <CrossIcon className="w-4 h-4" />}
          </span>
          <div>
            <div className="text-sm font-medium text-zx-primary">{item.label}</div>
            <div className="text-xs text-zx-secondary">{item.desc}</div>
          </div>
        </motion.div>
      ))}
    </div>
  </motion.div>
)

const PillarCard = ({ number, title, description, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay, duration: 0.5 }}
    className="zx-card p-6"
  >
    <div className="w-10 h-10 rounded-zx-sm bg-zx-brand text-white flex items-center justify-center text-lg font-bold mb-3 shadow-zx-brand">
      {number}
    </div>
    <h4 className="text-base font-bold text-zx-primary mb-2">{title}</h4>
    <p className="text-sm text-zx-muted leading-relaxed">{description}</p>
  </motion.div>
)

export default function Scene3_Compare() {
  const [showLVR, setShowLVR] = useState(false)
  const [showPillars, setShowPillars] = useState(false)

  useEffect(() => {
    const t1 = setTimeout(() => setShowLVR(true), 200)
    const t2 = setTimeout(() => setShowPillars(true), 1200)
    return () => { clearTimeout(t1); clearTimeout(t2) }
  }, [])

  return (
    <PageShell>
      <div className="w-full">
        {/* 标题 */}
        <SceneHeader
          align="center"
          pill="效果对比"
          title="同一个学生，同一道题，两种路径"
          subtitle="逻辑可信性 vs 个人专属，知序给出两个承诺。"
        />

        {/* LVR 说明占位卡（showLVR 前避免空白） */}
        {!showLVR && (
          <div className="zx-card p-6 mb-8">
            <div className="text-xs font-semibold text-zx-brandActive mb-2">LVR · 逻辑漏洞率</div>
            <p className="text-sm text-zx-secondary leading-relaxed">
              一条学习路径中，跨级跳跃、先修缺失等逻辑断裂的比例。越低越可信。正在加载数据…
            </p>
          </div>
        )}

        {/* 上半：逻辑可信性对比 */}
        <AnimatePresence>
          {showLVR && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mb-8"
            >
              <h3 className="text-sm font-semibold text-zx-muted uppercase tracking-wide mb-5 text-center">
                逻辑可信性
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* 通用AI */}
                <CompareCard
                  title="通用 AI"
                  isZhixu={false}
                  delay={0}
                  items={[
                    { label: 'LVR: 26.1%', desc: '行业平均水平，路径不可信', pass: false },
                    { label: '答案正确', desc: '给出了正确答案', pass: true },
                    { label: '路径混乱', desc: '先修链路被忽略，学生无法复制', pass: false },
                  ]}
                />

                {/* 知序 */}
                <CompareCard
                  title="知序"
                  isZhixu={true}
                  delay={0.3}
                  items={[
                    { label: 'LVR: 0.004%', desc: '远低于行业水平，路径高度可信', pass: true },
                    { label: '答案正确', desc: '通过苏格拉底追问，学生自己推导', pass: true },
                    { label: '路径可信', desc: '先修链路完整，可追溯、可复制', pass: true },
                  ]}
                />
              </div>

              {/* LVR 数字大对比 */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.2 }}
                className="mt-8 zx-card p-8"
              >
                <div className="text-center text-sm text-zx-muted mb-5">逻辑漏洞率 (LVR) 对比</div>
                <div className="grid grid-cols-2 gap-8 max-w-md mx-auto">
                  <RollingCounter target={26.1} label="通用 AI" delay={0.5} />
                  <div className="flex flex-col items-center justify-center">
                    <div className="text-xs text-zx-muted mb-2">知序</div>
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 1.5, type: 'spring', stiffness: 200 }}
                    >
                      <RollingCounter target={0.004} label="" suffix="%" delay={0.8} />
                    </motion.div>
                    <motion.span
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 2 }}
                      className="text-xs text-zx-success font-medium mt-1"
                    >
                      降低 99.98%
                    </motion.span>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* 下半：双支柱总结 */}
        <AnimatePresence>
          {showPillars && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
              className="mt-10"
            >
              <h3 className="text-sm font-semibold text-zx-muted uppercase tracking-wide mb-5 text-center">
                知序的两个承诺
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <PillarCard
                  number={1}
                  title="路径是逻辑可信的"
                  description="LVR 0.004%，行业 26.1%。每条回答都可沿先修链路追溯，不存在跨级跳跃。路径的每一步都有逻辑依据，而不是统计猜测。"
                  delay={0.2}
                />
                <PillarCard
                  number={2}
                  title="路径是属于你的"
                  description="实时画像追踪，每人专属路径。不是给所有人同一条路，是找到这个人真正缺的那一步。每次答题后路径自动更新。"
                  delay={0.5}
                />
              </div>

              <DemoNote className="mt-8 max-w-3xl mx-auto">
                当前演示只展示一个高度简化的学习路径案例。真实产品中，知序会结合笔记、错题、上传资料、知识图谱、学习分析、智能提醒和长期追踪，形成更完整的个人知识系统。
              </DemoNote>

              {/* 品牌定调结论卡 */}
              <SceneConclusion
                className="mt-8"
                title="知序的承诺"
              >
                路径是逻辑可信的（LVR 0.004%），路径是属于你的（实时画像）——不是猜得更准，是路径对了，而且是你自己的路径。
              </SceneConclusion>

              {/* 底部 CTA */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 }}
                className="mt-8 text-center"
              >
                <div className="inline-flex items-center gap-2 px-5 py-2 bg-zx-brandSoft rounded-full text-zx-brandActive text-sm font-medium mb-6">
                  两个承诺 · 一个答案
                </div>
                <div>
                  <PrimaryButton
                    variant="gradient"
                    className="px-10 h-12 text-base font-semibold"
                    onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                  >
                    了解知序
                  </PrimaryButton>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </PageShell>
  )
}
