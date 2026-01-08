import React from "react";
import "../styles/portfolie.css"; // CSS file

// Images (assume aap src/assets/images me rakhe hain)
import pranayImg from "../assets/images/pranay.jpg";
import dixitImg from "../assets/images/dixit.jpg"; // rename appropriately

const Team = () => {
  return (
    <section className="team">

      {/* TEAM HEADER */}
      <div className="team-header">
        <h1>Meet the Team</h1>
        <p>
          We are the creators behind Webnex — building professional websites
          that help clients grow digitally.
        </p>
      </div>

      {/* TEAM MEMBERS */}
      <div className="team-container">

        {/* MEMBER 1 */}
        <div className="team-card slide-left">
          <img src={pranayImg} alt="Prajapati Pranay" />
          <h2>Prajapati Pranay</h2>
          <h4>Frontend / Full Stack Developer</h4>
          <p>
            I specialize in creating modern, responsive and user-friendly
            websites using HTML, CSS, JavaScript and React.
            I focus on clean UI and performance.
          </p>
          <a href="https://pranayportfolio31.netlify.app/" target="_blank" rel="noopener noreferrer">
            View My Portfolio
          </a>
        </div>

        {/* MEMBER 2 */}
        <div className="team-card slide-right">
          <img src={dixitImg} alt="Prajapati Dixit" />
          <h2>Prajapati Dixit</h2>
          <h4>Backend / Full Stack Developer</h4>
          <p>
            I work on backend logic, APIs and management systems.
            My goal is to build secure and scalable web solutions for clients.
          </p>
          <a href="https://dixitportfolieo.netlify.app/" target="_blank" rel="noopener noreferrer">
            View Portfolio
          </a>
        </div>

      </div>

    </section>
  );
};

export default Team;
