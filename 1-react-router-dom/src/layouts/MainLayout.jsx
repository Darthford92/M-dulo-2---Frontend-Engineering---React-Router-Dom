import Navbar from "../components/Navbar";
import { Outlet } from "react-router-dom";

const MainLayout = () => {
  return (
    <div className="bg-blue-400 text-black h-screen w-screen">
      <Navbar />
      <Outlet /> {/* Aquí se renderizarán los componentes hijos */}
    </div>
  );
};

export default MainLayout;
