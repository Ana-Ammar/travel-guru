import { Outlet } from "react-router";
import bgImage from "../assets/Rectangle 1.png";
import Navbar from "../Components/Navbar";
const MainLayout = () => {
  return (
    <div
      className="relative h-screen bg-cover bg-center"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      <div className="absolute inset-0 bg-black/70">
            <Navbar></Navbar>
            <Outlet></Outlet>
      </div>
    </div>
  );
};

export default MainLayout;
