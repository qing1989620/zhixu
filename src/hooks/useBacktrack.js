// 路径回退动画逻辑 Hook
import { useState, useCallback, useRef } from 'react'

export function useBacktrack(updateNode, setHighlight) {
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentStep, setCurrentStep] = useState(-1)
  const [backtrackLog, setBacktrackLog] = useState([])
  const timerRef = useRef(null)

  const play = useCallback(async (sequence) => {
    if (isPlaying) return
    setIsPlaying(true)
    setBacktrackLog([])

    for (let i = 0; i < sequence.length; i++) {
      const step = sequence[i]
      setCurrentStep(i)

      await new Promise(resolve => {
        timerRef.current = setTimeout(() => {
          updateNode(step.nodeId, step.newStatus)
          setBacktrackLog(prev => [...prev, {
            nodeId: step.nodeId,
            status: step.newStatus,
            time: Date.now(),
          }])
          if (step.highlight) {
            setHighlight(step.nodeId)
          }
          resolve()
        }, step.delay)
      })
    }

    setIsPlaying(false)
  }, [isPlaying, updateNode, setHighlight])

  const reset = useCallback(() => {
    if (timerRef.current) clearTimeout(timerRef.current)
    setIsPlaying(false)
    setCurrentStep(-1)
    setBacktrackLog([])
    setHighlight(null)
  }, [setHighlight])

  return { play, reset, isPlaying, currentStep, backtrackLog }
}
