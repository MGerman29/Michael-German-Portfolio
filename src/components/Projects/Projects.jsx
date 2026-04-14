import "./Projects.css";
import projectsData from "../../data/projectsData";
import SectionReveal from "../SectionReveal/SectionReveal";

function Projects() {
  return (
    <section className="projects section" id="projects">
      <SectionReveal>
        <div className="projects__container">
          <div className="projects__header">
            <h2 className="section__title">Proyectos</h2>
            <p className="projects__intro">
              Una selección de proyectos donde trabajé interfaces, lógica,
              autenticación, consumo de APIs y experiencias responsive.
            </p>
          </div>

          <div className="projects__grid">
            {projectsData.map((project) => (
              <article className="projects__card" key={project.id}>
                <div className="projects__image-wrapper">
                  <img
                    className="projects__image"
                    src={project.image}
                    alt={project.title}
                  />
                </div>

                <div className="projects__content">
                  <h3 className="projects__title">{project.title}</h3>
                  <p className="projects__description">{project.description}</p>

                  <div className="projects__tech">
                    {project.tech.map((item) => (
                      <span className="projects__badge" key={item}>
                        {item}
                      </span>
                    ))}
                  </div>

                  <div className="projects__actions">
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="projects__btn projects__btn--primary"
                    >
                      Ver proyecto
                    </a>

                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="projects__btn projects__btn--secondary"
                    >
                      GitHub
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </SectionReveal>
    </section>
  );
}

export default Projects;