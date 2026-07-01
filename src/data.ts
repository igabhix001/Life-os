import type {
  ActivityItem,
  FocusItem,
  KnowledgeLink,
  KnowledgeNode,
  Metric,
  ModuleSummary,
  Project,
  ReviewItem,
} from './domain'

export const metrics: Metric[] = [
  {
    label: 'Connected objects',
    value: '128',
    detail: 'Notes, projects, topics, and finance records with links',
    trend: '+18 this week',
  },
  {
    label: 'Active execution',
    value: '7',
    detail: 'Projects and goals currently moving',
    trend: '3 blocked risks',
  },
  {
    label: 'Learning reviews',
    value: '24',
    detail: 'Flashcards and weak topics due for revision',
    trend: 'CFA focus',
  },
  {
    label: 'Income context',
    value: 'Rs. 42k',
    detail: 'Freelance income linked to project evidence',
    trend: '2 invoices open',
  },
]

export const focusItems: FocusItem[] = [
  {
    title: 'Finish database relationship model',
    area: 'System Architecture',
    due: 'Today',
    status: 'active',
  },
  {
    title: 'Review Portfolio Management flashcards',
    area: 'CFA Level 1',
    due: 'Today',
    status: 'review',
  },
  {
    title: 'Draft analytics project case study',
    area: 'Portfolio',
    due: 'Tomorrow',
    status: 'planned',
  },
  {
    title: 'Send invoice follow-up',
    area: 'Freelancing',
    due: 'Friday',
    status: 'blocked',
  },
]

export const projects: Project[] = [
  {
    title: 'LifeOS MVP',
    outcome: 'A connected personal operating system foundation',
    status: 'active',
    progress: 32,
    linked: ['Knowledge graph', 'Database schema', 'AI system', 'Roadmap'],
  },
  {
    title: 'CFA Revision Engine',
    outcome: 'Turn notes into flashcards, weak areas, and mock review loops',
    status: 'planned',
    progress: 18,
    linked: ['Portfolio Management', 'Flashcards', 'Mock Tests'],
  },
  {
    title: 'Freelance Analytics Case Study',
    outcome: 'Reusable proof for finance and analytics clients',
    status: 'review',
    progress: 74,
    linked: ['Client income', 'Dashboard design', 'Python notebooks'],
  },
]

export const nodes: KnowledgeNode[] = [
  {
    id: 'book',
    type: 'resource',
    title: 'Investment Analysis Book',
    description: 'Source material for portfolio and valuation notes',
    strength: 88,
  },
  {
    id: 'note',
    type: 'note',
    title: 'Portfolio Management Notes',
    description: 'Core formulas, mistakes, and examples',
    strength: 72,
  },
  {
    id: 'topic',
    type: 'topic',
    title: 'CFA Portfolio Management',
    description: 'Exam topic with weak-area tracking',
    strength: 61,
  },
  {
    id: 'project',
    type: 'project',
    title: 'Risk Dashboard Project',
    description: 'Portfolio project proving applied finance skill',
    strength: 69,
  },
  {
    id: 'skill',
    type: 'skill',
    title: 'Financial Modeling',
    description: 'Career skill supported by notes and projects',
    strength: 78,
  },
  {
    id: 'income',
    type: 'transaction',
    title: 'Client Analytics Payment',
    description: 'Income linked back to the skill and project that created it',
    strength: 54,
  },
]

export const links: KnowledgeLink[] = [
  { source: 'book', target: 'note', label: 'creates' },
  { source: 'note', target: 'topic', label: 'explains' },
  { source: 'topic', target: 'project', label: 'applies to' },
  { source: 'project', target: 'skill', label: 'proves' },
  { source: 'skill', target: 'income', label: 'generates' },
]

export const reviews: ReviewItem[] = [
  {
    topic: 'Portfolio variance',
    confidence: 42,
    reason: 'Repeated mock-test mistakes in covariance questions',
  },
  {
    topic: 'Deferred tax assets',
    confidence: 58,
    reason: 'Notes exist, but no flashcards are attached yet',
  },
  {
    topic: 'Time value of money',
    confidence: 84,
    reason: 'Strong flashcard performance over three reviews',
  },
]

export const activity: ActivityItem[] = [
  {
    time: '09:20',
    title: 'Linked note to project',
    description: 'Portfolio Management Notes now support Risk Dashboard Project',
  },
  {
    time: '10:05',
    title: 'AI summary saved',
    description: 'Generated a source-grounded summary for database architecture',
  },
  {
    time: '11:45',
    title: 'Income recorded',
    description: 'Client analytics payment connected to Freelance Analytics Case Study',
  },
]

export const modules: ModuleSummary[] = [
  {
    name: 'Knowledge',
    description: 'Notes, resources, tags, backlinks, and universal entity links',
    status: 'prototype',
    entities: ['note', 'resource', 'topic', 'skill'],
  },
  {
    name: 'Projects',
    description: 'Milestones, tasks, decisions, and portfolio evidence',
    status: 'prototype',
    entities: ['project', 'task', 'skill'],
  },
  {
    name: 'Learning',
    description: 'Topics, flashcards, quizzes, mock tests, and weak areas',
    status: 'next',
    entities: ['topic', 'flashcard', 'note'],
  },
  {
    name: 'Freelancing',
    description: 'Clients, deliverables, invoices, and income context',
    status: 'documented',
    entities: ['client', 'invoice', 'transaction'],
  },
  {
    name: 'AI System',
    description: 'Source-grounded summaries, quizzes, link suggestions, and cost controls',
    status: 'documented',
    entities: ['ai-session', 'note', 'topic'],
  },
]

