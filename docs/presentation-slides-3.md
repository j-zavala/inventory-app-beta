# 3-Slide Discussion Version

Use these as direct slide contents for PowerPoint or Google Slides.

## Slide 1: Normalization

### Title
Normalization

### Bullets
- The database is normalized to about Third Normal Form (3NF).
- Core entities are separated into `users`, `locations`, `computers`, and `software`.
- `assignments` stores assignment history instead of repeating assignee data in `computers`.
- `computers_software` resolves the many-to-many relationship between computers and software.
- `deaccessions` stores retirement-specific data only for devices that are removed from service.
- Device lifecycle states stay in one `computers` table instead of duplicating rows across multiple inventory tables.

### Short speaker note
This design reduces redundancy, prevents inconsistent updates, and keeps each table focused on one subject or relationship.

## Slide 2: Integrity Enforcement Used, Where, Why

### Title
Integrity Enforcement Used, Where, Why

### Bullets
- Primary keys enforce entity integrity on all tables.
- Foreign keys enforce referential integrity between related tables.
- `NOT NULL`, `UNIQUE`, and `CHECK` constraints enforce valid domains and required values.
- A partial unique index on active assignments allows history but prevents more than one active assignment per computer.
- Stored procedures support assignment, return, and deaccession workflows.
- Triggers enforce lifecycle rules and keep `computers.status` synchronized automatically.

### Short speaker note
I enforced integrity in the database, not only in the UI, so invalid states are blocked even if the application or another client sends bad data.

## Slide 3: Isolation Level Used, Where, Why

### Title
Isolation Level Used, Where, Why

### Bullets
- The application uses PostgreSQL's default isolation level: `READ COMMITTED`.
- This isolation level applies to normal CRUD operations and stored procedure calls.
- `READ COMMITTED` prevents dirty reads and is appropriate for this project’s workload.
- `SELECT ... FOR UPDATE` is used in the assignment trigger to lock the computer row during critical checks.
- This helps protect the one-active-assignment rule during concurrent updates.
- Higher isolation levels such as `SERIALIZABLE` were not necessary for this project.

### Short speaker note
`READ COMMITTED` gave a good balance of correctness and simplicity, and row-level locking added extra protection where concurrency matters most.

## Presenter Close

In summary, the database is normalized, integrity is enforced at multiple levels inside PostgreSQL, and the transaction model is strong enough for a multi-user departmental inventory system without adding unnecessary complexity.
