import React from "react";

const TeamDetails = ({ team, logoSrc, stats }) => {
  return (
    <div
      className={`form-guide__team ${
        team.isHome ? "form-guide--home" : "form-guide--away"
      }`}
    >
      <div className="form-guide-team false">
        <div className="form-guide__wrapper">
          <div className="form-guide-team__details">
            <div className="form-guide-team__name">{team.name}</div>
            <div className="form-guide-team__crest">
              <img src={logoSrc} alt={team.name} />
            </div>
          </div>
          <div className="form-guide-team__stats">
            {stats.map((stat, index) => (
              <div key={index} className="form-guide-team__stat">
                <div className="form-guide-team__stat-value">{stat.value}</div>
                <div className="form-guide-team__stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeamDetails;
