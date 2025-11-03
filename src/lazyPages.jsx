import { lazy } from "react";

export const HomePage = lazy(() => import("./components/pages/HomePage"));
export const NewsPage = lazy(() => import("./components/pages/NewsPage"));
export const PlayPage = lazy(() => import("./components/pages/PlayPage"));
export const GuardaAscoltaPage = lazy(() =>
  import("./components/pages/GuardaAscoltaPage")
);
export const VideoPage = lazy(() => import("./components/pages/VideoPage"));
export const SquadrePage = lazy(() => import("./components/pages/SquadrePage"));
export const EventiPage = lazy(() => import("./components/pages/EventiPage"));
export const EventiProssimiPage = lazy(() =>
  import("./components/pages/EventiProssimiPage")
);
export const EventiOspitatiPage = lazy(() =>
  import("./components/pages/EventiOspitatiPage")
);
export const PartitePage = lazy(() => import("./components/pages/PartitePage"));
export const SocietaPage = lazy(() => import("./components/pages/SocietaPage"));
export const StoriaPage = lazy(() => import("./components/pages/StoriaPage"));
export const OrganigrammaPage = lazy(() =>
  import("./components/pages/OrganigrammaPage")
);
export const PartnersPage = lazy(() => import("./components/pages/PartnersPage"));
export const StadioPage = lazy(() => import("./components/pages/StadioPage"));
export const ArrivareStadioPage = lazy(() =>
  import("./components/pages/ArrivareStadioPage")
);
export const ClassifichePage = lazy(() =>
  import("./components/pages/ClassifichePage")
);
export const MatchPage = lazy(() => import("./components/pages/MatchPage"));
export const MatchResultPage = lazy(() =>
  import("./components/pages/MatchResultPage")
);
export const MatchdayPage = lazy(() => import("./components/pages/MatchdayPage"));
export const LatestNews = lazy(() => import("./components/pages/LatestNews"));


// Continua con gli altri lazy import...
