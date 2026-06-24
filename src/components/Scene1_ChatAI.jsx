import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { DEMO_CONFIG } from '../config'
import PageShell from './ui/PageShell'
import Card from './ui/Card'
import PrimaryButton from './ui/PrimaryButton'
import { CheckIcon, CrossIcon, ArrowRightIcon } from './ui/icons'

const chatMessages = [
  {
    role: 'user',
    text: '电磁感应综合题怎么解？给个思路',
    time: '20:14',
  },
  {
    role: 'ai',
    text: '根据楞次定律，感应电流的磁场总要阻碍引起感应电流的磁通量变化。先分析磁通量变化方向，再用右手定则判断感应电流方向。这道题感应电流方向应为顺时针。',
    time: '20:14',
    isCorrect: true,
  },
  {
    role: 'user',
    text: '谢谢，懂了！',
    time: '20:15',
  },
]

const examResults = [
  { label: '当天作业',         result: '全对',  desc: '答案被修正，当前题目通过。',   tone: 'success' },
  { label: '一周后同类题',     result: '全错',  desc: '底层概念没有真正补齐。',       tone: 'danger'  },
]

export default function Scene1_ChatAI({ onNext }) {
  const [currentMsg, setCurrentMsg] = useState(0)
  const [showResult, setShowResult] = useState(false)
  const [showInsight, setShowInsight] = useState(false)

  const advanceChat = () => {
    if (currentMsg < chatMessages.length - 1) {
      setCurrentMsg(prev => prev + 1)
      if (currentMsg + 1 === chatMessages.length - 1) {
        setTimeout(() => setShowResult(true), 600)
        setTimeout(() => setShowInsight(true), 1500)
      }
    }
  }

  return (
    <PageShell>
      <div className="max-w-4xl mx-auto w-full">
        {/* 标题 + 学生信息 */}
        <motion.div
          initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h2 className="text-[28px] font-bold text-zx-primary leading-tight">
            通用 AI 能解题，但不一定能建立<span className="text-zx-brand">路径</span>
          </h2>
          <p className="text-sm text-zx-secondary mt-2">
            它可以给出一次正确答案，却很难判断学生到底卡在哪一层。
          </p>
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 mt-4 bg-zx-surface rounded-full border border-zx-border shadow-zx-card">
            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-zx-brand to-zx-brandEnd flex items-center justify-center text-white text-xs font-bold">李</div>
            <span className="text-xs font-medium text-zx-primary">小李</span>
            <span className="text-xs text-zx-muted">· 高二 · 湖南某县域高中</span>
          </div>
        </motion.div>

        {/* 聊天界面 */}
        <Card as={motion.div}
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="overflow-hidden"
        >
          {/* 聊天头部 */}
          <div className="px-5 py-3 bg-zx-surfaceSoft border-b border-zx-border flex items-center gap-2">
            <div className="w-2.5 h-2.5 rounded-full bg-zx-success" />
            <span className="text-xs text-zx-secondary font-medium">通用 AI 助手</span>
            <span className="text-xs text-zx-muted ml-auto">模拟对话</span>
          </div>

          {/* 消息列表 */}
          <div className="p-5 space-y-4 min-h-[300px]">
            <AnimatePresence>
              {chatMessages.slice(0, currentMsg + 1).map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 12, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.3 }}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-[78%] px-4 py-2.5 ${
                    msg.role === 'user'
                      ? 'bg-gradient-to-br from-zx-brand to-zx-brandEnd text-white rounded-2xl rounded-br-md'
                      : 'bg-zx-surfaceSoft text-zx-primary rounded-2xl rounded-bl-md'
                  }`}>
                    <p className="text-sm leading-relaxed">{msg.text}</p>
                    <div className={`text-xs mt-1.5 ${msg.role === 'user' ? 'text-white/70' : 'text-zx-muted'}`}>
                      {msg.time}
                      {msg.isCorrect && <span className="ml-2 text-zx-success font-medium">✓ 答案正确</span>}
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            {currentMsg < chatMessages.length - 1 && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center pt-2">
                <button
                  onClick={advanceChat}
                  className="text-sm text-zx-brand hover:text-zx-brandHover font-medium transition-colors"
                >
                  点击继续 →
                </button>
              </motion.div>
            )}
          </div>
        </Card>

        {/* 结果对比 */}
        <AnimatePresence>
          {showResult && (
            <motion.div
              initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mt-6 grid grid-cols-2 gap-4"
            >
              {examResults.map((item, i) => {
                const isOk = item.tone === 'success'
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.2 }}
                    className={`rounded-zx p-5 border ${
                      isOk ? 'bg-zx-successSoft border-zx-success/20' : 'bg-zx-dangerSoft border-zx-danger/20'
                    }`}
                  >
                    <div className="text-xs text-zx-muted mb-1">{item.label}</div>
                    <div className={`flex items-center gap-2 text-xl font-bold ${isOk ? 'text-zx-success' : 'text-zx-danger'}`}>
                      {isOk ? <CheckIcon className="w-5 h-5" /> : <CrossIcon className="w-5 h-5" />}
                      {item.result}
                    </div>
                    <div className="text-xs text-zx-secondary mt-2 leading-relaxed">{item.desc}</div>
                  </motion.div>
                )
              })}
            </motion.div>
          )}
        </AnimatePresence>

        {/* 结论 + CTA */}
        <AnimatePresence>
          {showInsight && (
            <motion.div
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mt-6 text-center"
            >
              <p className="text-base text-zx-primary font-medium leading-relaxed">
                问题不在于 AI 会不会解题，<br />
                <span className="text-zx-danger font-semibold">而在于它有没有持续理解这个学生。</span>
              </p>
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }} className="mt-6">
                <PrimaryButton variant="gradient" onClick={onNext}>
                  看看知序怎么处理 <ArrowRightIcon className="w-4 h-4" />
                </PrimaryButton>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </PageShell>
  )
}
