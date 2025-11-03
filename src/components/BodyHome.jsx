import React from "react";
import HomePageSlide from "./HomePageSlide";
import NewsHome from "./NewsHome";
import VideoHome from "./VideoHome";
import FixturesHome from "./FixturesHome";
import TeamNavigationModule from "./TeamNavigationModule";

function BodyHome() {
  return (<>
          <HomePageSlide />
          <NewsHome />
          <VideoHome />
          <FixturesHome />
          <TeamNavigationModule />
        </>
  );
}

export default BodyHome;
