import { NavLink, useNavigate } from "react-router";
import {
  Home,
  Users,
  ShoppingCart,
  ArrowLeft,
  PlusCircle,
  Package,
  List,
  X,
} from "lucide-react";

import useUserRole from "../hooks/useUserRole";

const Sidebar = ({ open, closeMenu }) => {
  const { role, loading } = useUserRole();
  const navigate = useNavigate();

  // if (loading || role === null) {
  //   return (
  //     <div className="w-72 h-screen flex justify-center items-center bg-white shadow-xl fixed left-0 top-0">
  //       <span className="loading loading-spinner loading-lg" />
  //     </div>
  //   );
  // }

  return (
    <aside
      className={`
      fixed top-0 left-0 z-40 h-screen w-72 bg-white shadow-xl p-5
      transform transition-transform duration-300
      md:translate-x-0
      ${open ? "translate-y-0" : "-translate-y-full"}
      md:translate-y-0
    `}
    >
      {/* Mobile Close Button */}
      <div className="md:hidden flex justify-end mb-4">
        <button onClick={closeMenu}>
          <X size={20} />
        </button>
      </div>

      <h2 className="text-2xl font-bold text-green-600 mb-6 text-center">
        EasyMart Admin hey
      </h2>

      <ul className="space-y-2">
        <NavLink
          to="/dashboard"
          onClick={closeMenu}
          className={({ isActive }) =>
            `flex items-center gap-3 px-4 py-3 rounded-xl transition
            ${isActive ? "bg-green-500 text-white shadow" : "hover:bg-gray-100"}`
          }
        >
          <Home size={18} />
          Dashboard
        </NavLink>

        {role === "admin" && (
          <>
            <NavLink
              to="/dashboard/users"
              onClick={closeMenu}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-xl transition
                ${isActive ? "bg-green-500 text-white shadow" : "hover:bg-gray-100"}`
              }
            >
              <Users size={18} />
              Users
            </NavLink>

            <NavLink
              to="/dashboard/orderManagement"
              onClick={closeMenu}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-xl transition
                ${isActive ? "bg-green-500 text-white shadow" : "hover:bg-gray-100"}`
              }
            >
              <ShoppingCart size={18} />
              Orders
            </NavLink>

            <NavLink
              to="/dashboard/addProduct"
              onClick={closeMenu}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-xl transition
                ${isActive ? "bg-green-500 text-white shadow" : "hover:bg-gray-100"}`
              }
            >
              <PlusCircle size={18} />
              Add Product
            </NavLink>

            <NavLink
              to="/dashboard/manageProduct"
              onClick={closeMenu}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-xl transition
                ${isActive ? "bg-green-500 text-white shadow" : "hover:bg-gray-100"}`
              }
            >
              <List size={18} />
              Manage Products
            </NavLink>
          </>
        )}
      </ul>

      {/* Bottom Buttons */}
      <div className="space-y-3 mt-6">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center justify-center gap-2 w-full px-4 py-3 bg-gray-800 text-white rounded-xl"
        >
          <ArrowLeft size={18} />
          Back
        </button>

        <button
          onClick={() => navigate("/")}
          className="w-full px-4 py-3 bg-red-500 text-white rounded-xl"
        >
          Home
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
