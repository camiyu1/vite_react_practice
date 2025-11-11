import React, { useState } from "react";

export default function Login({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function submit(e) {
    e.preventDefault();
    if (!username.trim()) {
      setError("Please enter a username");
      return;
    }
    // For demo purposes we accept any password; replace with real auth call
    onLogin(username.trim());
  }

  return (
    <div className="login-box">
      <h2>Sign in</h2>
      <form onSubmit={submit} className="login-form">
        <div className="form-field">
          <label className="form-label">Username</label>
          <input
            className="input"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>
        <div className="form-field">
          <label className="form-label">Password</label>
          <input
            className="input"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        {error && <div className="error-text">{error}</div>}
        <div className="form-actions">
          <button type="submit" className="btn primary">
            Sign in
          </button>
        </div>
      </form>
      <p className="login-note">Demo login — any username will work.</p>
    </div>
  );
}
