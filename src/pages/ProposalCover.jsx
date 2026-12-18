import React from "react";
import { F$, d$, s$, c$, f$, m$, h$, l$, u$ } from "../vendor/runtime.js";
import { ArtworkImage } from "./ArtworkImage.jsx";
const ProposalCover = ({
  background: background,
  logo: logo,
  partnerLogos: partnerLogos,
  client: client,
}) => (
  <div
    style={{
      ...F$,
      fontFamily: d$,
      color: s$,
      background: `#F3F4F7`,
    }}
  >
    {background && (
      <div
        style={{
          ...F$,
          backgroundImage: `url(${background})`,
          backgroundSize: `100% 100%`,
          backgroundRepeat: `no-repeat`,
        }}
      />
    )}
    <ArtworkImage
      src={logo}
      box={{
        top: 90,
        left: 83,
        width: 290,
        height: 185,
      }}
    />
    <div
      style={{
        position: `absolute`,
        top: 312,
        left: 48,
        width: 360,
        textAlign: `center`,
        fontSize: 13.5,
        fontWeight: 500,
        letterSpacing: `0.2em`,
        lineHeight: `17px`,
        whiteSpace: `nowrap`,
      }}
    >
      CLEAN ENERGY
      <span
        style={{
          margin: `0 1em`,
        }}
      >{`|`}</span>
      BRIGHTER FUTURE
    </div>
    <div
      style={{
        position: `absolute`,
        top: 437,
        left: 47,
        fontSize: 52,
        lineHeight: `58px`,
        fontWeight: 700,
        letterSpacing: `-0.035em`,
        whiteSpace: `nowrap`,
      }}
    >
      <div
        style={{
          color: s$,
        }}
      >
        Innovative
      </div>
      <div
        style={{
          color: s$,
        }}
      >
        Solar Solutions
      </div>
      <div
        style={{
          color: c$,
        }}
      >
        for a Greener
      </div>
      <div
        style={{
          color: c$,
        }}
      >
        Tomorrow
      </div>
    </div>
    <div
      style={{
        position: `absolute`,
        top: 719,
        left: 50,
        fontFamily: f$,
        fontSize: 21,
        lineHeight: `24px`,
        color: s$,
        whiteSpace: `nowrap`,
      }}
    >
      Reliable. Efficient. Sustainable.
    </div>
    <div
      style={{
        position: `absolute`,
        top: 46,
        left: 452,
        right: 0,
        textAlign: `center`,
        whiteSpace: `nowrap`,
      }}
    >
      <div
        style={{
          color: `#fff`,
          fontSize: 24,
          fontWeight: 600,
          lineHeight: `37px`,
        }}
      >
        <div>Trusted installer for</div>
        <div>{`residential & commercial`}</div>
      </div>
      <div
        style={{
          color: `#FF922B`,
          fontSize: 27,
          fontWeight: 700,
          lineHeight: `42px`,
        }}
      >
        <div>Roof Top Solar Power</div>
        <div>Systems</div>
      </div>
    </div>
    <ArtworkImage
      src={partnerLogos.upneda}
      box={{
        top: 254,
        left: 556,
        width: 168,
        height: 98,
      }}
    />
    <ArtworkImage
      src={partnerLogos.mnre}
      box={{
        top: 384,
        left: 530,
        width: 240,
        height: 120,
      }}
    />
    <ArtworkImage
      src={partnerLogos.msme}
      box={{
        top: 536,
        left: 500,
        width: 280,
        height: 112,
      }}
    />
    <div
      style={{
        position: `absolute`,
        top: 916,
        left: 66,
        lineHeight: `40px`,
        fontSize: 18,
        fontWeight: 600,
        color: `#fff`,
        whiteSpace: `nowrap`,
      }}
    >
      Prepared By
    </div>
    <div
      style={{
        position: `absolute`,
        top: 968,
        left: 50,
        color: `#fff`,
        whiteSpace: `nowrap`,
      }}
    >
      <div
        style={{
          fontSize: 17,
          fontWeight: 600,
          lineHeight: `22px`,
        }}
      >
        {m$}
      </div>
      <div
        style={{
          fontFamily: f$,
          fontSize: 13,
          lineHeight: `18.5px`,
          marginTop: 5,
          color: `rgba(255,255,255,0.88)`,
        }}
      >
        {h$.map((e) => (
          <div key={e}>{e}</div>
        ))}
      </div>
    </div>
    <div
      style={{
        position: `absolute`,
        top: 790,
        left: 526,
        lineHeight: `40px`,
        fontSize: 20,
        fontWeight: 600,
        color: `#fff`,
        whiteSpace: `nowrap`,
      }}
    >
      Prepared For
    </div>
    <div
      style={{
        position: `absolute`,
        top: 830,
        left: 508,
        width: 270,
        height: 250,
        padding: `16px 18px`,
        boxSizing: `border-box`,
        overflow: `hidden`,
        display: `flex`,
        flexDirection: `column`,
        justifyContent: `center`,
        color: l$,
      }}
    >
      <div
        style={{
          fontSize: 19,
          fontWeight: 600,
          lineHeight: `24px`,
          maxHeight: 48,
          overflow: `hidden`,
          color: s$,
        }}
      >
        {client.name}
      </div>
      {(client.address || client.mobile) && (
        <div
          style={{
            fontFamily: f$,
            fontSize: 13,
            lineHeight: `18px`,
            color: u$,
            marginTop: 6,
          }}
        >
          {client.address && (
            <div
              style={{
                maxHeight: 36,
                overflow: `hidden`,
              }}
            >
              {client.address}
            </div>
          )}
          {client.mobile && (
            <div>
              {`Mobile: `}
              {client.mobile}
            </div>
          )}
        </div>
      )}
      {client.facts.length > 0 && (
        <div
          style={{
            borderTop: `1px solid #DCE1E9`,
            marginTop: 12,
            paddingTop: 12,
            display: `grid`,
            gridTemplateColumns: `1fr 1fr`,
            gap: `10px 12px`,
            fontFamily: f$,
          }}
        >
          {client.facts.map(([e, t]) => (
            <div
              key={e}
              style={{
                minWidth: 0,
              }}
            >
              <div
                style={{
                  fontSize: 11,
                  lineHeight: `14px`,
                  color: u$,
                }}
              >
                {e}
              </div>
              <div
                style={{
                  fontSize: 13.5,
                  lineHeight: `18px`,
                  fontWeight: 700,
                  whiteSpace: `nowrap`,
                  overflow: `hidden`,
                }}
              >
                {t}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  </div>
);
export { ProposalCover };
