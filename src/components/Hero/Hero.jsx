import "./Hero.css";
import heroBg from "../../assets/hero-bg.png";

function Hero() {
  return (
    <section
      className="hero"
      id="home"
      style={{ backgroundImage: `url(${heroBg})` }}
    >
      <div className="hero__overlay"></div>

      <div className="hero__content">
        <div className="hero__text">
          <h1 className="hero__title">
            MICHAEL <span>GERMAN</span>
          </h1>

          <p className="hero__subtitle">Frontend Developer | React & JavaScript</p>

          <div className="hero__actions">
            <a href="#projects" className="hero__btn hero__btn--primary">
              Ver proyectos
            </a>

            <a href="#contact" className="hero__btn hero__btn--secondary">
              Contacto
            </a>
          </div>
        </div>

        <a href="#about" className="hero__scroll" aria-label="Ir a Sobre mí">
          <span></span>
        </a>
      </div>
    </section>
  );
}

export default Hero;