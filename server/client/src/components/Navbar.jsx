import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    navigate("/"); 
  };

  if (!token) return null;

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm sticky-top py-3">
      <div className="container">
        <Link className="navbar-brand fw-bold text-uppercase tracking-wider" to="/dashboard">
          Sandip <span className="text-warning">Lab</span>
        </Link>

        {/* Mobile Toggle Button */}
        <button 
          className="navbar-toggler border-0" 
          type="button" 
          data-bs-toggle="collapse" 
          data-bs-target="#labNavbar"
          aria-controls="labNavbar" 
          aria-expanded="false" 
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Collapsible Content */}
        <div className="collapse navbar-collapse" id="labNavbar">
          <ul className="navbar-nav ms-auto align-items-center pt-3 pt-lg-0">
            <li className="nav-item">
              <Link className="nav-link px-3" to="/dashboard">Dashboard</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link px-3" to="/my-bookings">My Bookings</Link>
            </li>
            
            {role === "admin" && (
              <li className="nav-item">
                <Link className="btn btn-warning btn-sm mx-lg-2 my-2 my-lg-0 px-3" to="/admin">
                  Admin Panel
                </Link>
              </li>
            )}
            
            <li className="nav-item">
              <button 
                className="btn btn-outline-danger btn-sm ms-lg-2 px-4" 
                onClick={handleLogout}
              >
                Logout
              </button>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;