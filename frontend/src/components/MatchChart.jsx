import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

function MatchChart({ candidates }) {
  const data = candidates.map(
    (candidate) => ({
      name: candidate.name,
      matchScore: Number(candidate.matchScore || 0),
    })
  );

  return (
    <div
      style={{
        background: "white",
        padding: "25px",
        borderRadius: "14px",
        marginTop: "30px",
      }}
    >
      <h2>
        Match Score Chart
      </h2>

      <ResponsiveContainer
        width="100%"
        height={300}
      >
        <BarChart data={data}>
          <XAxis dataKey="name" />

          <YAxis />

          <Tooltip />

          <Bar dataKey="matchScore" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default MatchChart;
