
import "./About.css";

function About() {
  return (
    <section className="about-section" id="about">

      <div className="about-heading">
        <span className="section-label">01 - À PROPOS</span>
        <h2>
          Au-delà du code,
          <br />
          <span>la passion de créer.</span>
        </h2>
      </div>

      <div className="about-grid">

        <div className="about-intro">
          <span className="about-small-title">
            QUI SUIS-JE ?
          </span>

          <h3>
            Bonjour, moi c'est Kenny.
          </h3>

          
        <p>
          Je suis Kenny Pouani, développeur Web Fullstack Junior,
          passionné par la conception et le développement de solutions
          numériques utiles, modernes et adaptées aux besoins réels.
        </p>

        <p>
          Je travaille aussi bien sur le frontend que sur le backend,
          avec des technologies comme React, JavaScript, PHP, Node.js
          et MySQL. J'accorde une attention particulière à la qualité
          du code, à l'expérience utilisateur et au bon fonctionnement
          des applications.
        </p>

        <p>
          À travers des projets comme AgriGest Cameroun et mon système
          de gestion de stock, j'ai eu l'occasion de mettre en pratique
          mes compétences en développant des fonctionnalités concrètes,
          de la gestion des données aux interfaces utilisateur.
        </p>

        <p>
          Je m'intéresse également à l'intelligence artificielle et
          à son intégration dans les applications web pour concevoir
          des solutions toujours plus pertinentes.
        </p>

        <p>
          Je suis ouvert aux collaborations, aux missions freelance,
          aux opportunités de stage professionnel et d'emploi,
          afin de continuer à apprendre tout en apportant une réelle
          contribution aux projets auxquels je participe.
        </p>

        </div>

        <div className="about-details">

          <div className="about-info-card">
            <span>01</span>
            <h4>Développement web</h4>
            <p>
              Création d'interfaces web et développement
              de fonctionnalités frontend et backend.
            </p>
          </div>

          <div className="about-info-card">
            <span>02</span>
            <h4>Apprentissage continu</h4>
            <p>
              Exploration de nouvelles technologies et
              amélioration permanente de mes compétences.
            </p>
          </div>

          <div className="about-info-card">
            <span>03</span>
            <h4>Intelligence artificielle</h4>
            <p>
              Utilisation d'outils IA comme assistants
              dans la conception et le développement.
            </p>
          </div>

        </div>

      </div>

      <div className="about-footer">
        <span>CURIEUX PAR NATURE.</span>
        <span>PASSIONNÉ PAR LA TECHNOLOGIE.</span>
        <span>TOURNÉ VERS L'AVENIR.</span>
      </div>

    </section>
  );
}

export default About;
