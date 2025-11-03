// src/components/GenericContentBlock.jsx

import React from "react";
import "../styles/5277.d27751e55451bfa6f23a.css";

const GenericContentBlock = ({ title, content }) => {
  return (
    <div data-habitat="C1">
      <section className="generic-content-block generic-content-block--white-red">
        <div className="generic-content-block__title">
          <h2>Il Ponzano Calcio: Una Introduzione</h2>
        </div>
        <div className="generic-content-block__summary">
          <p>La Società Unione Sportiva Calcio Ponzano nasce nel 1965 e attualmente milita nella Prima Categoria Regione Veneto</p>
        </div>
        <div className="generic-content-block__content-wrapper">
          <div>
            <p>
              La Società Unione Sportiva Calcio Ponzano nasce nel 1965 grazie
              alla volontà di un gruppo di amici del paese. Nel 1966 l’U.S.
              Calcio Ponzano disputa il suo primo campionato di Terza Categoria.
              Con grande passione il gruppo di amici segue la squadra nella
              quale, nel corso degli anni, militeranno tanti appassionati
              tutt’ora rimasti in Società con altri ruoli. Gli anni corrono e
              nella stagione sportiva 1980/81 l’U.S. Calcio Ponzano trionfa nel
              campionato di Seconda Categoria.{" "}
            </p>
            <div data-habitat="C1">
              <section className="restricted-width-image">
                <div className="responsive-image">
                  <div className="responsive-image__preload-ref">
                    <picture>
                      <source
                        data-srcset="../src/immagini/w1000px/storia/squadra_storia-ponzano-calcio.avif"
                        media="(max-width: 1500px)"
                        srcSet="../src/immagini/w500px/storia/squadra_storia-ponzano-calcio.avif"
                      ></source>
                      
                      <img
                        className="blur-up false lazyloaded ls-is-cached"
                        src="../src/immagini/w1000px/storia/squadra_storia-ponzano-calcio.avif"
                        media="(max-width: 1500px)"
                        srcSet="../src/immagini/w1000px/storia/squadra_storia-ponzano-calcio.avif"
                        data-src="../src/immagini/w1000px/storia/squadra_storia-ponzano-calcio.avif"
                        alt="Squadra storica"
                      ></img>
                    </picture>
                  </div>
                </div>
              </section>
            </div>
          </div>
        </div>
      </section></div>
  );
};

export default GenericContentBlock;
