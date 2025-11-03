import React from "react";
import Slider from "react-slick";

const RelatedMatchVideos = ({ videos, settings }) => {
  return (
    <Slider {...settings}>
      {videos.map((video, index) => (
        <div key={index} className="video-card">
          {/* Sezione Immagine e Durata del Video */}
          <div className="video-card__image">
            <div className="responsive-image responsive-image--transparent">
              <div className="responsive-image__preload-ref">
                <img
                  src={video.thumbnail}
                  data-src={video.thumbnail}
                  alt={video.title}
                  className="blur-up false lazyloaded ls-is-cached"
                />
              </div>
            </div>
            <div className="video-card__video-duration">
              <div className="video-card__video-duration__icon">
                <svg
                  width="24px"
                  height="24px"
                  viewBox="-0.5 0 8 8"
                  xmlns="http://www.w3.org/2000/svg"
                  xmlnsXlink="http://www.w3.org/1999/xlink"
                >
                  <g fill="none" fillRule="evenodd">
                    <g fill="#FFFFFF" transform="translate(-427, -3765)">
                      <g transform="translate(56, 160)">
                        <polygon points="371 3605 371 3613 378 3609" />
                      </g>
                    </g>
                  </g>
                </svg>
              </div>
              <div className="video-card__video-duration__time">
                {video.duration}
              </div>
            </div>
          </div>

          {/* Dettagli del Video */}
          <div className="video-card__details">
            <div className="video-card__category">
              <div className="category-link">
                <a href={video.categoryUrl}>{video.category}</a>
              </div>
            </div>
            <div className="video-card__title">{video.title}</div>

            <div className="video-card__footer">
              <div className="video-card__footer__video-duration">
                {video.duration}
              </div>
              <div className="video-card__date">
                <time className="date-label" dateTime={video.date}>
                  {video.formattedDate}
                </time>
              </div>
            </div>
          </div>

          {/* Link al video */}
          <a
            className="video-card__floating-link"
            href={video.link} // Usa 'link' invece di 'videoUrl'
            title={video.title}
          >
            <span className="visually-hidden">{video.title}</span>
          </a>
        </div>
      ))}
    </Slider>
  );
};

export default RelatedMatchVideos;
