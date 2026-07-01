# 16 - Deployment

## Deployment Goal

LifeOS should be deployable cheaply, repeatably, and safely.

The first deployment should prioritize simplicity over complex infrastructure.

## Environments

Use three environments:

- local
- preview
- production

Local is for development. Preview is for branch or pull request testing. Production is the real app.

## Recommended Free-Tier Path

Possible stack:

- Vercel for Next.js hosting.
- Supabase for PostgreSQL, auth, and storage.
- GitHub for source control.
- GitHub Actions for CI.

This is not mandatory, but it is a strong starting point for low-cost development.

## Environment Variables

Required categories:

- DATABASE_URL
- AUTH_SECRET
- AI_PROVIDER_API_KEY
- STORAGE credentials
- APP_URL

Use separate values for local, preview, and production.

## Database Migrations

Use a migration tool from the chosen ORM.

Rules:

- Never edit production database manually for schema changes.
- Migrations must be committed.
- Preview environments should run migrations automatically or through a controlled script.
- Production migrations should be deliberate.

## CI Checks

Initial CI should run:

- Type check.
- Lint.
- Unit tests.
- Build.
- Migration validation if possible.

Do not deploy if build fails.

## Deployment Checklist

Before first production deploy:

- Auth configured.
- Database migrations applied.
- Environment variables set.
- AI keys optional and disabled by default.
- Error pages tested.
- Export path tested.
- Ownership checks tested.
- Basic backup strategy documented.

## Backups

Backups matter because LifeOS stores personal history.

Minimum:

- Use managed database backups if available.
- Provide user export.
- Document restore process.

## Monitoring

Track:

- App errors.
- Slow requests.
- Failed AI calls.
- Database errors.
- Auth failures.

Avoid logging sensitive content.

## Cost Management

Monitor:

- Database usage.
- Storage usage.
- AI cost.
- Hosting bandwidth.

AI should have explicit monthly limits.

## Rollback Strategy

For MVP:

- Keep previous deployment available.
- Avoid destructive migrations.
- Backup before major schema changes.
- Use feature flags for risky features.

## Self-Hosting Future

LifeOS may eventually support self-hosting.

To keep that possible:

- Avoid provider lock-in where practical.
- Keep data portable.
- Use standard PostgreSQL.
- Keep AI provider abstraction clean.

