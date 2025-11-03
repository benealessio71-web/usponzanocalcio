import React, { useEffect } from "react";

const MatchCentreModuleHeadResult = ({
  matchData,
  activeTab,
  setActiveTab,
}) => {
  if (!matchData) {
    return null; // Non renderizzare nulla se matchData è undefined
  }

  // Comportamento aggiunto con useEffect
  useEffect(() => {
    const setTopValue = () => {
      const navElement = document.querySelector(".site-header__nav");
      const megaMenuElements = document.querySelectorAll(
        ".theme-homepage.has-next-fixture .site-navigation__mega-menu"
      );
      if (navElement && megaMenuElements.length > 0) {
        const navHeight = navElement.offsetHeight;
        megaMenuElements.forEach((megaMenuElement) => {
          megaMenuElement.style.top = `${navHeight}px`;
        });
      }
    };

    setTopValue();
    window.addEventListener("resize", setTopValue);
    return () => {
      window.removeEventListener("resize", setTopValue);
    };
  }, []);

  useEffect(() => {
    // Aggiunge la classe per il background color personalizzato
    const tabContainer = document.querySelector(".tabs__buttons-container");
    if (tabContainer) {
      tabContainer.classList.add("custom-tab-bg");
    }

    return () => {
      // Rimuove la classe quando il componente si smonta
      if (tabContainer) {
        tabContainer.classList.remove("custom-tab-bg");
      }
    };
  }, []);

  const matchDate = new Date(matchData.match_date);

  return (
    <div className="match-centre-module__head">
      <div className="match-centre-module__tabs">
        <div className="tabs__buttons-container">
          <div className="tabs__buttons">
            <button
              className={`tabs__button ${
                activeTab === "info" ? "tabs__button--selected" : ""
              }`}
              onClick={() => setActiveTab("info")}
            >
              Info
            </button>
            <button
              className={`tabs__button ${
                activeTab === "match-day" ? "tabs__button--selected" : ""
              }`}
              onClick={() => setActiveTab("match-day")}
            >
              Match Day
            </button>
            <button
              className={`tabs__button ${
                activeTab === "report" ? "tabs__button--selected" : ""
              }`}
              onClick={() => setActiveTab("report")}
            >
              Report
            </button>
          </div>
        </div>
      </div>
      <div className="match-centre-module__details">
        <div className="match-centre-module__date">
          {matchDate.toLocaleDateString("it-IT", {
            weekday: "short",
            day: "numeric",
            month: "short",
            year: "numeric",
          })}
        </div>
        <div className="match-centre-module__venue">
          <svg aria-hidden="true">
            <title>Luogo</title>
            <use href="/spritemap.svg#sprite-location"></use>
          </svg>
          {matchData.stadium}
        </div>
      </div>
    </div>
  );
};

export default MatchCentreModuleHeadResult;
