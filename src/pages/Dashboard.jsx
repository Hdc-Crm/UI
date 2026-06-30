import DashboardLayout from "../layouts/DashboardLayout";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
} from "recharts";

const lineData = [
  { day: "Mon", leads: 5 },
  { day: "Tue", leads: 8 },
  { day: "Wed", leads: 6 },
  { day: "Thu", leads: 10 },
  { day: "Fri", leads: 7 },
];

const pieData = [
  { name: "NEW", value: 12 },
  { name: "CONTACTED", value: 7 },
  { name: "CLOSED", value: 5 },
];

const COLORS = ["#3b82f6", "#facc15", "#10b981"];

export default function Dashboard() {
  return (
    <DashboardLayout>
      <h1 className="text-2xl font-bold mb-6">Dashboard</h1>

      {/* Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        <div className="bg-white p-4 rounded-xl shadow flex flex-col">
          <span className="text-gray-500">Total Leads</span>
          <span className="text-2xl font-bold mt-2">24</span>
        </div>
        <div className="bg-white p-4 rounded-xl shadow flex flex-col">
          <span className="text-gray-500">Contacted</span>
          <span className="text-2xl font-bold mt-2">7</span>
        </div>
        <div className="bg-white p-4 rounded-xl shadow flex flex-col">
          <span className="text-gray-500">Closed Deals</span>
          <span className="text-2xl font-bold mt-2">5</span>
        </div>
        <div className="bg-white p-4 rounded-xl shadow flex flex-col">
          <span className="text-gray-500">New Today</span>
          <span className="text-2xl font-bold mt-2">3</span>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Line Chart */}
        <div className="bg-white p-4 rounded-xl shadow">
          <h2 className="text-lg font-semibold mb-4">Leads Growth</h2>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={lineData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="leads" stroke="#3b82f6" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Pie Chart */}
        <div className="bg-white p-4 rounded-xl shadow">
          <h2 className="text-lg font-semibold mb-4">Lead Status</h2>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={pieData}
                dataKey="value"
                nameKey="name"
                outerRadius={80}
                fill="#8884d8"
                label
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </DashboardLayout>
  );
}