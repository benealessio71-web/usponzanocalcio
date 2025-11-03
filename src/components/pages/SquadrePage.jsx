import React, { useEffect, useMemo, useCallback, useState } from "react";
import { Helmet } from "react-helmet-async";
import { useLocation, useSearchParams } from "react-router-dom";
import Layout from "../Layout";
import TeamCarouselForSquadrePage from "../TeamCarouselForSquadrePage";
import PlayerList from "../PlayerList";
import pageTitles from "../../utils/pageTitles";

// ❗ Sostituisci questi import hashati con un file stabile (es. team-page.css)
import "../../styles/7521.5278e001846eefbccf21.css";
import "../../styles/2387.278f1d4c3954184dd8b1.css";
import "../../styles/components/matchesmodule.css";
/*import "../../styles/8755.2b607a409770fbfa8914.css";*/
import "../../styles/components/team-listing.css";
import "../../styles/components/fixtures-header.css";

const TEAM_KEYS = ["primasquadra", "juniores", "allievi", "giovanissimi"];

const teamIndexMap = {
  primasquadra: 0,
  juniores: 1,
  allievi: 2,
  giovanissimi: 3,
};

const validateTeam = (t) => (TEAM_KEYS.includes(t) ? t : "primasquadra");

const SquadrePage = () => {
  const pageTitle = pageTitles["/squadrepage"];
  const location = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();

  // 💡 Imposta la classe body
  const bodyClass = "win";

  useEffect(() => {
    const prev = document.body.className;
    document.body.className = bodyClass;
    return () => {
      document.body.className = prev;
    };
  }, [bodyClass]);

  // leggo e valido la query ?team
  const teamFromQuery = validateTeam(
    (searchParams.get("team") || "").toLowerCase()
  );

  // stato locale sincronizzato con la query
  const [selectedTeam, setSelectedTeam] = useState(teamFromQuery);
  const activeIndex = useMemo(
    () => teamIndexMap[selectedTeam] ?? 0,
    [selectedTeam]
  );

  // se cambia la query (navigazione/back), aggiorno lo stato
  useEffect(() => {
    const valid = validateTeam((searchParams.get("team") || "").toLowerCase());
    if (valid !== selectedTeam) setSelectedTeam(valid);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.search]);

  // quando cambia la squadra dal carosello, aggiorno sia stato che URL
  const handleTeamChange = useCallback(
    (teamKey) => {
      const valid = validateTeam((teamKey || "").toLowerCase());
      setSelectedTeam(valid);
      setSearchParams({ team: valid }, { replace: false });
    },
    [setSearchParams]
  );

  // ⚠️ Evita JS per posizionare i mega-menu; se proprio serve, incapsula.
  useEffect(() => {
    const setTopValue = () => {
      const navElement = document.querySelector(".site-header__nav");
      const megaMenuElements = document.querySelectorAll(
        ".theme-homepage.has-next-fixture .site-navigation__mega-menu"
      );
      if (navElement && megaMenuElements.length > 0) {
        const navHeight = navElement.offsetHeight;
        megaMenuElements.forEach((el) => {
          el.style.top = `${navHeight}px`;
        });
      }
    };
    setTopValue();
    window.addEventListener("resize", setTopValue);
    return () => window.removeEventListener("resize", setTopValue);
  }, []);

  return (
    <Layout pageTitle={pageTitle} isHomePage={false}>
      <Helmet>
        <title>{pageTitle} | US Ponzano Calcio Official Site</title>
      </Helmet>

      <div className="team-listing-module page-template">
        <TeamCarouselForSquadrePage
          activeIndex={activeIndex}
          onTeamChange={handleTeamChange}
        />

        <PlayerList selectedTeam={selectedTeam} />
      </div>
    </Layout>
  );
};

export default SquadrePage;
