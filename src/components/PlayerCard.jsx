import React from "react";

const PlayerCard = ({
  number,
  numberbg,
  numberDesktop,
  firstName,
  lastName,
  position,
  flagImageUrl,
  nationality,
  image_url,
  profileUrl,
}) => {
  // Definire la classe CSS in base alla posizione del giocatore
  let playerPositionClass = "";
  if (position === "Portiere") {
    playerPositionClass = "player-card--goalkeeper";
  } else if (position === "Difensore") {
    playerPositionClass = "player-card--defender";
  } else if (position === "Centrocampista") {
    playerPositionClass = "player-card--midfielder";
  } else if (position === "Attaccante") {
    playerPositionClass = "player-card--attacker";
  }

 
  return (
    <div className={`player-card ${playerPositionClass}`}>
      <div className="player-card__inner">
        <div className="player-card__number">
          {number}
          <div className="player-card__number-desktop">{numberDesktop}</div>

          <div className="player-card__nationality-desktop">
            <div className="responsive-image responsive-image--transparent">
              <div className="responsive-image__preload-ref">
                <img
                  className=" blur-up false ls-is-cached lazyloaded "
                  src={`http://localhost:3000${flagImageUrl}`}
                  alt={nationality}
                />
              </div>
            </div>
          </div>
        </div>
        <div className="player-card__number-bg">{numberbg}</div>
        <div className="player-card__details">
          <div className="player-card__name">
            <div className="player-card__first-name">{firstName}</div>
            <div className="player-card__last-name">{lastName}</div>
          </div>
          <div className="player-card__position">
            <div className="player-card__position-general">{position}</div>
          </div>
        </div>

        <div className="player-card__image">
          <img
            className="player-card__profile-image"
            src={`http://localhost:3000${image_url}`}
            alt={`${firstName} ${lastName}`}
          />
        </div>
        <a
          href={profileUrl}
          className="link player-card__link floating-link"
          target="_self"
          rel="noreferrer"
        >
          <span>Visualizza profilo</span>
        </a>
      </div>
    </div>
  );
};

export default PlayerCard;
