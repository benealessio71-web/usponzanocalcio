import React from "react";
import Slider from "react-slick";
import { Link } from "react-router-dom";
import "../styles/components/team-navigation-module.css";

const TeamNavigationModule = () => {
  const cardsData = [
    {
      src: "/public/media/images/profili_giocatori/ChatGPT Image 26 ott 2025, 01_07_10.png",
      alt: "Prima Squadra",
      title: "Prima Squadra",
      id: "primasquadra",
    },
    {
      src: "/public/media/images/profili_giocatori/ChatGPT Image 26 ott 2025, 01_16_15.png",
      alt: "Juniores U19",
      title: "Juniores U19",
      id: "juniores",
    },
    {
      src: "/public/media/images/profili_giocatori/ChatGPT Image 26 ott 2025, 01_18_34.png",
      alt: "Allievi U17",
      title: "Allievi U17",
      id: "allievi",
    },
    {
      src: "/public/media/images/profili_giocatori/ChatGPT Image 26 ott 2025, 01_21_47.png",
      alt: "Giovanissimi U15",
      title: "Giovanissimi U15",
      id: "giovanissimi",
    },
  ];

  const settings = {
    dots: false,
    arrows: false,
    infinite: false,
    speed: 500,
    slidesToShow: cardsData.length,
    slidesToScroll: 1,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };

  return (
    <div data-habitat="C1">
      <div className="team-navigation-module team-navigation-module--homepage team-navigation-module--is-module">
        <div
          className="team-navigation-module__bg-image"
          style={{ top: "20px" }}
        ></div>
        <h3 className="team-navigation-module__title">Squadre</h3>
        <Slider {...settings}>
          {cardsData.map((card, index) => (
            <div key={index}>
              <div className="team-navigation-card">
                <img
                  src={card.src}
                  alt={card.alt}
                  className="responsive-image--transparent lazyload lazyload blur-up false"
                />
                <h3 className="team-navigation-card__title">{card.title}</h3>
                <Link
                  className="link team-navigation-card__link"
                  to={`/squadrepage?team=${card.id}`}
                >
                  <span>{card.title}</span>
                </Link>
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </div>
  );
};

export default TeamNavigationModule;
