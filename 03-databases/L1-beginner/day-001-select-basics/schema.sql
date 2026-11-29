-- Sample data used by the Day 1 examples and exercises.
DROP TABLE IF EXISTS employees;

CREATE TABLE employees (
    id          INTEGER PRIMARY KEY,
    name        TEXT NOT NULL,
    department  TEXT NOT NULL,
    salary      INTEGER,          -- NULL means not yet set
    hire_date   TEXT NOT NULL,    -- ISO format: YYYY-MM-DD
    city        TEXT NOT NULL
);

INSERT INTO employees (id, name, department, salary, hire_date, city) VALUES
    (1,  'Ada Lovelace',      'Engineering', 95000,  '2021-03-15', 'Nairobi'),
    (2,  'Grace Hopper',      'Engineering', 105000, '2019-07-01', 'Mombasa'),
    (3,  'Linus Torvalds',    'Engineering', 99000,  '2020-01-20', 'Nairobi'),
    (4,  'Margaret Hamilton', 'Research',    88000,  '2022-05-10', 'Kisumu'),
    (5,  'Alan Turing',       'Research',    92000,  '2018-11-05', 'Nairobi'),
    (6,  'Katherine Johnson', 'Research',    85000,  '2023-02-14', 'Mombasa'),
    (7,  'Tim Berners-Lee',   'Product',     78000,  '2021-09-30', 'Nairobi'),
    (8,  'Hedy Lamarr',       'Product',     72000,  '2022-08-22', 'Kisumu'),
    (9,  'Dennis Ritchie',    'Support',     54000,  '2020-06-18', 'Nairobi'),
    (10, 'Barbara Liskov',    'Support',     58000,  '2019-04-02', 'Mombasa'),
    (11, 'Ken Thompson',      'Support',     51000,  '2023-10-09', 'Kisumu'),
    (12, 'Radia Perlman',     'Product',     NULL,   '2024-01-08', 'Nairobi');
