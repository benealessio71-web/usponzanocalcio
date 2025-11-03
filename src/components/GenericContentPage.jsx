// GenericContentPage.jsx

import React from "react";
import HeroHeader from "./HeroHeader";
import ContentCardList from "./ContentCardList";
/*import "../styles/main.css";
import "../styles/1428.39d86999a228b08a673a.css";
import "../styles/6438.bad91d71fa25244c9e8f.css";
import "../styles/4602.b6ba76d96d4bae68647b.css";
import "../styles/6719.ea9243c2981aa725d601.css";*/

function GenericContentPage() {
  return (
    <article className="generic-content-page">
      <header className="heading">
        <div data-habitat="C1">
          <div className="generic-nav"></div>
        </div>
      </header>
      <div className="generic-content-page__content">
        <div data-habitat="C1">
          <HeroHeader />
        </div>
        <ContentCardList />
      </div>
    </article>
  );
}

export default GenericContentPage;
