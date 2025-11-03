// UnderConstructionImage.jsx
import React from "react";

const UnderConstructionImage = () => {
  return (
    <img
      src="../../src/immagini/unnamed.jpg"
      alt="Under Construction"
      style={{
        width: "100%", // Larghezza del contenitore
        height: "100%", // Altezza del contenitore
        backgroundSize: "cover", // Adatta l'immagine per coprire l'intero contenitore mantenendo le proporzioni
        backgroundPosition: "center", // Posiziona l'immagine al centro del contenitore
      }}
    />
  );
};

export default UnderConstructionImage;
