import React, { useState, useEffect, useRef } from 'react';
import './App.css';

const App = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [typedText, setTypedText] = useState('');
  
  const titles = [
    "Full-Stack Developer",
    "Mechanical Engineer",
    "Software Engineer"
  ];
  const [titleIndex, setTitleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  // Typewriter effect
  useEffect(() => {
    const currentTitle = titles[titleIndex];
    const typingSpeed = isDeleting ? 50 : 100;
    
    const timeout = setTimeout(() => {
      if (!isDeleting && typedText === currentTitle) {
        setTimeout(() => setIsDeleting(true), 1500);
      } else if (isDeleting && typedText === '') {
        setIsDeleting(false);
        setTitleIndex((prev) => (prev + 1) % titles.length);
      } else {
        const nextText = isDeleting 
          ? currentTitle.substring(0, typedText.length - 1)
          : currentTitle.substring(0, typedText.length + 1);
        setTypedText(nextText);
      }
    }, typingSpeed);

    return () => clearTimeout(timeout);
  }, [typedText, isDeleting, titleIndex, titles]);

  // Scroll handler for Navbar
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Intersection Observer for scroll animations
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal').forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id) => {
    setIsMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="app-container">
      {/* Navbar */}
      <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
        <div className="nav-logo gradient-text" onClick={() => scrollToSection('home')}>HL</div>
        
        <button 
          className="hamburger" 
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle Menu"
        >
          {isMenuOpen ? '✕' : '☰'}
        </button>

        <ul className={`nav-links ${isMenuOpen ? 'active' : ''}`}>
          <li><a href="#home" onClick={(e) => { e.preventDefault(); scrollToSection('home'); }}>Home</a></li>
          <li><a href="#about" onClick={(e) => { e.preventDefault(); scrollToSection('about'); }}>About</a></li>
          <li><a href="#skills" onClick={(e) => { e.preventDefault(); scrollToSection('skills'); }}>Skills</a></li>
          <li><a href="#projects" onClick={(e) => { e.preventDefault(); scrollToSection('projects'); }}>Projects</a></li>
          <li><a href="#contact" onClick={(e) => { e.preventDefault(); scrollToSection('contact'); }}>Contact</a></li>
        </ul>
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="bg-orb orb-1"></div>
        <div className="bg-orb orb-2"></div>
        
        <div className="hero-content reveal">
          <span className="hero-greeting">Hello, I'm</span>
          <h1 className="hero-name gradient-text">Hailemichale Lijalem</h1>
          <h2 className="hero-subtitle">{typedText}<span className="cursor">|</span></h2>
          <p className="hero-desc">
            Bridging the gap between engineering precision and digital innovation. 
            I build modern web applications, IoT solutions, and intelligent systems.
          </p>
          <div className="hero-cta">
            <a href="#projects" className="btn btn-primary" onClick={(e) => { e.preventDefault(); scrollToSection('projects'); }}>View My Work</a>
            <a href="https://github.com/Hailemichale" target="_blank" rel="noopener noreferrer" className="btn btn-outline">GitHub</a>
          </div>
        </div>
        
        <div className="scroll-indicator">
          ↓
        </div>
      </section>

      {/* About Section */}
      <section id="about">
        <h2 className="section-title reveal">About Me</h2>
        <div className="about-content reveal">
          <div className="about-card">
            <img src="/profile.jpg" alt="Hailemichale Lijalem" className="profile-photo" />
          </div>
          <div className="about-text">
            <p>
              I'm a Mechanical Engineering graduate and aspiring Software Engineer with a passion for building things that make a difference. My journey spans from physical engineering to the digital world, giving me a unique perspective on problem-solving.
            </p>
            <p>
              With hands-on experience in full-stack development, CRM platforms like HubSpot, IoT projects with Arduino, and multilingual capabilities across Korean, English, and Amharic, I bring a diverse skill set to every project.
            </p>
            <p>
              I'm also experienced in AI training and voiceover work, combining technical expertise with creative skills.
            </p>
            
            <div className="stats-row">
              <div className="stat-item">
                <span>🚀</span> 17+ Projects
              </div>
              <div className="stat-item">
                <span>🌍</span> 3 Languages
              </div>
              <div className="stat-item">
                <span>💻</span> Full-Stack
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills">
        <h2 className="section-title reveal">Skills & Expertise</h2>
        <div className="skills-grid reveal">
          <div className="skill-card">
            <h3>🎨 Frontend</h3>
            <div className="skill-tags">
              <span className="skill-tag">React</span>
              <span className="skill-tag">JavaScript</span>
              <span className="skill-tag">TypeScript</span>
              <span className="skill-tag">HTML5</span>
              <span className="skill-tag">CSS3</span>
            </div>
          </div>
          <div className="skill-card">
            <h3>⚙️ Backend</h3>
            <div className="skill-tags">
              <span className="skill-tag">Java</span>
              <span className="skill-tag">Python</span>
              <span className="skill-tag">Node.js</span>
            </div>
          </div>
          <div className="skill-card">
            <h3>🛠️ DevOps & Tools</h3>
            <div className="skill-tags">
              <span className="skill-tag">Git</span>
              <span className="skill-tag">GitHub</span>
              <span className="skill-tag">Shell/Bash</span>
              <span className="skill-tag">Linux</span>
            </div>
          </div>
          <div className="skill-card">
            <h3>📈 CRM & Marketing</h3>
            <div className="skill-tags">
              <span className="skill-tag">HubSpot CRM</span>
              <span className="skill-tag">Marketing Automation</span>
            </div>
          </div>
          <div className="skill-card">
            <h3>🔌 IoT & Hardware</h3>
            <div className="skill-tags">
              <span className="skill-tag">Arduino</span>
              <span className="skill-tag">Sensors</span>
              <span className="skill-tag">Face Recognition</span>
            </div>
          </div>
          <div className="skill-card">
            <h3>🗣️ Languages & AI</h3>
            <div className="skill-tags">
              <span className="skill-tag">Korean</span>
              <span className="skill-tag">English</span>
              <span className="skill-tag">Amharic</span>
              <span className="skill-tag">AI Training</span>
              <span className="skill-tag">Voiceover</span>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects">
        <h2 className="section-title reveal">Featured Projects</h2>
        <div className="projects-grid reveal">
          
          <div className="project-card">
            <h3>Face Locking Door System</h3>
            <p>IoT security system using facial recognition to control door access securely and efficiently.</p>
            <div className="project-tags">
              <span>Python</span>
              <span>Arduino</span>
              <span>OpenCV</span>
              <span>IoT</span>
            </div>
            <div className="project-links">
              <a href="https://github.com/Hailemichale/Face-Locking-Door-using-Python-and-Arduino" target="_blank" rel="noopener noreferrer">
                🔗 View on GitHub
              </a>
            </div>
          </div>

          <div className="project-card">
            <h3>Jemaw</h3>
            <p>Modern web application built with TypeScript for scalable, type-safe development.</p>
            <div className="project-tags">
              <span>TypeScript</span>
              <span>React</span>
              <span>Web App</span>
            </div>
            <div className="project-links">
              <a href="https://github.com/Hailemichale/Jemaw" target="_blank" rel="noopener noreferrer">
                🔗 View on GitHub
              </a>
            </div>
          </div>

          <div className="project-card">
            <h3>G.E.M.S</h3>
            <p>Full-stack JavaScript web application delivering robust functionality and seamless user experience.</p>
            <div className="project-tags">
              <span>JavaScript</span>
              <span>Full-Stack</span>
              <span>Web App</span>
            </div>
            <div className="project-links">
              <a href="https://github.com/Hailemichale/G.E.M.S" target="_blank" rel="noopener noreferrer">
                🔗 View on GitHub
              </a>
            </div>
          </div>

          <div className="project-card">
            <h3>Enterprise Application</h3>
            <p>Java-based enterprise application developed for SE4801 coursework focusing on scalable architecture.</p>
            <div className="project-tags">
              <span>Java</span>
              <span>Enterprise</span>
              <span>Spring</span>
            </div>
            <div className="project-links">
              <a href="https://github.com/Hailemichale/SE4801-Enterprise-Application-Lab" target="_blank" rel="noopener noreferrer">
                🔗 View on GitHub
              </a>
            </div>
          </div>

          <div className="project-card">
            <h3>AI Fundamentals</h3>
            <p>Python-based artificial intelligence project exploring core AI concepts, algorithms, and models.</p>
            <div className="project-tags">
              <span>Python</span>
              <span>AI</span>
              <span>Machine Learning</span>
            </div>
            <div className="project-links">
              <a href="https://github.com/Hailemichale/Fundamentals-of-AI" target="_blank" rel="noopener noreferrer">
                🔗 View on GitHub
              </a>
            </div>
          </div>

          <div className="project-card">
            <h3>Google Clone</h3>
            <p>Pixel-perfect recreation of the Google search page demonstrating advanced frontend skills.</p>
            <div className="project-tags">
              <span>HTML</span>
              <span>CSS</span>
              <span>Frontend</span>
            </div>
            <div className="project-links">
              <a href="https://github.com/Hailemichale/Google-Clone-Classwork" target="_blank" rel="noopener noreferrer">
                🔗 View on GitHub
              </a>
            </div>
          </div>

          <div className="project-card">
            <h3>CyberShield Command</h3>
            <p>A Java-based cybersecurity command tool for network defense, threat detection, and security automation.</p>
            <div className="project-tags">
              <span>Java</span>
              <span>Cybersecurity</span>
              <span>Networking</span>
            </div>
            <div className="project-links">
              <a href="https://github.com/Hailemichale/Cybershield-command" target="_blank" rel="noopener noreferrer">
                🔗 View on GitHub
              </a>
            </div>
          </div>

        </div>
      </section>

      {/* Contact Section */}
      <section id="contact">
        <h2 className="section-title reveal">Get In Touch</h2>
        <div className="contact-content reveal">
          <h2>Let's Work Together</h2>
          <p>
            I'm always open to new opportunities, collaborations, and exciting projects. 
            Whether you need a full-stack developer, a translator, or an innovative engineer — let's connect!
          </p>
          <div className="contact-cards">
            <a href="https://github.com/Hailemichale" target="_blank" rel="noopener noreferrer" className="contact-card">
              <span>🔗</span> GitHub
            </a>
            <a href="https://www.linkedin.com/in/hailemichale-lijalem-b8aa81333" target="_blank" rel="noopener noreferrer" className="contact-card">
              <span>💼</span> LinkedIn
            </a>
            <a href="mailto:hailemichallijalem@gmail.com" className="contact-card">
              <span>✉️</span> Email
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer>
        <p>© 2024 Hailemichale Lijalem. All rights reserved.</p>
        <p>Built with ❤️ and React</p>
      </footer>
    </div>
  );
};

export default App;
