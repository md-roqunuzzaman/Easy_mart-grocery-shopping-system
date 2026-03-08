import React from "react";
import { createBrowserRouter } from "react-router";
import RootLayout from "../Layouts/RootLayout";

import Register from "../Layouts/Auth/Register";
import AuthLayout from "../Layouts/AuthLayout";
import Login from "../Layouts/Auth/Login";
import Products from "../pages/Products/Products";
import Cart from "../pages/Cart/Cart";
import PrivateRoute from "./PrivateRoute";
import Checkout from "../pages/Checkout/Checkout";
import Dashboard from "../Dashboard/DashBoard";
import Users from "../Dashboard/Users";
import DAshBoardLayout from "../Dashboard/DAshBoardLayout";
import DashHome from "../Dashboard/DashHome";
import Forbidden from "../components/Forbidden";
import AdminRouter from "./AdminRouter";
import AddProductForm from "../ProductManagement/AddProductForm";
import ManageProducts from "../ProductManagement/ManageProducts";
import EditProduct from "../ProductManagement/EditProduct";
import Chat from "../pages/chat/Chat";
import MyOrders from "../pages/myOrder/MyOrder";
import OrderManagement from "../pages/OrderManagement/OrderManageMent";
import Wishlist from "../pages/WishList/WishList";
import ProductDetails from "../pages/Products/ProductDetails";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      //  { index: true, Component: Home },
      //  {
      //    path: "/products",
      //    Component: Products,
      //    loader: () => fetch("http://localhost:5000/products"),
      //  },
      //  {
      //    path: "products/category/:categoryId",
      //    Component: CategoryProducts,
      //    loader: ({ params }) =>
      //      fetch(`http://localhost:5000/products/category/${params.categoryId}`),
      //  },
      {
        index: true, // 🔥 Home page
        Component: Products,
        loader: ({ request }) => {
          const category = new URL(request.url).searchParams.get("category");

          let api = "http://localhost:5000/products";

          if (category) {
            api += "?category=" + category;
          }

          return fetch(api);
        },
      },

      {
        path: "products", // 🔥 Separate products route
        Component: Products,
        loader: ({ request }) => {
          const category = new URL(request.url).searchParams.get("category");

          let api = "http://localhost:5000/products";

          if (category) {
            api += "?category=" + category;
          }

          return fetch(api);
        },
      },
      {
        path: "/cart",
        element: (
          <PrivateRoute>
            <Cart></Cart>
          </PrivateRoute>
        ),
      },
      {
        path: "/wishlist",
        element: (
          <PrivateRoute>
            <Wishlist></Wishlist>
          </PrivateRoute>
        ),
      },
      {
        path: "/checkout",
        element: (
          <PrivateRoute>
            <Checkout></Checkout>
          </PrivateRoute>
        ),
      },
      {
        path: "/myOrder",
        element: (
          <PrivateRoute>
            <MyOrders></MyOrders>
          </PrivateRoute>
        ),
      },
      {
        path: "/product/:id",
        element: (
          <PrivateRoute>
            <ProductDetails></ProductDetails>
          </PrivateRoute>
        ),
      },
    ],
  },
  {
    path: "/",
    Component: AuthLayout,
    children: [
      {
        path: "register",
        Component: Register,
      },
      {
        path: "login",
        Component: Login,
      },
      {
        path: "forbidden",
        element: <Forbidden></Forbidden>,
      },
    ],
  },
  {
    path: "/dashboard",
    element: (
      <AdminRouter>
        <Dashboard></Dashboard>
      </AdminRouter>
    ),
    children: [
      { index: true, Component: DashHome },
      {
        path: "users",
        element: (
          <AdminRouter>
            <Users></Users>
          </AdminRouter>
        ),
      },
      {
        path: "addProduct",
        element: (
          <AdminRouter>
            <AddProductForm></AddProductForm>
          </AdminRouter>
        ),
      },
      {
        path: "manageProduct",
        element: (
          <AdminRouter>
            <ManageProducts></ManageProducts>
          </AdminRouter>
        ),
      },
      {
        path: "editProduct/:id",
        element: (
          <AdminRouter>
            <EditProduct></EditProduct>
          </AdminRouter>
        ),
      },
      {
        path: "chat",
        element: <Chat></Chat>,
      },
      {
        path: "orderManagement",
        element: (
          <AdminRouter>
            <OrderManagement></OrderManagement>
          </AdminRouter>
        ),
      },
    ],
  },
]);
