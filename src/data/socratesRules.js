// 苏格拉底追问关键词匹配规则

export const answerRules = [
  {
    keywords: ['向上', '上方', '朝上', 'upward', '上'],
    type: 'correct',
    response: '对了！左手定则：四指指向电流方向，磁感线穿过手心，大拇指所指即安培力方向——向上。这个基础打扎实了，我们可以继续往上走。'
  },
  {
    keywords: ['向下', '下方', '朝下', 'downward', '下'],
    type: 'wrong',
    response: '方向不太对。再想一下：伸开左手，让磁感线穿过手心（磁场向纸面里），四指弯向电流方向（向右），大拇指指向哪里？'
  },
  {
    keywords: ['左', '右', '水平'],
    type: 'hint',
    response: '方向有点偏。安培力垂直于电流和磁场所在平面——电流水平向右，磁场垂直纸面向里，力应该朝哪个方向？试着比划一下。'
  },
]

// 苏格拉底追问初始问题
export const socraticQuestion = {
  title: '先别管电磁感应',
  question: '一个更基础的问题：如果导线中电流向右流动，磁场方向垂直于纸面向里，安培力朝哪个方向？',
  hint: '试着用左手定则推导一遍',
  skipText: '跳过演示，直接看结果',
}

export function matchAnswer(input) {
  const lower = input.toLowerCase()
  for (const rule of answerRules) {
    if (rule.keywords.some(k => lower.includes(k))) return rule
  }
  // 兜底
  return {
    type: 'hint',
    response: '试着用左手定则推一遍：磁场方向确定了（向里），电流方向确定了（向右），力的方向怎么找？伸开左手试试看。'
  }
}
