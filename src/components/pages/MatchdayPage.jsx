import React, { useState } from "react";
import { motion } from "framer-motion";
import { Helmet } from "react-helmet-async";
import Layout from "../Layout";
import pageTitles from "../../utils/pageTitles";

const MatchdayPage = () => {
  const pageTitle = pageTitles["/"];

  // Variants per le animazioni
  const titleVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 1 } },
  };

  const buttonVariants = {
    hover: { scale: 1.1, transition: { duration: 0.3 } },
  };

  return (
    <Layout pageTitle={pageTitle} isHomePage={true}>
      <Helmet>
        <title>{pageTitle} | US Ponzano Calcio Official Site</title>
        <meta name="theme-color" content="#4CAF50" />
      </Helmet>

      {/* Call-out section */}
      <div>
        <motion.div
          data-habitat="C1"
          className="call-out"
          initial="hidden"
          animate="visible"
          variants={titleVariants}
        >
          <div className="home-page-shout-out">
            <div className="container">
              <div className="home-page-shout-out__pattern">
                <svg>
                  <title>stripes</title>
                  <use xlinkHref="/spritemap.svg#sprite-red-stripes"></use>
                </svg>
              </div>
              <h1>
                <motion.span
                  variants={titleVariants}
                  initial="hidden"
                  animate="visible"
                >
                  Matchday
                </motion.span>{" "}
                <motion.span
                  variants={titleVariants}
                  initial="hidden"
                  animate="visible"
                  transition={{ delay: 0.5 }}
                >
                  Live
                </motion.span>
              </h1>
            </div>
          </div>
        </motion.div>

        {/* Match hero section */}
        <div data-habitat="C1">
          <header className="match-hero match-hero--PreMatch">
            <div className="match-hero__super-graphic">
              <div className="responsive-image responsive-image--transparent">
                <div className="responsive-image__preload-ref">
                  <picture>
                    <motion.img
                      src="Home%20_%20Fulham%20vs%20Southampton%20_%20Southampton%20MATCHDAY_files/fb9eda59dc7d487d8810b85e0e463ada_003.avif"
                      alt="Matchday Graphic"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 1 }}
                    />
                  </picture>
                </div>
              </div>
            </div>

            <div className="container match-hero__match">
              <div className="match-up match-up--PreMatch">
                {/* Match details */}
                <div className="match-up__strip">
                  <div className="match-up__team match-up__team--home">
                    <div className="match-up__team__crest">
                      <img
                        src="Home%20_%20Fulham%20vs%20Southampton%20_%20Southampton%20MATCHDAY_files/654.webp"
                        alt="Fulham"
                      />
                    </div>
                    <div className="match-up__team__name">
                      <span className="match-up__team__name-long">Fulham</span>
                    </div>
                  </div>
                  <div className="match-up__status">Calcio d'inizio</div>
                  <div className="match-up__vs">
                    <span>14:00</span>
                  </div>
                  <div className="match-up__team">
                    <div className="match-up__team__crest">
                      <img
                        src="Home%20_%20Fulham%20vs%20Southampton%20_%20Southampton%20MATCHDAY_files/SFC_NO_WHITE_LINE_fngu7t.png"
                        alt="Southampton"
                      />
                    </div>
                    <div className="match-up__team__name">
                      <span className="match-up__team__name-long">
                        Southampton
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* CTA buttons */}
              <div className="match-hero__ctas">
                <motion.a
                  href="https://www.southamptonfc.com/en/fulham-vs-southampton-24-25"
                  className="button gtm-cta-click button--red-black button--has-label button--has-icon button--animate-icon"
                  variants={buttonVariants}
                  whileHover="hover"
                >
                  <div className="button__label">Biglietti</div>
                </motion.a>

                <motion.a
                  href="https://www.southamptonfc.com/en/match/fulham-vs-southampton-english-premier-league-2024-12-22"
                  className="button gtm-cta-click button--primary button--has-label button--has-icon button--animate-icon"
                  variants={buttonVariants}
                  whileHover="hover"
                >
                  <div className="button__label">Centro Partite</div>
                </motion.a>

              </div>
            </div>
          </header>
        </div>
      </div>
    </Layout>
  );
};

export default MatchdayPage;
