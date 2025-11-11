import React, { useState, useMemo } from "react";

const initialAlerts = [
  {
    id: "A-1001",
    sev: "High",
    desc: "Unauthorized login attempt",
    time: "2025-11-10 09:21",
    assignedTo: null,
  },
  {
    id: "A-1002",
    sev: "Medium",
    desc: "Failed backup job",
    time: "2025-11-10 08:03",
    assignedTo: null,
  },
  {
    id: "A-1003",
    sev: "Low",
    desc: "Disk nearing capacity",
    time: "2025-11-09 23:12",
    assignedTo: null,
  },
];

const sampleOperators = ["Alice", "Bob", "Charlie"];

export default function Alerts() {
  const [alerts, setAlerts] = useState(initialAlerts);
  const [selectedIds, setSelectedIds] = useState([]);
  const [assignTo, setAssignTo] = useState(sampleOperators[0]);

  const allIds = useMemo(() => alerts.map((a) => a.id), [alerts]);
  const allSelected =
    selectedIds.length > 0 && selectedIds.length === alerts.length;

  function toggleSelect(id) {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  }

  function toggleSelectAll() {
    if (allSelected) setSelectedIds([]);
    else setSelectedIds(allIds);
  }

  function handleAssign() {
    if (selectedIds.length === 0) return;
    setAlerts((prev) =>
      prev.map((a) =>
        selectedIds.includes(a.id) ? { ...a, assignedTo: assignTo } : a
      )
    );
    setSelectedIds([]);
    // in a real app you'd call an API here
  }

  return (
    <div>
      <h2>Alerts</h2>

      <div className="selection-bar" style={{ marginBottom: 12 }}>
        <label style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <input
            type="checkbox"
            checked={allSelected}
            onChange={toggleSelectAll}
          />
          <span style={{ color: "#9fb3d9" }}>
            {selectedIds.length} selected
          </span>
        </label>

        <div style={{ marginLeft: 16 }}>
          <select
            value={assignTo}
            onChange={(e) => setAssignTo(e.target.value)}
            className="assign-select"
          >
            {sampleOperators.map((op) => (
              <option key={op} value={op}>
                {op}
              </option>
            ))}
          </select>
          <button
            onClick={handleAssign}
            style={{ marginLeft: 8 }}
            disabled={selectedIds.length === 0}
          >
            Assign
          </button>
        </div>
      </div>

      <table className="simple">
        <thead>
          <tr>
            <th style={{ width: 40 }} />
            <th>ID</th>
            <th>Severity</th>
            <th>Description</th>
            <th>Time</th>
            <th>Assigned</th>
          </tr>
        </thead>
        <tbody>
          {alerts.map((a) => (
            <tr key={a.id}>
              <td>
                <input
                  type="checkbox"
                  checked={selectedIds.includes(a.id)}
                  onChange={() => toggleSelect(a.id)}
                />
              </td>
              <td>{a.id}</td>
              <td>{a.sev}</td>
              <td>{a.desc}</td>
              <td>{a.time}</td>
              <td>{a.assignedTo ?? "-"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
