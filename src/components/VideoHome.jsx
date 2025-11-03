import React from "react";
import "../styles/components/discovery-module__card.css";
const VideoHome = () => {
  return (
    <div data-habitat="C1">
      <section className="discovery-module">
        <div className="discovery-module__title">
          <h2
            style={{
              fontFamily: "Poppins, sans-serif",
              fontSize: "24.5rem",
              fontWeight: "700",
            }}
          >
            Video
          </h2>
        </div>
        <div className="discovery-module__cards">
          <div className="react-reveal discovery-module__card">
            <h3 className="discovery-module__card__title">Highlights</h3>
            <div className="video-card  ">
              <div className="video-card__image">
                <div className="responsive-image responsive-image--transparent">
                  <div className="responsive-image__preload-ref">
                    <img
                      src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw=="
                      data-src="https://res.cloudinary.com/southampton//image/upload/f_auto,ar_2:1,w_500,c_fill,g_auto,q_90/Live%20Matchday%20Images/2023-24/20240406%20Blackburn%20vs%20Southampton/AY5I0026_4f31925f-bc2d-45c3-8bfc-2d13d0200240_20240406033115_wu1zdo.jpg"
                      className="lazyload lazyload blur-up false"
                      alt="AY5I0026 4f31925f bc2d 45c3 8bfc 2d13d0200240 20240406033115 wu1zdo"
                    />
                  </div>
                </div>
                <div className="video-card__video-duration">
                  <div className="video-card__video-duration__icon">
                    <svg>
                      <use href="/spritemap.svg#play" />
                    </svg>
                  </div>
                  <div className="video-card__video-duration__time">02:16</div>
                </div>
              </div>
              <div className="video-card__details">
                <div className="video-card__category">
                  <div className="category-link">
                    <a href="https://www.southamptonfc.com/en/news/category/mens-team">
                      Men's Team
                    </a>
                  </div>
                </div>
                <div className="video-card__title">
                  Mixed feelings for Martin after Blackburn stalemate
                </div>
                <div className="video-card__footer">
                  <div className="video-card__footer__video-duration">
                    02:16
                  </div>
                  <div className="video-card__date">
                    <time
                      className="date-label"
                      dateTime="2024-04-06T17:00:00.0000000+00:00"
                    >
                      06 Apr '24
                    </time>
                  </div>
                </div>
              </div>
              <a
                href="https://www.southamptonfc.com/en/video/mixed-feelings-for-martin-after-blackburn-stalemate"
                title="Mixed feelings for Martin after Blackburn stalemate"
                className="video-card__floating-link"
              >
                <span className="visually-hidden">
                  Mixed feelings for Martin after Blackburn stalemate
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default VideoHome;
