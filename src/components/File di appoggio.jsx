import React, { useState, useEffect } from "react";
import { Helmet } from "react-helmet-async";
import Layout from "../Layout";
import axios from "axios";
import { Splide, SplideSlide } from "@splidejs/react-splide";

import CircleAnimation from "../CircleAnimation"; // Importa il componente CircleAnimation
import { disableInstantTransitions } from "framer-motion";

const NewsPage = ({ pageTitle }) => {
  const [news, setNews] = useState([]);
  const [filter, setFilter] = useState("Show All");
  const [isAnimationActive, setIsAnimationActive] = useState(true); // Stato per l'animazione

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
      {/* Contenuto della pagina delle news */}
      <div data-habitat="C1">
        <div className="news-hero-carousel">
          {/* Background Slider */}
          <Splide
            options={{
              type: "fade",
              autoplay: true,
              interval: 3000,
              pauseOnHover: true,
              pagination: false,
              arrows: false,
              drag: true,
            }}
            className="news-hero-carousel__background"
          >
            {news.slice(0, 3).map((item, index) => (
              <SplideSlide key={index}>
                <div className="responsive-image">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="news-hero-carousel__image"
                  />
                </div>
              </SplideSlide>
            ))}
          </Splide>

          {/* Header Section */}
          <div className="news-hero-carousel__header">
            <div className="news-hero-carousel__header-title">
              <div className="news-hero-carousel__title">
                Top Storie
                <span></span>
              </div>
            </div>

            <div className="news-hero-carousel__header-controls">
              <button className="news-hero-carousel__slider-arrow">
                <svg aria-hidden="true">
                  <use xlinkHref="/spritemap.svg#leftlinearrow-leftarrow-arrow"></use>
                </svg>
              </button>
              <button className="news-hero-carousel__slider-arrow">
                <svg aria-hidden="true">
                  <use xlinkHref="/spritemap.svg#rightlinearrow-right-arrow"></use>
                </svg>
              </button>
            </div>
          </div>

          {/* Header Section */}
          <div className="news-hero-carousel__slider-wrapper">
            <Splide
              options={{
                type: "loop",
                perPage: 1,
                gap: "1rem",
                pagination: false,
                drag: true,
                arrows: false,
              }}
              className="news-hero-carousel__slider"
            >
              {news.slice(0, 3).map((item, index) => (
                <SplideSlide key={index}>
                  <div className="featured-card featured-card--article">
                    <a href={item.link} className="floating-link">
                      <div className="featured-card__image">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="featured-card__image-img"
                        />
                      </div>
                    </a>
                    <div className="featured-card__content">
                      <h3 className="featured-card__category">
                        <svg>
                          <use xlinkHref="/spritemap.svg#sprite-chevrons-white"></use>
                        </svg>
                        <a href={item.categoryLink}>{item.category}</a>
                      </h3>
                      <a href={item.link}>
                        <h2 className="featured-card__title">{item.title}</h2>
                      </a>
                      <div className="tag-list__wrapper">
                        <ul className="tag-list">
                          {item.tags.map((tag, i) => (
                            <li key={i} className="tag-list__item">
                              <a href={tag.link} className="tag">
                                {tag.name}
                              </a>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="article-card__footer">
                        <div className="article-card__date">
                          <time className="date-label" dateTime={item.date}>
                            {new Date(item.date).toLocaleDateString("en-GB", {
                              day: "numeric",
                              month: "short",
                              year: "numeric",
                            })}
                          </time>
                        </div>
                      </div>
                    </div>
                  </div>
                </SplideSlide>
              ))}
            </Splide>
          </div>
          <div className="news-hero-carousel__countdown">
            {/* Aggiunta dell'animazione */}
            <CircleAnimation isActive={isAnimationActive} />
            <span>Next Story</span>
          </div>
        </div>
      </div>
      <div data-habitat="C1">
        <section className="news-topic-module news-topic-module--white">
          {/* Titolo della sezione */}
          <h2 className="news-topic-module__title">Ultime News</h2>

          {/* Carosello */}
          <div className="news-topic-module__carousel">
            <Splide
              options={{
                type: "slide",
                perPage: 3,
                perMove: 1,
                gap: "24px",
                pagination: false,
                drag: true,
                arrows: true,
                breakpoints: {
                  768: {
                    perPage: 1,
                  },
                  1024: {
                    perPage: 2,
                  },
                },
              }}
            >
              {news.map((item, index) => (
                <SplideSlide key={index}>
                  <div
                    className={
                      item.type === "video"
                        ? "video-card"
                        : "article-card article-card--undefined"
                    }
                  >
                    <div className={`${item.type}-card__image`}>
                      <div className="responsive-image responsive-image--transparent">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="blur-up"
                        />
                      </div>
                      {item.type === "video" && (
                        <div className="video-card__video-duration">
                          <div className="video-card__video-duration__icon">
                            <svg>
                              <use xlinkHref="/spritemap.svg#play"></use>
                            </svg>
                          </div>
                          <div className="video-card__video-duration__time">
                            {item.duration}
                          </div>
                        </div>
                      )}
                    </div>

                    <div className={`${item.type}-card__details`}>
                      <div className={`${item.type}-card__category`}>
                        <div className="category-link">
                          <a href={item.categoryLink}>{item.category}</a>
                        </div>
                      </div>
                      <div className={`${item.type}-card__title`}>
                        {item.title}
                      </div>
                      <div className={`${item.type}-card__footer`}>
                        {item.type === "video" && (
                          <div className="video-card__footer__video-duration">
                            {item.duration}
                          </div>
                        )}
                        <div className={`${item.type}-card__date`}>
                          <time className="date-label" dateTime={item.date}>
                            {new Date(item.date).toLocaleDateString("en-GB", {
                              day: "numeric",
                              month: "short",
                              year: "numeric",
                            })}
                          </time>
                        </div>
                      </div>
                    </div>
                    <a
                      href={item.link}
                      title={item.title}
                      className={`${item.type}-card__floating-link`}
                    >
                      <span className="visually-hidden">{item.title}</span>
                    </a>
                  </div>
                </SplideSlide>
              ))}
            </Splide>
          </div>

          {/* Call to Action */}
          <div className="news-topic-module__cta">
            <a
              className="link"
              target="_self"
              href="/LatestNews"
              rel="noreferrer"
            >
              <span>Ultime News</span>
              <svg>
                <use xlinkHref="/spritemap.svg#chevron-right-arrow"></use>
              </svg>
            </a>
          </div>
        </section>
      </div>
      <div data-habitat="C1">
        <section className="news-topic-module news-topic-module--grey">
          <h2 className="news-topic-module__title">News Biglietti</h2>
          <div className="news-topic-module__carousel">
            <Splide
              options={{
                type: "slide",
                perPage: 3,
                perMove: 1,
                gap: "24px",
                pagination: false,
                drag: true,
                arrows: true,
                breakpoints: {
                  768: {
                    perPage: 1,
                  },
                  1024: {
                    perPage: 2,
                  },
                },
              }}
            >
              {news.map((item, index) => (
                <SplideSlide key={index}>
                  <div className="article-card article-card--undefined">
                    <div className="article-card__image">
                      <div className="responsive-image responsive-image--transparent">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="blur-up false lazyloaded"
                        />
                      </div>
                    </div>
                    <div className="article-card__details">
                      <div className="article-card__category">
                        <div className="category-link">
                          <a href={item.categoryLink}>{item.category}</a>
                        </div>
                      </div>
                      <div className="article-card__title">{item.title}</div>
                      <div className="article-card__footer">
                        <div className="article-card__date">
                          <time className="date-label" dateTime={item.date}>
                            {new Date(item.date).toLocaleDateString("en-GB", {
                              day: "numeric",
                              month: "short",
                              year: "numeric",
                            })}
                          </time>
                        </div>
                      </div>
                    </div>
                    <a
                      href={item.link}
                      title={item.title}
                      className="article-card__floating-link"
                    >
                      <span className="visually-hidden">{item.title}</span>
                    </a>
                  </div>
                </SplideSlide>
              ))}
            </Splide>
          </div>
          <div className="news-topic-module__cta">
            <a
              className="link"
              target="_self"
              href="https://www.southamptonfc.com/en/news/topic?id=68d89QHIfsCObyWljHBuc7"
              rel="noreferrer"
            >
              <span>News Biglietti</span>
              <svg>
                <use xlinkHref="/spritemap.svg#chevron-right-arrow"></use>
              </svg>
            </a>
          </div>
        </section>
      </div>
      <div data-habitat="C1">
        <section className="news-topic-module news-topic-module--grey">
          <h2 className="news-topic-module__title">News Prima Squadra</h2>
          <div className="news-topic-module__carousel">
            <Splide
              options={{
                type: "slide",
                perPage: 3,
                perMove: 1,
                gap: "24px",
                pagination: false,
                drag: true,
                arrows: true,
                breakpoints: {
                  768: {
                    perPage: 1,
                  },
                  1024: {
                    perPage: 2,
                  },
                },
              }}
            >
              {news.map((item, index) => (
                <SplideSlide key={index}>
                  <div
                    className={
                      item.type === "video"
                        ? "video-card"
                        : "article-card article-card--undefined"
                    }
                  >
                    <div className={`${item.type}-card__image`}>
                      <div className="responsive-image responsive-image--transparent">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="blur-up false lazyloaded"
                        />
                      </div>
                      {item.type === "video" && (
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
                    <div className={`${item.type}-card__details`}>
                      <div className={`${item.type}-card__category`}>
                        <div className="category-link">
                          <a href={item.categoryLink}>{item.category}</a>
                        </div>
                      </div>
                      <div className={`${item.type}-card__title`}>
                        {item.title}
                      </div>
                      <div className={`${item.type}-card__footer`}>
                        {item.type === "video" && (
                          <div className="video-card__footer__video-duration">
                            {item.duration}
                          </div>
                        )}
                        <div className={`${item.type}-card__date`}>
                          <time className="date-label" dateTime={item.date}>
                            {new Date(item.date).toLocaleDateString("en-GB", {
                              day: "numeric",
                              month: "short",
                              year: "numeric",
                            })}
                          </time>
                        </div>
                      </div>
                    </div>
                    <a
                      href={item.link}
                      title={item.title}
                      className={`${item.type}-card__floating-link`}
                    >
                      <span className="visually-hidden">{item.title}</span>
                    </a>
                  </div>
                </SplideSlide>
              ))}
            </Splide>
          </div>
          <div className="news-topic-module__cta">
            <a
              className="link"
              target="_self"
              href="https://www.southamptonfc.com/en/news/mens-team-news"
              rel="noreferrer"
            >
              <span>News Prima Squadra</span>
              <svg>
                <use xlinkHref="/spritemap.svg#chevron-right-arrow"></use>
              </svg>
            </a>
          </div>
        </section>
      </div>
      <div data-habitat="C1">
        <section className="news-topic-module news-topic-module--white">
          <h2 className="news-topic-module__title">News Juniores</h2>
          <div className="news-topic-module__carousel">
            <Splide
              options={{
                type: "slide",
                perPage: 3,
                perMove: 1,
                gap: "24px",
                pagination: false,
                drag: true,
                arrows: true,
                breakpoints: {
                  768: {
                    perPage: 1,
                  },
                  1024: {
                    perPage: 2,
                  },
                },
              }}
            >
              {news.map((item, index) => (
                <SplideSlide key={index}>
                  <div
                    className={
                      item.type === "video"
                        ? "video-card"
                        : "article-card article-card--undefined"
                    }
                  >
                    <div className={`${item.type}-card__image`}>
                      <div className="responsive-image responsive-image--transparent">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="blur-up false lazyloaded"
                        />
                      </div>
                      {item.type === "video" && (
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
                    <div className={`${item.type}-card__details`}>
                      <div className={`${item.type}-card__category`}>
                        <div className="category-link">
                          <a href={item.categoryLink}>{item.category}</a>
                        </div>
                      </div>
                      <div className={`${item.type}-card__title`}>
                        {item.title}
                      </div>
                      <div className={`${item.type}-card__footer`}>
                        {item.type === "video" && (
                          <div className="video-card__footer__video-duration">
                            {item.duration}
                          </div>
                        )}
                        <div className={`${item.type}-card__date`}>
                          <time className="date-label" dateTime={item.date}>
                            {new Date(item.date).toLocaleDateString("en-GB", {
                              day: "numeric",
                              month: "short",
                              year: "numeric",
                            })}
                          </time>
                        </div>
                      </div>
                    </div>
                    <a
                      href={item.link}
                      title={item.title}
                      className={`${item.type}-card__floating-link`}
                    >
                      <span className="visually-hidden">{item.title}</span>
                    </a>
                  </div>
                </SplideSlide>
              ))}
            </Splide>
          </div>
          <div className="news-topic-module__cta">
            <a
              className="link"
              target="_self"
              href="https://www.southamptonfc.com/en/news/mens-team-news"
              rel="noreferrer"
            >
              <span>News Juniores</span>
              <svg>
                <use xlinkHref="/spritemap.svg#chevron-right-arrow"></use>
              </svg>
            </a>
          </div>
        </section>
      </div>
      <div data-habitat="C1">
        <section className="news-topic-module news-topic-module--grey">
          <h2 className="news-topic-module__title">News Allievi</h2>
          <div className="news-topic-module__carousel">
            <Splide
              options={{
                type: "slide",
                perPage: 3,
                perMove: 1,
                gap: "24px",
                pagination: false,
                drag: true,
                arrows: true,
                breakpoints: {
                  768: {
                    perPage: 1,
                  },
                  1024: {
                    perPage: 2,
                  },
                },
              }}
            >
              {news.map((item, index) => (
                <SplideSlide key={index}>
                  <div
                    className={
                      item.type === "video"
                        ? "video-card"
                        : "article-card article-card--undefined"
                    }
                  >
                    <div className={`${item.type}-card__image`}>
                      <div className="responsive-image responsive-image--transparent">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="blur-up false lazyloaded"
                        />
                      </div>
                      {item.type === "video" && (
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
                    <div className={`${item.type}-card__details`}>
                      <div className={`${item.type}-card__category`}>
                        <div className="category-link">
                          <a href={item.categoryLink}>{item.category}</a>
                        </div>
                      </div>
                      <div className={`${item.type}-card__title`}>
                        {item.title}
                      </div>
                      <div className={`${item.type}-card__footer`}>
                        {item.type === "video" && (
                          <div className="video-card__footer__video-duration">
                            {item.duration}
                          </div>
                        )}
                        <div className={`${item.type}-card__date`}>
                          <time className="date-label" dateTime={item.date}>
                            {new Date(item.date).toLocaleDateString("en-GB", {
                              day: "numeric",
                              month: "short",
                              year: "numeric",
                            })}
                          </time>
                        </div>
                      </div>
                    </div>
                    <a
                      href={item.link}
                      title={item.title}
                      className={`${item.type}-card__floating-link`}
                    >
                      <span className="visually-hidden">{item.title}</span>
                    </a>
                  </div>
                </SplideSlide>
              ))}
            </Splide>
          </div>
          <div className="news-topic-module__cta">
            <a
              className="link"
              target="_self"
              href="https://www.southamptonfc.com/en/news/mens-team-news"
              rel="noreferrer"
            >
              <span>News Allievi</span>
              <svg>
                <use xlinkHref="/spritemap.svg#chevron-right-arrow"></use>
              </svg>
            </a>
          </div>
        </section>
      </div>
      <div data-habitat="C1">
        <section className="news-topic-module news-topic-module--white">
          <h2 className="news-topic-module__title">News Giovanissimi</h2>
          <div className="news-topic-module__carousel">
            <Splide
              options={{
                type: "slide",
                perPage: 3,
                perMove: 1,
                gap: "24px",
                pagination: false,
                drag: true,
                arrows: true,
                breakpoints: {
                  768: {
                    perPage: 1,
                  },
                  1024: {
                    perPage: 2,
                  },
                },
              }}
            >
              {news.map((item, index) => (
                <SplideSlide key={index}>
                  <div
                    className={
                      item.type === "video"
                        ? "video-card"
                        : "article-card article-card--undefined"
                    }
                  >
                    <div className={`${item.type}-card__image`}>
                      <div className="responsive-image responsive-image--transparent">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="blur-up false lazyloaded"
                        />
                      </div>
                      {item.type === "video" && (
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
                    <div className={`${item.type}-card__details`}>
                      <div className={`${item.type}-card__category`}>
                        <div className="category-link">
                          <a href={item.categoryLink}>{item.category}</a>
                        </div>
                      </div>
                      <div className={`${item.type}-card__title`}>
                        {item.title}
                      </div>
                      <div className={`${item.type}-card__footer`}>
                        {item.type === "video" && (
                          <div className="video-card__footer__video-duration">
                            {item.duration}
                          </div>
                        )}
                        <div className={`${item.type}-card__date`}>
                          <time className="date-label" dateTime={item.date}>
                            {new Date(item.date).toLocaleDateString("en-GB", {
                              day: "numeric",
                              month: "short",
                              year: "numeric",
                            })}
                          </time>
                        </div>
                      </div>
                    </div>
                    <a
                      href={item.link}
                      title={item.title}
                      className={`${item.type}-card__floating-link`}
                    >
                      <span className="visually-hidden">{item.title}</span>
                    </a>
                  </div>
                </SplideSlide>
              ))}
            </Splide>
          </div>
          <div className="news-topic-module__cta">
            <a
              className="link"
              target="_self"
              href="https://www.southamptonfc.com/en/news/mens-team-news"
              rel="noreferrer"
            >
              <span>News Giovanissimi</span>
              <svg>
                <use xlinkHref="/spritemap.svg#chevron-right-arrow"></use>
              </svg>
            </a>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default NewsPage;
