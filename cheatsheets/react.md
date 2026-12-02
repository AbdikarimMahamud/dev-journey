# React Cheatsheet

## Component
```jsx
function Card({ title, children, tone = "light" }) {
  return <section className={tone}><h2>{title}</h2>{children}</section>;
}
```

## JSX rules
One root element, close every tag, `className`, `htmlFor`, `{expressions}`, `style={{ a: 1 }}`.

## State
```jsx
const [value, setValue] = useState(initial);
setValue(next);
setValue(prev => prev + 1);
```

## Immutable updates
```jsx
setList([...list, item]);                              // add
setList(list.filter(x => x.id !== id));                // remove
setList(list.map(x => x.id === id ? { ...x, a: 1 } : x)); // edit
setObj({ ...obj, key: value });                        // object
```

## Events and forms
```jsx
<button onClick={() => doThing(id)}>Go</button>
<input value={text} onChange={e => setText(e.target.value)} />
<form onSubmit={e => { e.preventDefault(); }}>
```

## Lists and conditions
```jsx
{items.map(i => <li key={i.id}>{i.name}</li>)}
{loading ? <Spinner /> : <Content />}
{count > 0 && <Badge />}
```

## Hooks rules
Top level only. Only in components or custom hooks.

## Commands
```bash
npm create vite@latest app -- --template react
npm install
npm run dev
```
