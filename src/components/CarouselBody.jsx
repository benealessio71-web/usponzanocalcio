import React from "react";
import Slider from "react-slick";
//import "slick-carousel/slick/slick.css";
//import "slick-carousel/slick/slick-theme.css";

// Componente CarouselBody per gestire il corpo del carosello
function CarouselBody({ children }) {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    style: {
      width: "9144px",
      opacity: 1,
      transform: "translate3d(-1016px, 0px, 0px)",
    },
  };

  return <Slider {...settings}>{children}</Slider>;
}

export default CarouselBody;
