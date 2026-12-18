import React from "react";
import { useAuth } from "./Auth.jsx";
import {
  useNavigate,
  axios,
  IconLoaderCircle,
  IconPlus,
  IconSearch,
  IconFunnel,
  IconRotateCcw,
  EU,
  IconCalendar,
  IconFileText,
  DU,
  IconZap,
  IconCircleAlert,
  toast,
  IconDownload,
  IconEye,
  IconChevronLeft,
  IconChevronRight,
} from "../vendor/runtime.js";
import { ConfirmDialog } from "./ConfirmDialog.jsx";
import { API_ORIGIN } from "../config.js";
const Quotations = () => {
  let [quotations, setQuotations] = React.useState([]),
    [n, r] = React.useState(true),
    [i, a] = React.useState(``),
    [o, s] = React.useState(false),
    c = React.useRef(null),
    [l, u] = React.useState({
      status: `All`,
      fromDate: ``,
      toDate: ``,
    }),
    [d, f] = React.useState(1),
    { user: user } = useAuth(),
    navigate = useNavigate(),
    [h, g] = React.useState({
      isOpen: false,
      title: ``,
      message: ``,
      onConfirm: () => {},
    }),
    _ = async () => {
      try {
        let e = {
            headers: {
              Authorization: `Bearer ${user.token}`,
            },
          },
          { data: data } = await axios.get(`${API_ORIGIN}/api/quotations`, e);
        setQuotations(data);
      } catch (e) {
        console.error(e);
      } finally {
        r(false);
      }
    };
  React.useEffect(() => {
    _();
    let e = (e) => {
      c.current && !c.current.contains(e.target) && s(false);
    };
    document.addEventListener(`mousedown`, e);
    return () => document.removeEventListener(`mousedown`, e);
  }, []);
  let y = (e) => {
      navigate(`/dashboard/quotations/view/${e}?download=true`);
    },
    b = quotations.filter((e) => {
      let t =
          e.quotationNo.toLowerCase().includes(i.toLowerCase()) ||
          e.lead?.name.toLowerCase().includes(i.toLowerCase()),
        n = l.status === `All` || e.status === l.status,
        r = true;
      if (l.fromDate || l.toDate) {
        let t = new Date(e.date);
        if ((l.fromDate && t < new Date(l.fromDate) && (r = false), l.toDate)) {
          let e = new Date(l.toDate);
          e.setHours(23, 59, 59, 999);
          t > e && (r = false);
        }
      }
      return t && n && r;
    }),
    x = Math.ceil(b.length / 50),
    S = d * 50,
    C = S - 50,
    w = b.slice(C, S),
    T = (l.status === `All` ? 0 : 1) + +!!l.fromDate + +!!l.toDate;
  return n ? (
    <div className="flex flex-col items-center justify-center h-64 gap-4">
      <IconLoaderCircle className="w-8 h-8 text-[#0050A0] animate-spin" />
      <p className="text-xs font-black text-slate-600 uppercase tracking-widest">
        Loading Proposals...
      </p>
    </div>
  ) : (
    <div className="space-y-6 animate-in fade-in duration-500 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">
            Quotations
          </h1>
          <p className="text-slate-600 text-sm font-bold tracking-tight">
            Engineering estimates and technical proposals
          </p>
        </div>
        <button
          onClick={() => navigate(`/dashboard/quotations/create`)}
          className="btn-secondary self-start md:self-center"
        >
          <IconPlus className="w-5 h-5" />
          Create Proposal
        </button>
      </div>
      <div className="glass-card p-4 flex items-center gap-4">
        <div className="relative flex-1">
          <IconSearch className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
          <input
            type="text"
            placeholder="Search by proposal ID or customer..."
            value={i}
            onChange={(e) => {
              a(e.target.value);
              f(1);
            }}
            className="input-field pl-10"
          />
        </div>
        <div className="relative" ref={c}>
          <button
            onClick={() => s(!o)}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border transition-all text-xs font-black uppercase tracking-wider ${T > 0 ? `bg-[#0050A0]/5 border-[#0050A0] text-[#0050A0]` : `bg-white border-slate-200 text-slate-600 hover:border-slate-400`}`}
          >
            <IconFunnel className="w-4 h-4" />
            Filters
            {T > 0 && (
              <span className="w-5 h-5 bg-[#0050A0] text-white rounded-full flex items-center justify-center text-[10px]">
                {T}
              </span>
            )}
          </button>
          {o && (
            <div className="absolute right-0 mt-3 w-80 bg-white rounded-2xl shadow-2xl border border-slate-100 z-50 p-6 animate-in zoom-in-95 duration-200">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-bold text-slate-900">Refine List</h3>
                <button
                  onClick={() => {
                    u({
                      status: `All`,
                      fromDate: ``,
                      toDate: ``,
                    });
                    s(false);
                  }}
                  className="text-[10px] font-black text-[#0050A0] uppercase hover:underline flex items-center gap-1"
                >
                  <IconRotateCcw className="w-3 h-3" />
                  {` Reset`}
                </button>
              </div>
              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest">
                    Proposal Status
                  </label>
                  <select
                    value={l.status}
                    onChange={(e) =>
                      u({
                        ...l,
                        status: e.target.value,
                      })
                    }
                    className="input-field bg-slate-50 border-none"
                  >
                    <option value="All">All Statuses</option>
                    {Object.keys(EU).map((e) => (
                      <option key={e} value={e}>
                        {e}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest flex items-center gap-2">
                    <IconCalendar className="w-3.5 h-3.5" />
                    {` Date Range`}
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <p className="text-[9px] text-slate-500 font-bold uppercase ml-1">
                        From
                      </p>
                      <input
                        type="date"
                        value={l.fromDate}
                        onChange={(e) =>
                          u({
                            ...l,
                            fromDate: e.target.value,
                          })
                        }
                        className="input-field text-xs py-2 px-3 bg-slate-50 border-none"
                      />
                    </div>
                    <div className="space-y-1">
                      <p className="text-[9px] text-slate-500 font-bold uppercase ml-1">
                        To
                      </p>
                      <input
                        type="date"
                        value={l.toDate}
                        onChange={(e) =>
                          u({
                            ...l,
                            toDate: e.target.value,
                          })
                        }
                        className="input-field text-xs py-2 px-3 bg-slate-50 border-none"
                      />
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => s(false)}
                  className="w-full btn-primary justify-center py-3 text-[10px] uppercase tracking-widest shadow-lg shadow-[#0050A0]/20 mt-2"
                >
                  Apply Filters
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-3">
        {w.map((e) => (
          <div
            key={e._id}
            className="glass-card hover:border-[#0050A0]/20 group flex flex-col overflow-hidden transition-all"
          >
            <div className="p-4 flex flex-col h-full">
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#0050A0]/5 flex items-center justify-center text-[#0050A0] border border-[#0050A0]/10">
                    <IconFileText className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-black text-slate-900 leading-none mb-0.5 uppercase tracking-tight text-sm">
                      {DU(e.quotationNo)}
                    </h3>
                    <p className="text-[9px] font-black text-slate-400 uppercase mt-0.5 tracking-widest">
                      {new Date(e.date).toLocaleDateString()}
                    </p>
                  </div>
                </div>
                <span
                  className={`badge ${EU[e.status]} text-[8px] font-black shadow-sm px-2 py-0.5 rounded-md`}
                >
                  {e.status}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-4 py-4 border-y border-slate-50">
                <div className="space-y-0.5 flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-slate-50 border border-slate-100 flex items-center justify-center text-[#0050A0] font-black overflow-hidden shrink-0 text-xs">
                    {e.lead?.personalInfo?.profileImage ? (
                      <img
                        src={e.lead.personalInfo.profileImage}
                        alt={e.lead.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      e.lead?.name.charAt(0).toUpperCase()
                    )}
                  </div>
                  <div className="overflow-hidden">
                    <p className="text-[8px] text-slate-400 uppercase font-black tracking-widest leading-none mb-0.5">
                      Customer
                    </p>
                    <p className="text-xs font-bold text-slate-800 truncate uppercase leading-none">
                      {e.lead?.name}
                    </p>
                  </div>
                </div>
                <div className="space-y-0.5">
                  <p className="text-[8px] text-slate-400 uppercase font-black tracking-widest">
                    System Size
                  </p>
                  <p className="text-xs font-bold text-slate-900 flex items-center gap-1">
                    <IconZap className="w-3 h-3 text-orange-500" />
                    {e.systemSize}
                  </p>
                </div>
                <div className="space-y-0.5">
                  <p className="text-[8px] text-slate-400 uppercase font-black tracking-widest">
                    Net Price
                  </p>
                  <p className="text-sm font-black text-[#0050A0]">
                    {`₹`}
                    {e.netPrice.toLocaleString()}
                  </p>
                </div>
                <div className="space-y-0.5">
                  <p className="text-[8px] text-slate-400 uppercase font-black tracking-widest">
                    Effective Price
                  </p>
                  <p className="text-sm font-black text-emerald-600">
                    {`₹`}
                    {e.netEffectivePrice.toLocaleString()}
                  </p>
                </div>
              </div>
              <div className="mt-4 flex items-center justify-between">
                <div className="text-[8px] font-black text-slate-400 uppercase tracking-widest">
                  {`By: `}
                  <span className="text-slate-800">
                    {e.createdBy?.name.split(` `)[0]}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  {e.status === `Pending` && (
                    <React.Fragment>
                      <button
                        onClick={() =>
                          navigate(`/dashboard/quotations/edit/${e._id}`)
                        }
                        className="py-1.5 px-3 bg-amber-50 text-amber-600 rounded-lg hover:bg-amber-600 hover:text-white transition-all shadow-sm border border-amber-100 font-black text-[8px] uppercase tracking-widest"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => {
                          g({
                            isOpen: true,
                            title: `Generate Invoice?`,
                            message: (
                              <div className="flex flex-col items-center gap-4 text-center">
                                <p className="text-slate-500 font-bold text-sm leading-relaxed px-2">
                                  {`Convert Proposal `}
                                  <strong className="text-slate-800">
                                    {DU(e.quotationNo)}
                                  </strong>
                                  {` into a formal tax invoice?`}
                                </p>
                                <div className="flex items-start gap-3 p-4 bg-amber-50 rounded-2xl border border-amber-200 text-left w-full mt-2">
                                  <IconCircleAlert className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                                  <div>
                                    <p className="text-xs font-black text-amber-800 uppercase tracking-wider">
                                      Important Notice
                                    </p>
                                    <p className="text-[10px] text-amber-700 font-bold uppercase tracking-wide mt-1 leading-normal">
                                      Once a quotation is converted into an
                                      invoice, it cannot be edited or modified.
                                    </p>
                                  </div>
                                </div>
                              </div>
                            ),
                            onConfirm: async () => {
                              let t = toast.loading(
                                `Generating Tax Invoice...`,
                              );
                              try {
                                let n = {
                                  headers: {
                                    Authorization: `Bearer ${user.token}`,
                                  },
                                };
                                await axios.post(
                                  `${API_ORIGIN}/api/invoices`,
                                  {
                                    leadId: e.lead?._id,
                                    quotationId: e._id,
                                    systemSize: e.systemSize,
                                    solarPanels: e.solarPanels,
                                    inverter: e.inverter,
                                    baseAmount: e.isGstInclusive
                                      ? e.netPrice
                                      : e.netPrice - e.gstAmount,
                                    gstPercentage: e.gstPercentage,
                                    isGstInclusive: !!e.isGstInclusive,
                                    amountPaid: 0,
                                  },
                                  n,
                                );
                                toast.success(`Invoice Generated!`, {
                                  id: t,
                                });
                                _();
                              } catch (e) {
                                let n = e.response?.data?.message || e.message;
                                toast.error(`Failed: ` + n, {
                                  id: t,
                                });
                              }
                            },
                          });
                        }}
                        className="py-1.5 px-3 bg-emerald-50 text-emerald-600 rounded-lg hover:bg-emerald-600 hover:text-white transition-all shadow-sm border border-emerald-100 font-black text-[8px] uppercase tracking-widest"
                      >
                        Invoice
                      </button>
                    </React.Fragment>
                  )}
                  <button
                    onClick={() => y(e._id)}
                    className="p-1.5 bg-slate-50 text-slate-600 rounded-lg hover:bg-[#0050A0] hover:text-white transition-all shadow-sm border border-slate-100"
                  >
                    <IconDownload className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() =>
                      navigate(`/dashboard/quotations/view/${e._id}`)
                    }
                    className="py-1.5 px-4 bg-[#0050A0]/5 text-[#0050A0] rounded-lg hover:bg-[#0050A0] hover:text-white transition-all font-black text-[8px] uppercase tracking-widest flex items-center justify-center gap-2"
                  >
                    View
                    <IconEye className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      {x > 1 && (
        <div className="flex items-center justify-center gap-3 pt-4">
          <button
            disabled={d === 1}
            onClick={() => f((e) => e - 1)}
            className="p-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 disabled:opacity-30 transition-all"
          >
            <IconChevronLeft className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-1">
            {[...Array(x)].map((e, t) => (
              <button
                key={t}
                onClick={() => f(t + 1)}
                className={`w-9 h-9 rounded-lg font-black text-xs transition-all ${d === t + 1 ? `bg-[#0050A0] text-white shadow-sm` : `bg-white text-slate-600 border border-slate-200`}`}
              >
                {t + 1}
              </button>
            ))}
          </div>
          <button
            disabled={d === x}
            onClick={() => f((e) => e + 1)}
            className="p-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 disabled:opacity-30 transition-all"
          >
            <IconChevronRight className="w-5 h-5" />
          </button>
        </div>
      )}
      {b.length === 0 && (
        <div className="text-center py-20 glass-card">
          <IconFileText className="w-12 h-12 text-slate-200 mx-auto mb-4" />
          <h2 className="text-xl font-black text-slate-800">
            No proposals found
          </h2>
          <p className="text-slate-600 text-sm mt-1 font-bold uppercase tracking-widest">
            Adjust your filters
          </p>
        </div>
      )}
      <ConfirmDialog
        isOpen={h.isOpen}
        onClose={() =>
          g({
            ...h,
            isOpen: false,
          })
        }
        onConfirm={h.onConfirm}
        title={h.title}
        message={h.message}
      />
    </div>
  );
};
export { Quotations };
