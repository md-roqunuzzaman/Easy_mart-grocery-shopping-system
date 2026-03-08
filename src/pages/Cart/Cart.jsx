import { useQuery, useQueryClient } from "@tanstack/react-query";
import useAxios from "../../hooks/useAxios";
import useAuth from "../../hooks/useAuth";
import { MdDelete } from "react-icons/md";
import { useNavigate } from "react-router";

const Cart = () => {
  const axiosSecure = useAxios();
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const { data: cartItems = [], refetch } = useQuery({
    queryKey: ["cart", user?.email],
    queryFn: async () => {
      const res = await axiosSecure.get(`/carts/${user.email}`);
      return res.data;
    },
    enabled: !!user,
  });

  const handleDelete = async (productId) => {
    await axiosSecure.delete(`/cart/${user.email}/${productId}`);
    queryClient.invalidateQueries(["cart"]);
    queryClient.invalidateQueries(["cart-count"]);
    refetch();
  };

  const totalPrice = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  const handlePay = () => {
    navigate("/checkout");
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h2 className="text-3xl font-bold mb-8">🛒 Shopping Cart</h2>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          {cartItems.length === 0 && (
            <p className="text-gray-500">Your cart is empty</p>
          )}

          {cartItems.map((item) => (
            <div
              key={item._id}
              className="flex items-center gap-6 bg-white shadow-md p-4 rounded-xl hover:shadow-lg transition"
            >
              <img
                src={item.image}
                className="w-24 h-24 object-cover rounded-lg"
              />

              <div className="flex-1">
                <h3 className="font-semibold text-lg">{item.name}</h3>

                <p className="text-gray-500 text-sm mt-1">
                  Price: ${item.price}
                </p>

                <p className="text-sm mt-1">
                  Quantity:{" "}
                  <span className="font-semibold">{item.quantity}</span>
                </p>
              </div>

              <div className="text-right">
                <p className="font-bold text-green-600 mb-2">
                  ${item.price * item.quantity}
                </p>

                <button
                  onClick={() => handleDelete(item.productId)}
                  className="text-red-500 hover:text-red-700"
                >
                  <MdDelete size={26} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div className="bg-white shadow-lg rounded-xl p-6 h-fit">
          <h3 className="text-xl font-bold mb-4">Order Summary</h3>

          <div className="flex justify-between mb-3">
            <span>Items</span>
            <span>{cartItems.length}</span>
          </div>

          <div className="flex justify-between mb-3">
            <span>Subtotal</span>
            <span>${totalPrice}</span>
          </div>

          <div className="flex justify-between mb-3">
            <span>Shipping</span>
            <span className="text-green-600">Free</span>
          </div>

          <hr className="my-4" />

          <div className="flex justify-between text-lg font-bold">
            <span>Total</span>
            <span>${totalPrice}</span>
          </div>

          <button
            onClick={handlePay}
            className="w-full mt-6 bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg font-semibold transition"
          >
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cart;
