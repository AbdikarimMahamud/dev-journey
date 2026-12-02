// Components receive data through props and can wrap other content with children.

function Avatar({ name, size = 40 }) {
  const initials = name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .toUpperCase();

  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        background: "#0d9488",
        color: "white",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {initials}
    </div>
  );
}

function Card({ title, children }) {
  return (
    <section style={{ border: "1px solid #ccc", borderRadius: 8, padding: 16, margin: 8 }}>
      <h2>{title}</h2>
      {children}
    </section>
  );
}

function UserCard({ user }) {
  return (
    <Card title={user.name}>
      <Avatar name={user.name} />
      <p>{user.role}</p>
      <p>Active: {user.active ? "yes" : "no"}</p>
    </Card>
  );
}

export default function PropsDemo() {
  const users = [
    { id: 1, name: "Ada Lovelace", role: "Engineer", active: true },
    { id: 2, name: "Grace Hopper", role: "Admiral", active: false },
  ];

  return (
    <div>
      {users.map((user) => (
        <UserCard key={user.id} user={user} />
      ))}
    </div>
  );
}
