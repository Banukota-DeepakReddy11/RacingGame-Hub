
import { NavLink } from 'react-router-dom';

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark racing-navbar">
      <div className="container">
        <NavLink className="navbar-brand fw-bold" to="/">
          🏎️ RACING HUB
        </NavLink>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#racingNavbar"
          aria-controls="racingNavbar"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="racingNavbar">
          <div className="navbar-nav ms-auto">
            <NavLink className="nav-link" to="/">
              Home
            </NavLink>

            <NavLink className="nav-link" to="/legends">
              Racing Legends
            </NavLink>

            <NavLink className="nav-link" to="/practice">
              Practice Tracker
            </NavLink>

            <NavLink className="nav-link" to="/news">
              Racing News
            </NavLink>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
    