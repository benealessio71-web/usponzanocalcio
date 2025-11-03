// src/components/pages/StoriaPage.jsx

import React, { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import Layout from "../Layout";
import GenericContentPageHistory from "../GenericContentPageHistory";
import pageTitles from "../../utils/pageTitles";

const StoriaPage = () => {
  const pageTitle = pageTitles["/storiapage"];
  useEffect(() => {
    const setTopValue = () => {
      const navElement = document.querySelector(".site-header__nav");
      const megaMenuElements = document.querySelectorAll(
        ".theme-homepage.has-next-fixture .site-navigation__mega-menu"
      );
      if (navElement && megaMenuElements.length > 0) {
        const navHeight = navElement.offsetHeight;
        megaMenuElements.forEach((megaMenuElement) => {
          megaMenuElement.style.top = `${navHeight}px`;
        });
      }
    };

    setTopValue();
    window.addEventListener("resize", setTopValue);

    return () => {
      window.removeEventListener("resize", setTopValue);
    };
  }, []);

  return (
    <Layout pageTitle={pageTitle} isHomePage={false}>
      <Helmet>
              <title>{pageTitle} | US Ponzano Calcio Official Site</title>
            </Helmet>
      <GenericContentPageHistory />
     </Layout>
  );
};

export default StoriaPage;
