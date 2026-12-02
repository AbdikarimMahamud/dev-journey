import { useState } from "react";

// Showing different UI depending on state: loading, error, empty and success.

function Status({ status, items }) {
  if (status === "loading") return <p>Loading...</p>;
  if (status === "error") return <p role="alert">Something went wrong.</p>;
  if (items.length === 0) return <p>Nothing here yet.</p>;

  return (
    <ul>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

export default function ConditionalDemo() {
  const [status, setStatus] = useState("success");
  const [items, setItems] = useState(["Alpha", "Beta"]);
  const [isAdmin, setIsAdmin] = useState(false);

  return (
    <div>
      <div>
        {["loading", "error", "success"].map((s) => (
          <button key={s} onClick={() => setStatus(s)}>
            {s}
          </button>
        ))}
        <button onClick={() => setItems([])}>Empty list</button>
        <button onClick={() => setItems(["Alpha", "Beta"])}>Restore</button>
      </div>

      <Status status={status} items={items} />

      <label>
        <input type="checkbox" checked={isAdmin} onChange={() => setIsAdmin(!isAdmin)} />
        Admin mode
      </label>

      {/* && shows the right side only when the left side is truthy */}
      {isAdmin && <button>Delete everything</button>}

      {/* Ternary for either/or */}
      <p>{isAdmin ? "You can edit." : "Read only."}</p>

      {/* Beware: {0 && <X />} renders the number 0, so compare explicitly */}
      {items.length > 0 && <small>{items.length} item(s)</small>}
    </div>
  );
}
