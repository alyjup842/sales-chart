import { useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell,
} from "recharts";

const data = [
  { region: "NCR", "Agent Santos": 420000, "Agent Reyes": 310000, "Agent Cruz": 280000, "Agent Lim": 390000 },
  { region: "Region I", "Agent Santos": 190000, "Agent Reyes": 340000, "Agent Cruz": 410000, "Agent Lim": 220000 },
  { region: "Region II", "Agent Santos": 360000, "Agent Reyes": 150000, "Agent Cruz": 200000, "Agent Lim": 450000 },
  { region: "Region III", "Agent Santos": 280000, "Agent Reyes": 460000, "Agent Cruz": 310000, "Agent Lim": 175000 },
  { region: "Region IV", "Agent Santos": 500000, "Agent Reyes": 230000, "Agent Cruz": 380000, "Agent Lim": 260000 },
  { region: "Region V", "Agent Santos": 170000, "Agent Reyes": 395000, "Agent Cruz": 290000, "Agent Lim": 330000 },
];

const AGENTS = ["Agent Santos", "Agent Reyes", "Agent Cruz", "Agent Lim"];
const COLORS = ["#1a6b8a", "#e05c2a", "#2db37a", "#8a3fb5"];

const formatPeso = (value) => `₱${(value / 1000).toFixed(0)}K`;

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    const sorted = [...payload].sort((a, b) => b.value - a.value);
    return (
      <div style={{
        background: "#0d1117",
        border: "1px solid #2a2a3e",
        borderRadius: "8px",
        padding: "12px 16px",
        fontFamily: "'DM Mono', monospace",
        fontSize: "12px",
        minWidth: "180px",
      }}>
        <p style={{ color: "#aaa", marginBottom: 8, letterSpacing: "0.08em", textTransform: "uppercase", fontSize: 10 }}>
          {label}
        </p>
        {sorted.map((entry, i) => (
          <div key={i} style={{ display: "flex", justifyContent: "space-between", gap: 16, marginBottom: 4 }}>
            <span style={{ color: entry.color, fontWeight: i === 0 ? "700" : "400" }}>
              {i === 0 ? "★ " : ""}{entry.name.replace("Agent ", "")}
            </span>
            <span style={{ color: i === 0 ? "#fff" : "#888" }}>{formatPeso(entry.value)}</span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

export default function SalesChart() {
  const [highlight, setHighlight] = useState(null);

  return (
    <div style={{
      background: "linear-gradient(135deg, #0a0e1a 0%, #111827 100%)",
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      padding: "40px 24px",
      fontFamily: "'DM Mono', monospace",
    }}>
      {/* Google Font Import */}
      <style>{`@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@300;400;500&family=Playfair+Display:wght@700&display=swap');`}</style>

      {/* Header */}
      <div style={{ textAlign: "center", marginBottom: 40, maxWidth: 700 }}>
        <p style={{ color: "#1a6b8a", letterSpacing: "0.25em", fontSize: 11, textTransform: "uppercase", marginBottom: 10 }}>
          Descriptive Analytics · Sales Performance
        </p>
        <h1 style={{
          fontFamily: "'Playfair Display', serif",
          color: "#f0f4ff",
          fontSize: "clamp(22px, 4vw, 36px)",
          fontWeight: 700,
          margin: "0 0 12px",
          lineHeight: 1.2,
        }}>
          Which Agents Made the Most Sales Per Region?
        </h1>
        <p style={{ color: "#555e7a", fontSize: 12, lineHeight: 1.7, margin: 0 }}>
          Grouped bar chart comparing total Plan Revenue (₱) by Agent across Philippine geographic regions.
          <br />Hover over bars for details · ★ indicates top performer per region.
        </p>
      </div>

      {/* Chart */}
      <div style={{
        background: "rgba(255,255,255,0.03)",
        border: "1px solid rgba(255,255,255,0.07)",
        borderRadius: "16px",
        padding: "32px 24px 24px",
        width: "100%",
        maxWidth: 900,
        backdropFilter: "blur(10px)",
      }}>
        {/* Agent filter pills */}
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 24 }}>
          <span style={{ color: "#555e7a", fontSize: 11, alignSelf: "center", marginRight: 4 }}>FILTER:</span>
          {AGENTS.map((agent, i) => (
            <button
              key={agent}
              onClick={() => setHighlight(highlight === agent ? null : agent)}
              style={{
                background: highlight === agent ? COLORS[i] : "rgba(255,255,255,0.05)",
                border: `1px solid ${highlight === agent ? COLORS[i] : "rgba(255,255,255,0.1)"}`,
                color: highlight === agent ? "#fff" : "#aab",
                borderRadius: 20,
                padding: "4px 14px",
                fontSize: 11,
                cursor: "pointer",
                letterSpacing: "0.05em",
                transition: "all 0.2s",
              }}
            >
              {agent}
            </button>
          ))}
        </div>

        <ResponsiveContainer width="100%" height={380}>
          <BarChart data={data} barCategoryGap="25%" barGap={3}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
            <XAxis
              dataKey="region"
              tick={{ fill: "#6b7594", fontSize: 11, fontFamily: "DM Mono" }}
              axisLine={{ stroke: "rgba(255,255,255,0.08)" }}
              tickLine={false}
            />
            <YAxis
              tickFormatter={formatPeso}
              tick={{ fill: "#6b7594", fontSize: 10, fontFamily: "DM Mono" }}
              axisLine={false}
              tickLine={false}
              label={{
                value: "Plan Revenue (₱)",
                angle: -90,
                position: "insideLeft",
                offset: 10,
                style: { fill: "#3d4a6e", fontSize: 10, fontFamily: "DM Mono", letterSpacing: "0.08em" }
              }}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: "rgba(255,255,255,0.03)" }} />
            <Legend
              wrapperStyle={{ paddingTop: 20, fontFamily: "DM Mono", fontSize: 11, color: "#7a86a3" }}
              formatter={(value) => <span style={{ color: "#8a96b3" }}>{value}</span>}
            />
            {AGENTS.map((agent, i) => (
              <Bar
                key={agent}
                dataKey={agent}
                fill={COLORS[i]}
                radius={[4, 4, 0, 0]}
                opacity={highlight === null || highlight === agent ? 1 : 0.15}
              />
            ))}
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Axis Labels */}
      <div style={{
        display: "flex",
        justifyContent: "space-between",
        width: "100%",
        maxWidth: 900,
        marginTop: 12,
        padding: "0 8px",
      }}>
        <p style={{ color: "#3d4a6e", fontSize: 10, letterSpacing: "0.1em" }}>← X-AXIS: REGION (Categorical)</p>
        <p style={{ color: "#3d4a6e", fontSize: 10, letterSpacing: "0.1em" }}>COLOR: AGENT (Categorical) →</p>
      </div>

      {/* Footer note */}
      <p style={{ color: "#2d3550", fontSize: 10, marginTop: 20, letterSpacing: "0.08em" }}>
        * Sample data for visualization purposes · Variables: Agent (Categorical), Region (Categorical), Plan Revenue (Continuous)
      </p>
    </div>
  );
}