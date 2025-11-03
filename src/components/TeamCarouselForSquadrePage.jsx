import React, { useRef, useEffect, useState } from "react";
import Slider from "react-slick";

const teamData = [
  {
    name: "Prima Squadra",
    key: "primasquadra",
    imageUrl: "src/db_site/immagini/calciatore4.png",
    alt: "Prima Squadra",
  },
  {
    name: "Juniores",
    key: "juniores",
    imageUrl: "src/db_site/immagini/calciatore1.png",
    alt: "Juniores",
  },
  {
    name: "Allievi",
    key: "allievi",
    imageUrl: "src/db_site/immagini/calciatore2.png",
    alt: "Allievi",
  },
  {
    name: "Giovanissimi",
    key: "giovanissimi",
    imageUrl: "src/db_site/immagini/calciatore3.png",
    alt: "Giovanissimi",
  },
];

const TeamCarouselForSquadrePage = ({
  activeIndex = 0,
  onTeamChange = () => {},
}) => {
  const sliderRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(activeIndex);

  useEffect(() => {
    setCurrentIndex(activeIndex);
    if (sliderRef.current) {
      sliderRef.current.slickGoTo(activeIndex); // Sincronizzazione dell'indice con lo slider
    }
  }, [activeIndex]);

  const handlePrevClick = () => {
    const newIndex = (currentIndex - 1 + teamData.length) % teamData.length;
    setCurrentIndex(newIndex);
    onTeamChange(teamData[newIndex].key, newIndex); // Cambio squadra
  };

  const handleNextClick = () => {
    const newIndex = (currentIndex + 1) % teamData.length;
    setCurrentIndex(newIndex);
    onTeamChange(teamData[newIndex].key, newIndex); // Cambio squadra
  };

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    ref: sliderRef,
    afterChange: (index) => {
      setCurrentIndex(index); // Aggiorna lo stato con l'indice corrente
      onTeamChange(teamData[index].key, index); // Aggiorna la squadra selezionata
    },
    appendDots: (dots) => (
      <ul className="slick-dots">
        {dots.map((dot, index) => (
          <li
            key={teamData[index].key}
            className={`fixtures-header__dot ${
              index === currentIndex ? "slick-active" : ""
            }`}
            onClick={() => sliderRef.current.slickGoTo(index)}
          >
            {teamData[index].name}
          </li>
        ))}
      </ul>
    ),
    customPaging: (i) => <button>{teamData[i].name}</button>, // Stessi bottoni del carosello originale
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
                  onClick={handlePrevClick}
                >
                  <svg aria-hidden="true">
                    <use xlinkHref="./src/assets/media/spritemap.svg#sprite-chevron-right"></use>
                  </svg>
                </button>
                <button
                  type="button"
                  className="carousel__next-slide"
                  aria-label="next"
                  onClick={handleNextClick}
                >
                  <svg aria-hidden="true">
                    <use xlinkHref="./src/assets/media/spritemap.svg#sprite-chevron-right"></use>
                  </svg>
                </button>
              </div>
            </div>
            <div className="carousel__body">
              <Slider {...settings}>
                {teamData.map((team) => (
                  <div key={team.key} className="fixtures-header__team">
                    <h2
                      className="fixtures-header__team__title"
                      aria-hidden="true"
                    >
                      {team.name}
                    </h2>
                    <div className="fixtures-header__team__image">
                      <div className="responsive-image responsive-image--transparent">
                        <div className="responsive-image__preload-ref">
                          <picture>
                            <img src={team.imageUrl} alt={team.alt} />
                          </picture>
                        </div>
                      </div>
                    </div>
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

export default TeamCarouselForSquadrePage;
