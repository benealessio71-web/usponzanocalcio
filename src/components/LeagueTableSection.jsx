import React, { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";

const LeagueTableSection = ({
  title,
  logoUrl,
  leagueTable,
  teamIdToHighlight,
  teamLogosPath,
  matchDate,
}) => {
  const matchEndDate = new Date(
    new Date(matchDate).getTime() + 2 * 60 * 60 * 1000
  );
  const [visibleRows, setVisibleRows] = useState({});
  const [showFullTable, setShowFullTable] = useState(false);
  const observerRef = useRef([]);

  useEffect(() => {
    observerRef.current = observerRef.current.slice(0, leagueTable.length);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleRows((prev) => ({
              ...prev,
              [entry.target.dataset.index]: true,
            }));
          }
        });
      },
      { threshold: 0.1 }
    );

    observerRef.current.forEach((row) => {
      if (row) observer.observe(row);
    });

    return () => {
      observerRef.current.forEach((row) => {
        if (row) observer.unobserve(row);
      });
    };
  }, [leagueTable]);

  const tableRowVariants = {
    hidden: { opacity: 0, y: 5 },
    visible: { opacity: 1, y: 0 },
  };

  const toggleTableView = (event) => {
    event.preventDefault();
    setShowFullTable((prev) => !prev);
  };

  return (
    <section className="league-tables league-tables--match-center">
      <div className="league-tables__competitions">
        <div className="league-tables__competition">
          <div className="league-tables__title">
            <h3>{title}</h3>
            <div className="responsive-image responsive-image--transparent">
              <div className="responsive-image__preload-ref">
                <img className="blur-up false ls-is-cached lazyloaded" />
              </div>
            </div>
          </div>
          <div className="league-tables__standings">
            <div
              className="
                league-table
                league-table--match-center
                league-table--view-more
                false
                false
                league-table--mobile
                league-table--no-form
              "
            >
              <div className="league-table__header">
                <div className="league-table__view-more-btn">
                  <a href="#" onClick={toggleTableView}>
                    {showFullTable
                      ? "Classifica Completa "
                      : "Classifica Completa "}
                    {showFullTable ? (
                      <svg
                        fill="#000000"
                        version="1.1"
                        width="20px"
                        height="20px"
                        viewBox="0 0 41.756 41.756"
                      >
                        <path
                          d="M41.267,18.557H26.832V4.134C26.832,1.851,24.99,0,22.707,0c-2.283,0-4.124,1.851-4.124,4.135v14.432H4.141
                          c-2.283,0-4.139,1.851-4.138,4.135c-0.001,1.141,0.46,2.187,1.207,2.934c0.748,0.749,1.78,1.222,2.92,1.222h14.453V41.27
                          c0,1.142,0.453,2.176,1.201,2.922c0.748,0.748,1.777,1.211,2.919,1.211c2.282,0,4.129-1.851,4.129-4.133V26.857h14.435
                          c2.283,0,4.134-1.867,4.133-4.15C45.399,20.425,43.548,18.557,41.267,18.557z"
                        />
                      </svg>
                    ) : (
                      <svg
                        fill="#000000"
                        version="1.1"
                        width="10px"
                        height="10px"
                        viewBox="0 0 45.402 45.402"
                      >
                        <path
                          d="M27.948,20.878L40.291,8.536c1.953-1.953,1.953-5.119,0-7.071c-1.951-1.952-5.119-1.952-7.07,0L20.878,13.809L8.535,1.465
                          c-1.951-1.952-5.119-1.952-7.07,0c-1.953,1.953-1.953,5.119,0,7.071l12.342,12.342L1.465,33.22c-1.953,1.953-1.953,5.119,0,7.071
                          C2.44,41.268,3.721,41.755,5,41.755c1.278,0,2.56-0.487,3.535-1.464l12.343-12.342l12.343,12.343
                          c0.976,0.977,2.256,1.464,3.535,1.464s2.56-0.487,3.535-1.464c1.953-1.953,1.953-5.119,0-7.071L27.948,20.878z"
                        />
                      </svg>
                    )}
                  </a>
                </div>
              </div>
              <div className="league-table__inner">
                <div className="table table--fixed-column">
                  <div className="table__inner">
                    <table>
                      <thead>
                        <tr>
                          <th></th>
                          {showFullTable && (
                            <>
                              <th>G</th>
                              <th>V</th>
                              <th>P</th>
                              <th>N</th>
                              <th>GF</th>
                              <th>GS</th>
                              <th>GD</th>
                            </>
                          )}
                          <th>PTS</th>
                          {showFullTable && <th>FORMA</th>}
                        </tr>
                      </thead>
                      <tbody>
                        {leagueTable.map((team, index) => (
                          <motion.tr
                            key={team.id || index}
                            data-index={index}
                            ref={(el) => (observerRef.current[index] = el)}
                            variants={tableRowVariants}
                            initial="hidden"
                            animate={visibleRows[index] ? "visible" : "hidden"}
                            transition={{
                              duration: 0.5,
                              delay: index * 0.1,
                            }}
                            className={
                              team.id === teamIdToHighlight
                                ? "featured-team"
                                : ""
                            }
                          >
                            <td data-number={index + 1} className="no-change">
                              <div className="team-name">
                                <img
                                  src={`${teamLogosPath}/${team.logo_url}`}
                                  alt={team.name}
                                  className="logo"
                                />
                                <span className="team-name__text">
                                  {team.name}
                                </span>
                                <span className="team-name__text team-name__text--short">
                                  {team.short_name}
                                </span>
                              </div>
                            </td>
                            {showFullTable && (
                              <>
                                <td>{team.played}</td>
                                <td>{team.won}</td>
                                <td>{team.drawn}</td>
                                <td>{team.lost}</td>
                                <td>{team.goals_for}</td>
                                <td>{team.goals_against}</td>
                                <td>{team.goal_difference}</td>
                              </>
                            )}
                            <td>{team.points}</td>
                            {showFullTable && (
                              <td className="team-form">
                                {team.form &&
                                  team.form
                                    .split("")
                                    .map((result, idx) => (
                                      <div
                                        key={idx}
                                        title={
                                          result === "W"
                                            ? "Win"
                                            : result === "L"
                                            ? "Loss"
                                            : "Draw"
                                        }
                                        className={`match-form match-form--${result.toLowerCase()}`}
                                      ></div>
                                    ))}
                              </td>
                            )}
                          </motion.tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
            <div className="league-table__timestamp">
              Ultimo aggiornamento: {matchEndDate.toLocaleString()}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LeagueTableSection;
