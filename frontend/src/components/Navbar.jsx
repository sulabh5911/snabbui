import { useState } from "react";
import logo from "../assets/images/logo.png";
import "../styles/navbar.css";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="navbar-container">

        {/* LOGO */}
        <div className="navbar-brand">
          <img src={logo} alt="SnabbTech Logo" />
          <span className="brand-text">
            Snabb<span className="brand-green">Tech</span>
          </span>
        </div>

        {/* MENU */}
        <ul className={`navbar-menu ${open ? "open" : ""}`}>
          <li className="nav-link active">Home</li>
          <li className="nav-link">About</li>
          <li className="nav-link">Services</li>
          <li className="nav-link">Industry</li>
          <li className="nav-link">Portfolio</li>
          <li className="nav-link">Partnership</li>
          <li className="nav-link">Blog</li>
          <li className="nav-link">SnabbHealth</li>
          <li>
            <button className="cta-btn mobile-btn">Get in Touch</button>
          </li>
        </ul>

        {/* DESKTOP BUTTON */}
        <button className="cta-btn desktop-btn">Get in Touch</button>

        {/* HAMBURGER */}
        <div
          className={`hamburger ${open ? "active" : ""}`}
          onClick={() => setOpen(!open)}
        >
          <span></span>
          <span></span>
          <span></span>
        </div>

      </div>
    </nav>
  );
}
