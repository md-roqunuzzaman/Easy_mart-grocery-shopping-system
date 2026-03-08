import { useQuery, useQueryClient } from "@tanstack/react-query";
import useAxios from "../../hooks/useAxios";
import useAuth from "../../hooks/useAuth";

import { Heart, ShoppingCart, Trash2 } from "lucide-react";
import Swal from "sweetalert2";

const Wishlist = () => {
  const axios = useAxios();
  const { user } = useAuth();
  const queryClient = useQueryClient();

  const { data: wishlist = [] } = useQuery({
    queryKey: ["wishlist", user?.email],
    queryFn: async () => {
      const res = await axios.get(`/wishlist/${user.email}`);
      return res.data;
    },
    enabled: !!user,
  });

  /* ⭐ Remove Wishlist */
  const handleRemove = async (id) => {
    await axios.delete(`/wishlist/${id}`);

    queryClient.invalidateQueries(["wishlist"]);
    queryClient.invalidateQueries(["wishlist-count"]);

    Swal.fire("Removed ❤️");
  };

  /* ⭐ Buy Now */
  const handleBuy = (product) => {
    window.location.href = `/checkout?product=${product.productId}`;
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h2 className="text-3xl font-bold mb-8 flex items-center gap-2">
        <Heart className="text-red-500" />
        My Wishlist
      </h2>

      {/* ⭐ Grid Layout */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {wishlist.map((item) => (
          <div
            key={item._id}
            className="bg-white shadow-lg rounded-xl overflow-hidden hover:shadow-xl transition group"
          >
            {/* Image */}
            <div className="relative overflow-hidden">
              <img
                src={item.image}
                className="h-56 w-full object-cover group-hover:scale-110 transition duration-500"
              />
            </div>

            {/* Content */}
            <div className="p-4">
              <h3 className="font-semibold text-lg">{item.name}</h3>

              <p className="text-green-600 font-bold mt-1">${item.price}</p>

              {/* Buttons */}
              <div className="flex gap-3 mt-4">
                <button
                  onClick={() => handleBuy(item)}
                  className="flex-1 flex items-center justify-center gap-2 bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition text-sm"
                >
                  <ShoppingCart size={16} />
                  Buy Now
                </button>

                <button
                  onClick={() => handleRemove(item._id)}
                  className="px-4 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {wishlist.length === 0 && (
        <div className="text-center text-gray-500 mt-20">
          Wishlist is empty ❤️
        </div>
      )}
    </div>
  );
};

export default Wishlist;
