import React from "react";
import "../styles/components/contentcard.css";

const SpectatorBehaviour = () => {
  return (
    <>
      <div className="content-card content-card--clamp content-card--heading-size-m content-card--text-size-m content-card--text-align-left content-card--bottom-border">
        <div className="content-card__inner">
          <div className="content-card__image-container">
            <div className="content-card__image">
              <div className="responsive-image responsive-image--transparent">
                <div className="responsive-image__preload-ref">
                  <img
                    src="../../src/immagini/immagini_prova/Esordienti2005torneopostioma-1024x647.jpg"
                    data-src="../../src/immagini/immagini_prova/Esordienti2005torneopostioma-1024x647.jpg"
                    className="blur-up false lazyloaded ls-is-cached"
                    alt="CM Southampton Newcstle United Carabao Cup semi final 17 hqvgos"
                  />
                </div>
              </div>
            </div>
          </div>
          <div className="content-card__details">
            <div className="content-card__details-text">
              <h4 className="content-card__super-text"></h4>
              <h3 className="content-card__title">
                Comportamento degli spettatori e politica sanzionatoria
              </h3>
              <div className="content-card__text">
                <div></div>
              </div>
            </div>
            <div className="content-card__more-link">
              Comportamento degli spettatori e politica sanzionatoria
              <svg aria-hidden="true">
                <use href="/spritemap.svg#chevron-right-arrow"></use>
              </svg>
            </div>
          </div>
          <a
            href="/en/ownership-statement"
            draggable="false"
            className="floating-link"
          >
            <span>Comportamento degli spettatori e politica sanzionatoria</span>
          </a>
        </div>
      </div>
    </>
  );
};
export default SpectatorBehaviour;
