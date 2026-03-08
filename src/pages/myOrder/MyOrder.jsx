import { useQuery } from "@tanstack/react-query";
import useAxios from "../../hooks/useAxios";
import useAuth from "../../hooks/useAuth";

const MyOrders = () => {
  const axios = useAxios();
  const { user } = useAuth();

  const { data: orders = [] } = useQuery({
    queryKey: ["orders", user?.email],
    queryFn: async () => {
      const res = await axios.get(`/orders/${user.email}`);
      return res.data;
    },
    enabled: !!user,
  });

  const getStatusStyle = (status) => {
    if (status === "paid") return "bg-green-100 text-green-700";

    if (status === "pending") return "bg-yellow-100 text-yellow-700";

    return "bg-gray-100";
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h2 className="text-3xl font-bold mb-8">📦 My Orders</h2>

      <div className="space-y-6">
        {orders.map((order) => (
          <div
            key={order._id}
            className="bg-white shadow-lg rounded-2xl p-6 hover:shadow-xl transition"
          >
            {/* Order Header */}
            <div className="flex flex-wrap justify-between items-center mb-5">
              <div>
                <p className="font-semibold">Order ID: {order._id.slice(-6)}</p>

                <p className="text-sm text-gray-500">
                  {new Date(order.createdAt).toLocaleString()}
                </p>
              </div>

              <div
                className={`px-4 py-1 rounded-full text-sm font-semibold ${getStatusStyle(order.status)}`}
              >
                {order.status}
              </div>
            </div>

            {/* Products List */}
            <div className="space-y-3">
              {order.items.map((item, index) => (
                <div
                  key={index}
                  className="flex items-center gap-4 border rounded-xl p-3 hover:bg-gray-50 transition"
                >
                  <img
                    src={item.image}
                    className="w-16 h-16 object-cover rounded-lg"
                  />

                  <div className="flex-1">
                    <h3 className="font-semibold">{item.name}</h3>

                    <p className="text-sm text-gray-500">
                      ${item.price} × {item.quantity}
                    </p>
                  </div>

                  <div className="font-bold text-green-600">
                    ${item.price * item.quantity}
                  </div>
                </div>
              ))}
            </div>

            {/* Order Footer */}
            <div className="mt-5 border-t pt-4 flex justify-between text-sm">
              <p>
                💰 Total:{" "}
                <span className="font-bold">${order.totalAmount}</span>
              </p>

              {order.transactionId && (
                <p className="text-gray-500">
                  TXN: {order.transactionId.slice(0, 10)}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyOrders;
