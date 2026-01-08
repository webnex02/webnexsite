import React from "react";
import "../styles/Footer.css";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* Brand Section */}
        <div className="footer-box">
          <h2 className="footer-logo">Webnex</h2>
          <p className="footer-text">
            We build modern, responsive and high-performance websites for clients.
            Your business, our responsibility.
          </p>
        </div>

        {/* Services */}
        <div className="footer-box">
          <h3>Services</h3>
          <ul>
            <li>E-commerce web site</li>
            <li>Business web site</li>
            <li>Management web site</li>
            <li>Portfolio Websites</li>
          </ul>
        </div>

        {/* Quick Links */}
        <div className="footer-box">
          <h3>Quick Links</h3>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/services">Services</Link></li>
            <li><Link to="/portfolie">Portfolio</Link></li>
            <li><Link to="/testimonial">Testimonial</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div className="footer-box">
          <h3>Contact</h3>

          <p>
            <i className="fa-solid fa-envelope footer-icon"></i>
            <a href="mailto:webnexcoder@gmail.com">
              webnexcoder@gmail.com
            </a>
          </p>

          <p>
            <i className="fa-solid fa-phone footer-icon"></i>
            <a href="tel:+919601676909">+91 9601676909</a>
          </p>

          <p>
            <i className="fa-solid fa-phone footer-icon"></i>
            <a href="tel:+919510934184">+91 9510934184</a>
          </p>

          <p>
            <i className="fa-solid fa-location-dot footer-icon"></i>
            India, Gujarat
          </p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Webnex. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
