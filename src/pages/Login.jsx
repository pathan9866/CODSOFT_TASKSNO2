import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  getUsers,
  setCurrentUser,
} from "../utils/storage";

function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const email = form.email.trim().toLowerCase();

    const users = getUsers();

    const user = users.find(
      (item) =>
        item.email === email &&
        item.password === form.password
    );

    if (!user) {
      alert("Invalid email or password.");
      return;
    }

    setCurrentUser({
      id: user.id,
      name: user.name,
      email: user.email,
    });

    alert(`Welcome back, ${user.name}! 👋`);

    navigate("/");
  };

  return (
    <main className="auth-page">
      <div className="auth-card">

        <div className="auth-header">
          <p className="section-label">WELCOME BACK</p>

          <h1>Login</h1>

          <p>
            Login to create and take quizzes.
          </p>
        </div>

        <form onSubmit={handleSubmit}>

          <label>Email</label>

          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="you@example.com"
            required
          />

          <label>Password</label>

          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            placeholder="Enter your password"
            required
          />

          <button
            type="submit"
            className="auth-button"
          >
            Login 🚀
          </button>

        </form>

        <p className="auth-footer">
          Don't have an account?{" "}
          <Link to="/register">Create one</Link>
        </p>

      </div>
    </main>
  );
}

export default Login;