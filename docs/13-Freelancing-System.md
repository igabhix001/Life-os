# 13 - Freelancing System

## Purpose

The freelancing system helps the user manage client work without needing a heavy CRM.

It should connect clients, projects, deliverables, invoices, payments, notes, skills, and case studies.

## Core Objects

- Client
- Freelance Project
- Deliverable
- Invoice
- Payment
- Client Note
- Proposal
- Case Study

## Client Profile

A client page should show:

- Name.
- Company.
- Contact information.
- Status.
- Notes.
- Projects.
- Deliverables.
- Invoices.
- Payments.
- Related skills.
- Communication history notes.

## Client Statuses

- lead
- contacted
- active
- paused
- completed
- archived

## Freelance Project Flow

```text
Lead -> Proposal -> Project -> Deliverables -> Invoice -> Payment -> Case Study
```

Each stage should connect to notes and tasks.

## Deliverables

Deliverables should include:

- Title.
- Description.
- Due date.
- Status.
- Related project.
- Files or links.

Statuses:

- planned
- in_progress
- submitted
- revision_requested
- accepted

## Invoices

Invoice records should include:

- Invoice number.
- Client.
- Project.
- Amount.
- Currency.
- Status.
- Issued date.
- Due date.
- Paid date.

Statuses:

- draft
- sent
- paid
- overdue
- cancelled

## Payment Integration

When an invoice is marked paid, LifeOS should optionally create an income transaction and link it back to:

- Client.
- Project.
- Invoice.
- Skills.

## Proposals

A proposal can include:

- Client problem.
- Scope.
- Timeline.
- Price.
- Assumptions.
- Deliverables.
- Status.

Future AI can help draft proposals using project history and skill evidence.

## Case Studies

Freelance projects should become case studies when possible.

This helps the user turn paid work into future opportunity.

## AI in Freelancing

AI can help:

- Draft proposals.
- Summarize client context.
- Generate delivery checklists.
- Draft project updates.
- Draft case studies.

AI must not send private client information unless the user initiates the action.

## Success Criteria

The freelancing system succeeds when:

- Client context is not lost.
- Work leads to income records.
- Income connects to projects and skills.
- Finished client work becomes reusable proof.

