// 正式产品：LLM API 接口（占位）
// 后续接入 DeepSeek / 混元 等大模型时实现

export async function getQuestion(nodeId, studentProfile) {
  const res = await fetch('/api/socrates/question', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ nodeId, studentProfile }),
  })
  return res.json()
}

export async function evaluateAnswer(answer, context) {
  const res = await fetch('/api/socrates/evaluate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ answer, context }),
  })
  return res.json()
}
