
import React from "react";
import "./About.css";

function About() {
  return (
    <div className="about-page">

      <section className="inner-banner">
        <h1>About Us</h1>
        <p>Home / About</p>
      </section>

      <section className="container about-content">
        <div className="row align-items-center g-5">

          <div className="col-lg-6">
            <img
              src="https://images.unsplash.com/photo-1559339352-11d035aa65de?w=900"
              alt="Our restaurant"
              className="about-image"
            />
          </div>

          <div className="col-lg-6">
            <span className="section-tag">OUR STORY</span>
            <h2>Passion For Food, Love For People</h2>

            <p>
              The Food House is a place where delicious food,
              friendly service and beautiful memories come together.
            </p>

            <p>
              Our journey started with a simple dream:
              to serve fresh, flavorful and high-quality food
              to everyone.
            </p>

            <div className="about-features">
              <h5>✓ Fresh Ingredients</h5>
              <h5>✓ Professional Chefs</h5>
              <h5>✓ Quality Service</h5>
            </div>
          </div>

        </div>
      </section>

      <section className="about-mission">
        <div className="container text-center">
          <h2>Our Mission</h2>
          <p>
            To create memorable dining experiences through
            delicious meals, quality ingredients and excellent service.
          </p>
        </div>
      </section>

    </div>
  );
}

export default About;
