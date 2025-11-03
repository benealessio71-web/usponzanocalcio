import React from "react";

const HeroHeader = () => {
  return (
    <>
      <div className="hero-header hero-header--red hero-header--has-image">
        <div className="hero-header__image">
          <div className="responsive-image responsive-image--transparent">
            <div className="responsive-image__preload-ref">
              <picture>
                <source
                  data-srcset="../../src/immagini/immagini_prova/Esordienti2005torneopostioma-1024x647.jpg"
                  media="(max-width: 600px)"
                  srcSet="../../src/immagini/immagini_prova/Esordienti2005torneopostioma-1024x647.jpg"
                />
                <source
                  data-srcset="../../src/immagini/immagini_prova/Esordienti2005torneopostioma-1024x647.jpg"
                  media="(max-width: 768px)"
                  srcSet="../../src/immagini/immagini_prova/Esordienti2005torneopostioma-1024x647.jpg"
                />
                <source
                  data-srcset="../../src/immagini/immagini_prova/Esordienti2005torneopostioma-1024x647.jpg"
                  media="(max-width: 1176px)"
                  srcSet="../../src/immagini/immagini_prova/Esordienti2005torneopostioma-1024x647.jpg"
                />
                <img
                  src="../../src/immagini/immagini_prova/Esordienti2005torneopostioma-1024x647.jpg"
                  data-src="../../src/immagini/immagini_prova/Esordienti2005torneopostioma-1024x647.jpg"
                  className="blur-up false lazyloaded"
                  alt="CM Southampton Newcstle United Carabao Cup semi final 17 hqvgos"
                />
              </picture>
            </div>
          </div>
        </div>
        <div className="hero-header__content-wrapper">
          <h1 className="hero-header__title">Società</h1>
          <div className="hero-header__description">
            <p> Scopri di più sul Ponzano Calcio</p>
          </div>
        </div>
      </div>
    </>
  );
};

export default HeroHeader;
