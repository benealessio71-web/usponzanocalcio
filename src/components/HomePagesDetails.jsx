import React, { useEffect, useRef } from "react";
import PropTypes from "prop-types";
import { motion, useAnimation } from "framer-motion";
import lottie from "lottie-web";
import animationData from "../animations/circle2.json"; // Importa l'animazione JSON

const HomePagesDetails = ({
  slidesData,
  currentSlide,
  setCurrentSlide,
  resetTimer,
  setResetTimer,
}) => {
  const controls = useAnimation();
  const lottieContainerRef = useRef(null); // Riferimento per Lottie-Web
  const animationInstance = useRef(null);

  useEffect(() => {
    // Inizializza l'animazione Lottie
    if (!animationInstance.current) {
      animationInstance.current = lottie.loadAnimation({
        container: lottieContainerRef.current,
        renderer: "svg",
        loop: false,
        autoplay: true, // L'animazione parte automaticamente
        animationData: animationData,
      });
    }

    // Gestisci il cambio slide dopo il completamento dell'animazione
    const timeout = setTimeout(() => {
      setCurrentSlide((prev) => (prev + 1) % slidesData.length);
    }, 10000); // Durata sincronizzata con l'animazione

    return () => {
      clearTimeout(timeout);

      // Cleanup
      if (animationInstance.current) {
        animationInstance.current.destroy();
        animationInstance.current = null;
      }
    };
  }, [setCurrentSlide, slidesData.length]);

  useEffect(() => {
    // Avvia l'animazione ad ogni cambio di slide
    if (animationInstance.current) {
      animationInstance.current.goToAndPlay(0);

      const timeout = setTimeout(() => {
        setCurrentSlide((prev) => (prev + 1) % slidesData.length);
      }, 10000); // Durata sincronizzata con l'animazione

      return () => clearTimeout(timeout);
    }
  }, [currentSlide, setCurrentSlide, slidesData.length]);

 useEffect(() => {
   let isMounted = true;

   if (slidesData.length > 0 && isMounted) {
     controls
       .start({ opacity: 0, x: -100, transition: { duration: 0.5 } })
       .then(() => {
         if (isMounted) {
           controls.start({ opacity: 1, x: 0, transition: { duration: 0.5 } });
         }
       });
   }

   return () => {
     isMounted = false; // Impedisce animazioni dopo lo smontaggio
   };
 }, [currentSlide, controls, slidesData.length]);


  if (slidesData.length === 0) {
    return <div>Loading...</div>;
  }

  return (
    <div className="homepage-carousel__slide-details" aria-live="polite">
      <div
        className="homepage-slide"
        role="group"
        aria-roledescription="carousel"
      >
        <div className="homepage-slide__content">
          <div className="homepage-slide__details">
            {/* Animazione con framer-motion */}
            <motion.div
              initial={{ opacity: 0, x: -100 }}
              animate={slidesData.length > 0 ? controls : undefined} // 🔹 Solo se ci sono dati
              className="homepage-slide__details__category"
            >
              <div className="category-link">
                <a
                  href={slidesData[currentSlide]?.categoryLink || "#"}
                  aria-label={`Categoria: ${
                    slidesData[currentSlide]?.category || "Sconosciuta"
                  }`}
                >
                  {slidesData[currentSlide]?.category ||
                    "Categoria non disponibile"}
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 100 }}
              animate={slidesData.length > 0 ? controls : undefined} // 🔹 Evita animazioni senza dati
              className="homepage-slide__details__title"
            >
              <a
                href={slidesData[currentSlide]?.categoryLink || "#"}
                style={{ textDecoration: "none", color: "inherit" }}
              >
                <h2>
                  {slidesData[currentSlide]?.title || "Titolo non disponibile"}
                </h2>
                <div className="homepage-slide__details__description">
                  <p>
                    {slidesData[currentSlide]?.content ||
                      "Contenuto non disponibile"}
                  </p>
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
              overflow: "hidden",
              margin: "auto",
              outline: "none",
            }}
            aria-hidden="true"
          >
            <div
              ref={lottieContainerRef} // Contenitore per l'animazione Lottie
              style={{
                width: "100%",
                height: "100%",
              }}
            ></div>
          </div>
          <span
            className="homepage-slide__countdown__label"
            style={{ fontSize: "30px", fontWeight: "bold" }}
          >
            Next Story
          </span>
        </div>

        {/* Punti di animazione con framer-motion */}
        <div className="homepage-carousel__dots">
          {slidesData.map((slide, index) => (
            <motion.button
              key={index}
              type="button"
              data-gtm-cta-name="carousel button"
              className={`button gtm-cta-click button--default homepage-carousel__dots__dot ${
                currentSlide === index
                  ? "homepage-carousel__dots__dot--active"
                  : ""
              } button--has-label`}
              style={{
                backgroundColor: currentSlide === index ? "#33ff00" : "#b7c9b3",
                height: "4px",
              }}
              onClick={() => {
                setCurrentSlide(index);
                setResetTimer(true); // Resetta il timer quando cambia la slide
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
