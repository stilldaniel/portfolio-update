function About() {
  return (
    <section className="about" id="about">
      <div className="max-width">
        <h2 className="title">About me</h2>
        <div className="about-content">
          <div className="column left">
            <img src="assets/Images/Profile-img.jpg" alt="Profile" />
          </div>
          <div className="column right">
            <div className="text">I'm Daniel and I'm a <span className="typing-2"></span></div>
            <p>Hi, I'm a passionate programmer and web developer with expertise in front-end. With a strong eye for design and a commitment to creating seamless user experiences, I specialize in crafting visually appealing and functional websites. Let's bring your ideas to life together!</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;