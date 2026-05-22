import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="fixed w-full z-50 backdrop-blur-md bg-black/20 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <Link
          to="/"
          className="text-2xl font-bold text-cyan-400"
        >
          SpaceX Explorer
        </Link>

        <div className="flex gap-6 text-sm md:text-base">
          <Link to="/history">History</Link>
          <Link to="/launches">Launches</Link>
          <Link to="/rockets">Rockets</Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;