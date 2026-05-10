import { Outlet, useLocation } from "react-router-dom";
import ScrollToTop from "../common/scrollToTop";
import Header from "./header";
import Footer from "./footer";

const MainLayout = () => {
  const location = useLocation();
  const isHome = location.pathname === "/";
  return (
    <>
      <ScrollToTop />
      <Header className={isHome ? "absolute z-2 top-0 left-0 w-full" : ""} />
      <Outlet />
      <Footer />
    </>
  );
};

export default MainLayout;
