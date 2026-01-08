import { useState } from "react";
import "../styles/Contact.css";

export default function Contact() {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("");

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const midX = rect.width / 2;
    const midY = rect.height / 2;

    setTilt({
      x: ((y - midY) / midY) * -6,
      y: ((x - midX) / midX) * 6,
    });
  };

  const handleMouseLeave = () => setTilt({ x: 0, y: 0 });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
  e.preventDefault();
  setStatus("Sending...");

  try {
    const res = await fetch(
      "http://localhost/webnexsite/backend/api/contact.php",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      }
    );

    const data = await res.json();

    if (data.success) {
      setStatus("Message sent successfully!  The team will contact you 24/7");
      setFormData({ name: "", email: "", message: "" });
    } else {
      setStatus(data.error || "Failed to send message.");
    }
  } catch (error) {
    setStatus("Error sending message.");
  }
};


  return (
    <section className="contact-section">
      <div className="contact-container">
        {/* LEFT */}
        <div className="contact-left">
          <h2>
            Contact <span>Webnex</span>
          </h2>
          <p>
            Webnex is a web development agency specializing in modern websites,
            web apps, and digital solutions. We help businesses build fast,
            scalable, and high-converting online experiences.
          </p>
        </div>

        {/* RIGHT */}
        <div className="contact-right-grid">
          {/* EMAIL FORM CARD */}
          <div
            className="contact-card large"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
              transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
            }}
          >
            <h3>Email Us</h3>

            <form onSubmit={handleSubmit}>
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                required
              />
              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={handleChange}
                required
              />
              <textarea
                name="message"
                rows="4"
                placeholder="Your Message"
                value={formData.message}
                onChange={handleChange}
                required
              />
              <button type="submit">Send Message</button>
              <p className="status">{status}</p>
            </form>
          </div>

          {/* DIXIT CARD */}
          <div className="contact-card small">
            <h3>Dixit Prajapati</h3>
            <p className="role">Co-Founder · Webnex</p>
            <p>📞 +91 9601676909</p>
            <a href="tel:+919601676909" className="contact-btn">
              Call Dixit
            </a>
          </div>

          {/* PRANAY CARD */}
          <div className="contact-card small">
            <h3>Pranay Prajapati</h3>
            <p className="role">Co-Founder · Webnex</p>
            <p>📞 +91 9510934184</p>
            <a href="tel:+919510934184" className="contact-btn">
              Call Pranay
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
