import React from "react";

function MatchesSlide() {
  return (
    <div
      className="slick-slide slick-active slick-current"
      tabIndex="-1"
      aria-hidden="false"
      style={{ outline: "none", width: "1016px" }}
    >
      <div>
        <div
          className="fixtures-header__team"
          tabIndex="-1"
          style={{ width: "100%", display: "inline-block" }}
        >
          <h2 className="fixtures-header__team__title" aria-hidden="true">
            Men
          </h2>
          <div className="fixtures-header__team__image">
            <div className="responsive-image responsive-image--transparent">
              <div className="responsive-image__preload-ref">
                <picture>
                  <source
                    data-srcset="https://res.cloudinary.com/southampton//image/upload/f_auto,c_fill,g_north,w_500,q_90/Player%20Profiles/Men's%20Team/2023-24/StephensPNG_osbkzz.png"
                    media="(max-width: 500px)"
                    srcSet="Men%20Southampton%20FC%20Official%20Site_files/StephensPNG_osbkzz_004.avif 1x"
                  />
                  <source
                    data-srcset="https://res.cloudinary.com/southampton//image/upload/f_auto,c_fill,g_north,w_1000,q_90/Player%20Profiles/Men's%20Team/2023-24/StephensPNG_osbkzz.png"
                    media="(max-width: 1000px)"
                    srcSet="Men%20Southampton%20FC%20Official%20Site_files/StephensPNG_osbkzz.avif 1x"
                  />
                  <source
                    data-srcset="https://res.cloudinary.com/southampton//image/upload/f_auto,c_fill,g_north,w_1000,q_90/Player%20Profiles/Men's%20Team/2023-24/StephensPNG_osbkzz.png"
                    media="(max-width: 1500px)"
                    srcSet="Men%20Southampton%20FC%20Official%20Site_files/StephensPNG_osbkzz.avif 1x"
                  />
                  <source
                    data-srcset="https://res.cloudinary.com/southampton//image/upload/f_auto,c_fill,g_north,w_1400,q_90/Player%20Profiles/Men's%20Team/2023-24/StephensPNG_osbkzz.png"
                    media="(max-width: 1501px)"
                    srcSet="Men%20Southampton%20FC%20Official%20Site_files/StephensPNG_osbkzz_002.avif 1x"
                  />
                  <img
                    src="Men%20Southampton%20FC%20Official%20Site_files/StephensPNG_osbkzz_003.avif"
                    data-src="https://res.cloudinary.com/southampton//image/upload/f_auto,c_fill,w_1400,g_north,q_90/Player%20Profiles/Men's%20Team/2023-24/StephensPNG_osbkzz.png"
                    className="blur-up false ls-is-cached lazyloaded"
                    alt="StephensPNG osbkzz"
                  />
                </picture>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MatchesSlide;
