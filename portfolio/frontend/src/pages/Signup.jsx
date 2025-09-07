import React, { useState } from "react";
import { apiFetch } from "../utils/api";
import { saveAuth } from "../utils/auth";
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    adminCode: "",
  });
  const [err, setErr] = useState("");
  const nav = useNavigate();

  const handle = async (e) => {
    e.preventDefault();
    try {
      const data = await apiFetch("/auth/signup", {
        method: "POST",
        body: JSON.stringify(form),
      });
      saveAuth(data.token, data.user);
      if (data.user.isAdmin) nav("/admin");
      else nav("/");
    } catch (err) {
      setErr(err.message);
    }
  };

  return (
    <div style={{ marginTop: 20 }}>
      <div className="card" style={{ maxWidth: 480 }}>
        <h2>Signup</h2>
        <form className="form" onSubmit={handle}>
          <input
            className="input"
            placeholder="Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
          <input
            className="input"
            placeholder="Email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
          <input
            type="password"
            className="input"
            placeholder="Password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />
          <input
            className="input"
            placeholder="Admin code (optional)"
            value={form.adminCode}
            onChange={(e) => setForm({ ...form, adminCode: e.target.value })}
          />
          <button>Signup</button>
          {err && <div style={{ color: "red" }}>{err}</div>}
        </form>
      </div>
    </div>
  );
}
