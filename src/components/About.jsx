const About = () => {
  return (
    <section id="about" className="section-padding">
      <div className="container">
        <div className="row mb-5">
          <div className="col-12 text-center">
            <h2 className="display-5 fw-bold mb-3">
              <span className="gradient-text">About Me</span>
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

        <div className="row g-4 align-items-center">
          <div className="col-md-6">
            <div className="glass-card rounded-4 p-4 hover-lift h-100">
              <h3 className="h4 fw-bold text-dark mb-3">Who I Am</h3>
              <p className="text-muted mb-3">
                I'm a passionate web developer who loves creating stunning digital
                experiences. With a keen eye for design and a strong foundation in
                modern web technologies, I bring ideas to life through code.
              </p>
              <p className="text-muted">
                My journey in web development started with curiosity and has evolved
                into a career where I get to solve problems and create beautiful
                solutions every day.
              </p>
            </div>
          </div>

          <div className="col-md-6">
            <div className="d-flex flex-column gap-3">
              <div className="glass-card-light rounded-3 p-4 hover-lift">
                <div className="d-flex align-items-center mb-2">
                  <div
                    className="rounded-circle d-flex align-items-center justify-content-center me-3"
                    style={{
                      width: '40px',
                      height: '40px',
                      background: 'linear-gradient(135deg, #6366f1, #a855f7)',
                      color: 'white',
                      fontSize: '0.875rem',
                      fontWeight: '600',
                      flexShrink: 0,
                    }}
                  >
                    01
                  </div>
                  <h4 className="h5 fw-bold text-dark mb-0">Creative Design</h4>
                </div>
                <p className="text-muted mb-0 ms-5">
                  I focus on creating visually appealing and user-friendly interfaces
                  that provide exceptional user experiences.
                </p>
              </div>

              <div className="glass-card-light rounded-3 p-4 hover-lift">
                <div className="d-flex align-items-center mb-2">
                  <div
                    className="rounded-circle d-flex align-items-center justify-content-center me-3"
                    style={{
                      width: '40px',
                      height: '40px',
                      background: 'linear-gradient(135deg, #ec4899, #f43f5e)',
                      color: 'white',
                      fontSize: '0.875rem',
                      fontWeight: '600',
                      flexShrink: 0,
                    }}
                  >
                    02
                  </div>
                  <h4 className="h5 fw-bold text-dark mb-0">Clean Code</h4>
                </div>
                <p className="text-muted mb-0 ms-5">
                  I write maintainable, scalable, and efficient code following best
                  practices and modern development standards.
                </p>
              </div>

              <div className="glass-card-light rounded-3 p-4 hover-lift">
                <div className="d-flex align-items-center mb-2">
                  <div
                    className="rounded-circle d-flex align-items-center justify-content-center me-3"
                    style={{
                      width: '40px',
                      height: '40px',
                      background: 'linear-gradient(135deg, #3b82f6, #06b6d4)',
                      color: 'white',
                      fontSize: '0.875rem',
                      fontWeight: '600',
                      flexShrink: 0,
                    }}
                  >
                    03
                  </div>
                  <h4 className="h5 fw-bold text-dark mb-0">Continuous Learning</h4>
                </div>
                <p className="text-muted mb-0 ms-5">
                  I stay updated with the latest technologies and trends to deliver
                  cutting-edge solutions.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
