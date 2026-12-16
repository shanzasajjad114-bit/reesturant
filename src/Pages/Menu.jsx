
import React from "react";
import "./Menu.css";

function Menu() {

  const dishes = [
    {
      name: "Classic Burger",
      price: "$15",
      category: "FAST FOOD",
      img: "photo-1568901346375-23c9450c58cd"
    },
    {
      name: "Italian Pizza",
      price: "$18",
      category: "PIZZA",
      img: "photo-1513104890138-7c749659a591"
    },
    {
      name: "Grilled Steak",
      price: "$25",
      category: "MAIN COURSE",
      img: "photo-1546833999-b9f581a1996d"
    },
    {
      name: "Fresh Pasta",
      price: "$20",
      category: "ITALIAN",
      img: "photo-1473093295043-cdd812d0e601"
    },
    {
      name: "Chicken Salad",
      price: "$12",
      category: "HEALTHY",
      img: "photo-1512621776951-a57141f2eefd"
    },
    {
      name: "Sweet Dessert",
      price: "$10",
      category: "DESSERT",
      img: "photo-1551024506-0bccd828d307"
    }
  ];

  return (
    <div className="menu-page">

      <section className="inner-banner">
        <h1>Our Menu</h1>
        <p>Home / Menu</p>
      </section>

      <section className="container menu-content">
        <div className="text-center">
          <span className="section-tag">DELICIOUS FOOD</span>
          <h2>Explore Our Menu</h2>
          <p>Freshly prepared dishes made especially for you.</p>
        </div>

        <div className="row g-4 mt-4">

          {dishes.map((dish, index) => (
            <div className="col-md-6 col-lg-4" key={index}>
              <div className="menu-card">

                <img
                  src={`https://images.unsplash.com/${dish.img}?w=700`}
                  alt={dish.name}
                />

                <div className="menu-card-content">
                  <span>{dish.category}</span>

                  <div className="d-flex justify-content-between">
                    <h4>{dish.name}</h4>
                    <h5>{dish.price}</h5>
                  </div>

                  <p>
                    Prepared with fresh ingredients and delicious flavors.
                  </p>
                </div>

              </div>
            </div>
          ))}

        </div>
      </section>

    </div>
  );
}

export default Menu;
