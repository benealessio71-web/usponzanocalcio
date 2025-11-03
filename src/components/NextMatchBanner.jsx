import React, { useState, useEffect, useRef, useMemo } from "react";
import PropTypes from "prop-types";
import Slider from "react-slick";
import axios from "axios";
import CircleAnimation from "./CircleAnimation";
import "../styles/components/next-match-banner.css";
import "../styles/components/carousel-and-card-content.css";
import "../styles/components/homepage-carousel.css";

const API_BASE = import.meta.env.VITE_API_BASE_URL || "http://localhost:3000";

const SlickPrevArrow = ({ className, onClick }) => (
  <button
    type="button"
    className={`slick-arrow slick-prev ${className ?? ""}`}
    onClick={onClick}
    aria-label="Slide precedente"
  >
    <svg aria-hidden="true">
      <use href="/spritemap.svg#chevron-right-arrow" />
    </svg>
  </button>
);
SlickPrevArrow.propTypes = {
  className: PropTypes.string,
  onClick: PropTypes.func,
};

const SlickNextArrow = ({ className, onClick }) => (
  <button
    type="button"
    className={`slick-arrow slick-next ${className ?? ""}`}
    onClick={onClick}
    aria-label="Slide successiva"
  >
    <svg aria-hidden="true">
      <use href="/spritemap.svg#chevron-right-arrow" />
    </svg>
  </button>
);
SlickNextArrow.propTypes = {
  className: PropTypes.string,
  onClick: PropTypes.func,
};

function NextMatchBanner() {
  const sliderRef = useRef(null);

  const [isAutoplay, setIsAutoplay] = useState(true);
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState(null);
  const [isDotAnimationActive, setIsDotAnimationActive] = useState(true);

  const dateFormatter = useMemo(
    () =>
      new Intl.DateTimeFormat("it-IT", {
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
        timeZone: "Europe/Rome",
      }),
    []
  );
  const formatDateTime = (iso) =>
    iso ? dateFormatter.format(new Date(iso)) : "";

  useEffect(() => {
    const controller = new AbortController();
    (async () => {
      try {
        setLoading(true);
        setErr(null);
        const res = await axios.get(`${API_BASE}/api/matches`, {
          params: { category: "Senior" }, // puoi adattare qui i parametri
          signal: controller.signal,
        });

        // ✅ Mostriamo al massimo 4 partite
        const data = Array.isArray(res.data) ? res.data.slice(0, 4) : [];
        setMatches(data);
      } catch (e) {
        if (e.name !== "CanceledError" && e.name !== "AbortError") {
          console.error("NextMatchBanner: errore fetch:", e);
          setErr("Impossibile caricare le prossime partite.");
        }
      } finally {
        setLoading(false);
      }
    })();
    return () => controller.abort();
  }, []);

  // Se non ci sono partite, creiamo una slide placeholder
  const slides = useMemo(() => {
    if (matches.length > 0) return matches;
    return [
      {
        id: "placeholder",
        my_team_name: "US Ponzano Calcio",
        opponent_team_name: "—",
        opponent_team_logo: "placeholder-logo.png",
        match_competition: "Nessuna partita programmata",
        match_date: "",
        match_location: "",
        _placeholder: true,
      },
    ];
  }, [matches]);

  const hasMultiple = slides.length > 1;

  useEffect(() => {
    const api = sliderRef.current;
    if (!api) return;
    if (isAutoplay && hasMultiple) api.slickPlay?.();
    else api.slickPause?.();
  }, [isAutoplay, hasMultiple]);

  useEffect(() => {
    sliderRef.current?.slickGoTo?.(activeSlideIndex);
    setIsDotAnimationActive(true);
  }, [activeSlideIndex]);

  const settings = useMemo(
    () => ({
      autoplay: isAutoplay && hasMultiple,
      autoplaySpeed: 5000,
      pauseOnHover: true,
      dots: false,
      infinite: hasMultiple,
      speed: 800,
      slidesToShow: 1,
      slidesToScroll: 1,
      prevArrow: hasMultiple ? <SlickPrevArrow /> : null,
      nextArrow: hasMultiple ? <SlickNextArrow /> : null,
      cssEase: "linear",
      beforeChange: () => setIsDotAnimationActive(false),
      afterChange: (index) => {
        setActiveSlideIndex(index);
        setIsDotAnimationActive(true);
      },
      accessibility: true,
      adaptiveHeight: false,
    }),
    [isAutoplay, hasMultiple]
  );

  if (loading) {
    return (
      <div className="home-page-module">
        <div data-habitat="C1">
          <div
            className="next-match-banner"
            aria-busy="true"
            aria-live="polite"
          >
            <div className="carousel__header">
              <p>Caricamento prossime partite…</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const showErrorNote = Boolean(err) && matches.length === 0;

  return (
    <div className="home-page-module-">
      <div data-habitat="C1">
        <div className="next-match-banner" aria-live="polite">
          <div className="carousel gtm-carousel">
            <div className="carousel__header">
              <div className="carousel__controls">
                {hasMultiple && (
                  <>
                    <button
                      type="button"
                      className="carousel__previous-slide"
                      aria-label="Slide precedente"
                      onClick={() => sliderRef.current?.slickPrev?.()}
                    >
                      <svg aria-hidden="true">
                        <use href="/spritemap.svg#chevron-right-arrow" />
                      </svg>
                    </button>
                    <button
                      type="button"
                      className="carousel__next-slide"
                      aria-label="Slide successiva"
                      onClick={() => sliderRef.current?.slickNext?.()}
                    >
                      <svg aria-hidden="true">
                        <use href="/spritemap.svg#chevron-right-arrow" />
                      </svg>
                    </button>
                  </>
                )}
              </div>
              {showErrorNote && (
                <p className="carousel__note" role="status">
                  ⚠️ {err}
                </p>
              )}
            </div>

            <div className="carousel__body">
              <Slider {...settings} ref={sliderRef}>
                {slides.map((match) => (
                  <div key={match.id}>
                    <div className="next-match-slide">
                      <div className="next-match-slide__owner-team">
                        <div className="next-match-slide__owner-team__competition">
                          <div className="responsive-image responsive-image--transparent">
                            <div className="responsive-image__preload-ref" />
                          </div>
                        </div>
                        <div className="next-match-slide__owner-team__content">
                          <p className="next-match-slide__owner-team__content__next-match">
                            {match._placeholder
                              ? "Calendario"
                              : "Prossima partita"}
                          </p>
                          <p className="next-match-slide__owner-team__content__team-name">
                            {match.my_team_name}
                            {!!match.match_competition &&
                              ` - ${match.match_competition}`}
                          </p>
                        </div>
                      </div>

                      <div className="next-match-slide__opposing-team">
                        <div
                          className="link"
                          aria-label={
                            match._placeholder
                              ? "Nessuna partita"
                              : `Logo ${match.opponent_team_name}`
                          }
                        >
                          <img
                            className={match._placeholder ? "" : "lazyload"}
                            {...(match._placeholder
                              ? { src: "/placeholder.png" }
                              : {
                                  "data-src": `${API_BASE}/loghi/${match.opponent_team_logo}`,
                                  src: "/placeholder.png",
                                })}
                            alt={
                              match._placeholder
                                ? "Nessuna partita programmata"
                                : match.opponent_team_name ||
                                  "Logo squadra avversaria"
                            }
                          />
                        </div>
                        <div className="next-match-slide__opposing-team__content">
                          <p className="next-match-slide__opposing-team__content__date">
                            {match._placeholder
                              ? "Al momento non ci sono partite in programma"
                              : formatDateTime(match.match_date)}
                          </p>
                          <div className="next-match-slide__opposing-team__content__team-name">
                            {match._placeholder ? (
                              <span>
                                <LinkLike to="/partitepage"></LinkLike>
                              </span>
                            ) : (
                              <>
                                {match.opponent_team_name}{" "}
                                {match.match_location === "C"
                                  ? "(C)"
                                  : match.match_location === "T"
                                  ? "(T)"
                                  : match.match_location
                                  ? "(N)"
                                  : ""}
                              </>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </Slider>
            </div>
          </div>

          {/* Dots */}
          <div className="next-match-banner-dots">
            <div className="next-match-banner-dots__pause">
              <button
                type="button"
                className="button gtm-cta-click button--default button--has-icon button--icon-only"
                onClick={() =>
                  setIsAutoplay((prev) => {
                    const next = !prev;
                    if (next && hasMultiple) sliderRef.current?.slickPlay?.();
                    else sliderRef.current?.slickPause?.();
                    return next;
                  })
                }
                title={isAutoplay ? "Pausa" : "Riproduci"}
                aria-label={
                  isAutoplay ? "Metti in pausa autoplay" : "Avvia autoplay"
                }
                disabled={!hasMultiple}
              >
                <div className="button__icon-start">
                  <svg aria-hidden="true">
                    <use
                      href={`/spritemap.svg#${isAutoplay ? "pause" : "play"}`}
                    />
                  </svg>
                </div>
              </button>
            </div>

            {hasMultiple ? (
              slides.map((_, index) =>
                activeSlideIndex === index ? (
                  <CircleAnimation
                    key={index}
                    isActive={isDotAnimationActive}
                    isPaused={!isAutoplay || !hasMultiple}
                  />
                ) : (
                  <button
                    key={index}
                    className="next-match-banner-dots__dot"
                    aria-label={`Vai alla slide ${index + 1}`}
                    onClick={() => setActiveSlideIndex(index)}
                  />
                )
              )
            ) : (
              <button
                className="next-match-banner-dots__dot"
                aria-label="Slide corrente"
                disabled
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* Link finto per placeholder */
function LinkLike({ to, children }) {
  return (
    <a href={to} className="link">
      {children}
    </a>
  );
}
LinkLike.propTypes = {
  to: PropTypes.string.isRequired,
  children: PropTypes.node,
};

NextMatchBanner.propTypes = {};

export default NextMatchBanner;
