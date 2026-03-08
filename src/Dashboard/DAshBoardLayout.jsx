import { Outlet } from "react-router";
import Sidebar from "./Sidebar";
import { useState } from "react";
import { Menu } from "lucide-react";

const DAshBoardLayout = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header Mobile Top Bar */}
      <div className="md:hidden flex items-center justify-between bg-white shadow p-4 fixed top-0 left-0 right-0 z-50">
        <h2 className="font-bold text-green-600">Dashboard</h2>

        <button onClick={() => setOpen(!open)}>
          <Menu size={24} />
        </button>
      </div>

      {/* Sidebar */}
      <Sidebar open={open} closeMenu={() => setOpen(false)} />

      {/* Main Content */}
      <main
        className="
        transition-all duration-300
        md:ml-72
        p-4 md:p-6
        pt-20 md:pt-6
      "
      >
        <Outlet />
      </main>
    </div>
  );
};

export default DAshBoardLayout;
