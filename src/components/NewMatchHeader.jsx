import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import NewMatchHeaderFooter from "./NewMatchHeaderFooter";
import Slider from "react-slick";

const NewMatchHeader = ({ match_id, matchData }) => {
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
          const updatedVideos = response.data.map((video) => ({
            ...video,
            link: `http://localhost:3000/video${video.link}`, // Assicura il link completo
            thumbnail: `http://localhost:3000/thumbnail${video.thumbnail}`, // Assicura il link completo dell'immagine
          }));
          console.log("Video con URL completo:", updatedVideos);
          setVideos(updatedVideos);
        })
        .catch((error) => {
          console.error("Errore nel recupero dei video:", error);
        });
    }
  }, [match_id]);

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
          {/* Passa matchData a NewMatchHeaderFooter */}
          {matchData && (
            <NewMatchHeaderFooter matchId={match_id} matchData={matchData} />
          )}
          {/* Inserisci i dettagli della competizione */}
        </div>
        <div className="match-header__details">
          <div className="match-header__details-match">
            <div className="match-header__competition">
              {competitionType && <div>{competitionType}</div>}
              {competition && <div>{competition}</div>}
              {group && <div>{group}</div>}
            </div>
          </div>
        </div>
        <div className="match-header__ctas">
          <Link
            to="/partitepage"
            className="button gtm-cta-click button--primary  button--has-label button--has-icon button--animate-icon"
          >
            <div className="button__label">Centro Partite</div>
            <div className="button__icon-end">
              <svg width="24" height="24" viewBox="0 0 24 24">
                <title>Centro Partite</title>
                <path
                  fill="#00a10e"
                  d="M12 2L10.59 3.41L16.17 9H2V11H16.17L10.59 16.59L12 18L20 10L12 2Z"
                />
              </svg>
            </div>
          </Link>
        </div>
      </div>
    </header>
  );
};

export default NewMatchHeader;
