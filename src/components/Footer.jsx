import React from "react";
import { Link } from "react-router-dom";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-inner">

        <div className="footer-links">
          <Link to="/about">About</Link>
          <Link to="/platform">Platform</Link>
          <Link to="/volunteer">Volunteer</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <div className="footer-copy">
          © {new Date().getFullYear()} Christopher J. Pierce for Sheriff
        </div>

      </div>
    </footer>
  );
};

export default Footer;