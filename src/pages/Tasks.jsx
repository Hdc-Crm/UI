
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import DashboardLayout from "../layouts/DashboardLayout";

export default function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const res = await fetch("http://localhost:5000/tasks", {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        });
        const data = await res.json();
        setTasks(data.tasks || []);
      } catch (err) {
        console.error(err);
        alert("Failed to fetch tasks");
      } finally {
        setLoading(false);
      }
    };
    fetchTasks();
  }, []);

  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to delete this task?")) return;

    try {
      const res = await fetch(`http://localhost:5000/tasks/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      const data = await res.json();
      if (data.success) setTasks(tasks.filter((task) => task.id !== id));
      else alert(data.message || "Failed to delete task");
    } catch (err) {
      console.error(err);
      alert("Something went wrong!");
    }
  };

  const handleToggleComplete = async (id, status) => {
    const newStatus = status === "COMPLETED" ? "PENDING" : "COMPLETED";
    try {
      const res = await fetch(`http://localhost:5000/tasks/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify({ status: newStatus }),
      });
      const data = await res.json();
      if (data.success) {
        setTasks(tasks.map((task) => (task.id === id ? { ...task, status: newStatus } : task)));
      } else alert(data.message || "Failed to update task");
    } catch (err) {
      console.error(err);
      alert("Something went wrong!");
    }
  };

  return (
    <DashboardLayout>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Tasks</h1>
        <Link
          to="/tasks/new"
          className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition"
        >
          + Add Task
        </Link>
      </div>

      {loading ? (
        <p>Loading tasks...</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white rounded-xl shadow">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-6 py-3 text-left text-gray-600">Title</th>
                <th className="px-6 py-3 text-left text-gray-600">Priority</th>
                <th className="px-6 py-3 text-left text-gray-600">Status</th>
                <th className="px-6 py-3 text-left text-gray-600">Actions</th>
              </tr>
            </thead>
            <tbody>
              {tasks.map((task) => (
                <tr key={task.id} className="border-b hover:bg-gray-50">
                  <td className="px-6 py-3">{task.title}</td>
                  <td className="px-6 py-3">
                    <span
                      className={`px-3 py-1 rounded-full text-white text-sm ${getPriorityBadge(
                        task.priority
                      )}`}
                    >
                      {task.priority}
                    </span>
                  </td>
                  <td className="px-6 py-3">
                    <span
                      className={`px-3 py-1 rounded-full text-white text-sm ${getStatusBadge(
                        task.status
                      )}`}
                    >
                      {task.status}
                    </span>
                  </td>
                  <td className="px-6 py-3 flex gap-2">
                    <Link
                      to={`/tasks/edit/${task.id}`}
                      className="bg-yellow-400 hover:bg-yellow-500 text-white px-3 py-1 rounded"
                    >
                      Edit
                    </Link>
                    <button
                      onClick={() => handleDelete(task.id)}
                      className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
                    >
                      Delete
                    </button>
                    <button
                      onClick={() => handleToggleComplete(task.id, task.status)}
                      className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded"
                    >
                      Toggle Complete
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

// // Helper functions
// function getStatusBadge(status) {
//   switch (status) {
//     case "PENDING":
//       return "bg-yellow-500";
//     case "IN_PROGRESS":
//       return "bg-blue-500";
//     case "COMPLETED":
//       return "bg-green-500";
//     default:
//       return "bg-gray-500";
//   }
// }

// function getPriorityBadge(priority) {
//   switch (priority) {
//     case "HIGH":
//       return "bg-red-500";
//     case "MEDIUM":
//       return "bg-yellow-500";
//     case "LOW":
//       return "bg-green-500";
//     default:
//       return "bg-gray-500";
//   }
// }