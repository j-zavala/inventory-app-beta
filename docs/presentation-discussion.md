# Part 3 Discussion Notes

This file gives slide-ready content for the discussion section of the rubric:

- Normalization
- Integrity enforcement used, where, and why
- Isolation level used, where, and why

## Slide 1: Normalization

### Slide bullets

- The schema is normalized to approximately Third Normal Form (3NF).
- Each main table stores one subject area: `users`, `locations`, `computers`, and `software`.
- `assignments` stores assignment history instead of putting assignee data inside `computers`.
- `computers_software` resolves the many-to-many relationship between computers and software.
- `deaccessions` stores only retirement-specific attributes for computers that are removed from service.
- Device lifecycle states stay in one `computers` table instead of copying rows into separate inventory tables.

### Speaker notes

I normalized the database so that each table represents a single entity or relationship, which reduces redundancy and makes updates more consistent. For example, user information is stored once in `users` and referenced from `assignments`, so I do not repeat a person’s name, email, department, and role on every assignment row. The same idea applies to `locations`, where building and room are stored once and referenced by computers, and to `software`, where software titles are stored once and connected to computers through the `computers_software` junction table.

The schema also avoids repeating groups and multi-valued attributes. A computer can have many software installations, but those are stored in `computers_software` rather than as multiple software columns inside `computers`. A user can have multiple assignments over time, but those are stored in `assignments` rather than overwriting a single “current owner” field.

I also treated deaccession as a separate optional entity. Not every computer is deaccessioned, so deaccession date and reason belong in `deaccessions`, not in every row of `computers`. This keeps null-heavy columns out of the main table and isolates retirement-specific data to the subset of devices where it applies.

One design choice I made was to model “available,” “assigned,” “loaner,” “wiped,” and “deaccessioned” mostly as lifecycle states of one `computers` entity instead of separate base tables. That reduces duplication because the same physical device stays in one row while its status changes over time.

## Slide 2: Integrity Enforcement Used, Where, and Why

### Slide bullets

- Entity integrity is enforced with primary keys on every table.
- Referential integrity is enforced with foreign keys between related tables.
- Domain integrity is enforced with `NOT NULL`, `CHECK`, and `UNIQUE` constraints.
- Business rules are enforced with a partial unique index, stored procedures, and triggers.
- The database, not just the UI, prevents invalid states.

### Speaker notes

I used several layers of integrity enforcement. First, entity integrity is handled with primary keys such as `user_id`, `location_id`, `computer_id`, and `software_id`, plus the composite primary key on `computers_software`. This guarantees that each row can be uniquely identified.

Second, referential integrity is enforced with foreign keys. For example, `computers.current_location_id` must reference a valid row in `locations`, `assignments.user_id` must reference `users`, and `assignments.computer_id` must reference `computers`. This prevents orphaned references and keeps relationships valid.

Third, domain integrity is enforced with `NOT NULL`, `UNIQUE`, and `CHECK` constraints. Examples include:

- `users.email` must be unique.
- `locations` has a unique `(building, room)` pair.
- `computers.asset_tag` and `computers.serial_number` must be unique.
- `role_type`, `device_type`, `status`, and `assignment_type` are restricted with `CHECK` constraints.
- `returned_date` cannot be earlier than `assigned_date`.
- `post_return_status` is only valid for returned long-term assignments.

I also added a partial unique index on `assignments(computer_id)` where `returned_date IS NULL`. That enforces the rule that a computer can only have one active assignment at a time, while still allowing historical assignment rows to remain in the table.

For more advanced business rules, I used procedures and triggers in `db/programming.sql`. The procedures `sp_assign_computer`, `sp_return_computer`, and `sp_deaccession_computer` centralize workflow operations. The triggers then enforce rules such as:

- a long-term assignment can only be created when a computer is `available`
- a loaner assignment can only be created when a computer is `available_loaner`
- returning a loaner moves the computer back to `available_loaner`
- returning a long-term assignment moves the computer to `available`, `wiped`, or `in-repair`
- a computer cannot be deaccessioned while it has an active assignment
- deleting or updating workflow rows keeps `computers.status` synchronized

The main reason for enforcing this in the database is that the UI can make mistakes or change over time. By keeping the rules in PostgreSQL, invalid states are blocked even if the application code or a future client submits bad data.

## Slide 3: Isolation Level Used, Where, and Why

### Slide bullets

- The application uses PostgreSQL’s default isolation level: `READ COMMITTED`.
- This applies to normal CRUD statements and stored procedure calls from the app.
- `READ COMMITTED` prevents dirty reads and is appropriate for this project’s workload.
- Row locking with `SELECT ... FOR UPDATE` is used in the assignment trigger to protect critical workflow checks.
- Higher isolation levels were not required for this project.

### Speaker notes

The application uses PostgreSQL’s default transaction isolation level, which is `READ COMMITTED`. I did not explicitly change the isolation level in the Node.js application or in the stored procedures, so the app relies on PostgreSQL’s standard behavior.

This isolation level is used for the regular CRUD operations and for the stored procedure workflow calls such as assignment, return, and deaccession. `READ COMMITTED` means each statement sees only committed data, so dirty reads are prevented. For a departmental inventory system with low to moderate concurrent activity, this is a reasonable balance between correctness and simplicity.

To strengthen concurrency control in the most important workflow, I also used row-level locking. In the assignment trigger, the selected computer row is read with `SELECT ... FOR UPDATE`. That means when one transaction is validating and assigning a computer, another concurrent transaction cannot modify that same computer row until the first one finishes. This helps protect the “one active assignment per computer” rule alongside the partial unique index and trigger logic.

I did not choose `REPEATABLE READ` or `SERIALIZABLE` because they add more overhead and can require retry logic when transactions conflict. For this project, the combination of `READ COMMITTED`, foreign keys, constraints, procedures, triggers, and targeted row locking was sufficient to keep the data consistent while keeping the application straightforward.

## Short Version for a Single Discussion Slide

If you want a shorter version for one slide instead of three separate slides, you can say:

> The database is normalized to about 3NF by separating core entities such as users, computers, locations, and software, and by using relationship tables like assignments and computers_software to avoid duplicated data. Integrity is enforced with primary keys, foreign keys, unique constraints, check constraints, a partial unique index for one active assignment per computer, and procedures/triggers that enforce lifecycle rules such as assignment, return, and deaccession. The application uses PostgreSQL’s default `READ COMMITTED` isolation level, which is appropriate for this project because it prevents dirty reads, and critical assignment checks are strengthened with row-level locking using `SELECT ... FOR UPDATE`.

## Likely Follow-Up Questions

### Why not put assignee columns directly in `computers`?

Because assignments are historical and can change over time. A separate `assignments` table keeps the history of who had which computer and when.

### Why not store software as a text list in `computers`?

Because a computer can have many software titles and the same software can be installed on many computers. That is a many-to-many relationship, so a junction table is the normalized solution.

### Why use triggers if the app already validates input?

Because triggers enforce the rule at the database level, which protects integrity even if another client or future version of the app submits invalid data.

### Why not use `SERIALIZABLE` isolation?

For this project, `READ COMMITTED` plus constraints, triggers, and row locking is enough. `SERIALIZABLE` would add complexity and possible retries without much benefit for the expected workload.
