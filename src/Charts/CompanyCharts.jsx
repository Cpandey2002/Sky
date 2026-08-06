import React from "react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

const data = [
  { company: "AMNS", count: 460 },
  { company: "CORAL", count: 320 },
  { company: "JINDAL", count: 220 },
  { company: "APOLLO", count: 190 },
  { company: "JSPL", count: 175 },
  { company: "JSW", count: 140 },
  { company: "LUMET", count: 135 },
  { company: "UFF", count: 130 },
  { company: "PRO", count: 70 },
  { company: "TSL", count: 50 },
];

const CompanyChart = () => {
  return (
    <div className="bg-white rounded-2xl shadow-md p-5 h-[260px]">
      <h2 className="text-xl font-semibold text-gray-700 mb-2">
        Company-wise Item Count
      </h2>

      <ResponsiveContainer width="100%" height="90%">
        <LineChart
          data={data}
          margin={{
            top: 10,
            right: 20,
            left: 0,
            bottom: 5,
          }}
        >
          <CartesianGrid stroke="#e5e7eb" strokeDasharray="4 4" />

          <XAxis
            dataKey="company"
            tick={{ fontSize: 12 }}
            axisLine={false}
            tickLine={false}
          />

          <YAxis
            tick={{ fontSize: 12 }}
            axisLine={false}
            tickLine={false}
          />

          <Tooltip />

          <Line
            type="monotone"
            dataKey="count"
            stroke="#2563eb"
            strokeWidth={3}
            dot={{
              r: 4,
              stroke: "#2563eb",
              strokeWidth: 2,
              fill: "#fff",
            }}
            activeDot={{
              r: 6,
              fill: "#2563eb",
            }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default CompanyChart;