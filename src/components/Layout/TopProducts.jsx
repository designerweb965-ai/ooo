export default function TopProducts() {
  const products = [
    {
      name: "MacBook Pro 16\"",
      sales: "1247 sales",
      amount: "$2,987,530",
      change: "+12%",
      color: "text-green-500",
    },
    {
      name: "iPhone 15 Pro",
      sales: "2156 sales",
      amount: "$2,587,044",
      change: "+8%",
      color: "text-green-500",
    },
    {
      name: "AirPods Pro",
      sales: "3421 sales",
      amount: "$852,229",
      change: "-3%",
      color: "text-red-500",
    },
    {
      name: "iPad Air",
      sales: "987 sales",
      amount: "$591,213",
      change: "+15%",
      color: "text-green-500",
    },
  ];

  return (
    <div className="bg-white p-6 rounded-xl shadow h-[420px] flex flex-col justify-between">
      
      {/* HEADER */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h3 className="font-semibold text-lg">Top Products</h3>
          <p className="text-sm text-gray-400">
            Best performing products
          </p>
        </div>

        <button className="text-sm text-blue-500 hover:underline">
          View all
        </button>
      </div>

      {/* LIST */}
      <div className="space-y-6 flex-1">
        {products.map((item, i) => (
          <div
            key={i}
            className="flex justify-between items-center p-2 rounded-lg hover:bg-gray-50 transition"
          >
            
            {/* LEFT */}
            <div>
              <p className="text-base font-medium">{item.name}</p>
              <p className="text-sm text-gray-400 mt-1">
                {item.sales}
              </p>
            </div>

            {/* RIGHT */}
            <div className="text-right">
              <p className="text-base font-semibold">
                {item.amount}
              </p>
              <p className={`text-sm mt-1 ${item.color}`}>
                {item.change}
              </p>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
}