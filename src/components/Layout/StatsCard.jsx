export default function StatsCard({ title, value, change, color }) {
  const colors = {
    green: "bg-green-500",
    blue: "bg-blue-500",
    purple: "bg-purple-500",
    orange: "bg-orange-500",
  };

  return (
    <div className="bg-white p-5 rounded-xl shadow">

      {/* TOP */}
      <div className="flex justify-between items-center mb-3">
        <p className="text-sm text-gray-500">{title}</p>
        <div className="w-8 h-8 flex items-center justify-center rounded-lg bg-gray-100">
          $
        </div>
      </div>

      {/* VALUE */}
      <h3 className="text-2xl font-bold">{value}</h3>

      {/* CHANGE */}
      <p
        className={`text-sm mt-1 ${
          change.includes("-") ? "text-red-500" : "text-green-500"
        }`}
      >
        {change} vs last month
      </p>

      {/* PROGRESS LINE */}
      <div className="w-full h-2 bg-gray-200 rounded-full mt-3">
        <div
          className={`h-2 rounded-full ${colors[color]}`}
          style={{ width: "70%" }} // adjust percent
        ></div>
      </div>

    </div>
  );
}