# LifeOS

LifeOS is a personal operating system for ambitious people who want one connected place for learning, projects, career growth, freelancing, finance, and long-term execution.

It is not intended to be another todo app, note app, finance tracker, CRM, or study planner. Those tools are useful, but they usually treat life as disconnected folders. LifeOS treats life as a connected graph: books connect to notes, notes connect to skills, skills connect to projects, projects connect to clients, clients connect to income, income connects to investments, and all of it connects back to long-term goals.

The first version of this repository is documentation-first. No production code should be written until the documents explain the product clearly enough that another senior engineer could build it without needing private context.

## Core Idea

The central object in LifeOS is knowledge.

Knowledge can come from books, courses, videos, research papers, conversations, AI sessions, work experience, projects, client problems, financial decisions, and personal reflection. LifeOS exists to convert that knowledge into action.

Example flows:

```text
Book -> Note -> Skill -> Project -> Portfolio -> Career Goal -> Income
CFA Topic -> Notes -> Flashcards -> Mock Test -> Revision -> Exam Readiness
Client -> Project -> Deliverables -> Invoice -> Income -> Investment
Idea -> Research -> Experiment -> Project -> Case Study -> Opportunity
```

Nothing important should live in isolation.

## Product Philosophy

LifeOS should help the user:

- Learn deeply, not just collect content.
- Build projects that prove skills.
- Track progress across years, not days.
- Connect education to career and income.
- Manage freelance work without needing a separate CRM.
- Understand personal finances in relation to work and goals.
- Use AI as an operating system component, not a decorative chatbot.
- Stay simple enough to use every day.

## Documentation Map

Start here, then read the docs in order:

- [00 Vision](docs/00-Vision.md)
- [01 Product Principles](docs/01-Product-Principles.md)
- [02 PRD](docs/02-PRD.md)
- [03 User Personas](docs/03-User-Personas.md)
- [04 Information Architecture](docs/04-Information-Architecture.md)
- [05 System Architecture](docs/05-System-Architecture.md)
- [06 Database](docs/06-Database.md)
- [07 AI System](docs/07-AI-System.md)
- [08 Frontend](docs/08-Frontend.md)
- [09 Backend](docs/09-Backend.md)
- [10 Learning System](docs/10-Learning-System.md)
- [11 Finance System](docs/11-Finance-System.md)
- [12 Projects System](docs/12-Projects-System.md)
- [13 Freelancing System](docs/13-Freelancing-System.md)
- [14 Analytics](docs/14-Analytics.md)
- [15 Security](docs/15-Security.md)
- [16 Deployment](docs/16-Deployment.md)
- [17 Roadmap](docs/17-Roadmap.md)
- [18 Contributing](docs/18-Contributing.md)

## Recommended Initial Stack

The first implementation should optimize for free-tier sustainability, developer speed, and long-term maintainability.

- Frontend: Next.js with TypeScript
- Styling: Tailwind CSS plus a small design system
- Database: PostgreSQL
- ORM: Prisma or Drizzle
- Auth: Supabase Auth, Auth.js, or Clerk depending on free-tier constraints
- Storage: Supabase Storage or S3-compatible storage
- AI: provider-agnostic adapter layer
- Search: PostgreSQL full-text search first, vector search later
- Hosting: Vercel, Render, Railway, or Supabase depending on final architecture

The exact stack can change, but the principles should not: low cost, clean boundaries, portable data, and incremental complexity.

## Non-Negotiables

- Documentation comes before code.
- Every feature must have a user problem, product rationale, data model, and failure mode.
- AI features must be optional, explainable, and cost-controlled.
- Data must be exportable.
- The product must remain usable without AI.
- The interface must favor daily use over novelty.
- The architecture must support linking entities across domains.

## MVP Definition

The MVP is not "everything in one app." The MVP is the smallest useful connected system:

- Notes and knowledge objects
- Goals
- Projects
- Learning resources
- Basic tasks
- Entity linking
- Search
- Simple dashboard
- Manual finance entries
- Basic AI summarization and question generation

The first release should prove that connected knowledge creates more value than separate tools.

## Five-Year Question

Every major decision should be tested against one question:

> Will this still feel correct five years from now?

That does not mean over-engineering. It means choosing boring, durable foundations and avoiding decisions that create avoidable traps.

