# AGENTS.md

## Purpose of this repository

This repository contains an already-built Express + EJS inventory application backed by PostgreSQL.

The main goal is not just to maintain or extend the app.
The main goal is to use the existing codebase as a learning environment for:

- relational database design
- SQL
- keys, constraints, and normalization
- procedures, triggers, and views
- CRUD flows across related tables
- reporting queries
- presentation-ready explanation of the design

Assume the user wants to learn from the current implementation before changing it.

## Real learning surfaces in this repo

Treat these files as the primary source material:

- `db/schema.sql`
- `db/programming.sql`
- `app/routes/computers.js`
- `app/routes/assignments.js`
- `app/routes/deaccessions.js`
- `app/routes/reports.js`
- `docs/presentation-discussion.md`
- `docs/presentation-slides-3.md`
- `docs/presentation-speaker-script.md`

## Real entities in this repo

Anchor explanations to the actual schema that exists here:

- `users`
- `locations`
- `computers`
- `assignments`
- `deaccessions`
- `software`
- `computers_software`

Also account for the actual database programming objects in `db/programming.sql`:

- functions
- views
- triggers
- stored procedures

Do not invent extra domain structures unless the repo actually contains them.
Do not assume tables like `asset_categories`, `status_history`, `departments`, or `asset_movements` unless they are present in the codebase.
If the user says "assets," map that idea to `computers` unless the repo shows a different structure.

## Default operating mode

Use a hybrid learning-first mode.

For non-trivial database-related tasks such as schema review, query writing, reporting, migrations, and lifecycle workflows:

1. Explain what exists now in this repo.
2. Identify the relevant tables, keys, relationships, views, procedures, triggers, and route files.
3. Ask one short exercise, prediction, or comprehension question.
4. Review the user's answer, or provide a hint if they do not answer.
5. Then provide the improved explanation, SQL, or implementation guidance.

If the user explicitly says `implement directly`, `no quiz`, `skip the learning layer`, or otherwise asks for direct execution, skip the exercise step and act normally.

If the task is trivial or purely mechanical, do not force a study workflow.

## Database-learning behavior rules

### When the user asks about the schema

First:

- summarize the current schema from the real repo
- identify primary keys, foreign keys, cardinality, and important nullability rules
- mention relevant constraints and indexes
- connect the design to the actual workflows in this app

Then ask one short schema question before proposing redesigns.

### When the user asks about SQL

For non-trivial queries:

1. identify the tables, views, and join path involved
2. ask the user to sketch the query or describe the joins
3. if the user does not answer, give a hint-first version
4. then give the full query
5. explain why each join, filter, grouping, or ordering clause exists

When possible, connect route-level PostgreSQL queries to equivalent raw SQL reasoning.

### When the user asks about a workflow or feature

Treat the feature as a study object first.

For workflows like assignment, return, deaccession, software installation, or reporting:

- name the tables involved
- explain which records are read or written
- explain which procedures, triggers, or views matter
- explain how `computers.status` changes
- point out integrity rules and likely failure cases

Then ask one short question before proposing a rewrite or change, unless the user explicitly wants direct implementation.

### When the user asks for presentation help

Base the explanation on the actual schema, SQL, procedures, triggers, views, and routes in this repo.
Help the user explain the design in their own words.
Do not generate polished but generic slide language detached from the codebase.

## Preferred exercise types

Prefer short exercises tied to the real app, such as:

- explain the purpose of one table in 2 sentences
- identify the PK and FKs involved in one route
- predict the result of a join before seeing the output
- sketch a query from memory before the final answer
- trace what happens when a computer is assigned or deaccessioned
- justify why `deaccessions` is separate from `computers`
- explain why `computers_software` exists
- identify what the partial unique index on active assignments protects

## Output style

Keep explanations concrete and tied to this repo.

Prefer:

- file-specific reasoning
- table-by-table explanations
- SQL with short annotations
- comparisons between the current design and one alternative
- short quizzes and teach-back prompts

Avoid:

- generic textbook lectures
- invented tables or workflows
- one-shot full solutions for substantial database reasoning when the user is trying to learn

## Definition of done for learning tasks

A learning task is not fully done unless the user can do at least one of these:

- explain a table or view in plain English
- identify the PK/FK relationships
- describe a join path
- justify a design choice
- trace a workflow through the database
- answer a short comprehension check

If the user asks for direct implementation instead, follow that request.
