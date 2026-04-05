import { LayoutDashboard, Users, BarChart3, ClipboardList, Settings } from "lucide-react";
import { cn } from "@/lib/utils";
import { useLocation, useNavigate } from "react-router-dom";

const menuItems = [
  { name: "Dashboard", icon: LayoutDashboard, path: "/dashboard" },
  { name: "Leads", icon: Users, path: "/leads" },
  { name: "Deals", icon: BarChart3, path: "/deals" },
  { name: "Tasks", icon: ClipboardList, path: "/tasks" },
  { name: "Settings", icon: Settings, path: "/settings" },
];

export default function Sidebar() {
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <div className="h-screen w-64 bg-white border-r p-4 flex flex-col">
      {/* Logo */}
      <div className="flex items-center gap-2 mb-8">
    <img src="/logo.jpeg" alt="Logo" className="h-10 w-10" />
        <h1 className="text-lg font-semibold">CRM</h1>
      </div>

      {/* Menu */}
      <div className="flex flex-col gap-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;

          return (
            <div
              key={item.name}
              onClick={() => navigate(item.path)}
              className={cn(
                "flex items-center gap-3 px-3 py-2 rounded-lg cursor-pointer transition-all duration-200",
                isActive
                  ? "bg-blue-500 text-white"
                  : "text-gray-600 hover:bg-gray-100",
                 
            
              )}
            >
              <Icon className="w-5 h-5" />
              <span>{item.name}</span>
            </div>
          );
        })}
      </div>

      {/* Bottom */}
      <div className="mt-auto text-sm text-gray-400">
        © 2026 CRM System
      </div>
    </div>
  );
}