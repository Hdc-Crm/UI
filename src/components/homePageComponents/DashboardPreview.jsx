<<<<<<< HEAD
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { BarChart3, Users, Calendar } from "lucide-react";

export default function DashboardPreview() {
  return (
    <section className="py-24 px-6 bg-linear-to-r from-purple-600 via-blue-500 to-indigo-600">
      <div className="max-w-6xl mx-auto">
        <h3 className="text-4xl font-bold text-center mb-12">
          See Your Dashboard in Action
        </h3>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative bg-zinc-900/70 border border-zinc-800 rounded-2xl p-8 backdrop-blur-xl shadow-2xl overflow-hidden"
        >
          {/* Top Panels */}
          <div className="grid grid-cols-3 gap-6 mb-6">
            <Card className="bg-zinc-800/50 border border-zinc-700 rounded-xl p-4">
              <CardContent className="p-0">
                <div className="flex items-center gap-2 mb-2">
                  <BarChart3 className="w-6 h-6 text-blue-500" />
                  <span className="text-sm text-zinc-400">Sales Today</span>
                </div>
                <h4 className="text-lg font-semibold">$12,430</h4>
              </CardContent>
            </Card>

            <Card className="bg-zinc-800/50 border border-zinc-700 rounded-xl p-4">
              <CardContent className="p-0">
                <div className="flex items-center gap-2 mb-2">
                  <Users className="w-6 h-6 text-blue-500" />
                  <span className="text-sm text-zinc-400">New Leads</span>
                </div>
                <h4 className="text-lg font-semibold">87</h4>
              </CardContent>
            </Card>

            <Card className="bg-zinc-800/50 border border-zinc-700 rounded-xl p-4">
              <CardContent className="p-0">
                <div className="flex items-center gap-2 mb-2">
                  <Calendar className="w-6 h-6 text-blue-500" />
                  <span className="text-sm text-zinc-400">Tasks Pending</span>
                </div>
                <h4 className="text-lg font-semibold">24</h4>
              </CardContent>
            </Card>
          </div>

          {/* Main Dashboard Table */}
          <div className="overflow-x-auto rounded-xl border border-zinc-700 bg-zinc-800/40 p-4">
            <table className="w-full text-left table-auto">
              <thead>
                <tr className="border-b border-zinc-700">
                  <th className="py-2 px-3 text-zinc-400 text-sm">Customer</th>
                  <th className="py-2 px-3 text-zinc-400 text-sm">Status</th>
                  <th className="py-2 px-3 text-zinc-400 text-sm">Last Contact</th>
                  <th className="py-2 px-3 text-zinc-400 text-sm">Value</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { name: 'Acme Corp', status: 'Active', last: '2026-03-28', value: '$1,200' },
                  { name: 'Beta LLC', status: 'Pending', last: '2026-03-27', value: '$3,400' },
                  { name: 'Gamma Inc', status: 'Active', last: '2026-03-26', value: '$2,100' },
                  { name: 'Delta Ltd', status: 'Inactive', last: '2026-03-25', value: '$900' },
                ].map((row, i) => (
                  <tr key={i} className="border-b border-zinc-700 hover:bg-zinc-700/20 transition">
                    <td className="py-2 px-3">{row.name}</td>
                    <td className="py-2 px-3">{row.status}</td>
                    <td className="py-2 px-3">{row.last}</td>
                    <td className="py-2 px-3">{row.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
=======
import React, { useContext, useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { AuthContext } from "@/context/AuthContext";
import {
  Home,
  UserCog,
  BarChart3,
  Settings,
  Menu,
  Activity,
  FileCheck,
  ClipboardMinus,
  ChartBarIncreasing,
} from "lucide-react";

const DashboardNavbar = ({ collapsed, setCollapsed }) => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();

  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const navItems = [
    { name: "Home", path: "/dashboard", icon: Home },
    { name: "Activities", path: "/dashboard/activities", icon: Activity },
    { name: "Reports", path: "/dashboard/reports", icon: ClipboardMinus },
    { name: "Settings", path: "/dashboard/settings", icon: Settings },
    { name: "Tasks", path: "/dashboard/tasks", icon: FileCheck },
    {
      name: "Top Metrics Cards",
      path: "/dashboard/top-metrics",
      icon: ChartBarIncreasing,
    },
    { name: "Lead Table", path: "/dashboard/leads", icon: UserCog },
    {
      name: "Revenue Chart",
      path: "/dashboard/revenue-chart",
      icon: BarChart3,
    },
  ];

  return (
    <div
      className={`fixed top-0 left-0 h-screen bg-black text-white shadow-lg z-50 flex flex-col justify-between transition-all duration-300 ${
        collapsed ? "w-16" : "w-64"
      }`}
    >
      {/* Top */}
      <div>
        {/* Logo + Toggle */}
        <div className="flex items-center justify-between px-4 py-4 border-b border-gray-700">
          {!collapsed && <h1 className="text-xl font-bold">Smart CRM</h1>}
          <button onClick={() => setCollapsed(!collapsed)}>
            <Menu className="w-6 h-6" />
          </button>
        </div>

        {/* Nav Links */}
        <div className="flex flex-col gap-2 mt-4 px-2">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            const Icon = item.icon;

            return (
              <Link
                key={item.name}
                to={item.path}
                className={`flex items-center gap-3 px-3 py-2 rounded-lg transition ${
                  isActive
                    ? "bg-blue-500 text-white"
                    : "text-gray-300 hover:bg-gray-700"
                }`}
              >
                <Icon className="w-5 h-5" />
                {!collapsed && <span>{item.name}</span>}
              </Link>
            );
          })}
        </div>
      </div>

      {/* Bottom User */}
      <div className="px-3 py-4 border-t border-gray-700">
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="flex items-center gap-3 w-full"
        >
          <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold">
            {user?.name?.charAt(0)?.toUpperCase() || "U"}
          </div>
          {!collapsed && <span>{user?.name || "Profile"}</span>}
        </button>

        {menuOpen && !collapsed && (
          <div className="mt-3 bg-white text-black border rounded-lg shadow">
            <Link
              to="/dashboard/settings"
              className="block px-4 py-2 hover:bg-gray-100"
            >
              Settings
            </Link>
            <button
              onClick={handleLogout}
              className="w-full text-left px-4 py-2 text-red-600 hover:bg-red-50"
            >
              Logout
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default DashboardNavbar;
>>>>>>> 3bbe0e069bc4c24ec5aa164fc094083c31c3ca1c
