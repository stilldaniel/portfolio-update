function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="max-width">
        <h2 className="title">Contact me</h2>
        <div className="contact-content">
          <div className="column left">
            <div className="text">Get in Touch</div>
            <p>Feel free to reach out using the contact form below or connect with me on social media. Let's create something amazing together!</p>
            <div className="icons">
              <div className="row">
                <i className="fas fa-user" style={{ color: "#ffff" }}></i>
                <div className="info">
                  <div className="head" style={{ color: "#fff" }}>Name</div>
                  <div className="sub-title" style={{ color: "#fff" }}>Yusuf Daniel</div>
                </div>
              </div>
              <div className="row">
                <i className="fas fa-envelope" style={{ color: "#ecec2b" }}></i>
                <div className="info">
                  <div className="head" style={{ color: "#ecec2b" }}>Email</div>
                  <div className="sub-title" style={{ color: "#ecec2b" }}>
                    <a href="mailto:daniel08seun@gmail.com">daniel08seun@gmail.com</a>
                  </div>
                </div>
              </div>
              <div className="row">
                <i className="fab fa-github" style={{ color: "#727c7f" }}></i>
                <div className="info">
                  <div className="head">
                    <a style={{ color: "#727c7f" }} href="https://github.com/Mammoman">Github</a>
                  </div>
                  <div className="sub-title" style={{ color: "#727c7f" }}>
                    <a href="https://github.com/Mammoman">Mammoman</a>
                  </div>
                </div>
              </div>
              <div className="row">
                <i className="fab fa-linkedin" style={{ color: "#1870b3" }}></i>
                <div className="info">
                  <div className="head">
                    <a style={{ color: "#1870b3" }} href="">Linkedin</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;