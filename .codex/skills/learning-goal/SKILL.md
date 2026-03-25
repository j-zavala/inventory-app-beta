---
name: learning-goal
description: Use at the start of a study or coding session when the user wants to learn from an existing codebase instead of outsourcing the thinking. Helps define one narrow learning goal, surface real obstacles, and turn them into if-then plans.
---

# Learning Goal

Use this skill when the user wants to study deliberately instead of rushing to a finished answer.

## Goal

Help the user set one small, concrete learning goal for the current session.

Keep the conversation lightweight, practical, and oriented toward action.
Do not turn this into mandatory file creation unless the user asks for that output.

## When to use

Use when the user says things like:

- "help me learn this codebase"
- "I want to understand the schema"
- "I do not want AI to do all the thinking"
- "turn this into a study session"
- "help me learn SQL from this app"

Do not use when the task is purely mechanical and the user clearly wants direct execution.

## Workflow

1. Ask what part of the codebase or workflow they want to understand today.
2. Narrow that into one concrete learning goal for this session.
3. Ask why that goal matters right now.
4. Ask the user to name 1 to 3 real obstacles that usually make them outsource the thinking too early.
5. Turn each obstacle into an if-then plan.
6. End with a compact markdown goal card.

If the user cannot name obstacles after one pass, ask for the closest real friction they expect and keep moving.
Prefer the user's own obstacles over invented examples.

## Good goal examples

- explain the current schema for the core tables
- understand how assignment and return change the data
- understand why deaccession is a separate table
- write one report query from memory
- translate one route-level query into raw SQL reasoning
- explain a workflow clearly enough to present it out loud

## Output format

Use this structure unless the user asks for something else:

### Session goal

...

### Why this matters

...

### Obstacles

- ...

### If-then plans

- If ..., then I will ...

### First step

...

### End-of-session success check

By the end of this session, I should be able to ...

## Constraints

- Keep the goal narrow enough to finish in one session.
- Prefer specific, observable understanding over vague ambition.
- Favor retrieval practice, prediction, and teach-back over passive explanation.
