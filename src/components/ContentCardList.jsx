// ContentCardList.jsx
import React from "react";
import ContentCard from "./ContentCard";

const ContentCardList = () => {
  // Dati delle card
  const cardsData = [
    {
      imageUrl: "../../src/immagini/immagini_prova/volontari.jpg",
      title: "Volontari",
      description: "Il Ponzano Calcio non è niente senza di voi: Volontari",
      link: "https://www.southamptonfc.com/en/fans",
      heading: "Volontari",
    },
    {
      imageUrl: "../../src/immagini/storia/squadra_storia-ponzano-calcio.avif",
      title: "Storia",
      description: "",
      link: "/storiapage",
      heading: "Storia",
    },
    {
      imageUrl:
        "../../src/immagini/immagini_prova/Esordienti2005torneopostioma-1024x647.jpg",
      title: "Scuola calcio elite",
      description: "",
      link: "/pagina_3",
      heading: "Scuola calcio elite",
    },
    {
      imageUrl: "url_dell_immagine_4",
      title: "Partners",
      description: "",
      link: "/pagina_4",
      heading: "Partners",
    },
    {
      imageUrl: "url_dell_immagine_5",
      title: "Sostenibilità",
      description: "",
      link: "/pagina_5",
      heading: "Sostenibilità",
    },
    // Aggiungi gli altri dati delle card qui
  ];

  return (
    <div data-habitat="C1">
      <section className="content-card-list content-card-list--white">
        <div className="container">
          <div className="content-card-list__grid">
            {cardsData.map((card, index) => (
              <ContentCard
                key={index}
                imageUrl={card.imageUrl}
                title={card.title}
                description={card.description}
                heading={card.heading || ""}
                link={card.link}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContentCardList;
