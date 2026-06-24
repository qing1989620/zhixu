// 解锁动画时序（答对后节点颜色级联更新）

export const unlockSequence = [
  { nodeId: 'ampere_force', delay: 0,    newStatus: 'ok'   },
  { nodeId: 'lenz_law',     delay: 800,  newStatus: 'weak' },
  { nodeId: 'em_induction', delay: 1600, newStatus: 'weak' },
]

// 路径重规划：安培力答对后的新路径
export const updatedPath = [
  { step: 1, nodeId: 'ampere_force',  label: '安培力方向判断', done: true },
  { step: 2, nodeId: 'faraday',       label: '法拉第定律',     reason: '路径重算后更优先' },
  { step: 3, nodeId: 'lenz_law',      label: '楞次定律'       },
  { step: 4, nodeId: 'em_induction',  label: '电磁感应'       },
]

export const oldPathForCompare = [
  { step: 1, nodeId: 'ampere_force', label: '安培力方向判断', done: true },
  { step: 2, nodeId: 'lenz_law',     label: '楞次定律'       },
  { step: 3, nodeId: 'em_induction', label: '电磁感应'       },
]
