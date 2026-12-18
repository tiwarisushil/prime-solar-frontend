import React from "react";
const ArtworkImage = ({ src: src, box: box }) =>
  src ? (
    <div
      style={{
        position: `absolute`,
        ...box,
        backgroundImage: `url(${src})`,
        backgroundSize: `contain`,
        backgroundPosition: `center`,
        backgroundRepeat: `no-repeat`,
      }}
    />
  ) : null;
export { ArtworkImage };
