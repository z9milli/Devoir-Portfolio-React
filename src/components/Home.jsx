import "./Home.css";
const Home = () => {
  return (
    <div>
      <main className="accueil">
        <img id="ordi" src="./img/hero-bg.jpg" alt="/" />
        <div className="background">
          <h1>Bonjour, je suis John Doe</h1>
          <h2>Développeur web full stack</h2>

          <button id="home" className="modal-btn modal-trigger">
            En savoir plus
          </button>
        </div>
        <div className="card">
          <div className="card-body">
            <div className="row">
              <section className="col-md-6">
                <h3>A Propos</h3>
                <div className="traits"></div>
                <img id="john" src="./img/john-doe-about.jpg" alt="/" />
                <p>
                  Lorem ipsum dolo sit amet consectetur adipiscing elit. Optio,
                  necessitatibus consectetur tempore perferendis nostrum, ex
                  delectus reiciendis impedit aut iure enim placeat? Natus,
                  neque at?
                </p>
                <p>
                  Lorem ipsum dolo sit amet consectetur adipiscing elit. Optio,
                  necessitatibus consectetur tempore perferendis nostrum, ex
                  delectus reiciendis impedit aut iure enim placeat? Natus,
                  neque at?
                </p>
                <p>
                  Lorem ipsum dolo sit amet consectetur adipiscing elit. Optio,
                  necessitatibus consectetur tempore perferendis nostrum, ex
                  delectus reiciendis impedit aut iure enim placeat? Natus,
                  neque at?
                </p>
              </section>
              <section className="col-md-6">
                <h3>Mes compétences</h3>
                <div className="traits"></div>
                <p>HTML 90%</p>
                <div className="progress">
                  <div
                    className="progress-bar bg-danger"
                    role="progressbar"
                    style={{ width: "90%" }}
                    aria-valuenow="90"
                    aria-valuemin="0"
                    aria-valuemax="100"
                  ></div>
                </div>

                <p>CSS3 80%</p>
                <div className="progress">
                  <div
                    className="progress-bar"
                    role="progressbar"
                    style={{ width: "80%", backgroundColor: "#61dafb" }}
                    aria-valuenow="80"
                    aria-valuemin="0"
                    aria-valuemax="100"
                  ></div>
                </div>

                <p>JAVASCRIPT 70%</p>
                <div className="progress">
                  <div
                    className="progress-bar bg-warning"
                    role="progressbar"
                    style={{ width: "70%" }}
                    aria-valuenow="70"
                    aria-valuemin="0"
                    aria-valuemax="100"
                  ></div>
                </div>

                <p>PHP 60%</p>
                <div className="progress">
                  <div
                    className="progress-bar bg-success"
                    role="progressbar"
                    style={{ width: "60%" }}
                    aria-valuenow="60"
                    aria-valuemin="0"
                    aria-valuemax="100"
                  ></div>
                </div>

                <p>React 50%</p>
                <div className="progress">
                  <div
                    className="progress-bar bg-primary"
                    style={{ width: "50%" }}
                    role="progressbar"
                    aria-valuenow="50"
                    aria-valuemin="0"
                    aria-valuemax="100"
                  ></div>
                </div>
              </section>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Home;
