import React from "react";
import littleLemonLogo from "../../assets/images/logo.svg";
import "./Footer.css";

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        {/* Brand column */}
        <div className="footer-col footer-brand">
          <div className="logo">
            <img src={littleLemonLogo} alt="Little Lemon Logo"/>
          </div>
          <p className="address">
            5845 S 107th E Ave,
            <br />
            Tulsa, Oklahoma,
            <br />
            74146
          </p>
          <p className="phone">(918) 249-8733</p>
          <button className="btn btn-primary">e-mail signup</button>
        </div>

        {/* Navigation column */}
        <div className="footer-col">
          <h4>Doormat Navigation</h4>
          <ul>
            <li><a href="#">Home</a></li>
            <li><a href="#">About</a></li>
            <li><a href="#">Menu</a></li>
            <li><a href="#">Reservation</a></li>
            <li><a href="#">Order Online</a></li>
            <li><a href="#">Login</a></li>
          </ul>
        </div>

        {/* Social column */}
        <div className="footer-col">
          <h4>Social Media Links</h4>
          <ul>
            <li><a href="#">Tik Tok</a></li>
            <li><a href="#">Youtube</a></li>
            <li><a href="#">Instagram</a></li>
            <li><a href="#">Facebook</a></li>
            <li><a href="#">Pinterest</a></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
