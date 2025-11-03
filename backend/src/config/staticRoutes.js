import express from "express";
import path from "path";
import fs from "fs";

const router = express.Router();

// 🧠 NOTA: saliamo di un livello rispetto a /backend
// perché i file si trovano in: usponzanocalcio/src/...
const projectRoot = path.resolve(process.cwd(), "..");

// ✅ Percorsi statici corretti (fuori da /backend)
const staticPaths = [
  {
    route: "/loghi",
    dir: path.join(projectRoot, "src/db_site/immagini/loghi squadre"),
  },
  {
    route: "/images/stadiums",
    dir: path.join(projectRoot, "src/db_site/immagini/campi_da_gioco"),
  },
  {
    route: "/competitions_logo",
    dir: path.join(projectRoot, "src/db_site/immagini/competitions_logo"),
  },
  {
    route: "/flags",
    dir: path.join(projectRoot, "src/immagini/flags"),
  },
  {
    route: "/players",
    dir: path.join(projectRoot, "src/immagini/profili_giocatori"),
  },
];

// 🔍 Controllo e montaggio dinamico
staticPaths.forEach(({ route, dir }) => {
  console.log(`🧭 Verifica path: ${dir}`);

  if (fs.existsSync(dir)) {
    console.log(`✅ Static mount: ${route} → ${dir}`);
    router.use(route, express.static(dir));
  } else {
    console.warn(`❌ Path non trovato per ${route}: ${dir}`);
  }
});

export default router;
