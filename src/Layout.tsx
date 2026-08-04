import { useEffect } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import { useStaffContext } from "./App";
import AppNav from "./AppNav";
import Header from "./Header";

function Layout() {
  const navigate = useNavigate();
  const { staff } = useStaffContext();

  useEffect(() => {
    if (!staff) {
      navigate("/signin");
    }
  }, [staff, navigate]);

  if (!staff) {
    return null;
  }

  return (
    <>
      <Header />
      <main className="d-flex">
        <AppNav />
        <Outlet />
      </main>
    </>
  );
}

export default Layout;
