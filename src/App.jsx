import { useState } from "react";
import "./App.css";

const projects = [
  {
    id: 1,
    name: "Trendora - Ecommerce Website",
    category: "React",
    technologies: "React.js, Tailwind CSS, JavaScript",
    image: "/images/trendora.png",
    description:
      "A responsive ecommerce application developed using React. Users can browse products, view product details, manage shopping cart items and proceed through a demo checkout. The application uses reusable components and structured state management.",
    githubUrl: "https://github.com/dhanusreeRajasekaran/E-commerce-Project-React-project.git",
    liveUrl: "https://e-commerce-project-react-project.vercel.app/",
  },
  {
    id: 2,
    name: "ShopEase - Ecommerce Website",
    category: "JavaScript",
    technologies: "HTML5, CSS3, JavaScript, LocalStorage",
    image:
      "/images/shopease.png",
    description:
      "A responsive ecommerce website with product listings and cart management. JavaScript DOM manipulation and LocalStorage are used to manage cart functionality and preserve cart data.",
    githubUrl: "https://github.com/dhanusreeRajasekaran/ShopEase-project.git",
    liveUrl: "https://shopease-project-flax.vercel.app/",
  },
  {
    id: 3,
    name: "Weather App",
    category: "JavaScript",
    technologies: "HTML5, CSS3, JavaScript, Weather API",
    image:
      "/images/weather.png",
    description:
      "A weather application that displays weather information based on the selected city. It uses JavaScript and a weather API to retrieve and display weather data dynamically.",
    githubUrl: "https://github.com/dhanusreeRajasekaran/Weather--App.git",
    liveUrl: "https://weatherappjs-bice.vercel.app/",
  },
  {
    id: 4,
    name: "Student Management System",
    category: "JavaScript",
    technologies: "HTML, CSS, JavaScript, REST API",
    image:
      "/images/student.png",
    description:
      "A student management application that uses REST APIs to perform CRUD operations. It includes dynamic student records, form handling, editing, deletion and API-based data updates.",
    githubUrl: "https://github.com/dhanusreeRajasekaran/Student-Management--..git",
    liveUrl: "https://student-managementjs.vercel.app/",
  },
  {
    id: 5,
    name: "Hospital Management System",
    category: "Python",
    technologies: "Python, Tkinter, SQLite",
    image:
      "/images/management.png",
    description:
      "A desktop hospital management application developed using Python Tkinter. It includes a dashboard, patient registration, patient management and billing functionality using SQLite for data storage.",
    githubUrl: "https://github.com/dhanusreeRajasekaran/Hospital-management-system.git",
    liveUrl: "",
  },
  {
    id: 6,
    name: "CrowdSync - Crowd Monitoring System",
    category: "IoT",
    technologies: "ESP32, IR/ToF Sensors, Raspberry Pi",
    image:
      "https://images.unsplash.com/photo-1506157786151-b8491531f063?w=900",
    description:
      "A two-entrance crowd monitoring system designed to track entry, exit and occupancy in an auditorium. ESP32 boards and sensors are used for people counting, while Raspberry Pi camera validation supports occupancy monitoring.",

  },
];

const skills = [
  { name: "HTML5", level: 90 },
  { name: "CSS3", level: 85 },
  { name: "JavaScript", level: 80 },
  { name: "React.js", level: 75 },
  { name: "Bootstrap", level: 80 },
  { name: "Python", level: 75 },
  { name: "Django (Learning)", level: 65 },
  { name: "Git & GitHub", level: 75 },
];

function App() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);

  const filters = ["All", "JavaScript", "React", "Python", "IoT"];

  const filteredProjects =
    activeFilter === "All"
      ? projects
      : projects.filter((project) => project.category === activeFilter);

  function scrollToSection(id) {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
    });
  }

  return (
    <>
      {/* Navbar */}
      <header className="navbar">
        <a href="#home" className="logo">
          Dhanusree R G<span>.</span>
        </a>

        <nav>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#resume">Resume</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>

        <a className="nav-resume" href="/resume.pdf" download>
          Resume
        </a>
      </header>

      <main>
        {/* Hero */}
        <section id="home" className="hero section">
          <div className="hero-content">
            <p className="eyebrow">WELCOME TO MY PORTFOLIO</p>

            <h1>
              Hello, I'm <span>Dhanusree</span>
            </h1>

            <h2>Full Stack Developer</h2>

            <p className="hero-description">
              I develop responsive and interactive web applications
              using modern web technologies. I enjoy building
              user-friendly interfaces and developing applications
              that combine frontend and backend functionality.
            </p>

            <div className="hero-buttons">
              <button
                className="primary-btn"
                onClick={() => scrollToSection("projects")}
              >
                View My Work
              </button>

              <button
                className="outline-btn"
                onClick={() => scrollToSection("contact")}
              >
                Get In Touch
              </button>
            </div>

            <div className="hero-social">
              <a
                href="https://github.com/dhanusreeRajasekaran"
                target="_blank"
                rel="noreferrer"
              >
                GitHub ↗
              </a>

              <a
                href="https://linkedin.com/in/dhanusree-rajasekaran-03318b286"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn ↗
              </a>
            </div>
          </div>

          <div className="hero-decoration">
            <div className="hero-orbit">
              <span>CREATIVE</span>
              <span>•</span>
              <span>FULL STACK</span>
              <span>•</span>
              <span>DEVELOPER</span>
            </div>

            <div className="hero-symbol">&lt;/&gt;</div>
          </div>
        </section>

        {/* About */}
        <section id="about" className="section about-section">
          <div className="section-heading">
            <h2>About Me</h2>
            <p>Building web applications through creativity and code.</p>
          </div>

          <div className="about-content">
            <p>
              I'm an Electronics and Communication Engineering
              graduate passionate about software development and
              building web applications. I enjoy transforming
              ideas into interactive digital experiences using
              HTML, CSS, JavaScript and React.js.
            </p>

            <p>
              I work on developing responsive user interfaces,
              integrating application functionality and building
              structured web applications. I also work with Python
              and Django for backend development, with an interest
              in creating complete web applications that provide
              reliable functionality and a smooth user experience.
            </p>

            <p>
              Through practical projects, I continue to strengthen
              my programming, problem-solving and application
              development skills while exploring new technologies.
            </p>

            <div className="about-cards">
              <article className="info-card">
                <span className="card-icon">&lt;/&gt;</span>
                <div>
                  <h3>Web Development</h3>
                  <p>
                    Developing interactive and responsive web
                    applications.
                  </p>
                </div>
              </article>

              <article className="info-card">
                <span className="card-icon">⚡</span>
                <div>
                  <h3>Full Stack Development</h3>
                  <p>
                    Exploring frontend and backend technologies to build
                    complete and functional web applications.
                  </p>
                </div>
              </article>

              <article className="info-card">
                <span className="card-icon">↗</span>
                <div>
                  <h3>Application Development</h3>
                  <p>
                    Building functional applications through
                    frontend and backend technologies.
                  </p>
                </div>
              </article>

              <article className="info-card">
                <span className="card-icon">✓</span>
                <div>
                  <h3>Problem Solving</h3>
                  <p>
                    Applying logical thinking to develop
                    practical software solutions.
                  </p>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="section skills-section" >
          <div className="section-heading">
            <h2>Technical Skills</h2>
            <p>Technologies I use to build web applications.</p>
          </div>

          <div className="skills-grid">
            {skills.map((skill) => (
              <div className="skill-item" key={skill.name}>
                <div className="skill-label">
                  <span>{skill.name}</span>
                  <span>{skill.level}%</span>
                </div>

                <div className="skill-track">
                  <div
                    className="skill-progress"
                    style={{ width: `${skill.level}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Resume */}
        <section id="resume" className="section resume-section">
          <div className="section-heading">
            <h2>Resume</h2>
            <p>My education, certifications and background.</p>
          </div>

          <div className="resume-grid">
            <div>
              <h3 className="resume-column-title">Education</h3>

              <article className="resume-item">
                <h4>B.E. Electronics & Communication Engineering</h4>
                <span className="resume-date">2022 – 2026</span>
                <p className="resume-place">
                  Vivekanandha College of Engineering for Women
                </p>
                <p>CGPA: 8.24</p>
              </article>

              <article className="resume-item">
                <h4>Higher Secondary Certificate (HSC)</h4>
                <span className="resume-date">2022</span>
                <p className="resume-place">
                  Vivekananda Vidyalaya Matric Hr. Sec. School, Muthur
                </p>
                <p>Percentage: 92.1%</p>
              </article>

              <article className="resume-item">
                <h4>Secondary School Leaving Certificate (SSLC)</h4>
                <span className="resume-date">2020</span>
                <p className="resume-place">
                  Vivekananda Vidyalaya Matric Hr. Sec. School, Muthur
                </p>
                <p>Percentage: 99.2%</p>
              </article>
            </div>

            <div>
              <h3 className="resume-column-title">Certifications</h3>

              <article className="resume-item">
                <h4>Spoken Tutorial - HTML</h4>
                <p>
                  Completed HTML learning and certification
                  through Spoken Tutorial.
                </p>
              </article>

              <article className="resume-item">
                <h4>Drone Assembly and Flying Workshop</h4>
                <span className="resume-date">3 Days</span>
                <p>
                  Participated in a workshop on drone assembly
                  and flying.
                </p>
              </article>

              <article className="resume-item">
                <h4>Technical Focus</h4>
                <p className="resume-place">
                  Web Application Development
                </p>
                <p>
                  React.js, JavaScript, Python, Django,
                  responsive web development and application
                  functionality.
                </p>
              </article>
            </div>
          </div>
<div className="download-area">
  <p>Explore my qualifications and technical background.</p>

  <div className="resume-buttons">

    {/* View Resume */}
    <a
      href="/images/resume.pdf"
      target="_blank"
      rel="noopener noreferrer"
      className="outline-btn"
    >
      ↗ View Resume
    </a>

    {/* Download Resume */}
    <a
      href="/images/resume.pdf"
      download="Dhanusree_R_G_Resume.pdf"
      className="primary-btn download-btn"
    >
      ↓ Download Resume
    </a>

  </div>
</div>
         
          
        </section>

        {/* Projects */}
        <section id="projects" className="section projects-section">
          <div className="section-heading">
            <h2>
              {selectedProject ? "Project Details" : "My Projects"}
            </h2>

            <p>
              {selectedProject
                ? "Explore the project, technologies and source code."
                : "Applications and projects developed using different technologies."}
            </p>
          </div>

          {selectedProject ? (
            <div className="project-detail">
              <button
                className="back-btn"
                onClick={() => setSelectedProject(null)}
              >
                ← Back to Projects
              </button>

              <img
                src={selectedProject.image}
                alt={selectedProject.name}
              />

              <h3>{selectedProject.name}</h3>

              <p>
                <strong>Technologies:</strong>{" "}
                {selectedProject.technologies}
              </p>

              <p>{selectedProject.description}</p>

              <div className="project-links">
                {selectedProject.githubUrl && (
                  <a
                    className="primary-btn"
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    GitHub ↗
                  </a>
                )}

                {selectedProject.liveUrl && (
                  <a
                    className="outline-btn"
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Live Demo ↗
                  </a>
                )}
              </div>
            </div>
          ) : (
            <>
              <div className="project-filters">
                {filters.map((filter) => (
                  <button
                    key={filter}
                    className={
                      activeFilter === filter ? "active" : ""
                    }
                    onClick={() => setActiveFilter(filter)}
                  >
                    {filter}
                  </button>
                ))}
              </div>

              <div className="project-grid">
                {filteredProjects.map((project) => (
                  <article className="project-card" key={project.id}>
                    <button
                      className="project-image-button"
                      onClick={() => setSelectedProject(project)}
                      aria-label={`View ${project.name} details`}
                    >
                      <img src={project.image} alt={project.name} />
                      <span>View Project ↗</span>
                    </button>

                    <div className="project-info">
                      <h3>{project.name}</h3>
                      <p>{project.technologies}</p>

                      <button
                        className="text-btn"
                        onClick={() => setSelectedProject(project)}
                      >
                        View Project →
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </>
          )}
        </section>

        {/* Contact */}
        <section id="contact" className="section contact-section">
          <div className="section-heading">
            <h2>Contact</h2>
            <p>Let's connect and discuss opportunities.</p>
          </div>

          <div className="contact-grid">
            <div className="contact-card">
              <h3>Let's Talk</h3>

              <p>
                I'm interested in software development
                opportunities where I can contribute my skills,
                work on real-world applications and grow as a
                developer.
              </p>

              <p>
                <strong>Email</strong>
                <br />
                <a href="mailto:dhanusreerg23@gmail.com">
                  dhanusreerg23@gmail.com
                </a>
              </p>

              <p>
                <strong>GitHub</strong>
                <br />
                <a
                  href="https://github.com/dhanusreeRajasekaran"
                  target="_blank"
                  rel="noreferrer"
                >
                  github.com/dhanusreeRajasekaran
                </a>
              </p>

              <p>
                <strong>LinkedIn</strong>
                <br />
                <a
                  href="https://linkedin.com/in/dhanusree-rajasekaran-03318b286"
                  target="_blank"
                  rel="noreferrer"
                >
                  View my LinkedIn profile
                </a>
              </p>
            </div>

            <form
              className="contact-form"
              onSubmit={(event) => {
                event.preventDefault();

                const form = event.target;
                const name = form.elements.name.value;
                const email = form.elements.email.value;
                const subject = form.elements.subject.value;
                const message = form.elements.message.value;

                const mailto = `mailto:dhanusreerg23@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
                  `Name: ${name}\nEmail: ${email}\n\n${message}`
                )}`;

                window.location.href = mailto;
              }}
            >
              <input
                name="name"
                type="text"
                placeholder="Your Name"
                required
              />

              <input
                name="email"
                type="email"
                placeholder="Your Email"
                required
              />

              <input
                name="subject"
                type="text"
                placeholder="Subject"
                required
              />

              <textarea
                name="message"
                placeholder="Your Message"
                rows="5"
                required
              />

              <button type="submit" className="primary-btn">
                Send Message
              </button>
            </form>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="footer">
        <p>© 2026 Dhanusree R G · Full Stack Developer</p>

        <button onClick={() => scrollToSection("home")}>
          Back to Top ↑
        </button>
      </footer>
    </>
  );
}

export default App;