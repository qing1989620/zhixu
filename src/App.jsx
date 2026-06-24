import { useState, useCallback, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Scene0_Profile from './components/Scene0_Profile'
import Scene1_ChatAI from './components/Scene1_ChatAI'
import Scene2_KnowledgeMap from './components/Scene2_KnowledgeMap'
import Scene2_Socratic from './components/Scene2_Socratic'
import Scene2_ProfileUpdate from './components/Scene2_ProfileUpdate'
import Scene3_Compare from './components/Scene3_Compare'

const SCENES = [
  { id: 0, title: '个人知识画像',     subtitle: '系统认识你' },
  { id: 1, title: '通用 AI 对照组',   subtitle: '答案对了，路径乱了' },
  { id: 2, title: '知序介入 · 检测',  subtitle: 'LEKT 先修缺口追溯' },
  { id: 3, title: '知序介入 · 追问',  subtitle: '苏格拉底式引导' },
  { id: 4, title: '知序介入 · 更新',  subtitle: '画像实时更新 + 路径重规划' },
  { id: 5, title: '效果对比',         subtitle: '两个承诺' },
]

// 顶部导航条
function TopBar({ currentScene, totalScenes }) {
  const progress = ((currentScene + 1) / totalScenes) * 100

  return (
    <div className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-zx-border">
      <div className="max-w-[1200px] mx-auto px-8 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img src="/logo.png" alt="知序" className="w-8 h-8 rounded-lg object-contain shadow-zx-brand" />
          <span className="text-sm font-semibold text-zx-primary">知序 Demo</span>
        </div>

        <div className="flex items-center gap-4">
          {/* 场景指示器 */}
          <div className="hidden sm:flex items-center gap-1.5">
            {SCENES.map((scene, i) => (
              <div
                key={scene.id}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  i === currentScene
                    ? 'bg-zx-brand scale-125'
                    : i < currentScene
                      ? 'bg-zx-brandSoft'
                      : 'bg-zx-border'
                }`}
              />
            ))}
          </div>
          <span className="text-xs text-zx-muted">
            {currentScene + 1} / {totalScenes}
          </span>
        </div>
      </div>
      {/* 进度条 */}
      <div className="h-0.5 bg-zx-surfaceSoft">
        <motion.div
          className="h-full bg-gradient-to-r from-zx-brand to-zx-brandEnd"
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
        />
      </div>
    </div>
  )
}

// 场景过渡
function SceneTransition({ children, direction }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: direction === 'forward' ? 40 : -40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: direction === 'forward' ? -40 : 40 }}
      transition={{ duration: 0.45, ease: 'easeInOut' }}
    >
      {children}
    </motion.div>
  )
}

export default function App() {
  const [sceneIndex, setSceneIndex] = useState(0)
  const [direction, setDirection] = useState('forward')
  const containerRef = useRef(null)

  const goNext = useCallback(() => {
    setDirection('forward')
    setSceneIndex(prev => Math.min(prev + 1, SCENES.length - 1))
    if (containerRef.current) {
      containerRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [])

  const goToScene = useCallback((index) => {
    setDirection(index > sceneIndex ? 'forward' : 'backward')
    setSceneIndex(index)
  }, [sceneIndex])

  const renderScene = () => {
    switch (sceneIndex) {
      case 0:
        return <Scene0_Profile onNext={goNext} />
      case 1:
        return <Scene1_ChatAI onNext={goNext} />
      case 2:
        return <Scene2_KnowledgeMap onAdvance={goNext} />
      case 3:
        return (
          <Scene2_Socratic
            onAdvance={goNext}
            onCorrectAnswer={(nodeId) => {
              console.log('Correct answer for:', nodeId)
            }}
          />
        )
      case 4:
        return <Scene2_ProfileUpdate onNext={goNext} />
      case 5:
        return <Scene3_Compare />
      default:
        return <Scene0_Profile onNext={goNext} />
    }
  }

  return (
    <div ref={containerRef} className="relative">
      <TopBar currentScene={sceneIndex} totalScenes={SCENES.length} />

      {/* 主内容区（顶栏偏移） */}
      <div className="pt-14">
        <AnimatePresence mode="wait">
          <SceneTransition key={sceneIndex} direction={direction}>
            {renderScene()}
          </SceneTransition>
        </AnimatePresence>
      </div>

      {/* 品牌 footer */}
      <footer className="border-t border-zx-border bg-zx-surface">
        <div className="max-w-[1200px] mx-auto px-8 py-10">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* 品牌列 */}
            <div className="md:col-span-2">
              <div className="flex items-center gap-2.5 mb-3">
                <img src="/logo.png" alt="知序" className="w-8 h-8 rounded-lg object-contain shadow-zx-brand" />
                <span className="text-sm font-semibold text-zx-primary">知序</span>
              </div>
              <p className="text-sm text-zx-secondary leading-relaxed max-w-xs">
                让学习路径可见。基于 LEKT 先修缺口检测与苏格拉底式引导，为每个学生生成逻辑可信、专属可追溯的学习路径。
              </p>
            </div>
            {/* 演示场景列 */}
            <div>
              <div className="zx-section-label mb-3">演示场景</div>
              <ul className="space-y-2 text-xs text-zx-secondary">
                {SCENES.map(s => (
                  <li key={s.id} className={s.id === sceneIndex ? 'text-zx-brand font-medium' : ''}>
                    {s.id + 1}. {s.title}
                  </li>
                ))}
              </ul>
            </div>
            {/* 核心理念列 */}
            <div>
              <div className="zx-section-label mb-3">核心理念</div>
              <ul className="space-y-2 text-xs text-zx-secondary">
                <li>LEKT 先修缺口检测</li>
                <li>苏格拉底式引导</li>
                <li>画像实时更新</li>
                <li>LVR 路径可信性</li>
              </ul>
            </div>
          </div>
          <div className="mt-8 pt-5 border-t border-zx-border flex flex-col sm:flex-row items-center justify-between gap-2">
            <p className="text-xs text-zx-muted">知序 · 让学习路径可见</p>
            <p className="text-xs text-zx-muted">Demo v1.2 · 演示用途，数据为虚构</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
