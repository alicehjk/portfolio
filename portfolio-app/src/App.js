import './App.css';
import profileImage from './img/profile.png';

function App() {
  return (
    <div className="App">
      {/* Header Section */}
      <header className="header">
        <div className="container">
          
          <h1 className="name">Alice Kim</h1>
          <p className="subtitle">Full-Stack Software Engineer</p>
          <img src={profileImage} alt="Profile" className="profile-image" />
          <p className="intro">
            Hi, I'm a full-stack developer who loves bringing ideas to life through clean, scalable code.
            Whether crafting seamless user experiences or optimizing performance behind the scenes,
            I'm passionate about making technology smarter, faster, and more human.
          </p>
        </div>
      </header>

      {/* Work Experience Section */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">Work Experience</h2>

          <div className="timeline-item">
            <div className="timeline-period">Sep 2023 — Present</div>
            <div className="timeline-content">
              <h3>Software Engineer II</h3>
              <p className="company">
                <a href="https://www.qualia.com" target="_blank" rel="noopener noreferrer">Qualia</a>
              </p>
              <p className="description">
                <h4>Clear Team</h4>
                <ul>
                  <li>Developed and integrated AI-powered features into multiple Qualia products to enhance automation and data accuracy.</li>
                  <li>Collaborated cross-functionally to design, implement, and optimize AI-driven tools within the Clear platform.</li>
                </ul>
              </p>
            </div>
          </div>

          <div className="timeline-item">
            <div className="timeline-period">Mar 2022 — Sep 2023</div>
            <div className="timeline-content">
              <h3>Software Engineer I</h3>
              <p className="company">
                <a href="https://www.qualia.com" target="_blank" rel="noopener noreferrer">Qualia</a>
              </p>
              <p className="description">
                <h4>Marketplace Team</h4>
                <ul>
                  <li>Developed and maintained scalable full-stack applications for digital real estate transactions using Node.js, Meteor.js and GraphQL.</li>
                  <li>Architected and deployed AI-powered document parsing and Salesforce onboarding automation, cutting manual setup time by 90%.</li>
                  <li>Engineered backend integrations for shipping, pricing, and vendor management to streamline marketplace operations.</li>
                  <li>Enhanced monitoring, logging, and developer tooling, improving system stability and accelerating production release cycles.</li>
                </ul>
              </p>
            </div>
          </div>

          <div className="timeline-item">
            <div className="timeline-period">Nov 2021 — Feb 2022</div>
            <div className="timeline-content">
              <h3>E-commerce Developer</h3>
              <p className="company">
                <a href="https://www.silkcommerce.com/" target="_blank" rel="noopener noreferrer">Silk Software Corp.</a>
              </p>
              <p className="description">
                <ul>
                  <li>Developed responsive e-commerce storefronts using BigCommerce and Magento.</li>
                  <li>Built custom UI components and integrated third-party APIs for checkout, analytics, and product data to enhance user experience and operational efficiency.</li>
                </ul>
              </p>
            </div>
          </div>

          <div className="timeline-item">
            <div className="timeline-period">Jul 2021 — Oct 2021</div>
            <div className="timeline-content">
              <h3>Junior Full Stack Engineer</h3>
              <p className="company">
                <a href="https://www.newnew.market/" target="_blank" rel="noopener noreferrer">NEWNEWlife</a>
              </p>
              <p className="description">
                <h4>Founding Developer</h4>
                  <ul>
                    <li>Contributed to C2C marketplace development using Java, Spring Boot, HTML, and JavaScript.</li>
                    <li>Implemented authentication, admin tools, and UI enhancements to support the product launch.</li>
                  </ul>
                </p>
            </div>
          </div>

          <div className="timeline-item">
            <div className="timeline-period">Jul 2020 — Oct 2020</div>
            <div className="timeline-content">
              <h3>AI Research Assistant (Intern)</h3>
              <p className="company">
                <a href="https://www.sruniverse.kr/" target="_blank" rel="noopener noreferrer">SRUniverse</a>
              </p>
              <p className="description">
                <h4>Research Assistant</h4>
                <ul>
                  <li>Assisted in developing GAN models for data generation using Python, Julia, and PyTorch.</li>
                  <li>Supported experimental design, data preprocessing, and model evaluation for research publications.</li>
                </ul>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">Projects</h2>

          <div className="project-item">
            <h3>Hayan Bakery Website</h3>
            <p className="project-tech">React, Node.js, Square API</p>
            <p className="description">
              Built a modern website and order management system for Hayan Bakery, 
              featuring real-time menu updates, pickup scheduling, and event announcements.
            </p>
          </div>

          <div className="project-item">
            <h3>AI Document Parser</h3>
            <p className="project-tech">Node.js, Express, TypeScript, OpenAI, Azure</p>
            <p className="description">
              Integrated OpenAI-powered document parsing into Qualia's Marketplace platform, 
              improving classification accuracy and reducing manual review workload.
            </p>
          </div>

          <div className="project-item">
            <h3>Vendor Onboarding Automation</h3>
            <p className="project-tech">Node.js, Salesforce, AWS, GraphQL</p>
            <p className="description">
              Automated vendor account creation and synchronization with Salesforce, 
              cutting onboarding time from 3-5 days to under 30 minutes.
            </p>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">Skills & Technologies</h2>

          <div className="skills-grid">
            <div className="skill-category">
              <h3>Frontend</h3>
              <p>React, Redux, Next.js, TypeScript, HTML5, CSS3, Tailwind</p>
            </div>

            <div className="skill-category">
              <h3>Backend</h3>
              <p>Node.js, Express, GraphQL, Python, REST APIs, OpenAI API</p>
            </div>

            <div className="skill-category">
              <h3>Database</h3>
              <p>PostgreSQL, MongoDB, MySQL, Redis, Salesforce Data Cloud</p>
            </div>

            <div className="skill-category">
              <h3>DevOps & Tools</h3>
              <p>AWS, Docker, CI/CD, Git, Azure, Nginx, Linux</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="section contact-section">
        <div className="container">
          <h2 className="section-title">Connect</h2>
          <div className="links">
            <a href="https://github.com/alicehjk" target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            <a href="https://linkedin.com/in/alicehjk" target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
            <a href="mailto:hyejik5@uci.edu">
              Email
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <p>© 2025 Alice Kim. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;