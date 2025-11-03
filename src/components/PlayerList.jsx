import React, { useState, useEffect } from "react";
import PlayerCard from "./PlayerCard"; // Importa il componente card del giocatore

const PlayerList = ({ selectedTeam }) => {
  const [playersData, setPlayersData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    setError(null);

    // Chiamata API per ottenere i giocatori per la squadra selezionata
    fetch(`/api/players?team=${encodeURIComponent(selectedTeam)}`)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Errore nel recupero dei dati");
        }
        return response.json();
      })
      .then((data) => {
        if (Array.isArray(data)) {
          setPlayersData(data);
        } else {
          throw new Error("I dati non sono un array");
        }
        setLoading(false);
      })
      .catch((error) => {
        setError(error.message);
        setLoading(false);
      });
  }, [selectedTeam]);

  const positionOrder = [
    "Portiere",
    "Difensore",
    "Centrocampista",
    "Attaccante",
    "Staff Tecnico",
  ];

  const pluralizePosition = (position) => {
    const pluralMap = {
      Portiere: "Portieri",
      Difensore: "Difensori",
      Centrocampista: "Centrocampisti",
      Attaccante: "Attaccanti",
      "Staff Tecnico": "Staff Tecnico",
    };
    return pluralMap[position] || position;
  };

  const groupedPlayers = positionOrder.reduce((acc, position) => {
    const playersInPosition = playersData
      .filter((player) => player.position === position)
      .sort((a, b) => a.last_name.localeCompare(b.last_name)); // Ordina alfabeticamente
    if (playersInPosition.length > 0) {
      acc[position] = playersInPosition;
    }
    return acc;
  }, {});

  if (loading) {
    return <div>Caricamento giocatori...</div>;
  }

  if (error) {
    return <div>Errore: {error}</div>;
  }

  return (
    <section className="player-list">
      {Object.entries(groupedPlayers).map(([position, players]) => (
        <React.Fragment key={position}>
          <h3 className="listing__title">{pluralizePosition(position)}</h3>
          <ul className="listing">
            {players.map((player) => (
              <li className="listing__item" key={player.id}>
                <PlayerCard
                  numberDesktop={player.numberDesktop}
                  numberbg={player.numberbg}
                  firstName={player.first_name}
                  lastName={player.last_name}
                  position={player.position}
                  flagImageUrl={player.flagImageUrl}
                  nationality={player.nationality}
                  image_url={player.image_url}
                  profileUrl={player.profileUrl}
                />
              </li>
            ))}
          </ul>
        </React.Fragment>
      ))}
    </section>
  );
};

export default PlayerList;
