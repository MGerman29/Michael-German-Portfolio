import "./About.css";
import profileImg from "../../assets/perfil.jpeg";
import SectionReveal from "../SectionReveal/SectionReveal";

function About() {
  return (
    <section className="about section" id="about">
      <SectionReveal>
        <div className="about__container">
          <div className="about__image">
            <img src={profileImg} alt="Michael German" />
          </div>

          <div className="about__content">
            <h2 className="section__title">Sobre mí</h2>

            <p className="about__description">
              Soy desarrollador web con foco en frontend, en React y en la
              creación de interfaces modernas, funcionales y bien estructuradas. Trabajo
              con JavaScript, APIs, routing y herramientas del ecosistema web para construir
              experiencias claras, responsive y mantenibles.
            </p>

            <ul className="about__list">
              <li>✔ Desarrollo de interfaces con React y JavaScript moderno</li>
              <li>✔ Consumo de APIs y renderizado dinámico</li>
              <li>✔ Routing, autenticación y manejo de estado</li>
              <li>✔ Código limpio, responsive design y buenas prácticas</li>
            </ul>

            <div className="about__actions">
              <a
                href="/cv_michaelgerman.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="about__btn"
              >
                Descargar CV
              </a>
            </div>
          </div>
        </div>
      </SectionReveal>
    </section>
  );
}

export default About;