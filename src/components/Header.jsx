import React, { useState, useRef } from "react";
import PropTypes from "prop-types";
import { AiOutlineUser, AiOutlineDown } from "react-icons/ai";
import { createPortal } from "react-dom";
import "../styles/components/header.css";

const BannerLink = ({ to, href, title, className, label }) => {
  if (to) {
    return (
      <li>
        <a href={to} className={className} title={title}>
          {label}
        </a>
      </li>
    );
  }
  if (href) {
    return (
      <li>
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={className}
          title={title}
        >
          {label}
        </a>
      </li>
    );
  }
  return null;
};

const Header = ({ isHomePage, onLoginClick, onLogout, user }) => {
  const [showDropdown, setShowDropdown] = useState(false);
  const userButtonRef = useRef(null);

  // calcolo posizione dropdown
  const [dropdownPos, setDropdownPos] = useState({ top: 0, left: 0 });

  const toggleDropdown = () => {
    if (!showDropdown && userButtonRef.current) {
      const rect = userButtonRef.current.getBoundingClientRect();
      setDropdownPos({
        top: rect.bottom + window.scrollY,
        left: rect.left + window.scrollX,
      });
    }
    setShowDropdown(!showDropdown);
  };

  return (
    <div className="site-banner site-header__site-banner">
      <div className="container">
        <div className="site-banner__content">
          <ul className="site-banner__for">
            <BannerLink
              to="/"
              title="Home"
              className={
                isHomePage
                  ? "site-banner__link --is-active"
                  : "site-banner__link"
              }
              label="US Ponzano Calcio"
            />

            <BannerLink
              href="http://store.usponzanocalcio.it/"
              title="Store"
              className="site-banner__link"
              label="Store"
            />

            <BannerLink
              href="http://tickets.usponzanocalcio.it/content"
              title="Tickets"
              className="site-banner__link"
              label="Tickets"
            />

            {/* 👤 Visibile solo se loggato */}
            {user && (
              <>
                {/* 👑 Solo admin */}
                {user.role === "admin" && (
                  <BannerLink
                    to="/admin"
                    title="Admin Panel"
                    className="site-banner__link"
                    label="Admin"
                  />
                )}

                {/* 📊 Admin o manager */}
                {(user.role === "admin" || user.role === "manager") && (
                  <BannerLink
                    to="/dashboard"
                    title="Dashboard"
                    className="site-banner__link"
                    label="Dashboard"
                  />
                )}
              </>
            )}
          </ul>
          <div className="site-banner__more">
            <svg className="icon icon--user" aria-hidden="true">
              <use href="/spritemap.svg#sprite-user" />
            </svg>
            {user ? (
              <>
                <button
                  ref={userButtonRef}
                  className="user-button"
                  onClick={toggleDropdown}
                >
                  <AiOutlineUser size={20} style={{ marginRight: "6px" }} />
                  Benvenuto {user.username}{" "}
                  <AiOutlineDown size={16} style={{ marginLeft: "4px" }} />
                </button>

                {showDropdown &&
                  createPortal(
                    <div
                      className="dropdown-menu"
                      style={{
                        position: "absolute",
                        top: dropdownPos.top,
                        left: dropdownPos.left,
                        zIndex: 9999,
                      }}
                    >
                      <button className="logout-button" onClick={onLogout}>
                        Esci
                      </button>
                    </div>,
                    document.body
                  )}
              </>
            ) : (
              <button
                className="link site-banner__account"
                onClick={onLoginClick}
              >
                <span>Unisciti a noi / Login</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

Header.propTypes = {
  isHomePage: PropTypes.bool.isRequired,
  onLoginClick: PropTypes.func,
  onLogout: PropTypes.func,
  user: PropTypes.object,
};

Header.defaultProps = {
  onLoginClick: () => {},
  onLogout: () => {},
  user: null,
};

export default Header;
