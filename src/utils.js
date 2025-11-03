// src/utils.js

export const teamIndexMap = {
  primasquadra: 0,
  juniores: 1,
  allievi: 2,
  giovanissimi: 3,
};

export const getActiveIndex = (team) => {
  return teamIndexMap[team] || 0;
};
