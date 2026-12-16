
import React from "react";
import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
  return (
    <footer className="restaurant-footer">

      <div className="container">
        <div className="row g-4">

          <div className="col-lg-4">
            <h3>THE FOOD HOUSE.</h3>
            <p>
              Serving delicious food with passion, quality
              and love. Join us for an unforgettable experience.
            </p>
          </div>

          <div className="col-lg-4">
            <h4>Quick Links</h4>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/menu">Menu</Link></li>
              <li><Link to="/gallery">Gallery</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>

          <div className="col-lg-4">
            <h4>Opening Hours</h4>
            <p>Monday - Friday: 10 AM - 11 PM</p>
            <p>Saturday - Sunday: 12 PM - 12 AM</p>
            <p>Karachi, Pakistan</p>
          </div>

        </div>

        <div className="footer-bottom">
          <p>© 2026 The Food House. All Rights Reserved.</p>
        </div>
      </div>

    </footer>
  );
}

export default Footer;
