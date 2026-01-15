import React from "react";
import { Link } from "react-router-dom";

export default function Header() {
  return (
    <nav className="navbar navbar-expand-lg rive-navbar sticky-top">
      <div className="container-fluid">

        {/* LOGO + BRAND */}
        <Link to="/" className="navbar-brand rive-brand">
          <img
            src="/logos/riveaccounting.png"
            alt="Rive Accounting"
            className="rive-logo"
          />
          <span className="rive-text">RIVEACCOUNTING</span>
        </Link>

        {/* TOGGLER */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#riveNavbar"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* NAV LINKS */}
        <div className="collapse navbar-collapse" id="riveNavbar">
          <ul className="navbar-nav ms-4">
            <li className="nav-item">
              <Link className="nav-link" to="/">Home</Link>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="#services">Services</a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="#footer">About</a>
            </li>
          </ul>
        </div>

      </div>
    </nav>
  );
}
