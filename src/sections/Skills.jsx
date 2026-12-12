
import "./Skills.css";

const skills = [
  {
    name: "HTML5",
    category: "FRONTEND",
    description: "Structure et organisation des pages web.",
  },
  {
    name: "CSS3",
    category: "FRONTEND",
    description: "Mise en page, animations et interfaces responsive.",
  },
  {
    name: "JavaScript",
    category: "FRONTEND",
    description: "Interactions et logique des applications web.",
  },
  {
    name: "React",
    category: "FRONTEND",
    description: "Création d'interfaces web dynamiques et réutilisables.",
  },
  {
    name: "PHP",
    category: "BACKEND",
    description: "Développement de fonctionnalités côté serveur.",
  },
  {
    name: "Node.js",
    category: "BACKEND",
    description: "Développement JavaScript côté serveur.",
  },
  {
    name: "MySQL",
    category: "BASES DE DONNÉES",
    description: "Conception et gestion de bases de données relationnelles.",
  },
  {
    name: "Bootstrap",
    category: "FRAMEWORK",
    description: "Création rapide d'interfaces web responsive.",
  },
  {
    name: "Git",
    category: "OUTILS DE DÉVELOPPEMENT",
    description: "Gestion des versions et suivi des modifications du code.",
  },
];

function Skills() {
  return (
    <section className="skills-section" id="skills">
      <div className="skills-heading">
        <span className="section-label">02 - COMPÉTENCES</span>

        <h2>
          Les outils derrière
          <br />
          <span>mes réalisations.</span>
        </h2>

        <p>
          Les technologies et outils que j'utilise pour concevoir,
          développer et faire évoluer des applications web.
        </p>
      </div>

      <div className="skills-grid">
        {skills.map((skill, index) => (
          <article className="skill-card" key={skill.name}>
            <span className="skill-index">
              {String(index + 1).padStart(2, "0")}
            </span>

            <span className="skill-category">
              {skill.category}
            </span>

            <h3>{skill.name}</h3>

            <p>{skill.description}</p>
          </article>
        ))}
      </div>

      <div className="tools-block">
        <span className="section-label">ENVIRONNEMENT DE TRAVAIL</span>

        <div className="tools-list">
          {["GitHub", "VS Code", "ChatGPT", "Claude"].map((tool) => (
            <span key={tool}>{tool} ↗</span>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
