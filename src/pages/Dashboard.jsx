import React, { useContext, useState } from "react";
import DashboardNavbar from "@/components/homePageComponents/DashboardPreview";
import { AuthContext } from "@/context/AuthContext";

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar / Navbar */}
      <DashboardNavbar collapsed={collapsed} setCollapsed={setCollapsed} />

      {/* Main Content */}
      <main
        className={`pt-16 px-6 md:px-10 transition-all duration-300 ${
          collapsed ? "ml-20" : "ml-64"
        }`}
      >
        <div className="max-w-7xl mx-auto">
          {/* Welcome Section */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">
              Hello {user?.name || "User"}!
            </h1>
            <p className="text-gray-600">
              Here's what's happening with your business today.
            </p>
          </div>

          {/* Dashboard Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-gray-600 text-sm font-medium mb-2">
                Total Customers
              </h3>
              <p className="text-3xl font-bold text-gray-900">1,234</p>
              <p className="text-xs text-green-600 mt-2">
                +12% from last month
              </p>
            </div>
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-gray-600 text-sm font-medium mb-2">
                Active Leads
              </h3>
              <p className="text-3xl font-bold text-gray-900">287</p>
              <p className="text-xs text-green-600 mt-2">+8% from last month</p>
            </div>
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-gray-600 text-sm font-medium mb-2">
                Conversion Rate
              </h3>
              <p className="text-3xl font-bold text-gray-900">24.5%</p>
              <p className="text-xs text-red-600 mt-2">-2.1% from last month</p>
            </div>
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-gray-600 text-sm font-medium mb-2">
                Revenue
              </h3>
              <p className="text-3xl font-bold text-gray-900">$45,231</p>
              <p className="text-xs text-green-600 mt-2">
                +18% from last month
              </p>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              Recent Activity
            </h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between py-3 border-b border-gray-200">
                <div>
                  <p className="font-medium text-gray-900">
                    New lead from John Doe
                  </p>
                  <p className="text-sm text-gray-500">2 hours ago</p>
                </div>
                <span className="px-3 py-1 bg-blue-100 text-blue-800 text-xs font-medium rounded-full">
                  New
                </span>
              </div>
              <div className="flex items-center justify-between py-3 border-b border-gray-200">
                <div>
                  <p className="font-medium text-gray-900">
                    Customer contacted via email
                  </p>
                  <p className="text-sm text-gray-500">5 hours ago</p>
                </div>
                <span className="px-3 py-1 bg-green-100 text-green-800 text-xs font-medium rounded-full">
                  Email
                </span>
              </div>
              <div className="flex items-center justify-between py-3">
                <div>
                  <p className="font-medium text-gray-900">
                    Deal closed with Acme Corp
                  </p>
                  <p className="text-sm text-gray-500">1 day ago</p>
                </div>
                <span className="px-3 py-1 bg-yellow-100 text-yellow-800 text-xs font-medium rounded-full">
                  Deal
                </span>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
