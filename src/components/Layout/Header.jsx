import React, { useEffect, useState } from "react";
import { Bell, Search, Moon, Sun, Settings } from "lucide-react";

export default function Header() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "dark") {
      document.documentElement.classList.add("dark");
      setDark(true);
    } else {
      document.documentElement.classList.remove("dark");
      setDark(false);
    }
  }, []);

  const toggleTheme = () => {
    if (dark) {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
      setDark(false);
    } else {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
      setDark(true);
    }
  };

  return (
    <div className="bg-white px-6 py-4 flex justify-between items-center border-b sticky top-0 z-10">

      {/* LEFT */}
      <div>
        <h2 className="text-xl font-semibold text-gray-800">
          Dashboard
        </h2>
        <p className="text-sm text-gray-500">
          Welcome back, Umair! Here's what's happening today.
        </p>
      </div>

      {/* CENTER SEARCH (LIKE SCREENSHOT) */}
      <div className="flex-1 flex justify-center">
        <div className="w-[400px] flex items-center bg-gray-100 px-4 py-2 rounded-full shadow-sm">
          <Search size={16} className="text-gray-400" />
          <input
            type="text"
            placeholder="Search anything..."
            className="bg-transparent outline-none ml-2 w-full text-sm"
          />
        </div>
      </div>

      {/* RIGHT */}
      <div className="flex items-center gap-4">

        {/* DARK MODE */}
        <button
          onClick={toggleTheme}
          className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition"
        >
          {dark ? (
            <Sun size={18} className="text-yellow-500" />
          ) : (
            <Moon size={18} className="text-gray-700" />
          )}
        </button>

        {/* NEW BUTTON */}
        <button className="bg-gradient-to-r from-purple-500 to-blue-500 text-white px-4 py-2 rounded-lg text-sm">
          + New
        </button>

        {/* NOTIFICATION */}
        <div className="relative">
          <Bell size={20} className="text-gray-600" />
          <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></span>
        </div>

        {/* SETTINGS ICON (ADDED ✅) */}
        <button className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200">
          <Settings size={18} className="text-gray-600" />
        </button>

        {/* PROFILE */}
        <div className="flex items-center gap-2 cursor-pointer">
          <img
            src="https://i.pravatar.cc/40"
            className="w-9 h-9 rounded-full"
          />
          <span className="text-sm text-gray-700">
            Muhammad Umair
          </span>
        </div>

      </div>
    </div>
  );
}