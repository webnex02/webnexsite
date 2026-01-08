import "../styles/Home.css";
import { Link } from "react-router-dom";
import heroImage from "../assets/images/webnex.jpg";

const Home = () => {
  return (
    <div className="home">
      {/* HERO SECTION */}
      <section className="hero" id="home">
        <div className="hero-content">
          <h1>
            We Build Digital Experiences That <span>Grow Brands</span>
          </h1>
          <p>
            Webnex is a creative digital agency helping businesses grow with
            modern websites, marketing, and branding solutions.
          </p>

          <div className="hero-buttons">
            <Link to="/services" className="btn-primary">
              Our Services
            </Link>

            <Link to="/contact" className="btn-outline">
              Get Free Consultation
            </Link>
          </div>
        </div>

        <div className="hero-image">
          <img src={heroImage} alt="Webnex Agency" />
        </div>
      </section>

      {/* ABOUT PREVIEW */}
      <section className="about-preview" id="about">
        <h2>
          Why Choose <span>Webnex</span>?
        </h2>
        <p>
          We are not just developers — we are growth partners. Our mission is to
          help brands stand out and scale faster in the digital world.
        </p>

        <div className="about-cards">
          <div className="card">
            <h3>Creative Design</h3>
            <p>Modern, clean, and user-focused designs that convert.</p>
          </div>
          <div className="card">
            <h3>Smart Development</h3>
            <p>Fast, secure, and scalable websites using latest tech.</p>
          </div>
          <div className="card">
            <h3>Growth Strategy</h3>
            <p>Marketing solutions that bring real business results.</p>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="services-preview" id="services">
        <h2>
          <span>Our Services</span>
        </h2>

        <div className="services-grid">
          <div className="service-box">
            <h3>Website Development</h3>
            <p>Fast, responsive & modern websites</p>
          </div>

          <div className="service-box">
            <h3>Landing Pages</h3>
            <p>High converting landing pages</p>
          </div>

          <div className="service-box">
            <h3>E-commerce Website</h3>
            <p>Secure online stores for growth</p>
          </div>

          <div className="service-box">
            <h3>Business Website</h3>
            <p>Professional brand presence</p>
          </div>

          <div className="service-box">
            <h3>Management System</h3>
            <p>Custom admin & management panels</p>
          </div>
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="cta">
        <h2>Let’s Build Something Amazing Together</h2>
        <p>Ready to grow your business with Webnex?</p>
        <Link to="/contact" className="btn-primary">
          Contact Us
        </Link>
      </section>
    </div>
  );
};

export default Home;
