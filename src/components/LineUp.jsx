// LineUp.jsx
import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

const LineUp = ({
  matchId,
  homeLogo,
  awayLogo,
  homeTeamId,
  opponentId,
  matchLocation,
}) => {
  const isHomeGame = matchLocation === "C"; // Determina se la tua squadra gioca in casa
  const [players, setPlayers] = useState([]);
  const [events, setEvents] = useState([]);
  const [selectedTeam, setSelectedTeam] = useState(
    isHomeGame ? "home" : "away"
  );

  const handleTeamSelect = (team) => setSelectedTeam(team);

  useEffect(() => {
    let apiUrlPlayers = "";
    let apiUrlEvents = `http://localhost:3000/api/match/${matchId}/events`;

    if (selectedTeam === "home") {
      apiUrlPlayers = `http://localhost:3000/team-players/${matchId}/38900`;
    } else {
      apiUrlPlayers = `http://localhost:3000/opponent-players/${matchId}`;
    }

    // Fetch giocatori
    fetch(apiUrlPlayers)
      .then((response) => response.json())
      .then((data) => setPlayers(Array.isArray(data) ? data : [])) // Fallback se non è un array
      .catch((error) => {
        console.error("Errore nel fetch dei giocatori:", error);
        setPlayers([]); // Imposta players come array vuoto se c'è un errore
      });

    // Fetch eventi partita
    fetch(apiUrlEvents)
      .then((response) => {
        if (!response.ok)
          throw new Error(`HTTP error! status: ${response.status}`);
        return response.json();
      })
      .then((data) => setEvents(data))
      .catch((error) => {
        console.error("Errore nel fetch degli eventi:", error);
        setEvents([]); // Fallback per errori di fetch
      });
  }, [matchId, homeTeamId, selectedTeam]);

  const startingPlayers = players.filter((player) => player.is_starter === 1);
  const substitutePlayers = players.filter((player) => player.is_starter === 0);
  const coach = players.find((player) => player.position === "Coach");

  // Funzione per filtrare gli eventi di un giocatore
  const getPlayerEvents = (lastName) => {
    return events.filter((event) => {
      return (
        event.player_name === lastName || // Filtra se il giocatore è nominato come player_name
        event.player_in_name === lastName || // O se è nominato come giocatore entrante
        event.player_out_name === lastName // O come giocatore uscente
      );
    });
  };

  // Funzione per associare l'icona all'evento
  const renderEventIcon = (eventType) => {
    switch (eventType) {
      case "goal":
        return (
          <svg
            width="800px"
            height="800px"
            viewBox="0 0 64 64"
            xmlns="http://www.w3.org/2000/svg"
            xmlnsXlink="http://www.w3.org/1999/xlink"
            aria-hidden="true"
            role="img"
            preserveAspectRatio="xMidYMid meet"
          >
            <title>goal</title>
            <path
              d="M61.934 31.992c.021-.713.209-10.904-5.822-17.538c-.268-.593-1.539-2.983-5.641-5.904a41.959 41.959 0 0 0-5.775-3.763l-.008-.004C44.432 4.646 39.43 2 33.359 2c-.461 0-.917.027-1.368.058V2.05c-4.629-.101-9.227 1.09-11.998 2.341c-2.458 1.11-5.187 2.971-5.384 3.115C11.205 9.41 4.75 17.051 4.239 21.1c-2.063 2.637-3.787 14.482.004 21.697c2.658 10.027 12.664 15.045 13.46 15.43c.484.309 5.937 3.68 12.636 3.68c.281 0 1.98.094 2.586.094c7.241 0 17.971-5.104 20.217-9.102c6.171-4.514 9.37-16.147 8.792-20.907M17.758 47.055c-2.869-4.641-4.504-10.705-4.854-12.098c.908-1.361 5.387-7.965 7.939-9.952c1.445.266 7.479 1.374 13.17 2.404c.715 1.853 3.852 10.029 4.75 13.185c-.99 1.174-4.879 5.702-8.708 9.248c-4.065.019-10.979-2.326-12.297-2.787M53.824 14.58c-.012.45-.119 2.05-.885 3.887c-1.521-.777-5.344-2.441-10.584-2.722c-.793-1.171-3.777-5.254-8.49-8.086c.645-1.262 1.543-2.801 2.068-3.27c.17-.048.434-.092.836-.092c2.527 0 6.893 1.655 7.273 1.802c.403.213 8.251 4.439 9.782 8.481M11.773 34.012c-3.423-.584-5.458-1.648-6.066-2.008c-1.273-4.617-.248-9.607-.09-10.322c1.256-2.246 4.832-7.971 7.191-9.058c2.445-.499 5.494.121 6.736.424c-.117 1.615-.342 6.127.326 10.862c-2.706 2.178-6.989 8.447-8.097 10.102M31.685 3.53c.768.057 1.895.225 2.667.454c-.77 1.024-1.559 2.542-1.932 3.292c-1.57.257-7.533 1.397-12.211 4.43c-.943-.25-3.791-.917-6.488-.687c.668-1.293 1.666-2.249 1.773-2.347c.371-.266 7.513-5.263 16.191-5.155v.013m19.096 38.093c-1.17-.048-5.678-.305-10.621-1.466c-.947-3.302-4.074-11.444-4.789-13.296a556.586 556.586 0 0 1 6.928-9.654c5.688.312 9.682 2.387 10.455 2.82c3.295 5.299 4.018 10.711 4.117 11.615c-1.75 5.446-5.211 9.113-6.09 9.981M3.655 28.519c.084 1.266.287 2.599.654 3.917a11.738 11.738 0 0 0-.682 2.651a33.039 33.039 0 0 1 .028-6.568m9.644 23.359c1.508-1.453 3.367-2.867 4.088-3.401c1.63.574 8.324 2.837 12.591 2.837c.727.975 3.104 4.028 6.018 6.362c-1.814 1.775-4.434 2.613-4.897 2.752c-8.127.218-16.042-4.35-17.8-8.55m21.463 8.538c.922-.537 1.883-1.244 2.678-2.139c1.297-.179 6.863-1.137 11.893-4.832c.332.036.879.08 1.49.063c-3.018 2.957-10.382 6.26-16.061 6.908m15.424-8.376c1.807-4.708 1.73-8.258 1.641-9.392c.992-.972 4.396-4.599 6.285-10.113c1.018.17 1.68.429 1.994.574c.109.4.291 1.324.188 2.725c-.77 5.043-3.428 12.6-8.084 15.941c-.468.239-1.292.291-2.024.265"
              fill="#000000"
            />
          </svg>
        );
      case "yellow_card":
        return (
          <svg width="20" height="20" viewBox="0 0 20 20">
            <title>yellow card</title>
            <rect
              width="20"
              height="20"
              fill="yellow"
              stroke="black"
              strokeWidth="2"
            />
          </svg>
        );
      case "red_card":
        return (
          <svg width="20" height="20" viewBox="0 0 20 20">
            <title>red card</title>
            <rect
              width="20"
              height="20"
              fill="red"
              stroke="black"
              strokeWidth="2"
            />
          </svg>
        );
      case "substitution":
        return (
          <svg
            height="24px"
            width="30px"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 512 512"
            fill="#000000"
          >
            <g>
              <polygon
                style={{ fill: "#fa0000" }}
                points="503.56,345.616 410.516,241.423 410.516,278.441 156.758,278.441 156.758,412.791 410.516,412.791 410.516,449.809"
              />
              <polygon
                style={{ fill: "#06c609" }}
                points="112.737,99.21 112.737,62.191 8.44,166.385 112.737,270.578 112.737,233.56 366.495,233.56 366.495,99.21"
              />
              <path
                d="M509.855,339.995l-93.044-104.194c-2.333-2.613-6.034-3.511-9.304-2.265c-3.27,1.248-5.432,4.385-5.432,7.886V270h-35.581
        c-4.661,0-8.44,3.778-8.44,8.44s3.779,8.44,8.44,8.44h44.021c4.661,0,8.44-3.778,8.44-8.44v-14.896l73.29,82.072l-73.29,82.072
        v-14.896c0-4.662-3.779-8.44-8.44-8.44H165.197V286.881h167.54c4.661,0,8.44-3.778,8.44-8.44s-3.779-8.44-8.44-8.44H156.758
        c-4.661,0-8.44,3.778-8.44,8.44v134.35c0,4.662,3.779,8.44,8.44,8.44h245.319v28.579c0,3.5,2.161,6.637,5.432,7.886
        c0.98,0.374,1.997,0.554,3.007,0.554c2.359,0,4.664-0.989,6.297-2.819l93.044-104.194
        C512.715,348.035,512.715,343.196,509.855,339.995z"
              />
              <path
                d="M165.197,233.56c0-4.662-3.779-8.44-8.44-8.44h-44.021c-4.661,0-8.44,3.778-8.44,8.44v16.659l-83.916-83.833l83.916-83.833
        v16.659c0,4.662,3.779,8.44,8.44,8.44h245.319v117.471h-167.54c-4.661,0-8.44,3.778-8.44,8.44s3.779,8.44,8.44,8.44h175.979
        c4.661,0,8.44-3.778,8.44-8.44V99.21c0-4.662-3.779-8.44-8.44-8.44H121.176V62.191c0-3.413-2.056-6.489-5.208-7.797
        c-3.153-1.306-6.782-0.586-9.197,1.826L2.474,160.414C0.89,161.997,0,164.145,0,166.385s0.89,4.387,2.474,5.971L106.772,276.55
        c1.615,1.614,3.772,2.469,5.966,2.469c1.088,0,2.185-0.21,3.231-0.643c3.152-1.308,5.208-4.384,5.208-7.797V242h35.581
        C161.418,241.999,165.197,238.22,165.197,233.56z"
              />
            </g>
          </svg>
        );
      default:
        return null;
    }
  };

  // Funzione per rendere gli eventi di un giocatore
  const renderPlayerEvents = (lastName) => {
    const playerEvents = getPlayerEvents(lastName);

    if (playerEvents.length === 0) {
      return null;
    }

    return playerEvents.map((event, index) => {
      let eventClass = "";
      let eventDetails = "";

      switch (event.event_type) {
        case "goal":
          eventClass = "line-up-card__event--goals";
          const extraDetail =
            event.is_own_goal === 1
              ? " (Autogol)"
              : event.is_penalty === 1
              ? " (R)"
              : "";
          eventDetails = `${event.minute}'${extraDetail}`;
          break;
        case "yellow_card":
          eventClass = "line-up-card__event--yellow-card";
          eventDetails = `${event.minute}'`;
          break;
        case "red_card":
          eventClass = "line-up-card__event--red-card";
          eventDetails = `${event.minute}'`;
          break;
        case "substitution":
          eventClass = "line-up-card__event--substitute";
          if (event.player_in_name === lastName) {
            eventDetails = `${event.minute}' ${event.player_out_name}`;
          } else if (event.player_out_name === lastName) {
            eventDetails = `${event.minute}' ${event.player_in_name}`;
          }
          break;
        default:
          break;
      }

      // Render della squadra e delle informazioni in base alla posizione (sinistra o destra)
      const renderTeam = (teamType) => (
        <div
          className={`team-line-ups__team ${
            selectedTeam === teamType ? "selected" : ""
          }`}
        >
          <img
            src={teamType === "home" ? homeLogo : awayLogo}
            alt={`Squadra ${teamType}`}
          />
        </div>
      );

      return (
        <div key={index} className={`line-up-card__event ${eventClass}`}>
          {renderEventIcon(event.event_type)}
          <div>{eventDetails}</div>
        </div>
      );
    });
  };

  const renderPlayerCard = (player, index) => {
    // Evita di renderizzare se il giocatore è un coach
    if (player.position === "Coach") return null;

    return (
      <motion.div
        className="player-line-up__player-card"
        key={index}
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: index * 0.1 }}
      >
        <div className={`line-up-card line-up-card--${player.id}`}>
          <div className="line-up-card__player">
            <div className="line-up-card__player-avatar">
              <div className="line-up-card__shirt-number">
                {player.shirt_number || ""}
              </div>
              {player.image_url ? (
                <div className="responsive-image responsive-image--transparent">
                  <div className="responsive-image__preload-ref">
                    <img
                      src={`http://localhost:3000/players/${player.image_url}`}
                      alt={`${player.player_name} ${player.last_name}`}
                      className="blur-up false ls-is-cached lazyloaded"
                    />
                  </div>
                </div>
              ) : null}
            </div>
            <div className="line-up-card__player-details">
              <div className="line-up-card__first-name">
                {player.player_name}
              </div>
              <div className="line-up-card__second-name">
                {player.last_name}
              </div>
              <div className="line-up-card__position">{player.position}</div>
            </div>
          </div>
          <div className="line-up-card__events">
            <div className="line-up-card__cards-and-goals">
              {renderPlayerEvents(player.last_name)}
            </div>
          </div>
        </div>
      </motion.div>
    );
  };

  return (
    <div role="tabpanel" tabIndex="0" className="tabs__panel">
      <div className="team-line-ups">
        <div className="team-line-ups__teams">
          {isHomeGame ? (
            <>
              <button
                className={`team-line-ups__team ${
                  selectedTeam === "home" ? "selected" : ""
                }`}
                onClick={() => handleTeamSelect("home")}
              >
                <img src={homeLogo} alt="Squadra di casa" />
              </button>
              <div className="team-line-ups__vs-label">vs</div>
              <button
                className={`team-line-ups__team ${
                  selectedTeam === "away" ? "selected" : ""
                }`}
                onClick={() => handleTeamSelect("away")}
              >
                <img src={awayLogo} alt="Squadra avversaria" />
              </button>
            </>
          ) : (
            <>
              <button
                className={`team-line-ups__team ${
                  selectedTeam === "away" ? "selected" : ""
                }`}
                onClick={() => handleTeamSelect("away")}
              >
                <img src={awayLogo} alt="Squadra avversaria" />
              </button>
              <div className="team-line-ups__vs-label">vs</div>
              <button
                className={`team-line-ups__team ${
                  selectedTeam === "home" ? "selected" : ""
                }`}
                onClick={() => handleTeamSelect("home")}
              >
                <img src={homeLogo} alt="Squadra di casa" />
              </button>
            </>
          )}
        </div>

        {players.length > 0 ? (
          <>
            {coach && (
              <div className="player-line-up__details">
                <div className="player-line-up__manager">
                  Allenatore:{" "}
                  <span>
                    {coach.player_name} {coach.last_name}
                  </span>
                </div>
              </div>
            )}

            {/* Titolari */}
            <div className="player-line-up">
              <h3 className="player-line-up__title">11 di Partenza</h3>
              <div className="player-line-up__players">
                {startingPlayers.map(renderPlayerCard)}
              </div>

              {/* Riserve */}
              <h3 className="player-line-up__title">Sostituti</h3>
              <div className="player-line-up__subs">
                {substitutePlayers
                  .filter((player) => player.position !== "Coach")
                  .map(renderPlayerCard)}
              </div>
            </div>
          </>
        ) : (
          <p className="no-players">
            Nessun giocatore trovato per questa partita.
          </p>
        )}
      </div>
    </div>
  );
};

export default LineUp;
