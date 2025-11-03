import React, { Suspense, lazy } from "react";
import { Routes, Route } from "react-router-dom";
import PageLoader from "./components/PageLoader";

const NewsPage = lazy(() => import("./components/pages/NewsPage"));
const PlayPage = lazy(() => import("./components/pages/PlayPage"));
const GuardaAscoltaPage = lazy(() =>
  import("./components/pages/GuardaAscoltaPage")
);
const VideoPage = lazy(() => import("./components/pages/VideoPage"));
const SquadrePage = lazy(() => import("./components/pages/SquadrePage"));
const EventiPage = lazy(() => import("./components/pages/EventiPage"));
const EventiProssimiPage = lazy(() =>
  import("./components/pages/EventiProssimiPage")
);
const EventiOspitatiPage = lazy(() =>
  import("./components/pages/EventiOspitatiPage")
);
const PartitePage = lazy(() => import("./components/pages/PartitePage"));
const SocietaPage = lazy(() => import("./components/pages/SocietaPage"));
const StoriaPage = lazy(() => import("./components/pages/StoriaPage"));
const OrganigrammaPage = lazy(() =>
  import("./components/pages/OrganigrammaPage")
);
const PartnersPage = lazy(() => import("./components/pages/PartnersPage"));
const StadioPage = lazy(() => import("./components/pages/StadioPage"));
const ArrivareStadioPage = lazy(() =>
  import("./components/pages/ArrivareStadioPage")
);
const ClassifichePage = lazy(() =>
  import("./components/pages/ClassifichePage")
);
const MatchPage = lazy(() => import("./components/pages/MatchPage"));
const MatchResultPage = lazy(() =>
  import("./components/pages/MatchResultPage")
);
const MatchdayPage = lazy(() => import("./components/pages/MatchdayPage"));
const LatestNews = lazy(() => import("./components/pages/LatestNews"));
const LegalPage = lazy(() => import("./components/pages/LegalPage"));

function AppRoutes() {
  return (
    <Suspense fallback={<PageLoader message="Caricamento della pagina..." />}>
      <Routes>
        <Route path="/newspage" element={<NewsPage pageTitle="News" />} />
        <Route path="/playpage" element={<PlayPage pageTitle="PlayPage" />} />
        <Route
          path="/guardaeascoltapage"
          element={<GuardaAscoltaPage pageTitle="GuardaAscoltaPage" />}
        />
        <Route
          path="/allvideopage"
          element={<VideoPage pageTitle="VideoPage" />}
        />
        <Route
          path="/eventipage"
          element={<EventiPage pageTitle="EventiPage" />}
        />
        <Route
          path="/nexteventpage"
          element={<EventiProssimiPage pageTitle="EventiProssimiPage" />}
        />
        <Route
          path="/eventhospitalpage"
          element={<EventiOspitatiPage pageTitle="EventiOspitatiPage" />}
        />
        <Route
          path="/societapage"
          element={<SocietaPage pageTitle="SocietaPage" />}
        />
        <Route
          path="/organigrammapage"
          element={<OrganigrammaPage pageTitle="OrganigrammaPage" />}
        />
        <Route
          path="/storiapage"
          element={<StoriaPage pageTitle="StoriaPage" />}
        />
        <Route
          path="/partnerspage"
          element={<PartnersPage pageTitle="PartnersPage" />}
        />
        <Route
          path="/stadiospage"
          element={<StadioPage pageTitle="StadioPage" />}
        />
        <Route
          path="/gotostadiospage"
          element={<ArrivareStadioPage pageTitle="ArrivareStadioPage" />}
        />
        <Route
          path="/classifichepage"
          element={<ClassifichePage pageTitle="ClassifichePage" />}
        />
        <Route
          path="/squadrepage"
          element={<SquadrePage pageTitle="SquadrePage" />}
        />
        <Route
          path="/partitepage"
          element={<PartitePage pageTitle="PartitePage" />}
        />
        <Route path="/matchpage" element={<MatchPage />} />
        <Route
          path="/matchresult/:matchId"
          element={<MatchResultPage pageTitle="MatchResultPage" />}
        />
        <Route
          path="/matchdaypage"
          element={<MatchdayPage pageTitle="MatchdayPage" />}
        />
        <Route
          path="/LatestNews"
          element={<LatestNews pageTitle="LatestNews" />}
        />
        <Route path="/legal" element={<LegalPage pageTitle="Legal" />} />
      </Routes>
    </Suspense>
  );
}

export default AppRoutes;
