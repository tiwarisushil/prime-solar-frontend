import React from "react";
import { d$ } from "../vendor/runtime.js";
const TextBlock = ({
  label: label,
  lines: lines,
  art: art,
  box: box,
  fontSize: i = 20,
}) => (
  <div
    style={{
      position: `relative`,
      width: box.w,
      height: box.h,
      flexShrink: 0,
    }}
  >
    <div
      style={{
        position: `absolute`,
        inset: 0,
        backgroundImage: art ? `url(${art})` : `none`,
        backgroundSize: `100% 100%`,
        backgroundRepeat: `no-repeat`,
      }}
    />
    <div
      style={{
        position: `absolute`,
        top: 0,
        left: 18,
        height: box.h,
        display: `flex`,
        flexDirection: `column`,
        justifyContent: `center`,
        fontFamily: d$,
        fontSize: i,
        fontWeight: 600,
        color: `#fff`,
        lineHeight: lines ? 1.15 : `${box.h}px`,
        whiteSpace: `nowrap`,
      }}
    >
      {lines ? lines.map((e) => <div key={e}>{e}</div>) : label}
    </div>
  </div>
);
export { TextBlock };
