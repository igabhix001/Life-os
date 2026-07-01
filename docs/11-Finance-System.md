# 11 - Finance System

## Purpose

The finance system helps the user understand money in the context of their life.

It is not meant to replace accounting software at first. It should answer practical questions:

- Where did my money come from?
- Where did it go?
- Which projects or clients generated income?
- Am I saving toward my goals?
- Which skills are becoming financially valuable?

## Core Objects

- Transaction
- Category
- Budget
- Income Source
- Savings Goal
- Investment
- Client Payment
- Project Income

## Transaction Types

- income
- expense
- transfer
- investment
- refund

## Manual Entry First

The MVP should begin with manual finance entry.

This is intentional:

- It avoids bank integration complexity.
- It keeps costs low.
- It helps validate the data model.
- It gives users control.

CSV imports can come later.

## Categories

Default categories:

- Food
- Transport
- Rent
- Education
- Software
- Health
- Entertainment
- Freelance Income
- Salary
- Investment
- Savings
- Other

Users should be able to customize categories.

## Linking Money to Context

The unique value of LifeOS finance is context.

Income can link to:

- Client.
- Project.
- Skill.
- Goal.
- Invoice.

Expenses can link to:

- Learning resource.
- Project cost.
- Software subscription.
- Goal.

This allows insights like:

- "This project generated Rs. 20,000 and used skills X and Y."
- "Education spending this month supported CFA and Python."
- "Most freelance income came from analytics projects."

## Budgets

Budgets should be simple:

- Monthly category limit.
- Current spend.
- Remaining amount.
- Warning threshold.

Do not build complex budgeting before transaction entry is reliable.

## Savings Goals

Savings goals can include:

- Emergency fund.
- Laptop.
- Course.
- Exam fee.
- Investment target.

Savings goals should connect to transactions and long-term goals.

## Investments

Initial investment tracking should be simple:

- Asset name.
- Amount invested.
- Date.
- Notes.
- Source transaction.

Do not attempt live market tracking in MVP.

## Reports

Initial reports:

- Monthly income.
- Monthly expenses.
- Net savings.
- Income by source.
- Expenses by category.
- Project income.
- Client income.

All reports must link back to source transactions.

## AI in Finance

AI can help:

- Summarize monthly spending.
- Detect unusual categories.
- Suggest budget changes.
- Explain finance concepts.

AI must not receive sensitive finance data unless the user has enabled it and initiated the action.

