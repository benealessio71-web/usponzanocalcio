import React from "react";
import { Splide, SplideSlide } from "@splidejs/react-splide";

// Funzione per convertire "31/10/2023" → "2023-10-31" (ISO) per dateTime
const toISODate = (rawDate) => {
  if (!rawDate) return null;
  const [day, month, year] = rawDate.split("/");
  if (!day || !month || !year) return null;
  return `${year}-${month}-${day}`;
};

const NewsTopicModule = ({
  title,
  news,
  link,
  linkText,
  sectionClass = "news-topic-module news-topic-module--grey",
}) => {
  return (
    <section className={sectionClass}>
      <h2 className="news-topic-module__title">{title}</h2>

      <div className="news-topic-module__carousel">
        <Splide
          options={{
            type: "slide",
            perPage: 3,
            perMove: 1,
            gap: "24px",
            pagination: false,
            drag: true,
            arrows: true,
            breakpoints: {
              768: { perPage: 1 },
              1024: { perPage: 2 },
            },
          }}
        >
          {news.map((item, index) => {
            const isVideo = item.type === "video";
            const isoDate = toISODate(item.date);

            return (
              <SplideSlide key={index}>
                <div
                  className={
                    isVideo
                      ? "video-card"
                      : "article-card article-card--undefined"
                  }
                >
                  <div
                    className={`${isVideo ? "video" : "article"}-card__image`}
                  >
                    <div className="responsive-image responsive-image--transparent">
                      <div className="responsive-image__preload-ref">
                        <img
                          src={item.image}
                          alt={item.alt}
                          className="blur-up false lazyloaded ls-is-cached"
                        />
                      </div>
                    </div>
                    {isVideo && (
                      <div className="video-card__video-duration">
                        <div className="video-card__video-duration__icon">
                          <svg>
                            <use xlinkHref="/spritemap.svg#play"></use>
                          </svg>
                        </div>
                        <div className="video-card__video-duration__time">
                          {item.duration}
                        </div>
                      </div>
                    )}
                  </div>

                  <div
                    className={`${isVideo ? "video" : "article"}-card__details`}
                  >
                    <div
                      className={`${
                        isVideo ? "video" : "article"
                      }-card__category`}
                    >
                      <div className="category-link">
                        <a href={item.categoryLink}>{item.category}</a>
                      </div>
                    </div>
                    <div
                      className={`${isVideo ? "video" : "article"}-card__title`}
                    >
                      {item.title}
                    </div>
                    <div
                      className={`${
                        isVideo ? "video" : "article"
                      }-card__footer`}
                    >
                      {isVideo && (
                        <div className="video-card__footer__video-duration">
                          {item.duration}
                        </div>
                      )}
                      <div
                        className={`${
                          isVideo ? "video" : "article"
                        }-card__date`}
                      >
                        {item.date ? (
                          <time className="date-label" dateTime={isoDate || ""}>
                            {item.date}
                          </time>
                        ) : (
                          <span className="date-label">
                            Data non disponibile
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                  <a
                    href={item.link}
                    title={item.title}
                    className={`${
                      isVideo ? "video" : "article"
                    }-card__floating-link`}
                  >
                    <span className="visually-hidden">{item.title}</span>
                  </a>
                </div>
              </SplideSlide>
            );
          })}
        </Splide>
      </div>

      <div className="news-topic-module__cta">
        <a className="link" target="_self" href={link} rel="noreferrer">
          <span>{linkText}</span>
          <svg>
            <use xlinkHref="/spritemap.svg#chevron-right-arrow"></use>
          </svg>
        </a>
      </div>
    </section>
  );
};

export default NewsTopicModule;
