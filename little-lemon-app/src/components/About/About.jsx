import React from "react";
import "./About.css";
import chefImage from "../../assets/images/mario-and-adrian-b.jpg";

function About() {
  return (
    <section className="about">
      <div className="about-inner">
        <div className="about-text">
          <h2 className="about-title">Little Lemon</h2>
          <h3>Our Story</h3>
          <p>
            Founded by Mario and Adrian, Little Lemon opened its doors in
            December 2009. Located in a restored 1940's home with one of the
            most notable gardens and outdoor patio spaces in Oklahoma, every
            attention to detail matters.
          </p>
          <p>
            Bringing their combined culture and spirited hospitality to the
            forefront. Our village will greet you with a dose of warm,
            genuine, Mediterranean hospitality as you indulge in the taste
            and traditions.
          </p>
          <p>
            Today Little Lemon has become a home away from home for our local
            Oklahoma community and international travelers.
          </p>
        </div>

        <div className="about-image">
          <img
            src={chefImage}
            alt="Chef Mario and Adrian"
          />
        </div>
      </div>
    </section>
  );
}

export default About;
