// 知识图谱节点和连线数据

export const nodes = [
  { id: 'em_induction',   label: '电磁感应',       status: 'unknown', x: 300, y: 50  },
  { id: 'lenz_law',       label: '楞次定律',        status: 'unknown', x: 200, y: 150 },
  { id: 'faraday',        label: '法拉第定律',      status: 'unknown', x: 400, y: 150 },
  { id: 'ampere_force',   label: '安培力方向判断',  status: 'unknown', x: 200, y: 260 },
  { id: 'force_analysis', label: '受力分析',        status: 'ok',      x: 200, y: 370 },
]

export const edges = [
  { source: 'force_analysis', target: 'ampere_force'   },
  { source: 'ampere_force',   target: 'lenz_law'       },
  { source: 'lenz_law',       target: 'em_induction'   },
  { source: 'faraday',        target: 'em_induction'   },
]

// 与 zx-* token 对齐的 SVG 内联用 hex（SVG 无法直接用 Tailwind 类，集中单一来源）
export const STATUS_HEX = {
  brand:     '#6366F1', // zx-brand
  brandEnd:  '#7C3AED', // zx-brandEnd
  success:   '#22C55E', // zx-success
  warning:   '#F59E0B', // zx-warning
  danger:    '#EF4444', // zx-danger
  muted:     '#9CA3AF', // zx-muted
  edge:      '#CBD5E1', // 连线灰（介于 border 与 muted 之间）
  edgeLabel: '#94A3B8', // 图谱标注灰
}

// 节点颜色映射（引用 STATUS_HEX，避免重复字面量）
export const statusColor = {
  unknown: STATUS_HEX.muted,
  failed:  STATUS_HEX.danger,
  weak:    STATUS_HEX.warning,
  ok:      STATUS_HEX.success,
  locked:  STATUS_HEX.muted,
}

// 场景零中知识画像的节点位置（用于展示用）
export const profileNodes = [
  { id: 'force_analysis',  label: '受力分析',       status: 'ok',     confidence: 0.92, x: 120, y: 380 },
  { id: 'newton2',         label: '牛顿第二定律',    status: 'ok',     confidence: 0.88, x: 400, y: 360 },
  { id: 'electric_force',  label: '电场力',          status: 'weak',   confidence: 0.61, x: 400, y: 180 },
  { id: 'ampere_force',    label: '安培力方向判断',  status: 'failed', confidence: 0.23, x: 120, y: 180 },
  { id: 'lenz_law',        label: '楞次定律',        status: 'failed', confidence: 0.18, x: 260, y: 80  },
  { id: 'em_induction',    label: '电磁感应',        status: 'locked', confidence: null, x: 260, y: 280 },
]

export const profileEdges = [
  { source: 'force_analysis', target: 'ampere_force'   },
  { source: 'newton2',        target: 'electric_force'  },
  { source: 'ampere_force',   target: 'lenz_law'       },
  { source: 'electric_force', target: 'lenz_law'       },
  { source: 'lenz_law',       target: 'em_induction'   },
]
