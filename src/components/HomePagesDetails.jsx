import React, { useEffect, useRef } from "react";
import PropTypes from "prop-types";
import { motion, useAnimation } from "framer-motion";
import lottie from "lottie-web";
import animationData from "../animations/circle2.json";

const HomePagesDetails = ({
  slidesData,
  currentSlide,
  setCurrentSlide,
  resetTimer,
  setResetTimer,
}) => {
  const controls = useAnimation();
  const lottieContainerRef = useRef(null);
  const animationInstance = useRef(null);

  useEffect(() => {
    // Inizializza una sola volta
    animationInstance.current = lottie.loadAnimation({
      container: lottieContainerRef.current,
      renderer: "svg",
      loop: false,
      autoplay: true,
      animationData,
    });

    return () => {
      animationInstance.current?.destroy();
    };
  }, []);

  useEffect(() => {
    if (animationInstance.current) {
      animationInstance.current.goToAndPlay(0);
    }

    const timeout = setTimeout(() => {
      setCurrentSlide((prev) => (prev + 1) % slidesData.length);
    }, 10000);

    return () => clearTimeout(timeout);
  }, [currentSlide, slidesData.length]);

  useEffect(() => {
    controls
      .start({ opacity: 0, x: -100, transition: { duration: 0.5 } })
      .then(() => {
        controls.start({ opacity: 1, x: 0, transition: { duration: 0.5 } });
      });
  }, [currentSlide]);

  if (!slidesData.length) return <div>Loading…</div>;

  const slide = slidesData[currentSlide] || {};

  return (
    <div className="homepage-carousel__slide-details" aria-live="polite">
      <div
        className="homepage-slide"
        role="group"
        aria-roledescription="carousel"
      >
        <div className="homepage-slide__content">
          <div className="homepage-slide__details">
            <motion.div
              initial={{ opacity: 0, x: -100 }}
              animate={controls}
              className="homepage-slide__details__category"
            >
              <div className="category-link">
                <a
                  href={slide.categoryLink || "#"}
                  aria-label={`Categoria: ${slide.category || "Sconosciuta"}`}
                >
                  {slide.category || "Categoria non disponibile"}
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 100 }}
              animate={controls}
              className="homepage-slide__details__title"
            >
              <a
                href={slide.categoryLink || "#"}
                style={{ textDecoration: "none", color: "inherit" }}
              >
                <h2>{slide.title || "Titolo non disponibile"}</h2>
                <div className="homepage-slide__details__description">
                  <p>{slide.content || "Contenuto non disponibile"}</p>
                </div>
              </a>
            </motion.div>
          </div>
        </div>

        <div className="homepage-slide__countdown">
          <div
            style={{
              width: "30px",
              height: "30px",
              margin: "auto",
              overflow: "hidden",
            }}
          >
            <div
              ref={lottieContainerRef}
              style={{ width: "100%", height: "100%" }}
            />
          </div>
          <span
            className="homepage-slide__countdown__label"
            style={{ fontSize: "30px", fontWeight: "bold" }}
          >
            Next Story
          </span>
        </div>

        <div className="homepage-carousel__dots">
          {slidesData.map((_, index) => (
            <motion.button
              key={index}
              type="button"
              className={`button homepage-carousel__dots__dot ${
                currentSlide === index
                  ? "homepage-carousel__dots__dot--active"
                  : ""
              }`}
              style={{
                backgroundColor: currentSlide === index ? "#33ff00" : "#b7c9b3",
                height: "4px",
              }}
              onClick={() => {
                setCurrentSlide(index);
                setResetTimer(true);
              }}
              aria-label={`Vai alla slide ${index + 1}`}
              initial={{ scale: 1 }}
              animate={{ scale: currentSlide === index ? 1.5 : 1 }}
              transition={{ duration: 0.5 }}
            >
              <div className="button__label">carousel button</div>
            </motion.button>
          ))}
        </div>
      </div>
    </div>
  );
};

HomePagesDetails.propTypes = {
  slidesData: PropTypes.array.isRequired,
  currentSlide: PropTypes.number.isRequired,
  setCurrentSlide: PropTypes.func.isRequired,
  resetTimer: PropTypes.bool.isRequired,
  setResetTimer: PropTypes.func.isRequired,
};

export default HomePagesDetails;
