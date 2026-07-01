# 02 - Product Requirements Document

## Product Summary

LifeOS is a web application that connects knowledge, learning, projects, freelancing, finance, goals, and AI assistance into one personal operating system.

The initial release should prove one thesis:

> A connected personal knowledge and execution graph creates more value than separate productivity tools.

## Target User

The MVP targets one primary user:

An ambitious student or early-career professional preparing for business, finance, technology, or independent work. This user may be studying BBA, MBA, CFA, data analysis, finance, coding, entrepreneurship, or freelancing.

## Goals

### Product Goals

- Help the user capture knowledge quickly.
- Link knowledge to projects, skills, goals, and money.
- Support structured learning and revision.
- Make project progress visible.
- Track freelance clients and income at a basic level.
- Provide AI assistance grounded in user data.
- Remain simple enough for daily use.

### Business Goals

- Build a strong open-source foundation.
- Keep infrastructure costs low.
- Enable future SaaS or self-hosted models.
- Create documentation good enough to attract contributors.

## Non-Goals

The MVP will not include:

- Team collaboration.
- Public social features.
- Full accounting.
- Bank syncing.
- Mobile native apps.
- Marketplace integrations.
- Heavy automation.
- Complex permission systems beyond single-user auth.

## Core User Stories

### Knowledge

- As a user, I can create notes with title, body, tags, and links.
- As a user, I can connect a note to a book, course, topic, project, skill, or goal.
- As a user, I can search notes by text, tag, and relationship.
- As a user, I can see backlinks for any object.

### Learning

- As a user, I can create learning resources such as books, courses, videos, papers, and exams.
- As a user, I can create topics under a certification or subject.
- As a user, I can generate or manually create flashcards from notes.
- As a user, I can track revision sessions and mock test results.
- As a user, I can see weak topics.

### Projects

- As a user, I can create projects with goals, status, tasks, skills, notes, and resources.
- As a user, I can track project milestones.
- As a user, I can convert a completed project into a portfolio case study.

### Freelancing

- As a user, I can create clients.
- As a user, I can connect client projects to deliverables and invoices.
- As a user, I can track income from freelance work.

### Finance

- As a user, I can manually enter income and expenses.
- As a user, I can categorize transactions.
- As a user, I can connect income to projects or clients.
- As a user, I can view monthly summaries.

### AI

- As a user, I can ask AI to summarize a note.
- As a user, I can ask AI to generate quiz questions from a topic.
- As a user, I can ask AI to suggest related objects.
- As a user, I can see which source objects AI used.

## MVP Feature Set

### Required

- Authentication.
- Dashboard.
- Notes.
- Resources.
- Goals.
- Projects.
- Tasks.
- Entity links.
- Search.
- Basic learning topics.
- Basic flashcards.
- Manual finance entries.
- Clients and freelance projects.
- AI adapter with at least one provider.
- Export to Markdown or JSON.

### Optional for MVP

- Graph visualization.
- Vector search.
- Calendar integration.
- CSV imports.
- Recurring tasks.
- Advanced AI agents.

## Functional Requirements

- Users must be able to create, edit, delete, and archive primary objects.
- Users must be able to link any supported entity to another supported entity.
- Search must return notes, projects, resources, goals, clients, and topics.
- Dashboard must show active projects, upcoming tasks, learning review needs, and finance summary.
- AI output must be saved with prompt, provider, model, cost estimate, sources, and timestamp.
- Export must include user-owned content and relationships.

## Non-Functional Requirements

- Initial page load should feel fast on a mid-range laptop.
- Core app must work without AI features enabled.
- Database schema must preserve relationship history.
- Sensitive data must not be sent to AI without user intent.
- All server mutations must validate ownership.
- The app must be usable on mobile browser, even if desktop is the primary experience.

## Acceptance Criteria

The MVP is acceptable when a user can:

1. Create a goal: "Pass CFA Level 1."
2. Add topics under that goal.
3. Add notes and resources to those topics.
4. Generate flashcards from notes.
5. Create a project connected to finance skills.
6. Track project tasks.
7. Add a freelance client and income record.
8. Link that income to the project.
9. Search across all entities.
10. Export their data.

