# 04 - Information Architecture

## Overview

LifeOS information architecture is based on connected entities rather than isolated folders.

The user should be able to enter the system from any major object and discover related context:

- Open a skill and see notes, projects, resources, goals, and evidence.
- Open a project and see tasks, resources, clients, skills, and income.
- Open a topic and see notes, flashcards, mock tests, and revision history.
- Open a client and see projects, deliverables, invoices, and payments.

## Primary Navigation

The first version should use these top-level sections:

- Home
- Knowledge
- Learning
- Projects
- Goals
- Freelancing
- Finance
- Analytics
- AI
- Settings

## Home

Home is the daily operating view.

It should show:

- Active projects.
- Due or upcoming tasks.
- Learning reviews due.
- Recent notes.
- Current goals.
- Finance snapshot.
- AI suggestions, if enabled.

Home should avoid becoming a noisy dashboard. It should answer: "What deserves attention now?"

## Knowledge

Knowledge contains:

- Notes.
- Resources.
- Tags.
- Topics.
- Saved AI outputs.
- Backlinks.

Knowledge objects should support rich relationships and search.

## Learning

Learning contains:

- Subjects.
- Certifications.
- Topics.
- Resources.
- Notes.
- Flashcards.
- Quizzes.
- Mock tests.
- Revision sessions.

Learning is where knowledge becomes retention.

## Projects

Projects contain:

- Overview.
- Goals.
- Tasks.
- Milestones.
- Linked notes.
- Linked resources.
- Linked skills.
- Linked clients.
- Deliverables.
- Case study data.

Projects are where knowledge becomes proof.

## Goals

Goals should connect long-term ambition to concrete work.

A goal can link to:

- Skills.
- Projects.
- Learning topics.
- Tasks.
- Finance targets.
- Career outcomes.

Goal pages should show progress, blockers, related objects, and next actions.

## Freelancing

Freelancing contains:

- Clients.
- Client projects.
- Deliverables.
- Invoices.
- Payments.
- Communication notes.
- Case studies.

This should be lightweight at first. The goal is context, not full agency management.

## Finance

Finance contains:

- Income.
- Expenses.
- Categories.
- Budgets.
- Savings goals.
- Investments.
- Reports.

The unique LifeOS angle is linking money to source context: projects, clients, skills, and goals.

## Analytics

Analytics should show trends across the system:

- Learning consistency.
- Project completion.
- Skill evidence.
- Income by source.
- Spending by category.
- Weak topics.
- Goal progress.

Analytics must be explainable and link back to source data.

## AI

The AI section should contain:

- Saved AI sessions.
- Generated summaries.
- Generated quizzes.
- Suggested links.
- Prompt templates.
- Cost usage.
- AI settings.

AI should also appear contextually inside objects.

## Entity Relationship Model

Primary entities:

- User
- Note
- Resource
- Tag
- Topic
- Skill
- Goal
- Project
- Task
- Client
- Invoice
- Transaction
- Flashcard
- Quiz
- AI Session

The universal linking model should allow many-to-many relationships between supported entities.

## URL Structure

Use readable URLs:

```text
/app
/app/knowledge/notes/:id
/app/learning/topics/:id
/app/projects/:id
/app/goals/:id
/app/freelancing/clients/:id
/app/finance/transactions/:id
/app/analytics
/app/settings
```

## Design Rule

Every major object page should include:

- Primary content.
- Linked objects.
- Activity history.
- Actions.
- AI assistance.
- Metadata.

