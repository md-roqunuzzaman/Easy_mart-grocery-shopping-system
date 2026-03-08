import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import useAuth from "../../hooks/useAuth";
import useAxios from "../../hooks/useAxios";
import Swal from "sweetalert2";
import { useQueryClient } from "@tanstack/react-query";
import { Heart } from "lucide-react";

const ProductDetails = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const axios = useAxios();
  const queryClient = useQueryClient();

  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    axios.get(`/products/${id}`).then((res) => setProduct(res.data));
  }, [id]);

  if (!product) {
    return <div className="text-center mt-20">Loading...</div>;
  }

  /* Quantity Control */
  const increase = () => setQuantity((q) => q + 1);

  const decrease = () => {
    if (quantity > 1) setQuantity((q) => q - 1);
  };

  /* Cart Add */
  const handleAddToCart = async () => {
    if (!user) {
      return Swal.fire("Login Required", "Please login first", "info");
    }

    try {
      await axios.post("/carts", {
        userId: user.email,
        productId: product._id,
        name: product.name,
        price: product.price,
        image: product.image,
        quantity,
      });

      queryClient.invalidateQueries(["cart"]);
      queryClient.invalidateQueries(["cart-count"]);

      Swal.fire("Success", "Added to cart", "success");
    } catch {
      Swal.fire("Error", "Add to cart failed", "error");
    }
  };

  /* Wishlist */
  const handleWishlist = async () => {
    if (!user) {
      return Swal.fire("Login Required", "Please login first", "info");
    }

    try {
      await axios.post("/wishlist", {
        userId: user.email,
        productId: product._id,
        name: product.name,
        price: product.price,
        image: product.image,
      });

      queryClient.invalidateQueries(["wishlist-count"]);

      Swal.fire("Added", "Wishlist updated", "success");
    } catch {
      Swal.fire("Error", "Wishlist failed", "error");
    }
  };

  return (
    <div className="max-w-6xl mx-auto mt-16 px-4 grid md:grid-cols-2 gap-10">
      {/* Image */}
      <div className="relative group">
        <img
          src={product.image}
          alt={product.name}
          className="w-full rounded-xl shadow-lg transition duration-300 group-hover:scale-105"
        />

        {/* Wishlist */}
        <button
          onClick={handleWishlist}
          className="absolute top-4 right-4 bg-white p-3 rounded-full shadow hover:bg-red-50"
        >
          <Heart size={22} className="text-red-500" />
        </button>
      </div>

      {/* Details */}
      <div>
        <h1 className="text-3xl font-bold text-gray-800">
          Name: {product.name}
        </h1>

        {product.price && (
          <p className="text-2xl text-green-600 font-semibold mt-2">
            Price: ${product.price}
          </p>
        )}

        {/* Description */}
        {product.description && (
          <p className="mt-4 text-gray-600">
            Description:{product.description}
          </p>
        )}

        {/* Key Value Data */}
        <div className="mt-6 border-t pt-4 space-y-3 text-sm">
          {product.category && (
            <div className="flex justify-between">
              <span className="font-medium">Category</span>
              <span>{product.category}</span>
            </div>
          )}

          {product.brand && (
            <div className="flex justify-between">
              <span className="font-medium">Brand</span>
              <span>{product.brand}</span>
            </div>
          )}

          {product.rating && (
            <div className="flex justify-between">
              <span className="font-medium">Rating</span>
              <span>{product.rating}</span>
            </div>
          )}
        </div>

        {/* Quantity */}
        <div className="flex items-center gap-4 mt-8">
          <button
            onClick={decrease}
            className="border px-4 py-2 rounded hover:bg-gray-100"
          >
            -
          </button>

          <span className="font-semibold text-lg w-8 text-center">
            {quantity}
          </span>

          <button
            onClick={increase}
            className="border px-4 py-2 rounded hover:bg-gray-100"
          >
            +
          </button>
        </div>

        {/* Cart Button */}
        <button
          onClick={handleAddToCart}
          className="mt-6 bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 w-full md:w-auto"
        >
          Add To Cart
        </button>
      </div>
    </div>
  );
};

export default ProductDetails;
