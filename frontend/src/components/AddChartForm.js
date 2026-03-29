import React, { useState } from "react";
import { addChart } from "../services/api";

const parseCSV = (str) => {
  // split by commas, trim and convert numeric strings to numbers
  return str.split(",").map((s) => {
    const t = s.trim();
    const n = Number(t);
    return isNaN(n) ? t : n;
  });
};

export default function AddChartForm() {
  const [name, setName] = useState("");
  const [labelsCSV, setLabelsCSV] = useState("Jan, Feb, Mar");
  const [dataCSV, setDataCSV] = useState("10, 20, 30");
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg(null);

    const labels = parseCSV(labelsCSV).map(String);
    const data = parseCSV(dataCSV).map(Number);

    if (!name) return setMsg({ type: "error", text: "Name is required" });
    if (labels.length !== data.length)
      return setMsg({
        type: "error",
        text: "Labels and data must have equal length",
      });

    const payload = { name, labels, data };

    try {
      setLoading(true);
      await addChart(payload);
      setMsg({ type: "success", text: "Chart added!" });
      setName("");
      // Optionally reset CSV fields or not
    } catch (err) {
      setMsg({
        type: "error",
        text: err?.response?.data?.message || "Failed to add chart",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h3>Create Chart</h3>
      <form onSubmit={handleSubmit}>
        <label>Chart Name</label>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Sales Q1"
        />

        <label>Labels (comma separated)</label>
        <input
          value={labelsCSV}
          onChange={(e) => setLabelsCSV(e.target.value)}
        />

        <label>Data (comma separated, numbers)</label>
        <input value={dataCSV} onChange={(e) => setDataCSV(e.target.value)} />

        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
          <button type="submit" disabled={loading}>
            {loading ? "Saving..." : "Add Chart"}
          </button>
          {msg && (
            <span
              style={{ color: msg.type === "error" ? "#c53030" : "#2f855a" }}
            >
              {msg.text}
            </span>
          )}
        </div>
      </form>
    </div>
  );
}
