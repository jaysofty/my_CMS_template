import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import TicketTable from "./components/TicketTable";

export default function EmailDashboard() {
  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        <Topbar />

        <div className="p-6">
          <h1 className="text-xl font-semibold mb-4">📦 Orders</h1>
          <TicketTable />
        </div>
      </div>
    </div>
  );
}