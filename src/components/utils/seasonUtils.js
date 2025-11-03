// src/utils/seasonUtils.js

/**
 * Genera stagioni calcistiche fino alla stagione attuale inclusa
 * Esempio: se siamo nel 2025 → la stagione corrente è 2025/26
 * @param {number} count - Numero di stagioni da includere (default: 5)
 * @param {boolean} descending - Ordine (true = più recente per primo)
 * @returns {Array} - Array di stagioni [{ id, name }]
 */
export const generatePastSeasons = (count = 5, descending = true) => {
  const seasons = [];
  const currentYear = new Date().getFullYear();

  // La stagione calcistica comincia nell'anno corrente e finisce nell'anno successivo
  for (let i = 0; i < count; i++) {
    const startYear = currentYear - i;
    const endYear = startYear + 1;
    seasons.push({
      id: i + 1,
      name: `${startYear}/${endYear.toString().slice(-2)}`,
    });
  }

  return descending ? seasons : seasons.reverse();
};
