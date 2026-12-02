import { useState } from "react";

// Rendering lists with map, keys, and filtering derived from state.

const PRODUCTS = [
  { id: 1, name: "Notebook", category: "paper", price: 3.5 },
  { id: 2, name: "Pen", category: "writing", price: 1.25 },
  { id: 3, name: "Pencil", category: "writing", price: 0.75 },
  { id: 4, name: "Stapler", category: "office", price: 8 },
];

export default function ProductList() {
  const [category, setCategory] = useState("all");

  // Derived data: compute it during render instead of storing it in state.
  const visible =
    category === "all" ? PRODUCTS : PRODUCTS.filter((p) => p.category === category);
  const total = visible.reduce((sum, p) => sum + p.price, 0);

  const categories = ["all", ...new Set(PRODUCTS.map((p) => p.category))];

  return (
    <div>
      <div>
        {categories.map((c) => (
          <button key={c} onClick={() => setCategory(c)} disabled={c === category}>
            {c}
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <p>No products.</p>
      ) : (
        <ul>
          {visible.map((p) => (
            // Use a stable id as the key, not the array index
            <li key={p.id}>
              {p.name}: ${p.price.toFixed(2)}
            </li>
          ))}
        </ul>
      )}

      <p>Total: ${total.toFixed(2)}</p>
    </div>
  );
}
