import React, { useEffect, useState } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import ProductCard from "../ProductCard";
import Banner from "../../components/Banner/Banner";
import useAxios from "../../hooks/useAxios";
import { useQuery } from "@tanstack/react-query";
import PromoGrid from "../../components/Promo/PromoGrid";
import BestSeller from "../../components/BestSeller/BestSeller";
import OrderSteps from "../../components/Orderstep/OrderSteps";

const Products = () => {
  const [categories, setCategories] = useState([]);
  const [page, setPage] = useState(1);

  const axios = useAxios();
  const location = useLocation();
  const navigate = useNavigate();

  //  Query Params
  const params = new URLSearchParams(location.search);
  const category = params.get("category") || "all";
  const search = params.get("search") || "";

  //  Load Categories
  useEffect(() => {
    fetch("/categories.json")
      .then((res) => res.json())
      .then((data) => setCategories(data));
  }, []);

  // Load Products with Pagination
  const { data, isLoading } = useQuery({
    queryKey: ["products", category, search, page],
    queryFn: async () => {
      const res = await axios.get(
        `/products?category=${category}&search=${search}&page=${page}`,
      );
      return res.data;
    },
  });

  const products = data?.products || [];
  const totalProducts = data?.totalProducts || 0;
  const totalPages = Math.ceil(totalProducts / 12);

  //  Handle Pagination Button Click
  const handlePageChange = (newPage) => {
    setPage(newPage);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <Banner />
      <PromoGrid />
      <BestSeller />

      <div className="mt-20 w-11/12 mx-auto px-4">
        <h1 className="text-4xl text-center font-bold mb-10">
          Shop By Category
        </h1>

        {/*  Category Navigation */}
        <div className="flex flex-wrap justify-center gap-6 text-lg font-semibold mb-10">
          <NavLink
            to={`/products?category=all&search=${search}`}
            className={
              category === "all" ? "text-green-500 font-bold" : "text-gray-700"
            }
          >
            All
          </NavLink>

          {categories.map((cat) => {
            const isActive = category === cat.id;
            return (
              <NavLink
                key={cat.id}
                to={`/products?category=${cat.id}&search=${search}`}
                className={
                  isActive ? "text-green-500 font-bold" : "text-gray-700"
                }
              >
                {cat.name}
              </NavLink>
            );
          })}
        </div>

        {/*  Products Grid */}
        {isLoading ? (
          <p className="text-center text-gray-500">Loading Products...</p>
        ) : products.length === 0 ? (
          <p className="text-center text-gray-500 mt-20">No Products Found</p>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}

        {/*  Pagination */}
        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex justify-center items-center gap-6 mt-10 flex-wrap">
            {/* Previous Button */}
            <button
              onClick={() => handlePageChange(page - 1)}
              disabled={page === 1}
              className={`px-5 py-2 rounded-lg transition 
      ${
        page === 1
          ? "bg-gray-300 cursor-not-allowed"
          : "bg-green-600 text-white hover:bg-green-700"
      }`}
            >
              Previous
            </button>

            <span className="font-semibold text-gray-600">
              Page {page} of {totalPages}
            </span>

            {/* Next Button */}
            <button
              onClick={() => handlePageChange(page + 1)}
              disabled={page === totalPages}
              className={`px-5 py-2 rounded-lg transition
      ${
        page === totalPages
          ? "bg-gray-300 cursor-not-allowed"
          : "bg-green-600 text-white hover:bg-green-700"
      }`}
            >
              Next
            </button>
          </div>
        )}
      </div>

      <OrderSteps />
    </>
  );
};

export default Products;
