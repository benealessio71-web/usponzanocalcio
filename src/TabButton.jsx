import React from "react";
const TabButton = ({ id, label, icon, isSelected, onClick }) => (
  <button
    id={id}
    role="tab"
    type="button"
    tabIndex={isSelected ? "0" : "-1"}
    aria-selected={isSelected}
    className={`tabs__button ${isSelected ? "tabs__button--selected" : ""}`}
    onClick={onClick}
  >
    <span className="tabs__button-label">
      {icon}
      <span>{label}</span>
    </span>
  </button>
);
export default TabButton;
