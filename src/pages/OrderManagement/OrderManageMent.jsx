import { useQuery, useQueryClient } from "@tanstack/react-query";
import useAxios from "../../hooks/useAxios";
import useUserRole from "../../hooks/useUserRole";

import { Package, User, Clock, MapPin, Phone, DollarSign } from "lucide-react";

const OrderManagement = () => {
  const axios = useAxios();
  const queryClient = useQueryClient();
  const { role } = useUserRole();

  const { data: orders = [], isLoading } = useQuery({
    queryKey: ["admin-orders"],
    queryFn: async () => {
      const res = await axios.get("/orders");
      return res.data;
    },
  });

  const handleStatusChange = async (id, status) => {
    await axios.patch(`/orders/${id}/status`, { status });
    queryClient.invalidateQueries(["admin-orders"]);
  };

  const statusStyle = (status) => {
    switch (status) {
      case "paid":
        return "bg-yellow-100 text-yellow-600 border-yellow-300";

      case "confirmed":
        return "bg-blue-100 text-blue-600 border-blue-300";

      case "shipped":
        return "bg-purple-100 text-purple-600 border-purple-300";

      case "delivered":
        return "bg-green-100 text-green-600 border-green-300";

      default:
        return "bg-gray-100 text-gray-600";
    }
  };

  if (isLoading)
    return <div className="p-10 text-center">Loading Orders...</div>;

  return (
    <div className="max-w-7xl mx-auto p-4 md:p-6">
      <h2 className="text-2xl md:text-3xl font-bold mb-6 flex items-center gap-2">
        <Package size={28} />
        Order Management
      </h2>

      <div className="space-y-5">
        {orders.map((order) => (
          <div
            key={order._id}
            className="bg-white rounded-2xl shadow-md hover:shadow-lg transition p-4 md:p-6 border border-gray-100"
          >
            {/* Header Responsive Grid */}
            <div className="grid md:grid-cols-2 gap-5">
              {/* Left Info */}
              <div className="space-y-3">
                <div className="flex items-center gap-2 font-semibold text-sm md:text-lg">
                  <User size={18} />
                  <span className="break-all">{order.userEmail}</span>
                </div>

                <div className="flex items-center gap-2 text-xs text-gray-400">
                  <Clock size={14} />
                  {new Date(order.createdAt).toLocaleString()}
                </div>

                {/* Address Box */}
                <div className="bg-gray-50 p-3 md:p-4 rounded-xl text-xs md:text-sm space-y-2 border">
                  <div className="flex items-center gap-2 font-medium">
                    <MapPin size={16} />
                    {order.shippingAddress?.city}
                  </div>

                  <div className="text-gray-600 break-words">
                    📍 {order.shippingAddress?.address}
                  </div>

                  <div className="flex items-center gap-2 text-gray-600">
                    <Phone size={16} />
                    {order.shippingAddress?.phone}
                  </div>
                </div>
              </div>

              {/* Right Info */}
              <div className="flex flex-col items-start md:items-end gap-3">
                <span
                  className={`
                  px-4 md:px-6 py-1.5 rounded-full text-xs font-semibold border
                  ${statusStyle(order.status)}
                `}
                >
                  {order.status?.toUpperCase()}
                </span>

                {role === "admin" && (
                  <select
                    value={order.status}
                    onChange={(e) =>
                      handleStatusChange(order._id, e.target.value)
                    }
                    className="border rounded-xl p-2 text-xs md:text-sm outline-none shadow-sm w-full md:w-auto"
                  >
                    <option value="paid">Paid</option>
                    <option value="confirmed">Confirmed</option>
                    <option value="shipped">Shipped</option>
                    <option value="delivered">Delivered</option>
                  </select>
                )}
              </div>
            </div>

            {/* Product List Responsive */}
            <div className="mt-5 space-y-3">
              {order.items?.map((item, idx) => (
                <div
                  key={idx}
                  className="flex flex-col sm:flex-row items-center gap-4 border rounded-xl p-3 hover:bg-gray-50 transition"
                >
                  <img
                    src={item.image}
                    className="w-20 h-20 object-cover rounded-lg"
                  />

                  <div className="flex-1 text-center sm:text-left">
                    <h3 className="font-semibold text-sm md:text-base">
                      {item.name}
                    </h3>

                    <p className="text-xs text-gray-400">
                      Qty: {item.quantity}
                    </p>
                  </div>

                  <div className="flex items-center gap-1 font-bold text-green-600">
                    <DollarSign size={16} />
                    {item.price * item.quantity}
                  </div>
                </div>
              ))}
            </div>

            {/* Footer Responsive */}
            <div className="mt-5 border-t pt-4 flex flex-col md:flex-row justify-between gap-3 items-center">
              <div className="text-lg font-bold">
                Total: ${order.totalAmount}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OrderManagement;
