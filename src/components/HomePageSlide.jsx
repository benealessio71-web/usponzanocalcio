import React, { useRef, useEffect, useState, useMemo } from "react";
import Slider from "react-slick";
import HomePagesDetails from "./HomePagesDetails";
import HomePageClassifica from "./HomePageClassifica";

const API_BASE = import.meta.env.VITE_API_BASE_URL || "http://localhost:3000";

const HomePageSlide = () => {
  const sliderRef = useRef(null);
  const [slidesData, setSlidesData] = useState([]);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [resetTimer, setResetTimer] = useState(false);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState(null);

  // carica slide + immagini
  useEffect(() => {
    const controller = new AbortController();
    (async () => {
      try {
        setLoading(true);
        setErr(null);
        const res = await fetch(`${API_BASE}/api/slides-with-images`, {
          signal: controller.signal,
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        setSlidesData(Array.isArray(data) ? data : []);
      } catch (e) {
        if (e.name !== "AbortError") {
          console.error("Errore nel recupero delle slide:", e);
          setErr("Impossibile caricare le slide in questo momento.");
          setSlidesData([]);
        }
      } finally {
        setLoading(false);
      }
    })();
    return () => controller.abort();
  }, []);

  const hasMultiple = slidesData.length > 1;

  // timer manuale: avanza ogni 10s solo se ci sono almeno 2 slide
  useEffect(() => {
    if (!hasMultiple) return;
    const id = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slidesData.length);
      setResetTimer(true);
    }, 10000);
    return () => clearInterval(id);
  }, [slidesData.length, hasMultiple]);

  // sincronizza lo slider con lo stato currentSlide
  useEffect(() => {
    sliderRef.current?.slickGoTo?.(currentSlide);
  }, [currentSlide]);

  const goNext = () => {
    if (!slidesData.length) return;
    setCurrentSlide((prev) => (prev + 1) % slidesData.length);
    setResetTimer(true);
  };

  const goPrev = () => {
    if (!slidesData.length) return;
    setCurrentSlide(
      (prev) => (prev - 1 + slidesData.length) % slidesData.length
    );
    setResetTimer(true);
  };

  const settings = useMemo(
    () => ({
      dots: hasMultiple,
      infinite: hasMultiple,
      speed: 500,
      slidesToShow: 1,
      slidesToScroll: 1,
      autoplay: false, // usiamo il nostro setInterval
      fade: true,
      beforeChange: (_current, next) => {
        // se l’utente interagisce con i dots, aggiorniamo lo stato
        setCurrentSlide(next);
        setResetTimer(true);
      },
      arrows: false, // frecce custom fuori da Slick
      accessibility: true,
      adaptiveHeight: false,
    }),
    [hasMultiple]
  );

  // placeholder se non ci sono slide
  const slides = slidesData.length
    ? slidesData
    : [
        {
          story_id: "placeholder",
          image_src: "/media/images/placeholder-hero.jpg",
          image_alt: "Nessuna slide disponibile",
          _placeholder: true,
        },
      ];

  return (
    <div data-habitat="C1">
      <div className="homepage-carousel">
        <div className="carousel gtm-carousel">
          <div className="carousel__header">
            <div className="carousel__controls">
              <button
                type="button"
                className="carousel__previous-slide"
                aria-label="Slide precedente"
                onClick={goPrev}
                disabled={!hasMultiple}
              >
                <svg aria-hidden="true">
                  <use href="/spritemap.svg#rightlinearrow-right-arrow"></use>
                </svg>
              </button>
              <button
                type="button"
                className="carousel__next-slide"
                aria-label="Slide successiva"
                onClick={goNext}
                disabled={!hasMultiple}
              >
                <svg aria-hidden="true">
                  <use href="/spritemap.svg#rightlinearrow-right-arrow"></use>
                </svg>
              </button>
            </div>
            {loading && (
              <p className="carousel__note" role="status">
                Caricamento in corso…
              </p>
            )}
            {err && (
              <p className="carousel__note" role="status">
                ⚠️ {err}
              </p>
            )}
          </div>

          <div className="carousel__body" aria-live="polite">
            <Slider {...settings} ref={sliderRef}>
              {slides.map((slide) => (
                <div key={slide.story_id}>
                  <div className="homepage-slide">
                    <div className="homepage-slide__image">
                      <div className="responsive-image responsive-image--transparent">
                        <div className="responsive-image__preload-ref">
                          <picture>
                            {/* Se hai versioni responsive, aggiungi <source> qui */}
                            <img
                              src={slide.image_src}
                              alt={slide.image_alt || "Slide"}
                              loading="lazy"
                              decoding="async"
                              style={{
                                width: "100%",
                                height: "auto",
                                display: "block",
                              }}
                            />
                          </picture>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </Slider>
          </div>
        </div>
      </div>

      {/* Moduli di dettaglio/classifica (rimangono visibili anche se placeholder) */}
      <HomePagesDetails
        slidesData={slidesData}
        currentSlide={currentSlide}
        setCurrentSlide={setCurrentSlide}
        resetTimer={resetTimer}
        setResetTimer={setResetTimer}
      />

      <HomePageClassifica />
    </div>
  );
};

export default HomePageSlide;
