export default function Projects() {
  const projectList = [
    {
      title: "Portfolio Website",
      description: "A responsive personal portfolio built with React and Vite.",
      link: "https://github.com/amarnath-vavilala/FUTURE_FS_01"
    },
    {
      title: "Coding-Skills-Project",
      description: "Python desktop app that visualizes shortest routes using Dijkstra's and Floyd-Warshall algorithms.",
      link: "https://github.com/amarnath-vavilala/Coding-Skills-Project"
    },
    {
      title: "Online-Mobile-Shopping-Database",
      description: "Relational database system in MySQL for managing mobile inventory, sales, and customer records.",
      link: "https://github.com/amarnath-vavilala/Online-Mobile-Shopping-Database"
    },
    {
      title: "Online-Food-Ordering-System",
      description: "C++ menu-driven ordering system with arrays, binary search, and merge sort.",
      link: "https://github.com/amarnath-vavilala/Online-Food-Ordering-System"
    },
    {
      title: "Orbit-AI-Travel-Companion",
      description: "AI-powered travel assistant with personalized itineraries, weather, and booking updates.",
      link: "https://github.com/amarnath-vavilala/Orbit-AI-Travel-Companion"
    },
    {
      title: "Simulation-Project",
      description: "C program simulating delivery queue management using data structures.",
      link: "https://github.com/amarnath-vavilala/Simulation-Project"
    },
    {
      title: "SRMS-Project",
      description: "Role-based student management system in C with admin, staff, and guest logins.",
      link: "https://github.com/amarnath-vavilala/SRMS-Project"
    }
  ];

  return (
    <section id="projects" className="projects">
      <h2>Projects</h2>
      <div className="project-grid">
        {projectList.map((project, index) => (
          <div key={index} className="project-card">
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <a href={project.link} target="_blank" rel="noopener noreferrer">
              View Project
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
