import "./Contact.css";
const Contact = () => {
  return (
    <div>
      <main className="contact">
        <h2>Contact</h2>
        <p id="center">
          Pour me contacter en vue d'un entretien ou d'une futur collaboration,
          merci de remplir le formulaire de contact.
        </p>
        <div className="trait"></div>
        <div className="card">
          <div className="card-body">
            <div className="row">
              <section className="col-md-6">
                <h3>Formulaire de contact</h3>
                <div className="traits"></div>
                <form>
                  <fieldset>
                    <p>
                      <label for="lastname"></label>
                      <input
                        type="text"
                        placeholder="Votre nom"
                        id="lastname"
                        required
                      />
                    </p>
                    <p>
                      <label for="email"></label>
                      <input
                        type="text"
                        placeholder="Votre adresse mail"
                        id="email"
                        required
                      />
                    </p>
                    <p>
                      <label for="phone"></label>
                      <input
                        type="text"
                        placeholder="Votre numéro de téléphone"
                        id="phone"
                        required
                      />
                    </p>
                    <p>
                      <input type="text" placeholder="Sujet" />
                    </p>
                    <p>
                      <textarea
                        name="about"
                        id="about"
                        placeholder="Votre message"
                        cols="65"
                        rows="15"
                      ></textarea>
                    </p>
                    <button>Envoyer</button>
                  </fieldset>
                </form>
              </section>
              <section className="col-md-6">
                <h3>Mes coordonnées</h3>
                <div className="traits"></div>
                <p>John Doe</p>

                <div className="contact-info">
                  <div className="contact-item">
                    <img src="./img/svg/map.svg" alt="maps" />
                    <address>40 rue Laure Diebold</address>
                  </div>
                  <div className="contact-item">
                    <img src="./img/svg/geo-alt.svg" alt="geo" />
                    <address>69009 Lyon, France</address>
                  </div>
                  <div className="contact-item">
                    <img src="./img/svg/phone.svg" alt="phone" />
                    <a href="tel: 1020304050">10 20 30 40 50</a>
                  </div>
                  <div className="contact-item">
                    <img src="./img/svg/envelope-at.svg" alt="email" />
                    <a href="mailto:john.doe@gmail.com">john.doe@gmail.com</a>
                  </div>

                  <div className="map">
                    <img src="./img/maps.png" alt="" />
                  </div>
                </div>
              </section>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Contact;
