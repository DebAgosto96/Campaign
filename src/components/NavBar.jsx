import React from "react";
import { Link } from "react-router-dom";
import "./NavBar.css";

const NavBar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <img
          src="/sheriff.png"
          alt="Christopher J. Pirce Campaign Logo"
          className="logo"
        />

        <ul className="navbar-nav">
          <li>
            <Link to="/" className="nav-link">
              Home
            </Link>
          </li>
          <li>
            <Link to="/about" className="nav-link">
              Who I am
            </Link>
          </li>
          <li>
            <Link to="/volunteer" className="nav-link">
              Where I stand
            </Link>
          </li>
          <li>
            <Link to="/support" className="nav-link">
              Community Support
            </Link>
          </li>
          <li>
            <Link to="/contact" className="nav-link">
              Contact
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default NavBar;
