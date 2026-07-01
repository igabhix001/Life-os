# 05 - System Architecture

## Architecture Goal

LifeOS should use a modular monolith architecture for the first serious version.

This means one deployable application with clear internal domain boundaries. It avoids the complexity of microservices while still preventing the codebase from becoming tangled.

## Recommended Shape

```text
Client Browser
  -> Next.js App Router
    -> Server Actions / API Routes
      -> Domain Services
        -> Database
        -> Storage
        -> AI Providers
        -> Background Jobs
```

## Layers

### Presentation Layer

Responsible for:

- Pages.
- Components.
- Forms.
- Navigation.
- Loading states.
- Error states.
- Client-side interactions.

This layer should not contain business rules.

### Application Layer

Responsible for:

- Use cases.
- Input validation.
- Authorization checks.
- Transaction boundaries.
- Calling domain services.

Example use cases:

- Create note.
- Link note to project.
- Generate flashcards from note.
- Record freelance payment.

### Domain Layer

Responsible for:

- Core business rules.
- Entity behavior.
- Relationship constraints.
- AI policies.
- Finance calculation rules.
- Learning progress logic.

### Infrastructure Layer

Responsible for:

- Database access.
- File storage.
- AI provider clients.
- Email providers.
- Job queues.
- External imports.

## Domain Modules

Initial modules:

- Identity
- Knowledge
- Learning
- Projects
- Goals
- Freelancing
- Finance
- AI
- Analytics
- Search
- Export

Each module should expose functions or services rather than leaking raw database details throughout the app.

## Data Flow Example

Creating a note:

```text
User submits note form
-> validate input
-> check ownership
-> create note
-> create tags if needed
-> create links if selected
-> index for search
-> return note page
```

Generating flashcards:

```text
User selects note
-> check note ownership
-> build AI prompt from note content
-> call AI adapter
-> validate generated cards
-> save cards with source note
-> record AI cost metadata
```

## Background Jobs

Avoid background jobs until needed. Initial candidates:

- AI summarization.
- Embedding generation.
- Export generation.
- Scheduled review reminders.
- Analytics rollups.

For MVP, many actions can run synchronously with loading states.

## Search Architecture

Start with PostgreSQL:

- Text indexes for notes and titles.
- Tags for filtering.
- Relationship filters.
- Recency and entity type ranking.

Add vector search only after there is enough content to justify it.

## AI Architecture

AI should use a provider-agnostic adapter:

```text
AIService
  -> OpenAIAdapter
  -> AnthropicAdapter
  -> LocalModelAdapter
```

The rest of the application should not know provider-specific details.

## Scalability

The architecture should scale vertically first:

- Efficient relational schema.
- Indexed queries.
- Pagination.
- Lazy loading.
- Cached AI results.
- Export jobs.

Only introduce distributed systems when a real bottleneck appears.

## Failure Modes

The system must handle:

- AI provider failure.
- Slow queries.
- Invalid links.
- Deleted linked entities.
- Unauthorized access.
- File upload failure.
- Export failure.

Every major action should return understandable errors.

