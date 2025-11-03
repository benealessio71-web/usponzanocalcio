import React, { useEffect, useRef, useState } from "react";

const LazyImage = ({ src, dataSrc, alt }) => {
  const imgRef = useRef();
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const imgElement = imgRef.current;
    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              imgElement.src = dataSrc; // Carica il data-src quando visibile
              observer.unobserve(imgElement);
              setLoaded(true);
            }
          });
        },
        { threshold: 0.1 }
      );
      observer.observe(imgElement);
    } else {
      // Fallback per browser non compatibili
      imgElement.src = dataSrc;
      setLoaded(true);
    }
  }, [dataSrc]);

  return (
    <div className="responsive-image responsive-image--transparent">
      <div className="responsive-image__preload-ref">
        <img
          ref={imgRef}
          src={loaded ? dataSrc : src} // Mostra il src temporaneo finché non carica
          data-src={dataSrc}
          alt={alt}
          className={`blur-up ${loaded ? "lazyloaded" : "lazyload"}`}
        />
      </div>
    </div>
  );
};

export default LazyImage;
