# Day 1 Quiz

1. What is the difference between `WHERE` and `HAVING`?
2. How do you find rows where `salary` is missing?
3. What does `COUNT(salary)` return compared to `COUNT(*)`?
4. Write a query for the 5 most recent hires.
5. What does `LIKE 'A%'` match?
6. What happens if you run `DELETE FROM employees;`?

<details>
<summary>Answers</summary>

1. `WHERE` filters rows before grouping, `HAVING` filters groups after aggregation.
2. `WHERE salary IS NULL`.
3. `COUNT(salary)` skips NULL salaries, `COUNT(*)` counts every row.
4. `SELECT * FROM employees ORDER BY hire_date DESC LIMIT 5;`
5. Any text that starts with `A`.
6. Every row is deleted, because there is no `WHERE`.

</details>
