import React from "react";

const sample = [
  { id: 1, title: "Active hosts", value: 128 },
  { id: 2, title: "Incidents (24h)", value: 7 },
  { id: 3, title: "Avg response (m)", value: 12 },
  { id: 4, title: "Checks passed", value: "92%" },
];

export default function Dashboard() {
  return (
    <div>
      <h2>Dashboard</h2>
      <div className="grid-cards">
        {sample.map((s) => (
          <div className="card-item" key={s.id}>
            <div style={{ fontSize: "0.9rem", color: "#9fb3d9" }}>
              {s.title}
            </div>
            <div style={{ fontSize: "1.6rem", fontWeight: 700 }}>{s.value}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
