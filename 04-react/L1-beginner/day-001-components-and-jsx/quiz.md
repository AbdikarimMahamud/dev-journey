# Day 1 Quiz

1. Why must component names start with a capital letter?
2. What is the difference between props and state?
3. Why is `items.push(x); setItems(items)` a bug?
4. What does the `key` prop do, and what makes a good key?
5. What is wrong with `<button onClick={save()}>`?
6. What does `{0 && <p>Hi</p>}` render?
7. What is a controlled input?

<details>
<summary>Answers</summary>

1. JSX treats lowercase tags as built-in HTML elements and capitalised ones as components.
2. Props are passed in by the parent and are read-only. State belongs to the component and changes through its setter.
3. It mutates the existing array, so React sees the same reference and may not re-render. Create a new array with the spread operator.
4. It lets React match list items between renders. A good key is stable and unique, like a database id.
5. It calls `save()` during render. Pass the function instead: `onClick={save}`.
6. The number `0`, because `0` is falsy but still renders. Use `count > 0 && ...`.
7. An input whose value is held in React state and updated through `onChange`.

</details>
