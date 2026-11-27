import "./Home.css";
import weconnectDashboard from "../assets/weconnect-dashboard.png";

function Home() {
  return (
    <div className="portfolio">
      {/* NAVBAR */}
      <nav className="navbar" aria-label="Main navigation">
        <h2 className="logo">Yusuf Mubarak</h2>

        <ul className="navLinks">
          <li>
            <a href="#about">About</a>
          </li>

          <li>
            <a href="#skills">Skills</a>
          </li>

          <li>
            <a href="#projects">Projects</a>
          </li>

          <li>
            <a href="#contact">Contact</a>
          </li>
        </ul>
      </nav>

      {/* HERO */}
      <section id="about" className="hero">
        <div className="heroContent">
          <p className="intro">👋 Hello, I'm</p>

          <h1>Yusuf Mubarak</h1>

          <h3>Frontend Developer Building Modern Web Applications</h3>

          <p className="status">
            🟢 Open to Remote Frontend Opportunities
            </p>

          <p className="description">
            Frontend Developer specializing in React,
            JavaScript, responsive web applications,
            dashboard systems, and modern user interfaces.
            <br />
            <br />
            I have experience in building production-ready applications
            including WeConnect and an Enterprise Document Management
            System (EDMS), delivering clean interfaces and scalable
            user experiences.
          </p>

          <div className="heroButtons">
            <a href="#projects" className="primaryBtn">
              View My Work
            </a>

            <a href="#contact"
            className="secondaryBtn"
            >
            Let's Talk
            </a>
          </div>
        </div>

        <div className="heroImage">
          <img
            src="/profile.jpg"
            alt="Yusuf Mubarak"
          />
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="skills">
        <h2>Tech Stack</h2>

        <div className="skillsGrid">
          <div>React</div>
          <div>JavaScript</div>
          <div>HTML5</div>
          <div>CSS3</div>
          <div>Git</div>
          <div>GitHub</div>
          <div>Responsive Design</div>
          <div>CSS Modules</div>
          <div>UI Development</div>
          <div>Component Architecture</div>
        </div>
      </section>

      {/* EDUCATION */}
<section id="education" className="education">
  <h2>Education & Background</h2>

  <div className="educationCard">
    <h3>Ambrose Alli University, Ekpoma</h3>

    <p>
      Bachelor of Science (B.Sc.) in Business Administration
    </p>

    <p>
      Expected Graduation: 2026
    </p>

    <p>
      While pursuing my degree in Business Administration,
      I developed a strong passion for software development
      and have dedicated my time to learning modern frontend
      technologies, building real-world applications, and
      continuously improving my skills as a React Developer.
    </p>
  </div>
</section>

<section className="experience">
  <h2>Professional Experience</h2>

  <div className="experienceCard">
    <h3>Frontend Developer Intern</h3>
    <p>
      Worked as a Frontend Developer Intern, collaborating with a development
      team to build and maintain enterprise web applications using React and
      modern frontend technologies.
    </p>

    <ul>
      <li>Developed responsive and reusable React components.</li>
      <li>Integrated frontend applications with REST APIs.</li>
      <li>Collaborated with backend developers to implement business requirements.</li>
      <li>Improved user interfaces and overall user experience.</li>
      <li>Worked on confidential enterprise projects including:</li>
      <ul>
        <li>Enterprise Document Management System (EDMS)</li>
        <li>Ogun State Internal Revenue Service (OGIRS) Portal</li>
        <li>Ogun State Government Revenue System (OGSR)</li>
        <li>HEISTA Platform</li>
      </ul>
    </ul>
  </div>
</section>

{/* STATS */}
<section className="stats">
  <h2>Quick Overview</h2>

  <div className="statsGrid">
    <div className="statCard">
      <h3>2+</h3>
      <p>Production Projects</p>
    </div>

    <div className="statCard">
      <h3>10+</h3>
      <p>Frontend Technologies</p>
    </div>

    <div className="statCard">
      <h3>100%</h3>
      <p>Responsive Design Focus</p>
    </div>

    <div className="statCard">
      <h3>2026</h3>
      <p>Expected Graduation</p>
    </div>
  </div>
</section>

      {/* PROJECTS */}
      <section id="projects" className="projects">
        <h2>Featured Projects</h2>

        <div className="projectGrid">

          {/* WeConnect */}
            <div className="projectCard">
              <img
                src={weconnectDashboard}
                alt="WeConnect Dashboard"
                className="projectImage"
              />

              <h3>WeConnect</h3>

              <p>
                <strong>Professional Networking Platform (In Development)</strong>
                <br /><br />
                WeConnect is a professional networking platform designed to empower
                digital and financial professionals to showcase their expertise, build
                visibility, and unlock global opportunities.
                <br /><br />
                The platform is currently under active development and is being built
                with a strong focus on scalability, security, and production readiness.
              </p>

              <span>
                React • JavaScript • CSS Modules • REST APIs • Responsive Design
              </span>

              <div className="projectBtns">
                <button className="privateBtn">
                  Production Launch Coming Soon
                </button>
              </div>

              <div className="projectStatus">
                <p>
                  <strong>Status:</strong> Private project under active development.
                </p>
              </div>
            </div>
          {/* EDMS */}
          <div className="projectCard">
            <h3>
              Enterprise Document Management System
            </h3>

            <p>
              Professional document management platform
              developed for an organization.
              Features include document previews,
              approval workflows, download management,
              dashboard interfaces, user management,
              and API integrations.
            </p>

            <span>
              React • CSS Modules • REST APIs
            </span>

            <div className="projectBtns">
              <button className="privateBtn">
                Confidential Client Project
              </button>
            </div>
          </div>

          {/* Portfolio */}
          <div className="projectCard">
            <h3>Developer Portfolio</h3>

            <p>
              Personal portfolio showcasing projects,
              technical skills, experience, and
              contact information for recruiters
              and clients.
            </p>

            <span>
              React • CSS • Responsive Design
            </span>

            <div className="projectBtns">
              <a href="#about">
                Current Project
              </a>
            </div>
          </div>

            {/* CodeAlpha Projects */}

{/* Image Gallery */}
<div className="projectCard codeAlphaCard">
  <div className="codeAlphaHeader">
    <span className="codeAlphaTag">CodeAlpha Internship</span>
    <span className="codeAlphaNumber">01</span>
  </div>

  <h3>Interactive Image Gallery</h3>

  <p>
    A responsive image gallery built to display and organize
    images in an interactive layout. Designed with a focus
    on clean presentation and user-friendly navigation.
  </p>

  <span className="codeAlphaTech">
    HTML • CSS • JavaScript
  </span>

  <div className="codeAlphaButtons">
    <a
      href="https://github.com/Hopeyemi1/CodeAlpha_Project/tree/main/Task-1-Image-Gallery"
      target="_blank"
      rel="noreferrer"
    >
      View on GitHub ↗
    </a>
  </div>
</div>

{/* Calculator */}
<div className="projectCard codeAlphaCard">
  <div className="codeAlphaHeader">
    <span className="codeAlphaTag">CodeAlpha Internship</span>
    <span className="codeAlphaNumber">02</span>
  </div>

  <h3>Interactive Calculator</h3>

  <p>
    A functional calculator application designed to perform
    basic mathematical operations through a clean and
    responsive user interface.
  </p>

  <span className="codeAlphaTech">
    HTML • CSS • JavaScript
  </span>

  <div className="codeAlphaButtons">
    <a
      href="https://github.com/Hopeyemi1/CodeAlpha_Project/tree/main/Calculator"
      target="_blank"
      rel="noreferrer"
    >
      View on GitHub ↗
    </a>
  </div>
</div>

{/* Music Player */}
<div className="projectCard codeAlphaCard">
  <div className="codeAlphaHeader">
    <span className="codeAlphaTag">CodeAlpha Internship</span>
    <span className="codeAlphaNumber">03</span>
  </div>

  <h3>Music Player</h3>

  <p>
    A browser-based music player with audio playback
    functionality and an interactive interface for
    enjoying music.
  </p>

  <span className="codeAlphaTech">
    React • JavaScript • CSS
  </span>

  <div className="codeAlphaButtons">
    <a
      href="https://github.com/Hopeyemi1/CodeAlpha_Project/tree/main/task-4-music-player"
      target="_blank"
      rel="noreferrer"
    >
      View on GitHub ↗
    </a>
  </div>
</div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="contact">
        <h2>Let's Connect</h2>

        <p>
          I'm currently open to remote frontend
          development opportunities, freelance
          projects and collaborations.
        </p>

        <div className="contactLinks">
          <a href="mailto:ym32811@gmail.com">
            📧 Email Me
          </a>

          <a
            href="https://wa.me/2348149950618"
            target="_blank"
            rel="noreferrer"
          >
            💬 WhatsApp
          </a>

          <a
            href="https://github.com/Hopeyemi1"
            target="_blank"
            rel="noreferrer"
          >
            💻 GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/yusuf-mubarak-807b873b3/"
            target="_blank"
            rel="noreferrer"
          >
            🔗 LinkedIn
          </a>
        </div>
      </section>

     <footer className="footer">
        <p>
            © 2026 Yusuf Mubarak. Built with React.
        </p>
        </footer>
    </div>
  );
}

export default Home;