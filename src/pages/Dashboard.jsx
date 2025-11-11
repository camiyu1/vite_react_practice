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
            <div className="card-title">{s.title}</div>
            <div className="card-value">{s.value}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
