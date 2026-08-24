import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { token, logout } = useAuth();

  return (
    <nav>
      <h2>FitZone</h2>

      <div>
        <Link to="/">Login</Link>{" | "}

        <Link to="/classes">
          Classes
        </Link>{" | "}

        <Link to="/my-bookings">
          My Bookings
        </Link>{" | "}

        <Link to="/admin">
          Admin
        </Link>

        {token && (
          <button onClick={logout}>
            Logout
          </button>
        )}
      </div>
    </nav>
  );
};

export default Navbar;