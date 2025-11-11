import React, { useState } from "react";

export default function Settings() {
  const [name, setName] = useState("Admin");
  const [email, setEmail] = useState("admin@example.com");

  return (
    <div>
      <h2>Settings</h2>
      <form onSubmit={(e) => e.preventDefault()} className="settings-form">
        <div className="form-field">
          <label className="form-label">Name</label>
          <input
            className="input"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <div className="form-field">
          <label className="form-label">Email</label>
          <input
            className="input"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div>
          <button className="btn">Save</button>
        </div>
      </form>
    </div>
  );
}
