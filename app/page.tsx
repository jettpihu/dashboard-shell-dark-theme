"use client";

import { useState } from "react";
import {
  LayoutDashboard,
  BarChart3,
  Users,
  Settings,
  Menu,
  X,
} from "lucide-react";

export default function Dashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const navItems = [
    { label: "Dashboard", icon: LayoutDashboard, active: true },
    { label: "Analytics", icon: BarChart3, active: false },
    { label: "Users", icon: Users, active: false },
    { label: "Settings", icon: Settings, active: false },
  ];

  return (
    <div className="min-h-screen bg-black">
      {/* Top Bar */}
      <header className="fixed top-0 left-0 right-0 z-50 h-16 bg-zinc-950 border-b border-zinc-800 flex items-center justify-between px-4 lg:px-6">
        <div className="flex items-center gap-4">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 rounded-lg hover:bg-zinc-800 transition-colors"
          >
            {sidebarOpen ? (
              <X className="w-5 h-5 text-zinc-400" />
            ) : (
              <Menu className="w-5 h-5 text-zinc-400" />
            )}
          </button>
          <h1 className="text-xl font-semibold text-white">Dashboard</h1>
        </div>
        <div className="flex items-center gap-4">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center text-white text-sm font-medium">
            JD
          </div>
        </div>
      </header>

      <div className="flex pt-16">
        {/* Sidebar */}
        <aside
          className={`fixed left-0 top-16 bottom-0 z-40 bg-zinc-950 border-r border-zinc-800 transition-all duration-300 ${
            sidebarOpen ? "w-64" : "w-0 -translate-x-full"
          } overflow-hidden`}
        >
          <nav className="p-4 space-y-1">
            {navItems.map((item) => (
              <a
                key={item.label}
                href="#"
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  item.active
                    ? "bg-purple-500/10 text-purple-400 font-medium"
                    : "text-zinc-400 hover:bg-zinc-800 hover:text-white"
                }`}
              >
                <item.icon className="w-5 h-5" />
                <span>{item.label}</span>
              </a>
            ))}
          </nav>
        </aside>

        {/* Main Content */}
        <main
          className={`flex-1 transition-all duration-300 ${
            sidebarOpen ? "ml-64" : "ml-0"
          }`}
        >
          <div className="p-6 lg:p-8">
            {/* Stat Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div className="bg-zinc-900 rounded-xl border border-zinc-800 p-6 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-medium text-zinc-400">
                    Total Revenue
                  </h3>
                  <div className="p-2 bg-green-500/10 rounded-lg">
                    <svg
                      className="w-5 h-5 text-green-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  </div>
                </div>
                <p className="text-3xl font-bold text-white">$48,294</p>
                <p className="text-sm text-green-400 mt-2">
                  +12.5% from last month
                </p>
              </div>

              <div className="bg-zinc-900 rounded-xl border border-zinc-800 p-6 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-medium text-zinc-400">
                    Active Users
                  </h3>
                  <div className="p-2 bg-blue-500/10 rounded-lg">
                    <svg
                      className="w-5 h-5 text-blue-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                      />
                    </svg>
                  </div>
                </div>
                <p className="text-3xl font-bold text-white">2,847</p>
                <p className="text-sm text-blue-400 mt-2">
                  +8.2% from last month
                </p>
              </div>
            </div>

            {/* Chart Placeholder */}
            <div className="bg-zinc-900 rounded-xl border border-zinc-800 p-6 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-white">
                  Performance Overview
                </h3>
                <div className="flex items-center gap-2">
                  <button className="px-3 py-1.5 text-sm font-medium text-zinc-400 hover:bg-zinc-800 rounded-lg transition-colors">
                    Week
                  </button>
                  <button className="px-3 py-1.5 text-sm font-medium text-white bg-purple-600 rounded-lg">
                    Month
                  </button>
                  <button className="px-3 py-1.5 text-sm font-medium text-zinc-400 hover:bg-zinc-800 rounded-lg transition-colors">
                    Year
                  </button>
                </div>
              </div>
              <div className="h-80 flex items-center justify-center border-2 border-dashed border-zinc-700 rounded-lg bg-zinc-950">
                <div className="text-center">
                  <BarChart3 className="w-12 h-12 text-zinc-600 mx-auto mb-3" />
                  <p className="text-zinc-500 font-medium">Chart Placeholder</p>
                  <p className="text-sm text-zinc-500 mt-1">
                    Connect your data source to visualize metrics
                  </p>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
