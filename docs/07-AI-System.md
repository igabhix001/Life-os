# 07 - AI System

## AI Philosophy

AI in LifeOS is not a chatbot bolted onto the side. It is an operating system component that helps the user reason across their own knowledge.

AI should help the user:

- Understand.
- Summarize.
- Quiz.
- Search.
- Connect.
- Detect gaps.
- Plan next steps.
- Reflect.

AI should never replace the user's responsibility to think.

## Core Principles

- AI must be optional.
- AI must show sources.
- AI must respect privacy.
- AI must be cost-controlled.
- AI must degrade gracefully.
- AI output must be editable.
- AI must not silently mutate important data.

## Initial AI Use Cases

### Note Summary

Input:

- One note.

Output:

- Short summary.
- Key ideas.
- Possible links.
- Follow-up questions.

### Flashcard Generation

Input:

- Note or learning topic.

Output:

- Question-answer cards.
- Difficulty estimate.
- Source references.

### Topic Explanation

Input:

- Topic, notes, resources.

Output:

- Explanation at selected depth.
- Examples.
- Common mistakes.
- Practice questions.

### Link Suggestions

Input:

- Current entity.

Output:

- Suggested related notes, projects, skills, goals, or resources.
- Explanation for each suggestion.

### Weekly Review

Input:

- Recent activity.
- Active goals.
- Active projects.
- Learning progress.

Output:

- Summary.
- Risks.
- Suggested next actions.

## Provider Abstraction

The app should use an AI adapter interface:

```text
generateText(input)
generateStructuredObject(schema, input)
embedText(input)
estimateCost(input)
```

The application should not depend directly on one provider's SDK throughout the codebase.

## Prompt Design

Prompts should:

- Include the user's goal.
- Include relevant source data.
- Ask for structured output where useful.
- Require uncertainty when evidence is weak.
- Prevent unsupported claims.
- Avoid exposing unnecessary private data.

## Source Grounding

Every AI output should know what it used.

Store:

- Source entity type.
- Source entity ID.
- Source excerpt.
- Prompt version.
- Model.
- Timestamp.

If AI suggests a link, it should explain why.

## Cost Controls

Cost controls should include:

- User-level AI enabled flag.
- Monthly usage limit.
- Per-action confirmation for expensive operations.
- Token estimates where possible.
- Output caching.
- Batch processing only when approved.

## Privacy Controls

Before sending content to an AI provider, the system should know:

- What data is being sent.
- Which provider receives it.
- Why it is needed.
- Whether the user has enabled AI.

Sensitive finance or client content should require careful handling.

## Failure Handling

If AI fails:

- The core workflow should still work.
- The user should see a clear error.
- No partial mutation should corrupt data.
- Failed calls should be logged without storing sensitive provider errors unnecessarily.

## Future AI Direction

Future versions may include:

- Personal retrieval assistant.
- Local embeddings.
- Study coach.
- Project planning agent.
- Finance insight assistant.
- Automatic weak-area detection.
- AI-generated portfolio drafts.

These should be built only after the underlying manual workflows are strong.

