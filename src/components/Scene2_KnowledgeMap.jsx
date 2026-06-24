import { useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { backtrackSequence, backtrackMessages } from '../data/backtrackSequence'
import { statusColor, STATUS_HEX } from '../data/graphData'
import PageShell from './ui/PageShell'
import Card from './ui/Card'
import PrimaryButton from './ui/PrimaryButton'
import SceneHeader from './ui/SceneHeader'
import SceneConclusion from './ui/SceneConclusion'
import { ArrowRightIcon } from './ui/icons'

// SVG 节点定义 - 场景二的简化知识图谱
const graphNodes = [
  { id: 'em_induction',   label: '电磁感应',       x: 250, y: 60,  status: 'unknown' },
  { id: 'lenz_law',       label: '楞次定律',        x: 160, y: 170, status: 'unknown' },
  { id: 'faraday',        label: '法拉第定律',      x: 340, y: 170, status: 'unknown' },
  { id: 'ampere_force',   label: '安培力方向判断',  x: 160, y: 290, status: 'unknown' },
  { id: 'force_analysis', label: '受力分析',        x: 160, y: 400, status: 'ok'      },
]

const graphEdges = [
  { from: 'force_analysis', to: 'ampere_force'   },
  { from: 'ampere_force',   to: 'lenz_law'       },
  { from: 'lenz_law',       to: 'em_induction'   },
  { from: 'faraday',        to: 'em_induction'   },
]

// 节点像素坐标（用于SVG连线）
const nodePositions = {
  em_induction:   { x: 250, y: 80  },
  lenz_law:       { x: 160, y: 190 },
  faraday:        { x: 340, y: 190 },
  ampere_force:   { x: 160, y: 310 },
  force_analysis: { x: 160, y: 420 },
}

const KnowledgeNode = ({ node, isHighlighted, onClick }) => {
  const color = statusColor[node.status]
  const isFailed = node.status === 'failed'
  const isWeak = node.status === 'weak'

  return (
    <motion.g
      animate={{
        scale: isHighlighted ? [1, 1.15, 1.08] : 1,
      }}
      transition={{ duration: 0.5, ease: 'easeInOut' }}
      style={{ cursor: 'pointer' }}
      onClick={() => onClick && onClick(node.id)}
    >
      {/* 高亮光晕 */}
      {isHighlighted && (
        <motion.circle
          cx={nodePositions[node.id].x}
          cy={nodePositions[node.id].y}
          r={42}
          fill="none"
          stroke={color}
          strokeWidth={2.5}
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: [0.2, 0.6, 0.2], scale: [1, 1.3, 1] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        />
      )}
      {/* 节点主体 */}
      <motion.rect
        x={nodePositions[node.id].x - 48}
        y={nodePositions[node.id].y - 18}
        width={96}
        height={36}
        rx={10}
        fill={color}
        initial={{ opacity: 0.85 }}
        animate={{
          opacity: 1,
          filter: isHighlighted ? 'drop-shadow(0 0 12px rgba(239,68,68,0.7))' : 'drop-shadow(0 1px 3px rgba(0,0,0,0.15))',
        }}
        transition={{ duration: 0.4 }}
      />
      {/* 文字 */}
      <text
        x={nodePositions[node.id].x}
        y={nodePositions[node.id].y + 5}
        textAnchor="middle"
        fill="white"
        fontSize={13}
        fontWeight={600}
        fontFamily="'PingFang SC', 'Microsoft YaHei', sans-serif"
      >
        {node.label}
      </text>
      {/* 失败标记 */}
      <AnimatePresence>
        {isFailed && (
          <motion.text
            x={nodePositions[node.id].x + 52}
            y={nodePositions[node.id].y - 22}
            textAnchor="middle"
            fill={STATUS_HEX.danger}
            fontSize={16}
            fontWeight={700}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, type: 'spring' }}
          >
            ✗
          </motion.text>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {isWeak && (
          <motion.text
            x={nodePositions[node.id].x + 52}
            y={nodePositions[node.id].y - 22}
            textAnchor="middle"
            fill={STATUS_HEX.warning}
            fontSize={16}
            fontWeight={700}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, type: 'spring' }}
          >
            !
          </motion.text>
        )}
      </AnimatePresence>
    </motion.g>
  )
}

// 连线组件
const GraphEdge = ({ from, to, isActive, progress }) => {
  const fp = nodePositions[from]
  const tp = nodePositions[to]

  return (
    <motion.line
      x1={fp.x}
      y1={fp.y + 18}
      x2={tp.x}
      y2={tp.y - 18}
      stroke={isActive ? STATUS_HEX.danger : STATUS_HEX.edge}
      strokeWidth={isActive ? 2.5 : 1.5}
      strokeDasharray={isActive ? 'none' : '6,3'}
      initial={{ pathLength: 0, opacity: 0 }}
      animate={{
        pathLength: 1,
        opacity: isActive ? 1 : 0.5,
      }}
      transition={{ duration: 0.6 }}
    />
  )
}

const StepIndicator = ({ step, total, label }) => (
  <div className="flex items-center gap-2">
    <span className="w-7 h-7 rounded-full bg-zx-brand text-white text-xs font-bold flex items-center justify-center shadow-zx-brand">
      {step}/{total}
    </span>
    <span className="text-sm text-zx-muted">{label}</span>
  </div>
)

export default function Scene2_KnowledgeMap({ onAdvance }) {
  const [nodes, setNodes] = useState(graphNodes)
  const [highlightedNode, setHighlightedNode] = useState(null)
  const [phase, setPhase] = useState('idle') // idle | analyzing | result | done
  const [analysisText, setAnalysisText] = useState('')
  const [currentBacktrackMsg, setCurrentBacktrackMsg] = useState(null)

  const updateNode = useCallback((nodeId, newStatus) => {
    setNodes(prev => prev.map(n =>
      n.id === nodeId ? { ...n, status: newStatus } : n
    ))
  }, [])

  const handleStartAnalysis = async () => {
    setPhase('analyzing')
    setAnalysisText('正在分析小李的知识状态...')

    await new Promise(r => setTimeout(r, 1500))
    setAnalysisText('检测到先修链路断层，正在追溯...')

    await new Promise(r => setTimeout(r, 500))
    setPhase('result')

    // 播放回溯动画
    for (let i = 0; i < backtrackSequence.length; i++) {
      const step = backtrackSequence[i]
      setCurrentBacktrackMsg(backtrackMessages[i])
      await new Promise(r => setTimeout(r, step.delay))
      updateNode(step.nodeId, step.newStatus)
      if (step.highlight) setHighlightedNode(step.nodeId)
    }

    await new Promise(r => setTimeout(r, 2000))
    setPhase('done')
  }

  return (
    <PageShell>
      <SceneHeader
        step={1}
        total={3}
        subtitle="LEKT 先修缺口检测"
        title={<>知序沿先修链路，<span className="text-zx-brand">追溯真正的缺口</span></>}
      />
      <p className="text-sm text-zx-secondary -mt-4 mb-6">
        表面卡在电磁感应，知序会一路向下追，直到找到那个最早断掉的基础环节。
      </p>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-6">
          {/* 左侧：知识图谱 SVG */}
          <Card as={motion.div} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="lg:col-span-7 p-7">
            <h3 className="zx-card-title mb-2">知识图谱 · 先修链路</h3>
            <div className="flex items-center gap-4 mb-4 text-xs text-zx-muted">
              <span className="flex items-center gap-1">
                <span className="w-3 h-3 rounded" style={{ backgroundColor: statusColor.ok }} />
                稳固
              </span>
              <span className="flex items-center gap-1">
                <span className="w-3 h-3 rounded" style={{ backgroundColor: statusColor.weak }} />
                不稳
              </span>
              <span className="flex items-center gap-1">
                <span className="w-3 h-3 rounded" style={{ backgroundColor: statusColor.failed }} />
                缺口
              </span>
              <span className="flex items-center gap-1">
                <span className="w-3 h-3 rounded" style={{ backgroundColor: statusColor.unknown }} />
                未评估
              </span>
            </div>

            <svg viewBox="0 0 460 480" className="w-full max-w-[460px] mx-auto">
              {/* 连线 */}
              {graphEdges.map((edge, i) => (
                <GraphEdge
                  key={`${edge.from}-${edge.to}`}
                  from={edge.from}
                  to={edge.to}
                  isActive={
                    (edge.from === 'lenz_law' && edge.to === 'em_induction' && (nodes.find(n => n.id === 'em_induction')?.status === 'failed')) ||
                    (edge.from === 'ampere_force' && edge.to === 'lenz_law' && (nodes.find(n => n.id === 'lenz_law')?.status === 'weak' || nodes.find(n => n.id === 'lenz_law')?.status === 'failed'))
                  }
                />
              ))}
              {/* 先修依赖标注 */}
              <text x={230} y={135} textAnchor="middle" fill={STATUS_HEX.edgeLabel} fontSize={10} fontFamily="'PingFang SC', sans-serif">
                ← 先修依赖 →
              </text>
              <text x={160} y={240} textAnchor="middle" fill={STATUS_HEX.edgeLabel} fontSize={10} fontFamily="'PingFang SC', sans-serif" transform="rotate(-90, 160, 240)">
                先修 →
              </text>
              {/* 节点 */}
              {nodes.map(node => (
                <KnowledgeNode
                  key={node.id}
                  node={node}
                  isHighlighted={highlightedNode === node.id}
                />
              ))}
            </svg>

            {/* 真正缺失节点标注 */}
            <AnimatePresence>
              {highlightedNode && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-3 text-center"
                >
                  <span className="inline-block px-4 py-1.5 bg-zx-dangerSoft border border-zx-danger/20 rounded-full text-zx-danger text-sm font-semibold">
                    真正缺失节点
                  </span>
                  <p className="text-sm text-zx-danger mt-2">从这里开始修复</p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* 对比小注：表面缺口 vs 真实缺口（done 阶段显示） */}
            {phase === 'done' && (
              <div className="mt-4 rounded-zx-sm bg-zx-surfaceSoft px-4 py-3 flex items-center justify-center gap-3 text-xs">
                <span className="text-zx-muted">表面缺口：<span className="text-zx-secondary font-medium">电磁感应</span></span>
                <span className="text-zx-border">｜</span>
                <span className="text-zx-muted">真实缺口：<span className="text-zx-danger font-medium">安培力方向判断</span></span>
              </div>
            )}
          </Card>

          {/* 右侧：分析面板 */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-5 flex flex-col gap-4"
          >
            {/* 状态面板 */}
            <Card className="p-7 flex-1">
              {phase === 'idle' && (
                <div className="flex flex-col items-center justify-center h-full text-center">
                  {/* LEKT 是什么 · 三要点说明（填充 idle 留白） */}
                  <div className="w-full space-y-2.5 mb-5 text-left">
                    {[
                      ['先修链路', '知识点之间的依赖图（A 依赖 B，B 是 A 的先修）'],
                      ['缺口回溯', '从"不会的题"沿依赖图向下追，找最早断层'],
                      ['可追溯', '每一步诊断都能解释"为什么是这里"'],
                    ].map(([k, v]) => (
                      <div key={k} className="flex gap-2 text-xs">
                        <span className="font-semibold text-zx-brand shrink-0">{k}</span>
                        <span className="text-zx-secondary">{v}</span>
                      </div>
                    ))}
                  </div>
                  <div className="w-16 h-16 rounded-full bg-zx-brandSoft flex items-center justify-center mb-4">
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke={STATUS_HEX.brand} strokeWidth="2">
                      <circle cx="12" cy="12" r="10" />
                      <path d="M12 6v6l4 2" />
                    </svg>
                  </div>
                  <p className="text-sm text-zx-muted mb-4">
                    点击下方按钮，LEKT 将分析小李的知识状态，沿先修链路追溯真正缺口
                  </p>
                  <PrimaryButton variant="gradient" onClick={handleStartAnalysis}>
                    开始分析
                  </PrimaryButton>
                </div>
              )}

              {phase === 'analyzing' && (
                <div className="flex flex-col items-center justify-center h-full text-center">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                    className="w-10 h-10 rounded-full border-3 border-zx-brandSoft border-t-zx-brand mb-4"
                    style={{ borderWidth: 3 }}
                  />
                  <p className="text-sm text-zx-primary font-medium">{analysisText}</p>
                  {/* 进度条动画 */}
                  <div className="w-full max-w-xs mt-4 h-1.5 bg-zx-surfaceSoft rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: '0%' }}
                      animate={{ width: '100%' }}
                      transition={{ duration: 1.5, ease: 'easeInOut' }}
                      className="h-full bg-zx-brand rounded-full"
                    />
                  </div>
                </div>
              )}

              {phase === 'result' && (
                <div className="space-y-4">
                  <h4 className="text-sm font-semibold text-zx-primary">
                    分析结果
                  </h4>
                  <AnimatePresence>
                    {currentBacktrackMsg && (
                      <motion.div
                        key={currentBacktrackMsg.nodeId}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="p-3 bg-zx-warningSoft border border-zx-warning/30 rounded-xl"
                      >
                        <p className="text-sm text-zx-primary">{currentBacktrackMsg.message}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                  {/* 节点状态列表 */}
                  <div className="space-y-2">
                    {nodes.filter(n => n.status !== 'ok').map(node => (
                      <div key={node.id} className="flex items-center justify-between text-sm">
                        <span className="text-zx-muted">{node.label}</span>
                        <span style={{ color: statusColor[node.status] }} className="font-medium text-xs">
                          {node.status === 'failed' ? '明显缺口 ✗' :
                           node.status === 'weak' ? '掌握不稳 !' : '未评估'}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {phase === 'done' && (
                <div className="space-y-5">
                  <div>
                    <h4 className="text-sm font-semibold text-zx-primary mb-3">诊断完成</h4>
                    <div className="p-4 bg-zx-dangerSoft border border-zx-danger/20 rounded-xl">
                      <p className="text-sm text-zx-danger leading-relaxed">
                        <span className="font-semibold">安培力方向判断</span>——
                        这才是小李真正缺失的节点。不是电磁感应本身不会，是基础环节从来没有真正建立起来。
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </Card>
          </motion.div>
        </div>

      {/* done 阶段结论卡 + CTA */}
      {phase === 'done' && (
        <SceneConclusion
          className="mt-8"
          title="LEKT 的价值"
          action={
            <PrimaryButton variant="gradient" onClick={onAdvance}>
              进入苏格拉底追问 <ArrowRightIcon className="w-4 h-4" />
            </PrimaryButton>
          }
        >
          通用 AI 看到"电磁感应不会"，知序追到"安培力方向判断从未建立"——LEKT 补的是地基，不是题面。
        </SceneConclusion>
      )}
    </PageShell>
  )
}
