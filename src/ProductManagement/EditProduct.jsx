import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useParams, useNavigate } from "react-router";
import useAxios from "../hooks/useAxios";
import Swal from "sweetalert2";

const EditProduct = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const axios = useAxios();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  // Load product data
  useEffect(() => {
    const loadProduct = async () => {
      try {
        const res = await axios.get(`/products/${id}`);

        reset(res.data); // ⭐ Default value set
      } catch (error) {
        console.log(error);
      }
    };

    loadProduct();
  }, [id, reset]);

  // Update submit
  const onSubmit = async (data) => {
    try {
      await axios.put(`/products/${id}`, {
        ...data,
        price: Number(data.price),
        stock: Number(data.stock),
        discount: Number(data.discount),
      });

      Swal.fire({
        icon: "success",
        title: "Product Updated",
      });

      navigate("/dashboard/manageProduct");
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Update Failed",
      });
    }
  };

  return (
    <div className="max-w-3xl mx-auto bg-white shadow-xl p-6 rounded-xl">
      <h2 className="text-2xl font-bold mb-6">Edit Product</h2>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <input
          placeholder="Product Name"
          className="w-full border p-2 rounded"
          {...register("name", { required: true })}
        />

        <input
          placeholder="Category"
          className="w-full border p-2 rounded"
          {...register("category")}
        />

        <input
          type="number"
          placeholder="Price"
          className="w-full border p-2 rounded"
          {...register("price")}
        />

        <input
          type="number"
          placeholder="Stock"
          className="w-full border p-2 rounded"
          {...register("stock")}
        />

        <input
          placeholder="Brand"
          className="w-full border p-2 rounded"
          {...register("brand")}
        />

        <input
          placeholder="Image URL"
          className="w-full border p-2 rounded"
          {...register("image")}
        />

        <textarea
          placeholder="Description"
          className="w-full border p-2 rounded"
          {...register("description")}
        />

        <button className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700 transition">
          Update Product
        </button>
      </form>
    </div>
  );
};

export default EditProduct;
