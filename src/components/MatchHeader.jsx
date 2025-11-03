import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import MatchHeaderFooter from "./MatchHeaderFooter";
import Slider from "react-slick";

const MatchHeader = ({ match_id, matchData }) => {
  const [stadiumImage, setStadiumImage] = useState("");
  const [videos, setVideos] = useState([]);
  let sliderRef = React.useRef(null);

  // Controllo se matchData è disponibile
  if (!matchData) {
    console.log(
      "matchData non disponibile, non posso visualizzare il contenuto"
    );
    return <div>Caricamento in corso...</div>; // Mostra un caricamento finché i dati non arrivano
  }

  // Recupero dei video correlati
  useEffect(() => {
    if (match_id) {
      axios
        .get(`http://localhost:3000/match/${match_id}/videos`)
        .then((response) => {
          if (!Array.isArray(response.data)) {
            console.warn(
              "La risposta dell'API non è un array. Impostazione videos a []"
            );
            setVideos([]);
            return;
          }

          const updatedVideos = response.data.map((video) => ({
            ...video,
            link: `http://localhost:3000/video${video.link}`,
            thumbnail: `http://localhost:3000/thumbnail${video.thumbnail}`,
          }));
          setVideos(updatedVideos);
        })
        .catch((error) => {
          if (error.response?.status === 404) {
            console.warn("Nessun video trovato per questa partita.");
            setVideos([]); // ✅ Evita crash impostando un array vuoto
          } else {
            console.error("Errore nel recupero dei video:", error);
          }
        });
    }
  }, [match_id]);

  // Impostazioni per il carosello dei video
  const videoCarouselSettings = {
    infinite: false,
    speed: 500,
    slidesToShow: 2,
    slidesToScroll: 1,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };

  // Gestione dell'immagine dello stadio (con fallback)
  const stadiumImageUrl = matchData?.stadium_image_url || "default_stadium.jpg";

  // Dati relativi alla competizione
  const competitionType =
    matchData?.competition_type || "Competizione sconosciuta";
  const competition = matchData?.competition || "Competizione non definita";
  const group = matchData?.group_letter
    ? `Girone ${matchData.group_letter}`
    : "";

  return (
    <header className="match-header">
      <div className="match-header__supergraphic">
        <div className="responsive-image responsive-image--transparent">
          <div className="responsive-image__preload-ref">
            {stadiumImageUrl ? (
              <picture>
                <source
                  media="(min-width: 1440px)"
                  srcSet={`http://localhost:3000/images/stadiums/w_1500/${stadiumImageUrl.replace(
                    ".jpg",
                    "-1500.jpg"
                  )}`}
                />
                <source
                  media="(min-width: 768px)"
                  srcSet={`http://localhost:3000/images/stadiums/${stadiumImageUrl.replace(
                    ".jpg",
                    "-1000.jpg"
                  )}`}
                />
                <img
                  src={`http://localhost:3000/images/stadiums/${stadiumImageUrl.replace(
                    ".jpg",
                    "-1500.jpg"
                  )}`}
                  alt="Stadio"
                  className="blur-up false ls-is-cached lazyloaded"
                />
              </picture>
            ) : (
              <p>Nessuna immagine disponibile</p>
            )}
          </div>
        </div>
      </div>

      <div className="match-header__container">
        <div className="match-header__footer">
          {/* Passa matchData a MatchHeaderFooter */}
          {matchData && (
            <MatchHeaderFooter matchId={match_id} matchData={matchData} />
          )}

          {/* Inserisci i dettagli della competizione */}
          <div className="match-header__details">
            <div className="match-header__details-match">
              <div className="match-header__competition">
                {competitionType && <div>{competitionType}</div>}{" "}
                {/* Es. "Campionato" */}
                {competition && <div>{competition}</div>}{" "}
                {/* Es. "Prima Categoria" */}
                {group && <div>{group}</div>} {/* Es. "Girone G" */}
              </div>

              {/* Dettagli sugli arbitri (mostra solo se presenti) */}
              <div className="match-header__referee">
                {matchData?.name && <div>Arbitro: {matchData.name}</div>}
                {matchData?.assistant1 && (
                  <div>Assistente 1: {matchData.assistant1}</div>
                )}
                {matchData?.assistant2 && (
                  <div>Assistente 2: {matchData.assistant2}</div>
                )}
              </div>
            </div>
          </div>
        </div>
        <div className="match-header__ctas">
          <a
            className="button gtm-cta-click button--primary  button--has-label button--has-icon button--animate-icon"
            href="{video.id}"
            style={{ backgroundColor: "#fcffbb", color: "#585d59" }}
          >
            <div className="button__label">Centro Partite</div>
            <div className="button__icon-end">
              <svg
                width="800px"
                height="800px"
                viewBox="0 0 20 20"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
              >
                <path
                  stroke="#04a20f"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M2 10h16m0 0l-7-7m7 7l-7 7"
                />
              </svg>
            </div>
          </a>
        </div>
        {/* Sezione carosello dei video */}
        {videos.length > 0 && (
          <div className="related-match-vidoes">
            <div className="carousel gtm-carousel">
              <div className="carousel__header">
                <div className="carousel__controls">
                  <button
                    className="carousel__previous-slide "
                    type="button"
                    aria-label="Precedente"
                    style={{ backgroundColor: "#fcffbb", color: "#00a10e" }}
                  >
                    <svg aria-hidden="true">
                      <use href="/spritemap.svg#chevron-right-arrow"></use>
                    </svg>
                  </button>
                  <button
                    className="carousel__next-slide "
                    type="button"
                    aria-label="Successivo"
                    style={{ backgroundColor: "#fcffbb", color: "#00a10e" }}
                  >
                    <svg aria-hidden="true">
                      <use href="/spritemap.svg#chevron-right-arrow"></use>
                    </svg>
                  </button>
                </div>
              </div>
              <div className="carousel__body">
                <Slider {...videoCarouselSettings} ref={sliderRef}>
                  {videos.map((video, index) => (
                    <div className="video-card" key={video.id || index}>
                      {" "}
                      {/* Fallback all'indice */}
                      {/* Aggiungi una key unica */}
                      <div className="video-card__image">
                        <div className="responsive-image responsive-image--transparent">
                          <div className="responsive-image__preload-ref">
                            <img
                              className="blur-up false ls-is-cached lazyloaded"
                              src={video.thumbnail}
                              alt={video.title}
                            />
                          </div>
                        </div>
                        <div className="video-card__video-duration">
                          <div className="video-card__video-duration__icon">
                            <svg
                              width="20px"
                              height="20px"
                              viewBox="0 0 8 8"
                              xmlns="http://www.w3.org/2000/svg"
                            >
                              <polygon points="0 0 0 8 8 4" fill="#FFFFFF" />
                            </svg>
                          </div>
                          <div className="video-card__video-duration__time">
                            {video.duration}
                          </div>
                        </div>
                      </div>
                      <div className="video-card__details">
                        <div className="video-card__category">
                          <div className="category-link">
                            <a href="{alla pagina della squadra}">
                              {video.category}
                            </a>
                          </div>
                        </div>
                        <div className="video-card__title">{video.title}</div>
                        <div className="video-card__footer">
                          <div className="video-card__footer__video-duration">
                            {video.duration}
                          </div>
                          <div className="video-card__date">
                            <time className="date-label">
                              {new Date(video.date)
                                .toLocaleDateString("it-IT", {
                                  day: "2-digit",
                                  month: "short",
                                })
                                .replace(".", "") +
                                " '" +
                                new Date(video.date)
                                  .getFullYear()
                                  .toString()
                                  .slice(-2)}
                            </time>
                          </div>
                        </div>
                      </div>
                      <a
                        className="video-card__floating-link"
                        href={video.link}
                      >
                        <span className="visually-hidden">{video.title}</span>
                      </a>
                    </div>
                  ))}
                </Slider>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default MatchHeader;
