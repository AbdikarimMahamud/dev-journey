import { useState } from "react";

export function Badge({ label, color = "gray" }) {
  return (
    <span
      style={{
        background: color,
        color: "white",
        borderRadius: 999,
        padding: "2px 10px",
        fontSize: 12,
      }}
    >
      {label}
    </span>
  );
}

export function Counter({ max = 10 }) {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount((c) => c - 1)} disabled={count <= 0}>
        -
      </button>
      <button onClick={() => setCount((c) => c + 1)} disabled={count >= max}>
        +
      </button>
      <button onClick={() => setCount(0)}>Reset</button>
    </div>
  );
}

export function SearchableList({ items }) {
  const [query, setQuery] = useState("");

  const matches = items.filter((item) => item.toLowerCase().includes(query.toLowerCase()));

  return (
    <div>
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search..."
        aria-label="Search"
      />
      {matches.length === 0 ? (
        <p>No matches</p>
      ) : (
        <ul>
          {matches.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )}
      <small>
        {matches.length} of {items.length} shown
      </small>
    </div>
  );
}
