-- Exercise 1
SELECT name, city FROM employees ORDER BY name;

-- Exercise 2
SELECT name, salary FROM employees
WHERE department = 'Engineering' AND salary > 96000
ORDER BY salary DESC;

-- Exercise 3
SELECT name, salary FROM employees
WHERE salary IS NOT NULL
ORDER BY salary DESC
LIMIT 3;

-- Exercise 4
SELECT department, ROUND(AVG(salary), 2) AS avg_salary
FROM employees
GROUP BY department
ORDER BY department;

-- Exercise 5
SELECT city, COUNT(*) AS people
FROM employees
GROUP BY city
HAVING COUNT(*) > 2
ORDER BY people DESC, city;
