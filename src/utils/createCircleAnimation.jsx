import lottie from "lottie-web";

const createCircleAnimation = (container) => {
  return lottie.loadAnimation({
    container: container, // Riferimento al contenitore DOM
    renderer: "svg",
    loop: true,
    autoplay: true,
    animationData: {
      v: "5.7.5",
      fr: 30,
      ip: 0,
      op: 120, // Durata (120 frame)
      w: 400,
      h: 400,
      nm: "Circle Animation",
      ddd: 0,
      assets: [],
      layers: [
        {
          ddd: 0,
          ind: 1,
          ty: 4,
          nm: "Circle",
          sr: 1,
          ks: {
            o: { a: 0, k: 100, ix: 11 }, // Opacità
            r: { a: 0, k: 0, ix: 10 }, // Rotazione
            p: { a: 0, k: [200, 200, 0], ix: 2 }, // Posizione
            a: { a: 0, k: [0, 0, 0], ix: 1 }, // Punto di ancoraggio
            s: { a: 0, k: [100, 100, 100], ix: 6 }, // Scala
          },
          shapes: [
            {
              ty: "el", // Ellisse
              p: { a: 0, k: [0, 0], ix: 3 },
              s: { a: 0, k: [300, 300], ix: 2 }, // Dimensioni del cerchio
              nm: "Ellipse Path 1",
              mn: "ADBE Vector Shape - Ellipse",
              hd: false,
            },
            {
              ty: "st", // Contorno
              c: { a: 0, k: [1, 1, 1, 1], ix: 3 }, // Colore bianco
              o: { a: 0, k: 100, ix: 4 }, // Opacità
              w: { a: 0, k: 20, ix: 5 }, // Larghezza del contorno
              lc: 2,
              lj: 2,
              ml: 10,
              nm: "Stroke 1",
              mn: "ADBE Vector Graphic - Stroke",
              hd: false,
            },
          ],
          ip: 0,
          op: 120, // Fine dell'animazione
          st: 0,
          bm: 0,
        },
      ],
    },
  });
};

export default createCircleAnimation;
