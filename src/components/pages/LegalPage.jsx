import React, { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { useLocation } from "react-router-dom";
import axios from "axios";
import Layout from "../Layout";
import OwnershipStatement from "../OwnershipStatement";
import FinancialStatement from "../FinancialStatment";
import GroundRegulations from "../GroundRegulations";
import SpectatorBehaviour from "../SpectatorBehaviour";
import PrivacyPolicy from "../PrivacyPolicy";
import CookiePolicy from "../CookiePolicy";
import pageTitles from "../../utils/pageTitles";
import "../../styles/components/legal.css";
import "../../styles/components/contentcard.css";

const LegalPage = ({ pageTitle }) => {
  useEffect(() => {
    document.title = pageTitle || "Legal";
  }, [pageTitle]);

  return (
    <Layout pageTitle="Dettagli Partita" isHomePage={false}>
      <Helmet>
        <title>Informazioni Legali | US Ponzano Calcio Official Site</title>
      </Helmet>
      <div className="generic-content-page__content">
        <div data-habitat="C1">
          <div className="hero-header hero-header--red">
            <div className="hero-header__content-wrapper">
              <h1 className="hero-header__title">Informazioni Legali</h1>
            </div>
          </div>
        </div>
        <div data-habitat="C1">
          <section className="content-card-list content-card-list--white">
            <div className="container">
              <div className="content-card-list__grid">
                <OwnershipStatement></OwnershipStatement>
                <div>
                  <FinancialStatement></FinancialStatement>
                </div>
                <div>
                  <GroundRegulations></GroundRegulations>
                </div>
                <div>
                  <SpectatorBehaviour></SpectatorBehaviour>
                </div>
                <div>
                  <PrivacyPolicy></PrivacyPolicy>
                </div>
                <div>
                  <CookiePolicy></CookiePolicy>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </Layout>
  );
};

export default LegalPage;
