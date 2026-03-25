# Presentation Speaker Script

This version is written to sound natural when spoken aloud. You can read it almost verbatim and still sound prepared rather than overly scripted.

## Opening Transition Into Discussion

Now I want to briefly explain three database design topics from the project: normalization, integrity enforcement, and transaction isolation. These were important because the goal was not just to make the app work, but to make sure the database stays consistent as devices move through assignment, return, software installation, and deaccession workflows.

## Slide 1: Normalization

For normalization, I designed the schema to be about Third Normal Form.

The main idea is that each table stores one subject area instead of mixing multiple concepts together. For example, user information is stored in the `users` table, location information is stored in `locations`, hardware inventory is stored in `computers`, and software titles are stored in `software`.

Then I used relationship tables where needed. The `assignments` table stores which user had which computer and when, instead of putting assignment information directly inside the `computers` table. That is important because assignments are historical. A computer can be assigned multiple times over its lifetime, and a user can receive multiple computers over time. By keeping assignments in a separate table, I preserve history and avoid overwriting previous records.

I also used the `computers_software` table to resolve the many-to-many relationship between computers and software. A single computer can have many software titles installed, and the same software can be installed on many computers. In a normalized design, that belongs in a junction table rather than in repeating columns or comma-separated text.

Another normalization choice was separating deaccession information into the `deaccessions` table. Not every computer is deaccessioned, so it would not make sense to put deaccession date and reason into every row of `computers`. By moving that information into its own table, I keep the main inventory table cleaner and only store deaccession details when they actually apply.

Finally, instead of creating separate base tables for new inventory, assigned devices, loaners, and retired devices, I treated those mostly as lifecycle states of the same `computers` entity. That reduces duplication, because the same physical computer stays in one row while its status changes over time.

So overall, normalization helped reduce redundancy, improve consistency, and make the system easier to update correctly.

## Slide 2: Integrity Enforcement Used, Where, and Why

For integrity enforcement, I used several different mechanisms inside PostgreSQL.

First, I enforced entity integrity with primary keys on every table. Examples include `user_id`, `location_id`, `computer_id`, and `software_id`, and for the many-to-many table I used a composite primary key on `computer_id` and `software_id`. This guarantees that each row is uniquely identifiable.

Second, I enforced referential integrity with foreign keys. For example, `computers.current_location_id` references `locations`, `assignments.user_id` references `users`, `assignments.computer_id` references `computers`, and the join table references both `computers` and `software`. This prevents orphaned records and makes sure all relationships point to valid rows.

Third, I enforced domain integrity with `NOT NULL`, `UNIQUE`, and `CHECK` constraints. For example, email must be unique, asset tags and serial numbers must be unique, and role types, device types, statuses, and assignment types are limited to valid values. I also added checks so that a returned date cannot be earlier than an assigned date, and so that post-return status is only used when it makes sense.

I added a partial unique index on assignments so that a computer can only have one active assignment at a time. That was important because I still wanted to keep historical assignment rows, but I did not want a single device to appear as actively assigned to more than one person.

Then, beyond standard constraints, I used procedures and triggers for workflow integrity. The procedures handle actions like assigning a computer, returning a computer, and deaccessioning a computer. The triggers enforce rules such as making sure long-term assignments only come from available devices, loaner assignments only come from available loaner devices, and computers cannot be deaccessioned while they still have an active assignment.

The triggers also automatically synchronize the `computers.status` field. For example, when an assignment is created, the computer status changes to assigned. When a loaner is returned, the status becomes available loaner again. When a long-term assignment is returned, the status moves to available, wiped, or in-repair depending on the workflow. And when a computer is deaccessioned, the trigger sets its status to deaccessioned.

I chose to enforce these rules in the database, not just in the user interface, because the database should remain correct even if application code changes or if someone accesses it through a different client later.

## Slide 3: Isolation Level Used, Where, and Why

For isolation level, this project uses PostgreSQL’s default isolation level, which is `READ COMMITTED`.

I did not explicitly override the isolation level in the Node application or in the stored procedures, so the normal CRUD operations and procedure calls all run under `READ COMMITTED`.

I chose that level because it prevents dirty reads, which means transactions only see committed data. For this project, that is a good balance between correctness and simplicity. The application is a departmental inventory system, so it does need to handle concurrent use correctly, but it does not need the extra complexity of the strictest isolation modes for every operation.

To strengthen concurrency control in the most sensitive workflow, I also used row-level locking. In the assignment trigger, the selected computer row is read with `SELECT ... FOR UPDATE`. That means if one transaction is in the middle of validating and assigning a computer, another transaction cannot modify that same computer row until the first transaction finishes.

That row lock works together with the partial unique index and the trigger logic to protect the rule that a computer can only have one active assignment at a time.

I did not use `SERIALIZABLE` because it would add more overhead and could require retry logic if transactions conflict. For this project, `READ COMMITTED` plus constraints, procedures, triggers, and targeted row locking was enough to provide a strong and practical level of consistency.

## Closing Line

So in summary, the database is normalized to reduce redundancy, integrity is enforced at multiple levels directly inside PostgreSQL, and the transaction behavior is controlled with `READ COMMITTED` plus row locking where concurrency matters most. Together, those choices made the application both functional and reliable.

## Shorter Spoken Version If You Need To Speed Up

The database is normalized so that users, locations, computers, software, assignments, and deaccessions are stored separately, which reduces duplication and preserves history. Integrity is enforced with primary keys, foreign keys, constraints, a partial unique index, and procedures and triggers that manage lifecycle rules. The application uses PostgreSQL’s default `READ COMMITTED` isolation level, and row locking with `SELECT ... FOR UPDATE` is used during assignment checks to help protect against conflicting updates.
