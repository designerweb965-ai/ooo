import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { name: "Jan", revenue: 45000, expenses: 30000 },
  { name: "Feb", revenue: 52000, expenses: 35000 },
  { name: "Mar", revenue: 48000, expenses: 33000 },
  { name: "Apr", revenue: 61000, expenses: 42000 },
  { name: "May", revenue: 55000, expenses: 40000 },
  { name: "Jun", revenue: 67000, expenses: 45000 },
  { name: "Jul", revenue: 70000, expenses: 48000 },
  { name: "Aug", revenue: 68000, expenses: 46000 },
  { name: "Sep", revenue: 75000, expenses: 52000 },
  { name: "Oct", revenue: 72000, expenses: 50000 },
  { name: "Nov", revenue: 80000, expenses: 55000 },
  { name: "Dec", revenue: 90000, expenses: 60000 },
];

export function RevenueChart() {
  return (
    <div className="bg-white p-4 rounded-xl shadow">
      <h3 className="font-semibold mb-2">Revenue Overview</h3>
      <p className="text-sm text-gray-400 mb-4">
        Monthly revenue and expenses
      </p>

      <ResponsiveContainer width="100%" height={250}>
        <BarChart data={data}>
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />

          {/* Revenue (blue/purple gradient style) */}
          <Bar dataKey="revenue" fill="#6366f1" radius={[6, 6, 0, 0]} />

          {/* Expenses (gray) */}
          <Bar dataKey="expenses" fill="#cbd5e1" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}