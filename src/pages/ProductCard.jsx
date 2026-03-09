import { Heart, Eye } from "lucide-react";
import { useState } from "react";
import { FaCartPlus } from "react-icons/fa";
import { Link, useNavigate } from "react-router";
import useAuth from "../hooks/useAuth";
import useAxios from "../hooks/useAxios";
import Swal from "sweetalert2";
import { useQueryClient } from "@tanstack/react-query";

const ProductCard = ({ product }) => {
  const [quantity, setQuantity] = useState(0);
  const navigate = useNavigate();
  const { user } = useAuth();
  const axiosSecure = useAxios();
  const queryClient = useQueryClient();

  /* ⭐ Cart Add */
  const handleIncrease = async () => {
    if (!user) {
      navigate("/login");
      return;
    }

    const newQty = quantity + 1;
    setQuantity(newQty);

    const cartInfo = {
      userId: user.email,
      productId: product._id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: newQty,
    };

    const res = await axiosSecure.post("/carts", cartInfo);

    if (res.data.success) {
      queryClient.invalidateQueries(["cart"]);
      queryClient.invalidateQueries(["cart-count"]);
      Swal.fire("Success!", "Added To Cart", "success");
    }
  };

  /* ⭐ Cart Remove */
  const handleDecrease = async () => {
    if (!user) return;

    const newQty = quantity - 1;
    if (newQty < 0) return;

    setQuantity(newQty);

    if (newQty === 0) {
      await axiosSecure.delete(`/cart/${user.email}/${product._id}`);
    }

    queryClient.invalidateQueries(["cart"]);
    queryClient.invalidateQueries(["cart-count"]);
  };

  /* ⭐ Wishlist Add */
  const handleWishlist = async () => {
    if (!user) {
      navigate("/login");
      return;
    }

    const res = await axiosSecure.post("/wishlist", {
      userId: user.email,
      productId: product._id,
      name: product.name,
      price: product.price,
      image: product.image,
    });

    if (res.data.success) {
      Swal.fire("❤️ Added to Wishlist");
      queryClient.invalidateQueries(["wishlist-count"]);
    } else {
      Swal.fire("Already in Wishlist");
    }
  };

  return (
    <div className="shadow rounded-xl p-4 group relative overflow-hidden bg-white transition hover:shadow-xl">
      {/* ⭐ Image Section */}
      <div className="relative rounded-lg overflow-hidden">
        <img
          src={product.image}
          className="h-60 w-full object-cover transition duration-500 group-hover:scale-110"
        />

        {/* ❤️ Wishlist */}
        <button
          onClick={handleWishlist}
          className="
          absolute top-4
          -right-12
          group-hover:right-4
          transition-all duration-500
          bg-white p-2 rounded-full shadow hover:bg-red-50
        "
        >
          <Heart className="text-red-500" size={20} />
        </button>

        {/* 👁 Product Details */}
        <Link
          to={`/product/${product._id}`}
          className="
          absolute top-16
          -right-12
          group-hover:right-4
          transition-all duration-500
          bg-white p-2 rounded-full shadow hover:bg-green-50
        "
        >
          <Eye className="text-green-600" size={20} />
        </Link>
      </div>

      {/* ⭐ Product Info */}
      <h2 className="text-lg font-bold mt-3">{product.name}</h2>
      <p className="font-bold">
        Price: <span className="text-green-600 ml-1">${product.price}</span>
      </p>

      {/* ⭐ Cart Section */}
      <div className="mt-4">
        {quantity === 0 ? (
          <button
            onClick={handleIncrease}
            className="w-full flex items-center justify-center gap-2 bg-green-500 text-white py-2 rounded-lg hover:bg-green-600 transition"
          >
            <FaCartPlus />
            Add To Cart
          </button>
        ) : (
          <div className="flex items-center justify-between bg-gray-100 p-2 rounded-lg">
            <button
              onClick={handleDecrease}
              className="px-3 py-1 bg-white rounded hover:bg-gray-200"
            >
              −
            </button>

            <span className="font-semibold">{quantity}</span>

            <button
              onClick={handleIncrease}
              className="px-3 py-1 bg-white rounded hover:bg-gray-200"
            >
              +
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductCard;
