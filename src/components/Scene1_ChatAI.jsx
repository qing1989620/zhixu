import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { DEMO_CONFIG } from '../config'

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
  { label: '当天作业', result: '全对 ✓', color: 'text-green-600', bg: 'bg-green-50' },
  { label: '一周后月考同类题', result: '全错 ✗ ✗ ✗', color: 'text-red-600', bg: 'bg-red-50' },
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
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white py-12 px-6">
      <div className="max-w-3xl mx-auto">
        {/* 标题 + 学生信息 */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <div className="inline-flex items-center gap-3 px-5 py-2 bg-white rounded-full border border-zx-border shadow-sm mb-4">
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white text-sm font-bold">
              李
            </div>
            <div className="text-left">
              <div className="text-sm font-semibold text-zx-primary">小李</div>
              <div className="text-xs text-zx-muted">高二 · 湖南某县域高中</div>
            </div>
          </div>
          <p className="text-sm text-zx-muted italic">
            "我用通用 AI 查了电磁感应题的解法……"
          </p>
        </motion.div>

        {/* 聊天界面 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-2xl border border-zx-border shadow-sm overflow-hidden"
        >
          {/* 聊天头部 */}
          <div className="px-5 py-3 bg-gray-50 border-b border-zx-border flex items-center gap-2">
            <div className="w-2.5 h-2.5 rounded-full bg-green-500" />
            <span className="text-xs text-gray-500 font-medium">通用 AI 助手</span>
            <span className="text-xs text-gray-400 ml-auto">模拟 ChatGPT 界面</span>
          </div>

          {/* 消息列表 */}
          <div className="p-5 space-y-4 min-h-[320px]">
            <AnimatePresence>
              {chatMessages.slice(0, currentMsg + 1).map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 15, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.35 }}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-[80%] ${
                    msg.role === 'user'
                      ? 'bg-blue-600 text-white rounded-2xl rounded-br-md'
                      : 'bg-gray-100 text-zx-primary rounded-2xl rounded-bl-md'
                  } px-4 py-2.5`}>
                    <p className="text-sm leading-relaxed">{msg.text}</p>
                    <div className={`text-xs mt-1.5 ${
                      msg.role === 'user' ? 'text-blue-200' : 'text-gray-400'
                    }`}>
                      {msg.time}
                      {msg.isCorrect && (
                        <span className="ml-2 text-green-600 font-medium">✓ 答案正确</span>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            {/* 继续按钮 */}
            {currentMsg < chatMessages.length - 1 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center pt-2"
              >
                <button
                  onClick={advanceChat}
                  className="text-sm text-blue-600 hover:text-blue-700 font-medium
                             transition-colors duration-200"
                >
                  点击继续 →
                </button>
              </motion.div>
            )}
          </div>
        </motion.div>

        {/* 结果展示 */}
        <AnimatePresence>
          {showResult && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mt-6 grid grid-cols-2 gap-4"
            >
              {examResults.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.2 }}
                  className={`${item.bg} rounded-xl p-5 text-center border border-zx-border`}
                >
                  <div className="text-xs text-zx-muted mb-1">{item.label}</div>
                  <div className={`text-xl font-bold ${item.color}`}>{item.result}</div>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* 洞察文案 */}
        <AnimatePresence>
          {showInsight && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mt-6 text-center"
            >
              <p className="text-base text-red-600 font-medium">
                答案对了，路径是乱的。
              </p>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
                className="mt-6"
              >
                <button
                  onClick={onNext}
                  className="px-8 py-3 bg-zx-primary text-white rounded-xl font-medium
                             hover:bg-zx-primary/90 transition-all duration-200
                             shadow-lg shadow-zx-primary/20 hover:shadow-xl
                             active:scale-95"
                >
                  看看知序怎么处理 →
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
