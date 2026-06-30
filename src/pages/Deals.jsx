import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import DashboardLayout from "../layouts/DashboardLayout";

export default function Deals() {
  const [deals, setDeals] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch deals from backend
  useEffect(() => {
    const fetchDeals = async () => {
      try {
        const res = await fetch("http://localhost:5000/deals", {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        });
        const data = await res.json();
        setDeals(data.deals || []);
      } catch (err) {
        console.error(err);
        alert("Failed to fetch deals");
      } finally {
        setLoading(false);
      }
    };
    fetchDeals();
  }, []);

  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to delete this deal?")) return;

    try {
      const res = await fetch(`http://localhost:5000/deals/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      const data = await res.json();
      if (data.success) setDeals(deals.filter((deal) => deal.id !== id));
      else alert(data.message || "Failed to delete deal");
    } catch (err) {
      console.error(err);
      alert("Something went wrong!");
    }
  };

  return (
    <DashboardLayout>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">All Deals</h1>
        <Link
          to="/deals/new"
          className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition"
        >
          + Add Deal
        </Link>
      </div>

      {loading ? (
        <p>Loading deals...</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white rounded-xl shadow">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-6 py-3 text-left text-gray-600">Deal Name</th>
                <th className="px-6 py-3 text-left text-gray-600">Value</th>
                <th className="px-6 py-3 text-left text-gray-600">Stage</th>
                <th className="px-6 py-3 text-left text-gray-600">Status</th>
                <th className="px-6 py-3 text-left text-gray-600">Actions</th>
              </tr>
            </thead>
            <tbody>
              {deals.map((deal) => (
                <tr key={deal.id} className="border-b hover:bg-gray-50">
                  <td className="px-6 py-3">{deal.name}</td>
                  <td className="px-6 py-3">${deal.value}</td>
                  <td className="px-6 py-3">{deal.stage}</td>
                  <td className="px-6 py-3">
                    <span
                      className={`px-3 py-1 rounded-full text-white text-sm ${getStatusBadge(
                        deal.status
                      )}`}
                    >
                      {deal.status}
                    </span>
                  </td>
                  <td className="px-6 py-3 flex gap-2">
                    <Link
                      to={`/deals/edit/${deal.id}`}
                      className="bg-yellow-400 hover:bg-yellow-500 text-white px-3 py-1 rounded"
                    >
                      Edit
                    </Link>
                    <button
                      onClick={() => handleDelete(deal.id)}
                      className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
                    >
                      Delete
                    </button>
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

// Badge function outside component
function getStatusBadge(status) {
  switch (status) {
    case "PENDING":
      return "bg-yellow-500";
    case "WON":
      return "bg-green-500";
    case "LOST":
      return "bg-red-500";
    default:
      return "bg-gray-500";
  }
}