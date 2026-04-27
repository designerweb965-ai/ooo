import {
  LayoutDashboard,
  BarChart3,
  Users,
  ShoppingCart,
  Package,
  CreditCard,
  MessageCircle,
  Calendar,
  FileText,
  Settings
} from "lucide-react";

export default function Sidebar() {
  return (
    <div className="w-64 h-screen bg-white flex flex-col shadow-sm border-0">

      {/* LOGO */}
      <div className="p-5 flex items-center gap-3">
        <div className="w-9 h-9 rounded-lg bg-gradient-to-r from-purple-500 to-blue-500 flex items-center justify-center text-white font-bold">
          ⚡
        </div>
        <div>
          <h2 className="text-sm font-semibold text-gray-800">Nexus</h2>
          <p className="text-xs text-gray-400">Admin Panel</p>
        </div>
      </div>

      {/* MENU */}
      <div className="flex-1 px-3 space-y-1">

        {/* ACTIVE */}
        <div className="flex items-center gap-3 px-3 py-2 rounded-lg bg-gradient-to-r from-purple-500 to-blue-500 text-white cursor-pointer">
          <LayoutDashboard size={18} />
          <span className="text-sm">Dashboard</span>
          <span className="ml-auto text-xs bg-red-500 px-2 py-0.5 rounded-full">
            New
          </span>
        </div>

        {/* ITEMS */}
        <div className="flex items-center gap-3 px-3 py-2 rounded-lg text-gray-600 hover:bg-gray-100 cursor-pointer">
          <BarChart3 size={18} />
          <span className="text-sm">Analytics</span>
        </div>

        <div className="flex items-center gap-3 px-3 py-2 rounded-lg text-gray-600 hover:bg-gray-100 cursor-pointer">
          <Users size={18} />
          <span className="text-sm">Users</span>
          <span className="ml-auto text-xs bg-gray-200 px-2 py-0.5 rounded-full">
            2.4k
          </span>
        </div>

        <div className="flex items-center gap-3 px-3 py-2 rounded-lg text-gray-600 hover:bg-gray-100 cursor-pointer">
          <ShoppingCart size={18} />
          <span className="text-sm">E-commerce</span>
        </div>

        <div className="flex items-center gap-3 px-3 py-2 rounded-lg text-gray-600 hover:bg-gray-100 cursor-pointer">
          <Package size={18} />
          <span className="text-sm">Inventory</span>
          <span className="ml-auto text-xs bg-gray-200 px-2 py-0.5 rounded-full">
            847
          </span>
        </div>

        <div className="flex items-center gap-3 px-3 py-2 rounded-lg text-gray-600 hover:bg-gray-100 cursor-pointer">
          <CreditCard size={18} />
          <span className="text-sm">Transactions</span>
        </div>

        <div className="flex items-center gap-3 px-3 py-2 rounded-lg text-gray-600 hover:bg-gray-100 cursor-pointer">
          <MessageCircle size={18} />
          <span className="text-sm">Messages</span>
          <span className="ml-auto text-xs bg-red-500 text-white px-2 py-0.5 rounded-full">
            12
          </span>
        </div>

        <div className="flex items-center gap-3 px-3 py-2 rounded-lg text-gray-600 hover:bg-gray-100 cursor-pointer">
          <Calendar size={18} />
          <span className="text-sm">Calendar</span>
        </div>

        <div className="flex items-center gap-3 px-3 py-2 rounded-lg text-gray-600 hover:bg-gray-100 cursor-pointer">
          <FileText size={18} />
          <span className="text-sm">Reports</span>
        </div>

        <div className="flex items-center gap-3 px-3 py-2 rounded-lg text-gray-600 hover:bg-gray-100 cursor-pointer">
          <Settings size={18} />
          <span className="text-sm">Settings</span>
        </div>

      </div>

      {/* PROFILE */}
      <div className="p-4 border-t flex items-center gap-3">
        <img
          src="https://i.pravatar.cc/40"
          className="w-9 h-9 rounded-full"
        />
        <div>
          <p className="text-sm font-medium text-gray-700">
            Muhammad Umair
          </p>
          <p className="text-xs text-gray-400">Administrator</p>
        </div>
      </div>

    </div>
  );
}