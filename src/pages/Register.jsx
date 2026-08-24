import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  getUsers,
  saveUsers,
  setCurrentUser,
} from "../utils/storage";

function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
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

    const name = form.name.trim();
    const email = form.email.trim().toLowerCase();
    const password = form.password;

    if (!name || !email || !password) {
      alert("Please fill all fields.");
      return;
    }

    if (password.length < 6) {
      alert("Password must contain at least 6 characters.");
      return;
    }

    const users = getUsers();

    const existingUser = users.find(
      (user) => user.email === email
    );

    if (existingUser) {
      alert("An account with this email already exists.");
      return;
    }

    const newUser = {
      id: "user_" + Date.now(),
      name,
      email,
      password,
      createdAt: new Date().toISOString(),
    };

    users.push(newUser);
    saveUsers(users);

    setCurrentUser({
      id: newUser.id,
      name: newUser.name,
      email: newUser.email,
    });

    alert("Registration successful! 🎉");

    navigate("/");
  };

  return (
    <main className="auth-page">
      <div className="auth-card">

        <div className="auth-header">
          <p className="section-label">QUIZ MAKER</p>

          <h1>Create Account</h1>

          <p>
            Create an account and start creating
            amazing quizzes.
          </p>
        </div>

        <form onSubmit={handleSubmit}>

          <label>Full Name</label>

          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Enter your name"
          />

          <label>Email</label>

          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="you@example.com"
          />

          <label>Password</label>

          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            placeholder="Minimum 6 characters"
          />

          <button
            type="submit"
            className="auth-button"
          >
            Create Account 🚀
          </button>

        </form>

        <p className="auth-footer">
          Already have an account?{" "}
          <Link to="/login">Login</Link>
        </p>

      </div>
    </main>
  );
}

export default Register;