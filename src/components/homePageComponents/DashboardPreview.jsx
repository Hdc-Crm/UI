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
