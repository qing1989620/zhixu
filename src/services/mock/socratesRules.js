// Mock 苏格拉底追问服务
import { matchAnswer, socraticQuestion } from '../../data/socratesRules'

export function getQuestion() {
  return Promise.resolve(socraticQuestion)
}

export function evaluateAnswer(input) {
  const result = matchAnswer(input)
  return Promise.resolve(result)
}
