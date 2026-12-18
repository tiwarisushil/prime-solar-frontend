import {
  useParams,
  useNavigate,
  useLocation,
  P$,
  C$,
  g$,
  T$,
  D$,
  N$,
  k$,
  A$,
  j$,
  M$,
  H$,
  brandLogoUrl,
  V$,
  zQ,
  BQ,
  VQ,
  HQ,
  UQ,
  WQ,
  axios,
  UX,
  RQ,
  t$,
  r$,
  n$,
  B$,
  IconLoaderCircle,
  IconX,
  e$,
  JQ,
  KQ,
  YQ,
  QQ,
  IconArrowLeft,
  IconFileDown,
  qQ,
  GQ,
  $Q,
  ZQ,
  XQ,
} from "../vendor/runtime.js";
import { useAuth } from "./Auth.jsx";
import React from "react";
import { TextBlock } from "./TextBlock.jsx";
import { ProposalCover } from "./ProposalCover.jsx";
import { ProposalArtwork } from "./ProposalArtwork.jsx";
import { API_ORIGIN } from "../config.js";
const QuotationView = () => {
  let { id: id } = useParams(),
    navigate = useNavigate(),
    location = useLocation(),
    { user: user } = useAuth(),
    [i, a] = React.useState(null),
    [o, s] = React.useState(true),
    [c, l] = React.useState(false),
    [u, d] = React.useState(``),
    [f, p] = React.useState(``),
    [m, h] = React.useState({}),
    [g, _] = React.useState({}),
    [y, b] = React.useState(``),
    [x, S] = React.useState({
      badges: [],
      tab: ``,
    }),
    [C, w] = React.useState({
      about: ``,
      scope: ``,
      tech: ``,
      terms: ``,
    }),
    [T, E] = React.useState(false),
    D = React.useRef([]),
    O = React.useRef(false);
  React.useEffect(() => {
    (async () => {
      try {
        let [, e, t, n, r, i, a, o] = await Promise.all([
          P$(),
          C$(),
          Promise.all(g$.map(T$)),
          D$(),
          N$(k$),
          N$(A$),
          N$(j$),
          N$(M$),
        ]);
        b(e);
        S({
          badges: t,
          tab: n,
        });
        w({
          about: r,
          scope: i,
          tech: a,
          terms: o,
        });
        let s = await H$(brandLogoUrl);
        d(await V$(s, 1));
        p(await V$(s, 0.07));
        let [c, l, u, f, m, g] = await Promise.all([
          H$(zQ),
          H$(BQ),
          H$(VQ),
          H$(HQ),
          H$(UQ),
          H$(WQ),
        ]);
        h({
          roof: c,
          install: l,
          array: u,
        });
        let [v, y, x] = await Promise.all(
          [f, m, g].map((e) => V$(e, 1).catch(() => e)),
        );
        _({
          upneda: v,
          mnre: y,
          msme: x,
        });
      } catch (e) {
        console.error(e);
      } finally {
        E(true);
      }
    })();
    (async () => {
      try {
        let t = {
            headers: {
              Authorization: `Bearer ${user.token}`,
            },
          },
          { data: data } = await axios.get(
            `${API_ORIGIN}/api/quotations/${id}`,
            t,
          );
        a(data);
      } catch (e) {
        console.error(e);
      } finally {
        s(false);
      }
    })();
  }, [id, user.token]);
  let k = async () => {
    if (!i || O.current) return;
    O.current = true;
    l(true);
    let e = document.createElement(`style`);
    e.textContent = `img { display: inline-block; }`;
    document.head.appendChild(e);
    try {
      document.fonts?.ready && (await document.fonts.ready);
      await new Promise((e) => setTimeout(e, 50));
      let e = new UX({
          orientation: `p`,
          unit: `mm`,
          format: `a4`,
          compress: true,
        }),
        r = e.internal.pageSize.getWidth(),
        a = e.internal.pageSize.getHeight(),
        o = D.current.length,
        s = 0;
      for (let t = 0; t < o; t++) {
        let n = D.current[t];
        if (!n) continue;
        let i = await (0, RQ.default)(n, {
            scale: t$,
            useCORS: true,
            backgroundColor: `#ffffff`,
            logging: false,
          }),
          o = i.toDataURL(`image/png`),
          c = o.length <= r$,
          l = c ? o : i.toDataURL(`image/jpeg`, n$);
        s > 0 && e.addPage();
        s += 1;
        e.addImage(l, c ? `PNG` : `JPEG`, 0, 0, r, a, void 0, `FAST`);
        i.width = 0;
        i.height = 0;
        await new Promise((e) => setTimeout(e, 0));
      }
      e.save(`Proposal-${B$(i.quotationNo)}.pdf`);
      new URLSearchParams(location.search).get(`download`) === `true` &&
        setTimeout(() => navigate(-1), 1e3);
    } catch (e) {
      console.error(e);
      alert(`Download Failed: ` + e.message);
    } finally {
      e.remove();
      O.current = false;
      l(false);
    }
  };
  if (
    (React.useEffect(() => {
      if (
        !o &&
        i &&
        T &&
        new URLSearchParams(location.search).get(`download`) === `true`
      ) {
        let e = setTimeout(k, 300);
        return () => clearTimeout(e);
      }
    }, [o, i, T, location.search]),
    o)
  )
    return (
      <div className="flex flex-col items-center justify-center h-screen gap-4">
        <IconLoaderCircle className="w-12 h-12 text-[#E39A24] animate-spin" />
        <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">
          Generating Proposal...
        </p>
      </div>
    );
  if (!i)
    return (
      <div className="flex flex-col items-center justify-center h-screen gap-6 text-center">
        <IconX size={40} className="text-slate-300" />
        <h2 className="text-slate-400 uppercase tracking-widest">
          Proposal Not Found
        </h2>
      </div>
    );
  let A = Number(i.netPrice) || 0,
    j =
      i.netEffectivePrice != null && i.netEffectivePrice !== ``
        ? Number(i.netEffectivePrice)
        : Math.max(
            0,
            A - (Number(i.centralSubsidy) || 0) - (Number(i.stateSubsidy) || 0),
          ),
    M = i.lead || {},
    N = (e) =>
      typeof e == `string` || typeof e == `number` ? String(e).trim() : ``,
    P = (e) => N(e) || `—`,
    F = A / 1.089,
    I = F * 0.7,
    ee = F * 0.3,
    L = I * 0.025,
    R = I * 0.025,
    z = I + L + R,
    B = ee * 0.09,
    te = ee * 0.09,
    ne = ee + B + te,
    V = (e) =>
      Number(e || 0).toLocaleString(`en-IN`, {
        maximumFractionDigits: 2,
        minimumFractionDigits: 2,
      }),
    re = B$(i.quotationNo),
    ie = Number(i.centralSubsidy) || 0,
    ae = Number(i.stateSubsidy) || 0,
    H = i.quotationDate || i.createdAt,
    oe =
      H && !isNaN(new Date(H))
        ? new Date(H).toLocaleDateString(`en-IN`, {
            day: `2-digit`,
            month: `short`,
            year: `numeric`,
          })
        : ``,
    U = {
      name: N(i.billingName || M.name) || `Customer`,
      address:
        N(i.billingAddress || M.address) ||
        [N(M.city), N(M.state)].filter(Boolean).join(`, `),
      mobile: N(M.mobile || M.phone || M.contactNumber),
      facts: [
        [`Lead ID`, M.leadId ? `#${M.leadId}` : ``],
        [`Quote No`, re],
        [`Date`, oe],
        [`System Size`, N(i.systemSize)],
      ].filter(([, e]) => e),
    },
    W = [
      {
        sn: 1,
        desc: `Name Change / Category Change / Phase Change in Electricity bill`,
        provider: `Customer`,
      },
      {
        sn: 2,
        desc: `Load Enhancement (if required)`,
        provider: `Customer`,
      },
      {
        sn: 3,
        desc: `Safe and clear access to the site for installation and material movement`,
        provider: `Customer`,
      },
      {
        sn: 4,
        desc: `Detailed engineering design, layout, and shadow analysis`,
        provider: `Company`,
      },
      {
        sn: 5,
        desc: `Supply of all rooftop solar PV system components (as per DPR)`,
        provider: `Company`,
      },
      {
        sn: 6,
        desc: `Supply of portable fire extinguisher for safety`,
        provider: `Customer`,
      },
      {
        sn: 7,
        desc: `Civil works for mounting structure foundations (including concrete pedestals)`,
        provider: `Company`,
      },
      {
        sn: 8,
        desc: `Mechanical assembly and installation of structure and modules`,
        provider: `Company`,
      },
      {
        sn: 9,
        desc: `Earthing system installation (on non-concrete/normal soil flooring)`,
        provider: `Company`,
      },
      {
        sn: 10,
        desc: `Concrete cutting, drilling and repair work for earthing routing (if needed)`,
        provider: `Customer`,
      },
      {
        sn: 11,
        desc: `Internet connection with minimum 1Mbps speed at inverter location (for monitoring)`,
        provider: `Customer`,
      },
      {
        sn: 12,
        desc: `Testing, commissioning, net metering coordination and utility integration`,
        provider: `Company`,
      },
      {
        sn: 13,
        desc: `Removal of project-related debris and cleaning of work area`,
        provider: `Company`,
      },
      {
        sn: 14,
        desc: `Liaisoning and document processing for netmetering and subsidy approvals`,
        provider: `Company`,
      },
      {
        sn: 15,
        desc: `Regular cleaning of the solar panels (post commissioning)`,
        provider: `Customer`,
      },
      {
        sn: 16,
        desc: `Warranty certificate and equipment documentation handover`,
        provider: `Company`,
      },
      {
        sn: 17,
        desc: `Downloading and setup of mobile monitoring app for customer`,
        provider: `Company`,
      },
      {
        sn: 18,
        desc: `Pressurised water pump and pipeline setup for sprinkler system`,
        provider: `Customer`,
      },
    ],
    se = [
      {
        sn: 1,
        component: `Solar PV Modules`,
        description:
          [N(i.solarPanels), i.systemSize ? `${i.systemSize}` : ``]
            .filter(Boolean)
            .join(` — `) || `Grid-connected rooftop modules`,
        make: i.solarPanelsMake,
        qty: i.solarPanelsQty,
        warranty: i.solarPanelsWarranty,
      },
      {
        sn: 2,
        component: `Solar Inverter`,
        description: P(i.inverter),
        make: i.inverterMake,
        qty: i.inverterQty,
        warranty: i.inverterWarranty,
      },
      {
        sn: 3,
        component: `Mounting Structure`,
        description: P(i.structureType),
        make: i.structureMake,
        qty: i.structureQty,
        warranty: ``,
      },
      {
        sn: 4,
        component: `ACDB`,
        description: P(i.acdbDetails),
        make: i.acdbMake,
        qty: i.acdbQty,
        warranty: ``,
      },
      {
        sn: 5,
        component: `DCDB`,
        description: P(i.dcdbDetails),
        make: i.dcdbMake,
        qty: i.dcdbQty,
        warranty: ``,
      },
      {
        sn: 6,
        component: `Earthing`,
        description: P(i.earthingDetails),
        make: i.earthingMake,
        qty: i.earthingQty,
        warranty: ``,
      },
      {
        sn: 7,
        component: `Cables & Wiring`,
        description:
          [P(i.cablesDetails), P(i.wiringDetails)]
            .filter((e) => e !== `—`)
            .join(`; `) || `—`,
        make:
          [N(i.cablesMake), N(i.wiringMake)].filter(Boolean).join(` / `) ||
          i.cablesMake,
        qty:
          [N(i.cablesQty), N(i.wiringQty)].filter(Boolean).join(` / `) ||
          i.cablesQty,
        warranty: ``,
      },
      {
        sn: 8,
        component: `Lightning Arrestor`,
        description: P(i.lightningDetails),
        make: i.lightningMake,
        qty: i.lightningQty,
        warranty: ``,
      },
      {
        sn: 9,
        component: `Installation & I&C`,
        description: P(i.installationDetails),
        make: i.installationMake,
        qty: i.installationQty,
        warranty: ``,
      },
    ],
    ce = [
      [`Name On A/c`, `MEESALA HARISH`],
      [`A/c No`, `50100125761891`],
      [`Bank Name`, `HDFC BANK`],
      [`IFS Code`, `HDFC0000042`],
      [`Branch`, `Secunderabad`],
      [`GSTIN No`, `36BOZPM3056C2ZM`],
    ],
    le = {
      width: `210mm`,
      height: `297mm`,
      backgroundColor: `#ffffff`,
      position: `relative`,
      overflow: `hidden`,
      flexShrink: 0,
      boxSizing: `border-box`,
      fontFamily: `Arial, Helvetica, sans-serif`,
      color: e$,
    },
    G = ({
      index: index,
      watermark: t = true,
      fullBleed: n = false,
      children: children,
    }) => (
      <div
        ref={(t) => {
          D.current[index] = t;
        }}
        data-proposal-page={index}
        style={le}
      >
        {n ? (
          <div
            style={{
              position: `relative`,
              height: `100%`,
              boxSizing: `border-box`,
              overflow: `hidden`,
            }}
          >
            {children}
          </div>
        ) : (
          <div
            style={{
              position: `absolute`,
              top: `12mm`,
              right: `12mm`,
              bottom: `12mm`,
              left: `12mm`,
              border: `2px solid ${JQ}`,
              boxSizing: `border-box`,
              overflow: `hidden`,
            }}
          >
            <div
              style={{
                position: `relative`,
                height: `100%`,
                boxSizing: `border-box`,
              }}
            >
              {children}
            </div>
            {t && f && (
              <img
                src={f}
                alt=""
                style={{
                  position: `absolute`,
                  left: `15%`,
                  top: `36%`,
                  width: `70%`,
                  zIndex: 1,
                  pointerEvents: `none`,
                }}
              />
            )}
          </div>
        )}
      </div>
    ),
    ue = ({ style: style }) =>
      u ? (
        <img
          src={u}
          alt="Prime Solar"
          style={{
            width: `96px`,
            flexShrink: 0,
            ...style,
          }}
        />
      ) : null,
    de = ({ children: children, tab: t = `tech`, box: n = j$ }) => (
      <div
        style={{
          display: `flex`,
          alignItems: `center`,
          justifyContent: `space-between`,
          gap: `16px`,
        }}
      >
        <TextBlock label={children} art={C[t]} box={n} />
        {React.createElement(ue, {})}
      </div>
    ),
    fe = ({ lines: lines }) => (
      <div
        style={{
          display: `flex`,
          alignItems: `center`,
          justifyContent: `space-between`,
          gap: `16px`,
        }}
      >
        <TextBlock label={lines.join(` `)} art={C.scope} box={A$} />
        {React.createElement(ue, {})}
      </div>
    ),
    pe = ({ fontSize: e = `11px` }) => {
      let t = {
          fontWeight: 700,
          padding: `1px 4px 1px 0`,
          whiteSpace: `nowrap`,
          verticalAlign: `top`,
        },
        n = {
          padding: `1px 8px 1px 0`,
          verticalAlign: `top`,
        },
        r = [];
      for (let e = 0; e < ce.length; e += 2) r.push([ce[e], ce[e + 1] || null]);
      return (
        <table
          style={{
            borderCollapse: `collapse`,
            width: `100%`,
            fontSize: e,
            lineHeight: 1.3,
          }}
        >
          <tbody>
            {r.map(([e, r], i) => (
              <tr key={i}>
                <td style={t}>{e[0]}</td>
                <td
                  style={{
                    ...n,
                    width: `38%`,
                  }}
                >
                  {`: `}
                  {e[1]}
                </td>
                {r ? (
                  <React.Fragment>
                    <td style={t}>{r[0]}</td>
                    <td style={n}>
                      {`: `}
                      {r[1]}
                    </td>
                  </React.Fragment>
                ) : (
                  <td colSpan={2} />
                )}
              </tr>
            ))}
          </tbody>
        </table>
      );
    },
    me = {
      background: KQ,
      color: `#fff`,
      fontWeight: 700,
      textAlign: `center`,
      padding: `8px 6px`,
      border: `1px solid ${YQ}`,
    },
    he = {
      padding: `7px 6px`,
      textAlign: `center`,
      border: `1px solid ${YQ}`,
    },
    ge = {
      ...he,
      textAlign: `left`,
      fontSize: `11px`,
      padding: `4px 5px`,
      verticalAlign: `middle`,
    },
    _e = {
      ...me,
      fontSize: `11px`,
      padding: `5px 4px`,
      lineHeight: 1.2,
    },
    ve = {
      ...me,
      width: `104px`,
      minWidth: `104px`,
      padding: `8px 8px`,
    },
    ye = {
      ...he,
      width: `104px`,
      minWidth: `104px`,
      padding: `7px 8px`,
      whiteSpace: `normal`,
      lineHeight: 1.25,
    },
    be = {
      fontSize: `15px`,
      fontWeight: 500,
      color: QQ,
      margin: `0 0 4px`,
    };
  return (
    <div className="space-y-8 pb-20 font-sans bg-slate-100 p-8">
      <div className="flex items-center justify-between max-w-5xl mx-auto px-4 print:hidden">
        <button
          onClick={() => navigate(`/dashboard/quotations`)}
          className="p-3 bg-white border border-slate-200 rounded-2xl shadow-sm hover:bg-slate-50 text-slate-500"
        >
          <IconArrowLeft className="w-6 h-6" />
        </button>
        <div className="flex items-center gap-3">
          {i?.status === `Pending` && (
            <button
              onClick={() => navigate(`/dashboard/quotations/edit/${i._id}`)}
              className="px-6 py-5 bg-amber-50 text-amber-600 rounded-2xl font-black text-xs uppercase tracking-widest"
            >
              Edit Proposal
            </button>
          )}
          <button
            disabled={c || !T}
            onClick={k}
            className="flex items-center gap-2 px-10 py-5 bg-[#E39A24] text-white rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl"
          >
            {c ? (
              <IconLoaderCircle className="w-4 h-4 animate-spin" />
            ) : (
              <IconFileDown className="w-4 h-4" />
            )}
            {c ? `Downloading...` : `Download Full Proposal`}
          </button>
        </div>
      </div>
      <div className="w-full overflow-x-auto pb-6 flex justify-center">
        <div className="flex flex-col gap-10 items-center min-w-[794px]">
          <G index={0} watermark={false} fullBleed={true}>
            <ProposalCover
              background={y}
              logo={u}
              partnerLogos={g}
              client={U}
            />
          </G>
          <G index={1}>
            <div
              style={{
                height: `100%`,
                padding: `24px 26px 22px`,
                boxSizing: `border-box`,
                display: `flex`,
                flexDirection: `column`,
              }}
            >
              <div
                style={{
                  position: `relative`,
                  textAlign: `left`,
                  marginBottom: `16px`,
                }}
              >
                <TextBlock label="About Us" art={C.about} box={k$} />
                <div
                  style={{
                    fontSize: `16px`,
                    fontWeight: 700,
                    color: qQ,
                    marginTop: `8px`,
                  }}
                >
                  CLEAN ENERGY. BRIGHTER FUTURE.
                </div>
                {React.createElement(ue, {
                  style: {
                    position: `absolute`,
                    right: 0,
                    top: `-6px`,
                  },
                })}
              </div>
              <p
                style={{
                  fontSize: `17.5px`,
                  lineHeight: 1.45,
                  margin: `0 0 10px`,
                }}
              >
                Prime Solar is a Hyderabad-based clean energy company dedicated
                to providing reliable, affordable, and sustainable solar
                solutions across Telangana. We offer end-to-end solar services,
                including consultation, system design, installation,
                commissioning, and maintenance for residential, commercial, and
                industrial customers.
              </p>
              <p
                style={{
                  fontSize: `17.5px`,
                  lineHeight: 1.45,
                  margin: `0 0 10px`,
                }}
              >
                We also support eligible residential customers with rooftop
                solar solutions under the PM Surya Ghar: Muft Bijli Yojana,
                subject to applicable scheme guidelines and requirements.
              </p>
              <p
                style={{
                  fontSize: `17.5px`,
                  lineHeight: 1.45,
                  margin: `0 0 10px`,
                }}
              >
                With modern technology, skilled professionals, and industry best
                practices, we help customers achieve energy savings and
                contribute to a greener and more sustainable future.
              </p>
              <p
                style={{
                  fontSize: `17.5px`,
                  lineHeight: 1.45,
                  margin: `0 0 14px`,
                }}
              >
                Prime Solar hereby declares that we have sufficient skilled and
                regular personnel having the requisite experience and expertise
                in the installation and commissioning of rooftop solar plant
                systems.
              </p>
              <ProposalArtwork art={x} />
              <div
                style={{
                  marginTop: `auto`,
                  textAlign: `center`,
                  paddingTop: `12px`,
                }}
              >
                <div
                  style={{
                    fontWeight: 700,
                    fontSize: `22px`,
                    color: qQ,
                    marginBottom: `14px`,
                  }}
                >
                  PRIME SOLAR
                </div>
                <div
                  style={{
                    fontSize: `15.5px`,
                    lineHeight: 1.35,
                  }}
                >
                  <div>Clean Energy. Smart Savings. Sustainable Future.</div>
                  <div>{`Solar EPC | Rooftop Solar | Off-Grid Solar | O&M`}</div>
                  <div>Hyderabad, Telangana</div>
                </div>
              </div>
            </div>
          </G>
          <G index={2}>
            <div
              style={{
                height: `100%`,
                padding: `12px 12px 14px`,
                display: `flex`,
                flexDirection: `column`,
                boxSizing: `border-box`,
              }}
            >
              {React.createElement(de, {
                children: `Technical Specs & Commercial Offer`,
              })}
              <table
                style={{
                  width: `100%`,
                  borderCollapse: `collapse`,
                  marginTop: `12px`,
                  tableLayout: `auto`,
                }}
              >
                <tbody>
                  <tr
                    style={{
                      fontSize: `13px`,
                      lineHeight: 1.25,
                    }}
                  >
                    <td
                      style={{
                        ...he,
                        textAlign: `left`,
                        background: KQ,
                        color: `#fff`,
                        fontWeight: 700,
                        fontSize: `11px`,
                        textTransform: `uppercase`,
                        letterSpacing: `0.04em`,
                        whiteSpace: `nowrap`,
                        width: `1%`,
                        padding: `8px 10px`,
                      }}
                    >
                      For
                    </td>
                    <td
                      style={{
                        ...he,
                        textAlign: `left`,
                        fontWeight: 700,
                        fontSize: `15px`,
                        color: e$,
                        width: `100%`,
                        overflow: `hidden`,
                        textOverflow: `ellipsis`,
                        whiteSpace: `nowrap`,
                        padding: `8px 12px`,
                      }}
                    >
                      {i.billingName || i.lead?.name}
                    </td>
                    <td
                      style={{
                        ...he,
                        textAlign: `left`,
                        background: GQ,
                        fontWeight: 700,
                        fontSize: `10px`,
                        textTransform: `uppercase`,
                        letterSpacing: `0.04em`,
                        color: $Q,
                        whiteSpace: `nowrap`,
                        width: `1%`,
                        padding: `8px 10px`,
                      }}
                    >
                      Quote No.
                    </td>
                    <td
                      style={{
                        ...he,
                        textAlign: `left`,
                        fontWeight: 700,
                        fontSize: `14px`,
                        color: qQ,
                        whiteSpace: `nowrap`,
                        padding: `8px 12px`,
                      }}
                    >
                      {re}
                    </td>
                  </tr>
                </tbody>
              </table>
              <table
                style={{
                  width: `100%`,
                  borderCollapse: `collapse`,
                  marginTop: `10px`,
                  tableLayout: `fixed`,
                }}
              >
                <thead>
                  <tr>
                    {[
                      `SL`,
                      `Component`,
                      `Description / Specification`,
                      `Make / Brand`,
                      `Qty`,
                      `Warranty`,
                    ].map((e, t) => (
                      <th
                        key={e}
                        style={{
                          ..._e,
                          width:
                            t === 0
                              ? `28px`
                              : t === 1
                                ? `20%`
                                : t === 2
                                  ? `38%`
                                  : t === 3
                                    ? `16%`
                                    : `12%`,
                        }}
                      >
                        {e}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {se.map((e) => (
                    <tr key={e.sn}>
                      <td
                        style={{
                          ...he,
                          fontSize: `11px`,
                          padding: `4px 3px`,
                        }}
                      >
                        {e.sn}
                      </td>
                      <td
                        style={{
                          ...ge,
                          fontWeight: 700,
                        }}
                      >
                        {e.component}
                      </td>
                      <td style={ge}>{P(e.description)}</td>
                      <td
                        style={{
                          ...ge,
                          fontWeight: 700,
                        }}
                      >
                        {P(e.make)}
                      </td>
                      <td style={ge}>{P(e.qty)}</td>
                      <td style={ge}>{P(e.warranty)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <table
                style={{
                  width: `100%`,
                  borderCollapse: `collapse`,
                  marginTop: `10px`,
                  tableLayout: `fixed`,
                }}
              >
                <colgroup>
                  <col
                    style={{
                      width: `32px`,
                    }}
                  />
                  <col />
                  <col
                    style={{
                      width: `88px`,
                    }}
                  />
                  <col
                    style={{
                      width: `104px`,
                    }}
                  />
                  <col
                    style={{
                      width: `104px`,
                    }}
                  />
                  <col
                    style={{
                      width: `88px`,
                    }}
                  />
                </colgroup>
                <thead>
                  <tr
                    style={{
                      fontSize: `13px`,
                    }}
                  >
                    {[
                      `SL`,
                      `Description`,
                      `Price (₹)`,
                      `CGST (₹)`,
                      `SGST (₹)`,
                      `Total (₹)`,
                    ].map((e, t) => (
                      <th
                        key={e}
                        style={
                          t === 3 || t === 4
                            ? ve
                            : t === 0
                              ? {
                                  ...me,
                                  width: `32px`,
                                  padding: `8px 4px`,
                                }
                              : me
                        }
                      >
                        {e}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody
                  style={{
                    fontSize: `12.5px`,
                    lineHeight: 1.35,
                  }}
                >
                  <tr>
                    <td style={he}>{`1`}</td>
                    <td
                      style={{
                        ...he,
                        textAlign: `left`,
                      }}
                    >
                      {`Supply of `}
                      {i.systemSize}
                      {` Grid Connected Rooftop Solar PV System (70% Goods portion)`}
                    </td>
                    <td style={he}>{V(I)}</td>
                    <td style={ye}>
                      {V(L)}
                      <div
                        style={{
                          fontSize: `10px`,
                        }}
                      >{`2.5%`}</div>
                    </td>
                    <td style={ye}>
                      {V(R)}
                      <div
                        style={{
                          fontSize: `10px`,
                        }}
                      >{`2.5%`}</div>
                    </td>
                    <td
                      style={{
                        ...he,
                        fontWeight: 700,
                      }}
                    >
                      {V(z)}
                    </td>
                  </tr>
                  <tr>
                    <td style={he}>{`2`}</td>
                    <td
                      style={{
                        ...he,
                        textAlign: `left`,
                      }}
                    >
                      {`Design, Engineering, I&C with Testing of `}
                      {i.systemSize}
                      {` Solar PV System (30% Services portion)`}
                    </td>
                    <td style={he}>{V(ee)}</td>
                    <td style={ye}>
                      {V(B)}
                      <div
                        style={{
                          fontSize: `10px`,
                        }}
                      >{`9.0%`}</div>
                    </td>
                    <td style={ye}>
                      {V(te)}
                      <div
                        style={{
                          fontSize: `10px`,
                        }}
                      >{`9.0%`}</div>
                    </td>
                    <td
                      style={{
                        ...he,
                        fontWeight: 700,
                      }}
                    >
                      {V(ne)}
                    </td>
                  </tr>
                  {(i.earlyBirdDiscount > 0 || i.additionalDiscount > 0) && (
                    <tr>
                      <td
                        colSpan={5}
                        style={{
                          ...he,
                          textAlign: `right`,
                          fontWeight: 700,
                        }}
                      >
                        Total Discounts:
                      </td>
                      <td
                        style={{
                          ...he,
                          fontWeight: 700,
                          color: `#dc2626`,
                        }}
                      >
                        {`- `}
                        {(
                          (i.earlyBirdDiscount || 0) +
                          (i.additionalDiscount || 0)
                        ).toLocaleString(`en-IN`)}
                      </td>
                    </tr>
                  )}
                  <tr
                    style={{
                      fontSize: `14px`,
                    }}
                  >
                    <td
                      colSpan={5}
                      style={{
                        ...me,
                        textAlign: `left`,
                        padding: `8px 10px`,
                      }}
                    >{`NET PAYABLE AMOUNT (With GST)`}</td>
                    <td style={me}>
                      {`₹`}
                      {V(A)}
                    </td>
                  </tr>
                  <tr>
                    <td
                      colSpan={5}
                      style={{
                        ...he,
                        textAlign: `right`,
                      }}
                    >{`Central Govt. Direct Benefit Transfer (Subsidy)`}</td>
                    <td
                      style={{
                        ...he,
                        fontWeight: 700,
                        color: ie > 0 ? ZQ : e$,
                      }}
                    >
                      {ie > 0 ? `- ${ie.toLocaleString(`en-IN`)}` : `—`}
                    </td>
                  </tr>
                  <tr>
                    <td
                      colSpan={5}
                      style={{
                        ...he,
                        textAlign: `right`,
                      }}
                    >{`State Govt. (UPNEEDA) Subsidy`}</td>
                    <td
                      style={{
                        ...he,
                        fontWeight: 700,
                        color: ae > 0 ? ZQ : e$,
                      }}
                    >
                      {ae > 0 ? `- ${ae.toLocaleString(`en-IN`)}` : `—`}
                    </td>
                  </tr>
                  <tr
                    style={{
                      fontSize: `14px`,
                    }}
                  >
                    <td
                      colSpan={5}
                      style={{
                        ...me,
                        background: XQ,
                        textAlign: `left`,
                        padding: `8px 10px`,
                      }}
                    >{`NET EFFECTIVE CUSTOMER COST*`}</td>
                    <td
                      style={{
                        ...me,
                        background: XQ,
                      }}
                    >
                      {`₹`}
                      {V(j)}
                    </td>
                  </tr>
                </tbody>
              </table>
              <div
                style={{
                  fontSize: `12.5px`,
                  marginTop: `4px`,
                  lineHeight: 1.45,
                }}
              >
                <div
                  style={{
                    fontWeight: 700,
                    fontSize: `13px`,
                  }}
                >
                  Note:
                </div>
                <div>{`1. Subsidy will be directly transferred to the beneficiary's account post MNRE commissioning.`}</div>
                <div>2. Subsidy is determined by MNRE declarations.</div>
                <div>3. Advance payment is non-refundable.</div>
                <div>4. Quote valid for 7 days.</div>
                <div>
                  5. Eligible residential rooftop systems may be considered
                  under PM Surya Ghar: Muft Bijli Yojana, subject to applicable
                  scheme guidelines.
                </div>
              </div>
              <div
                style={{
                  marginTop: `auto`,
                }}
              >
                <div
                  style={{
                    ...be,
                    margin: `0 0 4px`,
                  }}
                >{`Dear Customer you can pay directly to us-`}</div>
                {React.createElement(pe, {})}
              </div>
              <div
                style={{
                  textAlign: `center`,
                  color: qQ,
                  fontSize: `17px`,
                  fontWeight: 700,
                  marginTop: `14px`,
                }}
              >
                THANK YOU FOR CHOOSING PRIME SOLAR
              </div>
            </div>
          </G>
          <G index={3}>
            <div
              style={{
                height: `100%`,
                padding: `22px 22px 14px`,
                display: `flex`,
                flexDirection: `column`,
                boxSizing: `border-box`,
              }}
            >
              {React.createElement(fe, {
                lines: [`Scope of Work &`, `Responsibilities Matrix`],
              })}
              <p
                style={{
                  fontSize: `16px`,
                  margin: `16px 0 12px`,
                  lineHeight: 1.4,
                }}
              >
                {`Detailed breakdown of activities and allocation of responsibilities between `}
                <b>PRIME SOLAR</b>
                {` and the `}
                <b>Customer</b>
                {`.`}
              </p>
              <table
                style={{
                  width: `100%`,
                  borderCollapse: `collapse`,
                  fontSize: `14.5px`,
                  lineHeight: 1.3,
                }}
              >
                <thead>
                  <tr>
                    <th
                      style={{
                        ...me,
                        width: `42px`,
                        fontSize: `13.5px`,
                      }}
                    >
                      S.N.
                    </th>
                    <th style={me}>Description of Activities / Milestones</th>
                    <th
                      style={{
                        ...me,
                        width: `100px`,
                      }}
                    >
                      Prime Solar
                    </th>
                    <th
                      style={{
                        ...me,
                        width: `84px`,
                      }}
                    >
                      Customer
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {W.map((e) => (
                    <tr key={e.sn}>
                      <td style={he}>{e.sn}</td>
                      <td style={he}>{e.desc}</td>
                      <td
                        style={{
                          ...he,
                          color: e.provider === `Company` ? ZQ : `#cbd5e1`,
                          fontWeight: 800,
                        }}
                      >
                        {e.provider === `Company` ? `✓` : `—`}
                      </td>
                      <td
                        style={{
                          ...he,
                          color:
                            e.provider === `Customer` ? `#dc2626` : `#cbd5e1`,
                          fontWeight: 800,
                        }}
                      >
                        {e.provider === `Customer` ? `✓` : `—`}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div
                style={{
                  marginTop: `auto`,
                  paddingTop: `8px`,
                  display: `flex`,
                  justifyContent: `space-between`,
                  fontSize: `12.5px`,
                  fontWeight: 700,
                }}
              >
                <div>Hyderabad, Telangana</div>
                <div
                  style={{
                    color: qQ,
                  }}
                >
                  PRIME SOLAR
                </div>
                <div>Mobile: 8978062233, 9985826226</div>
              </div>
            </div>
          </G>
          <G index={5}>
            <div
              style={{
                height: `100%`,
                padding: `24px 26px 18px`,
                display: `flex`,
                flexDirection: `column`,
                boxSizing: `border-box`,
              }}
            >
              <div
                style={{
                  marginBottom: `20px`,
                }}
              >
                {React.createElement(de, {
                  tab: `terms`,
                  box: M$,
                  children: `Terms & Conditions`,
                })}
              </div>
              <div
                style={{
                  display: `flex`,
                  flexDirection: `column`,
                  gap: `14px`,
                  fontSize: `15px`,
                  lineHeight: 1.45,
                }}
              >
                <div>
                  <h3 style={be}>Note</h3>
                  <ul
                    style={{
                      margin: 0,
                      paddingLeft: `22px`,
                    }}
                  >
                    <li>
                      Warranty will be void in case of burn and damage of
                      products.
                    </li>
                    <li>
                      Grouting, Materials viz Aggregate, sand, cement and other
                      Solar related fitments are included.
                    </li>
                    <li>
                      Delivery Terms: 15-20 days from the date of confirm PO
                      with advances.
                    </li>
                  </ul>
                </div>
                <div>
                  <h3
                    style={{
                      ...be,
                      margin: `0 0 8px`,
                    }}
                  >{`General Terms & Conditions`}</h3>
                  <ol
                    style={{
                      margin: 0,
                      paddingLeft: `22px`,
                      display: `flex`,
                      flexDirection: `column`,
                      gap: `10px`,
                    }}
                  >
                    <li>{`Payment 30% advance for Structure mounting, Civil foundation and earthing and rest 60% for procuring Solar panel, inverter and 10% after final commissioning (Net Metering) by cheque/cash/online transfer.`}</li>
                    <li>
                      We will process subsidy documents and get it approved by
                      Government if applicable.
                    </li>
                    <li>{`Subsidy is liable to be disbursed by government only as per its terms & conditions which are subjected to be changed any time.`}</li>
                    <li>
                      All products sold carry a manufacturing warranty as per
                      the standard warranty conditions of the respective
                      manufacturing company, warranty to be claimed from
                      manufacturer only.
                    </li>
                    <li>
                      Damage/broken natural disaster damage and theft parts will
                      not be covered under warranty.
                    </li>
                  </ol>
                </div>
              </div>
              <div
                style={{
                  marginTop: `auto`,
                  display: `flex`,
                  justifyContent: `space-between`,
                  alignItems: `flex-end`,
                }}
              >
                <div>
                  <h4
                    style={{
                      ...be,
                      margin: `0 0 5px`,
                    }}
                  >
                    Contact Details
                  </h4>
                  <div
                    style={{
                      fontSize: `14px`,
                      lineHeight: 1.4,
                    }}
                  >
                    <strong>Prime Solar</strong>
                    <br />
                    {`Plot #332 & 333, Kompally – 500100`}
                    <br />
                    Hyderabad, Telangana
                    <br />
                    <strong>Mobile:</strong>
                    {` 8978062233, 9985826226`}
                    <br />
                    <strong>Email:</strong>
                    {` prime.solar26226@gmail.com`}
                    <br />
                    <strong>GSTIN:</strong>
                    {` 36BOZPM3056C2ZM`}
                  </div>
                </div>
                <div
                  style={{
                    textAlign: `center`,
                  }}
                >
                  <div
                    style={{
                      borderBottom: `1px solid ${e$}`,
                      width: `170px`,
                      height: `36px`,
                      margin: `0 auto 5px`,
                    }}
                  />
                  <div
                    style={{
                      fontSize: `12.5px`,
                      fontWeight: 700,
                      textTransform: `uppercase`,
                    }}
                  >
                    Authorized Signatory
                  </div>
                  <div
                    style={{
                      fontSize: `14px`,
                      fontWeight: 700,
                      color: qQ,
                      marginTop: `2px`,
                    }}
                  >
                    PRIME SOLAR
                  </div>
                </div>
              </div>
            </div>
          </G>
        </div>
      </div>
    </div>
  );
};
export { QuotationView };
