// src/controllers/uploadController.js

export const uploadStadiumImage = (req, res) => {
  if (!req.file) {
    return res
      .status(400)
      .json({ success: false, message: "Nessun file caricato" });
  }

  res.json({ success: true, filename: req.file.filename });
};
// controllers/uploadController.js
export const uploadTeamLogo = (req, res) => {
  if (!req.file) {
    return res.status(400).json({
      success: false,
      message: "Nessun file ricevuto",
    });
  }

  return res.status(200).json({
    success: true,
    filename: req.file.filename,
    message: "Logo caricato con successo",
  });
};
