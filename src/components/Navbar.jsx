import { useState } from "react";
import { Link } from "react-router-dom";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">

      <div className="logo-section">

        <img
          src="/images/Logo2.jpeg"
          alt="Organic Doodh Logo"
          className="nav-logo"
        />

        <div className="logo-text">
          <h2>Organic Doodh</h2>
          <span>Pure. Fresh. Honest.</span>
        </div>

      </div>

      <div
        className="menu-btn"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        ☰
      </div>

      <ul className={menuOpen ? "nav-links active" : "nav-links"}>

        <li>
          <Link to="/">Home</Link>
        </li>

        <li>
          <Link to="/products">Products</Link>
        </li>

        <li>
          <Link to="/about">About</Link>
        </li>

        <li>
          <Link to="/subscription">Subscription</Link>
        </li>

        <li>
          <Link to="/contact">Contact</Link>
        </li>

        <li>
          <Link
            className="login-btn"
            to="/login"
          >
            Login
          </Link>
        </li>

        <li>
          <Link
            className="register-btn"
            to="/register"
          >
            Register
          </Link>
        </li>

      </ul>

    </nav>
  );
}

export default Navbar;