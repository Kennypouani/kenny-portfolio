
import "./Education.css";

const education = [
  {
    period: "2017",
    title: "BEPC",
    school: "Lycée Classique de Bafang",
    type: "Diplôme secondaire",
    status: "Obtenu",
  },
  {
    period: "2020",
    title: "Probatoire",
    school: "Lycée Classique de Bangangté",
    type: "Diplôme secondaire",
    status: "Obtenu",
  },
  {
    period: "2021",
    title: "Baccalauréat",
    school: "Lycée Classique de Bangangté",
    type: "Diplôme secondaire",
    status: "Obtenu",
  },
  {
    period: "Formation professionnelle",
    title: "Développement Web Full Stack",
    school: "IFPTII",
    type: "Certification de formation",
    status: "Formation effectuée",
  },
  {
    period: "En cours",
    title: "Certificat de Qualification Professionnelle (CQP)",
    school: "IFPTII",
    type: "Qualification professionnelle",
    status: "En cours d'obtention",
  },
];

function Education() {
  return (
    <section className="education-section" id="education">
      <div className="education-container">

        <div className="education-heading">
          <span className="section-label">
            03 - FORMATION
          </span>

          <h2>
            Mon parcours
            <br />
            <span>académique et professionnel.</span>
          </h2>

          <p>
            De mon parcours scolaire à ma spécialisation en
            développement web, chaque étape a contribué à
            construire mes connaissances et mes compétences.
          </p>
        </div>

        <div className="education-timeline">
          {education.map((item, index) => (
            <article className="education-item" key={item.title}>
              <div className="education-marker">
                <span>{String(index + 1).padStart(2, "0")}</span>
              </div>

              <div className="education-card">
                <div className="education-card-top">
                  <span className="education-period">
                    {item.period}
                  </span>

                  <span
                    className={`education-status ${
                      item.status === "En cours d'obtention"
                        ? "ongoing"
                        : "completed"
                    }`}
                  >
                    {item.status}
                  </span>
                </div>

                <span className="education-type">
                  {item.type}
                </span>

                <h3>{item.title}</h3>

                <p className="education-school">
                  <span>⌖</span> {item.school}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="education-footer">
          <span>APPRENDRE.</span>
          <span>ÉVOLUER.</span>
          <span>CONSTRUIRE.</span>
        </div>

      </div>
    </section>
  );
}

export default Education;
