const Projects = () => {
  const projects = [
   
    {
      title: 'Lina AI',
      description:
        'A language learning mini Ai model .',
      tech: ['React', 'Python', 'Tailwind CSS', 'Django'],
      gradient: 'linear-gradient(135deg, #ec4899, #f43f5e)',
    },
    {
      title: 'InsightSteam News App',
      description:
        'A beautiful News dashboard with All type of categerized News.',
      tech: ['React', 'API Integration', 'Chart.js'],
      gradient: 'linear-gradient(135deg, #3b82f6, #06b6d4)',
    },
    {
      title: 'Portfolio Website',
      description:
        'A stunning portfolio website with glassmorphism effects and smooth animations.',
      tech: ['React', 'Bootstrap', 'Vite'],
      gradient: 'linear-gradient(135deg, #06b6d4, #3b82f6)',
    },
    {
      title: 'Attendace Tracker',
      description:
        'A full-featured blog platform with markdown support, comments, and user authentication.',
      tech: ['React', 'Node.js', 'MySQL', 'Express'],
      gradient: 'linear-gradient(135deg, #f97316, #ef4444)',
    },
  ];

  return (
    <section id="projects" className="section-padding">
      <div className="container">
        <div className="row mb-5">
          <div className="col-12 text-center">
            <h2 className="display-5 fw-bold mb-3">
              <span className="gradient-text">Featured Projects</span>
            </h2>
            <div
              className="mx-auto rounded-pill mb-3"
              style={{
                width: '80px',
                height: '4px',
                background: 'linear-gradient(90deg, #6366f1, #a855f7)',
              }}
            ></div>
            <p className="text-muted">
              Here are some of my recent projects that showcase my skills and creativity.
            </p>
          </div>
        </div>

        <div className="row g-4">
          {projects.map((project, index) => (
            <div key={index} className="col-md-6 col-lg-4">
              <div className="glass-card-light rounded-4 p-4 hover-lift h-100 d-flex flex-column">
                <div
                  className="rounded-3 mb-4 d-flex align-items-center justify-content-center"
                  style={{
                    height: '160px',
                    background: project.gradient,
                    color: 'white',
                    fontSize: '2.5rem',
                    fontWeight: 'bold',
                  }}
                >
                  {project.title[0]}
                </div>
                <h3 className="h5 fw-bold text-dark mb-3">{project.title}</h3>
                <p className="text-muted mb-3 flex-grow-1">{project.description}</p>
                <div className="d-flex flex-wrap gap-2 mb-3">
                  {project.tech.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="badge glass-card-light px-2 py-1"
                      style={{
                        fontSize: '0.7rem',
                        fontWeight: '500',
                        color: '#6366f1',
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="d-flex gap-3">
                  <a
                    href="https://github.com/Ashu1090"
                    className="text-decoration-none fw-medium"
                    style={{ color: '#6366f1' }}
                  >
                    Live Demo <i className="bi bi-arrow-right"></i>
                  </a>
                  <a
                    href="https://github.com/Ashu1090"
                    className="text-decoration-none fw-medium text-muted"
                  >
                    View Code <i className="bi bi-arrow-right"></i>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
