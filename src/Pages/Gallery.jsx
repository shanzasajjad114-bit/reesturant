
import React from "react";
import "./Gallery.css";

function Gallery() {

  const images = [
    "photo-1513104890138-7c749659a591",
    "photo-1546833999-b9f581a1996d",
    "photo-1568901346375-23c9450c58cd",
    "photo-1473093295043-cdd812d0e601",
    "photo-1512621776951-a57141f2eefd",
    "photo-1551024506-0bccd828d307",
    "photo-1414235077428-338989a2e8c0",
    "photo-1559339352-11d035aa65de",
    "photo-1547592180-85f173990554"
  ];

  return (
    <div className="gallery-page">

      <section className="inner-banner">
        <h1>Our Gallery</h1>
        <p>Home / Gallery</p>
      </section>

      <section className="container gallery-content">
        <div className="text-center">
          <span className="section-tag">OUR COLLECTION</span>
          <h2>Food & Restaurant Moments</h2>
          <p>A glimpse of our delicious world.</p>
        </div>

        <div className="row g-4 mt-4">

          {images.map((img, index) => (
            <div className="col-md-6 col-lg-4" key={index}>
              <div className="gallery-card">
                <img
                  src={`https://images.unsplash.com/${img}?w=700`}
                  alt={`Restaurant gallery ${index + 1}`}
                />
                <div className="gallery-overlay">
                  <h4>Delicious Moments</h4>
                </div>
              </div>
            </div>
          ))}

        </div>
      </section>

    </div>
  );
}

export default Gallery;
