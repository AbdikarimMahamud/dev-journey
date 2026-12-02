# Common Mistakes: React Basics

1. **Lowercase component names.** `<card />` is treated as an HTML tag. Components must start with a capital letter.
2. **Mutating state.** `todos.push(x); setTodos(todos)` does not trigger a re-render. Create a new array.
3. **Missing or index keys.** Without stable keys, React can mix up items when the list changes.
4. **Calling the handler instead of passing it.** `onClick={handle()}` runs immediately. Use `onClick={handle}` or `onClick={() => handle(id)}`.
5. **Reading state right after setting it.** `setCount(1); console.log(count)` still logs the old value. State updates on the next render.
6. **Several updates using a stale value.** Use `setCount(c => c + 1)` when the new value depends on the old one.
7. **Hooks inside conditions or loops.** Hooks must run in the same order on every render.
8. **Forgetting `event.preventDefault()`** in a form submit handler, so the page reloads.
9. **`{count && <X />}` when count is 0.** It renders `0`. Use `count > 0 && <X />`.
10. **Copying props into state.** If a value can be computed from props, compute it during render instead.
11. **Using `class` and `for`.** Write `className` and `htmlFor`.
12. **Returning two sibling elements.** Wrap them in a fragment.
