import { useParams } from "react-router-dom";

const Navbar = () => {
  const params = useParams();
  console.log(params);

  return (
    <div className="w-full h-18 flex items-center justify-center bg-green-300">
      Navbar
    </div>
  );
};

export default Navbar;
