import React, { useState } from "react";
import PropTypes from "prop-types";
import { Helmet } from "react-helmet-async";
import Header from "./Header";
import NavBar from "./NavBar";
import NextMatchBanner from "./NextMatchBanner";
import Footer from "./Footer";
import LegalPanel from "./LegalPanel";
import ErrorBoundary from "../ErrorBoundary";
import LoginModal from "./LoginModal"; // ✅ importa LoginModal

const Layout = ({ pageTitle, isHomePage = false, children }) => {
  // Stato per utente loggato
  const [user, setUser] = useState(null);

  // Stato per mostrare/nascondere LoginModal
  const [showLogin, setShowLogin] = useState(false);

  // Apri modal
  const handleLoginClick = () => setShowLogin(true);
  // Chiudi modal
  const handleLoginClose = () => setShowLogin(false);

  // Callback per aggiornare lo stato user dopo login
  const handleLoginSuccess = (loggedUser) => {
    setUser(loggedUser);
    setShowLogin(false);
  };

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
  };

  return (
    <div className={`layout-wrapper ${isHomePage ? "homepage" : "innerpage"}`}>
      <Helmet>
        <title>{pageTitle} | US Ponzano Calcio Official Site</title>
        <meta name="description" content={`${pageTitle} - Official site`} />
        <meta name="keywords" content="calcio, squadra, ponzano, sport" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta property="og:title" content={pageTitle} />
        <meta
          property="og:description"
          content="Benvenuti nel sito ufficiale dell'US Ponzano Calcio."
        />
        <meta property="og:image" content="/path/to/your/image.jpg" />
        <meta property="og:url" content="https://usponzanocalcio.com" />
      </Helmet>

      <div data-habitat="C1">
        {/* Passiamo user, login/logout al Header */}
        <Header
          isHomePage={isHomePage}
          user={user}
          onLoginClick={handleLoginClick}
          onLogout={handleLogout}
        />
        <NavBar />
      </div>

      <main role="main" className="pb-3">
        <ErrorBoundary>
          {isHomePage && <NextMatchBanner />}
          {children}
        </ErrorBoundary>
      </main>

      <Footer />
      <LegalPanel />

      {/* LoginModal con callback onLoginSuccess */}
      <LoginModal
        isOpen={showLogin}
        onClose={handleLoginClose}
        onLoginSuccess={handleLoginSuccess}
      />
    </div>
  );
};

Layout.propTypes = {
  pageTitle: PropTypes.string.isRequired,
  isHomePage: PropTypes.bool,
  children: PropTypes.node.isRequired,
};

Layout.defaultProps = {
  isHomePage: false,
};

export default Layout;
