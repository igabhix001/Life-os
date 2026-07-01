# 18 - Contributing

## Contribution Philosophy

LifeOS should be built carefully. The project is documentation-first because the product touches many complex domains: knowledge, learning, projects, freelancing, finance, AI, and security.

Contributors should optimize for clarity, durability, and user trust.

## Ground Rules

- Do not add code without related documentation.
- Do not introduce infrastructure unless the need is proven.
- Do not add AI features without cost and privacy controls.
- Do not add features that bypass ownership checks.
- Do not change database schema without migration notes.
- Do not prioritize novelty over daily usability.

## Development Workflow

Recommended workflow:

1. Read the relevant docs.
2. Open or create an issue.
3. Describe the user problem.
4. Propose a small implementation.
5. Update documentation.
6. Write tests.
7. Open a pull request.

## Pull Request Requirements

Every PR should include:

- What changed.
- Why it changed.
- Screenshots for UI changes.
- Tests performed.
- Documentation updated.
- Known trade-offs.

## Code Standards

Expected standards:

- TypeScript strict mode.
- Clear domain boundaries.
- Server-side validation.
- Ownership checks.
- Small reusable components.
- Meaningful tests for business rules.

## Documentation Standards

Docs should include:

- Problem.
- Goals.
- Non-goals.
- Data model impact.
- User flows.
- Edge cases.
- Security considerations.
- AI considerations where relevant.

Avoid vague feature lists.

## AI Contribution Rules

AI-related PRs must document:

- Provider used.
- Data sent.
- Prompt structure.
- Source grounding.
- Cost controls.
- Failure behavior.
- User consent behavior.

## Security Contribution Rules

Security-sensitive changes require extra care.

Examples:

- Auth.
- Authorization.
- File uploads.
- AI data sharing.
- Finance records.
- Exports.

Add tests for user isolation whenever relevant.

## Issue Labels

Suggested labels:

- area:knowledge
- area:learning
- area:projects
- area:finance
- area:freelancing
- area:ai
- area:security
- area:frontend
- area:backend
- type:bug
- type:feature
- type:docs
- type:refactor

## Definition of Done

A change is done when:

- It solves the stated user problem.
- It follows product principles.
- It has appropriate tests.
- It preserves user data safety.
- It updates docs.
- It does not add unnecessary complexity.

## Final Standard

LifeOS should become a repository that a serious builder would be proud to study, use, and extend.

Contributors should leave the system clearer than they found it.

