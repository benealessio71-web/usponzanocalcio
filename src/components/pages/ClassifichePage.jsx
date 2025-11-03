import React from "react";
import PropTypes from "prop-types";
import { Helmet } from "react-helmet-async";
import Layout from "../Layout";
import Navbar from "../NavBar";
import MatchesContainer from "../MatchesContainer";
import GenericNavCopy from "../GenericNavCopy";
import MatchesModule from "../MatchesModule";

// Definisci ClassifichePage come una funzione freccia
const ClassifichePage = ({ pageTitle }) => {
  return (
    <Layout pageTitle={pageTitle} isHomePage={false}>
      <Helmet>
        <title>{pageTitle}</title>
      </Helmet>
      <Navbar />
      <GenericNavCopy />
      <MatchesContainer />
      <MatchesModule />
    </Layout>
  );
};

ClassifichePage.propTypes = {
  pageTitle: PropTypes.string.isRequired,
};

export default ClassifichePage;
