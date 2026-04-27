export default function OrdersTable() {
  const orders = [
    {
      id: "#3847",
      name: "John Smith",
      product: "MacBook Pro 16\"",
      amount: "$2,399",
      status: "Completed",
      date: "2024-01-15",
    },
    {
      id: "#3848",
      name: "Sarah Johnson",
      product: "iPhone 15 Pro",
      amount: "$1,199",
      status: "Pending",
      date: "2024-01-15",
    },
    {
      id: "#3849",
      name: "Mike Wilson",
      product: "AirPods Pro",
      amount: "$249",
      status: "Completed",
      date: "2024-01-14",
    },
    {
      id: "#3850",
      name: "Emily Davis",
      product: "iPad Air",
      amount: "$599",
      status: "Cancelled",
      date: "2024-01-14",
    },
  ];

  const getStatusStyle = (status) => {
    if (status === "Completed")
      return "bg-green-100 text-green-600";
    if (status === "Pending")
      return "bg-yellow-100 text-yellow-600";
    if (status === "Cancelled")
      return "bg-red-100 text-red-500";
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow h-[420px] flex flex-col">
      
      {/* HEADER */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h3 className="font-semibold text-lg">Recent Orders</h3>
          <p className="text-sm text-gray-400">
            Latest customer orders
          </p>
        </div>

        <button className="text-sm text-blue-500 hover:underline">
          View all
        </button>
      </div>

      {/* TABLE */}
      <div className="flex-1 overflow-hidden">
        <table className="w-full text-sm">
          
          {/* HEAD (NO BORDER) */}
          <thead>
            <tr className="text-gray-400 text-left">
              <th className="py-3">Order ID</th>
              <th className="py-3">Customer</th>
              <th className="py-3">Product</th>
              <th className="py-3">Amount</th>
              <th className="py-3">Status</th>
              <th className="py-3">Date</th>
              <th></th>
            </tr>
          </thead>

          {/* BODY (NO DIVIDE LINE) */}
          <tbody>
            {orders.map((order, i) => (
              <tr
                key={i}
                className="hover:bg-gray-50 transition rounded-lg"
              >
                <td className="py-4 text-blue-500 font-medium">
                  {order.id}
                </td>

                <td className="py-4">{order.name}</td>

                <td className="py-4 text-gray-500">
                  {order.product}
                </td>

                <td className="py-4 font-semibold">
                  {order.amount}
                </td>

                <td className="py-4">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusStyle(
                      order.status
                    )}`}
                  >
                    {order.status}
                  </span>
                </td>

                <td className="py-4 text-gray-500">
                  {order.date}
                </td>

                <td className="py-4 text-gray-400">...</td>
              </tr>
            ))}
          </tbody>

        </table>
      </div>
    </div>
  );
}