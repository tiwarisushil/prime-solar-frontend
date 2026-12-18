import {
  useParams,
  useNavigate,
  useLocation,
  RQ,
  UX,
  brandLogoUrl,
  axios,
  IconLoaderCircle,
  IconArrowLeft,
  IconFileDown,
  IconMail,
  IconPhone,
  IconMapPin,
  IconZap,
} from "../vendor/runtime.js";
import { useAuth } from "./Auth.jsx";
import React from "react";
import { API_ORIGIN } from "../config.js";
const PaymentReceipt = () => {
  let { id: id } = useParams(),
    navigate = useNavigate(),
    location = useLocation(),
    { user: user } = useAuth(),
    [i, a] = React.useState(null),
    [o, s] = React.useState(true),
    [c, l] = React.useState(false),
    [u, d] = React.useState(``),
    [f, p] = React.useState(``),
    [m, h] = React.useState({
      billingName: ``,
      systemSize: `N/A`,
      solarPanels: `N/A`,
      inverter: `N/A`,
    }),
    g = React.useRef(),
    _ = (e) => {
      let t = [
          ``,
          `One`,
          `Two`,
          `Three`,
          `Four`,
          `Five`,
          `Six`,
          `Seven`,
          `Eight`,
          `Nine`,
          `Ten`,
          `Eleven`,
          `Twelve`,
          `Thirteen`,
          `Fourteen`,
          `Fifteen`,
          `Sixteen`,
          `Seventeen`,
          `Eighteen`,
          `Nineteen`,
        ],
        n = [
          ``,
          ``,
          `Twenty`,
          `Thirty`,
          `Forty`,
          `Fifty`,
          `Sixty`,
          `Seventy`,
          `Eighty`,
          `Ninety`,
        ];
      if (e === 0) return `Zero`;
      let r = (e) =>
        e < 20
          ? t[e]
          : e < 100
            ? n[Math.floor(e / 10)] + (e % 10 == 0 ? `` : ` ` + t[e % 10])
            : e < 1e3
              ? t[Math.floor(e / 100)] +
                ` Hundred` +
                (e % 100 == 0 ? `` : ` and ` + r(e % 100))
              : e < 1e5
                ? r(Math.floor(e / 1e3)) +
                  ` Thousand` +
                  (e % 1e3 == 0 ? `` : ` ` + r(e % 1e3))
                : e < 1e7
                  ? r(Math.floor(e / 1e5)) +
                    ` Lakh` +
                    (e % 1e5 == 0 ? `` : ` ` + r(e % 1e5))
                  : r(Math.floor(e / 1e7)) +
                    ` Crore` +
                    (e % 1e7 == 0 ? `` : ` ` + r(e % 1e7));
      return r(e);
    },
    y = async () => {
      if (g.current) {
        l(true);
        try {
          let e = g.current,
            r = await (0, RQ.default)(e, {
              scale: 3,
              useCORS: true,
              backgroundColor: `#ffffff`,
              logging: false,
            }),
            a = r.toDataURL(`image/png`, 1),
            o = new UX(`p`, `mm`, `a4`),
            s = o.internal.pageSize.getWidth(),
            c = (r.height * s) / r.width;
          o.addImage(a, `PNG`, 0, 0, s, c);
          o.save(`Booking-Receipt-${i?._id.slice(-6).toUpperCase()}.pdf`);
          new URLSearchParams(location.search).get(`download`) === `true` &&
            setTimeout(() => navigate(-1), 1500);
        } catch (e) {
          console.error(`PDF Error:`, e);
        } finally {
          l(false);
        }
      }
    };
  if (
    (React.useEffect(() => {
      (async () => {
        try {
          let e = await (await fetch(brandLogoUrl)).blob(),
            t = new FileReader();
          t.onloadend = () => d(t.result);
          t.readAsDataURL(e);
        } catch (e) {
          console.error(e);
        }
      })();
      (async () => {
        try {
          let t = {
              headers: {
                Authorization: `Bearer ${user.token}`,
              },
            },
            { data: data } = await axios.get(`${API_ORIGIN}/api/payments`, t),
            i = data.find((t) => t._id === id);
          if ((a(i), i && i.leadId)) {
            let e = i.leadId._id || i.leadId;
            try {
              let { data: n } = await axios.get(
                  `${API_ORIGIN}/api/invoices`,
                  t,
                ),
                r = n.find((t) => (t.lead?._id || t.lead) === e);
              if (r)
                h({
                  billingName: r.billingName,
                  systemSize: r.systemSize || `N/A`,
                  solarPanels: r.solarPanels || `N/A`,
                  inverter: r.inverter || `N/A`,
                });
              else {
                let { data: n } = await axios.get(
                    `${API_ORIGIN}/api/quotations`,
                    t,
                  ),
                  r = n.find((t) => (t.lead?._id || t.lead) === e);
                r &&
                  h({
                    billingName: r.billingName,
                    systemSize: r.systemSize || `N/A`,
                    solarPanels: r.solarPanels || `N/A`,
                    inverter: r.inverter || `N/A`,
                  });
              }
            } catch (e) {
              console.error(`Error fetching project summary details:`, e);
            }
          }
        } catch (e) {
          console.error(e);
        } finally {
          s(false);
        }
      })();
    }, [id, user.token]),
    React.useEffect(() => {
      !o &&
        i &&
        new URLSearchParams(location.search).get(`download`) === `true` &&
        setTimeout(y, 1e3);
    }, [o, i, location.search]),
    o)
  )
    return (
      <div className="flex flex-col items-center justify-center h-screen gap-4">
        <IconLoaderCircle className="w-10 h-10 text-[#0050A0] animate-spin" />
        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">
          Generating Pixel-Perfect Receipt...
        </p>
      </div>
    );
  if (!i)
    return (
      <div className="text-center py-20 font-bold text-slate-400">
        Receipt not found
      </div>
    );
  let b = {
      total: i.leadId?.quotationAmount || 23e4,
      advance: i.amount || 0,
      balance: (i.leadId?.quotationAmount || 23e4) - (i.amount || 0),
    },
    x = {
      container: {
        width: `794px`,
        minHeight: `1123px`,
        paddingBottom: `80px`,
        backgroundColor: `#ffffff`,
        fontFamily: `'Plus Jakarta Sans', 'Helvetica Neue', Helvetica, Arial, sans-serif`,
        color: `#1e293b`,
        textAlign: `left`,
        position: `relative`,
      },
      header: {
        backgroundColor: `#ffffff`,
        padding: `30px 40px 15px 40px`,
        color: `#111111`,
        display: `flex`,
        justifyContent: `space-between`,
        alignItems: `flex-start`,
        borderBottom: `2px solid #cbd5e1`,
      },
      logoBox: {
        display: `inline-block`,
      },
      bookingBadge: {
        border: `1px solid #cbd5e1`,
        borderRadius: `8px`,
        padding: `10px 20px`,
        textAlign: `center`,
        backgroundColor: `#f8fafc`,
      },
      bar: {
        backgroundColor: `#f1f5f9`,
        padding: `15px 40px`,
        borderBottom: `2px solid #0050A0`,
        display: `flex`,
        justifyContent: `space-between`,
        fontSize: `12.5px`,
        fontWeight: `800`,
        color: `#111111`,
      },
      amountSection: {
        backgroundColor: `#0050A0`,
        padding: `30px 40px`,
        display: `flex`,
        justifyContent: `space-between`,
        alignItems: `center`,
        color: `#ffffff`,
      },
      main: {
        padding: `40px`,
      },
      sectionTitle: {
        fontSize: `12.5px`,
        fontWeight: `900`,
        color: `#0050A0`,
        borderBottom: `2px solid #e2e8f0`,
        paddingBottom: `8px`,
        marginBottom: `20px`,
        textTransform: `uppercase`,
        letterSpacing: `0.05em`,
      },
      detailsGrid: {
        display: `grid`,
        gridTemplateColumns: `120px 1fr`,
        gap: `12px`,
        fontSize: `13px`,
        marginBottom: `30px`,
      },
      label: {
        color: `#333333`,
        fontWeight: `600`,
      },
      value: {
        color: `#111111`,
        fontWeight: `700`,
      },
      table: {
        width: `100%`,
        borderCollapse: `collapse`,
        marginTop: `10px`,
      },
      th: {
        backgroundColor: `#0050A0`,
        color: `#ffffff`,
        padding: `12px 15px`,
        textAlign: `left`,
        fontSize: `11.5px`,
        fontWeight: `900`,
        textTransform: `uppercase`,
        letterSpacing: `0.05em`,
      },
      td: {
        padding: `15px`,
        borderBottom: `1px solid #cbd5e1`,
        fontSize: `13px`,
        fontWeight: `700`,
        color: `#111111`,
      },
      summarySection: {
        marginTop: `40px`,
        maxWidth: `350px`,
        marginLeft: `auto`,
      },
      summaryRow: {
        display: `flex`,
        justifyContent: `space-between`,
        padding: `8px 0`,
        fontSize: `13px`,
        fontWeight: `700`,
      },
      balanceRow: {
        display: `flex`,
        justifyContent: `space-between`,
        padding: `12px 0`,
        fontSize: `14px`,
        fontWeight: `900`,
        borderTop: `2px solid #E07000`,
        marginTop: `5px`,
        color: `#0050A0`,
      },
      footer: {
        position: `absolute`,
        bottom: `0`,
        left: `0`,
        right: `0`,
        backgroundColor: `#0050A0`,
        padding: `12px 40px`,
        color: `#ffffff`,
        textAlign: `center`,
        fontSize: `10px`,
        fontWeight: `600`,
        opacity: 0.9,
      },
      stamp: {
        width: `80px`,
        height: `80px`,
        borderRadius: `50%`,
        border: `2px dashed #0050A0`,
        display: `flex`,
        alignItems: `center`,
        justifyContent: `center`,
        opacity: 0.3,
        margin: `20px auto 10px auto`,
      },
    };
  return (
    <div className="bg-slate-100 min-h-screen py-10 overflow-x-hidden print:p-0 print:bg-white">
      <div className="flex items-center justify-between max-w-[850px] mx-auto mb-8 px-4 print:hidden">
        <button
          onClick={() => navigate(`/dashboard/payments`)}
          className="p-3 bg-white border border-slate-200 rounded-2xl shadow-sm hover:bg-slate-50 transition-all text-slate-500"
        >
          <IconArrowLeft className="w-6 h-6" />
        </button>
        <div className="flex items-center gap-3">
          <button
            disabled={c}
            onClick={y}
            className="flex items-center gap-2 px-8 py-4 bg-[#0050A0] text-white rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl shadow-[#0050A0]/30 hover:bg-[#003B78] transition-all"
          >
            {c ? (
              <IconLoaderCircle className="w-4 h-4 animate-spin" />
            ) : (
              <IconFileDown className="w-4 h-4" />
            )}
            {c ? `Downloading...` : `Download PDF`}
          </button>
          <button
            onClick={() => window.print()}
            className="px-6 py-4 bg-white border border-slate-200 text-slate-600 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-slate-50 transition-all"
          >
            Print
          </button>
        </div>
      </div>
      <div
        className="w-full overflow-x-auto pb-6"
        style={{
          display: `flex`,
          justifyContent: `center`,
        }}
      >
        <div
          style={{
            minWidth: `794px`,
            display: `flex`,
            justifyContent: `center`,
          }}
        >
          <div
            ref={g}
            style={x.container}
            className="shadow-2xl print:shadow-none"
          >
            <div style={x.header}>
              <div
                style={{
                  display: `flex`,
                  alignItems: `center`,
                  gap: `25px`,
                }}
              >
                <div style={x.logoBox}>
                  {u && (
                    <img
                      src={u}
                      alt="Logo"
                      style={{
                        height: `55px`,
                      }}
                    />
                  )}
                </div>
                <div
                  style={{
                    maxWidth: `400px`,
                  }}
                >
                  <h1
                    style={{
                      fontSize: `22px`,
                      fontWeight: `900`,
                      margin: `0`,
                      letterSpacing: `-0.02em`,
                      color: `#1B3A6B`,
                    }}
                  >
                    PRIME SOLAR
                  </h1>
                  <p
                    style={{
                      fontSize: `11px`,
                      marginTop: `6px`,
                      color: `#1e293b`,
                      lineHeight: `1.5`,
                      fontWeight: `750`,
                    }}
                  >
                    {`Plot #332 & 333, Lane :12, Panchseel Enclave, HT Road, Kompally – 500100`}
                    <br />
                    {`Ph: 8978062233, 9985826226 · Email: prime.solar26226@gmail.com`}
                  </p>
                </div>
              </div>
              <div style={x.bookingBadge}>
                <h2
                  style={{
                    fontSize: `14px`,
                    fontWeight: `900`,
                    margin: `0`,
                    letterSpacing: `0.1em`,
                    color: `#0050A0`,
                  }}
                >
                  BOOKING
                </h2>
                <p
                  style={{
                    fontSize: `9px`,
                    margin: `4px 0 0 0`,
                    color: `#475569`,
                    fontWeight: `bold`,
                  }}
                >
                  Booking Receipt
                </p>
              </div>
            </div>
            <div style={x.bar}>
              <div
                style={{
                  display: `flex`,
                  gap: `5px`,
                }}
              >
                {`BOOKING NO: `}
                <span
                  style={{
                    color: `#0050A0`,
                  }}
                >
                  {`BK-`}
                  {i._id.slice(-6).toUpperCase()}
                </span>
              </div>
              <div
                style={{
                  display: `flex`,
                  gap: `5px`,
                }}
              >
                {`DATE: `}
                <span
                  style={{
                    color: `#0050A0`,
                  }}
                >
                  {new Date(i.createdAt).toLocaleDateString(`en-GB`)}
                </span>
              </div>
              <div
                style={{
                  display: `flex`,
                  gap: `5px`,
                }}
              >
                {`STATUS: `}
                <span
                  style={{
                    backgroundColor: `#dcfce7`,
                    color: `#166534`,
                    padding: `2px 8px`,
                    borderRadius: `4px`,
                  }}
                >
                  CONFIRMED
                </span>
              </div>
            </div>
            <div style={x.amountSection}>
              <div>
                <p
                  style={{
                    fontSize: `12px`,
                    fontWeight: `900`,
                    opacity: 0.9,
                    textTransform: `uppercase`,
                    marginBottom: `8px`,
                    letterSpacing: `0.05em`,
                  }}
                >
                  Advance Amount Received
                </p>
                <p
                  style={{
                    fontSize: `13px`,
                    fontWeight: `600`,
                    opacity: 0.9,
                    fontStyle: `italic`,
                  }}
                >
                  {`Rupees `}
                  {_(i.amount)}
                  {` Only`}
                </p>
              </div>
              <div
                style={{
                  fontSize: `36px`,
                  fontWeight: `900`,
                }}
              >
                {`₹`}
                {i.amount.toLocaleString(`en-IN`, {
                  minimumFractionDigits: 2,
                })}
              </div>
            </div>
            <div style={x.main}>
              <div
                style={{
                  display: `grid`,
                  gridTemplateColumns: `1fr 1fr`,
                  gap: `20px`,
                  marginBottom: `30px`,
                }}
              >
                <div
                  style={{
                    background: `#f8fafc`,
                    padding: `14px 18px`,
                    borderRadius: `16px`,
                    border: `1px solid #cbd5e1`,
                  }}
                >
                  <h3
                    style={{
                      fontSize: `11px`,
                      fontWeight: `900`,
                      color: `#E07000`,
                      textTransform: `uppercase`,
                      letterSpacing: `1px`,
                      marginBottom: `8px`,
                    }}
                  >{`Billed To (Client)`}</h3>
                  <div
                    style={{
                      fontSize: `14px`,
                      fontWeight: `800`,
                      color: `#1e293b`,
                      marginBottom: `6px`,
                    }}
                  >
                    {(
                      m.billingName ||
                      i.leadId?.name ||
                      `Valued Customer`
                    ).toUpperCase()}
                  </div>
                  {i.leadId?.email && (
                    <div
                      style={{
                        fontSize: `11px`,
                        color: `#64748b`,
                        display: `flex`,
                        alignItems: `center`,
                        gap: `6px`,
                        marginBottom: `4px`,
                      }}
                    >
                      <IconMail size={11} className="text-[#0050A0]" />
                      {` `}
                      {i.leadId.email}
                    </div>
                  )}
                  {i.leadId?.phone && (
                    <div
                      style={{
                        fontSize: `11px`,
                        color: `#64748b`,
                        display: `flex`,
                        alignItems: `center`,
                        gap: `6px`,
                        marginBottom: `4px`,
                      }}
                    >
                      <IconPhone size={11} className="text-[#0050A0]" />
                      {` `}
                      {i.leadId.phone}
                    </div>
                  )}
                  {i.leadId?.address && (
                    <div
                      style={{
                        fontSize: `10px`,
                        color: `#64748b`,
                        display: `flex`,
                        alignItems: `flex-start`,
                        gap: `6px`,
                        marginBottom: `4px`,
                        lineHeight: `1.4`,
                      }}
                    >
                      <IconMapPin
                        size={11}
                        style={{
                          marginTop: `2px`,
                          flexShrink: 0,
                        }}
                        className="text-[#0050A0]"
                      />
                      <span>{i.leadId.address.toUpperCase()}</span>
                    </div>
                  )}
                  <div
                    style={{
                      fontSize: `11px`,
                      color: `#1e293b`,
                      fontWeight: `bold`,
                      display: `flex`,
                      alignItems: `center`,
                      gap: `6px`,
                      borderTop: `1px dashed #cbd5e1`,
                      paddingTop: `6px`,
                      marginTop: `6px`,
                    }}
                  >
                    <IconZap size={11} className="text-[#E07000]" />
                    <span>
                      {`Consumer No: `}
                      {i.leadId?.consumerNumber || `N/A`}
                    </span>
                  </div>
                </div>
                <div
                  style={{
                    background: `#f8fafc`,
                    padding: `14px 18px`,
                    borderRadius: `16px`,
                    border: `1px solid #cbd5e1`,
                  }}
                >
                  <h3
                    style={{
                      fontSize: `11px`,
                      fontWeight: `900`,
                      color: `#0050A0`,
                      textTransform: `uppercase`,
                      letterSpacing: `1px`,
                      marginBottom: `8px`,
                    }}
                  >
                    Billed By
                  </h3>
                  <div
                    style={{
                      fontSize: `14px`,
                      fontWeight: `800`,
                      color: `#1e293b`,
                      marginBottom: `6px`,
                    }}
                  >
                    PRIME SOLAR
                  </div>
                  <div
                    style={{
                      fontSize: `10px`,
                      color: `#64748b`,
                      display: `flex`,
                      alignItems: `flex-start`,
                      gap: `6px`,
                      lineHeight: `1.4`,
                    }}
                  >
                    <IconMapPin
                      size={11}
                      style={{
                        marginTop: `2px`,
                        flexShrink: 0,
                      }}
                      className="text-[#E07000]"
                    />
                    <span>{`Plot #332 & 333, Lane :12, Panchseel Enclave, HT Road, Kompally – 500100`}</span>
                  </div>
                  <div
                    style={{
                      fontSize: `11px`,
                      color: `#64748b`,
                      marginTop: `4px`,
                      fontWeight: `700`,
                    }}
                  >
                    Ph: 8978062233, 9985826226
                  </div>
                  <div
                    style={{
                      fontSize: `11px`,
                      color: `#64748b`,
                      marginTop: `2px`,
                      fontWeight: `700`,
                    }}
                  >{`Email: prime.solar26226@gmail.com`}</div>
                  <div
                    style={{
                      fontSize: `11px`,
                      color: `#64748b`,
                      marginTop: `2px`,
                      fontWeight: `700`,
                    }}
                  >
                    GSTIN: 36BOZPM3056C2ZM
                  </div>
                </div>
              </div>
              <h3 style={x.sectionTitle}>Order Details</h3>
              <table style={x.table}>
                <thead>
                  <tr style={x.th}>
                    <th
                      style={{
                        ...x.th,
                        borderTopLeftRadius: `4px`,
                      }}
                    >
                      Description
                    </th>
                    <th
                      style={{
                        ...x.th,
                        textAlign: `center`,
                      }}
                    >
                      Payment Mode
                    </th>
                    <th
                      style={{
                        ...x.th,
                        textAlign: `center`,
                      }}
                    >
                      Reference
                    </th>
                    <th
                      style={{
                        ...x.th,
                        textAlign: `right`,
                        borderTopRightRadius: `4px`,
                      }}
                    >
                      Total Amount
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td style={x.td}>Booking Amount Received</td>
                    <td
                      style={{
                        ...x.td,
                        textAlign: `center`,
                      }}
                    >
                      {i.paymentMode?.toUpperCase() || `CASH`}
                    </td>
                    <td
                      style={{
                        ...x.td,
                        textAlign: `center`,
                        fontSize: `11.5px`,
                        lineHeight: `1.3`,
                      }}
                    >
                      {(() => {
                        if (i.paymentMode === `Cheque`) {
                          let e = i.chequeDate
                            ? new Date(i.chequeDate).toLocaleDateString(`en-GB`)
                            : ``;
                          return (
                            <div>
                              <span
                                style={{
                                  fontWeight: `900`,
                                }}
                              >
                                No:
                              </span>
                              {` `}
                              {i.referenceNo}
                              <br />
                              <span
                                style={{
                                  fontWeight: `900`,
                                }}
                              >
                                Bank:
                              </span>
                              {` `}
                              {i.bankName}
                              <br />
                              {e && (
                                <React.Fragment>
                                  <span
                                    style={{
                                      fontWeight: `900`,
                                    }}
                                  >
                                    Date:
                                  </span>
                                  {` `}
                                  {e}
                                </React.Fragment>
                              )}
                            </div>
                          );
                        }
                        return i.paymentMode === `Bank Transfer` ? (
                          <div>
                            <span
                              style={{
                                fontWeight: `900`,
                              }}
                            >
                              UTR:
                            </span>
                            {` `}
                            {i.referenceNo}
                            <br />
                            <span
                              style={{
                                fontWeight: `900`,
                              }}
                            >
                              Bank:
                            </span>
                            {` `}
                            {i.bankName}
                          </div>
                        ) : (
                          i.referenceNo || `—`
                        );
                      })()}
                    </td>
                    <td
                      style={{
                        ...x.td,
                        textAlign: `right`,
                      }}
                    >
                      {`₹`}
                      {b.total.toLocaleString(`en-IN`, {
                        minimumFractionDigits: 2,
                      })}
                    </td>
                  </tr>
                  <tr
                    style={{
                      backgroundColor: `#f8fafc`,
                    }}
                  >
                    <td
                      colSpan="3"
                      style={{
                        padding: `12px 15px`,
                        textAlign: `right`,
                        fontSize: `12.5px`,
                        fontWeight: `900`,
                        color: `#0050A0`,
                      }}
                    >
                      Total Order Amount
                    </td>
                    <td
                      style={{
                        padding: `12px 15px`,
                        textAlign: `right`,
                        fontSize: `13.5px`,
                        fontWeight: `900`,
                        color: `#0050A0`,
                      }}
                    >
                      {`₹`}
                      {b.total.toLocaleString(`en-IN`, {
                        minimumFractionDigits: 2,
                      })}
                    </td>
                  </tr>
                </tbody>
              </table>
              <div style={x.summarySection}>
                <div style={x.summaryRow}>
                  <span
                    style={{
                      color: `#1e293b`,
                    }}
                  >
                    Total Amount
                  </span>
                  <span
                    style={{
                      color: `#111111`,
                    }}
                  >
                    {`₹`}
                    {b.total.toLocaleString(`en-IN`, {
                      minimumFractionDigits: 2,
                    })}
                  </span>
                </div>
                <div
                  style={{
                    ...x.summaryRow,
                    color: `#166534`,
                  }}
                >
                  <span>Advance Received</span>
                  <span>
                    {`(-) ₹`}
                    {b.advance.toLocaleString(`en-IN`, {
                      minimumFractionDigits: 2,
                    })}
                  </span>
                </div>
                <div style={x.balanceRow}>
                  <span>Balance Due</span>
                  <span>
                    {`₹`}
                    {b.balance.toLocaleString(`en-IN`, {
                      minimumFractionDigits: 2,
                    })}
                  </span>
                </div>
              </div>
              <div
                style={{
                  marginTop: `50px`,
                  display: `flex`,
                  justifyContent: `space-between`,
                  alignItems: `flex-end`,
                }}
              >
                <div
                  style={{
                    width: `380px`,
                    textAlign: `left`,
                  }}
                >
                  <div
                    style={{
                      padding: `15px`,
                      backgroundColor: `#f0f9ff`,
                      borderRadius: `12px`,
                      border: `1px solid #bae6fd`,
                    }}
                  >
                    <p
                      style={{
                        fontSize: `10.5px`,
                        fontWeight: `900`,
                        color: `#0369a1`,
                        marginBottom: `6px`,
                        textTransform: `uppercase`,
                        letterSpacing: `0.05em`,
                      }}
                    >
                      Bank Remittance
                    </p>
                    <table
                      style={{
                        fontSize: `10px`,
                        fontWeight: `800`,
                        color: `#0050A0`,
                        lineHeight: `1.5`,
                        borderCollapse: `collapse`,
                        width: `100%`,
                      }}
                    >
                      <tbody>
                        <tr>
                          <td
                            style={{
                              paddingRight: `8px`,
                              opacity: 0.8,
                            }}
                          >
                            Account Name:
                          </td>
                          <td>MEESALA HARISH</td>
                        </tr>
                        <tr>
                          <td
                            style={{
                              paddingRight: `8px`,
                              opacity: 0.8,
                            }}
                          >
                            Bank Name:
                          </td>
                          <td>HDFC BANK</td>
                        </tr>
                        <tr>
                          <td
                            style={{
                              paddingRight: `8px`,
                              opacity: 0.8,
                            }}
                          >
                            Account No:
                          </td>
                          <td>50100125761891</td>
                        </tr>
                        <tr>
                          <td
                            style={{
                              paddingRight: `8px`,
                              opacity: 0.8,
                            }}
                          >
                            IFSC Code:
                          </td>
                          <td>HDFC0000042</td>
                        </tr>
                        <tr>
                          <td
                            style={{
                              paddingRight: `8px`,
                              opacity: 0.8,
                            }}
                          >
                            Branch:
                          </td>
                          <td>Secunderabad</td>
                        </tr>
                        <tr>
                          <td
                            style={{
                              paddingRight: `8px`,
                              opacity: 0.8,
                            }}
                          >
                            GSTIN:
                          </td>
                          <td>36BOZPM3056C2ZM</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
                <div
                  style={{
                    textAlign: `right`,
                    position: `relative`,
                  }}
                >
                  <p
                    style={{
                      fontSize: `11px`,
                      fontWeight: `900`,
                      color: `#1B3A6B`,
                      marginBottom: `0`,
                    }}
                  >
                    For PRIME SOLAR
                  </p>
                  <div
                    style={{
                      height: `110px`,
                      margin: `5px 0`,
                      position: `relative`,
                    }}
                  />
                  <div
                    style={{
                      borderTop: `1px solid #cbd5e1`,
                      width: `200px`,
                      marginLeft: `auto`,
                      marginTop: `20px`,
                    }}
                  />
                  <p
                    style={{
                      fontSize: `11.5px`,
                      color: `#1e293b`,
                      marginTop: `8px`,
                      fontWeight: `800`,
                      letterSpacing: `0.05em`,
                    }}
                  >
                    Authorized Signatory
                  </p>
                </div>
              </div>
            </div>
            <div style={x.footer}>
              <p
                style={{
                  margin: `4px 0 0 0`,
                  opacity: 0.9,
                  fontSize: `10.5px`,
                }}
              >{`This is a computer-generated booking receipt. | GSTIN: 36BOZPM3056C2ZM`}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export { PaymentReceipt };
