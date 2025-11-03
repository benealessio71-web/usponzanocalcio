// GenericContentPage.jsx

import React from "react";
import GenericNav from "./GenericNav";
import GenericContentBlock from "./GenericContentBlock";



const GenericContentPageHistory = () => {
  return (<article className="generic-content-page">
        <header className="heading">
          <div data-habitat="C1">
            <GenericNav></GenericNav>
          </div>
        </header>
        <div className="generic-content-page__content">
          <div data-habitat="C1">
          <div className="hero-header hero-header--red">
            <div className="hero-header__content-wrapper">
              <h1 className="hero-header__title">
                Storia
              </h1>
            </div>
          </div>
          </div>
          <GenericContentBlock />
        </div>
      </article>
  );
};

export default GenericContentPageHistory;
