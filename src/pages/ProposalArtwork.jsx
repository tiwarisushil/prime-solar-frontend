import React from "react";
import { E$, F$, d$, g$, l$ } from "../vendor/runtime.js";
const ProposalArtwork = ({ art: art }) => (
  <div>
    <div
      style={{
        position: `relative`,
        width: E$.w,
        height: E$.h,
        margin: `6px 0 8px`,
      }}
    >
      {art.tab && (
        <div
          style={{
            ...F$,
            backgroundImage: `url(${art.tab})`,
            backgroundSize: `100% 100%`,
          }}
        />
      )}
      <div
        style={{
          position: `absolute`,
          top: 0,
          left: 18,
          lineHeight: `${E$.h}px`,
          fontFamily: d$,
          fontSize: 20,
          fontWeight: 600,
          color: `#fff`,
          whiteSpace: `nowrap`,
        }}
      >
        Our Services
      </div>
    </div>
    {g$.map((t, n) => (
      <div
        key={t.icon}
        style={{
          display: `flex`,
          alignItems: `stretch`,
          gap: 16,
        }}
      >
        <div
          style={{
            width: 58,
            height: 58,
            flexShrink: 0,
            backgroundImage: art.badges?.[n] ? `url(${art.badges[n]})` : `none`,
            backgroundSize: `100% 100%`,
          }}
        />
        <div
          style={{
            flex: 1,
            display: `flex`,
            alignItems: `center`,
            fontSize: 17.5,
            color: l$,
            borderBottom: n < g$.length - 1 ? `1px solid #E1E4EA` : `none`,
          }}
        >
          {t.title}
        </div>
      </div>
    ))}
  </div>
);
export { ProposalArtwork };
