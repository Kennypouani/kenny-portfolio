
import { useEffect, useState } from "react";
import "./Contact.css";

const contacts = [
  {
    icon: "✉",
    label: "Email",
    value: "kennypouani@gmail.com",
    href: "mailto:kennypouani@gmail.com",
  },
  {
    icon: "⌘",
    label: "GitHub",
    value: "Découvrir mes projets",
    href: "https://github.com/Kennypouani",
  },
  {
    icon: "in",
    label: "LinkedIn",
    value: "Retrouvons-nous sur LinkedIn",
    href: "https://www.linkedin.com/in/kenny-pouani-22629143a/",
  },
  {
    icon: "☏",
    label: "WhatsApp",
    value: "+237 681 94 81 64",
    href: "https://wa.me/237681948164",
  },
];

function Contact() {

const [showAvailability, setShowAvailability] = useState(false);

useEffect(() => {
  const contactSection = document.getElementById("contact");

  if (!contactSection) return;

  const observer = new IntersectionObserver(
    ([entry]) => {
      setShowAvailability(entry.isIntersecting);
    },
    {
      threshold: 0.2,
    }
  );

  observer.observe(contactSection);

  return () => observer.disconnect();
}, []);

  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">
       <div className="contact-heading">
            <span className="contact-eyebrow">COLLABORONS ENSEMBLE</span>

            <h2>
                Vous avez un projet ?
                <span> Je peux le concrétiser.</span>
            </h2>

            <p>
                Entreprise, entrepreneur ou particulier, je vous accompagne
                dans la création de sites web et d'applications adaptés à
                vos besoins. De la conception au développement, donnons
                vie à vos idées grâce à des solutions numériques efficaces.
            </p>
        </div>

        <div className="contact-content">
        <div className="contact-message">
            <span className="contact-dot"></span>

            <h3>Disponible pour vos projets</h3>

            <p>
                Vous avez besoin d'un site vitrine, d'une plateforme web,
                d'une application ou d'une solution numérique sur mesure ?
                Je mets mes compétences en développement Fullstack à votre
                service pour transformer vos idées en projets concrets.
            </p>

            <a
                className="contact-email-button"
                href="mailto:kennypouani@gmail.com?subject=Demande%20de%20collaboration"
            >
                Parlons de votre projet <span>↗</span>
            </a>
        </div>

          <div className="contact-links">
            {contacts.map((contact) => (
              <a
                className="contact-link"
                href={contact.href}
                key={contact.label}
                target={contact.label === "Email" ? undefined : "_blank"}
                rel={contact.label === "Email" ? undefined : "noreferrer"}
              >
                <span className="contact-icon">{contact.icon}</span>
                <span className="contact-link-text">
                  <strong>{contact.label}</strong>
                  <small>{contact.value}</small>
                </span>
                <span className="contact-arrow">↗</span>
              </a>
            ))}
          </div>
        </div>

        <div className="contact-footer">
          <span>KENNY POUANI</span>
          <span>Développeur Web Fullstack</span>
        </div>
      </div>

        {showAvailability && (
                <a
                    href="mailto:kennypouani@gmail.com?subject=Opportunit%C3%A9%20professionnelle"
                    className="availability-bubble"
                    aria-label="Contacter Kenny pour une opportunité de stage ou d'emploi"
                    >
                    <span className="availability-indicator"></span>

                    <span className="availability-content">
                    <strong>Disponible pour vos projets</strong>
                    <small>Freelance · Stage · Collaboration</small>
                    </span>

                    <span className="availability-arrow">↗</span>
                </a>
            )}
    </section>
  );
}

export default Contact;
