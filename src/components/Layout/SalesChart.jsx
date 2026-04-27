import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";

const data = [
  { name: "Electronics", value: 45, color: "#3b82f6" },
  { name: "Clothing", value: 30, color: "#8b5cf6" },
  { name: "Books", value: 15, color: "#10b981" },
  { name: "Other", value: 10, color: "#f59e0b" },
];

export function SalesChart() {
  return (
    <div className="bg-white p-5 rounded-xl shadow h-full flex flex-col">

      {/* HEADER */}
      <div className="mb-4">
        <h3 className="font-semibold">Sales by Category</h3>
        <p className="text-sm text-gray-400">
          Product distribution
        </p>
      </div>

      {/* CHART */}
      <div className="flex flex-col items-center">
        <ResponsiveContainer width="100%" height={200}>
          <PieChart>
            <Pie
              data={data}
              innerRadius={60}
              outerRadius={80}
              paddingAngle={3}
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={index} fill={entry.color} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* LEGEND (EXACT LIKE IMAGE) */}
      <div className="mt-4 space-y-2 text-sm">
        {data.map((item, i) => (
          <div key={i} className="flex justify-between items-center">

            <div className="flex items-center gap-2">
              <span
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: item.color }}
              ></span>
              <span className="text-gray-600">{item.name}</span>
            </div>

            <span className="text-gray-600">{item.value}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}