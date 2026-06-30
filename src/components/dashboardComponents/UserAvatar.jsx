import React from "react";

export default function UserAvatar() {
  const user = { name: "John Doe", status: "online" }; // Replace with dynamic user data

  // Map status to color
  const statusColor = {
    online: "bg-green-500",
    offline: "bg-gray-400",
    away: "bg-yellow-500",
  };

  return (
    <div className="relative w-10 h-10">
      {/* Circle with initials */}
      <div className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center text-white font-semibold text-sm hover:scale-105 transition-transform cursor-pointer">
        {user.name
          .split(" ")
          .map((n) => n[0])
          .join("")}
      </div>

      {/* Status dot */}
      <span
        className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-white ${
          statusColor[user.status]
        }`}
      ></span>
    </div>
  );
}