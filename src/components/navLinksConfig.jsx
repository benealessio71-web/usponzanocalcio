export const siteLinks = [
  { to: "/newspage", label: "News" },
  { to: "/guardaeascoltapage", label: "Guarda e Ascolta" },
  { to: "/allvideopage", label: "Tutti i Video" },
  { to: "/squadrepage", label: "Squadre" },
  { to: "/partitepage", label: "Partite" },
  { to: "/nexteventpage", label: "Prossimi Eventi" },
  { to: "/eventhospitalpage", label: "Eventi Ospitati dal Ponzano Calcio" },
  { to: "/organigrammapage", label: "Organigramma" },
  { to: "/partnerspage", label: "Partners" },
  { to: "/gotostadiospage", label: "Arrivare allo Stadio" },
  // Altri link...
];

export const menuLinks = [
  { to: "/newspage", label: "News" },
  {
    to: "/playpage",
    label: "Ponzano Calcio Play",
    subLinks: [
      { to: "/guardaeascoltapage", label: "Guarda e Ascolta" },
      { to: "/allvideopage", label: "Tutti i Video" },
    ],
  },
  { to: "/squadrepage", label: "Squadre" },
  { to: "/partitepage", label: "Partite" },
  {
    to: "/eventipage",
    label: "Eventi",
    subLinks: [
      { to: "/nexteventpage", label: "Prossimi Eventi" },
      { to: "/eventhospitalpage", label: "Eventi Ospitati dal Ponzano Calcio" },
    ],
  },
  {
    to: "/societapage",
    label: "Società",
    subLinks: [
      { to: "/organigrammapage", label: "Organigramma" },
      { to: "/partnerspage", label: "Partners" },
    ],
  },
  {
    to: "/stadiospage",
    label: "Stadio",
    subLinks: [
      { to: "/gotostadiospage", label: "Arrivare allo Stadio" },
    ],
  },

  // Altri menu...
];

export const mobileMenuLinks = [
  { to: "/Natale", label: "Natale" },
  { to: "/Programmazione", label: "Programmazione" },
];
