import React, { Suspense, lazy, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import PageLoader from "./components/PageLoader";
import PrivateRoute from "./utils/privateRoute";
import { AuthProvider } from "./context/AuthContext"; // ✅ nuovo import

// Componenti lazy
const HomePage = lazy(() => import("./components/pages/HomePage"));
const Login = lazy(() => import("./components/pages/LoginPage"));
const Dashboard = lazy(() => import("./components/pages/Dashboard"));
const CreateCompetition = lazy(() =>
  import("./components/CreateCompetition/CreateCompetition")
);
const UpdateScores = lazy(() => import("./components/pages/UpdateScores"));
const ManageTeams = lazy(() => import("./components/pages/ManageTeams"));
const ManageOpponents = lazy(() =>
  import("./components/pages/ManageOpponents")
);
const ManageInternalTeams = lazy(() =>
  import("./components/pages/ManageInternalTeams")
);
const EditMatches = lazy(() => import("./components/pages/EditMatches"));
const AppRoutes = lazy(() => import("./Routes"));

function App() {
  useEffect(() => {
    const setAppHeight = () => {
      document.documentElement.style.setProperty(
        "--app-height",
        `${window.innerHeight}px`
      );
    };
    setAppHeight();
    window.addEventListener("resize", setAppHeight);
    return () => window.removeEventListener("resize", setAppHeight);
  }, []);

  return (
    <HelmetProvider>
      {/* ✅ Wrappiamo tutta l’app nel provider di autenticazione */}
      <AuthProvider>
        <Router>
          <Suspense fallback={<PageLoader />}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/login" element={<Login />} />

              <Route path="/dashboard" element={<PrivateRoute />}>
                <Route index element={<Dashboard />} />
                <Route
                  path="create-competition"
                  element={<CreateCompetition />}
                />
                <Route path="manage-teams" element={<ManageTeams />} />
                <Route path="manage-opponents" element={<ManageOpponents />} />
                <Route
                  path="manage-internal-teams"
                  element={<ManageInternalTeams />}
                />
                <Route path="update-scores" element={<UpdateScores />} />
                <Route path="edit-matches" element={<EditMatches />} />
              </Route>

              <Route path="/*" element={<AppRoutes />} />
            </Routes>
          </Suspense>
        </Router>
      </AuthProvider>
    </HelmetProvider>
  );
}

export default App;
