import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import MobileNav from "./MobileNav";

const Layout = () => {
  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[280px_1fr]">
      <Sidebar />
      <main className="min-w-0 p-4 sm:p-6 lg:p-8">
        <MobileNav />
        <Navbar />
        <div className="mt-6">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default Layout;
