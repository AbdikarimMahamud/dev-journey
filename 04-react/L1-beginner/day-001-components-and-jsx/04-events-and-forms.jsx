import { useState } from "react";

// A controlled form: React state is the single source of truth for each input.

export default function SignupForm() {
  const [form, setForm] = useState({ name: "", email: "", plan: "free", agree: false });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(null);

  function handleChange(event) {
    const { name, value, type, checked } = event.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  }

  function validate(values) {
    const found = {};
    if (values.name.trim().length < 2) found.name = "Name must be at least 2 characters";
    if (!/^\S+@\S+\.\S+$/.test(values.email)) found.email = "Enter a valid email";
    if (!values.agree) found.agree = "You must accept the terms";
    return found;
  }

  function handleSubmit(event) {
    event.preventDefault(); // stop the browser from reloading the page
    const found = validate(form);
    setErrors(found);
    setSubmitted(Object.keys(found).length === 0 ? form : null);
  }

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label htmlFor="name">Name</label>
        <input id="name" name="name" value={form.name} onChange={handleChange} />
        {errors.name && <p role="alert">{errors.name}</p>}
      </div>

      <div>
        <label htmlFor="email">Email</label>
        <input id="email" name="email" value={form.email} onChange={handleChange} />
        {errors.email && <p role="alert">{errors.email}</p>}
      </div>

      <div>
        <label htmlFor="plan">Plan</label>
        <select id="plan" name="plan" value={form.plan} onChange={handleChange}>
          <option value="free">Free</option>
          <option value="pro">Pro</option>
        </select>
      </div>

      <div>
        <label>
          <input type="checkbox" name="agree" checked={form.agree} onChange={handleChange} />
          I accept the terms
        </label>
        {errors.agree && <p role="alert">{errors.agree}</p>}
      </div>

      <button type="submit">Sign up</button>

      {submitted && <p>Welcome, {submitted.name}! Plan: {submitted.plan}</p>}
    </form>
  );
}
