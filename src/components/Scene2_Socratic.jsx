import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { socraticQuestion, matchAnswer } from '../data/socratesRules'
import PageShell from './ui/PageShell'
import Card from './ui/Card'
import PrimaryButton from './ui/PrimaryButton'
import SceneHeader from './ui/SceneHeader'
import SceneConclusion from './ui/SceneConclusion'
import { CheckIcon, CrossIcon, AlertIcon, LockIcon, ArrowRightIcon } from './ui/icons'

// 先修链路（自顶向下：目标 → ... → 当前缺口 → 已掌握地基）
const prereqChain = [
  { label: '电磁感应',      tone: 'locked',  note: '未解锁' },
  { label: '楞次定律',      tone: 'warning', note: '依赖未通，掌握不稳' },
  { label: '安培力方向判断', tone: 'danger',  note: '当前缺口', current: true },
  { label: '受力分析',      tone: 'success', note: '已掌握' },
]

const toneStyle = {
  success: { box: 'bg-zx-successSoft border-zx-success/30 text-zx-success', Icon: CheckIcon },
  warning: { box: 'bg-zx-warningSoft border-zx-warning/30 text-zx-warning', Icon: AlertIcon },
  danger:  { box: 'bg-zx-dangerSoft border-zx-danger/40 text-zx-danger',    Icon: CrossIcon },
  locked:  { box: 'bg-zx-surfaceSoft border-zx-border text-zx-muted',       Icon: LockIcon  },
}

const PrereqTimeline = () => (
  <div className="relative pl-4">
    <div className="absolute left-[7px] top-2 bottom-2 w-px bg-zx-border" />
    <div className="space-y-2.5">
      {prereqChain.map((n) => {
        const s = toneStyle[n.tone]
        return (
          <div key={n.label} className="relative flex items-center gap-3">
            <span className={`absolute -left-4 w-3.5 h-3.5 rounded-full border-2 bg-zx-surface ${
              n.current ? 'border-zx-danger' : 'border-zx-border'
            }`} />
            <div className={`flex-1 flex items-center gap-2 px-3 py-2 rounded-zx-sm border text-sm ${s.box} ${
              n.current ? 'ring-2 ring-zx-danger/20' : ''
            }`}>
              <s.Icon className="w-4 h-4 shrink-0" />
              <span className="font-medium">{n.label}</span>
              <span className="text-xs opacity-80 ml-auto">{n.note}</span>
            </div>
          </div>
        )
      })}
    </div>
  </div>
)

export default function Scene2_Socratic({ onAdvance, onCorrectAnswer }) {
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [phase, setPhase] = useState('intro') // intro | waiting | answered | correct | skipped
  const [feedback, setFeedback] = useState(null)
  const [attempts, setAttempts] = useState(0)
  const inputRef = useRef(null)
  const messagesEndRef = useRef(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  useEffect(() => {
    if (inputRef.current) inputRef.current.focus()
  }, [phase])

  const addMessage = (role, text, type) => {
    setMessages(prev => [...prev, { role, text, type, id: Date.now() }])
  }

  const handleStart = () => {
    setPhase('waiting')
    addMessage('zhixu', socraticQuestion.title)
    setTimeout(() => {
      addMessage('zhixu', socraticQuestion.question)
    }, 400)
  }

  const handleSubmit = () => {
    if (!input.trim()) return
    const userInput = input.trim()
    addMessage('user', userInput)
    setInput('')

    const result = matchAnswer(userInput)
    setAttempts(prev => prev + 1)

    setTimeout(() => {
      if (result.type === 'correct') {
        setPhase('correct')
        addMessage('zhixu', result.response, 'correct')
        if (onCorrectAnswer) onCorrectAnswer('ampere_force')
      } else if (result.type === 'wrong') {
        setFeedback(result.response)
        addMessage('zhixu', result.response, 'wrong')
      } else {
        setFeedback(result.response)
        addMessage('zhixu', result.response, 'hint')
      }
    }, 500)
  }

  const handleSkip = () => {
    setPhase('skipped')
    if (onCorrectAnswer) onCorrectAnswer('ampere_force')
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSubmit()
    }
  }

  return (
    <PageShell>
      <SceneHeader
        step={2}
        total={3}
        subtitle="苏格拉底追问"
        title={<>知序不直接给答案，而是<span className="text-zx-brand">先定位缺口</span></>}
      />
      <p className="text-sm text-zx-secondary -mt-4 mb-6">
        通过苏格拉底式追问，判断学生到底是不懂题目，还是前置知识没有打通。
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* 左侧：当前诊断焦点 */}
        <Card as={motion.div} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="lg:col-span-4 p-6">
          <h3 className="zx-card-title mb-1">当前诊断焦点</h3>
          <p className="text-xs text-zx-muted mb-4">沿先修链路定位最早断掉的环节。</p>
          <motion.div
            animate={{ boxShadow: ['0 0 0 rgba(239,68,68,0)', '0 0 18px rgba(239,68,68,0.35)', '0 0 0 rgba(239,68,68,0)'] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-full px-4 py-3 bg-zx-danger text-white rounded-zx-sm text-center font-semibold text-sm mb-5"
          >
            安培力方向判断
          </motion.div>
          <div className="text-xs font-semibold text-zx-secondary mb-3">先修链路</div>
          <PrereqTimeline />
        </Card>

        {/* 右侧：对话区 */}
        <Card as={motion.div}
          initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-8 overflow-hidden flex flex-col"
          style={{ minHeight: '480px' }}
        >
          {/* 对话头部 */}
          <div className="px-5 py-3 bg-gradient-to-r from-zx-brand to-zx-brandEnd text-white flex items-center gap-2">
            <img src="/logo.png" alt="知序" className="w-8 h-8 rounded-lg object-contain bg-white/20 p-0.5" />
            <div>
              <div className="text-sm font-semibold">知序</div>
              <div className="text-xs text-white/70">苏格拉底式引导 · 不给答案</div>
            </div>
          </div>

          {/* 消息区 */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4" style={{ maxHeight: '380px' }}>
            {phase === 'intro' && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex flex-col items-center justify-center h-full text-center"
              >
                {/* 苏格拉底式引导 · 三要点说明（填充 intro 留白） */}
                <div className="w-full space-y-2 mb-5 text-left">
                  {[
                    ['不给答案', '知序永远不会直接输出解题答案'],
                    ['问对问题', '问一个更基础的问题，让你自己推导'],
                    ['自己补缺', '只有自己推导出的结论，才会真正留下'],
                  ].map(([k, v]) => (
                    <div key={k} className="flex gap-2 text-xs">
                      <span className="font-semibold text-zx-brand shrink-0">{k}</span>
                      <span className="text-zx-secondary">{v}</span>
                    </div>
                  ))}
                </div>
                <p className="text-sm text-zx-muted mb-4">
                  知序不会直接给答案。它会问一个更基础的问题，让你自己推导。
                </p>
                <PrimaryButton variant="gradient" onClick={handleStart}>
                  开始追问
                </PrimaryButton>
                <button
                  onClick={handleSkip}
                  className="mt-3 text-xs text-zx-muted hover:text-zx-secondary transition-colors"
                >
                  {socraticQuestion.skipText}
                </button>
              </motion.div>
            )}

            <AnimatePresence>
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 12, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.3 }}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-[85%] px-4 py-2.5 rounded-2xl ${
                    msg.role === 'user'
                      ? 'bg-gradient-to-br from-zx-brand to-zx-brandEnd text-white rounded-br-md'
                      : msg.type === 'correct'
                        ? 'bg-zx-successSoft border border-zx-success/20 text-zx-success rounded-bl-md'
                        : msg.type === 'wrong'
                          ? 'bg-zx-dangerSoft border border-zx-danger/20 text-zx-danger rounded-bl-md'
                          : 'bg-zx-surfaceSoft border border-zx-border text-zx-primary rounded-bl-md'
                  }`}>
                    <p className="text-sm leading-relaxed">{msg.text}</p>
                    <div className="text-xs mt-1 opacity-60">
                      {msg.role === 'user' ? '小李' : '知序'}
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
            <div ref={messagesEndRef} />
          </div>

          {/* 输入区 */}
          <AnimatePresence>
            {(phase === 'waiting' || phase === 'answered') && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="border-t border-zx-border p-4"
              >
                <div className="flex gap-3">
                  <input
                    ref={inputRef}
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="输入你的思考…（没有「给答案」按钮）"
                    className="flex-1 px-4 py-2.5 bg-zx-bgSubtle border border-zx-border rounded-zx-sm
                               text-sm focus:outline-none focus:border-zx-brand focus:ring-2
                               focus:ring-zx-brandSoft transition-all duration-200"
                  />
                  <button
                    onClick={handleSubmit}
                    disabled={!input.trim()}
                    className="px-5 py-2.5 bg-zx-brand text-white rounded-zx-sm text-sm font-medium
                               hover:bg-zx-brandHover transition-all duration-200
                               disabled:opacity-40 disabled:cursor-not-allowed active:scale-95"
                  >
                    提交
                  </button>
                </div>
                <div className="flex justify-between items-center mt-2">
                  <p className="text-xs text-zx-muted">
                    提示：{socraticQuestion.hint}
                  </p>
                  <button
                    onClick={handleSkip}
                    className="text-xs text-zx-muted hover:text-zx-secondary transition-colors"
                  >
                    跳过演示
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* 答对后提示 */}
          <AnimatePresence>
            {(phase === 'correct' || phase === 'skipped') && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="border-t border-zx-border p-4 text-center"
              >
                {phase === 'correct' ? (
                  <p className="text-sm text-zx-success font-medium">
                    答对了！安培力方向判断这个基础打扎实了。
                  </p>
                ) : (
                  <p className="text-sm text-zx-muted font-medium">
                    已跳过追问演示。
                  </p>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </Card>
      </div>

      {/* 结论卡 + CTA（答对/跳过后） */}
      {(phase === 'correct' || phase === 'skipped') && (
        <SceneConclusion
          className="mt-8"
          title="苏格拉底式的价值"
          action={
            <PrimaryButton variant="gradient" onClick={onAdvance}>
              查看画像更新 <ArrowRightIcon className="w-4 h-4" />
            </PrimaryButton>
          }
        >
          苏格拉底式追问不给答案，只问对问题——缺口由学生自己补上，理解才真实可复用。
        </SceneConclusion>
      )}
    </PageShell>
  )
}
