-- Choosing columns and renaming them

-- Every column (handy for exploring, avoid in production code)
SELECT * FROM employees;

-- Specific columns
SELECT name, department FROM employees;

-- Aliases with AS
SELECT name AS employee, salary AS monthly_pay FROM employees;

-- Calculated columns
SELECT name, salary, salary * 12 AS yearly_cost FROM employees;

-- Unique values
SELECT DISTINCT department FROM employees;
SELECT DISTINCT city, department FROM employees;

-- String concatenation (SQLite and PostgreSQL use ||)
SELECT name || ' (' || city || ')' AS label FROM employees;
