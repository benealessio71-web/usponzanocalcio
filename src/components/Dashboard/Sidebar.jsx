// Sidebar.jsx
import React from "react";
import { Link, useLocation } from "react-router-dom";
import "../../styles/Dashboard.css"; // Manteniamo il CSS attuale

const Sidebar = ({ cards, onLogout }) => {
  const location = useLocation();

  return (
    <aside className="sidebar">
      <h2>Dashboard</h2>
      <nav aria-label="Navigazione dashboard">
        <ul>
          {cards.map((card, index) => (
            <li
              key={index}
              className={location.pathname === card.path ? "active" : ""}
            >
              <Link to={card.path}>{card.title}</Link>
            </li>
          ))}
        </ul>
      </nav>
      <button className="logout-btn" onClick={onLogout} aria-label="Logout">
        Logout
      </button>
    </aside>
  );
};

export default Sidebar;
