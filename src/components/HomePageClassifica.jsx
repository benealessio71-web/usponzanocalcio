import React, { useState, useMemo, useCallback } from "react";
import { Link, useNavigate } from "react-router-dom";
import SimpleLeagueTable from "./SimpleLeagueTable";

const teamMap = {
  "Prima Squadra": 1,
  U19: 2,
  U17: 3,
  U15: 4,
};

const competitionMap = {
  "Prima Squadra": "Campionato 2^ Categoria",
  U19: "Campionato Under 19 Elite",
  U17: "Campionato Under 17 Regionale",
  U15: "Campionato Under 15",
};

const tabsOrder = ["Prima Squadra", "U19", "U17", "U15"]; // ordine esplicito

const HomePageClassifica = () => {
  const [selectedTeam, setSelectedTeam] = useState("Prima Squadra");
  const [season, setSeason] = useState("2025/26");

  const navigate = useNavigate();

  const selectedTeamId = useMemo(() => teamMap[selectedTeam], [selectedTeam]);
  const selectedCompetition = useMemo(
    () => competitionMap[selectedTeam],
    [selectedTeam]
  );

  const onKeyDownTabs = useCallback(
    (e) => {
      const idx = tabsOrder.indexOf(selectedTeam);
      if (idx === -1) return;

      if (e.key === "ArrowRight") {
        e.preventDefault();
        const next = (idx + 1) % tabsOrder.length;
        setSelectedTeam(tabsOrder[next]);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        const prev = (idx - 1 + tabsOrder.length) % tabsOrder.length;
        setSelectedTeam(tabsOrder[prev]);
      } else if (e.key === "Home") {
        e.preventDefault();
        setSelectedTeam(tabsOrder[0]);
      } else if (e.key === "End") {
        e.preventDefault();
        setSelectedTeam(tabsOrder[tabsOrder.length - 1]);
      }
    },
    [selectedTeam]
  );

  const handleCompleteTableClick = useCallback(
    (e) => {
      // facoltativo: prevenire comportamento default e usare navigate
      e.preventDefault();
      navigate("/partitepage#Tables", { replace: false });
      // Lo scroll automatico verso #Tables avverrà quando la pagina ha renderizzato l'elemento.
      // (Se vuoi smooth scroll garantito, gestiscilo in PartitePage con useEffect su location.hash)
    },
    [navigate]
  );

  return (
    <div className="homepage-carousel__aside homepage-carousel__aside--league-table">
      <div className="homepage-carousel__league-table">
        <div className="homepage-carousel__league-table__tabs">
          <div className="tabs">
            <div className="container">
              <div className="tabs__nav">
                <div className="tabs__buttons-container">
                  <div
                    className="tabs__buttons"
                    role="tablist"
                    aria-label="Seleziona squadra per classifica"
                    onKeyDown={onKeyDownTabs}
                  >
                    {tabsOrder.map((team) => {
                      const selected = selectedTeam === team;
                      return (
                        <button
                          key={team}
                          id={`tab-${team}`}
                          role="tab"
                          type="button"
                          tabIndex={selected ? 0 : -1}
                          aria-selected={selected}
                          aria-controls={`panel-${team}`}
                          className={`tabs__button ${
                            selected ? "tabs__button--selected" : ""
                          }`}
                          onClick={() => setSelectedTeam(team)}
                        >
                          <span className="tabs__button-label">{team}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div
                role="tabpanel"
                id={`panel-${selectedTeam}`}
                tabIndex={0}
                aria-labelledby={`tab-${selectedTeam}`}
                className="tabs__panel"
              >
                <div className="homepage-carousel__league-table__content">
                  <div className="homepage-carousel__league-table__heading">
                    <p className="homepage-carousel__league-table__competition">
                      {selectedCompetition}
                    </p>
                    <div
                      className="homepage-carousel__league-table__markers"
                      aria-hidden="true"
                      title="Punti di riferimento colonna"
                    >
                      <div>
                        <abbr title="Partite giocate">PD</abbr>
                      </div>
                      <div>
                        <abbr title="Differenza reti">GD</abbr>
                      </div>
                      <div>
                        <abbr title="Punti">PTI</abbr>
                      </div>
                    </div>
                  </div>

                  {/* Passo sia nome squadra che id, così SimpleLeagueTable può usare direttamente l'id se preferisce */}
                  <SimpleLeagueTable
                    selectedTeam={selectedTeam}
                    selectedTeamId={selectedTeamId}
                    season={season}
                  />

                  <Link
                    className="link homepage-carousel__league-table__link link--has-icon"
                    to="/partitepage#Tables"
                    onClick={handleCompleteTableClick}
                    aria-label="Vai alla classifica completa"
                  >
                    <span>Classifica Completa</span>
                    <div className="link__icon link__icon--after">
                      <svg aria-hidden="true">
                        <use href="/spritemap.svg#chevron-right-arrow"></use>
                      </svg>
                    </div>
                  </Link>
                </div>
              </div>
            </div>
            {/* /.container */}
          </div>
          {/* /.tabs */}
        </div>
      </div>
    </div>
  );
};

export default HomePageClassifica;
