import React from "react";

// Funzione per formattare il giorno, mese e orario
const formatMatchDate = (matchDate) => {
  if (!matchDate) return { day: null, month: null, time: null, weekday: null };

  const date = new Date(matchDate);

  if (isNaN(date)) {
    console.error("Data non valida:", matchDate);
    return { day: null, month: null, time: null, weekday: null };
  }

  const day = date.getDate(); 
  const month = date.toLocaleString("it-IT", { month: "short" }); // Mese abbreviato (es. "Sep")
  const time = date.toLocaleString("it-IT", {
    hour: "numeric",
    minute: "numeric",
    hour24: true,
  }); 
  const weekday = date.toLocaleDateString("it-IT", { weekday: "long" }); // Giorno della settimana

  return { day, month, time, weekday };
};

const MatchDetails = ({ matchData }) => {
  console.log("Dati del match:", matchData); // Aggiungi questo log per verificare i dati

  if (!matchData || !matchData.match_date) {
    console.warn("Dati della partita o match_date non disponibili.");
    return <div>Informazioni non disponibili</div>;
  }

  const { day, month, time, weekday } = formatMatchDate(matchData.match_date);

  return (
    <div className="ticketing-info">
      {/* Titolo della sezione Ticketing */}
      <div className="ticketing-info__title">
        <h3>Biglietti &amp; Ospitalità</h3>
      </div>

      {/* Lista delle informazioni sui ticket */}
      <div className="ticket-info-list">
        <div className="ticket-info-list__title">
          <h4>Data di vendita</h4>
        </div>
        {/* Informazioni sui ticket in vendita */}
        <div
          className="react-reveal shortFadeInUp"
          style={{
            animationDuration: "1000ms",
            animationDelay: "0ms",
            animationIterationCount: 1,
            opacity: 1,
          }}
        >
          <div className="ticket-info">
            <div className="ticket-info__details">
              <div className="ticket-info__calendar">
                <span className="ticket-info__calendar__day">{day}</span>
                <span className="ticket-info__calendar__month">{month}</span>
              </div>
              <div>
                <div className="ticket-info__date">
                  {weekday} ({time})
                </div>
                <div className="ticket-info__title"></div>
              </div>
            </div>
            <div className="ticket-info__status">
              {/*<span className="label label--sold-out"></span>*/}
            </div>
          </div>
        </div>
      </div>

      {/* Sezione per le informazioni aggiuntive sui ticket */}
      <div className="ticketing-info__title">
        <h3></h3>
      </div>
      <div className="ticketing-info__details">
        <h5>Spiegazioni sui biglietti</h5>
        <p>Scoprite i nostri tipi di biglietti e come acquistarli</p>
        <a
          className="link link--has-icon"
          target="_self"
          href="https://www.southamptonfc.com/en/southampton-vs-manchester-united"
          rel="noreferrer"
        >
          <span>Maggiori informazioni</span>
          <div className="link__icon link__icon--after">
            <svg
              width="800px"
              height="800px"
              viewBox="0 0 20 20"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <title>Maggiori informazioni</title>
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M9.46967 5.46967C9.76256 5.17678 10.2374 5.17678 10.5303 5.46967L16.5303 11.4697C16.8232 11.7626 16.8232 12.2374 16.5303 12.5303L10.5303 18.5303C10.2374 18.8232 9.76256 18.8232 9.46967 18.5303C9.17678 18.2374 9.17678 17.7626 9.46967 17.4697L14.9393 12L9.46967 6.53033C9.17678 6.23744 9.17678 5.76256 9.46967 5.46967Z"
                fill="#585d59"
              />
            </svg>
          </div>
        </a>
      </div>
    </div>
  );
};

export default MatchDetails;
