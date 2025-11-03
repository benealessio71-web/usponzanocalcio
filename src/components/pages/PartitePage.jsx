import React, { useState, useEffect, useCallback } from "react";
import { Helmet } from "react-helmet-async";
import { useLocation } from "react-router-dom";
import Layout from "../Layout";
import TeamCarousel from "../TeamCarousel";
import MatchesModule from "../MatchesModule";
import ResultsModule from "../ResultsModule";
import TablesModule from "../TablesModule";
import pageTitles from "../../utils/pageTitles";
import useBodyClass from "../../hooks/useBodyClass";

import "../../styles/components/fixtures-header.css";
import "../../styles/components/fixtures-card.css";
import "../../styles/components/matchesmodule.css";

const PartitePage = () => {
  const pageTitle = pageTitles["/partitepage"];
  useBodyClass("win"); // ⬅️ solo "win" per questa pagina
  const [activeTab, setActiveTab] = useState("Fixtures");
  const [selectedTeam, setSelectedTeam] = useState("Prima Squadra");
  const { hash } = useLocation();

  // Mappa nome squadra -> ID (usata nei moduli)
  const teamIds = {
    "Prima Squadra": 13,
    Juniores: 12,
    Allievi: 11,
    Giovanissimi: 9,
  };

  // Scroll helper con offset per sticky header
  const smoothScrollToId = useCallback(
    async (id, { offset = null, retries = 10, delay = 80 } = {}) => {
      const waitFor = async () => {
        for (let i = 0; i < retries; i++) {
          const el = document.getElementById(id);
          if (el) return el;
          await new Promise((r) => setTimeout(r, delay));
        }
        return null;
      };

      const el = await waitFor();
      if (!el) return;

      let headerOffset = offset;
      if (headerOffset == null) {
        const header =
          document.querySelector(".site-header") ||
          document.querySelector(".site-header__nav");
        headerOffset = header ? header.getBoundingClientRect().height : 0;
        headerOffset += 8; // piccolo margine extra
      }

      const top =
        el.getBoundingClientRect().top + window.scrollY - headerOffset;
      window.scrollTo({ top, behavior: "smooth" });
    },
    []
  );

  // Imposta top dei mega menu
  useEffect(() => {
    const setTopValue = () => {
      const navElement = document.querySelector(".site-header__nav");
      const megaMenuElements = document.querySelectorAll(
        ".theme-homepage.has-next-fixture .site-navigation__mega-menu"
      );
      if (navElement && megaMenuElements.length > 0) {
        const navHeight = navElement.offsetHeight;
        megaMenuElements.forEach(
          (megaMenuElement) => (megaMenuElement.style.top = `${navHeight}px`)
        );
      }
    };

    setTopValue();
    window.addEventListener("resize", setTopValue);
    return () => window.removeEventListener("resize", setTopValue);
  }, []);

  // All’arrivo sulla pagina, se c’è #Tables -> attiva tab "Tables"
  useEffect(() => {
    if (hash === "#Tables") setActiveTab("Tables");
  }, [hash]);

  // Scrolla quando il tab attivo è "Tables"
  useEffect(() => {
    if (hash === "#Tables" && activeTab === "Tables") {
      smoothScrollToId("tab-Tables");
    }
  }, [hash, activeTab, smoothScrollToId]);

  const handleTabClick = (tab) => {
    setActiveTab(tab);
  };

  return (
    <Layout pageTitle={pageTitle} isHomePage={false}>
      <Helmet>
        <title>{pageTitle} | US Ponzano Calcio Official Site</title>
      </Helmet>

      <div className="matches-container">
        <div className="matches-module__header">
          <TeamCarousel
            onTeamChange={(teamName) => setSelectedTeam(teamName)}
          />
        </div>

        <div className="matches-module">
          <section className="matches-module__body">
            <div className="matches-module__tabs">
              <div className="tabs">
                <div className="container">
                  <div className="undefined tabs__nav">
                    <div className="tabs__buttons-container">
                      <div
                        className="tabs__buttons"
                        role="tablist"
                        aria-label="Seleziona sezione"
                      >
                        <button
                          id="tab-Fixtures"
                          role="tab"
                          type="button"
                          tabIndex={activeTab === "Fixtures" ? 0 : -1}
                          aria-selected={activeTab === "Fixtures"}
                          className={`tabs__button ${
                            activeTab === "Fixtures"
                              ? "tabs__button--selected"
                              : ""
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
                            activeTab === "Results"
                              ? "tabs__button--selected"
                              : ""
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
                            activeTab === "Tables"
                              ? "tabs__button--selected"
                              : ""
                          }`}
                          onClick={() => handleTabClick("Tables")}
                        >
                          <span className="tabs__button-label">
                            Classifiche
                          </span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {activeTab === "Fixtures" && (
                  <div
                    role="tabpanel"
                    tabIndex={0}
                    aria-labelledby="tab-Fixtures"
                    className="tabs__panel"
                  >
                    <MatchesModule selectedTeamId={teamIds[selectedTeam]} />
                  </div>
                )}

                {activeTab === "Results" && (
                  <div
                    role="tabpanel"
                    tabIndex={0}
                    aria-labelledby="tab-Results"
                    className="tabs__panel"
                  >
                    <ResultsModule selectedTeamId={teamIds[selectedTeam]} />
                  </div>
                )}

                {activeTab === "Tables" && (
                  <div
                    role="tabpanel"
                    tabIndex={0}
                    aria-labelledby="tab-Tables"
                    className="tabs__panel"
                  >
                    <TablesModule selectedTeam={selectedTeam} />
                  </div>
                )}
              </div>
            </div>
          </section>
        </div>
      </div>
    </Layout>
  );
};

export default PartitePage;
