import React, { useEffect, useState } from "react";
import { getCharts } from "../services/api";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

export default function ChartList() {
  const [charts, setCharts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState(null);

  const fetchData = async () => {
    try {
      setLoading(true);
      const res = await getCharts();
      setCharts(res.data || []);
    } catch (e) {
      setErr("Failed to load charts");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
    // optional: poll or use websockets later
  }, []);

  if (loading) return <div>Loading charts…</div>;
  if (err) return <div style={{ color: "#c53030" }}>{err}</div>;
  if (!charts.length) return <div>No charts yet — add one on the left.</div>;

  return (
    <div>
      <h3>Your Charts</h3>
      {charts.map((chart) => {
        // Transform to array of { label, value } for recharts
        const data = chart.labels.map((lab, idx) => ({
          label: lab,
          value: chart.data[idx] ?? 0,
        }));

        return (
          <div key={chart._id} className="chart-card">
            <h4>{chart.name}</h4>
            <div style={{ width: "100%", height: 260 }}>
              <ResponsiveContainer>
                <LineChart data={data}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="label" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="value"
                    stroke="#5b6cff"
                    strokeWidth={2}
                    dot
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        );
      })}
    </div>
  );
}
