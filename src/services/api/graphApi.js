// 正式产品：知识图谱 API 接口（占位）
// 后续接入真实 LEKT 后端时实现

export async function getNodes(studentId) {
  const res = await fetch(`/api/lekt/student/${studentId}/knowledge-state`)
  return res.json()
}

export async function getEdges(subject) {
  const res = await fetch(`/api/graph/${subject}`)
  return res.json()
}

// ... 其他接口占位
export async function getProfileNodes(studentId) {
  const res = await fetch(`/api/lekt/student/${studentId}/profile`)
  return res.json()
}
