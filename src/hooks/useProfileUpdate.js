// 画像更新 + 路径重规划 Hook
import { useState, useCallback } from 'react'
import { updatedPath } from '../data/unlockSequence'

export function useProfileUpdate(nodes, setNodes, setPath) {
  const [confidenceAnimating, setConfidenceAnimating] = useState(false)
  const [confidenceTarget, setConfidenceTarget] = useState(null)
  const [pathUpdated, setPathUpdated] = useState(false)

  // 答对后调用：nodeId = 刚刚答对的节点
  const onCorrectAnswer = useCallback(async (nodeId) => {
    // 1. 节点颜色更新
    setNodes(prev => prev.map(n =>
      n.id === nodeId
        ? { ...n, status: 'ok', confidence: 0.81, color: '#22C55E' }
        : n
    ))

    // 2. 置信度数字滚动动画
    setConfidenceTarget({ nodeId, from: 0.23, to: 0.81 })
    setConfidenceAnimating(true)

    // 3. 延迟后触发路径重新规划
    await new Promise(r => setTimeout(r, 1500))
    setPath(updatedPath)
    setPathUpdated(true)
    setConfidenceAnimating(false)
  }, [setNodes, setPath])

  const reset = useCallback(() => {
    setConfidenceAnimating(false)
    setConfidenceTarget(null)
    setPathUpdated(false)
  }, [])

  return {
    onCorrectAnswer,
    confidenceAnimating,
    confidenceTarget,
    pathUpdated,
    reset,
  }
}
