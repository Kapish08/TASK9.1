import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";

function Navbar({ isAuthenticated, setIsAuthenticated }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    setIsAuthenticated(false);
    navigate("/");
  };

  return (
    <div className="navbar">
      <h2 className="logo">DEV@Deakin</h2>

      <input
        type="text"
        placeholder="Search..."
        className="search"
      />

      <div className="nav-buttons">
        <button className="btn btn-post">Post</button>
        {!isAuthenticated ? (
          <Link to="/login" className="btn btn-login">Login</Link>
        ) : (
          <button onClick={handleLogout} className="btn btn-logout">
            Logout
          </button>
        )}
      </div>
    </div>
  );
}

export default Navbar;
