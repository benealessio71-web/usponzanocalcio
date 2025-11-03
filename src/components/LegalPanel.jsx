import React from "react";
import { Link } from "react-router-dom";

const legalLinks = [
  { label: "Legal", path: "/legal" },
  { label: "Termini e Condizioni", path: "/termini-e-condizioni" },
  { label: "Privacy Policy", path: "/privacy-policy" },
  { label: "Cookie Policy", path: "/cookie-policy" },
  {
    label: "Dichiarazione sulla schiavitù moderna",
    path: "/modern-slavery-statement",
  },
];

const LegalPanel = () => {
  return (
    <div className="legal-panel">
      <div className="container legal-panel__container">
        <div className="legal-panel__legal">
          <div className="footer-links legal-panel__links">
            <nav className="footer-links__nav" aria-label="Link legali">
              <ul className="footer-links__list">
                {legalLinks.map(({ label, path }) => (
                  <li className="footer-links__item" key={path}>
                    <Link className="link" to={path}>
                      <span>{label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
          <div className="legal-panel__copyright">
            © 2024 US Ponzano Calcio. Tutti i diritti riservati. Nessuna parte
            di questo sito potrebbe essere riprodotta senza il nostro permesso
            scritto.
          </div>
        </div>
      </div>
    </div>
  );
};

export default LegalPanel;
