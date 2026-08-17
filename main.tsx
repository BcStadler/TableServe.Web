import React from "react";
import ReactDOM from "react-dom/client";
import { RouterProvider, createBrowserRouter } from "react-router-dom";
import "bootstrap-icons/font/bootstrap-icons.css";
import "./index.css";
import App from "./App";
import ErrorPage from "./ErrorPage";
import IndexPage from "./IndexPage";
import Layout from "./Layout";
import SignInPage from "./account/SignInPage";
import MenuItemCreatePage from "./menuItems/MenuItemCreatePage";
import MenuItemEditPage from "./menuItems/MenuItemEditPage";
import MenuItemsPage from "./menuItems/MenuItemsPage";
import OrdersPage from "./orders/OrdersPage";
import OrderDetailPage from "./orders/OrderDetailPage";
import OrderCreatePage from "./orders/OrderCreatePage";
import OrderEditPage from "./orders/OrderEditPage";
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
