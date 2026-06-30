/** @format */

import { useState } from "react";
import DashboardLayout from "../layouts/DashboardLayout";
import { useNavigate } from "react-router-dom";

export default function NewDeal() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: "",
    value: "",
    stage: "negotiation",
    lead: "",
    assignedTo: "",
    probability: 50,
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("http://localhost:5000/deals", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok) {
        alert("Deal added successfully!");
        navigate("/deals");
      } else {
        alert(data.message || "Failed to add deal");
      }
    } catch (err) {
      console.error(err);
      alert("Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout>
      <h1 className="text-2xl font-bold mb-6">Add New Deal</h1>

      <form
        onSubmit={handleSubmit}
        className="max-w-md bg-white p-6 rounded-xl shadow space-y-4"
      >
        {/* Deal Name */}
        <div>
          <label className="block text-gray-700 font-medium mb-1">
            Deal Name
          </label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
            className="w-full border border-gray-300 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Value */}
        <div>
          <label className="block text-gray-700 font-medium mb-1">
            Value ($)
          </label>
          <input
            type="number"
            name="value"
            value={formData.value}
            onChange={handleChange}
            required
            className="w-full border border-gray-300 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Stage */}
        <div>
          <label className="block text-gray-700 font-medium mb-1">Stage</label>
          <select
            name="stage"
            value={formData.stage}
            onChange={handleChange}
            className="w-full border border-gray-300 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="negotiation">Negotiation</option>
            <option value="proposal">Proposal</option>
            <option value="closed-won">Closed Won</option>
            <option value="closed-lost">Closed Lost</option>
          </select>
        </div>

        {/* Probability */}
        <div>
          <label className="block text-gray-700 font-medium mb-1">
            Probability (%)
          </label>
          <input
            type="number"
            name="probability"
            value={formData.probability}
            onChange={handleChange}
            min="0"
            max="100"
            className="w-full border border-gray-300 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="bg-blue-500 hover:bg-blue-600 text-white font-medium px-4 py-2 rounded-lg transition"
        >
          {loading ? "Saving..." : "Add Deal"}
        </button>
      </form>
    </DashboardLayout>
  );
}
