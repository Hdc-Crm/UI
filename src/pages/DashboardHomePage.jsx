// HomePage.jsx
import React from "react";
import Navbar from "@/components/homePageComponents/Navbar";
import Dashboard from "./Dashboard";
import Dashboardhomepage from "./DashboardHomePage";

import { Plus, BarChart2, FileText, Bell } from "lucide-react";

// Dummy data for cards, leads, revenue
const topMetrics = [
  { title: "Total Leads", value: 120 },
  { title: "Active Projects", value: 8 },
  { title: "Open Tasks", value: 15 },
  { title: "Revenue This Month", value: "$12,500" },
];

const leads = [
  {
    name: "John Doe",
    contact: "john@example.com",
    status: "Pending",
    nextFollowUp: "2026-04-05",
  },
  {
    name: "Jane Smith",
    contact: "jane@example.com",
    status: "Contacted",
    nextFollowUp: "2026-04-03",
  },
  {
    name: "Mike Johnson",
    contact: "mike@example.com",
    status: "Won",
    nextFollowUp: "N/A",
  },
  {
    name: "Sara Lee",
    contact: "sara@example.com",
    status: "Lost",
    nextFollowUp: "N/A",
  },
];

const recentActivities = [
  { activity: "Lead John Doe added", time: "2 hours ago" },
  { activity: "Task 'Website Update' completed", time: "Yesterday" },
  { activity: "Revenue report generated", time: "3 days ago" },
];

const HomePage = () => {
  return (
    <div className="p-6 space-y-6">
      {/* Welcome Section */}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Welcome, Bishal!</h1>
        <Bell className="w-6 h-6 cursor-pointer" />
      </div>

      {/* Top Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {topMetrics.map((metric, idx) => (
          <div
            key={idx}
            className="bg-white shadow rounded p-4 flex flex-col items-start"
          >
            <span className="text-gray-500">{metric.title}</span>
            <span className="text-2xl font-bold">{metric.value}</span>
          </div>
        ))}
      </div>

      {/* Quick Action Buttons */}
      <div className="flex flex-wrap gap-4 mt-4">
        <button className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
          <Plus className="w-4 h-4" /> Add New Lead
        </button>
        <button className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">
          <FileText className="w-4 h-4" /> Create Task
        </button>
        <button className="flex items-center gap-2 bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700">
          <BarChart2 className="w-4 h-4" /> View Reports
        </button>
      </div>

      {/* Lead Table */}
      <div className="overflow-x-auto mt-6 bg-white shadow rounded">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-2 text-left text-gray-600">Lead Name</th>
              <th className="px-4 py-2 text-left text-gray-600">Contact</th>
              <th className="px-4 py-2 text-left text-gray-600">Status</th>
              <th className="px-4 py-2 text-left text-gray-600">
                Next Follow-Up
              </th>
            </tr>
          </thead>
          <tbody>
            {leads.map((lead, idx) => (
              <tr key={idx} className="border-b hover:bg-gray-50">
                <td className="px-4 py-2">{lead.name}</td>
                <td className="px-4 py-2">{lead.contact}</td>
                <td className="px-4 py-2">{lead.status}</td>
                <td className="px-4 py-2">{lead.nextFollowUp}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Revenue Chart */}
      <div className="mt-6 bg-white shadow rounded p-4">
        <h2 className="text-lg font-bold mb-4">Revenue Overview</h2>
        {/* Placeholder Chart */}
        <div className="w-full h-64 bg-gray-100 flex items-center justify-center">
          <span className="text-gray-400">[Revenue Chart Here]</span>
        </div>
      </div>

      {/* Recent Activities */}
      <div className="mt-6 bg-white shadow rounded p-4">
        <h2 className="text-lg font-bold mb-4">Recent Activities</h2>
        <ul className="space-y-2">
          {recentActivities.map((act, idx) => (
            <li key={idx} className="flex justify-between border-b py-2">
              <span>{act.activity}</span>
              <span className="text-gray-400 text-sm">{act.time}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default HomePage;
