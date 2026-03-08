import { useState } from "react";
import { Menu, Home, Users, Settings, ShoppingCart, X } from "lucide-react";
import { NavLink } from "react-router";

const Dashboard = () => {
  const [open, setOpen] = useState(false);

  const menuItems = [
    { name: "Home", icon: <Home size={18} /> },
    { name: "Users", path: "/dashboard/users", icon: <Users size={18} /> },
    { name: "Orders", icon: <ShoppingCart size={18} /> },
    { name: "Settings", icon: <Settings size={18} /> },
  ];

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-gray-100 to-gray-200">
      {/* ⭐ Sidebar */}
      <aside
        className={`fixed lg:static z-50 w-72 h-screen bg-white/80 backdrop-blur-xl shadow-xl p-6 transition-transform duration-300
        ${open ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0`}
      >
        <h2 className="text-2xl font-bold text-green-600 mb-8">
          EasyMart Admin
        </h2>

        <ul className="space-y-3">
          {menuItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-lg transition
        ${isActive ? "bg-green-500 text-white" : "hover:bg-gray-100"}`
              }
            >
              {item.icon}
              <span className="font-medium text-sm">{item.name}</span>
            </NavLink>
          ))}
        </ul>
      </aside>

      {/* ⭐ Main Content */}
      <main className="flex-1 p-6 lg:ml-72">
        {/* Mobile Menu */}
        <button
          className="lg:hidden mb-6 bg-white p-2 rounded-xl shadow"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>

        {/* Dashboard Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-800">
            Dashboard Overview
          </h1>
          <p className="text-gray-500 mt-2">Welcome back, Admin 👋</p>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl shadow hover:shadow-xl transition">
            <h3 className="text-gray-500">Total Users</h3>
            <p className="text-3xl font-bold mt-2">1,240</p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow hover:shadow-xl transition">
            <h3 className="text-gray-500">Orders</h3>
            <p className="text-3xl font-bold mt-2">320</p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow hover:shadow-xl transition">
            <h3 className="text-gray-500">Revenue</h3>
            <p className="text-3xl font-bold mt-2">$12,400</p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
