// DashboardCardGrid.jsx
import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import "../../styles/Dashboard.css";

const DashboardCardGrid = ({ cards }) => {
  if (!cards || !Array.isArray(cards)) return null;

  return (
    <div className="card-container">
      {cards.map((card, index) => (
        <motion.div
          className="card"
          key={index}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: index * 0.1 }}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.98 }}
        >
          <Link to={card.path} className="card-link">
            <div className="card-icon">{card.icon}</div>
            <h3>{card.title}</h3>
            <p>{card.description}</p>
          </Link>
        </motion.div>
      ))}
    </div>
  );
};

export default DashboardCardGrid;
