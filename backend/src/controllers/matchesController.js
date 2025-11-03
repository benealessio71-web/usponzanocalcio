import db from "../config/db.js";
import path from "path";

export const getMatches = (req, res) => {
  const query = `
    SELECT 
      s.id,
      t.category AS my_team_name,
      o.official_name AS opponent_team_name,
      DATE_FORMAT(s.match_date, '%Y-%m-%d %H:%i') AS match_date,
      o.stadium AS stadium,
      o.logo_url AS opponent_team_logo,
      s.match_location,
      s.competition AS match_competition
    FROM schedule s
    JOIN teams t ON s.team_id = t.id
    JOIN opponents o ON s.opponent_id = o.id
    WHERE s.match_date > NOW()
    ORDER BY s.match_date ASC
    LIMIT 4
  `;

  db.query(query, [], (err, results) => {
    if (err) {
      console.error("Errore nella query:", err);
      return res.status(500).send("Errore del server");
    }

    results.forEach((result) => {
      result.opponent_team_logo = path.basename(result.opponent_team_logo);
    });

    res.json(results);
  });
};

export const getNextMatch = (req, res) => {
  const query = `
    SELECT 
      s.match_date,
      o.official_name AS opponent_name,
      o.logo_url AS opponent_logo,
      s.match_location,
      s.competition,
      o.stadium AS stadium
    FROM schedule s
    JOIN opponents o ON s.opponent_id = o.id
    WHERE s.match_date > NOW()
    ORDER BY s.match_date ASC
    LIMIT 1
  `;

  db.query(query, (err, results) => {
    if (err) {
      console.error("Errore nella query:", err);
      return res.status(500).send("Errore del server");
    }

    if (results.length > 0) {
      results[0].opponent_logo = path.basename(results[0].opponent_logo);
    }

    res.json(results[0]);
  });
};

export const getPastMatches = (req, res) => {
  const { teamId, seasonId } = req.query;

  let query = `
    SELECT 
      s.id,
      s.match_date,
      t.category AS home_team,
      o.official_name AS away_team,
      IF(s.match_location = 'C', 
        IF(s.team_id BETWEEN 1 AND 25, 
          (SELECT stadium FROM opponents WHERE id = 38900), 
          t.stadium
        ), 
        o.stadium
      ) AS stadium,
      s.match_location,
      s.competition,
      o.logo_url AS opponent_logo,
      s.home_team_score,
      s.away_team_score
    FROM schedule s
    JOIN teams t ON s.team_id = t.id
    JOIN opponents o ON s.opponent_id = o.id
    WHERE s.match_date < NOW()
    AND s.season_id = ?
    AND s.team_id = ?
    ORDER BY s.match_date DESC
  `;

  db.query(query, [seasonId, teamId], (err, results) => {
    if (err) {
      console.error("Errore nell'esecuzione della query:", err);
      return res.status(500).send("Errore del server");
    }

    results.forEach((result) => {
      result.opponent_logo = path.basename(result.opponent_logo);
    });

    res.json(results);
  });
};

export const getUpcomingMatches = (req, res) => {
  const query = `
    SELECT 
      s.id,
      s.match_date,
      t.category AS home_team,
      o.official_name AS away_team,
      IF(s.match_location = 'C', 
        IF(s.team_id BETWEEN 1 AND 25, 
          (SELECT stadium FROM opponents WHERE id = 38900), 
          t.stadium
        ), 
        o.stadium
      ) AS stadium,
      s.match_location,
      s.competition,
      o.logo_url AS opponent_logo
    FROM schedule s
    JOIN teams t ON s.team_id = t.id
    JOIN opponents o ON s.opponent_id = o.id
    WHERE s.match_date > NOW()
    ORDER BY s.match_date ASC
  `;

  db.query(query, (err, results) => {
    if (err) {
      console.error("❌ Errore query upcoming matches:", err);
      return res.status(500).json({ error: "Errore del server" });
    }

    results.forEach((match) => {
      match.opponent_logo = path.basename(match.opponent_logo);
    });

    res.json(results);
  });
};

export const getMatchById = (req, res) => {
  const matchId = req.params.id;

  const query = `
    WITH ranked_standings AS (
      SELECT id_standing, competition_id, season_id,
             RANK() OVER (PARTITION BY competition_id, season_id ORDER BY points DESC, goal_difference DESC, goals_for DESC, official_name ASC) AS position
      FROM standings
      WHERE competition_id = (SELECT competition_id FROM schedule WHERE id = ?)
        AND season_id = (SELECT season_id FROM schedule WHERE id = ?)
    )
    SELECT 
      s.id, 
      s.match_date, 
      s.home_team_score AS home_score, 
      s.away_team_score AS away_score, 
      s.match_location, 
      s.competition_id,
      CASE
        WHEN s.competition_id BETWEEN 1 AND 31 THEN 'Campionato'
        WHEN s.competition_id = 32 THEN 'Coppa'
        ELSE 'Torneo'
      END AS competition_type,
      s.competition,
      s.group_letter,
      s.season_id,
      s.matchday,

      'US Ponzano Calcio' AS home_team_name, 
      '38900' AS home_team_id, 
      COALESCE(hs.played, 0) AS home_team_played, 
      COALESCE(hs.points, 0) AS home_team_points, 
      COALESCE(hs.goal_difference, 0) AS home_team_goal_difference, 
      COALESCE(hs.goals_for, 0) AS home_team_goals_for, 
      pos_home.position AS home_team_position, 

      o.official_name AS opponent_team_name, 
      o.logo_url AS opponent_team_logo, 
      COALESCE(os.played, 0) AS away_team_played, 
      COALESCE(os.points, 0) AS away_team_points, 
      COALESCE(os.goal_difference, 0) AS away_team_goal_difference, 
      COALESCE(os.goals_for, 0) AS away_team_goals_for, 
      pos_away.position AS away_team_position,

      CASE 
        WHEN s.match_location = 'C' THEN (SELECT stadium FROM opponents WHERE id = 38900)
        ELSE o.stadium 
      END AS stadium,
      CASE 
        WHEN s.match_location = 'C' THEN (SELECT stadium_image_url FROM opponents WHERE id = 38900)
        ELSE o.stadium_image_url 
      END AS stadium_image_url,

      r.name, r.assistant1, r.assistant2

    FROM schedule s
    JOIN opponents o ON s.opponent_id = o.id
    LEFT JOIN referees r ON s.referee_id = r.id
    LEFT JOIN standings hs ON hs.id_standing = 38900
      AND hs.competition_id = s.competition_id
      AND hs.season_id = s.season_id
    LEFT JOIN standings os ON os.id_standing = o.id
      AND os.competition_id = s.competition_id
      AND os.season_id = s.season_id
    LEFT JOIN ranked_standings pos_home ON pos_home.id_standing = hs.id_standing
      AND pos_home.competition_id = s.competition_id
      AND pos_home.season_id = s.season_id
    LEFT JOIN ranked_standings pos_away ON pos_away.id_standing = os.id_standing
      AND pos_away.competition_id = s.competition_id
      AND pos_away.season_id = s.season_id

    WHERE s.id = ?
  `;

  db.query(query, [matchId, matchId, matchId], (err, results) => {
    if (err) {
      console.error("❌ Errore nella query match by ID:", err);
      return res.status(500).json({ error: "Errore del server" });
    }

    if (results.length === 0) {
      return res.status(404).json({ error: "Partita non trovata" });
    }

    const result = results[0];
    result.opponent_team_logo = path.basename(result.opponent_team_logo);
    result.stadium_image_url = path.basename(result.stadium_image_url || "");

    res.json(result);
  });
};
export const getNewMatchById = (req, res) => {
  const matchId = req.params.id;

  const query = `
    WITH ranked_standings AS (
      SELECT 
        id_standing, 
        competition_id, 
        season_id,
        RANK() OVER (
          PARTITION BY competition_id, season_id 
          ORDER BY points DESC, goal_difference DESC, goals_for DESC, official_name ASC
        ) AS position
      FROM standings
      WHERE competition_id = (SELECT competition_id FROM schedule WHERE id = ?)
        AND season_id = (SELECT season_id FROM schedule WHERE id = ?)
    )

    SELECT 
      s.id, 
      s.match_date, 
      s.home_team_score AS home_score, 
      s.away_team_score AS away_score, 
      s.match_location, 
      s.competition_id,

      CASE
        WHEN s.competition_id BETWEEN 1 AND 31 THEN 'Campionato'
        WHEN s.competition_id = 32 THEN 'Coppa'
        ELSE 'Torneo'
      END AS competition_type,

      s.competition,
      s.group_letter,
      s.season_id,

      'US Ponzano Calcio' AS home_team_name, 
      '38900' AS home_team_id, 
      COALESCE(hs.played, 0) AS home_team_played, 
      COALESCE(hs.points, 0) AS home_team_points, 
      COALESCE(hs.goal_difference, 0) AS home_team_goal_difference, 
      COALESCE(hs.goals_for, 0) AS home_team_goals_for, 
      pos_home.position AS home_team_position, 

      o.id AS opponent_team_id,
      o.official_name AS opponent_team_name, 
      o.logo_url AS opponent_team_logo, 
      COALESCE(os.played, 0) AS away_team_played, 
      COALESCE(os.points, 0) AS away_team_points, 
      COALESCE(os.goal_difference, 0) AS away_team_goal_difference, 
      COALESCE(os.goals_for, 0) AS away_team_goals_for, 
      pos_away.position AS away_team_position,

      CASE 
        WHEN s.match_location = 'C' THEN (SELECT stadium FROM opponents WHERE id = 38900)
        ELSE o.stadium 
      END AS stadium,

      CASE 
        WHEN s.match_location = 'C' THEN (SELECT stadium_image_url FROM opponents WHERE id = 38900)
        ELSE o.stadium_image_url 
      END AS stadium_image_url

    FROM schedule s
    JOIN opponents o ON s.opponent_id = o.id
    LEFT JOIN standings hs ON hs.id_standing = 38900
      AND hs.competition_id = s.competition_id
      AND hs.season_id = s.season_id
    LEFT JOIN standings os ON os.id_standing = o.id
      AND os.competition_id = s.competition_id
      AND os.season_id = s.season_id
    LEFT JOIN ranked_standings pos_home ON pos_home.id_standing = hs.id_standing
    LEFT JOIN ranked_standings pos_away ON pos_away.id_standing = os.id_standing
    WHERE s.id = ?
  `;

  db.query(query, [matchId, matchId, matchId], (err, results) => {
    if (err) {
      console.error("❌ Errore nella query new-match:", err);
      return res.status(500).json({ error: "Errore del server" });
    }

    if (results.length === 0) {
      return res.status(404).json({ error: "Partita non trovata" });
    }

    const result = results[0];
    result.opponent_team_logo = result.opponent_team_logo
      ? path.basename(result.opponent_team_logo)
      : null;

    result.stadium_image_url = result.stadium_image_url
      ? path.basename(result.stadium_image_url)
      : null;

    res.json(result);
  });
};
export const getDynamicMatchStandingsByMatchId = (req, res) => {
  const matchId = req.params.id;

  const scheduleQuery = `
    SELECT 
      s.competition_id,
      s.season_id,
      s.opponent_id,
      s.match_date
    FROM schedule s
    WHERE s.id = ?
  `;

  db.query(scheduleQuery, [matchId], (err, scheduleResults) => {
    if (err) {
      console.error("❌ Errore nella query schedule:", err);
      return res
        .status(500)
        .json({ error: "Errore nel recupero dati partita" });
    }

    if (scheduleResults.length === 0) {
      return res.status(404).json({ error: "Partita non trovata" });
    }

    const match = scheduleResults[0];
    console.log("🟢 Match info:", match);

    const { competition_id, season_id, opponent_id, match_date } = match;

    const standingsQuery = `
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
        END AS form
      FROM opponents t
      LEFT JOIN competition_matches cm 
        ON (cm.home_team_id = t.id OR cm.away_team_id = t.id) 
        AND cm.competition_id = ? 
        AND cm.season_id = ? 
        AND cm.date_time <= ?
      WHERE t.id IN (?, ?)
      GROUP BY t.id
    `;

    const params = [
      competition_id,
      season_id,
      new Date(match_date).toISOString(),
      38900, // Ponzano
      opponent_id,
    ];

    db.query(standingsQuery, params, (err, results) => {
      if (err) {
        console.error("❌ Errore nella query standings dinamica:", err);
        return res
          .status(500)
          .json({ error: "Errore nel recupero classifica" });
      }
      console.log("📊 Risultati classifica dinamica:", results);

      if (!results || results.length === 0) {
        return res.status(404).json({ error: "Classifica non trovata" });
      }

      const home = results.find((t) => t.id === 38900);
      const away = results.find((t) => t.id === Number(opponent_id));

      res.json({ home, away });
    });
  });
};

export const getMatchStandingsByMatchId = (req, res) => {
  const matchId = req.params.id;

  const query = `
    WITH 
    match_info AS (
      SELECT 
        id AS match_id,
        team_id AS home_team_id,
        CAST(opponent_id AS UNSIGNED) AS away_team_id,
        competition_id,
        season_id
      FROM schedule
      WHERE id = ?
    ),
    ranked_standings AS (
      SELECT 
        s.id_standing,
        s.official_name,
        s.competition_id,
        s.season_id,
        s.played,
        s.points,
        s.goal_difference,
        s.goals_for,
        RANK() OVER (
          PARTITION BY s.competition_id, s.season_id 
          ORDER BY s.points DESC, s.goal_difference DESC, s.goals_for DESC, s.official_name ASC
        ) AS position
      FROM standings s
    )
    SELECT 
      rs.id_standing AS team_id,
      rs.official_name,
      rs.played,
      rs.points,
      rs.goal_difference,
      rs.goals_for,
      rs.position,
      CASE 
        WHEN rs.id_standing = mi.home_team_id THEN 'home'
        WHEN rs.id_standing = mi.away_team_id THEN 'away'
        ELSE 'unknown'
      END AS team_role
    FROM match_info mi
    JOIN ranked_standings rs 
      ON rs.competition_id = mi.competition_id 
     AND rs.season_id = mi.season_id 
     AND (rs.id_standing = mi.home_team_id OR rs.id_standing = mi.away_team_id);
  `;

  db.query(query, [matchId], (err, results) => {
    if (err) {
      console.error("❌ Errore nella query standings:", err);
      return res.status(500).json({ error: "Errore del server" });
    }

    if (!results || results.length === 0) {
      return res.status(404).json({ error: "Nessuna classifica trovata" });
    }

    const home = results.find((r) => r.team_role === "home");
    const away = results.find((r) => r.team_role === "away");

    res.json({ home, away });
  });
};

export const getLastMatchAgainstOpponent = (req, res) => {
  const opponentId = req.params.opponent_id || req.params.opponentId;

  const query = `
    (
      SELECT match_id AS id, home_team_id, away_team_id, home_score AS home_team_score, 
        away_score AS away_team_score, date_time AS match_date
      FROM competition_matches
      WHERE (home_team_id = 38900 OR away_team_id = 38900)
        AND (home_team_id = ? OR away_team_id = ?)
        AND date_time < NOW()
      ORDER BY date_time  DESC
      LIMIT 1
    )
    UNION ALL
    (
      SELECT id, team_id AS home_team_id, opponent_id AS away_team_id, 
        home_team_score, away_team_score, match_date
      FROM schedule
      WHERE opponent_id = ?
        AND match_date < NOW()
      ORDER BY match_date DESC
      LIMIT 1
    )
    UNION ALL
    (
      SELECT id, team_id AS home_team_id, opponent_id AS away_team_id, 
        home_team_score, away_team_score, match_date
      FROM archived_schedule
      WHERE opponent_id = ?
        AND match_date < NOW()
      ORDER BY match_date DESC
      LIMIT 1
    )
    ORDER BY match_date DESC
    LIMIT 1;
  `;

  db.query(
    query,
    [opponentId, opponentId, opponentId, opponentId],
    (err, results) => {
      if (err) {
        console.error(
          "❌ Errore nella query getLastMatchAgainstOpponent:",
          err
        );
        return res.status(500).json({ error: "Errore del server" });
      }

      if (!results || results.length === 0) {
        return res.status(404).json({ error: "Nessuna partita trovata" });
      }

      res.json(results[0]);
    }
  );
};
export const getMatchesModule = (req, res) => {
  const { teamId, seasonId } = req.query;

  if (!teamId || !seasonId) {
    return res.status(400).json({ error: "Parametri mancanti" });
  }

  const query = `
    SELECT 
      s.id,
      s.match_date,
      t.category AS my_team_name,
      o.official_name AS opponent_team_name,
      o.stadium AS stadium,
      s.match_location,
      s.competition AS match_competition,
      o.logo_url AS opponent_team_logo
    FROM schedule s
    JOIN teams t ON s.team_id = t.id
    JOIN opponents o ON s.opponent_id = o.id
    WHERE s.match_date > NOW()
      AND s.season_id = ?
      AND s.team_id = ?
    ORDER BY s.match_date ASC
  `;

  db.query(query, [seasonId, teamId], (err, results) => {
    if (err) {
      console.error("❌ Errore nella query getMatchesModule:", err);
      return res.status(500).json({ error: "Errore nel server" });
    }

    const normalized = results.map((row) => ({
      ...row,
      opponent_team_logo: row.opponent_team_logo
        ? path.basename(row.opponent_team_logo)
        : null,
    }));

    res.json(normalized);
  });
};
export const getMatchVideos = (req, res) => {
  const matchId = req.params.id; // <— usiamo :id, non :match_id

  const query = `
    SELECT 
      title,
      thumbnail_url AS thumbnail,
      video_url AS link,
      duration,
      category,
      category_url,
      upload_date
    FROM match_videos
    WHERE match_id = ?
  `;

  db.query(query, [matchId], (err, results) => {
    if (err) {
      console.error("❌ Errore nella query dei video:", err);
      return res
        .status(500)
        .json({ error: "Errore durante il recupero dei video della partita." });
    }

    // ✅ Se non ci sono video → restituiamo array vuoto
    if (results.length === 0) {
      return res.status(200).json([]); // <-- niente 404
    }

    const videos = results.map((video) => ({
      title: video.title,
      thumbnail: video.thumbnail,
      link: video.link,
      duration: video.duration,
      category: video.category,
      categoryUrl: video.category_url,
      date: video.upload_date,
      formattedDate: new Date(video.upload_date).toLocaleDateString("it-IT", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }),
    }));

    res.json(videos);
  });
};
export const getMatchEvents = (req, res) => {
  const matchId = req.params.id;

  const query = `
    SELECT 
      me.id,
      me.team_type,
      me.player_name,
      IF(me.team_type = 'home', tl.player_id, op.id) AS player_id,
      IFNULL(me.minute, '') AS minute,
      me.extra_time, 
      me.is_extra_time, 
      me.is_penalty, 
      me.is_own_goal, 
      me.event_type,
      me.player_in_name,
      IF(me.team_type = 'home', tl_in.player_id, op_in.id) AS player_in_id,
      me.player_out_name,
      IF(me.team_type = 'home', tl_out.player_id, op_out.id) AS player_out_id
    FROM 
      match_events me
      LEFT JOIN team_lineup tl 
        ON me.team_lineup_id = tl.id AND me.team_type = 'home'
      LEFT JOIN opponent_players op 
        ON me.opponent_player_id = op.id AND me.team_type = 'away'
      LEFT JOIN team_lineup tl_in 
        ON me.player_in_name = tl_in.last_name 
        AND tl_in.match_id = me.match_id 
        AND me.team_type = 'home'
      LEFT JOIN opponent_players op_in 
        ON me.player_in_name = op_in.last_name 
        AND op_in.match_id = me.match_id 
        AND me.team_type = 'away'
      LEFT JOIN team_lineup tl_out 
        ON me.player_out_name = tl_out.last_name 
        AND tl_out.match_id = me.match_id 
        AND me.team_type = 'home'
      LEFT JOIN opponent_players op_out 
        ON me.player_out_name = op_out.last_name 
        AND op_out.match_id = me.match_id 
        AND me.team_type = 'away'
    WHERE 
      me.match_id = ?
  `;

  db.query(query, [matchId], (err, results) => {
    if (err) {
      console.error("❌ Errore nel recupero degli eventi:", err);
      return res.status(500).json({
        error: "Errore durante il recupero degli eventi della partita.",
      });
    }

    // ✅ Nessun evento → array vuoto, non 404
    if (results.length === 0) {
      return res.status(200).json([]); // <-- più pulito per il frontend
    }

    res.json(results);
  });
};
