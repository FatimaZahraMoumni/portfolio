import React, { useEffect, useState, useRef } from 'react';
import './App.css'; 
import image0 from './image_0.jpg'; // Assure-toi que le nom du fichier correspond exactement dans ton dossier src

// Importation directe des vraies icônes de Tabler
import { 
  IconSparkles, 
  IconRocket, 
  IconStar, 
  IconHeart, 
  IconMapPin, 
  IconUsers, 
  IconServer, 
  IconLayout2, 
  IconBrain, 
  IconDatabase, 
  IconCode, 
  IconGitBranch, 
  IconMail, 
  IconBrandLinkedin, 
  IconBrandGithub 
} from '@tabler/icons-react';

const App = () => {
  const [skillProgress, setSkillProgress] = useState([0, 0, 0, 0]);

  // Déclaration des références pour le défilement
  const aboutRef = useRef(null);
  const projectsRef = useRef(null);
  const skillsRef = useRef(null);
  const contactRef = useRef(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setSkillProgress([90, 85, 75, 88]);
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  // Fonction générique pour un défilement fluide et propre
  const scrollToSection = (elementRef) => {
    if (elementRef && elementRef.current) {
      elementRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }
  };

  const sendPrompt = (prompt) => {
    console.log(`Action: ${prompt}`);
  };

  const skillsData = [
    { icon: <IconServer size={20} style={{color:'#c4748a'}}/>, name: 'Backend', stack: 'Spring Boot · Java EE\nPHP · Symfony' },
    { icon: <IconLayout2 size={20} style={{color:'#b07ab0'}}/>, name: 'Frontend', stack: 'React · Angular\nHTML5 · Tailwind CSS' },
    { icon: <IconBrain size={20} style={{color:'#e0946e'}}/>, name: 'IA & Data', stack: 'Python · Modélisation\nAlgorithmes · ML' },
    { icon: <IconDatabase size={20} style={{color:'#7ab09a'}}/>, name: 'Bases de données', stack: 'MySQL · PostgreSQL\nMongoDB · PL/SQL' },
    { icon: <IconCode size={20} style={{color:'#8a90c4'}}/>, name: 'Langages', stack: 'Java · Python · C/C++\nC# · SQL' },
    { icon: <IconGitBranch size={20} style={{color:'#c4a874'}}/>, name: 'Méthodes & Outils', stack: 'Git · UML · MVC\nArchitecture logicielle' },
  ];

  const projectsData = [
    { accent: 'a-rose', status: 'on', statusText: 'En cours · PFA', title: 'Wassilati — Livraisons', desc: 'Application web de gestion de commandes et expéditions avec suivi en temps réel.', tags: ['Spring Boot', 'React', 'PostgreSQL'] },
    { accent: 'a-peach', status: 'on', statusText: 'En cours · Mars 2026', title: 'Location de voitures', desc: 'Plateforme de réservation collaborative avec gestion des disponibilités en équipe.', tags: ['Spring Boot', 'Angular', 'PostgreSQL'] },
    { accent: 'a-lavender', status: 'off', statusText: 'Terminé · Sept–Janv 2026', title: 'Dons de sang', desc: 'Plateforme de gestion de donneurs avec publications et formulaires d\'inscription.', tags: ['Symfony', 'Tailwind CSS', 'MySQL'] },
    { accent: 'a-sage', status: 'off', statusText: 'Stage · Juil–Août 2025', title: 'Gestion académique', desc: 'Application de gestion d\'étudiants, modules et notes pour SUPMTI Oujda.', tags: ['PHP', 'JavaScript', 'MySQL'] },
  ];

  return (
    <div className="portfolio-wrapper">
      <h2 className="sr-only">Portfolio de Fatima-Zahra Moumni — Ingénieure Informatique, développement web full stack et intelligence artificielle</h2>

      <div className="pw">
        <div className="deco-circle dc1"></div>
        <div className="deco-circle dc2"></div>
        <div className="deco-circle dc3"></div>

        <nav>
          <div className="logo">Fatima<em>·</em>Zahra</div>
          <ul className="nav-links">
            {/* Remplacement des href par des événements onClick */}
            <li><button onClick={() => scrollToSection(aboutRef)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>À propos</button></li>
            <li><button onClick={() => scrollToSection(projectsRef)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>Projets</button></li>
            <li><button onClick={() => scrollToSection(skillsRef)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>Compétences</button></li>
            <li><button onClick={() => scrollToSection(contactRef)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>Contact</button></li>
          </ul>
          <div className="available-dot"><div className="dot"></div>Disponible · Oujda</div>
        </nav>

        {/* Association de la section "À propos" au Hero original */}
        <div className="hero" ref={aboutRef}>
          <div>
            <div className="hero-eyebrow">Ingénieure · Génie Logiciel &amp; IA</div>
            <h1 className="hero-name">Créer,<br />innover,<br /><em>inspirer.</em></h1>
            <div className="hero-subtitle">ENSAO · 4ème Année · Full Stack &amp; AI</div>
            <p className="hero-bio">Passionnée par l'architecture logicielle et l'intelligence artificielle, je transforme des idées complexes en solutions élégantes et impactantes.</p>
            <div className="traits">
              <span className="trait tr-rose"><IconSparkles size={12} style={{marginRight: '4px'}} />Créative</span>
              <span className="trait tr-peach"><IconRocket size={12} style={{marginRight: '4px'}} />Ambitieuse</span>
              <span className="trait tr-lavender"><IconStar size={12} style={{marginRight: '4px'}} />Responsable</span>
              <span className="trait tr-sage"><IconHeart size={12} style={{marginRight: '4px'}} />Motivante</span>
            </div>
            <div className="hero-ctas">
            {/* Le bouton pour faire défiler vers les projets */}
            <button className="btn-rose" onClick={() => {
                sendPrompt('Montre-moi les projets de Fatima-Zahra');
                scrollToSection(projectsRef); // <--- C'est cette ligne qui déclenche l'action !
              }}>Découvrir mes projets ↗
            </button>

            {/* LE CODE MODIFIÉ POUR LE TÉLÉCHARGEMENT DU CV : */}
            <a 
              href={`${process.env.PUBLIC_URL}/cv.pdf`} 
              download="CV_Fatima_Zahra_Moumni.pdf" 
              className="btn-ghost"
              style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}
            >
              Télécharger CV
            </a>
          </div>
          </div>

          <div className="hero-right">
            <div className="identity-card">
              <div className="ic-top">
                <div className="ic-avatar" style={{ overflow: 'hidden' }}>
                    <img src={image0} alt="Fatima-Zahra Moumni" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
                <div>
                  <div className="ic-name">Fatima-Zahra Moumni</div>
                  <div className="ic-role">Software Engineer · AI Enthusiast</div>
                </div>
              </div>
              <div className="skill-bars">
                {[
                  { label: 'Backend (Spring Boot, Java)', pct: 90, index: 0 },
                  { label: 'Frontend (React, Angular)', pct: 85, index: 1, delay: 0.2 },
                  { label: 'IA & Python', pct: 75, index: 2, delay: 0.4 },
                  { label: 'Bases de données', pct: 88, index: 3, delay: 0.6 }
                ].map((skill) => (
                  <div className="sbar-row" key={skill.index}>
                    <div className="sbar-top"><span className="sbar-label">{skill.label}</span><span className="sbar-pct">{skill.pct}%</span></div>
                    <div className="sbar-track"><div className="sbar-fill" style={{ width: `${skillProgress[skill.index]}%`, animationDelay: `${skill.delay || 0}s` }}></div></div>
                  </div>
                ))}
              </div>
              <div className="stats-row">
                <div className="stat-item"><div className="stat-n">4+</div><div className="stat-l">Projets</div></div>
                <div className="stat-item"><div className="stat-n">B2</div><div className="stat-l">Anglais</div></div>
                <div className="stat-item"><div className="stat-n">4</div><div className="stat-l">Ans ENSAO</div></div>
              </div>
            </div>

            <div className="mini-card">
              <div className="mc-icon"><IconMapPin size={18} /></div>
              <div className="mc-text"><strong>Oujda, Maroc</strong>Actuellement en 4ème année · Bac TB mention</div>
            </div>

            <div className="mini-card">
              <div className="mc-icon" style={{ background: '#eeedfe' }}><IconUsers size={18} style={{ color: '#534ab7' }} /></div>
              <div className="mc-text"><strong>Club Génie Informatique ENSAO</strong>Responsable Contenu · Oct 2024 – Présent</div>
            </div>
          </div>
        </div>

        {/* Référence pour la section Compétences */}
        <div className="section" ref={skillsRef}>
          <div className="sec-header">
            <span className="sec-num">01 —</span>
            <h2 className="sec-title">Compétences techniques</h2>
            <div className="sec-line"></div>
          </div>
          <div className="skills-grid">
            {skillsData.map((skill, index) => (
              <div className="sk-card" key={index}>
                {skill.icon}
                <div className="sk-name">{skill.name}</div>
                <div className="sk-stack" style={{ whiteSpace: 'pre-line' }}>{skill.stack}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Référence pour la section Projets */}
        <div className="section" style={{ paddingTop: 0 }} ref={projectsRef}>
          <div className="sec-header">
            <span className="sec-num">02 —</span>
            <h2 className="sec-title">Projets réalisés</h2>
            <div className="sec-line"></div>
          </div>
          <div className="projects-grid">
            {projectsData.map((proj, index) => (
              <div className="proj-card" key={index}>
                <div className={`proj-accent ${proj.accent}`}></div>
                <div className="proj-status"><span className={`sdot sdot-${proj.status}`}></span>{proj.statusText}</div>
                <div className="proj-title">{proj.title}</div>
                <div className="proj-desc">{proj.desc}</div>
                <div className="proj-tags">
                  {proj.tags.map((tag, tagIndex) => (
                    <span className="ptag" key={tagIndex}>{tag}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Référence pour la section Contact */}
        <div className="contact-section" ref={contactRef}>
          <div className="contact-left">
            <div className="contact-say">"Construisons quelque chose de beau."</div>
            <div className="contact-mail">fatimamoumni288@gmail.com · Oujda, Maroc</div>
          </div>
          <div className="contact-btns">
            {/* LIEN E-MAIL CORRIGÉ */}
            <a 
              href="https://mail.google.com/mail/u/0/?tab=rm&ogbl#inbox?compose=new/fatimamoumni288@gmail.com" 
              className="cbtn cbtn-rose"
              style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center' }}
            >
              <IconMail size={15} />Email
            </a>

            {/* LIEN LINKEDIN CORRIGÉ */}
            <a 
              href="https://linkedin.com/in/fatima-zahra-moumni-0b2909337" 
              target="_blank" 
              rel="noopener noreferrer"
              className="cbtn cbtn-lav"
              style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center' }}
            >
              <IconBrandLinkedin size={15} />LinkedIn
            </a>

            {/* LIEN GITHUB (Exemple si vous souhaitez l'ajouter aussi) */}
            <a 
              href="https://github.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="cbtn cbtn-peach"
              style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center' }}
            >
              <IconBrandGithub size={15} />GitHub
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;