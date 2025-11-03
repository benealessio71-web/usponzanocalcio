import React, { useState, useEffect } from "react";
import axios from "axios";
import LeagueTable from "./LeagueTable"; // Assicurati di aggiornare il percorso se necessario
import "../styles/3216.98615717d2e6d775b39c.css";
import "../styles/6719.ea9243c2981aa725d601.css";

const TablesModule = ({ selectedTeam }) => {
  const [leagueTable, setLeagueTable] = useState([]);
  const [competition, setCompetition] = useState("Campionato");
  const [season, setSeason] = useState("2025/26");
  const [isCompetitionDropdownOpen, setIsCompetitionDropdownOpen] =
    useState(false);
  const [isSeasonDropdownOpen, setIsSeasonDropdownOpen] = useState(false);
  const [groupLetter, setGroupLetter] = useState("");

  const teamIdToHighlight = 38900; // ID della tua squadra

  const competitionMap = {
    "2025/26": {
      "Prima Squadra": { Campionato: 27, "Coppa Veneto": 32 },
      Juniores: { Campionato: 23, Torneo: 33 },
      Allievi: { Campionato: 22, Torneo: 34 },
      Giovanissimi: { Campionato: 5, Torneo: 35 },
    },
    "2024/25": {
      "Prima Squadra": { Campionato: 28, "Coppa Veneto": 32 },
      Juniores: { Campionato: 24, Torneo: 33 },
      Allievi: { Campionato: 22, Torneo: 34 },
      Giovanissimi: { Campionato: 5, Torneo: 35 },
    },
  };

  const seasonMap = {
    "2024/25": 1,
    "2023/24": 2,
    "2022/23": 3,
    "2025/26": 4,
  };

  const competitionOptions = {
    "Prima Squadra": ["Campionato", "Coppa Veneto"],
    Juniores: ["Campionato", "Torneo"],
    Allievi: ["Campionato", "Torneo"],
    Giovanissimi: ["Campionato", "Torneo"],
  };

  const teamLogosPath = "http://localhost:3000/loghi";
  const competitionLogosPath = "http://localhost:3000/competitions_logo";

  useEffect(() => {
    const fetchLeagueTable = async () => {
      try {
        const competition_id =
          competitionMap[season]?.[selectedTeam]?.[competition];
        const season_id = seasonMap[season];

        const response = await axios.get(
          "http://localhost:3000/api/standings",
          {
            params: { competition_id: competition_id, season_id: season_id },
          }
        );

        console.log("Dati ricevuti per", season, ":", response.data);

        if (response.data.length > 0) {
          console.log(
            "Primo elemento dei dati ricevuti per 2024/25:",
            response.data[0]
          );
          const groupLetterValue = response.data[0].group_letter || "N/A";
          console.log("Group letter per 2024/25:", groupLetterValue);
          setGroupLetter(groupLetterValue);
        }

        setLeagueTable(response.data);
      } catch (error) {
        console.error("Error fetching league table:", error);
      }
    };

    fetchLeagueTable();
  }, [competition, season, selectedTeam]);

  useEffect(() => {
    const defaultCompetition = competitionOptions[selectedTeam][0];
    setCompetition(defaultCompetition);
  }, [selectedTeam]);

  const handleCompetitionChange = (competition) => {
    setCompetition(competition);
    setIsCompetitionDropdownOpen(false);
  };

  const handleSeasonChange = (season) => {
    setSeason(season);
    setIsSeasonDropdownOpen(false);
  };

  const competitions = competitionOptions[selectedTeam];
  const seasons = ["2025/26", "2024/25", "2023/24", "2022/23"];

  const renderLogo = (competitionLogoUrl) => {
    return (
      <img
        src={`${competitionLogosPath}/${competitionLogoUrl}`}
        alt="Competition Logo"
        className="logo-competition blur-up false ls-is-cached lazyloaded"
        style={{ marginRight: "20px" }} // Aggiunge un margine a destra del logo
      />
    );
  };

  return (
    <div className="league-tables-tab-pannel">
      <div className="container">
        <section className="league-tables league-tables--default">
          <div className="league-tables__filters">
            <div className="dropdown dropdown--default">
              <span
                role="button"
                tabIndex="0"
                aria-haspopup="true"
                aria-expanded={isCompetitionDropdownOpen}
                className="dropdown__button"
                onClick={() =>
                  setIsCompetitionDropdownOpen(!isCompetitionDropdownOpen)
                }
              >
                {competition}
                <svg
                  width="24"
                  height="24"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                >
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M15.6508 4.24075C16.0701 4.60017 16.1187 5.23147 15.7593 5.65079L10.3171 12L15.7593 18.3492C16.1187 18.7685 16.0701 19.3998 15.6508 19.7593C15.2315 20.1187 14.6002 20.0701 14.2407 19.6508L8.24074 12.6508C7.91975 12.2763 7.91975 11.7237 8.24074 11.3492L14.2407 4.34921C14.6002 3.92989 15.2315 3.88132 15.6508 4.24075Z"
                    fill="#ffffff"
                  />
                </svg>
              </span>
              {isCompetitionDropdownOpen && (
                <div className="dropdown__items dropdown__items--open">
                  {competitions.map((comp) => (
                    <div
                      key={comp}
                      role="menuitem"
                      tabIndex="-1"
                      className="dropdown__item"
                      onClick={() => handleCompetitionChange(comp)}
                    >
                      {comp}
                    </div>
                  ))}
                </div>
              )}
            </div>
            <div className="dropdown dropdown--default">
              <span
                role="button"
                tabIndex="0"
                aria-haspopup="true"
                aria-expanded={isSeasonDropdownOpen}
                className="dropdown__button"
                onClick={() => setIsSeasonDropdownOpen(!isSeasonDropdownOpen)}
              >
                {season}
                <svg
                  width="24"
                  height="24"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                >
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M15.6508 4.24075C16.0701 4.60017 16.1187 5.23147 15.7593 5.65079L10.3171 12L15.7593 18.3492C16.1187 18.7685 16.0701 19.3998 15.6508 19.7593C15.2315 20.1187 14.6002 20.0701 14.2407 19.6508L8.24074 12.6508C7.91975 12.2763 7.91975 11.7237 8.24074 11.3492L14.2407 4.34921C14.6002 3.92989 15.2315 3.88132 15.6508 4.24075Z"
                    fill="#ffffff"
                  />
                </svg>
              </span>
              {isSeasonDropdownOpen && (
                <div className="dropdown__items dropdown__items--open">
                  {seasons.map((season) => (
                    <div
                      key={season}
                      role="menuitem"
                      tabIndex="-1"
                      className="dropdown__item"
                      onClick={() => handleSeasonChange(season)}
                    >
                      {season}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
          <div className="league-tables__competitions">
            <div className="league-tables__competition">
              <div className="league-tables__title">
                <h3>{competition}</h3>
                <div className="responsive-image responsive-image--transparent">
                  <div className="responsive-image-logo__preload-ref">
                    {leagueTable.length > 0 &&
                      renderLogo(leagueTable[0].competition_logo_url)}
                    <h2>GIRONE {groupLetter}</h2>
                  </div>
                </div>
              </div>

              <LeagueTable
                leagueTable={leagueTable}
                teamIdToHighlight={teamIdToHighlight}
                teamLogosPath={teamLogosPath}
              />
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default TablesModule;
