import "./App.css";
import profile from "./images/grv.jpeg";

function App() {
  return (
    <div className="container">

      {/* ========== HERO SECTION ========== */}
      <section className="hero" id="home">
        <div className="hero-text">
          <h1>
            Hello, Let's Work Together <br />
            <span>GAURAV SINGH</span>
          </h1>

          <h2>
            And I'm a <span className="highlight">Frontend Developer</span>
          </h2>

          <p>
            I design and develop modern, responsive, and user-friendly web
            applications using React, JavaScript, and modern CSS.
          </p>

          <div className="buttons">
            <a href="#contact" className="btn primary">
              Hire Me
            </a>
            <a href="/resume.pdf" className="btn outline" download>
              Download CV
            </a>
          </div>
        </div>

        <div className="hero-img">
          <img src={profile} alt="Gaurav Singh Profile" />
        </div>
      </section>

      {/* ========== ABOUT SECTION ========== */}
      <section className="about" id="about">
        <h2>About Me</h2>
        <p>
          I am a passionate Frontend Developer focused on building clean,
          responsive, and performance-optimized web applications.
          I enjoy turning ideas into reality using modern web technologies.
        </p>
      </section>

      {/* ========== SKILLS SECTION ========== */}
     
            <section className="skills-section" id="skills">
  <h2>My Skills</h2>

  <div className="skill">
    <span>HTML</span>
    <div className="progress">
      <div className="progress-bar html">90%</div>
    </div>
  </div>

  <div className="skill">
    <span>CSS</span>
    <div className="progress">
      <div className="progress-bar css">85%</div>
    </div>
  </div>

  <div className="skill">
    <span>JavaScript</span>
    <div className="progress">
      <div className="progress-bar js">75%</div>
    </div>
  </div>

  <div className="skill">
    <span>React</span>
    <div className="progress">
      <div className="progress-bar react">70%</div>
    </div>
  </div>
</section>

 {/* ========== PROJECTS SECTION ========== */}
<section className="projects-section" id="projects">
 <h2>Projects</h2>

 <div className="projects">
 <div className="project-card">
  <h3>Portfolio Website</h3>
 <p>
  Personal portfolio built using React with modern UI,
   animations, and responsive design.
 </p>
 </div>

<div className="project-card">
 <h3>Landing Page</h3>
  <p>
  High-converting landing page built using HTML, CSS, and JavaScript.
 </p>
 </div>

 <div className="project-card">
 <h3>Todo App</h3>
 <p>
 React-based Todo application with add, delete, and filter features.
  </p>
 </div>
 </div>
 </section>

  {/* ========== CONTACT SECTION ========== */}
 <section className="contact-section" id="contact">
  <h2>Contact Me</h2>

  <p className="contact-text">
    Feel free to reach out for projects, collaborations, or opportunities.
  </p>

  <form>
    <input type="text" placeholder="Your Name" required />
    <input type="email" placeholder="Your Email" required />
    <textarea placeholder="Write your message here..." required></textarea>

    <button className="btn primary">Let’s Connect 🚀</button>
  </form>

  <div className="contact-info">
    <p>📧 Email: <a href="mailto:gauravsinght34@gmail.com">gauravsinght34@gmail.com</a></p>
  </div>

  <div className="socials">
    <a href="https://www.linkedin.com/in/gaurav-kumar-91r" target="_blank" rel="noreferrer">
      LinkedIn
    </a>
    <a href="https://github.com/gauravsinngh8" target="_blank" rel="noreferrer">
      GitHub
    </a>
  </div>
</section>
<footer className="footer">
  © 2025 Gaurav Singh | Built with ❤️ using React
</footer>

</div>
);
}

export default App;
