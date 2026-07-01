# 10 - Learning System

## Purpose

The learning system turns resources and notes into retained knowledge.

LifeOS should not simply track that a user watched a course or read a book. It should help the user understand, revise, test, and apply what they learn.

## Core Objects

- Subject
- Certification
- Topic
- Resource
- Note
- Flashcard
- Quiz
- Mock Test
- Revision Session
- Weak Area

## Learning Flow

```text
Resource -> Note -> Topic -> Flashcard -> Review -> Quiz -> Weak Area -> Revision Plan
```

This flow should be flexible. A user can start with a topic, a note, a book, or a mock test.

## Topics

Topics are structured units of knowledge.

Examples:

- Portfolio Management
- Time Value of Money
- Financial Statement Analysis
- Probability
- React Server Components
- Valuation

Topics can be nested.

## Resources

A resource can teach one or many topics.

Resource types:

- Book
- Course
- Video
- Article
- Paper
- Documentation
- Lecture
- Podcast

Resources should have progress status:

- planned
- in_progress
- completed
- abandoned
- reference

## Notes

Notes are where the user creates understanding.

Learning notes should support:

- Summary.
- Key concepts.
- Examples.
- Formulas.
- Mistakes.
- Questions.
- Links to source resources.
- Links to topics.

## Flashcards

Flashcards should be source-linked.

Fields:

- front
- back
- source note
- topic
- difficulty
- next review date
- review history

AI may generate drafts, but the user should be able to edit them.

## Revision

Revision should be scheduled based on:

- Difficulty.
- Last review.
- Confidence.
- Exam date.
- Mock test performance.

The initial algorithm can be simple:

- Easy: review in 7 days.
- Medium: review in 3 days.
- Hard: review tomorrow.

More advanced spaced repetition can come later.

## Mock Tests

Mock test records should include:

- Exam name.
- Date.
- Score.
- Topic breakdown.
- Mistakes.
- Time spent.
- Reflection.

Each mistake should link back to a topic and optionally create a note or flashcard.

## Weak Area Detection

A weak area may be created from:

- Low quiz score.
- Repeated flashcard failure.
- Mock test mistakes.
- Manual user flag.

Weak areas should show:

- Evidence.
- Suggested resources.
- Related notes.
- Next revision action.

## AI in Learning

AI can help by:

- Explaining topics at different levels.
- Creating flashcards.
- Generating quizzes.
- Summarizing resources.
- Finding gaps in notes.
- Creating revision plans.

AI output must be grounded in saved content when possible.

## Success Criteria

The learning system succeeds when the user can:

- See what they are learning.
- Know what they understand.
- Know what they are weak at.
- Convert notes into revision.
- Connect learning to projects and goals.

