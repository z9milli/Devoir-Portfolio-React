import "./Mention.css";
const Mention = () => {
  return (
    <div>
      <main className="mention">
        <h2>Mentions légales</h2>
        <div className="trait"></div>
        <div className="accordion" id="accordionExample">
          <div className="accordion-item">
            <h2 className="accordion-header" id="headingOne">
              <button
                className="accordion-button"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#collapseOne"
                aria-expanded="true"
                aria-controls="collapseOne"
              >
                Editeur du site
              </button>
            </h2>
            <div
              id="collapseOne"
              className="accordion-collapse collapse show"
              aria-labelledby="headingOne"
              data-bs-parent="#accordionExample"
            >
              <div className="accordion-body">
                <h3>John Doe</h3>
                <img src="./img/svg/map.svg" alt="maps" />
                <adress>40 rue Laure Diebold</adress>
                <img src="./img/svg/geo-alt.svg" alt="geo" />
                <adress>69009 Lyon, France</adress>
                <img src="./img/svg/phone.svg" alt="phone" />
                <a href="tel: 1020304050">10 20 30 40 50</a>
                <img src="./img/svg/envelope-at.svg" alt="email" />
                <a href="mailto:john.doe@gmail.com">john.doe@gmail.com</a>
              </div>
            </div>
          </div>
          <div class="accordion-item">
            <h2 class="accordion-header" id="headingTwo">
              <button
                class="accordion-button collapsed"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#collapseTwo"
                aria-expanded="false"
                aria-controls="collapseTwo"
              >
                Hébergeur
              </button>
            </h2>
            <div
              id="collapseTwo"
              class="accordion-collapse collapse"
              aria-labelledby="headingTwo"
              data-bs-parent="#accordionExample"
            >
              <div class="accordion-body">
                <strong>alwaysdata</strong>
                <address>91 Rue du Faubourg Saint-Honoré, 75008 Paris</address>
                <img src="./img/svg/globe2.svg" alt="" />
                <a href="/">www.alwaysdata.com</a>
              </div>
            </div>
          </div>
          <div class="accordion-item">
            <h2 class="accordion-header" id="headingThree">
              <button
                class="accordion-button collapsed"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#collapseThree"
                aria-expanded="false"
                aria-controls="collapseThree"
              >
                Crédit
              </button>
            </h2>
            <div
              id="collapseThree"
              class="accordion-collapse collapse"
              aria-labelledby="headingThree"
              data-bs-parent="#accordionExample"
            >
              <div class="accordion-body">
                <h3>Crédits</h3>
                <p>
                  Ce site a été réalisé par John Doe, étudiant au
                  <a href="/">Centre Européen de Formation</a>
                </p>
                <p>
                  <i>
                    Les images utilisés sur ce site sont libres de droits et on
                    été obtenues sur le site
                    <a href="https://pixabay.com/fr/">Pixabay</a>
                  </i>
                </p>
                <p>
                  <i>
                    La favicon de ce site a été fournie pas
                    <a href="https://www.flaticon.com/de/kostenlose-icons/john-doe">
                      John doe Icons erstellt von Freepik - Flaticon
                    </a>
                  </i>
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Mention;
