import { Link, useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../features/auth/authSlice";

const Navbar = () => {
  const dispatch = useDispatch();
  const location = useLocation();
  const { user, token } = useSelector((state) => state.auth);

  const navClass = (path) =>
    location.pathname === path
      ? "nav-link nav-link-active"
      : "nav-link";

  return (
    <nav className="navbar">
      <div className="nav-left">
        <div className="nav-brand">AuthApp</div>
        <div className="nav-links">
          <Link to="/" className={navClass("/")}>
            Home
          </Link>
          {token && (
            <Link to="/dashboard" className={navClass("/dashboard")}>
              Dashboard
            </Link>
          )}
        </div>
      </div>

      <div className="nav-right">
        {!token && (
          <>
            <Link to="/login" className="nav-link">
              Login
            </Link>
            <Link to="/register" className="nav-link">
              Register
            </Link>
          </>
        )}

        {token && (
          <>
            <span className="text-muted">
              Hi, <strong>{user?.name}</strong>
            </span>
            <button
              type="button"
              className="btn btn-ghost"
              onClick={() => dispatch(logout())}
            >
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
