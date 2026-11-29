-- Sorting and limiting results

SELECT name, salary FROM employees ORDER BY salary DESC;

-- Sort by several columns
SELECT department, name, salary FROM employees
ORDER BY department ASC, salary DESC;

-- Top 3 earners (NULLs sort last when descending in SQLite)
SELECT name, salary FROM employees
WHERE salary IS NOT NULL
ORDER BY salary DESC
LIMIT 3;

-- Pagination: page 2 with 5 rows per page
SELECT id, name FROM employees ORDER BY id LIMIT 5 OFFSET 5;

-- Newest hires first
SELECT name, hire_date FROM employees ORDER BY hire_date DESC LIMIT 3;

-- Sort by a calculated value
SELECT name, LENGTH(name) AS name_length FROM employees ORDER BY name_length DESC, name;
