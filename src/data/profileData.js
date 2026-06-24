// 小李的个人知识画像（mock 数据，正式产品由 LEKT API 返回）

export const studentProfile = {
  studentId: 'xiaoli_demo',
  name: '小李',
  subject: '高中物理',
  grade: '高二',
  region: '湖南某县域高中',
  nodes: [
    { id: 'force_analysis',  label: '受力分析',       confidence: 0.92, status: 'ok'      },
    { id: 'newton2',         label: '牛顿第二定律',    confidence: 0.88, status: 'ok'      },
    { id: 'electric_force',  label: '电场力',          confidence: 0.61, status: 'weak'    },
    { id: 'ampere_force',    label: '安培力方向判断',  confidence: 0.23, status: 'failed'  },
    { id: 'lenz_law',        label: '楞次定律',        confidence: 0.18, status: 'failed'  },
    { id: 'em_induction',    label: '电磁感应',        confidence: null, status: 'locked'  },
  ]
}

// 通用AI推荐路径（教材顺序，对所有人相同）
export const genericPath = [
  { step: 1, nodeId: 'em_induction',  label: '电磁感应'        },
  { step: 2, nodeId: 'lenz_law',      label: '楞次定律'        },
  { step: 3, nodeId: 'ampere_force',  label: '安培力方向判断'  },
]

// 知序个性化路径（基于小李实际缺口，每人不同）
export const personalizedPath = [
  { step: 1, nodeId: 'ampere_force',   label: '安培力方向判断', reason: '最大缺口，先补'   },
  { step: 2, nodeId: 'lenz_law',       label: '楞次定律',       reason: '依赖安培力方向判断' },
  { step: 3, nodeId: 'em_induction',   label: '电磁感应',       reason: '先修链路通后解锁'   },
]

// 节点状态颜色映射
export const statusConfig = {
  ok:     { color: '#22C55E', bg: '#ECFDF3', label: '稳固掌握', icon: '✓' },
  weak:   { color: '#F59E0B', bg: '#FFFBEB', label: '掌握不稳', icon: '!' },
  failed: { color: '#EF4444', bg: '#FEF2F2', label: '明显缺口', icon: '✗' },
  locked: { color: '#9CA3AF', bg: '#F3F4F6', label: '未解锁',   icon: '—' },
}
