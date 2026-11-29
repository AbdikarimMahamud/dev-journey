# SQL Cheatsheet

## Query template
```sql
SELECT col1, col2, AGG(col3) AS alias
FROM table
WHERE condition
GROUP BY col1, col2
HAVING AGG(col3) > 10
ORDER BY col1 DESC
LIMIT 10 OFFSET 20;
```

## Filtering
```sql
= <> < > <= >=     AND OR NOT
IN ('a', 'b')      BETWEEN 1 AND 5
LIKE 'A%'          IS NULL / IS NOT NULL
```

## Aggregates
`COUNT(*)` `COUNT(col)` `SUM` `AVG` `MIN` `MAX` `ROUND(x, 2)`

## Changing data
```sql
INSERT INTO t (a, b) VALUES (1, 'x');
UPDATE t SET a = 2 WHERE id = 1;
DELETE FROM t WHERE id = 1;
```

## Tables
```sql
CREATE TABLE t (id INTEGER PRIMARY KEY, name TEXT NOT NULL, price REAL DEFAULT 0);
DROP TABLE IF EXISTS t;
```

## Safety habits
- `SELECT` with your `WHERE` before `UPDATE` or `DELETE`
- Wrap risky changes in a transaction: `BEGIN; ... COMMIT;` (or `ROLLBACK;`)
- Use parameterised queries from application code
