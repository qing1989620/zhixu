// 路径回退动画时序

export const backtrackSequence = [
  { nodeId: 'em_induction', delay: 0,    newStatus: 'failed'                   },
  { nodeId: 'lenz_law',     delay: 600,  newStatus: 'weak'                     },
  { nodeId: 'ampere_force', delay: 1200, newStatus: 'failed', highlight: true  },
]

// 回退步骤的文案说明
export const backtrackMessages = [
  { nodeId: 'em_induction', message: '电磁感应…当前问题点，检测先修链路' },
  { nodeId: 'lenz_law',     message: '楞次定律…掌握不稳，继续向下追溯'   },
  { nodeId: 'ampere_force', message: '安培力方向判断—这才是真正的缺口'   },
]
