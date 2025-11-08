const Skills = () => {
  const skillCategories = [
    {
      title: 'Frontend',
      skills: ['React', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS'],
      gradient: 'linear-gradient(135deg, #6366f1, #a855f7)',
    },
    {
      title: 'Backend',
      skills: ['Node.js', 'Express', 'Python', 'MySQL'],
      gradient: 'linear-gradient(135deg, #ec4899, #f43f5e)',
    },
    {
      title: 'Tools & Others',
      skills: ['Git', 'Ms office', 'Canva', 'VS Code', 'Docker','Linux'],
      gradient: 'linear-gradient(135deg, #3b82f6, #06b6d4)',
    },
  ];

  const additionalSkills = [
    'Responsive Design',
    'Version Control',
    'Power Bi',
    'Team Collaboration',
  ];

  return (
    <section id="skills" className="section-padding">
      <div className="container">
        <div className="row mb-5">
          <div className="col-12 text-center">
            <h2 className="display-5 fw-bold mb-3">
              <span className="gradient-text">Skills & Technologies</span>
            </h2>
            <div
              className="mx-auto rounded-pill"
              style={{
                width: '80px',
                height: '4px',
                background: 'linear-gradient(90deg, #6366f1, #a855f7)',
              }}
            ></div>
          </div>
        </div>

        <div className="row g-4 mb-5">
          {skillCategories.map((category, index) => (
            <div key={index} className="col-md-6 col-lg-4">
              <div className="glass-card rounded-4 p-4 hover-lift h-100 text-center">
                <div
                  className="rounded-3 mx-auto mb-4 d-flex align-items-center justify-content-center"
                  style={{
                    width: '60px',
                    height: '60px',
                    background: category.gradient,
                    color: 'white',
                    fontSize: '1.5rem',
                    fontWeight: 'bold',
                  }}
                >
                  {category.title[0]}
                </div>
                <h3 className="h5 fw-bold text-dark mb-4">{category.title}</h3>
                <div className="d-flex flex-wrap gap-2 justify-content-center">
                  {category.skills.map((skill, skillIndex) => (
                    <span
                      key={skillIndex}
                      className="badge glass-card-light px-3 py-2"
                      style={{
                        fontSize: '0.75rem',
                        fontWeight: '500',
                        color: '#1a1a1a',
                      }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="row">
          <div className="col-12">
            <div className="glass-card-light rounded-4 p-4">
              <h3 className="h5 fw-bold text-dark mb-4 text-center">
                Additional Expertise
              </h3>
              <div className="d-flex flex-wrap gap-2 justify-content-center">
                {additionalSkills.map((skill, index) => (
                  <span
                    key={index}
                    className="badge glass-card-light px-3 py-2"
                    style={{
                      fontSize: '0.75rem',
                      fontWeight: '500',
                      color: '#1a1a1a',
                    }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
