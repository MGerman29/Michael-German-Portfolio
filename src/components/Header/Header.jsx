import { useEffect, useState } from "react";
import "./Header.css";
import logo from "../../assets/logo.png";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen((prev) => !prev);
  };

  const closeMenu = () => {
    setMenuOpen(false);
  };

  useEffect(() => {
    document.body.classList.toggle("menu-open", menuOpen);

    return () => {
      document.body.classList.remove("menu-open");
    };
  }, [menuOpen]);

  return (
    <header className="header">
      <div className="header__container">
        <a href="#home" className="header__logo" onClick={closeMenu}>
          <img src={logo} alt="Logo Michael German" />
        </a>

        <button
          className={`header__toggle ${menuOpen ? "active" : ""}`}
          onClick={toggleMenu}
          aria-label="Abrir menú"
          aria-expanded={menuOpen}
          aria-controls="main-nav"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <nav
          id="main-nav"
          className={`header__nav ${menuOpen ? "active" : ""}`}
        >
          <ul className="header__list">
            <li>
              <a href="#home" className="header__link" onClick={closeMenu}>
                Inicio
              </a>
            </li>
            <li>
              <a href="#about" className="header__link" onClick={closeMenu}>
                Sobre mí
              </a>
            </li>
            <li>
              <a href="#skills" className="header__link" onClick={closeMenu}>
                Conocimientos
              </a>
            </li>
            <li>
              <a href="#projects" className="header__link" onClick={closeMenu}>
                Proyectos
              </a>
            </li>
            <li>
              <a href="#contact" className="header__link" onClick={closeMenu}>
                Contacto
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Header;