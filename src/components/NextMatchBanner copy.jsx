import React, { useRef, useState, useEffect } from "react";
import Slider from "react-slick";
import PropTypes from "prop-types";

// Definizione dei controlli personalizzati per Slick
const SlickPrevArrow = ({ className, onClick }) => (
  <div className={`slick-arrow slick-prev ${className}`} onClick={onClick}>
    Prev
  </div>
);

const SlickNextArrow = ({ className, onClick }) => (
  <div className={`slick-arrow slick-next ${className}`} onClick={onClick}>
    Next
  </div>
);

const MatchSlide = ({ imageSrc, altText, matchInfo, teamName, matchDate }) => (
  <div className="next-match-slide">
    <div className="next-match-slide__owner-team">
      <div className="logo-lnd">
        <img src={imageSrc} alt={altText} />
        <div className="next-match-slide__owner-team__content">
          <p className="next-match-slide__owner-team__content__next-match">
            {matchInfo}
          </p>
          <p className="next-match-slide__owner-team__content__team-name">
            {teamName}
          </p>
        </div>
      </div>
    </div>
    <div className="next-match-slide__opposing-team">
      <img src={imageSrc} alt={altText} />
      <div className="next-match-slide__opposing-team__content">
        <p className="next-match-slide__opposing-team__content__date">
          {matchDate}
        </p>
        <p className="next-match-slide__opposing-team__content__team-name">
          <span className="next-match-slide__opposing-team__content__team-name--mobile">
            {teamName}
          </span>
          <span className="next-match-slide__opposing-team__content__team-name--desktop">
            {teamName}
          </span>
        </p>
      </div>
    </div>
  </div>
);

const NextMatchBanner = () => {
  const [buttonIcon, setButtonIcon] = useState("pause");
  const [isAutoplay, setIsAutoplay] = useState(true);
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [slides, setSlides] = useState([]);
  const sliderRef = useRef(null);

  useEffect(() => {
    if (sliderRef.current) {
      if (isAutoplay) {
        sliderRef.current.slickPlay();
      } else {
        sliderRef.current.slickPause();
      }
    }
  }, [isAutoplay]);

  useEffect(() => {
    // Funzione per recuperare i dati delle slide dall'API
    const fetchSlides = async () => {
      try {
        const response = await fetch("https://your-api-endpoint.com/matches");
        const data = await response.json();
        setSlides(data);
      } catch (error) {
        console.error("Errore nel recupero dei dati:", error);
      }
    };

    fetchSlides();
  }, []);

  const settings = {
    autoplay: isAutoplay,
    autoplaySpeed: 5000,
    dots: false,
    infinite: true,
    speed: 800,
    slidesToShow: 1,
    slidesToScroll: 1,
    prevArrow: <SlickPrevArrow />,
    nextArrow: <SlickNextArrow />,
    afterChange: (index) => setActiveSlideIndex(index),
  };

  const toggleSlideShow = () => {
    setIsAutoplay((prevIsAutoplay) => {
      const newIcon = prevIsAutoplay ? "start" : "pause";
      setButtonIcon(newIcon);
      return !prevIsAutoplay;
    });
  };

  const handleDotClick = (index) => {
    sliderRef.current.slickGoTo(index);
  };

  return (
    <div className="next-match-banner">
      <div className="carousel gtm-carousel">
        <div className="carousel__header">
          <div className="carousel__controls">
            <button
              type="button"
              className="carousel__previous-slide"
              aria-label="previous"
              onClick={() => sliderRef.current.slickPrev()}
            >
              <svg aria-hidden="true">
                <use xlinkHref="./src/assets/media/spritemap.svg#chevron-right-arrow"></use>
              </svg>
            </button>
            <button
              type="button"
              className="carousel__next-slide"
              aria-label="next"
              onClick={() => sliderRef.current.slickNext()}
            >
              <svg aria-hidden="true">
                <title>Next</title>
                <use xlinkHref="./src/assets/media/spritemap.svg#chevron-right-arrow"></use>
              </svg>
            </button>
          </div>
        </div>
        <div className="carousel__body">
          <Slider {...settings} ref={sliderRef}>
            {slides.map((slide, index) => (
              <MatchSlide
                key={index}
                imageSrc={slide.imageSrc}
                altText={slide.altText}
                matchInfo={slide.matchInfo}
                teamName={slide.teamName}
                matchDate={slide.matchDate}
                opposingTeamImage={slide.opposingTeamImage}
                opposingTeamName={slide.opposingTeamName}
              />
            ))}
          </Slider>
        </div>
      </div>
      <div className="next-match-banner-dots">
        <div className="next-match-banner-dots__pause">
          <button
            type="button"
            className="button gtm-cta-click button--default button--has-icon button--icon-only"
            onClick={toggleSlideShow}
            title={buttonIcon === "start" ? "Play" : "Pause"}
          >
            <div className="button__icon-start">
              <svg aria-hidden="true">
                <use
                  xlinkHref={`./src/assets/media/spritemap.svg#${buttonIcon}`}
                ></use>
              </svg>
            </div>
          </button>
        </div>
        {slides.map((_, index) => (
          <button
            key={index}
            aria-label={`slide ${index + 1}`}
            className={`next-match-banner-dots__dot ${
              activeSlideIndex === index ? "active" : ""
            }`}
            onClick={() => handleDotClick(index)}
          ></button>
        ))}
      </div>
    </div>
  );
};

SlickPrevArrow.propTypes = {
  className: PropTypes.string,
  onClick: PropTypes.func,
};

SlickNextArrow.propTypes = {
  className: PropTypes.string,
  onClick: PropTypes.func,
};

MatchSlide.propTypes = {
  imageSrc: PropTypes.string.isRequired,
  altText: PropTypes.string.isRequired,
  matchInfo: PropTypes.string.isRequired,
  teamName: PropTypes.string.isRequired,
  matchDate: PropTypes.string.isRequired,
  opposingTeamImage: PropTypes.string.isRequired,
  opposingTeamName: PropTypes.string.isRequired,
};

export default NextMatchBanner;
