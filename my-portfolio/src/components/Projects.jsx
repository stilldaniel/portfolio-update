function Projects() {
  return (
    <section className="projects" id="projects">
      <div className="max-width">
        <h2 className="title">Projects</h2>
        <div className="projects-content">
          <div className="grid">
            <div className="img-grid">
              <div className="project-container ichi">
                <a href="https://minimalism-rho.vercel.app/">
                  <div className="img-container-div">
                    <img src="assets/Images/Furniture-img.jpg" alt="Furniture" />
                  </div>
                  <div className="img-txt">
                    <p>A Simple Furniture Site</p>
                    <span>Couches, Tables, Chairs</span>
                  </div>
                </a>
              </div>
              <div className="project-container ni">
                <a href="https://react-movie-site-red.vercel.app/">
                  <div className="img-container-div">
                    <img src="assets/Images/Movie-img.jpg" alt="Movie" />
                  </div>
                  <div className="img-txt">
                    <p>React Movie Website</p>
                    <span>A Search Only Movie React Site</span>
                  </div>
                </a>
              </div>
              <div className="project-container san">
                <a href="https://manga-reader-xi.vercel.app/">
                  <div className="img-container-div">
                    <img src="assets/Images/Manga-img.jpg" alt="Manga" />
                  </div>
                  <div className="img-txt">
                    <p>Simple Manga Reader</p>
                    <span>due to mangadex policies this can't display properly</span>
                  </div>
                </a>
              </div>
              <div className="project-container yon">
                <a href="https://mammoman.github.io/Amazon-Clone-last/index.html">
                  <div className="img-container-div">
                    <img src="assets/Images/Amazon-img.jpg" alt="Amazon" />
                  </div>
                  <div className="img-txt">
                    <p>Amazon Clone</p>
                    <span>My E-commerce Clone</span>
                  </div>
                </a>
              </div>
              <div className="project-container go">
                <a href="https://my-chat-appv4.vercel.app/">
                  <div className="img-container-div">
                    <img src="assets/Images/Chat-img.jpg" alt="Chat" />
                  </div>
                </a>
                <div className="img-txt">
                  <p>Chat-Rooms - My Chatting App</p>
                  <span>Currently under production but hey could use a little criticism</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Projects;