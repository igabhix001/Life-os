# 09 - Backend

## Backend Goal

The backend should protect data, enforce business rules, and provide clear use cases for the frontend.

It should be boring, predictable, and easy to test.

## Responsibilities

The backend owns:

- Authentication checks.
- Authorization checks.
- Data validation.
- Domain rules.
- Database transactions.
- AI provider calls.
- File storage.
- Search indexing.
- Export generation.
- Analytics calculations.

## API Style

For a Next.js implementation, use a mix of:

- Server actions for app mutations.
- Route handlers for external callbacks and downloads.
- Domain services for reusable business logic.

Avoid scattering database writes directly inside UI components.

## Validation

Every mutation must validate input server-side.

Recommended validation:

- Zod schemas.
- Domain-specific constraints.
- Ownership checks.
- Relationship type checks.

Example:

Before linking a note to a project, verify:

- The user owns the note.
- The user owns the project.
- The relationship type is allowed.
- The link does not already exist if duplicates are disallowed.

## Authorization

Single-user MVP still needs strict authorization.

Rules:

- Every user-owned row must include user_id.
- Every query must filter by user_id.
- Every mutation must check ownership.
- Never trust IDs from the client.

## Domain Services

Suggested services:

- NoteService
- ResourceService
- LinkService
- ProjectService
- LearningService
- FinanceService
- FreelanceService
- AIService
- SearchService
- ExportService

Each service should expose business actions, not raw CRUD only.

## Transaction Boundaries

Use database transactions for actions that write multiple related records.

Examples:

- Create note with tags and links.
- Generate flashcards and attach to topic.
- Mark invoice paid and create income transaction.
- Delete project and archive related tasks.

## Error Model

Use consistent error types:

- ValidationError
- UnauthorizedError
- NotFoundError
- ConflictError
- ExternalServiceError
- RateLimitError

Frontend should receive safe messages, not raw stack traces.

## File Storage

Initial file storage may support:

- Resource attachments.
- Export files.
- Project assets.
- Invoice PDFs later.

Files must be scoped to user ownership.

## Background Work

Use background jobs when:

- Work may exceed request timeout.
- AI operation is expensive.
- Export generation is large.
- Analytics rollup is periodic.

Do not introduce queues prematurely.

## Observability

Log:

- Failed mutations.
- AI calls and cost metadata.
- Export failures.
- Security-relevant events.

Avoid logging sensitive note bodies, finance details, or client content unless explicitly needed and safe.

## Testing

Backend tests should cover:

- Authorization.
- Relationship creation.
- AI fallback behavior.
- Finance calculations.
- Learning review logic.
- Export correctness.

