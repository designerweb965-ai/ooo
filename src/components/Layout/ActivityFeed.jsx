import {
  User,
  ShoppingCart,
  CreditCard,
  Settings,
  AlertTriangle,
} from "lucide-react";

export default function ActivityFeed() {
  const activities = [
    {
      icon: <User size={18} />,
      title: "New user registered",
      desc: "John Smith created an account",
      time: "2 minutes ago",
      bg: "bg-blue-100",
      color: "text-blue-500",
    },
    {
      icon: <ShoppingCart size={18} />,
      title: "New order received",
      desc: "Order #3847 for $2,399",
      time: "5 minutes ago",
      bg: "bg-green-100",
      color: "text-green-500",
    },
    {
      icon: <CreditCard size={18} />,
      title: "Payment processed",
      desc: "Payment of $1,199 completed",
      time: "12 minutes ago",
      bg: "bg-purple-100",
      color: "text-purple-500",
    },
    {
      icon: <Settings size={18} />,
      title: "System update",
      desc: "Database backup completed",
      time: "1 hour ago",
      bg: "bg-orange-100",
      color: "text-orange-500",
    },
    {
      icon: <AlertTriangle size={18} />,
      title: "Low stock alert",
      desc: "iPhone 15 Pro stock is low",
      time: "2 hours ago",
      bg: "bg-red-100",
      color: "text-red-500",
    },
  ];

  return (
    <div className="bg-white p-6 rounded-xl shadow h-[620px] flex flex-col justify-between">
      
      {/* HEADER */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h3 className="font-semibold text-lg">Activity Feed</h3>
          <p className="text-sm text-gray-400">
            Recent system activities
          </p>
        </div>

        <button className="text-sm text-blue-500 hover:underline">
          View all
        </button>
      </div>

      {/* LIST */}
      <div className="space-y-5 flex-1">
        {activities.map((item, i) => (
          <div key={i} className="flex items-start gap-4">
            
            {/* ICON */}
            <div
              className={`w-10 h-10 flex items-center justify-center rounded-lg ${item.bg} ${item.color}`}
            >
              {item.icon}
            </div>

            {/* TEXT */}
            <div className="flex-1">
              <p className="text-sm font-medium">{item.title}</p>
              <p className="text-sm text-gray-500 mt-1">
                {item.desc}
              </p>

              <div className="flex items-center gap-1 mt-2 text-xs text-gray-400">
                ⏱ {item.time}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* FOOTER */}
      <div className="pt-4 text-center">
        <button className="text-blue-500 text-sm hover:underline">
          Load more activities
        </button>
      </div>

    </div>
  );
}