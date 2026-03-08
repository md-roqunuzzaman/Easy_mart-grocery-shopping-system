import { useQuery } from "@tanstack/react-query";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";
import useAxios from "../hooks/useAxios";

const DashHome = () => {
  const axios = useAxios();

  /* ⭐ Load Orders */
  const { data: orders = [] } = useQuery({
    queryKey: ["orders"],
    queryFn: async () => {
      const res = await axios.get("/orders");
      return res.data;
    },
  });

  /* ⭐ Summary Data */
  const totalRevenue = orders.reduce(
    (sum, order) => sum + (order.totalAmount || 0),
    0,
  );

  const pendingOrders = orders.filter((o) => o.status === "pending").length;

  /* ⭐ Chart Data */
  const chartData = orders.map((order) => ({
    date: new Date(order.createdAt).toLocaleDateString(),
    revenue: order.totalAmount,
  }));

  return (
    <div className="space-y-8">
      <h2 className="text-3xl font-bold">Dashboard Overview</h2>

      {/* ⭐ Summary Cards */}
      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-white shadow rounded-xl p-6">
          <h3 className="text-gray-500">Total Orders</h3>
          <p className="text-2xl font-bold">{orders.length}</p>
        </div>

        <div className="bg-white shadow rounded-xl p-6">
          <h3 className="text-gray-500">Total Revenue</h3>
          <p className="text-2xl font-bold text-green-600">${totalRevenue}</p>
        </div>

        <div className="bg-white shadow rounded-xl p-6">
          <h3 className="text-gray-500">Pending Orders</h3>
          <p className="text-2xl font-bold text-orange-500">{pendingOrders}</p>
        </div>
      </div>

      {/* ⭐ Sales Chart */}
      <div className="bg-white p-6 rounded-xl shadow">
        <h3 className="text-xl font-bold mb-4">Sales Analysis</h3>

        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={chartData}>
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />

            <Line
              type="monotone"
              dataKey="revenue"
              stroke="#16a34a"
              strokeWidth={2}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* ⭐ Recent Orders Table */}
      <div className="bg-white rounded-xl shadow p-6">
        <h3 className="text-xl font-bold mb-4">Recent Orders</h3>

        <div className="overflow-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b">
                <th className="p-2">Email</th>
                <th className="p-2">Amount</th>
                <th className="p-2">Status</th>
                <th className="p-2">Date</th>
              </tr>
            </thead>

            <tbody>
              {orders.slice(0, 5).map((order) => (
                <tr key={order._id} className="border-b hover:bg-gray-50">
                  <td className="p-2 text-sm">{order.userEmail}</td>

                  <td className="p-2 font-semibold text-green-600">
                    ${order.totalAmount}
                  </td>

                  <td className="p-2">
                    <span
                      className={`px-2 py-1 rounded text-xs ${
                        order.status === "paid"
                          ? "bg-green-100 text-green-600"
                          : "bg-orange-100 text-orange-600"
                      }`}
                    >
                      {order.status}
                    </span>
                  </td>

                  <td className="p-2 text-sm">
                    {new Date(order.createdAt).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default DashHome;
