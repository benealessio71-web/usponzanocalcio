import React, { useState, useEffect } from "react";
import { Helmet } from "react-helmet-async";
import Layout from "../Layout";
import axios from "axios";
import { Splide, SplideSlide } from "@splidejs/react-splide";
import pageTitles from "../../utils/pageTitles";
import "../../styles/components/splide-and-news-and-card.css";
import "../../styles/components/news.css";
import "../../styles/components/video-card.css";

import CircleAnimation from "../CircleAnimation"; // Importa il componente CircleAnimation
import { disableInstantTransitions } from "framer-motion";
import NewsHeroCarousel from "../NewsHeroCarousel";
import NewsTopicModule from "../NewsTopicModule";

const NewsPage = () => {
  const pageTitle = pageTitles["/newspage"];
  const [news, setNews] = useState([]);
  const [filter, setFilter] = useState("Show All");
  const [isAnimationActive, setIsAnimationActive] = useState(true); // Stato per l'animazione

  useEffect(() => {
    const setTopValue = () => {
      const navElement = document.querySelector(".site-header__nav");
      const megaMenuElements = document.querySelectorAll(
        ".theme-homepage.has-next-fixture .site-navigation__mega-menu"
      );
      if (navElement && megaMenuElements.length > 0) {
        const navHeight = navElement.offsetHeight;
        megaMenuElements.forEach((megaMenuElement) => {
          megaMenuElement.style.top = `${navHeight}px`;
        });
      }
    };

    setTopValue();
    window.addEventListener("resize", setTopValue);
    return () => {
      window.removeEventListener("resize", setTopValue);
    };
  }, []);

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const response = await axios.get("http://localhost:3000/api/news");
        setNews(response.data);
      } catch (error) {
        console.error("Error fetching news:", error);
      }
    };

    fetchNews();
  }, []);
  const latestNewsData = [
    {
      image: "./src/immagini/immagini_prova/24385032875115A9006.jpg",
      alt: "24385032875115A9006",
      category: "Men's Team",
      title: "Press Conference (part two): Martin looks to Coventry",
      duration: "06:00",
      date: "08 Apr '24",
    },
    {
      image: "./src/immagini/immagini_prova/image2.jpg",
      alt: "Descrizione immagine 2",
      category: "Women's Team",
      title: "Team Analysis: A look at the upcoming matches",
      duration: "04:30",
      date: "07 Apr '24",
    },
    {
      image: "./src/immagini/immagini_prova/image3.jpg",
      alt: "Descrizione immagine 3",
      category: "Youth Team",
      title: "Highlights: Youth match recap",
      duration: "03:45",
      date: "06 Apr '24",
    },
    {
      image: "./src/immagini/immagini_prova/image4.jpg",
      alt: "Descrizione immagine 4",
      category: "Training Session",
      title: "Behind the scenes: Team training",
      duration: "02:15",
      date: "05 Apr '24",
    },
    {
      image: "./src/immagini/immagini_prova/image5.jpg",
      alt: "Descrizione immagine 5",
      category: "Fan Zone",
      title: "Fans' favorite moments",
      duration: "05:20",
      date: "04 Apr '24",
    },
    {
      image: "./src/immagini/immagini_prova/image6.jpg",
      alt: "Descrizione immagine 6",
      category: "Matchday",
      title: "Match highlights: Exciting goals",
      duration: "08:00",
      date: "03 Apr '24",
    },
  ];

  return (
    <Layout pageTitle={pageTitle} isHomePage={false}>
      <Helmet>
        <title>{pageTitle} | US Ponzano Calcio Official Site</title>
      </Helmet>

      {/* Top Storie Section */}
      <div data-habitat="C1">
        <NewsHeroCarousel
          news={news.slice(0, 3)}
          isAnimationActive={isAnimationActive}
        />
      </div>
      {/* Ultime News */}
      <div data-habitat="C1">
        <NewsTopicModule
          title="Ultime News"
          news={latestNewsData}
          link="/LatestNews"
          linkText="Ultime News"
          sectionClass="news-topic-module news-topic-module--white"
        />
      </div>
      {/* Ticket News */}
      <div data-habitat="C1">
        <NewsTopicModule
          title="Ticket News"
          news={news.filter((item) => item.category === "Tickets")}
          link="/tickets-news"
          linkText="Ticket News"
          sectionClass="news-topic-module news-topic-module--white"
        />
      </div>
      {/* Prima Squadra News */}
      <div data-habitat="C1">
        <NewsTopicModule
          title="Prima Squadra News"
          news={news.filter((item) => item.category === "Prima Squadra")}
          link="/mens-team-news"
          linkText="Prima Squadra News"
          isVideo={true}
        />
      </div>
      {/* Juniores News */}
      <div data-habitat="C1">
        <NewsTopicModule
          title="Juniores News"
          news={news.filter((item) => item.category === "Juniores")}
          link="/mens-team-news"
          linkText="Juniores News"
          isVideo={true}
          sectionClass="news-topic-module news-topic-module--white"
        />
      </div>
      {/* Allievi News */}
      <div data-habitat="C1">
        <NewsTopicModule
          title="Allievi News"
          news={news.filter((item) => item.category === "Allievi")}
          link="/mens-team-news"
          linkText="Allievi News"
          isVideo={true}
        />
      </div>
      {/* Giovanissimi News */}
      <div data-habitat="C1">
        <NewsTopicModule
          title="Giovanissimi News"
          news={news.filter((item) => item.category === "Giovanissimi")}
          link="/mens-team-news"
          linkText="Giovanissimi News"
          isVideo={true}
          sectionClass="news-topic-module news-topic-module--white"
        />
      </div>
    </Layout>
  );
};

export default NewsPage;
