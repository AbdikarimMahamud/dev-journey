# Day 1 Exercises

Load the data from `schema.sql`, then write one query per exercise. Compare with `solutions.sql` afterwards.

1. Show every employee's `name` and `city`, ordered by name.
2. Show the `name` and `salary` of Engineering employees earning more than 96000, highest salary first.
3. Show the 3 highest paid employees (`name`, `salary`), ignoring missing salaries.
4. Show each department with its average salary rounded to 2 decimals, ordered by department name. Name the columns `department` and `avg_salary`.
5. Show each city with the number of employees (`people`), only for cities with more than 2 employees, ordered by `people` descending then `city`.

## Check your work
```bash
python 03-databases/L1-beginner/day-001-select-basics/tests/run_tests.py
```

## Stretch
- List employees hired in 2022 or later who earn less than 80000.
- Find departments where nobody has a missing salary.
