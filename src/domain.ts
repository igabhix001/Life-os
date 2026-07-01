export type EntityType =
  | 'note'
  | 'resource'
  | 'topic'
  | 'skill'
  | 'goal'
  | 'project'
  | 'task'
  | 'client'
  | 'invoice'
  | 'transaction'
  | 'flashcard'
  | 'ai-session'

export type WorkStatus =
  | 'idea'
  | 'planned'
  | 'active'
  | 'blocked'
  | 'review'
  | 'completed'

export interface Metric {
  label: string
  value: string
  detail: string
  trend: string
}

export interface FocusItem {
  title: string
  area: string
  due: string
  status: WorkStatus
}

export interface Project {
  title: string
  outcome: string
  status: WorkStatus
  progress: number
  linked: string[]
}

export interface KnowledgeNode {
  id: string
  type: EntityType
  title: string
  description: string
  strength: number
}

export interface KnowledgeLink {
  source: string
  target: string
  label: string
}

export interface ReviewItem {
  topic: string
  confidence: number
  reason: string
}

export interface ActivityItem {
  time: string
  title: string
  description: string
}

export interface ModuleSummary {
  name: string
  description: string
  status: 'documented' | 'prototype' | 'next'
  entities: EntityType[]
}

