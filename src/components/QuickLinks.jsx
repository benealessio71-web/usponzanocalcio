import React from "react";

const QuickLinks = () => {
  return (
    <div className="container  footer__container">
      <div className="footer__quick-links">
          <div className="footer-links ">
            <nav className="footer-links__nav">
              <h3 className="footer-links__title">Aiuto</h3>
              <ul className="footer-links__list">
                <li className="footer-links__item">
                  <a
                    className="link"
                    target="_self"
                    href="https://www.usponzanocalcio.it/it/help-centre"
                    rel="noreferrer"
                  >
                    <span>Centro Aiuto </span>
                  </a>
                </li>
                <li className="footer-links__item">
                  <a
                    className="link"
                    target="_self"
                    href="https://www.usponzanocalcio.it/arrivare-us-ponzano-calcio"
                    rel="noreferrer"
                  >
                    <span>Arrivare al Ponzano Calcio </span>
                  </a>
                </li>
                <li className="footer-links__item">
                  <a
                    className="link"
                    target="_self"
                    href="https://www.usponzanocalcio.it/accessibilita"
                    rel="noreferrer"
                  >
                    <span>Accessibilità </span>
                  </a>
                </li>
                <li className="footer-links__item">
                  <a
                    className="link"
                    target="_self"
                    href="https://www.usponzanocalcio.it/contatti-us-ponzano-calcio"
                    rel="noreferrer"
                  >
                    <span>Contatti </span>
                  </a>
                </li>
              </ul>
            </nav>
          </div>
        </div>
      </div>
  );
};

export default QuickLinks;
