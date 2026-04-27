import Sidebar from "./components/Layout/Sidebar";
import Header from "./components/Layout/Header";
import StatsCard from "./components/Layout/StatsCard";
import OrdersTable from "./components/Layout/OrdersTable";
import ActivityFeed from "./components/Layout/ActivityFeed";
import TopProducts from "./components/Layout/TopProducts";
import { RevenueChart } from "./components/Layout/RevenueChart";
import { SalesChart } from "./components/Layout/SalesChart";

export default function App() {
  return (
    <div className="flex bg-gray-100 h-screen">

      {/* SIDEBAR */}
      <Sidebar />

      {/* MAIN */}
      <div className="flex-1 overflow-y-auto">

        {/* HEADER */}
        <Header />

       <div className="p-4 space-y-4">

  {/* STATS */}
  <div className="grid grid-cols-4 gap-3">
    <StatsCard title="Total Revenue" value="$124,563" change="+12.5%" color="green" />
    <StatsCard title="Active Users" value="8,549" change="+8.2%" color="blue" />
    <StatsCard title="Total Orders" value="2,847" change="+15.3%" color="purple" />
    <StatsCard title="Page Views" value="45,892" change="-2.1%" color="orange" />
  </div>

  {/* CHARTS */}
  <div className="grid grid-cols-3 gap-3">
    <div className="col-span-2">
      <RevenueChart />
    </div>
    <SalesChart />
  </div>

  {/* TABLE + ACTIVITY */}
  <div className="grid grid-cols-3 gap-3 -mt-15">
    <div className="col-span-2">
      <OrdersTable />
    </div>
    <ActivityFeed />
  </div>

  <div className="-mt-50 grid grid-cols-3 gap-1">
    <div className="col-span-2">
      <TopProducts />
    </div>
  </div>

</div>
      </div>
    </div>
  );
}