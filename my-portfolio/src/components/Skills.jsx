function Skills() {
  return (
    <section className="skills" id="skills">
      <div className="max-width">
        <h2 className="title">My skills</h2>
        <div className="skills-content">
          <div className="column left">
            <div className="text">My creative skills & experiences.</div>
            <p>As a creative web developer, I bring a unique blend of technical expertise and artistic flair to the world of web development. With 1 year of experience in the industry, I have crafted captivating online experiences for a diverse range of clients and projects.</p>
          </div>
          <div className="column right">
            <div className="bars">
              <div className="info">
                <span>HTML</span>
                <span>90%</span>
              </div>
              <div className="line html"></div>
            </div>
            <div className="bars">
              <div className="info">
                <span>CSS</span>
                <span>90%</span>
              </div>
              <div className="line css"></div>
            </div>
            <div className="bars">
              <div className="info">
                <span>JavaScript</span>
                <span>80%</span>
              </div>
              <div className="line js"></div>
            </div>
            <div className="bars">
              <div className="info">
                <span>React</span>
                <span>80%</span>
              </div>
              <div className="line react"></div>
            </div>
            <div className="bars">
              <div className="info">
                <span>Vue.js</span>
                <span>50%</span>
              </div>
              <div className="line vue"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Skills;