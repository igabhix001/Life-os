# 01 - Product Principles

## Principle 1: Connected Beats Collected

LifeOS should not reward the user for merely storing information. The product should reward connection.

A note should be able to connect to:

- A book, video, course, or paper.
- A skill.
- A certification topic.
- A project.
- A client problem.
- A goal.
- A task.
- An AI conversation.

The core question for every feature is: what can this connect to?

## Principle 2: Knowledge Must Become Action

LifeOS should help the user convert passive knowledge into active output.

Examples:

- A book note becomes a project idea.
- A CFA topic becomes flashcards and revision sessions.
- A client problem becomes a reusable case study.
- A finance insight becomes a budget rule.
- An AI explanation becomes a saved learning card.

Capture without conversion is not enough.

## Principle 3: AI Is a Component, Not the Product

AI should be deeply integrated but never become the only reason LifeOS works.

AI may:

- Summarize.
- Explain.
- Quiz.
- Suggest links.
- Detect weak areas.
- Generate drafts.
- Help plan.
- Create review questions.

AI must not:

- Hide sources.
- Invent user data.
- Make irreversible decisions.
- Replace the user's own understanding.
- Create expensive background work without permission.

Every AI feature needs cost limits, auditability, and a non-AI fallback.

## Principle 4: Free-Tier First

LifeOS should be designed so an individual user can run it cheaply or free for as long as possible.

This affects architecture:

- Prefer relational data before specialized infrastructure.
- Prefer PostgreSQL full-text search before external search services.
- Prefer scheduled jobs only where needed.
- Avoid unnecessary real-time subscriptions.
- Cache AI outputs.
- Use embeddings selectively.
- Batch expensive operations.

The product should not require paid infrastructure before it has proven value.

## Principle 5: Five-Year Durable Decisions

The project should avoid decisions that feel clever now but painful later.

Durable decisions usually include:

- Clear data ownership.
- Stable entity IDs.
- Explicit relationships.
- Portable Markdown exports.
- Provider-agnostic AI adapters.
- Simple authorization boundaries.
- Testable business logic.

Speed matters, but speed that creates permanent confusion is not speed.

## Principle 6: Daily Use Must Feel Calm

LifeOS should not feel like a command center for panic. It should feel like a quiet workspace.

The interface should:

- Show the next useful action.
- Avoid noisy gamification.
- Avoid unnecessary dashboards.
- Make capture fast.
- Make review intentional.
- Keep important context nearby.
- Prefer readable layouts over dense decoration.

The user should want to open the app every day.

## Principle 7: Manual First, Automation Later

Automation should be earned.

Before automating a workflow, LifeOS should support the manual version well. This prevents building fragile automations for workflows the user does not truly use.

Example:

1. Manual finance entry.
2. Import CSV.
3. Bank integration.
4. Categorization suggestions.
5. Automation rules.

Each step should be useful on its own.

## Principle 8: Data Must Be Explainable

The user should understand where information came from.

AI summaries, analytics, and recommendations should link back to source objects. If LifeOS says "Portfolio Management is weak," it should show the mock tests, flashcards, notes, and revision history behind that conclusion.

## Principle 9: The System Should Reveal Gaps

LifeOS should not only show what exists. It should reveal what is missing.

Examples:

- A career goal with no projects.
- A skill with no evidence.
- A project with no next task.
- A learning topic with no revision history.
- A client with unpaid invoices.
- A budget category with recurring overspend.

Gap detection is more useful than motivational quotes.

## Principle 10: Build for One Serious User First

LifeOS should begin as a single-user product optimized for depth. Multi-user collaboration, marketplace features, public profiles, and team workspaces can come later.

The first user is an ambitious student or early-career builder who wants to connect learning, career, projects, freelancing, and money.

If the product cannot serve that user deeply, it should not expand.

