// EventiOspitatiPage.jsx
import React from "react";
import { Helmet } from "react-helmet-async";
import Layout from "../Layout";
import Navbar from "../NavBar";
import UnderConstructionImage from "../UnderConstructionImage";

const EventiOspitatiPage = ({ pageTitle }) => {
  return (
    <Layout pageTitle={pageTitle} isHomePage={false}>
      <Helmet>
        <title>{pageTitle}</title>{" "}
        {/* Utilizza la variabile pageTitle per il titolo */}
      </Helmet>
      <Navbar />
      <main role="main" className="pb-3">
        <article className="generic-content-page">
          <header className="heading">
            <div data-habitat="C1">
              <div className="generic-nav"></div>
            </div>
          </header>
          <UnderConstructionImage />
        </article>
      </main>
    </Layout>
  );
};

export default EventiOspitatiPage;
