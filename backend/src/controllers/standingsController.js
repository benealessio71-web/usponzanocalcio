import db from "../config/db.js";

export const getStandings = (req, res) => {
  const { competition_id, season_id, date_time } = req.query;

  if (!competition_id || !season_id) {
    return res.status(400).json({
      error: "competition_id e season_id sono richiesti",
    });
  }

  const query = `
    SELECT 
      t.id,
      t.official_name AS name,
      COALESCE(t.logo_url, '38900.png') AS logo_url,
      COALESCE(SUM(cm.match_id IS NOT NULL), 0) AS played,
      COALESCE(SUM(CASE 
              WHEN cm.home_team_id = t.id AND cm.home_score > cm.away_score THEN 1
              WHEN cm.away_team_id = t.id AND cm.away_score > cm.home_score THEN 1
              ELSE 0 
          END), 0) AS won,
      COALESCE(SUM(CASE 
              WHEN cm.home_team_id = t.id AND cm.home_score < cm.away_score THEN 1
              WHEN cm.away_team_id = t.id AND cm.away_score < cm.home_score THEN 1
              ELSE 0 
          END), 0) AS lost,
      COALESCE(SUM(CASE WHEN cm.home_score = cm.away_score THEN 1 ELSE 0 END), 0) AS drawn,
      COALESCE(SUM(CASE 
              WHEN cm.home_team_id = t.id THEN cm.home_score 
              ELSE cm.away_score 
          END), 0) AS goals_for,
      COALESCE(SUM(CASE 
              WHEN cm.home_team_id = t.id THEN cm.away_score 
              ELSE cm.home_score 
          END), 0) AS goals_against,
      COALESCE(SUM(CASE 
              WHEN cm.home_team_id = t.id THEN cm.home_score - cm.away_score 
              ELSE cm.away_score - cm.home_score 
          END), 0) AS goal_difference,
      COALESCE(SUM(CASE 
              WHEN cm.home_team_id = t.id AND cm.home_score > cm.away_score THEN 3
              WHEN cm.away_team_id = t.id AND cm.away_score > cm.home_score THEN 3
              WHEN cm.home_score = cm.away_score THEN 1
              ELSE 0 
          END), 0) AS points,
      CASE
          WHEN COUNT(cm.match_id) >= 5 THEN
              SUBSTRING(
                  GROUP_CONCAT(
                      CASE
                          WHEN cm.home_team_id = t.id AND cm.home_score > cm.away_score THEN 'W'
                          WHEN cm.away_team_id = t.id AND cm.away_score > cm.home_score THEN 'W'
                          WHEN cm.home_team_id = t.id AND cm.home_score < cm.away_score THEN 'L'
                          WHEN cm.away_team_id = t.id AND cm.away_score < cm.home_score THEN 'L'
                          ELSE 'D'
                      END
                      ORDER BY cm.date_time DESC 
                      SEPARATOR ''
                  ), 1, 5
              )
          ELSE NULL
      END AS form,
      c.competition_logo_url AS competition_logo_url,
      cm.group_letter
    FROM opponents t
    LEFT JOIN competition_matches cm 
      ON (cm.home_team_id = t.id OR cm.away_team_id = t.id) 
      AND cm.competition_id = ? 
      AND cm.season_id = ? 
      AND cm.date_time <= ?
    JOIN competitions c ON c.id = ?
    WHERE EXISTS (
      SELECT 1
      FROM competition_matches cm2
      WHERE (cm2.home_team_id = t.id OR cm2.away_team_id = t.id) 
      AND cm2.competition_id = ? 
      AND cm2.season_id = ?
    )
    GROUP BY 
      t.id, t.official_name, t.logo_url, 
      cm.group_letter, cm.competition_id, cm.season_id, 
      c.competition_logo_url
    ORDER BY points DESC, goal_difference DESC, goals_for DESC, t.official_name ASC;
  `;

  const dateLimit = date_time
    ? new Date(date_time).toISOString()
    : new Date().toISOString();

  const params = [
    competition_id,
    season_id,
    dateLimit,
    competition_id,
    competition_id,
    season_id,
  ];

  db.query(query, params, (err, results) => {
    if (err) {
      console.error("❌ Errore getStandings:", err);
      return res.status(500).json({ error: "Errore nel recupero classifica" });
    }

    const standings = results.map((team, index) => ({
      dataNumber: index + 1,
      ...team,
    }));

    res.json(standings);
  });
};

export const updateStandings = (req, res) => {
  const { competition_id, season_id } = req.body;

  const query = `
    SELECT 
      home_team_id AS team_id,
      SUM(home_score > away_score) AS won,
      SUM(home_score = away_score) AS drawn,
      SUM(home_score < away_score) AS lost,
      SUM(home_score) AS goals_for,
      SUM(away_score) AS goals_against,
      COUNT(*) AS played,
      SUM(
        CASE 
          WHEN home_score > away_score THEN 3
          WHEN home_score = away_score THEN 1
          ELSE 0
        END
      ) AS points
    FROM competition_matches
    WHERE competition_id = ? AND season_id = ?
    GROUP BY home_team_id
    UNION ALL
    SELECT 
      away_team_id AS team_id,
      SUM(away_score > home_score) AS won,
      SUM(away_score = home_score) AS drawn,
      SUM(away_score < home_score) AS lost,
      SUM(away_score) AS goals_for,
      SUM(home_score) AS goals_against,
      COUNT(*) AS played,
      SUM(
        CASE 
          WHEN away_score > home_score THEN 3
          WHEN away_score = home_score THEN 1
          ELSE 0
        END
      ) AS points
    FROM competition_matches
    WHERE competition_id = ? AND season_id = ?
    GROUP BY away_team_id
  `;

  db.query(
    query,
    [competition_id, season_id, competition_id, season_id],
    (err, results) => {
      if (err) {
        console.error("Errore nell'estrazione dei dati delle partite:", err);
        res.status(500).send("Errore del server");
        return;
      }

      const standingsUpdates = results.map((row) => {
        return new Promise((resolve, reject) => {
          const updateQuery = `
            INSERT INTO standings (competition_id, season_id, id_standing, played, won, drawn, lost, goals_for, goals_against, goal_difference, points)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            ON DUPLICATE KEY UPDATE 
              played = VALUES(played),
              won = VALUES(won),
              drawn = VALUES(drawn),
              lost = VALUES(lost),
              goals_for = VALUES(goals_for),
              goals_against = VALUES(goals_against),
              goal_difference = VALUES(goal_difference),
              points = VALUES(points)
          `;
          const goalDifference = row.goals_for - row.goals_against;
          db.query(
            updateQuery,
            [
              competition_id,
              season_id,
              row.team_id,
              row.played,
              row.won,
              row.drawn,
              row.lost,
              row.goals_for,
              row.goals_against,
              goalDifference,
              row.points,
            ],
            (updateErr) => {
              if (updateErr) {
                reject(updateErr);
              } else {
                resolve();
              }
            }
          );
        });
      });

      Promise.all(standingsUpdates)
        .then(() => {
          res.status(200).send("Classifica aggiornata con successo");
        })
        .catch((updateErr) => {
          console.error(
            "Errore nell'aggiornamento della classifica:",
            updateErr
          );
          res
            .status(500)
            .send(
              "Errore del server durante l'aggiornamento delle classifiche"
            );
        });
    }
  );
};
