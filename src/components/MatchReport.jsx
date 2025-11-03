import React from "react";

const MatchReport = ({ title, author, summary, body, images }) => {
  return (
    <div className="match-centre-module__content match-centre-module__content--report">
      <article className="match-report">
        <header className="match-report__title">
          <h2>{title}</h2>
          <div className="match-report__author">
            <span className="match-report__author__label">Written by</span>
            <span className="match-report__author__name">{author}</span>
          </div>
        </header>
        <section className="match-report__summary">
          <p>{summary}</p>
        </section>
        <section className="match-report__body">
          {body.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}

          {images.map((image, index) => (
            <div key={index} data-habitat="C1">
              <section className="restricted-width-image">
                <div className="responsive-image">
                  <div className="responsive-image__preload-ref">
                    <picture>
                      <source
                        data-srcset={image.src500}
                        media="(max-width: 500px)"
                      />
                      <source
                        data-srcset={image.src1000}
                        media="(max-width: 1000px)"
                      />
                      <source
                        data-srcset={image.src1500}
                        media="(max-width: 1500px)"
                      />
                      <source
                        data-srcset={image.src1440}
                        media="(max-width: 1501px)"
                      />
                      <img
                        src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw=="
                        data-src={image.src1440}
                        className="lazyload blur-up"
                        alt={image.alt}
                      />
                    </picture>
                  </div>
                </div>
              </section>
            </div>
          ))}
        </section>
      </article>
    </div>
  );
};

export default MatchReport;
