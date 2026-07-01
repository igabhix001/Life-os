import './style.css'
import {
  activity,
  focusItems,
  links,
  metrics,
  modules,
  nodes,
  projects,
  reviews,
} from './data'
import type { EntityType, WorkStatus } from './domain'

const entityLabels: Record<EntityType, string> = {
  note: 'Note',
  resource: 'Resource',
  topic: 'Topic',
  skill: 'Skill',
  goal: 'Goal',
  project: 'Project',
  task: 'Task',
  client: 'Client',
  invoice: 'Invoice',
  transaction: 'Transaction',
  flashcard: 'Flashcard',
  'ai-session': 'AI',
}

const statusLabels: Record<WorkStatus, string> = {
  idea: 'Idea',
  planned: 'Planned',
  active: 'Active',
  blocked: 'Blocked',
  review: 'Review',
  completed: 'Completed',
}

function statusTone(status: WorkStatus): string {
  return `status status-${status}`
}

function metricTemplate() {
  return metrics
    .map(
      (metric) => `
        <article class="metric-card">
          <div class="metric-label">${metric.label}</div>
          <strong>${metric.value}</strong>
          <p>${metric.detail}</p>
          <span>${metric.trend}</span>
        </article>
      `,
    )
    .join('')
}

function focusTemplate() {
  return focusItems
    .map(
      (item) => `
        <li class="focus-row">
          <div>
            <strong>${item.title}</strong>
            <span>${item.area}</span>
          </div>
          <div class="focus-meta">
            <span>${item.due}</span>
            <span class="${statusTone(item.status)}">${statusLabels[item.status]}</span>
          </div>
        </li>
      `,
    )
    .join('')
}

function projectTemplate() {
  return projects
    .map(
      (project) => `
        <article class="project-card">
          <div class="project-head">
            <div>
              <span class="${statusTone(project.status)}">${statusLabels[project.status]}</span>
              <h3>${project.title}</h3>
            </div>
            <strong>${project.progress}%</strong>
          </div>
          <p>${project.outcome}</p>
          <div class="progress-track" aria-label="${project.title} progress">
            <span style="width: ${project.progress}%"></span>
          </div>
          <div class="chip-row">
            ${project.linked.map((link) => `<span>${link}</span>`).join('')}
          </div>
        </article>
      `,
    )
    .join('')
}

function graphTemplate() {
  return `
    <div class="graph-canvas">
      ${links
        .map((link, index) => {
          const top = 18 + index * 14
          return `<div class="graph-link" style="top: ${top}%"><span>${link.label}</span></div>`
        })
        .join('')}
      ${nodes
        .map(
          (node, index) => `
            <button class="graph-node graph-node-${index + 1}" type="button" data-node="${node.id}">
              <span>${entityLabels[node.type]}</span>
              <strong>${node.title}</strong>
              <small>${node.strength}% linked</small>
            </button>
          `,
        )
        .join('')}
    </div>
    <p class="graph-caption">A first pass at LifeOS relationships: source material becomes notes, notes support topics, topics power projects, projects prove skills, and skills create income.</p>
  `
}

function reviewTemplate() {
  return reviews
    .map(
      (item) => `
        <li class="review-row">
          <div>
            <strong>${item.topic}</strong>
            <span>${item.reason}</span>
          </div>
          <meter min="0" max="100" value="${item.confidence}">${item.confidence}%</meter>
        </li>
      `,
    )
    .join('')
}

function moduleTemplate() {
  return modules
    .map(
      (module) => `
        <article class="module-row">
          <div>
            <span class="module-state">${module.status}</span>
            <h3>${module.name}</h3>
            <p>${module.description}</p>
          </div>
          <div class="entity-list">
            ${module.entities.map((entity) => `<span>${entityLabels[entity]}</span>`).join('')}
          </div>
        </article>
      `,
    )
    .join('')
}

function activityTemplate() {
  return activity
    .map(
      (item) => `
        <li class="activity-row">
          <time>${item.time}</time>
          <div>
            <strong>${item.title}</strong>
            <span>${item.description}</span>
          </div>
        </li>
      `,
    )
    .join('')
}

document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
  <aside class="sidebar" aria-label="Primary navigation">
    <a class="brand" href="#top" aria-label="LifeOS home">
      <span aria-hidden="true">L</span>
      <strong>LifeOS</strong>
    </a>
    <nav>
      <a href="#home" class="active">Home</a>
      <a href="#knowledge">Knowledge</a>
      <a href="#projects">Projects</a>
      <a href="#learning">Learning</a>
      <a href="#finance">Finance</a>
      <a href="#architecture">Architecture</a>
    </nav>
    <div class="sidebar-note">
      <span>Foundation</span>
      <strong>Docs-first build</strong>
      <p>20 product and engineering documents are bundled in this repo.</p>
    </div>
  </aside>

  <main id="top" class="workspace">
    <header class="topbar">
      <label class="search">
        <span>Search</span>
        <input type="search" placeholder="Find notes, projects, goals, clients..." />
      </label>
      <button class="icon-button" type="button" aria-label="Create new object">+</button>
    </header>

    <section id="home" class="hero-band">
      <div>
        <span class="eyebrow">Operating system for knowledge and execution</span>
        <h1>Turn learning, projects, finance, and AI into one connected graph.</h1>
        <p>LifeOS starts as a disciplined personal control center: capture knowledge, connect it to action, and make progress visible across years.</p>
      </div>
      <div class="command-surface" aria-label="Quick capture">
        <span>Quick capture</span>
        <strong>Portfolio Management note</strong>
        <p>Link to CFA Topic, Risk Dashboard Project, and Financial Modeling skill.</p>
        <button type="button">Create linked note</button>
      </div>
    </section>

    <section class="metric-grid" aria-label="LifeOS metrics">
      ${metricTemplate()}
    </section>

    <section class="split-grid">
      <div class="panel">
        <div class="section-head">
          <span id="knowledge">Today</span>
          <h2>Focus queue</h2>
        </div>
        <ul class="plain-list">
          ${focusTemplate()}
        </ul>
      </div>
      <div class="panel ai-panel">
        <div class="section-head">
          <span>AI system component</span>
          <h2>Grounded suggestion</h2>
        </div>
        <p>The Risk Dashboard project has evidence for Financial Modeling, but no case-study outcome yet. Draft the case study after the next milestone is marked complete.</p>
        <div class="source-row">
          <span>Sources</span>
          <strong>3 linked objects</strong>
        </div>
      </div>
    </section>

    <section id="projects" class="section-block">
      <div class="section-head">
        <span>Execution</span>
        <h2>Active projects</h2>
      </div>
      <div class="project-grid">
        ${projectTemplate()}
      </div>
    </section>

    <section class="section-block graph-section">
      <div class="section-head">
        <span>Connected beats collected</span>
        <h2>Knowledge graph preview</h2>
      </div>
      ${graphTemplate()}
    </section>

    <section id="learning" class="split-grid">
      <div class="panel">
        <div class="section-head">
          <span>Learning system</span>
          <h2>Revision intelligence</h2>
        </div>
        <ul class="plain-list">
          ${reviewTemplate()}
        </ul>
      </div>
      <div class="panel">
        <div class="section-head">
          <span>Recent activity</span>
          <h2>System timeline</h2>
        </div>
        <ul class="plain-list">
          ${activityTemplate()}
        </ul>
      </div>
    </section>

    <section id="architecture" class="section-block">
      <div class="section-head">
        <span>Implementation map</span>
        <h2>Domain modules</h2>
      </div>
      <div class="module-list">
        ${moduleTemplate()}
      </div>
    </section>
  </main>
`

const nodeButtons = document.querySelectorAll<HTMLButtonElement>('.graph-node')
nodeButtons.forEach((button) => {
  button.addEventListener('click', () => {
    nodeButtons.forEach((node) => node.classList.remove('selected'))
    button.classList.add('selected')
  })
})

