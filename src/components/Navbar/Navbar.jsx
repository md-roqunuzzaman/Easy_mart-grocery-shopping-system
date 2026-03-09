import { Link, NavLink, useNavigate } from "react-router-dom";
import { useState } from "react";
import useAuth from "../../hooks/useAuth";
import useAxios from "../../hooks/useAxios";
import logo from "../../assets/logo (2).png";
import { Heart, Menu, X } from "lucide-react";
import { FaCartPlus } from "react-icons/fa";
import { useQuery } from "@tanstack/react-query";
import {
  Home,
  ShoppingBag,
  Tag,
  LayoutDashboard,
  ShoppingCart,
  LogOut,
} from "lucide-react";
import useUserRole from "../../hooks/useUserRole";

const Navbar = () => {
  const { user, signout } = useAuth();
  const axios = useAxios();
  const { role } = useUserRole();
  const navigate = useNavigate();

  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [search, setSearch] = useState("");

  // ⭐ Cart Count
  const { data: cartData } = useQuery({
    queryKey: ["cart-count", user?.email],
    queryFn: async () => {
      const res = await axios.get(`/cart-count/${user?.email}`);
      return res.data;
    },
    enabled: !!user,
  });

  // ⭐ Wishlist Count
  const { data: wishlistData } = useQuery({
    queryKey: ["wishlist-count", user?.email],
    queryFn: async () => {
      const res = await axios.get(`/wishlist-count/${user?.email}`);
      return res.data;
    },
    enabled: !!user,
  });

  // ⭐ Search Submit
  const handleSearch = (e) => {
    e.preventDefault();
    if (!search.trim()) return;
    navigate(`/products?search=${search}`);
    setMenuOpen(false);
  };

  // ⭐ Logout
  const handleLogout = () => {
    signout();
    navigate("/");
  };

  return (
    <nav className="bg-white w-11/12 mx-auto mt-5 shadow-sm sticky top-0 z-50 rounded-b-2xl">
      <div className="max-w-7xl mx-auto px-4 md:px-6 flex items-center justify-between py-3">
        {/* Logo */}
        <Link to="/" className="text-2xl font-bold text-green-600">
          <span>Easy Mart</span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-6 font-medium">
          <NavLink to="/" className="hover:text-green-600">
            Home
          </NavLink>
          <NavLink to="/products" className="hover:text-green-600">
            Shop
          </NavLink>
        </div>

        {/* Desktop Search */}
        <form
          onSubmit={handleSearch}
          className="hidden md:flex border rounded-lg overflow-hidden"
        >
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="px-3 py-2 w-64 outline-none"
            placeholder="Search products..."
          />
          <button className="bg-green-600 text-white px-4 hover:bg-green-700">
            Search
          </button>
        </form>

        {/* Right Section */}
        <div className="flex items-center gap-4">
          {/* Wishlist */}
          <Link to="/wishlist" className="relative text-xl">
            <Heart size={22} />
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-1 rounded-full">
              {wishlistData?.count || 0}
            </span>
          </Link>

          {/* Cart */}
          <Link to="/cart" className="relative text-xl">
            <FaCartPlus size={22} />
            <span className="absolute -top-2 -right-2 bg-green-600 text-white text-xs px-1 rounded-full">
              {cartData?.count || 0}
            </span>
          </Link>

          {/* Profile Dropdown */}
          {user ? (
            <div className="relative hidden md:block">
              <button
                onClick={() => setProfileOpen(!profileOpen)}
                className="flex items-center gap-2"
              >
                <img
                  src={user.photoURL || "https://i.ibb.co/4pDNDk1/avatar.png"}
                  alt="profile"
                  className="w-9 h-9 rounded-full border"
                />
              </button>

              {profileOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white shadow-lg rounded-lg p-2">
                  {/* User Name */}
                  <div className="px-3 py-2 font-semibold border-b text-sm">
                    {user.displayName || "User"}
                  </div>

                  {role === "admin" && (
                    <Link
                      to="/dashboard"
                      onClick={() => setProfileOpen(false)}
                      className="block px-3 py-2 hover:bg-gray-100 rounded flex items-center gap-2"
                    >
                      <LayoutDashboard size={16} />
                      Dashboard
                    </Link>
                  )}
                  <Link
                    to="/myOrder"
                    onClick={() => setProfileOpen(false)}
                    className="block px-3 py-2 hover:bg-gray-100 rounded flex items-center gap-2"
                  >
                    <ShoppingCart size={16} />
                    My Orders
                  </Link>

                  <button
                    onClick={handleLogout}
                    className="w-full text-left px-3 py-2 text-red-500 hover:bg-gray-100 rounded flex items-center gap-2"
                  >
                    <LogOut size={16} />
                    Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link
              to="/login"
              className="hidden md:block bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
            >
              Login
            </Link>
          )}

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-2xl"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="md:hidden bg-white shadow-xl rounded-b-2xl p-4 space-y-3 animate-fade">
          <NavLink
            to="/"
            onClick={() => setMenuOpen(false)}
            className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-100 transition"
          >
            <Home size={18} />
            Home
          </NavLink>

          <NavLink
            to="/products"
            onClick={() => setMenuOpen(false)}
            className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-100 transition"
          >
            <ShoppingBag size={18} />
            Shop
          </NavLink>

          <NavLink
            to="/offers"
            onClick={() => setMenuOpen(false)}
            className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-100 transition"
          >
            <Tag size={18} />
            Offers
          </NavLink>

          {!user ? (
            <Link
              to="/login"
              onClick={() => setMenuOpen(false)}
              className="block bg-green-600 text-white text-center py-2 rounded-xl"
            >
              Login
            </Link>
          ) : (
            <div className="space-y-2 border-t pt-2">
              {user?.role === "admin" && (
                <Link
                  to="/dashboard"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center gap-2 p-2 hover:bg-gray-100 rounded"
                >
                  <LayoutDashboard size={18} />
                  Dashboard
                </Link>
              )}

              <Link
                to="/myOrder"
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-2 p-2 hover:bg-gray-100 rounded"
              >
                <ShoppingCart size={18} />
                My Orders
              </Link>

              <button
                onClick={handleLogout}
                className="w-full text-left p-2 text-red-500 hover:bg-gray-100 rounded flex items-center gap-2"
              >
                <LogOut size={18} />
                Logout
              </button>
            </div>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
