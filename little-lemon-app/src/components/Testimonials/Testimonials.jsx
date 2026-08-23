import React from "react";
import "./Testimonials.css";

function Testimonials() {
  return (
    <section className="testimonials">
      <h2>Testimonials</h2>

      <div className="testimonials-grid">
        {/* Card 1 */}
        <article className="testimonial-card">
          <div className="testimonial-head">
            <div className="avatar">SM</div>
            <span className="name">Samuel Morifi</span>
          </div>
          <div className="stars">★★★★★</div>
          <p>
            If I could I'd give them 10 stars. Friendly and smart staff,
            amazing customer service!
          </p>
        </article>

        {/* Card 2 */}
        <article className="testimonial-card">
          <div className="testimonial-head">
            <div className="avatar">TM</div>
            <span className="name">Theo Masango</span>
          </div>
          <div className="stars">★★★★★</div>
          <p>
            Everything we ordered was delicious. The grilled meatballs were
            packed with flavor.
          </p>
        </article>

        {/* Card 3 */}
        <article className="testimonial-card">
          <div className="testimonial-head">
            <div className="avatar">FS</div>
            <span className="name">Fiona Schulte</span>
          </div>
          <div className="stars">★★★★★</div>
          <p>
            The atmosphere was beautiful, the food was fresh and flavorful,
            everything, amazing
          </p>
        </article>

        {/* Card 4 */}
        <article className="testimonial-card">
          <div className="testimonial-head">
            <div className="avatar">JB</div>
            <span className="name">John Bloom</span>
          </div>
          <div className="stars">★★★★★</div>
          <p>
            Our party of four had a wonderful early dinner at Little Lemon
            Restaurant
          </p>
        </article>
      </div>
    </section>
  );
}

export default Testimonials;
