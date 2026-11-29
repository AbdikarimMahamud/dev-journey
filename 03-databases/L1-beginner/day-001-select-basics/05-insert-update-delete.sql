-- Changing data (uses its own table so the sample data stays intact)

DROP TABLE IF EXISTS products;

CREATE TABLE products (
    id    INTEGER PRIMARY KEY,
    name  TEXT NOT NULL,
    price REAL NOT NULL CHECK (price >= 0),
    stock INTEGER NOT NULL DEFAULT 0
);

-- INSERT
INSERT INTO products (name, price, stock) VALUES ('Notebook', 3.50, 100);
INSERT INTO products (name, price, stock) VALUES
    ('Pen', 1.25, 500),
    ('Stapler', 8.00, 25);

SELECT * FROM products;

-- UPDATE (always include WHERE unless you mean every row)
UPDATE products SET price = price * 1.10 WHERE name = 'Notebook';
UPDATE products SET stock = stock - 5 WHERE name = 'Pen';

-- DELETE (test with SELECT using the same WHERE first)
SELECT * FROM products WHERE stock < 30;
DELETE FROM products WHERE stock < 30;

SELECT name, ROUND(price, 2) AS price, stock FROM products ORDER BY name;
