import React, { useState, useEffect, useMemo, useCallback } from "react";
import { Link } from "react-router-dom";
import LazyImage from "./LazyImage";
import "../styles/components/images.css";

// Se LazyImage NON importa già lazysizes, mantieni questi import.
import "lazysizes";
import "lazysizes/plugins/optimumx/ls.optimumx";

const NavBar = () => {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSubMenu, setActiveSubMenu] = useState(null);
  const [isDesktop, setIsDesktop] = useState(
    typeof window !== "undefined"
      ? window.matchMedia("(min-width: 1024px)").matches
      : true
  );

  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);

  const siteLinks = useMemo(
    () => [
      { to: "/newspage", label: "News" },
      { to: "/guardaeascoltapage", label: "Guarda e Ascolta" },
      { to: "/allvideopage", label: "Tutti i Video" },
      { to: "/squadrepage", label: "Squadre" },
      { to: "/partitepage", label: "Partite" },
      { to: "/nexteventpage", label: "Prossimi Eventi" },
      { to: "/eventhospitalpage", label: "Eventi Ospitati dal Ponzano Calcio" },
      { to: "/organigrammapage", label: "Organigramma" },
      { to: "/partnerspage", label: "Partners" },
      { to: "/gotostadiospage", label: "Arrivare allo Stadio" },
    ],
    []
  );

  // Aggiorna breakpoint desktop/mobile
  useEffect(() => {
    const mql = window.matchMedia("(min-width: 1024px)");
    const onChange = (e) => setIsDesktop(e.matches);
    mql.addEventListener?.("change", onChange);
    mql.addListener?.(onChange); // fallback vecchi browser
    setIsDesktop(mql.matches);
    return () => {
      mql.removeEventListener?.("change", onChange);
      mql.removeListener?.(onChange);
    };
  }, []);

  // Classe body per overlay ricerca
  useEffect(() => {
    document.body.classList.toggle("search-overlay-is-showing", isSearchOpen);
    return () => document.body.classList.remove("search-overlay-is-showing");
  }, [isSearchOpen]);

  // Blocca scroll su overlay/menu + stato overlay-is-showing (usato nei tuoi CSS)
  useEffect(() => {
    const open = isMenuOpen || isSearchOpen;
    document.body.classList.toggle("no-scroll", open);
    document.body.classList.toggle("overlay-is-showing", isMenuOpen); // ⬅️ importante per i tuoi CSS
    return () => {
      document.body.classList.remove("no-scroll");
      document.body.classList.remove("overlay-is-showing");
    };
  }, [isMenuOpen, isSearchOpen]);

  // ESC chiude tutto
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") {
        setIsSearchOpen(false);
        setIsMenuOpen(false);
        setActiveSubMenu(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const handleToggleSearch = useCallback(() => {
    setIsSearchOpen((prev) => !prev);
  }, []);
  const closeSearch = useCallback(() => setIsSearchOpen(false), []);

  const handleToggleMenu = useCallback(() => {
    setIsMenuOpen((prev) => !prev);
    setActiveSubMenu(null);
  }, []);
  const closeMenu = useCallback(() => {
    setIsMenuOpen(false);
    setActiveSubMenu(null);
  }, []);

  // Submenu
  const openSubMenuKey = useCallback((key) => setActiveSubMenu(key), []);
  const closeSubMenu = useCallback(() => setActiveSubMenu(null), []);
  const toggleSubMenuKey = useCallback(
    (key) => setActiveSubMenu((prev) => (prev === key ? null : key)),
    []
  );

  // Ricerca
  const handleSearch = (event) => {
    const query = event.target.value.toLowerCase();
    setSearchQuery(query);
    setSearchResults(
      query
        ? siteLinks.filter((l) => l.label.toLowerCase().includes(query))
        : []
    );
  };

  const openGoogleSearch = useCallback(() => {
    const q = searchQuery.trim();
    if (!q) return;
    window.open(
      `https://www.google.com/search?q=${encodeURIComponent(q)}`,
      "_blank",
      "noopener,noreferrer"
    );
  }, [searchQuery]);

  return (
    <header className="site-header">
      <nav
        className="site-header__nav"
        role="navigation"
        aria-label="Navigazione principale"
      >
        {/* Logo */}
        <div className="site-header__logo">
          <Link to="/" title="Home US Ponzano Calcio" aria-label="Home">
            <LazyImage
              src="/immagini/UPC_Logo.avif"
              dataSrc="/immagini/w140px/UPC_Logo.png"
              alt="UPC Logo"
              style={{
                maxWidth: "100%",
                maxHeight: "100%",
                objectFit: "contain",
                display: "block",
              }}
            />
          </Link>
        </div>

        {/* Nav orizzontale (desktop) */}
        <ul
          className={`site-navigation site-header__main-nav ${
            isMenuOpen ? "site-navigation--is-open" : ""
          }`}
        >
          <NavItem to="/newspage" label="News" closeMenu={closeMenu} />

          <NavItemWithSubLinks
            keyId="play"
            to="/playpage"
            label="Ponzano Calcio Play"
            subLinks={[
              { to: "/guardaeascoltapage", label: "Guarda e Ascolta" },
              { to: "/allvideopage", label: "Tutti i Video" },
            ]}
            isActive={activeSubMenu === "play"}
            isDesktop={isDesktop}
            onHoverOpen={() => isDesktop && openSubMenuKey("play")}
            onHoverClose={() => isDesktop && closeSubMenu()}
            onClickParent={() => (isDesktop ? null : toggleSubMenuKey("play"))}
            closeMenu={closeMenu}
          />

          <NavItem to="/squadrepage" label="Squadre" closeMenu={closeMenu} />
          <NavItem to="/partitepage" label="Partite" closeMenu={closeMenu} />

          <NavItemWithSubLinks
            keyId="eventi"
            to="/eventipage"
            label="Eventi"
            subLinks={[
              { to: "/nexteventpage", label: "Prossimi Eventi" },
              {
                to: "/eventhospitalpage",
                label: "Eventi Ospitati dal Ponzano Calcio",
              },
            ]}
            isActive={activeSubMenu === "eventi"}
            isDesktop={isDesktop}
            onHoverOpen={() => isDesktop && openSubMenuKey("eventi")}
            onHoverClose={() => isDesktop && closeSubMenu()}
            onClickParent={() =>
              isDesktop ? null : toggleSubMenuKey("eventi")
            }
            closeMenu={closeMenu}
          />

          <NavItemWithSubLinks
            keyId="societa"
            to="/societapage"
            label="Società"
            subLinks={[
              { to: "/organigrammapage", label: "Organigramma" },
              { to: "/partnerspage", label: "Partners" },
            ]}
            isActive={activeSubMenu === "societa"}
            isDesktop={isDesktop}
            onHoverOpen={() => isDesktop && openSubMenuKey("societa")}
            onHoverClose={() => isDesktop && closeSubMenu()}
            onClickParent={() =>
              isDesktop ? null : toggleSubMenuKey("societa")
            }
            closeMenu={closeMenu}
          />

          <NavItemWithSubLinks
            keyId="stadio"
            to="/stadiospage"
            label="Stadio"
            subLinks={[
              { to: "/gotostadiospage", label: "Arrivare allo Stadio" },
            ]}
            isActive={activeSubMenu === "stadio"}
            isDesktop={isDesktop}
            onHoverOpen={() => isDesktop && openSubMenuKey("stadio")}
            onHoverClose={() => isDesktop && closeSubMenu()}
            onClickParent={() =>
              isDesktop ? null : toggleSubMenuKey("stadio")
            }
            closeMenu={closeMenu}
          />
        </ul>

        {/* Pulsante ricerca */}
        <div
          className={`site-header__search-overlay-toggle ${
            isSearchOpen ? "site-header__search-overlay-toggle--is-active" : ""
          }`}
        >
          <button
            type="button"
            className={`search-toggle ${
              isSearchOpen ? "search-toggle--is-active" : ""
            }`}
            onClick={handleToggleSearch}
            aria-label={isSearchOpen ? "Chiudi ricerca" : "Apri ricerca"}
          >
            <span className="search-button">
              {!isSearchOpen ? (
                <svg aria-hidden="true">
                  <title>Cerca nel sito</title>
                  <use href="/spritemap.svg#search"></use>
                </svg>
              ) : (
                <svg aria-hidden="true">
                  <title>Chiudi</title>
                  <use href="/spritemap.svg#close"></use>
                </svg>
              )}
            </span>
          </button>
        </div>

        {/* Toggle menu */}
        <div className="site-header__toggle">
          <button
            type="button"
            className={`menu-toggle ${
              isMenuOpen ? "menu-toggle--is-active" : ""
            }`}
            onClick={handleToggleMenu}
            aria-label="Apri/chiudi menu"
            aria-expanded={isMenuOpen}
            aria-controls="header-overlay"
          >
            <div className="menu-toggle__inner">
              <span></span>
              <span></span>
              <span></span>
              <span className="sr-only">Menu</span>
            </div>
          </button>
        </div>
      </nav>

      {/* ========= OVERLAY MENU (mobile + desktop) ========= */}
      {isMenuOpen && (
        <div
          id="header-overlay"
          className="overlay site-header__overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Menu di navigazione"
        >
          {/* Bottone chiudi in alto (stesse classi del sito esempio) */}
          <button
            className="overlay__close"
            onClick={closeMenu}
            aria-label="Chiudi Menu"
          >
            <svg aria-hidden="true">
              <title>Chiudi</title>
              <use href="/spritemap.svg#close"></use>
            </svg>
          </button>

          <div className="overlay__content container">
            {/* --- NAV MOBILE (si nasconde >=1176px per i tuoi CSS) --- */}
            <nav
              className="site-header__mobile-nav"
              aria-label="Navigazione mobile"
            >
              <ul className="site-navigation site-header__overlay-nav site-navigation--is-in-overlay">
                <NavItem to="/newspage" label="News" closeMenu={closeMenu} />
                <NavItem
                  to="/playpage"
                  label="Ponzano Calcio Play"
                  closeMenu={closeMenu}
                />
                <NavItem
                  to="/squadrepage"
                  label="Squadre"
                  closeMenu={closeMenu}
                />
                <NavItem
                  to="/partitepage"
                  label="Partite"
                  closeMenu={closeMenu}
                />
                <NavItem
                  to="/eventipage"
                  label="Eventi"
                  closeMenu={closeMenu}
                />
                <NavItem
                  to="/societapage"
                  label="Società"
                  closeMenu={closeMenu}
                />
                <NavItem
                  to="/stadiospage"
                  label="Stadio"
                  closeMenu={closeMenu}
                />
              </ul>
            </nav>

            {/* --- NAV DESKTOP (visibile solo >=1176px per i tuoi CSS) --- */}
            <div className="site-header__overlay-main">
              <nav
                className="expanding-nav expanding-nav--mouse"
                aria-label="Navigazione espansa desktop"
              >
                <div className="expanding-nav__main">
                  <ul>
                    {siteLinks.map((l) => (
                      <li key={l.to}>
                        {/* nel sito esempio alcune voci sono <a><li>…</li></a>; 
                            qui manteniamo <li><Link/></li> che è semanticamente OK e compatibile coi tuoi CSS */}
                        <Link
                          to={l.to}
                          className="react-reveal link expanding-nav__title-link"
                          rel="noreferrer"
                          onClick={closeMenu}
                        >
                          {l.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="expanding-nav__sub-nav-container" />
              </nav>
            </div>
          </div>
        </div>
      )}

      {/* ========= OVERLAY RICERCA ========= */}
      {isSearchOpen && (
        <div
          className="search-overlay site-header__search-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Ricerca nel sito"
        >
          <div className="overlay overlay--club">
            <button
              className="overlay__close"
              onClick={closeSearch}
              aria-label="Chiudi Ricerca"
            >
              <span className="visually-hidden">Chiudi</span>
              <svg aria-hidden="true">
                <title>Chiudi</title>
                <use href="/spritemap.svg#close"></use>
              </svg>
            </button>
            <div className="overlay__content container">
              <section className="search search-overlay__search">
                <form
                  method="GET"
                  className="search__form"
                  onSubmit={(e) => e.preventDefault()}
                  role="search"
                  aria-label="Cerca nel sito"
                >
                  <label htmlFor="search__field" className="visually-hidden">
                    Che cosa stai cercando?
                  </label>
                  <input
                    id="search__field"
                    className="search__field"
                    type="text"
                    placeholder="Che cosa stai cercando?"
                    value={searchQuery}
                    onChange={handleSearch}
                  />
                  <button
                    className="search__submit"
                    type="button"
                    aria-label="Cerca su Google"
                    onClick={openGoogleSearch}
                  >
                    <svg aria-hidden="true">
                      <title>Cerca su Google</title>
                      <use href="/spritemap.svg#search"></use>
                    </svg>
                  </button>
                </form>

                {/* Risultati ricerca interna */}
                <div className="search-results">
                  {searchResults.length > 0 ? (
                    <ul>
                      {searchResults.map((result) => (
                        <li key={result.to}>
                          <Link to={result.to} onClick={closeSearch}>
                            {result.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    searchQuery && (
                      <div>
                        <p>
                          Nessun risultato interno trovato.{" "}
                          <button type="button" onClick={openGoogleSearch}>
                            Cerca su Google
                          </button>
                        </p>
                      </div>
                    )
                  )}
                </div>
              </section>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

// Item semplice
const NavItem = React.memo(({ to, label, closeMenu }) => (
  <li className="site-navigation__item">
    <Link to={to} className="link" onClick={closeMenu}>
      {label}
    </Link>
  </li>
));

// Item con sottomenu
const NavItemWithSubLinks = React.memo(
  ({
    keyId,
    to,
    label,
    subLinks,
    isActive,
    isDesktop,
    onHoverOpen,
    onHoverClose,
    onClickParent,
    closeMenu,
  }) => (
    <li
      className="site-navigation__item site-navigation__item--has-sublinks"
      onMouseEnter={onHoverOpen}
      onMouseLeave={onHoverClose}
    >
      <Link
        to={to}
        className="link"
        onClick={(e) => {
          if (!isDesktop) {
            e.preventDefault();
            onClickParent();
          } else {
            closeMenu();
          }
        }}
        aria-haspopup="true"
        aria-expanded={Boolean(isActive)}
        aria-controls={`submenu-${keyId}`}
      >
        {label}
      </Link>

      {isActive && (
        <div
          id={`submenu-${keyId}`}
          className="site-navigation__mega-menu"
          role="menu"
          aria-label={`Sottomenu ${label}`}
        >
          <nav
            className="expanding-nav expanding-nav--mouse"
            aria-label={label}
          >
            <div className="expanding-nav__main">
              <ul>
                {subLinks.map((subLink, index) => (
                  <li key={index} role="none">
                    <Link
                      role="menuitem"
                      to={subLink.to}
                      className="link expanding-nav__title-link"
                      onClick={closeMenu}
                    >
                      {subLink.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </nav>
        </div>
      )}
    </li>
  )
);

export default NavBar;
