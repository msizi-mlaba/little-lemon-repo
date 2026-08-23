// Header.jsx
//
// This component now receives two PROPS from its parent (App.jsx):
// - currentPage: a string ("home" or "reservations") telling us which
//   page is currently showing, so we can visually highlight the active link.
// - onNavigate: a FUNCTION passed down from App. Calling it tells App
//   to change its `page` state. Header itself doesn't hold any page
//   state — it just triggers a change in its parent. This is the same
//   "child calls a function the parent gave it" pattern used elsewhere.

import React from "react";
import littleLemonLogo from "../../assets/images/logo.svg";
import "./Header.css";

function Header({ currentPage, onNavigate }) {
  return (
    <header className="site-header">
      <div className="logo">
        <img src={littleLemonLogo} alt="Little Lemon Logo"/>
      </div>

      <nav className="main-nav">
        {/* onClick receives the browser's click event as `e`.
            e.preventDefault() stops the <a> tag's default behaviour
            (jumping to the top of the page via href="#").
            Then we call onNavigate("home") — the function App gave us —
            passing "home" as the page we want to switch to. */}
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            onNavigate("home");
          }}
          // We compare currentPage (the prop from App) to "home" to
          // decide whether to apply the "active-link" CSS class.
          className={currentPage === "home" ? "active-link" : ""}
        >
          Home
        </a>
        <a href="#">About</a>
        <a href="#">Menu</a>
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            onNavigate("reservations");
          }}
          className={currentPage === "reservations" ? "active-link" : ""}
        >
          Reservation
        </a>
        <a href="#">Order Online</a>
        <a href="#">Login</a>
      </nav>
    </header>
  );
}

export default Header;
