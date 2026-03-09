import { Link } from "react-router-dom";
import useAxios from "../hooks/useAxios";
import Swal from "sweetalert2";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Edit, Trash2 } from "lucide-react";

const ManageProducts = () => {
  const axios = useAxios();
  const queryClient = useQueryClient();

  // Load Products
  const { data: products = [] } = useQuery({
    queryKey: ["products"],
    queryFn: async () => {
      const res = await axios.get("/products?limit=1000");
      return res.data.products;
    },
  });

  // Delete Product
  const handleDelete = async (id) => {
    const confirm = await Swal.fire({
      title: "Delete Product?",
      text: "This product will be removed permanently",
      icon: "warning",
      showCancelButton: true,
    });

    if (!confirm.isConfirmed) return;

    try {
      await axios.delete(`/products/${id}`);

      Swal.fire({
        icon: "success",
        title: "Deleted Successfully",
      });

      // ⭐ React Query Auto Refresh
      queryClient.invalidateQueries({
        queryKey: ["products"],
      });
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Delete Failed",
      });
    }
  };

  return (
    <div className="p-6 bg-white rounded-xl shadow-lg">
      <h2 className="text-2xl font-bold mb-6">Manage Products</h2>

      <div className="overflow-x-auto">
        <table className="w-full border">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3 border">Name</th>
              <th className="p-3 border">Category</th>
              <th className="p-3 border">Price</th>
              <th className="p-3 border">Stock</th>
              <th className="p-3 border">Actions</th>
            </tr>
          </thead>

          <tbody>
            {products.map((product) => (
              <tr key={product._id} className="text-center border">
                <td className="p-3 border">{product.name}</td>
                <td className="p-3 border">{product.category}</td>
                <td className="p-3 border">${product.price}</td>
                <td className="p-3 border">{product.stock}</td>

                <td className="p-3 border space-x-2">
                  <Link
                    to={`/dashboard/editProduct/${product._id}`}
                    className="bg-green-500 text-white px-3 py-1 rounded"
                  >
                    Edit
                  </Link>

                  <button
                    onClick={() => handleDelete(product._id)}
                    className="bg-red-500 text-white px-3 py-1 rounded"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ManageProducts;
