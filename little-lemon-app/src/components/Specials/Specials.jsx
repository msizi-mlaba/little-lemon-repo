import React from "react";
import greekSaladImage from "../../assets/images/specials-greek-salad-img.png";
import bruschettaImage from "../../assets/images/specials-bruchetta-img.png";
import lemonDessertImage from "../../assets/images/specials-lemon-dessert-img.png";
import "./Specials.css";

function Specials() {
  return (
    <section className="specials">
      <div className="specials-header">
        <h2>This weeks Specials</h2>
        <button className="btn btn-primary">Online Menu</button>
      </div>

      <div className="specials-grid">
        {/* Card 1 */}
        <article className="special-card">
          <img
            src={greekSaladImage}
            alt="Greek Salad"
          />
          <div className="special-card-body">
            <div className="special-card-title">
              <h3>Greek Salad</h3>
              <span className="price">$12.99</span>
            </div>
            <p>
              The famous Greek Salad of crispy lettuce, peppers, olives, and
              our Chicago style feta cheese, garnished with crunchy garlic
              rosemary croutons.
            </p>
            <a href="#" className="delivery-link">
              Order a delivery 
            </a>
          </div>
        </article>

        {/* Card 2 */}
        <article className="special-card">
          <img
            src={bruschettaImage}
            alt="Bruschetta"
          />
          <div className="special-card-body">
            <div className="special-card-title">
              <h3>Bruschetta</h3>
              <span className="price">$5.99</span>
            </div>
            <p>
              Our bruschetta is made from grilled bread that has been
              smeared with garlic and season with salt and olive oil.
            </p>
            <a href="#" className="delivery-link">
              Order a delivery
            </a>
          </div>
        </article>

        {/* Card 3 */}
        <article className="special-card">
          <img
            src={lemonDessertImage}
            alt="Lemon Dessert"
          />
          <div className="special-card-body">
            <div className="special-card-title">
              <h3>Lemon Dessert</h3>
              <span className="price">$4.99</span>
            </div>
            <p>
              This comes straight from grandma's recipe book, every last
              ingredient has been sourced and is as authentic as can be
              imagined.
            </p>
            <a href="#" className="delivery-link">
              Order a delivery
            </a>
          </div>
        </article>
      </div>
    </section>
  );
}

export default Specials;
