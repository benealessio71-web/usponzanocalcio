import React, {
  useEffect,
  useMemo,
  useRef,
  useState,
  useCallback,
} from "react";
import { Link } from "react-router-dom";
import { Splide, SplideSlide } from "@splidejs/react-splide";
import axios from "axios";
import "../styles/components/fixtures-summary.css";

const API_BASE = import.meta.env.VITE_API_BASE_URL || "http://localhost:3000";

const TABS = [
  { label: "Prima Squadra", category: "Prima Squadra" },
  { label: "Juniores U19", category: "Under 19" },
  { label: "Allievi U17", category: "Under 17" },
  { label: "Giovanissimi U15", category: "Under 15" },
];

function FixturesHome() {
  const [selectedTab, setSelectedTab] = useState(0);
  const [cache, setCache] = useState({}); // { [category]: fixtures[] }
  const [fixtures, setFixtures] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState(null);

  const [isMobile, setIsMobile] = useState(
    typeof window !== "undefined"
      ? window.matchMedia("(max-width: 768px)").matches
      : false
  );
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const dropdownRef = useRef(null);

  const curCategory = TABS[selectedTab].category;

  // Resize listener con matchMedia
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 768px)");
    const onChange = (e) => setIsMobile(e.matches);
    mq.addEventListener?.("change", onChange);
    mq.addListener?.(onChange); // fallback
    setIsMobile(mq.matches);
    return () => {
      mq.removeEventListener?.("change", onChange);
      mq.removeListener?.(onChange);
    };
  }, []);

  // Click esterno per chiudere il menu mobile
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsMobileMenuOpen(false);
      }
    };
    if (isMobileMenuOpen)
      document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isMobileMenuOpen]);

  // Fetch con cache per categoria
  const fetchFixtures = useCallback(async (category, signal) => {
    try {
      setLoading(true);
      setErr(null);
      const res = await axios.get(`${API_BASE}/api/matches/upcoming`, {
        signal,
      });

      const rows = Array.isArray(res.data) ? res.data : [];

      const allMatches = Array.isArray(res.data) ? res.data : [];

      const filtered = allMatches.filter(
        (match) => match.home_team === category
      );

      const formatted = filtered.map((match) => {
        const d = new Date(match.match_date);
        const time = d.toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        });
        const date = d.toLocaleDateString("it-IT", {
          weekday: "short",
          day: "numeric",
          month: "short",
          year: "numeric",
        });
        return {
          id: match.id,
          name: match.away_team,
          image: `${API_BASE}/loghi/${match.opponent_logo}`,
          ora_inizio: time,
          kick_off: date,
          competition: match.competition,
          centro_match: `/matchpage?matchId=${match.id}`,
        };
      });

      setCache((prev) => ({ ...prev, [category]: formatted }));
      setFixtures(formatted);
    } catch (e) {
      if (e.name !== "CanceledError" && e.name !== "AbortError") {
        console.error("Error fetching fixtures:", e);
        setErr("Impossibile caricare le prossime partite.");
        setFixtures([]);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  // Carica dati quando cambia tab (usa cache se presente)
  useEffect(() => {
    const controller = new AbortController();
    const cached = cache[curCategory];
    if (cached) {
      setFixtures(cached);
      setLoading(false);
      setErr(null);
    } else {
      fetchFixtures(curCategory, controller.signal);
    }
    return () => controller.abort();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedTab]);

  // Accessibilità tablist
  const renderTabs = () =>
    TABS.map((tab, index) => (
      <button
        key={tab.category}
        role="tab"
        aria-selected={index === selectedTab}
        aria-controls={`panel-${index}`}
        id={`tab-${index}`}
        type="button"
        className={`tabs__button${
          index === selectedTab ? " tabs__button--selected" : ""
        }`}
        onClick={() => setSelectedTab(index)}
      >
        {tab.label}
      </button>
    ));

  const showArrows = fixtures.length > 1;

  const splideOptions = useMemo(
    () => ({
      type: "slide",
      perPage: 3,
      perMove: 1,
      gap: "20px",
      pagination: false,
      arrows: showArrows,
      start: 0,
      focus: "center",
      padding: "0px",
      breakpoints: {
        1024: { perPage: 2, gap: "16px" },
        768: { perPage: 1, gap: "12px" },
      },
    }),
    [showArrows]
  );

  return (
    <div data-habitat="C1">
      <section className="fixture-summary  fixture-summaryfalse">
        <h3 className="fixture-summary__title">Prossime Partite</h3>

        {/* Tabs Mobile */}
        {isMobile && (
          <div className="mobile-tab-toggle" ref={dropdownRef}>
            <button
              className="mobile-tab-button"
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              aria-haspopup="listbox"
              aria-expanded={isMobileMenuOpen}
              aria-controls="category-listbox"
            >
              {TABS[selectedTab].label} ▼
            </button>
            {isMobileMenuOpen && (
              <ul
                id="category-listbox"
                className={`mobile-tab-dropdown open`}
                role="listbox"
              >
                {TABS.map((tab, index) => (
                  <li key={tab.category}>
                    <button
                      className="mobile-tab-option"
                      role="option"
                      aria-selected={index === selectedTab}
                      onClick={() => {
                        setSelectedTab(index);
                        setIsMobileMenuOpen(false);
                      }}
                    >
                      {tab.label}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}

        {/* Tabs Desktop */}
        {!isMobile && (
          <div className="fixture-summary__tabs">
            <div className="tabs">
              <div className="container">
                <div className="undefined tabs__nav">
                  <div className="tabs__buttons-container">
                    <div
                      className="tabs__buttons"
                      role="tablist"
                      aria-label="Categorie squadre"
                    >
                      {renderTabs()}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Panel */}
        <div
          className="tabs__panel"
          id={`panel-${selectedTab}`}
          role="tabpanel"
          aria-labelledby={`tab-${selectedTab}`}
        >
          <div className="container">
            {/* Stato di caricamento/errore */}
            {loading && (
              <p className="carousel__note" role="status">
                Caricamento…
              </p>
            )}
            {err && !loading && (
              <p className="carousel__note" role="status">
                ⚠️ {err}
              </p>
            )}

            <div className="fixture-cards">
              <Splide
                options={splideOptions}
                aria-label={`Carosello ${TABS[selectedTab].label}`}
              >
                {(fixtures.length
                  ? fixtures
                  : [
                      {
                        id: "placeholder",
                        name: "Nessuna partita in programma",
                        image: "/assets/media/placeholder.png",
                        ora_inizio: "",
                        kick_off: "Torna più tardi per aggiornamenti",
                        competition: "",
                        centro_match: "/partitepage",
                        _placeholder: true,
                      },
                    ]
                ).map((event) => {
                  const isPlaceholder = Boolean(event._placeholder);
                  return (
                    <SplideSlide key={event.id}>
                      <div
                        className={`upcoming-match-card ${
                          isPlaceholder
                            ? "upcoming-match-card--placeholder"
                            : ""
                        }`}
                      >
                        <img
                          className="upcoming-match-card__crest"
                          src={event.image}
                          alt={event.name}
                          loading="lazy"
                          decoding="async"
                          onError={(e) => {
                            e.currentTarget.src =
                              "/assets/media/placeholder.png";
                          }}
                        />
                        <p className="upcoming-match-card__kick-off">
                          {event.ora_inizio && <span>{event.ora_inizio}</span>}
                          {event.ora_inizio && " / "}
                          {event.kick_off}
                        </p>
                        <h3 className="upcoming-match-card__club-name">
                          {event.name}
                        </h3>
                        {event.competition && (
                          <p className="upcoming-match-card__competition">
                            {event.competition}
                          </p>
                        )}
                        <div className="upcoming-match-card__ctas">
                          {isPlaceholder ? (
                            <Link
                              className="upcoming-match-card__cta"
                              to="/partitepage"
                            >
                              Vai al calendario
                              <svg aria-hidden="true">
                                <use href="/spritemap.svg#chevron-right-arrow" />
                              </svg>
                            </Link>
                          ) : (
                            <Link
                              className="upcoming-match-card__cta"
                              to={event.centro_match}
                            >
                              Centro Match
                              <svg aria-hidden="true">
                                <use href="/spritemap.svg#chevron-right-arrow" />
                              </svg>
                            </Link>
                          )}
                        </div>
                      </div>
                    </SplideSlide>
                  );
                })}
              </Splide>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default FixturesHome;
