// src/middlewares/uploadLogo.js
import multer from "multer";
import path from "path";
import fs from "fs";

// 📁 Cartella reale dove vuoi salvare i loghi (fuori da /backend)
const destinationPath = path.resolve(
  "..",
  "src/db_site/immagini/loghi squadre"
);

// 🛠️ Se non esiste la directory, creala
if (!fs.existsSync(destinationPath)) {
  fs.mkdirSync(destinationPath, { recursive: true });
}

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, destinationPath);
  },
  filename: function (req, file, cb) {
    const ext = path.extname(file.originalname);
    const uniqueName = `${Date.now()}-${file.fieldname}${ext}`;
    cb(null, uniqueName);
  },
});

const uploadLogo = multer({ storage });

export default uploadLogo;
