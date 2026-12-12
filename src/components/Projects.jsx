
import { useState } from "react";
import "./Projects.css";

const stockScreenshots = [
  {
    title: "Tableau de bord",
    description: "Vue globale des performances et de l'état des stocks.",
    image: "/projects/gestion-stock/dashboard.webp",
  },
  {
    title: "Gestion des produits",
    description: "Ajout, modification, recherche et suivi des produits.",
    image: "/projects/gestion-stock/produits.webp",
  },
  {
    title: "Mouvements de stock",
    description: "Suivi des entrées et sorties de marchandises.",
    image: "/projects/gestion-stock/mouvements.webp",
  },
  {
    title: "Caisse et ventes",
    description: "Catalogue, panier et encaissement des ventes.",
    image: "/projects/gestion-stock/caisse.webp",
  },
  {
    title: "Fournisseurs",
    description: "Gestion des fournisseurs et des commandes.",
    image: "/projects/gestion-stock/fournisseurs.webp",
  },
  {
    title: "Multi-boutiques",
    description: "Gestion centralisée de plusieurs boutiques.",
    image: "/projects/gestion-stock/boutiques.webp",
  },
  {
    title: "Gestion des comptes",
    description: "Gestion des utilisateurs et des rôles.",
    image: "/projects/gestion-stock/comptes.webp",
  },
];

const agrigestScreenshots = [
  {
    title: "Tableau de bord",
    description: "Vue centralisée des activités et indicateurs agricoles.",
    image: "/projects/agrigest/dashboard.webp",
  },
  {
    title: "Exploitations",
    description: "Organisation des exploitations et suivi des parcelles.",
    image: "/projects/agrigest/exploitations.webp",
  },
  {
    title: "Gestion des stocks",
    description: "Suivi des produits et des ressources agricoles.",
    image: "/projects/agrigest/stocks.webp",
  },
  {
    title: "Gestion financière",
    description: "Suivi des ventes, dépenses et mouvements financiers.",
    image: "/projects/agrigest/finances.webp",
  },
  {
    title: "Alertes d'humidité",
    description: "Surveillance de l'humidité du sol et alertes associées.",
    image: "/projects/agrigest/humidite.webp",
  },
  {
    title: "Forum agricole",
    description: "Un espace d'échange entre utilisateurs.",
    image: "/projects/agrigest/forum.webp",
  },
  {
    title: "Connexion",
    description: "Interface d'authentification de la plateforme.",
    image: "/projects/agrigest/login.webp",
  },
  {
    title: "Inscription",
    description: "Création d'un compte utilisateur.",
    image: "/projects/agrigest/inscription.webp",
  },
];

const agrigestFeatures = [
  {
    number: "01",
    title: "Exploitations & cultures",
    description:
      "Centralisation des exploitations, parcelles et cultures.",
  },
  {
    number: "02",
    title: "Stocks & finances",
    description:
      "Suivi des ressources, ventes, dépenses et marges.",
  },
  {
    number: "03",
    title: "Surveillance agricole",
    description:
      "Alertes liées à l'humidité du sol, à la santé des cultures et à la météo.",
  },
  {
    number: "04",
    title: "Assistant intelligent",
    description:
      "Un assistant IA conçu pour accompagner l'utilisateur dans ses activités agricoles.",
  },
];

export default function Projects() {
  const [selectedImage, setSelectedImage] = useState(null);
  const [agrigestOpen, setAgrigestOpen] = useState(false);

  const openImage = (image) => {
    setSelectedImage(image);
  };

  return (
    <section className="projects-section" id="projects">
      <div className="projects-container">

        {/* EN-TÊTE DE LA SECTION */}
        <div className="projects-heading">
          <span className="section-label">03 - MES PROJETS</span>

          <h2>
            Des idées transformées en
            <span> solutions concrètes.</span>
          </h2>

          <p>
            Découvrez quelques réalisations issues de mon parcours
            en développement web.
          </p>
        </div>

        {/* =====================================
            PROJET 1 : GESTION DE STOCK
        ===================================== */}

        <article className="project-card">
          <div className="project-top">
            <div>
              <span className="project-category">
                APPLICATION WEB FULLSTACK
              </span>

              <h3>Gestion de stock & Supermarché</h3>
            </div>

            <span className="project-status">
              Projet réalisé
            </span>
          </div>

          <p className="project-description">
            Application de gestion commerciale multi-boutiques
            permettant de centraliser les produits, les ventes,
            les mouvements de stock, les fournisseurs et les utilisateurs.
          </p>

          <div className="project-tech">
            {["React", "JavaScript", "Node.js", "Express", "SQLite"].map(
              (tech) => (
                <span key={tech}>{tech}</span>
              )
            )}
          </div>

          {/* GALERIE INITIALE CONSERVÉE */}
          <div className="project-gallery">
            <div
              className="project-main-image"
              onClick={() => openImage(stockScreenshots[0])}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  openImage(stockScreenshots[0]);
                }
              }}
            >
              <img
                src={stockScreenshots[0].image}
                alt={stockScreenshots[0].title}
              />

              <span className="image-overlay">
                Voir le tableau de bord ↗
              </span>
            </div>

            <div className="project-thumbnails">
              {stockScreenshots.slice(1).map((item) => (
                <button
                  className="project-thumbnail"
                  key={item.title}
                  onClick={() => openImage(item)}
                  type="button"
                >
                  <img src={item.image} alt={item.title} />
                  <span>{item.title}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="project-footer">
            <div>
              <span className="project-category">CODE SOURCE</span>
              <p>Consultez le développement sur GitHub.</p>
            </div>

            <a
              href="https://github.com/Kennypouani/gestion-stock"
              target="_blank"
              rel="noreferrer"
              className="project-github"
            >
              Voir sur GitHub ↗
            </a>
          </div>
        </article>

        {/* =====================================
            PROJET 2 : AGRIGEST CAMEROUN
        ===================================== */}

          {/* Call to Action AgriGest */}
          <div className="agrigest-cta">
            <div className="agrigest-cta-content">
              <span className="agrigest-cta-label">
                UNE RÉALISATION À DÉCOUVRIR
              </span>

              <h2>
                Un projet qui va au-delà d'un simple site web.
              </h2>

              <p>
                Découvrez AgriGest Cameroun : une plateforme complète
                qui combine gestion agricole, tableaux de bord intelligents
                et fonctionnalités innovantes.
              </p>
            </div>

            <button
              type="button"
              className="agrigest-cta-button"
              onClick={() => setAgrigestOpen(true)}
            >
              Découvrir AgriGest
              <span>↗</span>
            </button>
          </div>

        <article className="agrigest-card">
          <div className="agrigest-card-top">
            <div className="agrigest-brand">
              <span className="agrigest-brand-icon">AG</span>

              <span>
                AGRIGEST
                <small>CAMEROUN</small>
              </span>
            </div>

            <span className="agrigest-status">
              <span className="agrigest-status-dot"></span>
              Projet Fullstack
            </span>
          </div>

          <div className="agrigest-card-body">
            <div className="agrigest-card-copy">
              <span className="agrigest-eyebrow">
                AGRITECH · GESTION AGRICOLE
              </span>

              <h3>
                L'agriculture,
                <span> pilotée intelligemment.</span>
              </h3>

              <p>
                Une plateforme web conçue pour centraliser la gestion
                des exploitations agricoles, suivre les cultures,
                contrôler les stocks et mieux piloter les finances.
              </p>

              <div className="agrigest-tags">
                {["PHP", "MySQL", "JavaScript", "Chart.js", "IA"].map(
                  (tech) => (
                    <span key={tech}>{tech}</span>
                  )
                )}
              </div>

              <a
              href="https://github.com/Kennypouani/agrigest-cameroun"
              target="_blank"
              rel="noopener noreferrer"
              className="agrigest-discover"
            >
              Voir sur GitHub <span>↗</span>
            </a>
            </div>

            <button
              type="button"
              className="agrigest-preview"
              onClick={() => setAgrigestOpen(true)}
              aria-label="Découvrir AgriGest"
            >
              <img
                src={agrigestScreenshots[0].image}
                alt="Tableau de bord AgriGest"
              />

              <span className="agrigest-preview-label">
                APERÇU DE LA PLATEFORME
              </span>
            </button>
          </div>

          <div className="agrigest-card-bottom">
            <span>
              Une solution numérique au service du monde agricole.
            </span>
            <span>01 / 02</span>
          </div>
        </article>
      </div>

      {/* =====================================
          MODALE D'AGRANDISSEMENT DES IMAGES
      ===================================== */}

      {selectedImage && (
        <div
          className="project-modal"
          onClick={() => setSelectedImage(null)}
          role="presentation"
        >
          <button
            className="modal-close"
            onClick={() => setSelectedImage(null)}
            aria-label="Fermer"
          >
            ×
          </button>

          <div
            className="modal-content"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={selectedImage.image}
              alt={selectedImage.title}
            />

            <h3>{selectedImage.title}</h3>
            <p>{selectedImage.description}</p>
          </div>
        </div>
      )}

      {/* =====================================
          MODALE DE PRÉSENTATION AGRIGEST
      ===================================== */}

      {agrigestOpen && (
        <div
          className="agrigest-modal"
          onClick={() => setAgrigestOpen(false)}
          role="presentation"
        >
          <div
            className="agrigest-modal-panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="agrigest-modal-title"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="agrigest-modal-close"
              onClick={() => setAgrigestOpen(false)}
              aria-label="Fermer la présentation"
            >
              ×
            </button>

            <div className="agrigest-modal-header">
              <span className="agrigest-eyebrow">
                ÉTUDE DE PROJET · AGRITECH
              </span>

              <h2 id="agrigest-modal-title">
                AgriGest Cameroun
              </h2>

              <p>
                Une plateforme de gestion agricole qui rassemble
                les outils essentiels au suivi d'une exploitation.
              </p>
            </div>

            <div className="agrigest-modal-hero">
              <img
                src={agrigestScreenshots[0].image}
                alt="Tableau de bord AgriGest"
              />
            </div>

            <div className="agrigest-modal-section">
              <span className="agrigest-eyebrow">
                01 — LE CONCEPT
              </span>

              <h3>Une gestion agricole centralisée.</h3>

              <p>
                AgriGest permet de gérer plusieurs exploitations,
                suivre les parcelles et les cultures, contrôler les stocks,
                consulter les données financières et surveiller certains
                indicateurs agricoles depuis une même plateforme.
              </p>
            </div>

            <div className="agrigest-modal-section">
              <span className="agrigest-eyebrow">
                02 — FONCTIONNALITÉS
              </span>

              <div className="agrigest-feature-grid">
                {agrigestFeatures.map((feature) => (
                  <div
                    className="agrigest-feature"
                    key={feature.number}
                  >
                    <span>{feature.number}</span>
                    <h4>{feature.title}</h4>
                    <p>{feature.description}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="agrigest-modal-section">
              <span className="agrigest-eyebrow">
                03 — GALERIE
              </span>

              <h3>Quelques interfaces de la plateforme.</h3>

              <div className="agrigest-gallery">
                {agrigestScreenshots.map((item) => (
                  <button
                    type="button"
                    className="agrigest-gallery-item"
                    key={item.title}
                    onClick={() => openImage(item)}
                  >
                    <img src={item.image} alt={item.title} />
                    <span>{item.title} ↗</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="agrigest-modal-section">
              <span className="agrigest-eyebrow">
                04 — TECHNOLOGIES
              </span>

              <h3>Technologies utilisées</h3>

              <div className="agrigest-tech-list">
                {[
                  "PHP 8",
                  "MySQL",
                  "HTML5",
                  "CSS3",
                  "JavaScript",
                  "PDO",
                  "Chart.js",
                  "FontAwesome",
                ].map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>
            </div>

            <div className="agrigest-modal-footer">
              <div>
                <strong>Découvrir le code source</strong>
                <p>Explorer le projet et son développement.</p>
              </div>

              <a
                href="https://github.com/Kennypouani/agrigest-cameroun"
                target="_blank"
                rel="noreferrer"
                className="agrigest-github"
              >
                GitHub ↗
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
