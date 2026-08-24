import { Link, useNavigate } from "react-router-dom";
import {
  getCurrentUser,
  logoutUser,
} from "../utils/storage";

function Navbar() {
  const navigate = useNavigate();
  const user = getCurrentUser();

  const handleLogout = () => {
    logoutUser();

    alert("Logged out successfully.");

    navigate("/");
    window.location.reload();
  };

  return (
    <nav className="navbar">

      <Link to="/" className="navbar-brand">
        🧠 Quiz Maker
      </Link>

      <div className="navbar-links">

        <Link to="/">
          Home
        </Link>

        <Link to="/quizzes">
          Quizzes
        </Link>

        {user && (
          <Link to="/create-quiz">
            Create Quiz
          </Link>
        )}

        {!user ? (
          <>
            <Link to="/login">
              Login
            </Link>

            <Link
              to="/register"
              className="nav-button"
            >
              Register
            </Link>
          </>
        ) : (
          <>
            <span className="nav-user">
              👤 {user.name}
            </span>

            <button
              onClick={handleLogout}
              className="nav-logout"
            >
              Logout
            </button>
          </>
        )}

      </div>

    </nav>
  );
}

export default Navbar;