import {
  useLocation,
  useNavigate,
  axios,
  toast,
  IconLoaderCircle,
  IconPlus,
  IconCreditCard,
  IconSearch,
  IconFunnel,
  IconRotateCcw,
  pd,
  IconCalendar,
  IconDownload,
  IconEye,
  IconChevronLeft,
  IconChevronRight,
  IconX,
} from "../vendor/runtime.js";
import React from "react";
import { useAuth } from "./Auth.jsx";
import { SearchSelect } from "./SearchSelect.jsx";
import { API_ORIGIN } from "../config.js";
const Payments = () => {
  let location = useLocation(),
    [payments, setPayments] = React.useState([]),
    [r, i] = React.useState([]),
    [a, o] = React.useState(true),
    [s, c] = React.useState(false),
    [l, u] = React.useState(``),
    [d, f] = React.useState(false),
    p = React.useRef(null),
    [m, h] = React.useState({
      type: `All`,
      fromDate: ``,
      toDate: ``,
    }),
    [g, _] = React.useState(1),
    { user: user } = useAuth(),
    navigate = useNavigate(),
    [x, S] = React.useState({
      leadId: ``,
      amount: ``,
      paymentMode: `Online`,
      paymentType: `Booking Amount`,
      referenceNo: ``,
      bankName: ``,
      chequeDate: ``,
      remarks: ``,
    }),
    [C, w] = React.useState(false),
    T = async () => {
      try {
        let e = {
            headers: {
              Authorization: `Bearer ${user.token}`,
            },
          },
          [t, r] = await Promise.all([
            axios.get(`${API_ORIGIN}/api/payments`, e),
            axios.get(`${API_ORIGIN}/api/leads`, e),
          ]);
        setPayments(t.data);
        i(r.data);
      } catch (e) {
        console.error(e);
      } finally {
        o(false);
      }
    };
  React.useEffect(() => {
    T();
    let e = (e) => {
      p.current && !p.current.contains(e.target) && f(false);
    };
    document.addEventListener(`mousedown`, e);
    return () => document.removeEventListener(`mousedown`, e);
  }, []);
  React.useEffect(() => {
    let t = new URLSearchParams(location.search).get(`leadId`);
    t &&
      (S((e) => ({
        ...e,
        leadId: t,
      })),
      c(true));
  }, [location.search]);
  let E = (e) => {
      navigate(`/dashboard/payments/receipt/${e}?download=true`);
    },
    D = async (e) => {
      e.preventDefault();
      let t = toast.loading(`Logging transaction...`);
      w(true);
      try {
        let e = {
          headers: {
            Authorization: `Bearer ${user.token}`,
          },
        };
        await axios.post(`${API_ORIGIN}/api/payments`, x, e);
        toast.success(`Payment Logged Successfully!`, {
          id: t,
        });
        c(false);
        S({
          leadId: ``,
          amount: ``,
          paymentMode: `Online`,
          paymentType: `Booking Amount`,
          referenceNo: ``,
          bankName: ``,
          chequeDate: ``,
          remarks: ``,
        });
        T();
      } catch (e) {
        let n = e.response?.data?.message || e.message;
        toast.error(`Failed to log payment: ` + n, {
          id: t,
        });
      } finally {
        w(false);
      }
    },
    O = payments.filter((e) => {
      let t =
          e.leadId?.name.toLowerCase().includes(l.toLowerCase()) ||
          e.remarks?.toLowerCase().includes(l.toLowerCase()),
        n = m.type === `All` || e.paymentType === m.type,
        r = true;
      if (m.fromDate || m.toDate) {
        let t = new Date(e.createdAt);
        if ((m.fromDate && t < new Date(m.fromDate) && (r = false), m.toDate)) {
          let e = new Date(m.toDate);
          e.setHours(23, 59, 59, 999);
          t > e && (r = false);
        }
      }
      return t && n && r;
    }),
    k = Math.ceil(O.length / 50),
    A = g * 50,
    j = A - 50,
    M = O.slice(j, A),
    N = (m.type === `All` ? 0 : 1) + +!!m.fromDate + +!!m.toDate;
  if (a)
    return (
      <div className="flex flex-col items-center justify-center h-64 gap-4">
        <IconLoaderCircle className="w-8 h-8 text-[#0050A0] animate-spin" />
        <p className="text-xs font-bold text-slate-600 uppercase tracking-widest">
          Loading Ledger...
        </p>
      </div>
    );
  let P = O.reduce((e, t) => e + t.amount, 0);
  return (
    <div className="space-y-6 lg:space-y-8 animate-in fade-in duration-500 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">
            Financial Ledger
          </h1>
          <p className="text-slate-600 text-sm font-bold tracking-tight">
            Revenue tracking and audit logs
          </p>
        </div>
        <button
          onClick={() => c(true)}
          className="btn-secondary self-start md:self-center"
        >
          <IconPlus className="w-5 h-5" />
          Log Payment
        </button>
      </div>
      <div className="bg-[#0050A0] p-8 rounded-[2.5rem] text-white shadow-xl shadow-[#0050A0]/20 flex items-center justify-between overflow-hidden relative group">
        <div className="absolute right-[-10%] top-[-20%] w-48 h-48 bg-white/10 rounded-full blur-3xl transition-transform group-hover:scale-110" />
        <div>
          <p className="text-[10px] font-black uppercase tracking-[0.2em] opacity-80">
            Total Collection
          </p>
          <h2 className="text-4xl font-black mt-1 tracking-tighter">
            {`₹`}
            {P.toLocaleString()}
          </h2>
        </div>
        <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-md">
          <IconCreditCard className="w-7 h-7" />
        </div>
      </div>
      <div className="flex items-center gap-3">
        <div className="relative flex-1">
          <IconSearch className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
          <input
            type="text"
            placeholder="Search transactions..."
            value={l}
            onChange={(e) => {
              u(e.target.value);
              _(1);
            }}
            className="input-field pl-10"
          />
        </div>
        <div className="relative" ref={p}>
          <button
            onClick={() => f(!d)}
            className={`p-3 rounded-xl border transition-all ${N > 0 ? `bg-[#0050A0]/5 border-[#0050A0] text-[#0050A0]` : `bg-white border-slate-200 text-slate-600 hover:border-slate-400`}`}
          >
            <IconFunnel className="w-5 h-5" />
          </button>
          {d && (
            <div className="absolute right-0 mt-3 w-80 bg-white rounded-3xl shadow-2xl border border-slate-100 z-50 p-6 animate-in zoom-in-95 duration-200">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-bold text-slate-900">Filter Ledger</h3>
                <button
                  onClick={() =>
                    h({
                      type: `All`,
                      fromDate: ``,
                      toDate: ``,
                    })
                  }
                  className="text-[10px] font-black text-[#0050A0] uppercase hover:underline flex items-center gap-1"
                >
                  <IconRotateCcw className="w-3 h-3" />
                  {` Reset`}
                </button>
              </div>
              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest">
                    Type
                  </label>
                  <select
                    value={m.type}
                    onChange={(e) =>
                      h({
                        ...m,
                        type: e.target.value,
                      })
                    }
                    className="input-field bg-slate-50 border-none"
                  >
                    <option value="All">All Types</option>
                    {Object.keys(pd).map((e) => (
                      <option key={e} value={e}>
                        {e}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest">
                    Date Range
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    <input
                      type="date"
                      value={m.fromDate}
                      onChange={(e) =>
                        h({
                          ...m,
                          fromDate: e.target.value,
                        })
                      }
                      className="input-field text-xs px-2 bg-slate-50 border-none"
                    />
                    <input
                      type="date"
                      value={m.toDate}
                      onChange={(e) =>
                        h({
                          ...m,
                          toDate: e.target.value,
                        })
                      }
                      className="input-field text-xs px-2 bg-slate-50 border-none"
                    />
                  </div>
                </div>
                <button
                  onClick={() => f(false)}
                  className="w-full btn-primary justify-center rounded-2xl text-[10px] uppercase tracking-widest shadow-lg shadow-[#0050A0]/20"
                >
                  Apply
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
      <div className="bg-white rounded-[2.5rem] shadow-sm border border-slate-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[750px]">
            <thead>
              <tr className="bg-slate-50/70 border-b border-slate-100">
                <th className="px-8 py-5 text-[11px] font-black text-slate-500 uppercase tracking-widest">
                  Client / Account
                </th>
                <th className="px-8 py-5 text-[11px] font-black text-slate-500 uppercase tracking-widest">
                  Phase / Type
                </th>
                <th className="px-8 py-5 text-[11px] font-black text-slate-500 uppercase tracking-widest">
                  Transaction Details
                </th>
                <th className="px-8 py-5 text-[11px] font-black text-slate-500 uppercase tracking-widest">
                  Amount
                </th>
                <th className="px-8 py-5 text-[11px] font-black text-slate-500 uppercase tracking-widest">
                  Audited By
                </th>
                <th className="px-8 py-5 text-right text-[11px] font-black text-slate-500 uppercase tracking-widest">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {M.map((e) => (
                <tr
                  key={e._id}
                  className="hover:bg-slate-50/30 transition-colors group"
                >
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center text-[#0050A0] font-black shadow-inner overflow-hidden shrink-0 text-xs">
                        {e.leadId?.personalInfo?.profileImage ? (
                          <img
                            src={e.leadId.personalInfo.profileImage}
                            alt={e.leadId.name}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          e.leadId?.name.charAt(0).toUpperCase()
                        )}
                      </div>
                      <div className="min-w-0">
                        <h4 className="font-bold text-slate-900 truncate uppercase tracking-tight text-xs">
                          {e.leadId?.name}
                        </h4>
                        <p className="text-[10px] text-slate-500 font-medium mt-0.5">
                          {e.leadId?.phone}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-5">
                    <div className="flex flex-col gap-1">
                      <span
                        className={`px-2 py-0.5 rounded-md text-[8px] font-black uppercase border w-fit ${pd[e.paymentType]}`}
                      >
                        {e.paymentType}
                      </span>
                      <span className="text-[8px] font-black text-slate-400 uppercase tracking-widest">
                        {`#`}
                        {e._id.slice(-6).toUpperCase()}
                      </span>
                    </div>
                  </td>
                  <td className="px-8 py-5">
                    <div className="flex flex-col gap-0.5 text-xs font-semibold text-slate-700">
                      <span className="flex items-center gap-1.5">
                        <span className="text-[9px] font-black text-[#0050A0] uppercase bg-[#0050A0]/5 px-1.5 py-0.5 rounded border border-[#0050A0]/10">
                          {e.paymentMode}
                        </span>
                        {e.referenceNo && (
                          <span className="text-[9px] font-bold text-slate-400 truncate max-w-[120px]">
                            {`Ref: `}
                            {e.referenceNo}
                          </span>
                        )}
                      </span>
                      <span className="text-[9px] text-slate-400 mt-1 uppercase font-black flex items-center gap-1">
                        <IconCalendar className="w-3.5 h-3.5" />
                        {new Date(e.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                  </td>
                  <td className="px-8 py-5">
                    <div className="font-black text-slate-900 text-sm">
                      {`₹`}
                      {e.amount.toLocaleString(`en-IN`)}
                    </div>
                  </td>
                  <td className="px-8 py-5">
                    <span className="text-[10px] font-black text-slate-600 uppercase tracking-wider">
                      {e.addedBy?.name || `System`}
                    </span>
                  </td>
                  <td className="px-8 py-5 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => E(e._id)}
                        className="p-2 bg-slate-50 text-slate-500 rounded-xl hover:bg-[#0050A0] hover:text-white transition-all shadow-sm active:scale-95 border border-slate-100"
                        title="Download Receipt"
                      >
                        <IconDownload className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() =>
                          navigate(`/dashboard/payments/receipt/${e._id}`)
                        }
                        className="p-2 bg-slate-50 text-slate-500 rounded-xl hover:bg-[#0050A0] hover:text-white transition-all shadow-sm active:scale-95 border border-slate-100"
                        title="View Receipt"
                      >
                        <IconEye className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      {k > 1 && (
        <div className="flex items-center justify-center gap-3 pt-4 pb-8">
          <button
            disabled={g === 1}
            onClick={() => _((e) => e - 1)}
            className="p-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 disabled:opacity-30"
          >
            <IconChevronLeft className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-1">
            {[...Array(k)].map((e, t) => (
              <button
                key={t}
                onClick={() => _(t + 1)}
                className={`w-9 h-9 rounded-lg font-black text-xs transition-all ${g === t + 1 ? `bg-[#0050A0] text-white shadow-sm` : `bg-white text-slate-600 border border-slate-200`}`}
              >
                {t + 1}
              </button>
            ))}
          </div>
          <button
            disabled={g === k}
            onClick={() => _((e) => e + 1)}
            className="p-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 disabled:opacity-30"
          >
            <IconChevronRight className="w-5 h-5" />
          </button>
        </div>
      )}
      {s && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[110] flex items-center justify-center p-6 overflow-y-auto">
          <div className="bg-white w-full max-w-md rounded-[2.5rem] shadow-xl overflow-hidden my-auto animate-in zoom-in-95 duration-300">
            <div className="p-8 border-b border-slate-100 bg-[#0050A0]/5 flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-black text-[#0050A0]">
                  Log Revenue
                </h2>
                <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mt-1">
                  Audit Entry
                </p>
              </div>
              <button
                onClick={() => c(false)}
                className="p-2 hover:bg-slate-50 rounded-lg transition-all text-slate-500"
              >
                <IconX className="w-6 h-6" />
              </button>
            </div>
            <form onSubmit={D} className="p-8 space-y-6">
              <div className="space-y-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest ml-1">{`Client Account *`}</label>
                  <SearchSelect
                    required={true}
                    value={x.leadId}
                    onChange={(e) =>
                      S({
                        ...x,
                        leadId: e,
                      })
                    }
                    options={r
                      .filter(
                        (e) =>
                          (e.quotationAmount && e.quotationAmount > 0) ||
                          e._id === x.leadId,
                      )
                      .map((e) => ({
                        value: e._id,
                        label: `${e.name} (${e.phone})`,
                      }))}
                    placeholder="Select Account..."
                    searchPlaceholder="Search accounts by name or phone..."
                  />
                </div>
                {x.leadId && (
                  <div className="animate-in fade-in slide-in-from-top-4 duration-500">
                    {(() => {
                      let e = r.find((e) => e._id === x.leadId);
                      if (!e) return null;
                      let n = payments
                          .filter((t) => t.leadId?._id === e._id)
                          .reduce((e, t) => e + t.amount, 0),
                        i = Math.max(0, (e.quotationAmount || 0) - n);
                      return (
                        <div className="bg-[#0050A0]/5 border border-[#0050A0]/10 rounded-[2rem] p-5 space-y-4 relative overflow-hidden group">
                          <div className="flex items-center gap-4 relative z-10">
                            <div className="w-14 h-14 rounded-2xl bg-white shadow-sm border border-slate-100 flex items-center justify-center text-[#0050A0] font-black text-lg overflow-hidden shrink-0 shadow-inner">
                              {e.personalInfo?.profileImage ? (
                                <img
                                  src={e.personalInfo.profileImage}
                                  alt={e.name}
                                  className="w-full h-full object-cover"
                                />
                              ) : (
                                e.name.charAt(0).toUpperCase()
                              )}
                            </div>
                            <div>
                              <h4 className="font-black text-slate-950 uppercase tracking-tight text-sm leading-none mb-1">
                                {e.name}
                              </h4>
                              <div className="flex items-center gap-2 text-[8px] font-black text-slate-500 uppercase tracking-widest">
                                <span className="px-1.5 py-0.5 bg-white rounded-md border border-slate-100 text-[#0050A0]">
                                  {e.status}
                                </span>
                                <span>
                                  {`#`}
                                  {e._id.slice(-6).toUpperCase()}
                                </span>
                              </div>
                            </div>
                          </div>
                          <div className="grid grid-cols-3 gap-3 relative z-10">
                            <div className="bg-white/60 p-3 rounded-xl border border-white/50">
                              <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest mb-0.5">
                                Primary Contact
                              </p>
                              <p className="text-[10px] font-bold text-slate-900 truncate">
                                {e.phone}
                              </p>
                            </div>
                            <div className="bg-white/60 p-3 rounded-xl border border-white/50">
                              <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest mb-0.5">
                                Assigned To
                              </p>
                              <p className="text-[10px] font-bold text-[#0050A0] uppercase truncate">
                                {e.assignedTo?.name || `Unassigned`}
                              </p>
                            </div>
                            <div className="bg-orange-50 p-3 rounded-xl border border-orange-100">
                              <p className="text-[8px] font-black text-orange-500 uppercase tracking-widest mb-0.5">
                                Remaining
                              </p>
                              <p className="text-[10px] font-bold text-orange-600 truncate">
                                {`₹`}
                                {i.toLocaleString(`en-IN`)}
                              </p>
                            </div>
                          </div>
                        </div>
                      );
                    })()}
                  </div>
                )}
                <div className="space-y-1">
                  <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest ml-1">{`Transaction Amount (₹) *`}</label>
                  <input
                    type="number"
                    required={true}
                    value={x.amount}
                    onChange={(e) =>
                      S({
                        ...x,
                        amount: e.target.value,
                      })
                    }
                    className="input-field text-xl font-black"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest ml-1">
                      Phase
                    </label>
                    <select
                      value={x.paymentType}
                      onChange={(e) =>
                        S({
                          ...x,
                          paymentType: e.target.value,
                        })
                      }
                      className="input-field"
                    >
                      {Object.keys(pd).map((e) => (
                        <option key={e} value={e}>
                          {e}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest ml-1">
                      Mode
                    </label>
                    <select
                      value={x.paymentMode}
                      onChange={(e) =>
                        S({
                          ...x,
                          paymentMode: e.target.value,
                        })
                      }
                      className="input-field"
                    >
                      <option value="Online">Online</option>
                      <option value="UPI">{`UPI Scan & Pay`}</option>
                      <option value="Bank Transfer">{`Bank Transfer (NEFT/RTGS)`}</option>
                      <option value="Cheque">Cheque</option>
                      <option value="Cash">Cash</option>
                    </select>
                  </div>
                </div>
                {x.paymentMode === `UPI` && (
                  <div className="space-y-4 bg-slate-50 p-4 rounded-2xl border border-slate-100 animate-in fade-in slide-in-from-top-4 duration-300">
                    <div className="space-y-1">
                      <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest ml-1">{`UPI Transaction ID / Ref No *`}</label>
                      <input
                        type="text"
                        required={true}
                        value={x.referenceNo}
                        onChange={(e) =>
                          S({
                            ...x,
                            referenceNo: e.target.value,
                          })
                        }
                        placeholder="e.g. 6388908096"
                        className="input-field bg-white"
                      />
                    </div>
                    <div className="flex flex-col items-center justify-center p-4 bg-white rounded-xl border border-slate-100 gap-2 animate-in fade-in duration-300">
                      <p className="text-[9px] font-black text-emerald-600 uppercase tracking-widest text-center">
                        Payee: MEESALA HARISH
                      </p>
                    </div>
                  </div>
                )}
                {x.paymentMode === `Bank Transfer` && (
                  <div className="space-y-4 bg-slate-50 p-4 rounded-2xl border border-slate-100 animate-in fade-in slide-in-from-top-4 duration-300">
                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-1">
                        <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest ml-1">{`UTR / Ref No *`}</label>
                        <input
                          type="text"
                          required={true}
                          value={x.referenceNo}
                          onChange={(e) =>
                            S({
                              ...x,
                              referenceNo: e.target.value,
                            })
                          }
                          placeholder="e.g. UTR / Ref ID"
                          className="input-field bg-white"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest ml-1">{`Remitting Bank Name *`}</label>
                        <input
                          type="text"
                          required={true}
                          value={x.bankName}
                          onChange={(e) =>
                            S({
                              ...x,
                              bankName: e.target.value,
                            })
                          }
                          placeholder="e.g. HDFC, SBI"
                          className="input-field bg-white"
                        />
                      </div>
                    </div>
                    <div className="p-4 bg-white rounded-xl border border-slate-100 space-y-1 text-xs">
                      <p className="text-[9px] font-black text-[#0050A0] uppercase tracking-wider mb-2">
                        Bank Details
                      </p>
                      <p className="font-bold text-slate-700">
                        {`Name: `}
                        <span className="text-slate-900 font-extrabold">
                          MEESALA HARISH
                        </span>
                      </p>
                      <p className="font-bold text-slate-700">
                        {`Bank: `}
                        <span className="text-slate-900 font-extrabold">
                          HDFC BANK
                        </span>
                      </p>
                      <p className="font-bold text-slate-700">
                        {`A/c No: `}
                        <span className="text-slate-900 font-extrabold">
                          50100125761891
                        </span>
                      </p>
                      <p className="font-bold text-slate-700">
                        {`IFSC: `}
                        <span className="text-slate-900 font-extrabold">
                          HDFC0000042
                        </span>
                      </p>
                      <p className="font-bold text-slate-700">
                        {`Branch: `}
                        <span className="text-slate-900 font-extrabold">
                          Secunderabad
                        </span>
                      </p>
                      <p className="font-bold text-slate-700">
                        {`GSTIN: `}
                        <span className="text-slate-900 font-extrabold">
                          36BOZPM3056C2ZM
                        </span>
                      </p>
                    </div>
                  </div>
                )}
                {x.paymentMode === `Cheque` && (
                  <div className="space-y-4 bg-slate-50 p-4 rounded-2xl border border-slate-100 animate-in fade-in slide-in-from-top-4 duration-300">
                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-1">
                        <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest ml-1">{`Cheque Number *`}</label>
                        <input
                          type="text"
                          required={true}
                          value={x.referenceNo}
                          onChange={(e) =>
                            S({
                              ...x,
                              referenceNo: e.target.value,
                            })
                          }
                          placeholder="e.g. 691244"
                          className="input-field bg-white"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest ml-1">{`Remitting Bank Name *`}</label>
                        <input
                          type="text"
                          required={true}
                          value={x.bankName}
                          onChange={(e) =>
                            S({
                              ...x,
                              bankName: e.target.value,
                            })
                          }
                          placeholder="e.g. PNB, SBI"
                          className="input-field bg-white"
                        />
                      </div>
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest ml-1">{`Cheque Date *`}</label>
                      <input
                        type="date"
                        required={true}
                        value={x.chequeDate}
                        onChange={(e) =>
                          S({
                            ...x,
                            chequeDate: e.target.value,
                          })
                        }
                        className="input-field bg-white"
                      />
                    </div>
                  </div>
                )}
                {x.paymentMode === `Online` && (
                  <div className="space-y-1 animate-in fade-in slide-in-from-top-4 duration-300">
                    <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest ml-1">{`Transaction Ref / ID (Optional)`}</label>
                    <input
                      type="text"
                      value={x.referenceNo}
                      onChange={(e) =>
                        S({
                          ...x,
                          referenceNo: e.target.value,
                        })
                      }
                      placeholder="e.g. txn_12345"
                      className="input-field"
                    />
                  </div>
                )}
                <div className="space-y-1">
                  <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest ml-1">
                    Internal Remarks
                  </label>
                  <input
                    type="text"
                    value={x.remarks}
                    onChange={(e) =>
                      S({
                        ...x,
                        remarks: e.target.value,
                      })
                    }
                    className="input-field"
                  />
                </div>
              </div>
              <div className="flex gap-4 pt-4">
                <button
                  type="button"
                  onClick={() => c(false)}
                  className="flex-1 p-4 bg-slate-50 text-slate-600 rounded-2xl font-black uppercase text-[10px] tracking-widest"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={C}
                  className="btn-primary flex-[2] p-4 justify-center rounded-2xl text-[10px] uppercase tracking-widest shadow-lg shadow-[#0050A0]/20"
                >
                  {C ? (
                    <IconLoaderCircle className="w-5 h-5 animate-spin" />
                  ) : (
                    `Confirm Log`
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
export { Payments };
