"""Checks that the examples run and that the solutions return the expected rows.

Uses Python's built-in sqlite3, so nothing needs installing.
Run: python run_tests.py
"""
import re
import sqlite3
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent.parent

EXPECTED = {
    1: (12, ("Ada Lovelace", "Nairobi")),
    2: (2, ("Grace Hopper", 105000)),
    3: (3, ("Grace Hopper", 105000)),
    4: (4, ("Engineering", 99666.67)),
    5: (3, ("Nairobi", 6)),
}

passed = failed = 0


def check(name, ok, detail=""):
    global passed, failed
    if ok:
        passed += 1
        print(f"  PASS  {name}")
    else:
        failed += 1
        print(f"  FAIL  {name} {detail}")


def fresh_db():
    conn = sqlite3.connect(":memory:")
    conn.executescript((HERE / "schema.sql").read_text())
    return conn


# 1. Every example file runs without errors
for path in sorted(HERE.glob("0*.sql")):
    try:
        fresh_db().executescript(path.read_text())
        check(f"example runs: {path.name}", True)
    except sqlite3.Error as err:
        check(f"example runs: {path.name}", False, str(err))

# 2. Solutions return the expected results
blocks = re.split(r"-- Exercise (\d+)\n", (HERE / "solutions.sql").read_text())
solutions = {int(blocks[i]): blocks[i + 1].strip() for i in range(1, len(blocks), 2)}

conn = fresh_db()
for number, (row_count, first_row) in EXPECTED.items():
    rows = conn.execute(solutions[number]).fetchall()
    check(f"exercise {number} row count", len(rows) == row_count, f"got {len(rows)}")
    check(f"exercise {number} first row", rows and tuple(rows[0]) == first_row, f"got {rows[:1]}")

print(f"\n{passed} passed, {failed} failed")
sys.exit(1 if failed else 0)
