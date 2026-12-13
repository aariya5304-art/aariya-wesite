import { ArrowDown, ArrowUpRight, ChevronRight } from 'lucide-react';
import profilePortrait from '../assets/profile-cutout-soft.png';
import profilePhoto from '../assets/profile-photo.jpg';
import { profile } from '../data/profile';
import { portfolioProjects } from '../data/projects';
import { education } from '../data/education';

const currentYear = 2026;

const statements = [
  ['Building modern ', 'websites.'],
  ['Developing ', 'useful applications.'],
  ['Creating ', 'responsive interfaces.'],
  ['Connecting ', 'frontend and backend.'],
  ['Learning and building with ', 'technology.'],
];

const workflow = [
  ['01', 'Research'],
  ['02', 'Planning'],
  ['03', 'UI/UX Design'],
  ['04', 'Development'],
  ['05', 'Testing'],
  ['06', 'Deployment'],
  ['07', 'Maintenance'],
];

const services = [
  ['01', 'Website Development', 'Responsive websites built around clear structure and purposeful interaction.'],
  ['02', 'Frontend Development', 'Modern interfaces with React and JavaScript, focused on usability and consistency.'],
  ['03', 'Backend Development', 'Backend logic and REST API foundations using Python and Node.js.'],
  ['04', 'UI/UX Implementation', 'Turning visual direction into accessible, polished digital experiences.'],
  ['05', 'Database Integration', 'Organising and connecting application data with SQL and PostgreSQL.'],
  ['06', 'AI-Based Applications', 'Exploring data and machine learning approaches for practical academic solutions.'],
  ['07', 'Academic and Technical Projects', 'Applying computer science concepts through complete project work.'],
];

const technologyCategories = [
  ['FRONTEND', ['HTML', 'CSS', 'JavaScript', 'React.js', 'Vite']],
  ['BACKEND', ['Python', 'FastAPI', 'Node.js', 'REST APIs']],
  ['DATABASE & BACKEND SERVICES', ['PostgreSQL', 'SQL', 'SQLAlchemy']],
  ['MOBILE DEVELOPMENT', ['Responsive Web', 'Mobile-first UI']],
  ['AI & AUTOMATION', ['Python', 'Machine Learning', 'Data Analysis']],
  ['TOOLS & CLOUD', ['Git', 'GitHub', 'VS Code', 'Netlify']],
];

export default function Sections({ replayIntro, introRef }) {
  const farmLink = portfolioProjects.find((project) => project.id === '01');
  const carbon = portfolioProjects.find((project) => project.id === '02');

  return (
    <>
      <section className="intro-section" id="intro" ref={introRef}>
        <div className="intro-corner">AARIYA M<span> / 2026</span></div>
        <div className="intro-role">FULL STACK DEVELOPER</div>
        <div className="intro-scroll">
          <span>SCROLL DOWN</span>
          <i aria-hidden="true"><ArrowDown size={13} /></i>
        </div>
        <div className="intro-meta">PORTFOLIO / CSE STUDENT</div>
      </section>

      <section className="hello-section light-section">
        <div className="measurement measurement-top">35° 42' 18" N</div>
        <div className="measurement measurement-right">EDITION 2026</div>
        <div className="hello-mask" data-reveal>
          <h1>HELLO<span className="violet-dot">.</span></h1>
        </div>
        <div className="measurement measurement-bottom">WELCOME / START HERE</div>
      </section>

      <section className="portrait-section light-section" id="portrait">
        <div className="portrait-copy" data-reveal>
          <span className="section-index">01 / PROFILE</span>
          <p>I’m Aariya, a CSE student shaping useful ideas into clean, responsive digital experiences.</p>
        </div>
        <figure className="editorial-portrait" data-parallax>
          <img src={profilePortrait} alt="Portrait of Aariya M" />
          <figcaption>ARIYALUR, TN / INDIA</figcaption>
        </figure>
      </section>

      <section className="statement-section light-section">
        <div className="statement-text">
          {statements.map(([lead, highlight]) => (
            <p className="statement-item" key={highlight}>
              {lead}<em>{highlight}</em>
            </p>
          ))}
        </div>
      </section>

      <section className="workflow-section light-section" id="process-overview">
        <div className="workflow-head">
          <span className="section-index">02 / PROCESS</span>
          <h2>HOW I WORK<span>.</span></h2>
        </div>
        <div className="workflow-wrap">
          <div className="workflow-progress" />
          <div className="workflow-list">
            {workflow.map(([number, label]) => (
              <div className="workflow-step" key={number}>
                <span>{number}</span>
                <div>{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="editorial-name light-section">
        <div className="editorial-name-row">
          <h2 data-reveal>AARIYA M</h2>
          <div className="name-side">WEB / APP / AI</div>
        </div>
        <div className="editorial-name-meta">
          <strong>FULL STACK DEVELOPER</strong>
          <span>CSE STUDENT. <b>GRADUATING 2028.</b></span>
        </div>
      </section>

      <section className="main-hero light-section">
        <div className="hero-micro">STUDENT / DEVELOPER / CREATOR</div>
        <div className="main-hero-name">
          <h1>AARIYA M<span>.</span></h1>
          <p>COMPUTER SCIENCE &amp; ENGINEERING STUDENT<br />ASPIRING FULL STACK DEVELOPER</p>
          <h3>Building ideas into digital experiences.</h3>
        </div>
        <div className="hero-buttons">
          <a className="button-primary" href="#projects">EXPLORE PORTFOLIO <ArrowUpRight size={15} /></a>
          <button type="button" className="button-plain" onClick={replayIntro}>REPLAY INTRODUCTION</button>
          <a className="button-outline" href="#contact">GET IN TOUCH</a>
        </div>
        <a className="hero-email" href={`mailto:${profile.email}`}>{profile.email}</a>
      </section>

      <section className="about-section light-section" id="about">
        <div className="section-heading">
          <span><b>01</b> / ABOUT</span>
          <span>AARIYA M.</span>
        </div>
        <div className="about-grid">
          <div className="about-headline" data-reveal>
            <h2>TECHNOLOGY<br /><span className="symbol-badge">+</span> <em>DESIGN.</em></h2>
          </div>
          <div className="about-copy" data-reveal>
            <p className="about-lead">I’m an undergraduate CSE student developing practical full-stack web development skills.</p>
            <p>My work combines frontend structure, backend logic, database concepts and thoughtful interface implementation. I learn by building real academic projects and continuously improving the way ideas become useful applications.</p>
          </div>
          <figure className="about-photo" data-parallax>
            <img src={profilePhoto} alt="Aariya M" />
          </figure>
          <div className="about-info">
            {[
              ['EDUCATION', education[0].degree],
              ['INSTITUTION', education[0].institution],
              ['GRADUATION', education[0].expectedGraduation],
              ['LOCATION', profile.location],
            ].map(([label, value]) => (
              <div key={label}><span>{label}</span><strong>{value}</strong></div>
            ))}
          </div>
        </div>
      </section>

      <section className="services-section light-section" id="services">
        <div className="section-heading"><span><b>02</b> / AREAS OF INTEREST</span><span>FOCUS</span></div>
        <div className="service-list">
          {services.map(([number, title, text]) => (
            <article className="service-row" key={number}>
              <span className="service-number">{number}</span>
              <h3>{title}</h3>
              <p>{text}</p>
              <ChevronRight className="service-arrow" size={20} />
            </article>
          ))}
        </div>
      </section>

      <section className="technology-section light-section" id="stack">
        <div className="section-heading"><span><b>03</b> / TECHNOLOGY</span><span>STACK</span></div>
        <div className="technology-grid">
          {technologyCategories.map(([category, items], index) => (
            <article className="technology-card" key={category}>
              <span className="card-index">{String(index + 1).padStart(2, '0')}</span>
              <h3>{category}</h3>
              <div>{items.map((item) => <span key={item}>{item}</span>)}</div>
            </article>
          ))}
        </div>
      </section>

      <section className="process-section light-section" id="process">
        <div className="section-heading"><span><b>04</b> / DEVELOPMENT PROCESS</span><span>METHOD</span></div>
        <h2 className="process-title">HOW I WORK<span>.</span></h2>
        <div className="process-grid">
          {workflow.map(([number, title], index) => (
            <article className="process-card" key={number}>
              <span>{number}</span>
              <h3>{title}</h3>
              <p>{[
                'Understand the problem and identify practical requirements.',
                'Define the structure, scope and build sequence.',
                'Map the interface and create a clear visual hierarchy.',
                'Implement the application with maintainable code.',
                'Check behavior, responsiveness and edge cases.',
                'Prepare the project and publish it to the target platform.',
                'Review, document and improve the final outcome.',
              ][index]}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="projects-section" id="projects">
        <div className="project-panel">
          <div className="project-meta">
            <span>SELECTED WORK</span>
            <span>AARIYA M.</span>
          </div>
          <div className="project-content" data-reveal>
            <div>
              <p className="project-label">{farmLink?.label}</p>
              <h2>{farmLink?.name}</h2>
              <p className="project-subtitle">{farmLink?.subtitle}</p>
              <p className="project-description">{farmLink?.description}</p>
              <div className="project-tags">{farmLink?.stack.map((item) => <span key={item}>{item}</span>)}</div>
              <div className="project-actions">
                {farmLink?.url && <a href={farmLink.url} target="_blank" rel="noreferrer" className="project-white">VIEW GITHUB <ArrowUpRight size={15} /></a>}
                {carbon?.url && <a href={carbon.url} target="_blank" rel="noreferrer" className="project-outline">PROJECT DEMO</a>}
              </div>
            </div>
            <div className="project-visual" aria-hidden="true">
              <div className="project-window">
                <span>FARMLINK</span>
                <i /><i /><i />
              </div>
            </div>
          </div>
          <div className="project-footer-note">Building practical digital solutions.</div>
        </div>
      </section>

      <section className="contact-section light-section" id="contact">
        <div className="contact-grid">
          <div>
            <p className="section-index">05 / CONTACT</p>
            <h2>LET’S BUILD<br />SOMETHING<span>.</span></h2>
            <p className="contact-description">Have an idea? Let’s connect and turn it into reality.</p>
          </div>
          <div className="contact-links">
            {[
              ['Email', `mailto:${profile.email}`, profile.email],
              ['LinkedIn', profile.socials.linkedin, 'Aariya M'],
              ['GitHub', profile.socials.github, 'aariya5304-art'],
              ['Portfolio', profile.socials.website, 'Live website'],
            ].map(([label, href, value]) => (
              <a href={href} key={label} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
                <span>{label}</span>
                <strong>{value}</strong>
                <ArrowUpRight size={18} />
              </a>
            ))}
          </div>
        </div>
        <footer>
          <span>© {currentYear} AARIYA M.</span>
          <span>{profile.email}</span>
          <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>BACK TO TOP ↑</button>
        </footer>
      </section>
    </>
  );
}
