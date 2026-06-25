import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="max-w-2xl mx-auto flex justify-between items-center mb-8 px-2">
      <Link to="/" className="text-lg font-extrabold text-white">
        Task <span className="text-lime-400">Manager</span>
      </Link>
      <div className="flex items-center gap-4">
        <Link
          to="/trash"
          className="text-sm text-zinc-400 hover:text-lime-400 transition"
        >
          🗑️ Trash
        </Link>
        <Link
          to="/profile"
          className="text-sm text-zinc-300 hover:text-lime-400 transition"
        >
          {user?.name}
        </Link>
        <button
          onClick={handleLogout}
          className="bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs px-4 py-1.5 rounded-lg transition"
        >
          Logout
        </button>
      </div>
    </div>
  );
};

export default Navbar;
