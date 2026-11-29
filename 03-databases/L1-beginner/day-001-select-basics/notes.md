# Databases Day 1: SQL SELECT Basics

SQL (Structured Query Language) is how you ask a relational database for data. Data lives in **tables** made of **rows** (records) and **columns** (fields). These notes use SQLite, which needs no server, but the syntax works in PostgreSQL and MySQL too.

## The shape of a query
```sql
SELECT   columns
FROM     table
WHERE    row filter
GROUP BY grouping columns
HAVING   filter on groups
ORDER BY sort
LIMIT    row count;
```
You write them in this order, but the database evaluates `FROM` and `WHERE` first, then `GROUP BY`, `HAVING`, `SELECT`, `ORDER BY` and `LIMIT`.

## Key ideas
- `SELECT *` returns every column. Prefer naming columns in real code.
- `WHERE` filters rows before grouping, `HAVING` filters groups after.
- `NULL` means unknown. `salary = NULL` never matches. Use `IS NULL`.
- Aggregates (`COUNT`, `SUM`, `AVG`, `MIN`, `MAX`) ignore `NULL` values, except `COUNT(*)`.
- Text in SQL uses single quotes: `'Nairobi'`.
- Without `ORDER BY`, row order is not guaranteed.

## Data used in these examples
`schema.sql` creates an `employees` table with 12 rows (name, department, salary, hire date, city). One salary is `NULL` on purpose.

## Run it
```bash
sqlite3 demo.db < 03-databases/L1-beginner/day-001-select-basics/schema.sql
sqlite3 -header -column demo.db < 03-databases/L1-beginner/day-001-select-basics/01-select-basics.sql
```
Or run the Python test runner, which needs only Python 3.
