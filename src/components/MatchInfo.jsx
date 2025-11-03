import React, { memo, useEffect } from "react";

// ✅ Componente per visualizzare le informazioni della squadra
const TeamInfo = ({ team, className }) => {
  if (!team) return null;

  return (
    <div className={`form-guide__team ${className}`}>
      <div className="form-guide-team">
        <div className="form-guide__wrapper">
          {/* ✅ Dettagli squadra */}
          <div className="form-guide-team__details">
            <div className="form-guide-team__name">
              {team.name?.toUpperCase()}
            </div>
            <div className="form-guide-team__crest">
              <img src={team.logoSrc} alt={team.name} loading="lazy" />
            </div>
          </div>

          {/* ✅ Stato di forma (es: WWDLW) */}
          <div className="form-guide-team__form">
            <div className="matches-form">
              <div className="matches-form__items">
                {team.form &&
                  team.form.split("").map((result, index) => {
                    let resultClass = "";
                    if (result === "W") resultClass = "matches-form__game--w";
                    else if (result === "D")
                      resultClass = "matches-form__game--d";
                    else if (result === "L")
                      resultClass = "matches-form__game--l";

                    return (
                      <div
                        key={index}
                        className={`matches-form__game ${resultClass}`}
                      >
                        <span>{result}</span>
                      </div>
                    );
                  })}
              </div>
            </div>
          </div>

          {/* ✅ Statistiche squadra */}
          <div className="form-guide-team__stats">
            {team.stats &&
              team.stats.map((stat, index) => (
                <div key={index} className="form-guide-team__stat">
                  <div className="form-guide-team__stat-value">
                    {stat.value}
                  </div>
                  <div className="form-guide-team__stat-label">
                    {stat.label}
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// ✅ Componente principale per mostrare le info della partita
const MatchInfo = memo(({ homeTeam, awayTeam }) => {
  useEffect(() => {
    console.log("Home Team:", homeTeam);
    console.log("Away Team:", awayTeam);
  }, [homeTeam, awayTeam]);

  if (!homeTeam || !awayTeam) {
    return <div>Errore: Dati della squadra mancanti.</div>;
  }

  return (
    <div className="form-guide-wrapper">
      <h3 className="form-guide__title">Info Partita</h3>
      <section className="form-guide">
        <TeamInfo team={homeTeam} className="form-guide--home" />
        <TeamInfo team={awayTeam} className="form-guide--away" />
      </section>
    </div>
  );
});

export default MatchInfo;
