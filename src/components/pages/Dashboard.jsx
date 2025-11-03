// Dashboard.jsx
import React, { useMemo } from "react";
import { Outlet } from "react-router-dom";
import useLogout from "../hooks/useLogout";
import Sidebar from "../Dashboard/Sidebar";
import DashboardCardGrid from "../Dashboard/DashboardCardGrid";
import {
  Trophy,
  SoccerBall,
  ChartBar,
  ChartLineUp,
  ClockClockwise,
} from "phosphor-react";
import "../../styles/Dashboard.css";

const Dashboard = () => {
  const handleLogout = useLogout();

  const dashboardCards = useMemo(
    () => [
      {
        path: "/dashboard/create-competition",
        icon: <Trophy size={32} weight="duotone" />,
        title: "Crea Competizione",
        description: "Aggiungi nuove competizioni con un click.",
      },
      {
        path: "/dashboard/manage-teams",
        icon: <SoccerBall size={32} weight="duotone" />,
        title: "Gestisci Squadre",
        description: "Modifica, aggiungi o rimuovi squadre.",
      },
      {
        path: "/dashboard/update-scores",
        icon: <ChartBar size={32} weight="duotone" />,
        title: "Aggiorna Punteggi",
        description: "Inserisci i risultati e aggiorna i punteggi.",
      },
      {
        path: "/dashboard/view-stats",
        icon: <ChartLineUp size={32} weight="duotone" />,
        title: "Visualizza Statistiche",
        description: "Analizza le statistiche e i dati delle squadre.",
      },
      {
        path: "/dashboard/edit-matches",
        icon: <ClockClockwise size={32} weight="duotone" />,
        title: "Modifica Date e Orari",
        description: "Modifica le date e gli orari delle partite in programma.",
      },
    ],
    []
  );

  return (
    <div className="dashboard-container">
      <Sidebar cards={dashboardCards} onLogout={handleLogout} />

      <main className="main-content">
        <header className="dashboard-header">
          <h1>Benvenuto nella Dashboard</h1>
          <p>
            Accedi rapidamente alle funzioni per gestire i dati del tuo
            database.
          </p>
        </header>

        <DashboardCardGrid cards={dashboardCards} />

        <Outlet />
      </main>
    </div>
  );
};

export default Dashboard;
