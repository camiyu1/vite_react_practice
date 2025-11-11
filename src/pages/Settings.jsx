import React, { useState } from "react";

export default function Settings() {
  const [name, setName] = useState("Admin");
  const [email, setEmail] = useState("admin@example.com");

  return (
    <div>
      <h2>Settings</h2>
      <form onSubmit={(e) => e.preventDefault()} style={{ maxWidth: 520 }}>
        <div style={{ marginBottom: 12 }}>
          <label style={{ display: "block", marginBottom: 6 }}>Name</label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={{ width: "100%", padding: 8 }}
          />
        </div>
        <div style={{ marginBottom: 12 }}>
          <label style={{ display: "block", marginBottom: 6 }}>Email</label>
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{ width: "100%", padding: 8 }}
          />
        </div>
        <div>
          <button style={{ padding: "8px 14px" }}>Save</button>
        </div>
      </form>
    </div>
  );
}
