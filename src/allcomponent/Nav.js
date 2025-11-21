import React from "react";
import { NavLink } from "react-router-dom";
import "./allcss/Nav.css";

function Nav() {
  return (
    <header className="header">
      <NavLink to="/" className="logo">
        <img
          src="https://www.cdmi.in/assets/front/images/creative-logo-blue.svg"
          alt="CDMI Logo"
        />
      </NavLink>

      <input type="checkbox" id="menu-toggle" className="menu-toggle" />
      <label htmlFor="menu-toggle" className="menu-icon">
        <span className="navicon"></span>
        <span className="navicon"></span>
        <span className="navicon"></span>
      </label>

      <nav className="nav">
        <NavLink to="/" className="nav-link">
          Home
        </NavLink>

        <NavLink to="/Gallery" className="nav-link">
          Gallery
        </NavLink>
        <NavLink to="/blog" className="nav-link">
          Blog
        </NavLink>

        <NavLink to="/about_us" className="nav-link">
          About Us
        </NavLink>

        <NavLink to="/contact" className="nav-link">
          Contact
        </NavLink>
        <NavLink to="/Admin" className="nav-link">
          Admin
        </NavLink>
      </nav>
    </header>
  );
}

export default Nav;
