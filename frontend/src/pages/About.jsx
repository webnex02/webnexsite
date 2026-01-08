import React from "react";
import "../styles/About.css";

const About = () => {
  return (
    <section className="about">

      {/* Hero Section */}
      <div className="about-hero">
        <h1>About Webnex</h1>
        <p>
          We help businesses grow by creating modern, scalable and high-performing
          websites tailored to client needs.
        </p>
      </div>

      {/* Who We Are */}
      <div className="about-container">
        <div className="about-box">
          <h2>Who We Are</h2>
          <p>
            Webnex is a professional web development service focused on delivering
            custom digital solutions for clients. We work closely with businesses
            to understand their goals and convert ideas into powerful web
            experiences.
          </p>
        </div>

        <div className="about-box">
          <h2>What We Do</h2>
          <p>
            We design and develop fully responsive, secure and user-friendly
            websites using modern technologies to help clients build strong
            online presence.
          </p>
        </div>
      </div>

      {/* Services */}
      <div className="services">
        <h2>Our Services</h2>

        <div className="services-grid">
          <div className="service-card">
            <h3>E-Commerce Websites</h3>
            <p>
              Complete online stores with product management, payment
              integration and customer-friendly UI.
            </p>
          </div>

          <div className="service-card">
            <h3>Management Systems</h3>
            <p>
              Custom management websites for handling data, users, reports
              and business operations efficiently.
            </p>
          </div>

          <div className="service-card">
            <h3>Business Websites</h3>
            <p>
              Professional business websites to showcase services, build
              trust and generate leads.
            </p>
          </div>
        </div>
      </div>

      {/* Why Choose Us */}
      <div className="why-us">
        <h2>Why Choose Webnex</h2>

        <ul>
          <li>✔ Modern & responsive designs</li>
          <li>✔ Client-focused custom solutions</li>
          <li>✔ Fast delivery & clean code</li>
          <li>✔ Affordable pricing</li>
        </ul>
      </div>

    </section>
  );
};

export default About;
