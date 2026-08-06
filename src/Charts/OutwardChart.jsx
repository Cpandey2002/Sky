import React from "react";
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
} from "recharts";

const data = [
  { name: "Rakesh", value: 62 },
  { name: "Amit", value: 18 },
  { name: "Rahul", value: 10 },
  { name: "Pankaj", value: 6 },
  { name: "Others", value: 4 },
];

const COLORS = [
  "#2563EB",
  "#4F46E5",
  "#0EA5E9",
  "#38BDF8",
  "#7DD3FC",
];

const OutwardChart = () => {
  return (
    <div className="bg-white rounded-2xl shadow-md p-5 h-[260px]">
      <h2 className="text-xl font-semibold text-gray-700 mb-4">
        Outward by User
      </h2>

      <ResponsiveContainer width="100%" height="90%">
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="45%"
            innerRadius={35}
            outerRadius={60}
            paddingAngle={2}
            dataKey="value"
          >
            {data.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={COLORS[index % COLORS.length]}
              />
            ))}
          </Pie>

          <Tooltip />

          <Legend
            verticalAlign="bottom"
            height={36}
            iconType="circle"
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default OutwardChart;