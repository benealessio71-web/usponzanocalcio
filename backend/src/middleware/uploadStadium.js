// src/middlewares/uploadStadium.js
import multer from "multer";
import path from "path";

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(
      null,
      path.resolve(process.cwd(), "../src/db_site/immagini/campi_da_gioco")
    );
  },
  filename: (req, file, cb) => {
    const uniqueName = `${Date.now()}_${file.originalname}`;
    cb(null, uniqueName);
  },
});

const uploadStadium = multer({ storage });

export default uploadStadium;
