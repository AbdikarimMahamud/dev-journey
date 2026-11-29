# Common Mistakes: SQL Basics

1. **`= NULL` instead of `IS NULL`.** Comparing to NULL never matches.
2. **Using `WHERE` on aggregates.** Use `HAVING COUNT(*) > 3`, not `WHERE COUNT(*) > 3`.
3. **Selecting columns not in `GROUP BY`.** Every non-aggregated column must be grouped.
4. **Forgetting `WHERE` in `UPDATE` and `DELETE`.** It changes every row. Run a `SELECT` with the same `WHERE` first.
5. **Double quotes for text.** Strings use single quotes. Double quotes are for identifiers.
6. **Relying on row order without `ORDER BY`.** The database may return rows in any order.
7. **`SELECT *` in application code.** It breaks when columns change and fetches more data than needed.
8. **`COUNT(column)` vs `COUNT(*)`.** The first skips NULLs.
9. **`AND` / `OR` precedence.** `AND` binds tighter. Add parentheses.
10. **Building SQL by joining user input into strings.** Use parameterised queries to prevent SQL injection.
