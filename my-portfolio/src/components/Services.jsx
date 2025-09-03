function Services() {
  return (
    <section className="services" id="services">
      <div className="max-width">
        <h2 className="title">My services</h2>
        <div className="serv-content">
          <div className="card">
            <div className="box">
              <i className="fas fa-paint-brush"></i>
              <div className="text">Web Design</div>
              <p>With a keen eye for aesthetics and a deep understanding of user-centered design principles, I have a knack for creating visually stunning and intuitive web designs that captivate users and elevate their online experience.</p>
            </div>
          </div>
          <div className="card">
            <div className="box">
              <i className="fas fa-code"></i>
              <div className="text">Web Development</div>
              <p>With a solid foundation in web development technologies and a knack for problem-solving, I excel in crafting responsive and feature-rich websites. From front-end design, I bring together the best practices in HTML, CSS, JavaScript to deliver seamless user experiences.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Services;