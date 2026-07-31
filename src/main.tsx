import React from "react";
import ReactDOM from "react-dom/client";
import { RouterProvider, createBrowserRouter } from "react-router-dom";
import "./index.css";
import ErrorPage from "./ErrorPage";
import Layout from "./Layout";
import MenuItemCreatePage from "./menuItems/MenuItemCreatePage";
import MenuItemEditPage from "./menuItems/MenuItemEditPage";
import MenuItemsPage from "./menuItems/MenuItemsPage";
import OrdersPage from "./orders/OrdersPage";
import OrderDetailPage from "./orders/OrderDetailPage";
import OrderItemCreatePage from "./orderItems/OrderItemCreatePage";
import OrderItemEditPage from "./orderItems/OrderItemEditPage";
import CategoriesPage from "./categories/CategoriesPage";
import CategoryDetailPage from "./categories/CategoryDetailPage";
import CategoryCreatePage from "./categories/CategoryCreatePage";
import CategoryEditPage from "./categories/CategoryEditPage";
import StaffCreatePage from "./staff/StaffCreatePage";
import StaffEditPage from "./staff/StaffEditPage";
import StaffPage from "./staff/StaffPage";

const router = createBrowserRouter([
  {
    element: <Layout />,
    errorElement: <ErrorPage />,
    children: [
      { index: true, element: <OrdersPage /> },
      { path: "menuitems", element: <MenuItemsPage /> },
      { path: "menuitems/create", element: <MenuItemCreatePage /> },
      { path: "menuitems/edit/:id", element: <MenuItemEditPage /> },
      { path: "orders", element: <OrdersPage /> },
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
]);

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>,
);
