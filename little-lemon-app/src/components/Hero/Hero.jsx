import React from "react";
import "./Hero.css";
import heroImage from "../../assets/images/restauranfood.png";
function Hero() {
  return (
    <section className="hero">
      <div className="hero-inner">
        <div className="hero-text">
          <h1>Little Lemon</h1>
          <h2>Chicago</h2>
          <p>
            We are a family owned Mediterranean restaurant, focused on
            traditional recipes served with a modern twist.
          </p>
          <button className="btn btn-primary" >Reserve a Table</button>
        </div>

        <div className="hero-image">
          <img
            src={heroImage}
            alt="A delicious Mediterranean dish served at Little Lemon restaurant"
          />
        </div>
      </div>
    </section>
  );
}

export default Hero;
