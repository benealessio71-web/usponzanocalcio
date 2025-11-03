// src/components/GenericNav.jsx

import React from "react";

const GenericNav = () => {
  return (
    <div className="generic-nav">
      <nav className="generic-nav__links generic-nav__links--closed">
        <ul className="generic-nav__list">
          <li className="generic-nav__list__item">
            <a
              className="generic-nav__links__item generic-nav__links__item--active"
              href="/storiapage"
              target="_self"
              rel="noreferrer"
            >
              Storia
            </a>
          </li>
          <li className="generic-nav__list__item">
            <a
              className="generic-nav__links__item generic-nav__links__item--false"
              href="/ponzanocalcio"
              target="_self"
              rel="noreferrer"
            >
              US Ponzano Calcio
            </a>
          </li>
          <li>
            <a
              className="generic-nav__links__item generic-nav__links__item--false"
              href="/storiapage"
              target="_self"
              rel="noreferrer"
            >
              Primo Giorno
            </a>
          </li>
          <li>
            <a
              className="generic-nav__links__item generic-nav__links__item--false"
              href="/storiapage"
              target="_self"
              rel="noreferrer"
            >
              1980s
            </a>
          </li>
          <li>
            <a
              className="generic-nav__links__item generic-nav__links__item--false"
              href="/storiapage"
              target="_self"
              rel="noreferrer"
            >
              1990s
            </a>
          </li>
          <li>
            <a
              className="generic-nav__links__item generic-nav__links__item--false"
              href="/storiapage"
              target="_self"
              rel="noreferrer"
            >
              2000s
            </a>
          </li>
          <li>
            <a
              className="generic-nav__links__item generic-nav__links__item--false"
              href="/storiapage"
              target="_self"
              rel="noreferrer"
            >
              2010 ad oggi
            </a>
          </li>
          <li>
            <a
              className="generic-nav__links__item generic-nav__links__item--false"
              href="/storiapage"
              target="_self"
              rel="noreferrer"
            >
              Giocatori A-Z
            </a>
          </li>
          {/* Aggiungi altri collegamenti qui */}
        </ul>
      </nav>
    </div>
  );
};

export default GenericNav;
