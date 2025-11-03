import React from "react";

const SocialLinks = () => {
  return (
    <div className="footer__social-links">
      <div className="social-links">
        <ul className="social-links__list">
          <li className="social-links__item">
            <a
              className="social-links__link"
              href="https://www.instagram.com/usponzanocalcio"
              target="_blank"
              rel="noreferrer"
            >
              <span>instagram</span>
              <div className="social-links__link-icon">
                <svg>
                  <title>instagram</title>
                  <use xlinkHref="/spritemap.svg#instagram"></use>
                </svg>
              </div>
            </a>
          </li>
          <li className="social-links__item">
            <a
              className="social-links__link"
              href="https://twitter.com/USPonzanocalcio"
              target="_blank"
              rel="noreferrer"
            >
              <span>twitter</span>
              <div className="social-links__link-icon">
                <svg>
                  <title>X -ex twitter-</title>
                  <use xlinkHref="/spritemap.svg#X"></use>
                </svg>
              </div>
            </a>
          </li>
          <li className="social-links__item">
            <a
              className="social-links__link"
              href="https://tiktok.com/USPonzanocalcio"
              target="_blank"
              rel="noreferrer"
            >
              <span>tiktok</span>
              <div className="social-links__link-icon">
                <svg>
                  <title>tiktok</title>
                  <use xlinkHref="/spritemap.svg#tiktok"></use>
                </svg>
              </div>
            </a>
          </li>
          <li className="social-links__item">
            <a
              className="social-links__link"
              href="https://www.youtube.com/channel/"
              target="_blank"
              rel="noreferrer"
            >
              <span>youtube</span>
              <div className="social-links__link-icon">
                <svg>
                  <title>youtube</title>
                  <use xlinkHref="/spritemap.svg#youtube"></use>
                </svg>
              </div>
            </a>
          </li>
          <li className="social-links__item">
            <a
              className="social-links__link"
              href="https://www.facebook.com/usponzanocalcio"
              target="_blank"
              rel="noreferrer"
            >
              <span>facebook</span>
              <div className="social-links__link-icon">
                <svg>
                  <title>facebook</title>
                  <use xlinkHref="/spritemap.svg#facebook"></use>
                </svg>
              </div>
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default SocialLinks;
