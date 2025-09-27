import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { logoutUser } from "../features/auth/authSlice";

export default function Navbar() {
  const dispatch = useDispatch();
  const user = localStorage.getItem("user") ? JSON.parse(localStorage.getItem("user")) : null;

  const handleLogout = () => {
    dispatch(logoutUser());
  };

  return (
    <nav className="bg-primary text-black-300 shadow-md">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button className="md:hidden p-2" aria-label="menu">☰</button>
          <Link to="/" className="text-lg font-bold">Store-Management</Link>
        </div>

        <div className="hidden md:flex items-center gap-6">
          <Link to="/products" className="hover:text-secondary">Products</Link>
          <Link to="/sales" className="hover:text-secondary">Sales</Link>
          <Link to="/suppliers" className="hover:text-secondary">Suppliers</Link>
          <Link to="/reports" className="hover:text-secondary">Reports</Link>
        </div>

        <div className="flex items-center gap-4">
          {user ? (
            <>
              <span className="hidden sm:inline">Hi, {user.name || user?.user?.name || "User"}</span>
              <button
                onClick={handleLogout}
                className="bg-white text-primary px-3 py-1 rounded-lg font-medium"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="bg-white text-primary px-3 py-1 rounded-lg">Login</Link>
              <Link to="/register" className="hidden sm:inline border border-white px-3 py-1 rounded-lg">Register</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
