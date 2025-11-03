// components/CreateCompetition/CreateCompetitionStep1.jsx
import React, { useState, useEffect } from "react";
import "../../styles/CreateCompetition.css";

const CreateCompetitionStep1 = ({ onNextStep }) => {
  const [competitionType, setCompetitionType] = useState("");
  const [macroCategory, setMacroCategory] = useState("");
  const [competitionId, setCompetitionId] = useState("");
  const [subCategory, setSubCategory] = useState("");
  const [competitionName, setCompetitionName] = useState("");
  const [roundType, setRoundType] = useState("2");
  const [winPoints, setWinPoints] = useState("3");
  const [teamsNumber, setTeamsNumber] = useState("");
  const [isProvincial, setIsProvincial] = useState(false);
  const [group, setGroup] = useState("");
  const [seasonId, setSeasonId] = useState("");

  const [seasons, setSeasons] = useState([]);

  // 🔹 Carico stagioni dal DB
  useEffect(() => {
    const fetchSeasons = async () => {
      try {
        const res = await fetch("/api/seasons");
        const data = await res.json();
        setSeasons(data);
      } catch (err) {
        console.error("Errore caricamento stagioni:", err);
      }
    };
    fetchSeasons();
  }, []);

  const competitions = [
    { id: 31, name: "Serie D" },
    { id: 30, name: "Eccellenza" },
    { id: 29, name: "Promozione" },
    { id: 28, name: "Prima Categoria" },
    { id: 27, name: "Seconda Categoria" },
    { id: 26, name: "Terza Categoria" },
    { id: 23, name: "Juniores Under 19 Elite" },
    { id: 24, name: "Juniores Under 19 Regionali" },
    { id: 25, name: "Juniores Under 19 Provinciali" },
    { id: 20, name: "Allievi Under 17 Elite" },
    { id: 21, name: "Allievi Under 17 Regionali" },
    { id: 22, name: "Allievi Under 17 Provinciali" },
    { id: 18, name: "Allievi Under 16 Regionali" },
    { id: 19, name: "Allievi Under 16 Provinciali" },
    { id: 3, name: "Giovanissimi Under 15 Elite" },
    { id: 4, name: "Giovanissimi Under 15 Regionali" },
    { id: 5, name: "Giovanissimi Under 15 Provinciali" },
    { id: 1, name: "Giovanissimi Under 14 Regionali" },
    { id: 2, name: "Giovanissimi Under 14 Provinciali" },
  ];

  const subCategories = {
    "Maschile Dilettanti": [
      "Serie D",
      "Eccellenza",
      "Promozione",
      "Prima Categoria",
      "Seconda Categoria",
      "Terza Categoria",
    ],
    "Maschile Giovanili": {
      Provinciali: [
        "Giovanissimi Under 15 Provinciali",
        "Allievi Under 17 Provinciali",
        "Juniores Under 19 Provinciali",
      ],
      Regionali: [
        "Giovanissimi Under 15 Regionali",
        "Giovanissimi Under 15 Elite",
        "Allievi Under 17 Regionali",
        "Allievi Under 17 Elite",
        "Juniores Under 19 Regionali",
        "Juniores Under 19 Elite",
      ],
    },
  };

  useEffect(() => {
    setSubCategory("");
    setCompetitionName("");
  }, [macroCategory]);

  useEffect(() => {
    setCompetitionName("");
  }, [subCategory]);

  useEffect(() => {
    const selected = competitions.find((comp) => comp.name === subCategory);
    setCompetitionId(selected ? selected.id : "");
  }, [subCategory]);

  const handleNext = () => {
    const formattedGroup = group.replace("Girone ", "");

    const competitionData = {
      competition_id: competitionId,
      competition_name: subCategory,
      season_id: seasonId, // ✅ viene dall’API DB
      region: "Veneto",
      macroCategory,
      roundType,
      winPoints,
      teamsNumber,
      isProvincial,
      province: "Treviso",
      group_letter: formattedGroup,
    };

    const missing = [];
    if (!competitionData.competition_name) missing.push("Competizione");
    if (!competitionData.season_id) missing.push("Stagione");
    if (!competitionData.group_letter) missing.push("Girone");

    if (missing.length > 0) {
      alert(`Compila i campi obbligatori: ${missing.join(", ")}`);
      return;
    }

    onNextStep(competitionData);
  };

  return (
    <div className="create-competition">
      <h2>Creazione Competizione - Step 1</h2>
      <form className="competition-form">
        {/* Tipologia Torneo */}
        <div className="form-group">
          <label htmlFor="competitionType">Tipologia Torneo *</label>
          <select
            id="competitionType"
            value={competitionType}
            onChange={(e) => setCompetitionType(e.target.value)}
          >
            <option value="">-- Seleziona --</option>
            <option value="1">Campionato classico</option>
            <option value="2">Torneo a Gironi + Fase Finale</option>
            <option value="3">Eliminazione diretta</option>
          </select>
        </div>

        {/* Stagione */}
        <div className="form-group">
          <label htmlFor="season">Stagione *</label>
          <select
            id="season"
            value={seasonId}
            onChange={(e) => setSeasonId(e.target.value)}
          >
            <option value="">-- Seleziona Stagione --</option>
            {seasons.map((s) => (
              <option key={s.id_seasons} value={s.id_seasons}>
                {s.anno}
              </option>
            ))}
          </select>
        </div>

        {/* SOLO se ha scelto il tipo di torneo */}
        {competitionType && (
          <>
            <div className="form-group">
              <label htmlFor="macro">Macrocategoria *</label>
              <select
                id="macro"
                value={macroCategory}
                onChange={(e) => setMacroCategory(e.target.value)}
              >
                <option value="">-- Seleziona --</option>
                {Object.keys(subCategories).map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            {/* SubCategory selector */}
            {macroCategory === "Maschile Dilettanti" && (
              <div className="form-group">
                <label>Competizione *</label>
                <select
                  value={subCategory}
                  onChange={(e) => setSubCategory(e.target.value)}
                >
                  <option value="">-- Seleziona --</option>
                  {subCategories["Maschile Dilettanti"].map((sc, idx) => (
                    <option key={idx} value={sc}>
                      {sc}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {macroCategory === "Maschile Giovanili" && (
              <>
                <div className="form-group">
                  <label>Livello *</label>
                  <select
                    value={isProvincial ? "Provinciali" : "Regionali"}
                    onChange={(e) =>
                      setIsProvincial(e.target.value === "Provinciali")
                    }
                  >
                    <option value="">-- Seleziona --</option>
                    <option value="Provinciali">Provinciali</option>
                    <option value="Regionali">Regionali</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Competizione *</label>
                  <select
                    value={subCategory}
                    onChange={(e) => setSubCategory(e.target.value)}
                  >
                    <option value="">-- Seleziona --</option>
                    {subCategories["Maschile Giovanili"][
                      isProvincial ? "Provinciali" : "Regionali"
                    ].map((sc, idx) => (
                      <option key={idx} value={sc}>
                        {sc}
                      </option>
                    ))}
                  </select>
                </div>
              </>
            )}

            {/* Altri campi */}
            <div className="form-group">
              <label>Andata/Ritorno *</label>
              <select
                value={roundType}
                onChange={(e) => setRoundType(e.target.value)}
              >
                <option value="2">Andata e Ritorno</option>
                <option value="1">Solo Andata</option>
              </select>
            </div>

            <div className="form-group">
              <label>Punti per Vittoria *</label>
              <select
                value={winPoints}
                onChange={(e) => setWinPoints(e.target.value)}
              >
                <option value="3">3</option>
                <option value="2">2</option>
              </select>
            </div>

            <div className="form-group">
              <label>Numero di Squadre *</label>
              <input
                type="number"
                min="2"
                value={teamsNumber}
                onChange={(e) => setTeamsNumber(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label>Girone *</label>
              <select value={group} onChange={(e) => setGroup(e.target.value)}>
                <option value="">-- Seleziona --</option>
                <option value="Girone Unico">Girone Unico</option>
                {Array.from({ length: 26 }, (_, i) => {
                  const letter = String.fromCharCode(65 + i);
                  return (
                    <option key={i} value={`Girone ${letter}`}>
                      Girone {letter}
                    </option>
                  );
                })}
              </select>
            </div>
          </>
        )}

        {/* Bottone sempre dentro al form */}
        <button type="button" className="next-button" onClick={handleNext}>
          Avanti
        </button>
      </form>
    </div>
  );
};

export default CreateCompetitionStep1;
