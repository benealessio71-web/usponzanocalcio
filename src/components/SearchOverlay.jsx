import React, { useState } from "react";
import { Link } from "react-router-dom";

const SearchOverlay = ({ isOpen, onClose, siteData }) => {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);

  const handleSearch = (e) => {
    const keyword = e.target.value.toLowerCase();
    setQuery(keyword);

    if (keyword) {
      const filteredResults = siteData.filter((item) =>
        item.title.toLowerCase().includes(keyword)
      );
      setResults(filteredResults);
    } else {
      setResults([]);
    }
  };

  const handleExternalSearch = () => {
    const searchUrl = `https://www.google.com/search?q=${encodeURIComponent(
      query
    )}`;
    window.open(searchUrl, "_blank");
  };

  return (
    isOpen && (
      <div className="search-overlay site-header__search-overlay">
        <div className="overlay overlay--club">
          <button
            className="overlay__close"
            onClick={onClose}
            aria-label="Close Search"
          >
            <span className="visually-hidden">Chiudi</span>
            <svg>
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
              >
                <label htmlFor="search__field">
                  <input
                    id="search__field"
                    className="search__field"
                    type="text"
                    placeholder="Che cosa stai cercando?"
                    value={query}
                    onChange={handleSearch}
                  />
                  <button
                    className="search__submit"
                    type="button"
                    onClick={handleExternalSearch}
                    aria-label="Submit"
                  >
                    <svg>
                      <title>Cerca esternamente</title>
                      <use href="/spritemap.svg#search"></use>
                    </svg>
                  </button>
                </label>
              </form>
              <div className="search-results">
                {results.length > 0 ? (
                  <ul className="results-list">
                    {results.map((item) => (
                      <li key={item.id}>
                        <Link
                          to={item.link}
                          onClick={onClose}
                          className="result-link"
                        >
                          {item.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : (
                  query && (
                    <div className="no-results">
                      <p>
                        Nessun risultato trovato. Prova una ricerca esterna.
                      </p>
                      <button onClick={handleExternalSearch}>
                        Cerca su Google
                      </button>
                    </div>
                  )
                )}
              </div>
            </section>
          </div>
        </div>
      </div>
    )
  );
};

export default SearchOverlay;
