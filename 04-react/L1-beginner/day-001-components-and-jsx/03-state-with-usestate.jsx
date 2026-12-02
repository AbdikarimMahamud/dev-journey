import { useState } from "react";

// State is memory for a component. Updating it re-renders the component.

export default function StateDemo() {
  const [count, setCount] = useState(0);
  const [visible, setVisible] = useState(true);
  const [profile, setProfile] = useState({ name: "Ada", age: 36 });

  function addThree() {
    // Updates are batched, so use the functional form when depending on the old value.
    setCount((c) => c + 1);
    setCount((c) => c + 1);
    setCount((c) => c + 1);
  }

  function birthday() {
    // Never mutate state. Copy the object and change the copy.
    setProfile({ ...profile, age: profile.age + 1 });
  }

  return (
    <div>
      <h2>Count: {count}</h2>
      <button onClick={() => setCount(count + 1)}>+1</button>
      <button onClick={addThree}>+3</button>
      <button onClick={() => setCount(0)}>Reset</button>

      <hr />
      <button onClick={() => setVisible(!visible)}>{visible ? "Hide" : "Show"} secret</button>
      {visible && <p>The secret is that state is just a snapshot.</p>}

      <hr />
      <p>
        {profile.name} is {profile.age}
      </p>
      <button onClick={birthday}>Birthday</button>
    </div>
  );
}
