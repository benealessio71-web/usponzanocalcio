import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

const LeagueTable = ({ leagueTable, teamIdToHighlight, teamLogosPath }) => {
  const [visibleRows, setVisibleRows] = useState({});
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

  return (
    <div className="league-tables__standings">
      <div className="league-table league-table--default league-table--full">
        <div className="league-table__header">
          <div className="league-table__view-more-btn">
            <a href="">
              Classifica Completa
              <svg>
                <title>show more icon</title>
                <use xlinkHref="/assets/media/spritemap.svg#sprite-plus"></use>
              </svg>
            </a>
          </div>
        </div>
        <div className="league-table__inner">
          <div className="table table--fixed-column">
            <div className="table__inner">
              <table>
                <thead>
                  <tr>
                    <th className=""></th>
                    <th className="">G</th>
                    <th className="games">V</th>
                    <th className="">P</th>
                    <th className="">N</th>
                    <th className="">GF</th>
                    <th className="goals">GS</th>
                    <th className="">GD</th>
                    <th className="">PTS</th>
                    <th className="">FORMA</th>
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
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      className={
                        team.id === teamIdToHighlight ? "featured-team" : ""
                      }
                    >
                      <td data-number={index + 1} className="no-change">
                        <div className="team-name">
                          <img
                            src={`${teamLogosPath}/${team.logo_url}`}
                            alt={team.name}
                            className="logo"
                          />
                          <span className="team-name__text team-name__text--long">
                            {team.name}
                          </span>
                          <span className="team-name__text team-name__text--short">
                            {team.short_name}
                          </span>
                        </div>
                      </td>
                      <td>{team.played}</td>
                      <td>{team.won}</td>
                      <td>{team.drawn}</td>
                      <td>{team.lost}</td>
                      <td>{team.goals_for}</td>
                      <td>{team.goals_against}</td>
                      <td>{team.goal_difference}</td>
                      <td>{team.points}</td>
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
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LeagueTable;
