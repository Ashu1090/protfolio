const Contact = () => {
  const socialLinks = [
    {
      name: 'GitHub',
      icon: 'bi bi-github',
      url: '#',
    },
    {
      name: 'LinkedIn',
      icon: 'bi bi-linkedin',
      url: '#',
    },
    {
      name: 'Twitter',
      icon: 'bi bi-twitter-x',
      url: '#',
    },
    {
      name: 'Instagram',
      icon: 'bi bi-instagram',
      url: '#',
    },
    {
      name: 'Email',
      icon: 'bi bi-envelope',
      url: 'mailto:your.email@example.com',
    },
  ];

  return (
    <section id="contact" className="section-padding">
      <div className="container">
        <div className="row mb-5">
          <div className="col-12 text-center">
            <h2 className="display-5 fw-bold mb-3">
              <span className="gradient-text">Get In Touch</span>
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
              I'm always open to discussing new projects, creative ideas, or opportunities to be part of your visions.
            </p>
          </div>
        </div>

        <div className="row g-4">
          <div className="col-md-6">
            <div className="glass-card rounded-4 p-4 h-100">
              <h3 className="h5 fw-bold text-dark mb-4">Send a Message</h3>
              <form>
                <div className="mb-3">
                  <input
                    type="text"
                    className="form-control glass-card-light border-0"
                    placeholder="Your Name"
                    style={{ padding: '12px' }}
                  />
                </div>
                <div className="mb-3">
                  <input
                    type="email"
                    className="form-control glass-card-light border-0"
                    placeholder="Your Email"
                    style={{ padding: '12px' }}
                  />
                </div>
                <div className="mb-3">
                  <textarea
                    className="form-control glass-card-light border-0"
                    rows="5"
                    placeholder="Your Message"
                    style={{ padding: '12px' }}
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="btn btn-primary w-100 rounded-pill py-2"
                  style={{
                    background: 'linear-gradient(135deg, #6366f1 0%, #a855f7 100%)',
                    border: 'none',
                  }}
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>

          <div className="col-md-6">
            <div className="d-flex flex-column gap-3">
              <div className="glass-card rounded-4 p-4 hover-lift">
                <h3 className="h5 fw-bold text-dark mb-4">Contact Information</h3>
                <div className="d-flex flex-column gap-3">
                  <div className="d-flex align-items-center">
                    <div
                      className="rounded-circle d-flex align-items-center justify-content-center me-3"
                      style={{
                        width: '36px',
                        height: '36px',
                        background: 'linear-gradient(135deg, #6366f1, #a855f7)',
                        color: 'white',
                        flexShrink: 0,
                      }}
                    >
                      <i className="bi bi-envelope"></i>
                    </div>
                    <div>
                      <p className="small text-muted mb-0">Email</p>
                      <p className="mb-0 fw-medium">your.email@example.com</p>
                    </div>
                  </div>
                  <div className="d-flex align-items-center">
                    <div
                      className="rounded-circle d-flex align-items-center justify-content-center me-3"
                      style={{
                        width: '36px',
                        height: '36px',
                        background: 'linear-gradient(135deg, #ec4899, #f43f5e)',
                        color: 'white',
                        flexShrink: 0,
                      }}
                    >
                      <i className="bi bi-telephone"></i>
                    </div>
                    <div>
                      <p className="small text-muted mb-0">Phone</p>
                      <p className="mb-0 fw-medium">+1 (555) 123-4567</p>
                    </div>
                  </div>
                  <div className="d-flex align-items-center">
                    <div
                      className="rounded-circle d-flex align-items-center justify-content-center me-3"
                      style={{
                        width: '36px',
                        height: '36px',
                        background: 'linear-gradient(135deg, #3b82f6, #06b6d4)',
                        color: 'white',
                        flexShrink: 0,
                      }}
                    >
                      <i className="bi bi-geo-alt"></i>
                    </div>
                    <div>
                      <p className="small text-muted mb-0">Location</p>
                      <p className="mb-0 fw-medium">Your City, Country</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="glass-card rounded-4 p-4">
                <h3 className="h5 fw-bold text-dark mb-4">Follow Me</h3>
                <div className="d-flex flex-wrap gap-2">
                  {socialLinks.map((social, index) => (
                    <a
                      key={index}
                      href={social.url}
                      className="glass-card-light rounded-circle d-flex align-items-center justify-content-center text-decoration-none"
                      style={{
                        width: '36px',
                        height: '36px',
                        color: '#1a1a1a',
                        transition: 'all 0.3s ease',
                      }}
                      onMouseEnter={(e) => {
                        e.target.style.transform = 'scale(1.1)';
                        e.target.style.color = '#6366f1';
                      }}
                      onMouseLeave={(e) => {
                        e.target.style.transform = 'scale(1)';
                        e.target.style.color = '#1a1a1a';
                      }}
                      aria-label={social.name}
                      title={social.name}
                    >
                      <i className={social.icon}></i>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <footer className="text-center mt-5 pt-4 text-muted">
          <p>© 2024 Portfolio. All rights reserved.</p>
        </footer>
      </div>
    </section>
  );
};

export default Contact;
