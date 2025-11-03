export const TEAM_DATA = {
  "Prima Squadra": { id: 13, slug: "primasquadra" },
  Juniores: { id: 12, slug: "juniores" },
  Allievi: { id: 11, slug: "allievi" },
  Giovanissimi: { id: 9, slug: "giovanissimi" },
};

export const DEFAULT_TEAM = "Prima Squadra";

// helper opzionale
export const getTeamBySlug = (slug) =>
  Object.entries(TEAM_DATA).find(
    ([name, data]) => data.slug.toLowerCase() === slug?.toLowerCase()
  )?.[0] || DEFAULT_TEAM;
