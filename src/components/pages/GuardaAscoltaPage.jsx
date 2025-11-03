// GuardaAscoltaPage.jsx
import React from "react";
import { Helmet } from "react-helmet-async";
import Layout from "../Layout";
import UnderConstructionImage from "../UnderConstructionImage";

const GuardaAscoltaPage = ({ pageTitle }) => {
  return (
    <Layout pageTitle={pageTitle} isHomePage={false}>
      <Helmet>
        <title>{pageTitle}</title>{" "}
        {/* Utilizza la variabile pageTitle per il titolo */}
      </Helmet>
          <UnderConstructionImage />
    </Layout>
  );
};

export default GuardaAscoltaPage;
