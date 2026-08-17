import React from "react";
import ReactDOM from "react-dom/client";
import { RouterProvider, createBrowserRouter } from "react-router-dom";
import "bootstrap-icons/font/bootstrap-icons.css";
import "./src/index.css";
import App from "./src/App";
import ErrorPage from "./src/ErrorPage";
import IndexPage from "./src/IndexPage";
import Layout from "./src/Layout";
import SignInPage from "./src/account/SignInPage";
import MenuItemCreatePage from "./src/menuItems/MenuItemCreatePage";
import MenuItemEditPage from "./src/menuItems/MenuItemEditPage";
import MenuItemsPage from "./src/menuItems/MenuItemsPage";
import OrdersPage from "./src/orders/OrdersPage";
import OrderDetailPage from "./src/orders/OrderDetailPage";
import OrderCreatePage from "./src/orders/OrderCreatePage";
import OrderEditPage from "./src/orders/OrderEditPage";
import OrderItemCreatePage from "./src/orderItems/OrderItemCreatePage";
import OrderItemEditPage from "./src/orderItems/OrderItemEditPage";
import CategoriesPage from "./src/categories/CategoriesPage";
import CategoryDetailPage from "./src/categories/CategoryDetailPage";
import CategoryCreatePage from "./src/categories/CategoryCreatePage";
import CategoryEditPage from "./src/categories/CategoryEditPage";
import StaffCreatePage from "./src/staff/StaffCreatePage";
import StaffEditPage from "./src/staff/StaffEditPage";
import StaffPage from "./src/staff/StaffPage";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    errorElement: <ErrorPage />,
    children: [
      { path: "signin", element: <SignInPage /> },
      {
        element: <Layout />,
        children: [
          { index: true, element: <IndexPage /> },
          { path: "menuitems", element: <MenuItemsPage /> },
          { path: "menuitems/create", element: <MenuItemCreatePage /> },
          { path: "menuitems/edit/:id", element: <MenuItemEditPage /> },
          { path: "orders", element: <OrdersPage /> },
          { path: "orders/create", element: <OrderCreatePage /> },
          { path: "orders/edit/:id", element: <OrderEditPage /> },
          { path: "orders/detail/:id", element: <OrderDetailPage /> },
          {
            path: "orders/detail/:id/orderitem/create",
            element: <OrderItemCreatePage />,
          },
          {
            path: "orders/detail/:id/orderitem/edit/:itemId",
            element: <OrderItemEditPage />,
          },
          { path: "categories", element: <CategoriesPage /> },
          { path: "categories/create", element: <CategoryCreatePage /> },
          { path: "categories/edit/:id", element: <CategoryEditPage /> },
          { path: "categories/detail/:id", element: <CategoryDetailPage /> },
          { path: "staff", element: <StaffPage /> },
          { path: "staff/create", element: <StaffCreatePage /> },
          { path: "staff/edit/:id", element: <StaffEditPage /> },
        ],
      },
    ],
  },
]);

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>,
);
