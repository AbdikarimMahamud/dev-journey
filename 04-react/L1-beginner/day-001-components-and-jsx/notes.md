# React Day 1: Components, JSX, Props and State

## What React is
React is a JavaScript library for building user interfaces out of **components**: small, reusable functions that return a description of what should appear on screen. When data changes, React updates only the parts of the page that need to change.

## Components
A component is a function whose name starts with a capital letter and returns JSX.

```jsx
function Welcome() {
  return <h1>Hello!</h1>;
}
```
Use it like an HTML tag: `<Welcome />`.

## JSX rules
JSX looks like HTML but compiles to JavaScript.
1. Return **one root element**. Wrap siblings in a `<div>` or a fragment `<>...</>`.
2. Close every tag: `<input />`, `<br />`.
3. Use `className` instead of `class`, and `htmlFor` instead of `for`.
4. Put JavaScript inside curly braces: `{name}`, `{2 + 2}`, `{items.map(...)}`.
5. Style takes an object: `style={{ color: "red" }}`.
6. Attribute names are camelCase: `onClick`, `tabIndex`.

## Props
Props are inputs passed from parent to child. They are **read-only**.
```jsx
function Badge({ label, color = "gray" }) {
  return <span style={{ background: color }}>{label}</span>;
}
<Badge label="New" color="green" />
```
`props.children` holds whatever is placed between the opening and closing tags.

## State
State is data a component remembers between renders. Changing it triggers a re-render.
```jsx
const [count, setCount] = useState(0);
setCount(count + 1);
setCount(c => c + 1);   // use this form when the new value depends on the old one
```

## Props vs state
| | Props | State |
|---|---|---|
| Owned by | parent | the component itself |
| Can the component change it? | No | Yes, via the setter |
| Purpose | configure a component | remember changing data |

## Rules of hooks
- Call hooks only at the top level of a component, never inside loops, conditions or nested functions.
- Call hooks only from components or custom hooks.

## Never mutate state
Create a new array or object instead:
```jsx
setTodos([...todos, newTodo]);                         // add
setTodos(todos.filter(t => t.id !== id));              // remove
setTodos(todos.map(t => t.id === id ? { ...t, done: !t.done } : t)); // update
```

## Lists need keys
Each item rendered from an array needs a stable, unique `key`, usually an id. Avoid using the array index when items can be reordered or removed.
