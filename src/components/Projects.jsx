export default function Projects() {
  const projectList = [
    {
      title: "Portfolio Website",
      description: "A responsive personal portfolio built with React and Vite.",
      link: "#"
    },
    {
      title: "Future Interns Task",
      description: "Completed internship assignment showcasing full-stack skills.",
      link: "#"
    },
    {
      title: "Sample Project",
      description: "Placeholder project to demonstrate layout.",
      link: "#"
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
            <a href={project.link}>View Project</a>
          </div>
        ))}
      </div>
    </section>
  );
}
