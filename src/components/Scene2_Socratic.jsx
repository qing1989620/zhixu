import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { socraticQuestion, matchAnswer } from '../data/socratesRules'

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
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white py-12 px-6">
      <div className="max-w-4xl mx-auto">
        {/* 步骤指示器 */}
        <div className="flex items-center gap-2 mb-8">
          <span className="w-7 h-7 rounded-full bg-blue-600 text-white text-xs font-bold flex items-center justify-center">
            2/3
          </span>
          <span className="text-sm text-zx-muted">苏格拉底追问</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* 左侧：知识图谱摘要（安培力节点高亮） */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="lg:col-span-4 bg-white rounded-2xl border border-zx-border p-5 shadow-sm"
          >
            <h3 className="text-xs font-semibold text-zx-muted uppercase tracking-wide mb-4">
              当前焦点
            </h3>
            <div className="flex flex-col items-center">
              <motion.div
                animate={{
                  boxShadow: ['0 0 0px rgba(239,68,68,0)', '0 0 20px rgba(239,68,68,0.4)', '0 0 0px rgba(239,68,68,0)'],
                }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-full px-4 py-3 bg-red-600 text-white rounded-xl text-center font-semibold text-sm mb-3"
              >
                安培力方向判断
              </motion.div>
              <div className="text-xs text-zx-muted text-center space-y-1">
                <p>↓ 依赖</p>
                <p className="px-3 py-1.5 bg-green-100 text-green-700 rounded-lg font-medium">
                  受力分析 ✓
                </p>
              </div>
            </div>

            {/* 先修链路简图 */}
            <div className="mt-6 pt-4 border-t border-zx-border">
              <div className="text-xs text-zx-muted mb-3">先修链路</div>
              <div className="flex flex-col items-center gap-1 text-xs">
                <span className="text-zx-muted">电磁感应</span>
                <span className="text-zx-muted">↑ 依赖 ↑</span>
                <span className="text-amber-500 font-medium">楞次定律 !</span>
                <span className="text-amber-500">↑ 依赖 ↑</span>
                <span className="text-red-600 font-bold">安培力方向判断 ✗ ← 当前</span>
                <span className="text-red-500">↑ 依赖 ↑</span>
                <span className="text-green-600 font-medium">受力分析 ✓</span>
              </div>
            </div>
          </motion.div>

          {/* 右侧：对话区 */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-8 bg-white rounded-2xl border border-zx-border shadow-sm overflow-hidden flex flex-col"
            style={{ minHeight: '480px' }}
          >
            {/* 对话头部 */}
            <div className="px-5 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center text-sm font-bold">
                知
              </div>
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
                  <p className="text-sm text-zx-muted mb-4">
                    知序不会直接给答案。它会问一个更基础的问题，让你自己推导。
                  </p>
                  <button
                    onClick={handleStart}
                    className="px-6 py-2.5 bg-blue-600 text-white rounded-xl font-medium
                               hover:bg-blue-700 transition-all duration-200
                               shadow-lg shadow-blue-600/20 active:scale-95"
                  >
                    开始追问
                  </button>
                  <button
                    onClick={handleSkip}
                    className="mt-3 text-xs text-gray-400 hover:text-gray-500 transition-colors"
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
                        ? 'bg-blue-600 text-white rounded-br-md'
                        : msg.type === 'correct'
                          ? 'bg-green-50 border border-green-200 text-green-800 rounded-bl-md'
                          : msg.type === 'wrong'
                            ? 'bg-red-50 border border-red-200 text-red-800 rounded-bl-md'
                            : 'bg-gray-50 border border-gray-200 text-zx-primary rounded-bl-md'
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
                      className="flex-1 px-4 py-2.5 bg-gray-50 border border-zx-border rounded-xl
                                 text-sm focus:outline-none focus:border-blue-400 focus:ring-2
                                 focus:ring-blue-100 transition-all duration-200"
                    />
                    <button
                      onClick={handleSubmit}
                      disabled={!input.trim()}
                      className="px-5 py-2.5 bg-zx-primary text-white rounded-xl text-sm font-medium
                                 hover:bg-zx-primary/90 transition-all duration-200
                                 disabled:opacity-40 disabled:cursor-not-allowed
                                 active:scale-95"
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
                      className="text-xs text-gray-400 hover:text-gray-500 transition-colors"
                    >
                      跳过演示
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* 答对后操作 */}
            <AnimatePresence>
              {(phase === 'correct' || phase === 'skipped') && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="border-t border-zx-border p-4 text-center"
                >
                  {phase === 'correct' && (
                    <p className="text-sm text-green-600 font-medium mb-3">
                      答对了！安培力方向判断这个基础打扎实了。
                    </p>
                  )}
                  <button
                    onClick={onAdvance}
                    className="px-8 py-3 bg-blue-600 text-white rounded-xl font-medium
                               hover:bg-blue-700 transition-all duration-200
                               shadow-lg shadow-blue-600/20 active:scale-95"
                  >
                    查看画像更新 →
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
