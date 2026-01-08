import "../styles/services.css";
import { Link } from "react-router-dom";

export default function Services() {
  return (
    <section className="services">
      <div className="services-header">
        <h1>Our Services</h1>
        <p>
          We provide modern digital solutions that help businesses grow, stand
          out and succeed online.
        </p>
      </div>

      <div className="services-grid">
        <div className="service-card stagger">
          <span className="featured-badge">⭐ Most Popular</span>
          <div className="icon">
            <i className="fa-solid fa-code"></i>
          </div>
          <h3>Web Development</h3>
          <p>
            High-quality, responsive and fast-loading websites built with modern
            technologies and clean UI.
          </p>
          <Link to="/contact" className="cta-btn">Get Started</Link>
        </div>

        <div className="service-card stagger">
          <div className="icon">
            <i className="fa-solid fa-laptop-code"></i>
          </div>
          <h3>Frontend Development</h3>
          <p>
            Interactive and user-friendly interfaces using HTML, CSS, JavaScript
            and React.
          </p>
          <Link to="/contact" className="cta-btn">Get Started</Link>
        </div>

        <div className="service-card stagger">
          <div className="icon">
            <i className="fa-solid fa-server"></i>
          </div>
          <h3>Backend Development</h3>
          <p>
            Secure backend systems, APIs and databases designed for scalability
            and performance.
          </p>
          <Link to="/contact" className="cta-btn">Get Started</Link>
        </div>

        <div className="service-card stagger">
          <div className="icon">
            <i className="fa-solid fa-pen-nib"></i>
          </div>
          <h3>UI / UX Design</h3>
          <p>
            Clean, modern and conversion-focused designs that enhance user
            experience.
          </p>
          <Link to="/contact" className="cta-btn">Get Started</Link>
        </div>

        <div className="service-card stagger">
          <div className="icon">
            <i className="fa-solid fa-gauge-high"></i>
          </div>
          <h3>Website Optimization</h3>
          <p>
            Speed optimization, SEO-friendly structure and performance
            improvements.
          </p>
          <Link to="/Contact" className="cta-btn">Get Started</Link>
        </div>

        <div className="service-card stagger">
          <div className="icon">
            <i className="fa-solid fa-briefcase"></i>
          </div>
          <h3>Portfolio & Business Websites</h3>
          <p>
            Personal portfolios and professional business websites that build
            trust and brand value.
          </p>
          <Link to="/Contact" className="cta-btn">Get Started</Link>
        </div>
      </div>
    </section>
  );
}
