import "./Portfolio.css";
const Portfolio = () => {
  return (
    <div>
      <main className="portfolio">
        <img id="banniere" src="./img/banner.jpg" alt="/" />
        <h2>Portfolio</h2>
        <p>Voici quelques-unes de mes réalisation.</p>
        <div className="trait"></div>
        <div className="row">
          <section className="col-md-4">
            <div className="card text-center" style={{ height: "400px" }}>
              <img src="./img/portfolio/fresh-food.jpg" alt="" />
              <div className="cards">
                <h3 className="card-title">Fresh Food</h3>
                <p>Site de vente de poduits frais en ligne</p>
                <button>Voir le site</button>
                <p>Site réalisé avec PHP et MySQL</p>
              </div>
            </div>
          </section>

          <section className="col-md-4">
            <div className="card text-center" style={{ height: "400px" }}>
              <div className="cards">
                <img src="./img/portfolio/restaurant-japonais.jpg" alt="" />
                <h3>Restaurant Akira</h3>
                <p>Site de vente de produits frais en ligne</p>
                <button>Voir le site</button>
                <p>Site réalisé avec WordPress</p>
              </div>
            </div>
          </section>

          <section className="col-md-4">
            <div className="card text-center" style={{ height: "400px" }}>
              <div className="cards">
                <img src="./img/portfolio/espace-bien-etre.jpg" alt="" />
                <h3>Espace bien-être</h3>
                <p>Site de vente frais en ligne</p>
                <button>Voir le site</button>
                <p>Site réalisé avec LARAVEL</p>
              </div>
            </div>
          </section>

          <section className="col-md-4">
            <div className="card text-center" style={{ height: "400px" }}>
              <div className="cards">
                <img src="./img/portfolio/seo.jpg" alt="" />
                <h3>SEO</h3>
                <p>Amélioration du référencement d'un site e-commerce</p>
                <button>Voir le site</button>
                <p>Utilisation des outils SEO</p>
              </div>
            </div>
          </section>

          <section className="col-md-4">
            <div className="card text-center" style={{ height: "400px" }}>
              <div className="cards">
                <img src="./img/portfolio/coder.jpg" alt="" />
                <h3>Création d'une API</h3>
                <p>Création d'une API RESTFULL publique</p>
                <button>Voir le site</button>
                <p>PHP - SYMFONY</p>
              </div>
            </div>
          </section>

          <section className="col-md-4">
            <div className="card text-center" style={{ height: "400px" }}>
              <div className="cards">
                <img src="./img/portfolio/screens.jpg" alt="" />
                <h3>Maquette d'un site web</h3>
                <p>Création du prototype d'un site web</p>
                <button>Voir le site</button>
                <p>Réalisé avec FIGMA</p>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};

export default Portfolio;
