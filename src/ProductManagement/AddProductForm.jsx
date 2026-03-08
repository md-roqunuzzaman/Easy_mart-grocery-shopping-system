import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import useAxios from "../hooks/useAxios";
import Swal from "sweetalert2";

const AddProductForm = () => {
  const axios = useAxios();
  const [categories, setCategories] = useState([]);

  const {
    register,
    handleSubmit,
    reset,

    formState: { errors },
  } = useForm();

  // Load categories from public folder
  useEffect(() => {
    fetch("/categories.json")
      .then((res) => res.json())
      .then((data) => setCategories(data))
      .catch((err) => console.log(err));
  }, []);

  // Submit handler
  const onSubmit = async (data) => {
    try {
      await axios.post("/products", {
        ...data,
        price: Number(data.price),
        stock: Number(data.stock),
        discount: Number(data.discount || 0),
      });

      Swal.fire({
        icon: "success",
        title: "Product Added",
      });

      reset();
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Failed to Add Product",
      });
    }
  };

  return (
    <div className="max-w-3xl mx-auto bg-white shadow-xl p-6 rounded-xl">
      <h2 className="text-2xl font-bold mb-6">Add Product</h2>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {/* Product Name */}
        <div>
          <input
            placeholder="Product Name"
            className="w-full border p-2 rounded"
            {...register("name", { required: "Product name is required" })}
          />
          {errors.name && (
            <p className="text-red-500 text-sm">{errors.name.message}</p>
          )}
        </div>

        {/* Category */}
        <select
          className="w-full border p-2 rounded"
          {...register("category", { required: true })}
        >
          <option value="">Select Category</option>
          {categories.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.name}
            </option>
          ))}
        </select>

        {/* Brand */}
        <input
          placeholder="Brand"
          className="w-full border p-2 rounded"
          {...register("brand")}
        />

        {/* Price */}
        <input
          type="number"
          placeholder="Price"
          className="w-full border p-2 rounded"
          {...register("price", {
            required: "Price required",
            min: 0,
          })}
        />

        {/* Stock */}
        <input
          type="number"
          placeholder="Stock"
          className="w-full border p-2 rounded"
          {...register("stock", {
            required: "Stock required",
            min: 0,
          })}
        />

        {/* Unit */}
        <input
          placeholder="Unit (1kg, 500g etc)"
          className="w-full border p-2 rounded"
          {...register("unit")}
        />

        {/* Discount */}
        <input
          type="number"
          placeholder="Discount %"
          className="w-full border p-2 rounded"
          {...register("discount", {
            min: 0,
            max: 100,
          })}
        />

        {/* Image URL */}
        <input
          placeholder="Image URL"
          className="w-full border p-2 rounded"
          {...register("image", { required: true })}
        />

        {/* Description */}
        <textarea
          placeholder="Description"
          className="w-full border p-2 rounded"
          {...register("description")}
        />

        <button className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700 transition">
          Add Product
        </button>
      </form>
    </div>
  );
};

export default AddProductForm;
