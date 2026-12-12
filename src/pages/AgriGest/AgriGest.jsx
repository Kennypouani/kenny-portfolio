
import "./AgriGest.css";

export default function AgriGest() {
  return (
    <main className="agrigest-page">

      <header className="agrigest-nav">
        <a href="/" className="agrigest-brand">
          <span className="brand-icon">AG</span>
          <span>AgriGest <strong>Cameroun</strong></span>
        </a>

        <nav className="agrigest-menu">
          <a href="#overview">Overview</a>
          <a href="#features">Features</a>
          <a href="#technology">Technology</a>
          <a href="#gallery">Gallery</a>
        </nav>

        <div className="agrigest-actions">
          <a href="/" className="back-portfolio">
            ← Portfolio
          </a>
          <button className="language-switch">
            FR / EN
          </button>
        </div>
      </header>

      <section className="agrigest-hero">
        <div className="hero-content">

          <span className="agrigest-eyebrow">
            CASE STUDY · PROJET DE FIN D'ÉTUDES
          </span>

          <h1>
            L'agriculture mérite des outils
            <span> à la hauteur de ses enjeux.</span>
          </h1>

          <p>
            AgriGest Cameroun est une plateforme numérique
            conçue pour simplifier la gestion des exploitations
            agricoles et accompagner les décisions des exploitants.
          </p>

          <div className="agrigest-hero-buttons">
            <a href="#overview" className="agrigest-primary-btn">
              Découvrir le projet →
            </a>

            <a
              href="https://github.com/Kennypouani/agrigest-cameroun"
              target="_blank"
              rel="noreferrer"
              className="agrigest-secondary-btn"
            >
              GitHub ↗
            </a>
          </div>

          <div className="agrigest-meta">
            <div>
              <span>TYPE</span>
              <strong>Projet académique</strong>
            </div>
            <div>
              <span>DOMAINE</span>
              <strong>Agriculture & Technologie</strong>
            </div>
            <div>
              <span>STACK</span>
              <strong>PHP · MySQL · JavaScript</strong>
            </div>
          </div>

        </div>
      </section>

      <section id="overview" className="agrigest-placeholder">
        <span>01 — OVERVIEW</span>
        <h2>Un projet pensé pour les réalités agricoles.</h2>
        <p>Nous allons développer cette présentation dans les prochaines étapes.</p>
      </section>

    </main>
  );
}
