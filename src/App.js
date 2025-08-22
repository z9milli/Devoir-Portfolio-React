import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import Home from "./components/Home";
import Services from "./components/Services";
import Portfolio from "./components/Portfolio";
import Contact from "./components/Contact";
import Mention from "./components/Mention";

function App() {
  return (
    <div className="App">
      <header>
        <p>JOHN DOE</p>
        <nav>
          <Link to="/">Home</Link>
          <Link to="/services">Services</Link>
          <Link to="/portfolio">Portfolio</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/mention">Mentions légales</Link>
        </nav>
      </header>
      <Routes>
        <Route path="/" element={<Home />}></Route>
        <Route path="/services" element={<Services />}></Route>
        <Route path="/portfolio" element={<Portfolio />}></Route>
        <Route path="/contact" element={<Contact />}></Route>
        <Route path="/mention" element={<Mention />}></Route>
      </Routes>
      <footer>
        <section id="perso">
          <h3>John Doe</h3>
          <address>40 rue Laure Diebold</address>
          <address>69009 Lyon, France</address>
          <a href="tel:1020304050">10 20 30 40 50</a>
          <a href="mailto:john.doe@gmail.com">john.doe@gmail.com</a>
          <div id="images">
            <a href="https://github.com/" target="_blank">
              <img src="./img/svg/github.svg" alt="Github" />
            </a>
            <a href="https://twitter.com/" target="_blank">
              <img src="./img/svg/twitter.svg" alt="Twitter" />
            </a>
            <a href="https://linkedin.com/" target="_blank">
              <img src="./img/svg/linkedin.svg" alt="LinkedIn" />
            </a>
          </div>
        </section>

        <section id="utile">
          <h3>Liens utiles</h3>
          <Link to="/">Accueil</Link>
          <Link to="/services">Services</Link>
          <Link to="/portfolio">Portfolio</Link>
          <Link to="/contact">Me contacter</Link>
          <Link to="/mention">Mentions légales</Link>
        </section>

        <section id="realisation">
          <h3>Mes dernières réalisations</h3>
          <Link to="portfolio">Fresh Food</Link>
          <Link to="portfolio">Restaurant Akira</Link>
          <Link to="portfolio">Espace bien-être</Link>
          <Link to="portfolio">SEO</Link>
          <Link to="portfolio">Création d'une API</Link>
          <Link to="portfolio">Maquette d'un site</Link>
        </section>
      </footer>
      <Routes>
        <Route path="portfolio" element={<Portfolio />}></Route>
        <Route path="portfolio" element={<Portfolio />}></Route>
        <Route path="portfolio" element={<Portfolio />}></Route>
        <Route path="portfolio" element={<Portfolio />}></Route>
        <Route path="portfolio" element={<Portfolio />}></Route>
        <Route path="portfolio" element={<Portfolio />}></Route>
      </Routes>
    </div>
  );
}

export default App;
