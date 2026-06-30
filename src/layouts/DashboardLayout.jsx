import Navbar from "@/components/dashboardComponents/DashNavbar";
import Sidebar from "@/components/dashboardComponents/DashSidebar";

export default function DashboardLayout({ children }) {
  return (
    <div style={{ display: "flex" }}>
      <Sidebar />

      <div style={{ flex: 1 }}>
        <Navbar />

        <div style={{ padding: "20px" }}>
          {children}
        </div>
      </div>
    </div>
  );
}