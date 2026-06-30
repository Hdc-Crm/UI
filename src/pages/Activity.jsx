/** @format */

import { useState, useEffect } from "react";
import DashboardLayout from "../layouts/DashboardLayout";

export default function Activities() {
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchActivities = async () => {
      try {
        const res = await fetch("http://localhost:5000/activities", {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        });
        const data = await res.json();
        setActivities(data.activities || data || []);
      } catch (err) {
        console.error(err);
        alert("Failed to fetch activities");
      } finally {
        setLoading(false);
      }
    };
    fetchActivities();
  }, []);

  const getActivityBadge = (action) => {
    if (!action) return "bg-gray-500";

    const actionType = action.toLowerCase();

    if (actionType.includes("lead")) {
      return "bg-blue-500";
    } else if (actionType.includes("deal")) {
      return "bg-green-500";
    } else if (actionType.includes("task")) {
      return "bg-yellow-500";
    } else if (actionType.includes("status")) {
      return "bg-purple-500";
    }

    return "bg-gray-500";
  };

  const getActivityLabel = (action) => {
    if (!action) return "Unknown";
    return action
      .split("_")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  };

  return (
    <DashboardLayout>
      <h1 className="text-2xl font-bold mb-6">Activities</h1>

      {loading ? (
        <p>Loading activities...</p>
      ) : activities.length === 0 ? (
        <p className="text-gray-500">No activities found</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white rounded-xl shadow">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-6 py-3 text-left text-gray-600">Action</th>
                <th className="px-6 py-3 text-left text-gray-600">Type</th>
                <th className="px-6 py-3 text-left text-gray-600">User</th>
                <th className="px-6 py-3 text-left text-gray-600">Date</th>
                <th className="px-6 py-3 text-left text-gray-600">Details</th>
              </tr>
            </thead>
            <tbody>
              {activities.map((act) => (
                <tr key={act._id} className="border-b hover:bg-gray-50">
                  <td className="px-6 py-3 font-medium">
                    {getActivityLabel(act.action)}
                  </td>
                  <td className="px-6 py-3">
                    <span
                      className={`px-3 py-1 rounded-full text-white text-sm font-semibold ${getActivityBadge(
                        act.action,
                      )}`}
                    >
                      {act.action
                        ? act.action.split("_")[0].toUpperCase()
                        : "N/A"}
                    </span>
                  </td>
                  <td className="px-6 py-3">{act.user?.name || "Unknown"}</td>
                  <td className="px-6 py-3">
                    {new Date(act.createdAt).toLocaleString()}
                  </td>
                  <td className="px-6 py-3 text-sm text-gray-600">
                    {act.lead?.name || act.deal?.name || act.task?.title || "-"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </DashboardLayout>
  );
}
