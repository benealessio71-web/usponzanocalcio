import React, { useState, useEffect, useRef } from "react";
import PropTypes from "prop-types";
import Slider from "react-slick";
import axios from "axios";

const FixturesTeam = ({ activeIndex, onSelectTeam }) => {
  const sliderRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(activeIndex);
  const [matches, setMatches] = useState([]);

  useEffect(() => {
    // Fetch future matches from the API
    const fetchMatches = async () => {
      try {
        const response = await axios.get(
          "http://localhost:3000/api/future-matches"
        );
        setMatches(response.data);
      } catch (error) {
        console.error("Error fetching matches:", error);
      }
    };

    fetchMatches();
  }, []);

  useEffect(() => {
    setCurrentIndex(activeIndex);
    if (sliderRef.current) {
      sliderRef.current.slickGoTo(activeIndex);
    }
  }, [activeIndex]);

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    appendDots: (dots) => (
      <ul className="slick-dots">
        {dots.map((dot, index) => (
          <li
            key={index}
            className={`fixtures-header__dot ${
              currentIndex === index ? "slick-active" : ""
            }`}
            onClick={() => {
              sliderRef.current.slickGoTo(index);
              setCurrentIndex(index);
              onSelectTeam(matches[index].team_id); // Passa team_id al posto del nome
            }}
          >
            {matches[index]
              ? matches[index].home_team || matches[index].away_team
              : ""}
          </li>
        ))}
      </ul>
    ),
    beforeChange: (current, next) => setCurrentIndex(next),
    afterChange: (index) => onSelectTeam(matches[index].team_id), // Passa team_id al posto del nome
  };

  return (
    <div className="fixtures-header">
      <div className="fixtures-header__wrapper">
        <div className="fixtures-header__bg__wrapper">
          <div className="fixtures-header__bg" style={{ left: "0px" }}></div>
        </div>
        <div className="container">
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
                    <use xlinkHref="/assets/media/spritemap.svg#sprite-chevron-right"></use>
                  </svg>
                </button>
                <button
                  type="button"
                  className="carousel__next-slide"
                  aria-label="next"
                  onClick={() => sliderRef.current.slickNext()}
                >
                  <svg aria-hidden="true">
                    <use xlinkHref="/assets/media/spritemap.svg#sprite-chevron-right"></use>
                  </svg>
                </button>
              </div>
            </div>
            <div className="carousel__body">
              <Slider {...settings} ref={sliderRef}>
                {matches.map((match, index) => (
                  <div key={index} className="fixtures-header__team">
                    <h2
                      className="fixtures-header__team__title"
                      aria-hidden="true"
                      style={{ marginLeft: "0px" }}
                    >
                      {match.home_team}
                    </h2>
                    <div
                      className="fixtures-header__team__image"
                      style={{ right: "0px" }}
                    >
                      <div className="responsive-image responsive-image--transparent">
                        <div className="responsive-image__preload-ref">
                          <picture>
                            <img
                              className="blur-up false lazyloaded ls-is-cached"
                              src={`http://localhost:3000/loghi/${match.opponent_logo}`}
                              alt={match.away_team}
                            />
                          </picture>
                        </div>
                      </div>
                    </div>
                    <p>{match.match_date}</p>
                    <p>{match.stadium}</p>
                  </div>
                ))}
              </Slider>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

FixturesTeam.propTypes = {
  activeIndex: PropTypes.number,
  onSelectTeam: PropTypes.func,
};

FixturesTeam.defaultProps = {
  activeIndex: 0,
  onSelectTeam: () => {},
};

export default FixturesTeam;
