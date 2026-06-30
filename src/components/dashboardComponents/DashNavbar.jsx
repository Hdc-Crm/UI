import UserAvatar from "./UserAvatar";
export default function Navbar() {
  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.href = "/";
  };

  return (
    <div className="h-16 bg-slate-800 text-white flex items-center justify-between px-6 shadow">
      
      {/* Left Section */}
      <h3 className="text-lg font-semibold tracking-wide">
        CRM Dashboard
      </h3>

      {/* Right Section */}
      <div className="flex items-center gap-4">
        

 <div className="flex justify-end items-center p-4 bg-slate-800 text-white gap-4">
      <UserAvatar /></div>

        {/* Logout Button */}
        <button
          onClick={handleLogout}
          className="bg-red-500 hover:bg-red-600 transition px-4 py-1.5 rounded-lg text-sm font-medium"
        >
          Logout
        </button>
      </div>
    </div>
  );
}