import React, { useState, useEffect } from "react";
import SponsorBlock from "./SponsorBlock";
import QuickLinks from "./QuickLinks";
import SocialLinks from "./SocialLinks";
import "../styles/components/social-link.css";

const Footer = () => {
  const [showScrollTopButton, setShowScrollTopButton] = useState(false);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const handleScroll = () => {
    if (window.scrollY > 200) {
      setShowScrollTopButton(true);
    } else {
      setShowScrollTopButton(false);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <div data-habitat="C1">
      {showScrollTopButton && (
        <button className="back-to-top" onClick={scrollToTop}>
          <div
            role="presentation"
            className="back-to-top back-to-top--sticky"
            title="Torna all'inizio"
          >
            <svg>
              <use href="/spritemap.svg#rightlinearrow-right-arrow"></use>
            </svg>
          </div>
        </button>
      )}
      <footer className="footer">
        <div className="footer__content">
          <SponsorBlock />
          <QuickLinks />
          <SocialLinks />
        </div>
      </footer>
    </div>
  );
};

export default Footer;
