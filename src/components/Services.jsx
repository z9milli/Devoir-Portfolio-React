import "./Services.css";
const Services = () => {
  return (
    <div>
      <main className="services">
        <img id="banniere" src="./img/banner.jpg" alt="/" />
        <h2>Mon offre de services</h2>
        <p>Voici les prestations sur lequelles je peux intervenir</p>
        <div className="trait"></div>
        <div className="row">
          <section className="col-md-4">
            <div className="card text-center" style={{ height: "210px" }}>
              <div className="cards">
                <img id="brush" src="./img/svg/brush.svg" alt="/" />
                <h3>UX Design</h3>
                <p>
                  L'UX Design est une discipline qui consiste à concevoir des
                  produits (site web, applications mobiles, logiciels, objets
                  connectés, etc.) en plaçant l'utilisateur au centre des
                  préoccupations. l'objectif est de rendre l'expérience
                  utilisateur la plus fluide et agréable possible.
                </p>
              </div>
            </div>
          </section>
          <section className="col-md-4">
            <div className="card text-center" style={{ height: "210px" }}>
              <div className="cards">
                <img id="slash" src="/img/svg/code-slash.svg" alt="" />
                <h3>Développement web</h3>
                <p>
                  Le développement de sites web consiste à créer des sites
                  internet en utilisant des langages de programmation (HTML,
                  CSS, JavaScript, PHP, etc.) et des frameworks (Bootstrap,
                  React, Angular, etc.).
                </p>
              </div>
            </div>
          </section>
          <section className="col-md-4">
            <div className="card text-center" style={{ height: "210px" }}>
              <div className="cards">
                <img id="search" src="./img/svg/search.svg" alt="" />
                <h3>Référencement</h3>
                <p>
                  Le référencement naturel (SEO) est une technique qui consite à
                  optimiser un site web pour le faire remonter dans les
                  résultats des moteurs de recherche (Google, Bing, Yahoo,
                  etc.). L'objectif est d'attirer un maximum de visiteurs
                  qualifiés sur le site.
                </p>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};

export default Services;
