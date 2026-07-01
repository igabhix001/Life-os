# 15 - Security

## Security Goal

LifeOS will store sensitive personal data: notes, goals, finance records, client information, AI conversations, and career plans.

Security is not optional. Even the MVP must treat user data seriously.

## Threat Model

Important risks:

- Unauthorized account access.
- Broken object-level authorization.
- Accidental exposure through AI providers.
- Leaked finance or client data.
- Unsafe file uploads.
- Export data mishandling.
- Insecure environment variables.
- Overly broad logs.

## Authentication

Use a proven auth provider or library.

Requirements:

- Secure password handling or OAuth.
- Session expiration.
- CSRF protection where relevant.
- Email verification if supported.
- Optional MFA later.

## Authorization

Every user-owned object must be protected by ownership checks.

Rules:

- Never trust client-side filters.
- Every query includes user_id.
- Every mutation checks ownership.
- Universal links require ownership of both source and target.

## AI Privacy

AI is a major privacy boundary.

Before sending data to an AI provider:

- Confirm AI is enabled.
- Send only necessary context.
- Store provider and model metadata.
- Avoid sending sensitive finance or client data automatically.
- Make expensive or sensitive actions user-initiated.

## File Uploads

If file uploads are supported:

- Limit file size.
- Restrict file types.
- Store files under user scope.
- Avoid executing uploaded content.
- Scan or validate when possible.
- Use signed URLs for private access.

## Logging

Logs should not include:

- Full note bodies.
- Client secrets.
- Full finance descriptions.
- API keys.
- Authentication tokens.
- Raw AI prompts with sensitive data unless explicitly safe.

Log metadata and safe error messages instead.

## Environment Variables

Secrets must live in environment variables:

- Database URL.
- Auth secret.
- AI provider keys.
- Storage credentials.

Never commit secrets to the repository.

## Export and Deletion

Users should be able to export their data.

Deletion should:

- Require confirmation.
- Remove or anonymize user-owned data.
- Handle files.
- Handle AI outputs.
- Handle relationship records.

## Security Tests

Test:

- User cannot read another user's note.
- User cannot link another user's entity.
- User cannot update another user's project.
- AI action cannot access unauthorized content.
- Export includes only the current user's data.

## Security Principle

The most likely serious bug is not cryptography. It is broken object-level authorization. Treat every ID from the client as suspicious.

