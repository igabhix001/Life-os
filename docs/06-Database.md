# 06 - Database

## Database Philosophy

LifeOS data should be relational, portable, and explicit.

The app is fundamentally a graph of relationships, but that does not require starting with a graph database. PostgreSQL can support the first several years of LifeOS if the schema is designed well.

Use relational tables for entities and a universal link table for cross-domain relationships.

## Primary Tables

### users

Stores user account identity.

Important fields:

- id
- email
- name
- timezone
- created_at
- updated_at

### notes

Stores user-created knowledge.

Important fields:

- id
- user_id
- title
- body
- summary
- status
- created_at
- updated_at
- archived_at

### resources

Stores external or internal learning resources.

Types:

- book
- course
- video
- article
- paper
- podcast
- documentation
- conversation

Important fields:

- id
- user_id
- type
- title
- author
- url
- metadata
- created_at

### goals

Stores long-term outcomes.

Important fields:

- id
- user_id
- title
- description
- category
- target_date
- status
- success_criteria

### projects

Stores execution work.

Important fields:

- id
- user_id
- title
- description
- status
- start_date
- due_date
- completed_at
- portfolio_ready

### tasks

Stores actionable work.

Important fields:

- id
- user_id
- project_id
- title
- description
- status
- priority
- due_at
- completed_at

### skills

Stores capability areas.

Important fields:

- id
- user_id
- name
- category
- level
- evidence_summary

### learning_topics

Stores structured study topics.

Important fields:

- id
- user_id
- parent_topic_id
- title
- subject
- exam
- status
- confidence_score

### flashcards

Important fields:

- id
- user_id
- front
- back
- source_note_id
- topic_id
- difficulty
- next_review_at

### clients

Important fields:

- id
- user_id
- name
- contact_email
- company
- notes
- status

### invoices

Important fields:

- id
- user_id
- client_id
- project_id
- invoice_number
- amount
- currency
- status
- issued_at
- due_at
- paid_at

### transactions

Important fields:

- id
- user_id
- type
- amount
- currency
- category
- occurred_at
- source_type
- source_id
- notes

## Universal Entity Links

The core table:

```text
entity_links
```

Fields:

- id
- user_id
- source_type
- source_id
- target_type
- target_id
- relationship_type
- description
- created_at

Relationship examples:

- note explains topic
- note supports project
- project demonstrates skill
- invoice belongs to client
- transaction came from project
- resource teaches skill
- goal requires skill

This table is what makes LifeOS more than folders.

## Tags

Use normalized tags:

- tags
- entity_tags

Tags are helpful, but they should not replace explicit relationships.

## AI Tables

### ai_sessions

Stores AI interactions.

Fields:

- id
- user_id
- title
- purpose
- provider
- model
- created_at

### ai_outputs

Fields:

- id
- user_id
- session_id
- prompt
- output
- source_entities
- token_input
- token_output
- estimated_cost
- created_at

## Indexing Strategy

Index:

- user_id on every user-owned table.
- foreign keys.
- entity link source and target pairs.
- note title and body full-text search.
- project status.
- task due_at.
- flashcard next_review_at.
- transaction occurred_at.

## Data Ownership Rule

Every query must be scoped by user ownership.

Do not rely only on frontend filtering. Server-side authorization is mandatory.

## Deletion Strategy

Prefer archive over hard delete for major objects.

Hard delete should be available through export-and-delete flows, but normal deletion should preserve relationship history when possible.

