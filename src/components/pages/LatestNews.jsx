import React, { useState, useEffect } from "react";
import { Helmet } from "react-helmet-async";
import Layout from "../Layout";
import axios from "axios";

const LatestNews = ({ pageTitle }) => {
  const [news, setNews] = useState([]);
  const [filter, setFilter] = useState("Vedi Tutto");

  useEffect(() => {
    // Simula una chiamata API per ottenere i dati
    const fetchNews = async () => {
      try {
        const response = await axios.get("http://localhost:3000/api/news");
        setNews(response.data);
      } catch (error) {
        console.error("Error fetching news:", error);
      }
    };

    fetchNews();
  }, []);

  const handleFilterChange = (newFilter) => {
    setFilter(newFilter);
    // Aggiorna i dati in base al filtro
    console.log(`Selected filter: ${newFilter}`);
  };

  return (
    <Layout pageTitle={pageTitle} isHomePage={false}>
      <Helmet>
        <title>{pageTitle}</title>
      </Helmet>

      {/* Contenuto della pagina delle notizie */}
      <div data-habitat="C1">
        <div className="news-list-module module-template gtm-news-list news-list-module--All">
          {/* Header */}
          <header className="header-container header-container--has-fallback-image">
            <div className="container header-container__container">
              <div className="header-container__back-link">
                <div className="back-link">
                  <svg>
                    <use xlinkHref="/assets/media/spritemap.svg#sprite-chevron-right"></use>
                  </svg>
                  <a href="/news" className="link">
                    Back
                  </a>
                </div>
              </div>
              <div className="header-container__body">
                <div className="news-list-module__header-content">
                  <div className="news-list-module__header-title">
                    <h1>Ultime News</h1>
                    <span>{news.length} Risultati</span>
                  </div>
                </div>
              </div>
            </div>
          </header>

          {/* Filters */}
          <div className="container">
            <div className="news-list-module__filters news-list__filters">
              <div className="dropdown dropdown--default">
                <span
                  role="button"
                  tabIndex="0"
                  aria-haspopup="true"
                  aria-expanded="false"
                  className="dropdown__button"
                  onClick={() => handleFilterChange("Vedi Tutto")}
                >
                  {filter}
                  <svg>
                    <title>dropdown</title>
                    <use xlinkHref="/spritemap.svg#sprite-arrow-left"></use>
                  </svg>
                </span>
              </div>
            </div>
          </div>

          {/* News List */}
          <section className="infinite-loader news-list">
            <div className="news-list-module__grid">
              {news.map((item, index) => (
                <div key={index} style={{ order: index }}>
                  <div
                    className="react-reveal shortFadeInUp"
                    style={{
                      animationDuration: "1000ms",
                      animationDelay: `${index * 50}ms`,
                      animationIterationCount: "1",
                      opacity: "1",
                    }}
                  >
                    <div className={item.video ? "video-card" : "article-card"}>
                      <div
                        className={
                          item.video
                            ? "video-card__image"
                            : "article-card__image"
                        }
                      >
                        <div className="responsive-image responsive-image--transparent">
                          <div className="responsive-image__preload-ref">
                            <img
                              src={item.image}
                              alt={item.alt || "News image"}
                              className="blur-up false lazyloaded"
                            />
                          </div>
                        </div>
                        {item.video && (
                          <div className="video-card__video-duration">
                            <div className="video-card__video-duration__icon">
                              <svg>
                                <use xlinkHref="/assets/media/spritemap.svg#sprite-play"></use>
                              </svg>
                            </div>
                            <div className="video-card__video-duration__time">
                              {item.duration}
                            </div>
                          </div>
                        )}
                      </div>

                      <div className="video-card__details">
                        <div className="video-card__category">
                          <div className="category-link">
                            <a href={item.categoryLink}>{item.category}</a>
                          </div>
                        </div>
                        <div className="video-card__title">{item.title}</div>
                        <div className="video-card__footer">
                          <div className="video-card__footer__video-duration">
                            {item.duration}
                          </div>
                          <div className="video-card__date">
                            <time
                              className="date-label"
                              dateTime={item.dateTime}
                            >
                              {item.date}
                            </time>
                          </div>
                        </div>
                      </div>
                      <a
                        href={item.link}
                        title={item.title}
                        className="video-card__floating-link"
                      >
                        <span className="visually-hidden">{item.title}</span>
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="infinite-loader__load-more news-list__load-more">
              <button
                className="button gtm-cta-click button--primary  button--has-label button--has-icon"
                type="button"
                data-gtm-cta-name="Load more"
                data-gtm-cta-position="news listing"
              >
                <div className="button__label">Carica Altro</div>
              </button>
            </div>
          </section>
        </div>
      </div>
    </Layout>
  );
};

export default LatestNews;
