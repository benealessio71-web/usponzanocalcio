import React from "react";
import PropTypes from "prop-types";
import { Link } from "react-router-dom";
import { Splide, SplideSlide } from "@splidejs/react-splide";
import classnames from "classnames";
import "../styles/components/news.css";
import "../styles/components/splide-and-news-and-card.css";
import "../styles/components/video-card.css";

// Dati delle slide (potrebbero essere recuperati da un'API)
const slides = [
  {
    image: "/public/media/images/article_news/24385032875115A9006.jpg",
    alt: "24385032875115A9006",
    category: "Men's Team",
    title: "Press Conference (part two): Martin looks to Coventry",
    duration: "06:00",
    date: "08 Apr '24",
  },
  {
    image: "./src/immagini/immagini_prova/image2.jpg",
    alt: "Descrizione immagine 2",
    category: "Women's Team",
    title: "Team Analysis: A look at the upcoming matches",
    duration: "04:30",
    date: "07 Apr '24",
  },
  {
    image: "./src/immagini/immagini_prova/image3.jpg",
    alt: "Descrizione immagine 3",
    category: "Youth Team",
    title: "Highlights: Youth match recap",
    duration: "03:45",
    date: "06 Apr '24",
  },
  {
    image: "./src/immagini/immagini_prova/image4.jpg",
    alt: "Descrizione immagine 4",
    category: "Training Session",
    title: "Behind the scenes: Team training",
    duration: "02:15",
    date: "05 Apr '24",
  },
  {
    image: "./src/immagini/immagini_prova/image5.jpg",
    alt: "Descrizione immagine 5",
    category: "Fan Zone",
    title: "Fans' favorite moments",
    duration: "05:20",
    date: "04 Apr '24",
  },
  {
    image: "./src/immagini/immagini_prova/image6.jpg",
    alt: "Descrizione immagine 6",
    category: "Matchday",
    title: "Match highlights: Exciting goals",
    duration: "08:00",
    date: "03 Apr '24",
  },
];

const NewsHome = () => {
  return (
    <div data-habitat="C1">
      <section className="news-topic-module news-topic-module--white">
        <h2 className="news-topic-module__title">Ultime News</h2>
        <div className="news-topic-module__carousel">
          <Splide
            options={{
              type: "slide",
              gap: "30px",
              focus: "left",
              padding: { right: "10%", left: "0px" },
              arrows: true,
              pagination: false,
              perPage: 3,
              perMove: 1,
              start: 0,
              breakpoints: {
                768: {
                  perPage: 2,
                  gap: "12px",
                },
                480: {
                  perPage: 1,
                  gap: "8px",
                  padding: { right: "30px" },
                },
              },
            }}
          >
            {slides.map((slide, index) => (
              <SplideSlide key={index}>
                <div className="article-card article-card--undefined">
                  <div className="article-card__image">
                    <div className="responsive-image responsive-image--transparent">
                      <div className="responsive-image__preload-ref">
                        <img
                          src={slide.image}
                          alt={slide.alt}
                          className="lazyload blur-up"
                          loading="lazy"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="article-card__details">
                    <div className="article-card__category">
                      <div className="category-link">
                        <a href="#">{slide.category}</a>
                      </div>
                    </div>
                    <div className="article-card__title">{slide.title}</div>
                    <div className="article-card__footer">
                      <div className="article-card__date">
                        <time>{slide.date}</time>
                      </div>
                    </div>
                  </div>
                  <a
                    href={`/en/news/article/${encodeURIComponent(
                      slide.category
                    )}`}
                    title={slide.title}
                    className="article-card__floating-link"
                  >
                    <span className="visually-hidden">{slide.title}</span>
                  </a>
                </div>
              </SplideSlide>
            ))}
          </Splide>
        </div>
        <div className="news-topic-module__cta">
          <Link className="link" to="/LatestNews">
            <span>Ultime News</span>
            <svg>
              <use href="/spritemap.svg#chevron-right-arrow"></use>
            </svg>
          </Link>
        </div>
      </section>
    </div>
  );
};

NewsHome.propTypes = {
  // Aggiungi PropTypes se necessario
};

export default React.memo(NewsHome);
