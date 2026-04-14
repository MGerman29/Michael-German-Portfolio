import "./Contact.css";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import SectionReveal from "../SectionReveal/SectionReveal";

function Contact() {
  return (
    <section className="contact section" id="contact">
      <SectionReveal>
        <div className="contact__container">
          <div className="contact__header">
            <h2 className="section__title">Contacto</h2>
            <p className="contact__text">
              Estoy enfocado en seguir creciendo como developer y aportar valor en proyectos
              reales con interfaces modernas, código mantenible y una base sólida en React.
            </p>
            <p className="contact__text contact__text--highlight">
              Si querés ver mi perfil o ponerte en contacto conmigo, encontrame acá.
            </p>
          </div>

          <div className="contact__links">
            <a
              href="mailto:michaelgermandev@gmail.com"
              className="contact__card"
              aria-label="Enviar email"
            >
              <FaEnvelope className="contact__icon" />
              <span>Email</span>
            </a>

            <a
              href="https://github.com/MGerman29"
              target="_blank"
              rel="noopener noreferrer"
              className="contact__card"
              aria-label="Ir a GitHub"
            >
              <FaGithub className="contact__icon" />
              <span>GitHub</span>
            </a>

            <a
              href="https://www.linkedin.com/in/mgerman393/"
              target="_blank"
              rel="noopener noreferrer"
              className="contact__card"
              aria-label="Ir a LinkedIn"
            >
              <FaLinkedin className="contact__icon" />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>
      </SectionReveal>
    </section>
  );
}

export default Contact;