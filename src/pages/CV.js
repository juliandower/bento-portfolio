import React from 'react';
import { siteCopy, socialLinks } from '../data/siteContent';
import { useLocale } from '../locale';
import './CV.css';

const developerRole = { en: siteCopy.en.role, de: siteCopy.de.role };
const capeTown = { en: 'Cape Town, South Africa', de: 'Kapstadt, Südafrika' };

const copy = {
  en: {
    summary: 'Full-stack developer based in Innsbruck, building software with React, Node.js, and PostgreSQL. I have delivered healthcare SaaS features, browser automation, and data workflows, working closely with product teams and users. Open to remote roles and on-site work in Innsbruck, with occasional travel to Vienna or Munich.',
    experience: 'Experience',
    skills: 'Core skills',
    education: 'Education',
    languages: 'Languages and certifications',
    english: 'English · Native',
    german: 'German · B2',
    certificate: 'Goethe-Zertifikat B2 German Language Certificate',
    formerly: 'formerly',
    present: 'Present',
  },
  de: {
    summary: 'Full-Stack-Entwickler in Innsbruck mit Erfahrung in React, Node.js und PostgreSQL. Ich habe Funktionen, Browser-Automatisierung und Datenabläufe für Gesundheitssoftware entwickelt und dabei eng mit Produktteams und Anwendern zusammengearbeitet. Offen für Remote-Arbeit und Stellen vor Ort in Innsbruck sowie gelegentliche Reisen nach Wien oder München.',
    experience: 'Berufserfahrung',
    skills: 'Fachkenntnisse',
    education: 'Ausbildung',
    languages: 'Sprachen und Zertifikate',
    english: 'Englisch · Muttersprache',
    german: 'Deutsch · B2',
    certificate: 'Goethe-Zertifikat B2',
    formerly: 'früher',
    present: 'heute',
  },
};

const experience = [
  {
    organization: 'Circle Health',
    location: { en: 'Berlin, Germany', de: 'Berlin, Deutschland' },
    role: developerRole,
    start: '2025-05',
    end: '2026-09',
    contributions: {
      en: [
        'Built a daily Stagehand and Browserbase workflow to retrieve lab results from a legacy portal and notify the team in Slack, saving 10 hours of manual work per week.',
        'Designed, built, tested, and launched a duplicate-record merge feature using React, Next.js, Supabase, and Inngest.',
        'Led the redesign of the SaaS product for multiple organizations and added tests for isolation between organizations.',
      ],
      de: [
        'Entwickelte einen täglichen Stagehand- und Browserbase-Workflow zum Abruf von Laborergebnissen aus einem bestehenden Portal und zur Benachrichtigung des Teams in Slack. Der Ablauf sparte zehn Stunden manueller Arbeit pro Woche.',
        'Entwarf, entwickelte, testete und veröffentlichte eine Funktion zum Zusammenführen doppelter Datensätze mit React, Next.js, Supabase und Inngest.',
        'Leitete die Umstellung des SaaS-Produkts auf mehrere Organisationen und ergänzte Tests zur Trennung der Organisationsdaten.',
      ],
    },
  },
  {
    organization: 'Thula Solutions',
    role: { en: 'Engineering Intern', de: 'Praktikum im Ingenieurwesen' },
    start: '2023',
    contributions: {
      en: ['Applied analytical problem-solving in a practical engineering setting.'],
      de: ['Setzte analytische Methoden ein, um praktische technische Probleme zu lösen.'],
    },
  },
  {
    organization: 'Yoco',
    formerName: 'Dado',
    location: capeTown,
    role: { en: 'Software Intern', de: 'Praktikum in der Softwareentwicklung' },
    start: '2021',
    contributions: {
      en: ['Supported software development, testing, and collaborative delivery.'],
      de: ['Unterstützte das Team bei der Entwicklung, beim Testen und bei der Auslieferung von Software.'],
    },
  },
];

const education = [
  {
    organization: 'MCI Innsbruck',
    location: { en: 'Innsbruck, Austria', de: 'Innsbruck, Österreich' },
    program: {
      en: 'Digital Business and Software Engineering',
      de: 'Digital Business and Software Engineering',
    },
    start: '2025',
    current: true,
  },
  {
    organization: 'University of Cape Town',
    location: capeTown,
    program: { en: 'BScEng Mechatronics coursework', de: 'Lehrveranstaltungen in Mechatronik (BScEng)' },
    start: '2020',
  },
];

const skills = [
  { en: ['Frontend', 'React, TypeScript, JavaScript'], de: ['Frontend', 'React, TypeScript, JavaScript'] },
  { en: ['Backend and data', 'Node.js, PostgreSQL, SQL, JSON'], de: ['Backend und Daten', 'Node.js, PostgreSQL, SQL, JSON'] },
  { en: ['Additional languages', 'Python, C'], de: ['Weitere Programmiersprachen', 'Python, C'] },
  {
    en: ['Delivery', 'Feature development, bug fixing, debugging, QA'],
    de: ['Entwicklung', 'Neue Funktionen, Fehlerbehebung, Debugging, Qualitätssicherung'],
  },
  {
    en: ['Collaboration', 'Forward-deployed teamwork, user-facing implementation'],
    de: ['Zusammenarbeit', 'Nutzernahe Umsetzung im Team'],
  },
];

function EntryHeading({ organization, formerName, description, location, start, end, current, locale }) {
  const { formerly, present } = copy[locale];
  const date = start.length === 4 ? start : new Intl.DateTimeFormat(locale, {
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(start));

  const endDate = end && new Intl.DateTimeFormat(locale, {
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(end));

  return (
    <header className="cv-entry-heading">
      <div>
        <h3>
          {organization}{formerName && <span className="cv-former-name"> ({formerly} {formerName})</span>}
        </h3>
        <p className="cv-entry-role">{description}</p>
        {location && <p className="cv-location">{location[locale]}</p>}
      </div>
      <p className="cv-period">
        <time dateTime={start}>{date}</time>{end && <> – <time dateTime={end}>{endDate}</time></>}{current && ` – ${present}`}
      </p>
    </header>
  );
}

export default function CV() {
  const { locale } = useLocale();
  const content = copy[locale];

  return (
    <div className="cv-page">
      <article className="cv-document" aria-labelledby="cv-name">
        <header className="cv-intro">
          <h1 id="cv-name">Julian Dower</h1>
          <p className="cv-role">{developerRole[locale]}</p>
          <p className="cv-summary">{content.summary}</p>
          <a className="cv-email" href={socialLinks.email}>{socialLinks.email.slice('mailto:'.length)}</a>
        </header>

        <section className="cv-section" aria-labelledby="cv-experience">
          <h2 id="cv-experience" tabIndex={-1}>{content.experience}</h2>
          <div className="cv-entries">
            {experience.map(({ role, contributions, ...heading }) => (
              <div key={heading.organization}>
                <EntryHeading {...heading} description={role[locale]} locale={locale} />
                <ul className="cv-contributions">
                  {contributions[locale].map(contribution => <li key={contribution}>{contribution}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="cv-section" aria-labelledby="cv-skills">
          <h2 id="cv-skills">{content.skills}</h2>
          <dl className="cv-skills">
            {skills.map(skill => {
              const [label, description] = skill[locale];
              return (
                <div key={skill.en[0]}>
                  <dt>{label}</dt>
                  <dd>{description}</dd>
                </div>
              );
            })}
          </dl>
        </section>

        <section className="cv-section" aria-labelledby="cv-education">
          <h2 id="cv-education">{content.education}</h2>
          <div className="cv-entries">
            {education.map(({ program, ...heading }) => (
              <div key={heading.organization}>
                <EntryHeading {...heading} description={program[locale]} locale={locale} />
              </div>
            ))}
          </div>
        </section>

        <section className="cv-section" aria-labelledby="cv-languages">
          <h2 id="cv-languages">{content.languages}</h2>
          <ul className="cv-languages">
            <li>{content.english}</li>
            <li>{content.german}</li>
            <li>{content.certificate}, <time dateTime="2023">2023</time></li>
          </ul>
        </section>
      </article>
    </div>
  );
}
