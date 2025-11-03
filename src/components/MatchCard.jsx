import React from "react";
import { Link } from "react-router-dom";
import PropTypes from "prop-types";

const MatchCard = ({ match }) => {
  return (
    <div className="fixture-card fixture-card--prematch">
      <div className="fixture-card__header">
        <div className="fixture-card__header__crest">
          <img src={match.logoUrl} alt={match.teamName} />
        </div>
        <div className="fixture-card__header__icon">
          <svg>
            <title>indicator {match.location}</title>
            <use
              xlinkHref={`/assets/media/spritemap.svg#sprite-indicator-${match.location}`}
            ></use>
          </svg>
        </div>
      </div>
      <div className="fixture-card__details">
        <div>
          <div className="fixture-card__details__top-row">
            <div>
              <span className="fixture-card__details__time">{match.time}</span>
              <span className="fixture-card__details__date">{match.date}</span>
            </div>
            <div className="fixture-card__details__aggregate"></div>
          </div>
          <div
            className={`fixture-card__details__teams fixture-card__details__teams--${match.location}`}
          >
            <div className="fixture-card__details__teams__title">
              <h4>{match.homeTeam}</h4>
            </div>
            <div className="fixture-card__details__teams__title">
              <h4>{match.awayTeam}</h4>
            </div>
          </div>
          <p className="fixture-card__details__venue">{match.venue}</p>
        </div>
        <div className="fixture-card__details__info">
          <p className="fixture-card__details__info__competition">
            {match.competition}
          </p>
        </div>
      </div>
      <div className="fixture-card__ctas">
        <div className="fixture-card__ctas__left">
          <Link
            to="/matchpage"
            className="button gtm-cta-click button--outline-dark button--has-label button--has-icon button--animate-icon"
          >
            <div className="button__label">Centro Partite</div>
            <div className="button__icon-end">
              <svg>
                <title>arrow right</title>
                <use xlinkHref="/assets/media/spritemap.svg#sprite-chevron-right"></use>
              </svg>
            </div>
          </Link>
        </div>
        <div className="fixture-card__ctas__right"></div>
      </div>
    </div>
  );
};

MatchCard.propTypes = {
  match: PropTypes.shape({
    logoUrl: PropTypes.string.isRequired,
    teamName: PropTypes.string.isRequired,
    location: PropTypes.string.isRequired,
    time: PropTypes.string.isRequired,
    date: PropTypes.string.isRequired,
    homeTeam: PropTypes.string.isRequired,
    awayTeam: PropTypes.string.isRequired,
    venue: PropTypes.string.isRequired,
    competition: PropTypes.string.isRequired,
  }).isRequired,
};

export default MatchCard;
