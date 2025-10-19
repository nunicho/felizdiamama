import { Outlet } from "react-router-dom";
import Footer from "./Footer";
import Music from "./Music";


const Layout = () => {
  return (
    <div className="d-flex flex-column min-vh-100">
      <main className="flex-grow-1">
        <Outlet />
      </main>
      <Footer />
      <Music />
    </div>
  );
};

export default Layout;
