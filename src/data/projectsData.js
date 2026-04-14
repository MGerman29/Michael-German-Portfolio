import todoCover from "../assets/todo-cover.png";
import barberCover from "../assets/barber-cover.png";
import authCover from "../assets/auth-cover.png";
import movieCover from "../assets/movie-cover.png";

const projectsData = [
  {
    id: 1,
    title: "ToDo App",
    description:
    "Aplicación desarrollada con React para gestionar tareas, aplicar filtros y persistir información en localStorage.",
    image: todoCover,
    tech: ["React", "JavaScript", "CSS", "LocalStorage"],
    demo: "https://to-do-app-react-six-self.vercel.app/",
    github: "https://github.com/MGerman29/ToDo-App-React",
  },
  {
    id: 2,
    title: "Landing Page Barbería",
    description:
    "Landing page responsive orientada a presentación de servicios, con identidad visual moderna y estructura clara.",
    image: barberCover,
    tech: ["HTML", "CSS", "JavaScript"],
    demo: "https://superlative-zuccutto-88cb42.netlify.app/",
    github: "https://github.com/MGerman29/landing-page-barberia",
  },
  {
    id: 3,
    title: "Firebase Auth App",
    description:
    "Aplicación con autenticación de usuarios, rutas protegidas y persistencia de sesión utilizando Firebase y React Router.",
    image: authCover,
    tech: ["React", "Firebase", "React Router", "CSS"],
    demo: "https://firebase-auth-p0mwjbe0b-mgerman29s-projects.vercel.app/",
    github: "https://github.com/MGerman29/Firebase-Auth-App",
  },
  {
    id: 4,
    title: "Movie Search App",
    description:
    "Aplicación de búsqueda de películas con consumo de API, renderizado dinámico y manejo de estados de carga y error.",
    image: movieCover,
    tech: ["React", "API", "JavaScript", "CSS"],
    demo: "https://movie-search-app-beta-cyan.vercel.app/",
    github: "https://github.com/MGerman29/Movie-Search-App",
  },
];

export default projectsData;