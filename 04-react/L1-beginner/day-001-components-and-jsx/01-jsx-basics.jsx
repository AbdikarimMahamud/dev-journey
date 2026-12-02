// JSX looks like HTML but is JavaScript. This component shows the main rules.

export default function JsxBasics() {
  const name = "Ada";
  const skills = ["JavaScript", "React", "SQL"];
  const isLoggedIn = true;
  const titleStyle = { color: "teal", fontWeight: "bold" };

  return (
    <div className="card">
      {/* Comments inside JSX look like this */}
      <h1 style={titleStyle}>Hello, {name}!</h1>

      {/* Any expression works inside curly braces */}
      <p>2 + 2 = {2 + 2}</p>
      <p>{isLoggedIn ? "Welcome back" : "Please log in"}</p>

      {/* className and htmlFor replace class and for */}
      <label htmlFor="email">Email</label>
      <input id="email" type="email" placeholder="you@example.com" />

      {/* Render a list with map and give every item a key */}
      <ul>
        {skills.map((skill) => (
          <li key={skill}>{skill}</li>
        ))}
      </ul>

      {/* A fragment groups elements without adding a DOM node */}
      <>
        <small>Fragments avoid extra wrapper elements.</small>
      </>
    </div>
  );
}
