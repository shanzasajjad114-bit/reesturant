
import React from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg restaurant-navbar">
      <div className="container">

        <Link className="navbar-brand" to="/">
          <span>THE</span> FOOD HOUSE.
        </Link>

        <button
          className="navbar-toggler bg-light"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#restaurantNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="restaurantNav">
          <ul className="navbar-nav ms-auto align-items-lg-center">

            <li className="nav-item">
              <Link className="nav-link" to="/">HOME</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/about">ABOUT</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/menu">MENU</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/gallery">GALLERY</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/contact">CONTACT</Link>
            </li>

            <li className="nav-item ms-lg-3">
              <Link className="nav-book-btn" to="/contact">
                BOOK A TABLE
              </Link>
            </li>

          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
