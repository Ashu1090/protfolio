const Hero = () => {
  return (
    <section
      id="home"
      className="min-vh-100 d-flex align-items-center justify-content-center section-padding"
      style={{ paddingTop: '100px' }}
    >
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-8 text-center animate-fade-in">
            <div className="mb-4">
              <div
                className="glass-card rounded-circle mx-auto d-flex align-items-center justify-content-center"
                style={{
                  width: '100px',
                  height: '100px',
                  fontSize: '2.5rem',
                  fontWeight: 'bold',
                }}
              >
                <span className="gradient-text">AS</span>
              </div>
            </div>

            <h1 className="display-4 fw-bold mb-4">
              <span className="gradient-text">Hi, I'm Mohammed Ashiq</span>
              <br />
              <span className="text-dark">A Creative Developer</span>
            </h1>

            <p className="lead text-muted mb-5">
              I craft beautiful and functional web experiences with modern
              technologies and creative design.
            </p>

            <div className="d-flex flex-column flex-sm-row gap-3 justify-content-center">
              <a
                href="#projects"
                className="btn btn-primary btn-lg px-4 py-3 rounded-pill fw-semibold"
                style={{
                  background: 'linear-gradient(135deg, #6366f1 0%, #a855f7 100%)',
                  border: 'none',
                  boxShadow: '0 4px 15px rgba(99, 102, 241, 0.3)',
                }}
              >
                View My Work
              </a>
              <a
                href="#contact"
                className="btn btn-light btn-lg px-4 py-3 rounded-pill fw-semibold glass-card-light"
                style={{ color: '#6366f1' }}
              >
                Get In Touch
              </a>
            </div>

            <div className="mt-5">
              <a href="#about" className="text-muted text-decoration-none">
                <i className="bi bi-arrow-down fs-4"></i>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
