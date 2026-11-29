-- Filtering rows with WHERE

SELECT name, salary FROM employees WHERE salary > 90000;

SELECT name FROM employees WHERE department = 'Support';

-- AND, OR, NOT
SELECT name FROM employees
WHERE department = 'Engineering' AND city = 'Nairobi';

SELECT name FROM employees
WHERE department = 'Research' OR department = 'Product';

-- IN and BETWEEN
SELECT name, department FROM employees WHERE department IN ('Support', 'Product');
SELECT name, salary FROM employees WHERE salary BETWEEN 70000 AND 90000;

-- Pattern matching: % matches any text, _ matches one character
SELECT name FROM employees WHERE name LIKE 'A%';
SELECT name FROM employees WHERE name LIKE '%son';

-- NULL needs IS NULL, never = NULL
SELECT name FROM employees WHERE salary IS NULL;
SELECT name FROM employees WHERE salary IS NOT NULL;

-- Dates stored as ISO text compare correctly
SELECT name, hire_date FROM employees WHERE hire_date >= '2022-01-01';

-- Use parentheses to control AND / OR
SELECT name FROM employees
WHERE (department = 'Support' OR department = 'Product') AND city = 'Nairobi';
