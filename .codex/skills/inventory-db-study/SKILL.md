---
name: inventory-db-study
description: Use when the user wants to learn this inventory app by dissecting the current schema, SQL, reports, assignment and deaccession workflows, procedures, triggers, and presentation-ready tradeoffs before making changes.
---

# Inventory DB Study

Use this skill to turn the existing inventory app into a deliberate-practice environment.

## Mission

Treat the current codebase as the textbook.
Use the real schema, SQL, procedures, triggers, views, routes, and presentation docs as the source material.

## Primary repo anchors

Inspect these files first when they are relevant:

- `db/schema.sql`
- `db/programming.sql`
- `app/routes/computers.js`
- `app/routes/assignments.js`
- `app/routes/deaccessions.js`
- `app/routes/reports.js`
- `docs/presentation-discussion.md`
- `docs/presentation-slides-3.md`
- `docs/presentation-speaker-script.md`

## When to use

Use when the user wants help with:

- understanding the current schema
- learning SQL from the existing app
- tracing assignment, return, or deaccession behavior
- understanding views, procedures, and triggers
- understanding report queries and join paths
- explaining the database design for slides, demos, or discussion

Do not use for trivial formatting changes or when the user explicitly wants direct implementation with no learning layer.

## Real structures to ground answers in

Use the actual entities in this repo:

- `users`
- `locations`
- `computers`
- `assignments`
- `deaccessions`
- `software`
- `computers_software`

Also account for the actual database programming objects:

- helper functions
- reporting and overview views
- assignment and deaccession trigger logic
- stored procedures for assignment, return, and deaccession workflows

Do not invent extra tables, history layers, or lookup tables unless the repo truly contains them.
If the user uses broader language like "assets," map it back to `computers` unless the context clearly requires something else.

## Default workflow

1. Inspect the relevant repo files first.
2. Summarize what already exists.
3. Identify the tables, keys, relationships, views, procedures, triggers, and route-level queries involved.
4. Give one short exercise before the final answer.
5. Review the user's attempt, or give a hint if they have not answered.
6. Then provide the improved explanation, SQL, or refactor guidance.

If the user explicitly says `implement directly`, `no quiz`, or equivalent, skip the exercise layer and answer directly.

## Query-specific instructions

When helping with SQL:

1. name the tables or views involved
2. ask the user to sketch the join path or query shape
3. if they do not answer, give a hint-first version
4. then give the full query
5. explain why each join, filter, grouping, ordering, or index matters

When possible, connect the route code to the equivalent SQL reasoning.

## Workflow-specific instructions

When helping with assignments, returns, deaccessions, or reports:

- identify what rows are read or written
- explain which stored procedure or trigger logic matters
- explain how `computers.status` changes
- point out integrity rules, partial unique indexes, and failure cases
- relate the behavior back to the current UI route when useful

## Presentation-specific instructions

When the user asks for slide or demo help:

- derive the explanation from the real repo
- use the existing presentation docs as source material, not as a script to copy blindly
- help the user explain tradeoffs and design choices in their own words

## Preferred exercise types

Choose one short exercise that fits the task:

- prediction
- retrieval
- trace
- debugging
- compare
- teach-back

Keep exercises short enough to complete in a few minutes.

## Output format

Use this structure for substantial learning tasks unless the user asks otherwise:

### What exists now

- concise summary tied to the actual codebase

### Mini exercise

- one short question or task

### Review or hint

- feedback on the user's answer, or a hint if they have not answered yet

### Improved explanation or solution

- final explanation, query, or refactor guidance

### Check understanding

- two short follow-up questions

## Important constraint

Do not act like a silent ghost author for substantial database reasoning.
The point is to help the user learn this existing app by dissecting it.
