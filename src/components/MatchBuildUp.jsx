import React, { useState } from "react";
import PropTypes from "prop-types";
import MatchHeadToHead from "./MatchHeadToHead";

const MatchBuildUp = ({
  matchId,
  images,
  homeTeam,
  awayTeam,
  competitionId,
  seasonId,
  matchDate,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const defaultImage = "http://localhost:3000/images/stadiums/38900.png";

  return (
    <div className="match-centre-module__content">
      <div className="build-up">
        <div className="build-up__layout">
          <section className="build-up__content">
            <div className="build-up__heading">
              <h3 className="title">La Partita</h3>
            </div>

            <div className="build-up-item build-up-item--article">
              <div className="build-up-item__article build-up-item__item">
                <section className="expanding-article">
                  <div className="expanding-article__content">
                    <div className="expanding-article__image">
                      <div className="responsive-image responsive-image--transparent">
                        <div className="responsive-image__preload-ref">
                          <picture>
                            <source
                              media="(max-width: 600px)"
                              srcSet={images?.mobile || defaultImage}
                            />
                            <source
                              media="(max-width: 768px)"
                              srcSet={images?.tablet || defaultImage}
                            />
                            <source
                              media="(max-width: 1176px)"
                              srcSet={images?.desktop || defaultImage}
                            />
                            <img
                              src={images?.full || defaultImage}
                              alt="Immagine della partita"
                              className="blur-up false ls-is-cached lazyloaded"
                            />
                          </picture>
                        </div>
                      </div>
                    </div>
                    <div className="expanding-article__details">
                      <div className="expanding-article__category">
                        <div className="category-link">
                          <a href="/mens-team-news">Prima Squadra</a>
                        </div>
                      </div>
                      <div className="expanding-article__date">
                        <time className="date-label" dateTime={matchDate}>
                          {new Date(matchDate).toLocaleDateString()}
                        </time>
                      </div>
                    </div>
                    <h3 className="expanding-article__title">
                      Sharkey's Sports Bar cheering us on against The Cherries
                    </h3>
                    <p className="summary">
                      Our Regional Partner, Sharkey's Sports Bar is Match
                      Sponsor for our home clash against AFC Bournemouth.
                    </p>
                  </div>

                  <div className="expanding-article__readmore">
                    <a
                      href="#"
                      className="link false"
                      onClick={(e) => {
                        e.preventDefault();
                        setIsExpanded(!isExpanded);
                      }}
                    >
                      <span>
                        {isExpanded ? "vedere meno" : "vedere di più"}
                      </span>
                    </a>
                  </div>
                </section>
              </div>
            </div>
          </section>
        </div>
      </div>

      {/* 🔹 Passiamo i dati aggiornati a MatchHeadToHead */}
      <MatchHeadToHead
        homeTeam={homeTeam}
        awayTeam={awayTeam}
        homeTeamId={homeTeam.id || 0} // ✅ Evita undefined
        awayTeamId={awayTeam.id || 0} // ✅ Evita undefined
        competitionId={competitionId || 0} // ✅ Evita undefined
        seasonId={seasonId || 0} // ✅ Evita undefined
        matchDate={matchDate || "1970-01-01"} // ✅ Evita undefined
      />
    </div>
  );
};

// ✅ Aggiorniamo PropTypes per i nuovi dati
MatchBuildUp.propTypes = {
  matchId: PropTypes.string.isRequired,
  images: PropTypes.shape({
    mobile: PropTypes.string,
    tablet: PropTypes.string,
    desktop: PropTypes.string,
    full: PropTypes.string,
  }),
  homeTeam: PropTypes.object.isRequired,
  awayTeam: PropTypes.object.isRequired,
  competitionId: PropTypes.number.isRequired, // 🔹 Aggiunto
  seasonId: PropTypes.number.isRequired, // 🔹 Aggiunto
  matchDate: PropTypes.string.isRequired, // 🔹 Aggiunto
};

MatchBuildUp.defaultProps = {
  images: {
    mobile: "http://localhost:3000/images/stadiums/38900.png",
    tablet: "http://localhost:3000/images/stadiums/38900.png",
    desktop: "http://localhost:3000/images/stadiums/38900.png",
    full: "http://localhost:3000/images/stadiums/38900.png",
  },
};

export default MatchBuildUp;
