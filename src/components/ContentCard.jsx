import React from "react";
import { Link } from "react-router-dom";

const ContentCard = ({ imageUrl, title, description, heading, link }) => {
  return (
    <div className="content-card content-card--clamp content-card--heading-size-m content-card--text-size-m content-card--text-align-left content-card--bottom-border">
      <div className="content-card__inner">
        <div className="content-card__image-container">
          <div className="content-card__image">
            <div className="responsive-image responsive-image--transparent">
              <div className="responsive-image__preload-ref">
                <img
                  src={imageUrl}
                  data-src={imageUrl}
                  className="blur-up false lazyloaded ls-is-cached"
                  alt={title}
                />
              </div>
            </div>
          </div>
        </div>
        <div className="content-card__details">
          <div className="content-card__details__text">
            <h4 className="content-card__super-text"></h4>
            {heading && <h3 className="content-card__title">{heading}</h3>}
            {description && (
              <div className="content-card__text">
                <div>{description}</div>
              </div>
            )}
          </div>

          <div className="content-card__more-link">
            {title}
            <svg>
              <use xlinkHref="/spritemap.svg#chevron-right-arrow"></use>
            </svg>
          </div>
        </div>

        {/* Usa il valore di link passato come props */}
        <a className="floating-link" href={link} draggable="false">
          <span>{title}</span>
        </a>
      </div>
    </div>
  );
};

export default ContentCard;
