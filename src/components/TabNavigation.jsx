import React from "react";

const TabNavigation = ({ activeTab, handleTabClick }) => {
  return (
    <div className="matches-module__tabs">
      <div className="tabs">
        <div className="container">
          <div className="tabs__nav">
            <div className="tabs__buttons-container">
              <div className="tabs__buttons" role="tablist">
                <button
                  id="tab-Fixtures"
                  role="tab"
                  type="button"
                  tabIndex={activeTab === "Fixtures" ? 0 : -1}
                  aria-selected={activeTab === "Fixtures"}
                  className={`tabs__button ${
                    activeTab === "Fixtures" ? "tabs__button--selected" : ""
                  }`}
                  onClick={() => handleTabClick("Fixtures")}
                >
                  <span className="tabs__button-label">Partite</span>
                </button>
                <button
                  id="tab-Results"
                  role="tab"
                  type="button"
                  tabIndex={activeTab === "Results" ? 0 : -1}
                  aria-selected={activeTab === "Results"}
                  className={`tabs__button ${
                    activeTab === "Results" ? "tabs__button--selected" : ""
                  }`}
                  onClick={() => handleTabClick("Results")}
                >
                  <span className="tabs__button-label">Risultati</span>
                </button>
                <button
                  id="tab-Tables"
                  role="tab"
                  type="button"
                  tabIndex={activeTab === "Tables" ? 0 : -1}
                  aria-selected={activeTab === "Tables"}
                  className={`tabs__button ${
                    activeTab === "Tables" ? "tabs__button--selected" : ""
                  }`}
                  onClick={() => handleTabClick("Tables")}
                >
                  <span className="tabs__button-label">Classifiche</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TabNavigation;
