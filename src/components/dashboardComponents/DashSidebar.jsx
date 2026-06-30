import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
import { ActivityIcon, Handshake, LayoutDashboard, SquareCheck, Users } from "lucide-react";

export default function Sidebar() {
  const location = useLocation();

  const [collapsed, setCollapsed] = useState(false);
  const [openMenu, setOpenMenu] = useState(null);

  const menu = [
    { name: "Dashboard", path: "/dashboard", icon: <LayoutDashboard size={18} /> },
    {
      name: "Leads",
      icon: <Users size={18} />,
      children: [
        { name: "All Leads", path: "/leads" },
        { name: "New Lead", path: "/leads/new" },
      ],
    },
    {
      name: "Deals", path: "/deals", icon: <Handshake size={18} />
    },
    { name: "Tasks", path: "/tasks", icon: <SquareCheck size={18} /> },
    { name: "Activities", path: "/activities", icon: <ActivityIcon size={18} /> },
  ];

  return (
    <div className={`h-screen bg-slate-900 text-white p-4 ${collapsed ? "w-20" : "w-56"}`}>
      
      <h2 className="text-xl font-bold mb-6">CRM</h2>

      {/* ✅ THIS IS WHERE YOUR CODE GOES */}
      <div className="flex flex-col gap-3">
        {menu.map((item, index) => {
          if (item.children) {
            return (
              <div key={index}>
                <div
                  onClick={() =>
                    setOpenMenu(openMenu === index ? null : index)
                  }
                  className="flex items-center gap-3 px-3 py-2 rounded-lg cursor-pointer hover:bg-slate-800"
                >
                  {item.icon}
                  {!collapsed && item.name}
                </div>

                {!collapsed && openMenu === index && (
                  <div className="ml-6 mt-2 flex flex-col gap-2">
                    {item.children.map((sub) => (
                      <Link
                        key={sub.path}
                        to={sub.path}
                        className={`text-sm px-2 py-1 rounded ${
                          location.pathname === sub.path
                            ? "bg-slate-700"
                            : "text-gray-400 hover:text-white"
                        }`}
                      >
                        {sub.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            );
          }

          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 px-3 py-2 rounded-lg ${
                location.pathname === item.path
                  ? "bg-slate-700"
                  : "text-gray-300 hover:bg-slate-800"
              }`}
            >
              {item.icon}
              {!collapsed && item.name}
            </Link>
          );
        })}
      </div>
    </div>
  );
}