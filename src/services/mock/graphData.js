// Mock 知识图谱数据服务
import { nodes, edges, statusColor, profileNodes, profileEdges } from '../../data/graphData'
import { backtrackSequence } from '../../data/backtrackSequence'
import { unlockSequence, updatedPath, oldPathForCompare } from '../../data/unlockSequence'
import { studentProfile, genericPath, personalizedPath } from '../../data/profileData'

export function getNodes() {
  return Promise.resolve(nodes.map(n => ({
    ...n,
    color: statusColor[n.status],
  })))
}

export function getEdges() {
  return Promise.resolve(edges)
}

export function getProfileNodes() {
  return Promise.resolve(profileNodes)
}

export function getProfileEdges() {
  return Promise.resolve(profileEdges)
}

export function getStudentProfile() {
  return Promise.resolve(studentProfile)
}

export function getGenericPath() {
  return Promise.resolve(genericPath)
}

export function getPersonalizedPath() {
  return Promise.resolve(personalizedPath)
}

export function getBacktrackSequence() {
  return Promise.resolve(backtrackSequence)
}

export function getUnlockSequence() {
  return Promise.resolve(unlockSequence)
}

export function getUpdatedPath() {
  return Promise.resolve(updatedPath)
}

export function getOldPathForCompare() {
  return Promise.resolve(oldPathForCompare)
}

export function getStatusColor() {
  return Promise.resolve(statusColor)
}
