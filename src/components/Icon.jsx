import React from "react";

const Icon = ({ name, width = 24, height = 24 }) => (
  <svg width={width} height={height} aria-hidden="true">
    <use xlinkHref={`src/assets/media/spritemap.svg#${name}`} />
  </svg>
);

export default Icon;
