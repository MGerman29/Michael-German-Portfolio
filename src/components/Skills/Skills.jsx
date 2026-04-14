import "./Skills.css";
import SectionReveal from "../SectionReveal/SectionReveal";

const skillsData = [
  {
    title: "Frontend",
    items: ["HTML5", "CSS3", "JavaScript", "React", "React Router"],
  },
  {
    title: "Backend",
    items: ["Node.js", "Express"],
  },
  {
    title: "Bases de datos / Servicios",
    items: ["MongoDB", "Firebase"],
  },
  {
    title: "Herramientas",
    items: ["Git", "GitHub", "Vercel", "Netlify", "Responsive Design"],
  },
];

function Skills() {
  return (
    <section className="skills section" id="skills">
      <SectionReveal>
        <div className="skills__container">
          <div className="skills__header">
            <h2 className="section__title">Conocimientos</h2>
            <p className="skills__intro">
              Tecnologías y herramientas con las que construyo interfaces, aplicaciones
              y proyectos web modernos.
            </p>
          </div>

          <div className="skills__grid">
            {skillsData.map((group) => (
              <article className="skills__card" key={group.title}>
                <h3 className="skills__card-title">{group.title}</h3>

                <div className="skills__badges">
                  {group.items.map((item) => (
                    <span className="skills__badge" key={item}>
                      {item}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </SectionReveal>
    </section>
  );
}

export default Skills;