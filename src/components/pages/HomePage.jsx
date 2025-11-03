import React, { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import Layout from "../Layout";
import BodyHome from "../BodyHome";
import pageTitles from "../../utils/pageTitles";
import useBodyClass from "../../hooks/useBodyClass";

const HomePage = () => {
  const pageTitle = pageTitles["/"];

  const hasNextFixture = true;
  const lastResult = "win";

  const bodyClass = [
    "theme-homepage",
    hasNextFixture && "has-next-fixture",
    lastResult && lastResult,
  ]
    .filter(Boolean)
    .join(" ");

  useBodyClass(bodyClass);
  return (
    <>
      {/* Helmet solo per meta/titolo, NON per bodyAttributes */}
      <Helmet>
        <title>{pageTitle} | US Ponzano Calcio Official Site</title>
        <meta name="theme-color" content="#4CAF50" />
        <meta property="og:title" content={pageTitle} />
        <meta
          property="og:description"
          content="Benvenuti nel sito ufficiale dell'US Ponzano Calcio."
        />
        <meta property="og:image" content="/path/to/your/image.jpg" />
        <meta property="og:url" content="https://usponzanocalcio.com" />
      </Helmet>

      <Layout pageTitle={pageTitle} isHomePage>
        <BodyHome showNextMatchBanner />
      </Layout>
    </>
  );
};

export default HomePage;
