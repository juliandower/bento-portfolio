import React, { useRef } from 'react';
import { FaArrowDown, FaArrowRight, FaArrowUp, FaArrowUpRightFromSquare, FaCheck } from 'react-icons/fa6';
import { Link } from 'react-router-dom';
import { claimberryProject, featuredProject, siteCopy, snowarcProject, socialLinks, wispAnchorProject } from '../data/siteContent';
import Atmosphere from '../Atmosphere';
import ContactOrb from '../ContactOrb';
import { useLocale } from '../locale';

const ProjectLink = ({ project, label }) => (
  <a href={project.href} target="_blank" rel="noopener noreferrer" className="project-link">
    {label}<FaArrowUpRightFromSquare aria-hidden="true" />
  </a>
);

const QuizVisual = ({ copy }) => (
  <figure className="project-preview quiz-preview">
    <div className="project-visual quiz-visual" role="img" aria-label={copy.quiz.alt}>
      <div className="quiz-content">
        <p>{copy.quiz.question}</p>
        <div className="quiz-options">
          <span>{copy.quiz.answers[0]}</span>
          <span className="is-selected">{copy.quiz.answers[1]} <FaArrowRight aria-hidden="true" /></span>
          <span>{copy.quiz.answers[2]}</span>
        </div>
      </div>
      <div className="confidence-scale"><span>{copy.quiz.confidence}</span><div className="scale-track"><i /></div><strong>72%</strong></div>
    </div>
    <figcaption>{copy.illustration}</figcaption>
  </figure>
);

const MapVisual = ({ copy }) => (
  <figure className="project-preview map-preview">
    <div className="project-visual map-visual" role="img" aria-label={copy.map.alt}>
      <svg viewBox="68 52 620 344" className="map-svg" aria-hidden="true">
        <g className="map-lines"><path d="M360 220C275 220 285 113 188 113" /><path d="M360 220C462 220 456 112 558 112" /><path d="M360 220C465 220 470 325 565 325" /><path d="M360 220C275 220 280 337 182 337" /><path d="M188 113C105 113 102 153 102 197" /><path d="M565 325C655 325 654 283 654 241" /></g>
        <g className="map-nodes">
          <g transform="translate(360 220)"><circle r="64" /><text textAnchor="middle" y="-5">{copy.map.nodes[0]}</text><text textAnchor="middle" y="17">{copy.map.nodes[1]}</text></g>
          <g transform="translate(188 113)"><circle r="48" /><text textAnchor="middle" y="5">{copy.map.nodes[2]}</text></g>
          <g transform="translate(558 112)"><circle r="44" /><text textAnchor="middle" y="5">{copy.map.nodes[3]}</text></g>
          <g transform="translate(565 325)"><circle r="44" /><text textAnchor="middle" y="5">{copy.map.nodes[4]}</text></g>
          <g transform="translate(182 337)"><circle r="44" /><text textAnchor="middle" y="5">{copy.map.nodes[5]}</text></g>
          <g transform="translate(102 197)"><circle r="25" /><text textAnchor="middle" y="5">{copy.map.nodes[6]}</text></g>
          <g transform="translate(654 241)"><circle r="25" /><text textAnchor="middle" y="5">{copy.map.nodes[7]}</text></g>
        </g>
      </svg>
    </div>
    <figcaption>{copy.illustration}</figcaption>
  </figure>
);

const ClaimVisual = ({ copy }) => (
  <figure className="project-preview claim-preview">
    <div className="project-visual claim-visual" role="img" aria-label={copy.claim.alt}>
      <div className="claim-header">
        <strong>{copy.claim.title}</strong>
        <span>{copy.claim.summary}</span>
      </div>
      <div className="claim-evidence">
        <strong>{copy.claim.evidence}</strong>
        <ul>
          {copy.claim.items.map(item => (
            <li key={item}><FaCheck aria-hidden="true" />{item}</li>
          ))}
        </ul>
      </div>
    </div>
    <figcaption>{copy.illustration}</figcaption>
  </figure>
);

const SnowarcVisual = ({ copy }) => (
  <figure className="project-preview snowarc-preview">
    <svg className="project-visual" viewBox="0 0 384 208" role="img" aria-label={copy.snowarc.alt}>
      <defs>
        <linearGradient id="snowarc-sky" x2="0" y2="1">
          <stop stopColor="#79c5ee" />
          <stop offset="1" stopColor="#e9faff" />
        </linearGradient>
        <g id="snowarc-pine">
          <path fill="#256981" d="M0 -64L-10 -38H-6L-14 -23H-9L-18 -4H18L9 -23H14L6 -38H10Z" />
          <path fill="#e1f6ff" d="M0 -64L-10 -38L0 -44L10 -38ZM-6 -38L-14 -23L0 -30L14 -23L6 -38L8 -31L0 -35L-8 -31Z" />
        </g>
      </defs>
      <rect width="384" height="118" fill="url(#snowarc-sky)" />
      <circle cx="305" cy="39" r="20" fill="#fffdf3" />
      <path fill="#9ac8de" d="M0 64L43 32L121 80L179 43L246 84L319 49L341 59L384 26V136H0Z" />
      <path fill="#f3fcff" d="M76 104L147 56L164 61L215 16L286 78L308 69L384 111V208H0V87Z" />
      <path fill="#b4d7e9" d="M215 16L205 49L215 46L188 90L243 65L286 78ZM147 56L136 82L164 61ZM308 69L298 87L372 105Z" />
      <path fill="#cee7f3" d="M0 80Q125 83 263 113L384 86V208H0Z" />
      <path fill="#f8fdff" d="M0 117Q158 77 384 153V208H0Z" />
      <use href="#snowarc-pine" transform="translate(82 111) scale(.43)" />
      <use href="#snowarc-pine" transform="translate(57 126) scale(.72)" />
      <use href="#snowarc-pine" transform="translate(22 145) scale(1.15)" />
      <use href="#snowarc-pine" transform="translate(313 125) scale(.62)" />
      <use href="#snowarc-pine" transform="translate(338 140) scale(.9)" />
      <use href="#snowarc-pine" transform="translate(375 157) scale(1.4)" />
      <path fill="#c4e3f2" d="M95 105C213 115 41 142 224 155C64 133 232 114 95 105" />
      <path fill="none" stroke="#f96b36" strokeWidth="2.5" strokeDasharray="7 5" d="M245 155C346 158 325 189 158 212" />
      <g transform="translate(104 54) rotate(8)" fill="#123d59" stroke="#123d59" strokeLinecap="round">
        <path d="M-25 -9L27 5M25 -9L-27 5" fill="none" strokeWidth="4" />
        <path d="M-38 -12H-12M12 -12H38M-42 2H-12M12 2H42" strokeWidth="3" />
        <rect x="-14" y="-6" width="28" height="13" rx="6" />
        <circle cx="3" cy="8" r="6" fill="#93ebff" strokeWidth="3" />
        <path d="M3 9L111 51" fill="none" stroke="#0a91a8" strokeWidth="2" strokeDasharray="5 6" />
      </g>
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M199 149Q202 154 211 154L248 152Q256 152 259 146" stroke="#134665" strokeWidth="5" />
        <path d="M216 150L219 141L228 133L242 140L238 149" stroke="#143b5a" strokeWidth="8" />
        <path d="M226 130L237 115" stroke="#f35622" strokeWidth="16" />
        <path d="M208 126L222 119L237 116L248 124L260 121" stroke="#fa6c33" strokeWidth="7" />
        <circle cx="243" cy="103" r="9" fill="#133d59" />
        <path d="M244 103H251" stroke="#8ae3ff" strokeWidth="4" />
        <path d="M187 99V85H201M258 85H272V99M272 150V164H258M201 164H187V150" stroke="#00829c" strokeWidth="2.5" />
      </g>
    </svg>
    <figcaption>{copy.illustration}</figcaption>
  </figure>
);

const Hero = ({ viewWork, role }) => {
  const titleRef = useRef(null);

  return (
    <div className="hero-stage" id="home" tabIndex={-1}>
      <section className="hero" aria-labelledby="hero-title">
        <Atmosphere titleRef={titleRef} />
        <div className="hero-copy">
          <div className="hero-heading">
            <h1 id="hero-title" ref={titleRef}>Julian<br />Dower</h1>
            <p>{role}</p>
          </div>
          <Link to="/#work-title" className="hero-button">
            {viewWork} <FaArrowDown aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
};

const projectEntries = [
  [featuredProject, QuizVisual],
  [wispAnchorProject, MapVisual],
  [claimberryProject, ClaimVisual],
  [snowarcProject, SnowarcVisual],
];

const Home = () => {
  const { locale } = useLocale();
  const copy = siteCopy[locale];

  return (
    <div className="home-page">
      <Hero viewWork={copy.viewWork} role={copy.role} />
      <section className="work-section" aria-labelledby="work-title">
        <h2 id="work-title" tabIndex={-1}>{copy.work}</h2>
        <article className="case-study">
          <div className="case-heading">
            <h3>{copy.caseTitle}</h3>
            <p className="case-outcome">{copy.caseOutcome}</p>
          </div>
          <div className="case-details">
            <p>{copy.caseProblem}</p>
            <p>{copy.caseApproach}</p>
            <Link to="/cv#cv-experience" className="project-link">
              {copy.caseLink} <FaArrowRight aria-hidden="true" />
            </Link>
          </div>
        </article>
        <div className="project-grid">
          {projectEntries.map(([project, Visual]) => (
            <article className="project" key={project.title}>
              <Visual copy={copy} />
              <div className="project-copy">
                <h3>{project.title}</h3>
                <p className="project-description">{project[locale].description}</p>
                <ProjectLink project={project} label={project[locale].linkLabel} />
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="about-section" aria-labelledby="about-title">
        <h2 id="about-title">{copy.about}</h2>
        <div className="about-copy">
          <p>{copy.bio}</p>
          <Link to="/cv" className="project-link">{copy.cv} <FaArrowRight aria-hidden="true" /></Link>
        </div>
      </section>

      <section className="contact-cta" aria-labelledby="contact-title">
        <ContactOrb className="contact-glow" distance={9} scrollDistance={36} />
        <div className="contact-inner">
          <h2 id="contact-title" tabIndex={-1}>{copy.contact}</h2>
          <a href={socialLinks.email} className="email-link">{copy.emailMe} <FaArrowRight aria-hidden="true" /></a>
          <footer className="footer-line">
            <span>© {new Date().getFullYear()} Julian Dower</span>
            <div>
              <a href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
              <a href={socialLinks.github} target="_blank" rel="noopener noreferrer">GitHub</a>
              <Link to="/contact">{copy.contactDetails}</Link>
              <Link to="/#home" className="back-to-top" aria-label={copy.backToTop}><FaArrowUp aria-hidden="true" /></Link>
            </div>
          </footer>
        </div>
      </section>
    </div>
  );
};
export default Home;
