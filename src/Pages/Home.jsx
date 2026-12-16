
import React from "react";
import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
  return (
    <div className="home-page">

      <section className="hero-section">
        <div className="container">
          <div className="hero-content">
            <span>WELCOME TO THE FOOD HOUSE</span>

            <h1>
              Delicious Food <br />
              <span>Made With Love</span>
            </h1>

            <p>
              Experience the perfect combination of taste,
              quality and unforgettable dining.
            </p>

            <Link to="/menu" className="main-btn">
              EXPLORE OUR MENU
            </Link>
          </div>
        </div>
      </section>

      <section className="home-about container">
        <div className="row align-items-center g-5">
          <div className="col-lg-6">
            <img
              src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=900"
              alt="Restaurant dining"
              className="home-about-img"
            />
          </div>

          <div className="col-lg-6">
            <span className="section-tag">OUR STORY</span>
            <h2>Welcome To Our Restaurant</h2>

            <p>
              We believe that great food brings people together.
              Our chefs prepare every dish with fresh ingredients,
              passion and creativity.
            </p>

            <Link to="/about" className="main-btn">
              DISCOVER MORE
            </Link>
          </div>
        </div>
      </section>

      <section className="special-section">
        <div className="container text-center">
          <span className="section-tag">OUR SPECIALITIES</span>
          <h2>Popular Dishes</h2>

          <div className="row g-4 mt-3">

            {[
              {
                name: "Grilled Steak",
                price: "$25",
                img: "photo-1546833999-b9f581a1996d"
              },
              {
                name: "Italian Pizza",
                price: "$18",
                img: "photo-1513104890138-7c749659a591"
              },
              {
                name: "Fresh Burger",
                price: "$15",
                img: "photo-1568901346375-23c9450c58cd"
              }
            ].map((dish, index) => (
              <div className="col-md-4" key={index}>
                <div className="dish-card">
                  <img
                    src={`https://images.unsplash.com/${dish.img}?w=700`}
                    alt={dish.name}
                  />
                  <div className="dish-info">
                    <h4>{dish.name}</h4>
                    <h5>{dish.price}</h5>
                  </div>
                </div>
              </div>
            ))}

          </div>

          <Link to="/menu" className="main-btn mt-5">
            VIEW FULL MENU
          </Link>
        </div>
      </section>

      <section className="home-cta">
        <div className="container text-center">
          <h2>Ready For A Delicious Experience?</h2>
          <p>Visit us and enjoy unforgettable flavors.</p>
          <Link to="/contact" className="main-btn">
            RESERVE YOUR TABLE
          </Link>
        </div>
      </section>

    </div>
  );
}

export default Home;
