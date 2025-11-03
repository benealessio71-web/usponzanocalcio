import React from "react";
import { Player } from "lottie-react";
import animationData from "../assets/media/AnimationLoading.json"; // Percorso al file JSON

const Loader = () => {
  return (
    <div style={styles.loaderContainer}>
      <Player autoplay loop src={animationData} style={styles.animation} />
      <p style={styles.text}>Caricamento in corso...</p>
    </div>
  );
};

const styles = {
  loaderContainer: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    height: "100vh",
    backgroundColor: "#f5f5f5", // Colore di sfondo opzionale
  },
  animation: {
    width: "200px",
    height: "200px",
  },
  text: {
    marginTop: "20px",
    fontSize: "1.2rem",
    color: "#555",
  },
};

export default Loader;
