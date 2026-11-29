-- Summarising data with aggregates and GROUP BY

SELECT COUNT(*) AS total_employees FROM employees;

-- COUNT(column) skips NULLs, COUNT(*) does not
SELECT COUNT(*) AS all_rows, COUNT(salary) AS with_salary FROM employees;

SELECT MIN(salary), MAX(salary), SUM(salary), ROUND(AVG(salary), 2) FROM employees;

-- One row per department
SELECT department, COUNT(*) AS headcount, ROUND(AVG(salary), 2) AS avg_salary
FROM employees
GROUP BY department
ORDER BY avg_salary DESC;

-- Group by several columns
SELECT city, department, COUNT(*) AS people
FROM employees
GROUP BY city, department
ORDER BY city, department;

-- WHERE filters rows before grouping
SELECT department, COUNT(*) AS people
FROM employees
WHERE city = 'Nairobi'
GROUP BY department;

-- HAVING filters groups after grouping
SELECT city, COUNT(*) AS people
FROM employees
GROUP BY city
HAVING COUNT(*) > 3;
