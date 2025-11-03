import React from "react";
import { Splide, SplideSlide } from "@splidejs/react-splide";
import CircleAnimation from "./CircleAnimation";

const NewsHeroCarousel = ({ news, isAnimationActive }) => {
  return (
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
        {news.map((item, index) => (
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

      {/* Slider with Featured Cards */}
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
          {news.map((item, index) => (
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
                </div>
              </div>
            </SplideSlide>
          ))}
        </Splide>
      </div>

      {/* Countdown */}
      <div className="news-hero-carousel__countdown">
        <CircleAnimation isActive={isAnimationActive} />
        <span>Prossima Storia</span>
      </div>
    </div>
  );
};

export default NewsHeroCarousel;
