import React from "react";
import { useAuth } from "./Auth.jsx";
import {
  useNavigate,
  axios,
  toast,
  MU,
  IconLoaderCircle,
  IconSearch,
  IconFunnel,
  IconRotateCcw,
  jU,
  IconCalendar,
  IconReceipt,
  IconEye,
  IconCircleAlert,
  IconTrash,
  IconChevronLeft,
  IconChevronRight,
} from "../vendor/runtime.js";
import { ConfirmDialog } from "./ConfirmDialog.jsx";
import { API_ORIGIN } from "../config.js";
const Invoices = () => {
  let [invoices, setInvoices] = React.useState([]),
    [n, r] = React.useState([]),
    [i, a] = React.useState(true),
    [o, s] = React.useState(``),
    [c, l] = React.useState(false),
    u = React.useRef(null),
    [d, f] = React.useState({
      status: `All`,
      fromDate: ``,
      toDate: ``,
    }),
    [p, m] = React.useState({
      isOpen: false,
      title: ``,
      message: ``,
      onConfirm: () => {},
    }),
    [h, g] = React.useState(1),
    { user: user } = useAuth(),
    navigate = useNavigate(),
    b = async () => {
      try {
        let e = {
            headers: {
              Authorization: `Bearer ${user.token}`,
            },
          },
          [n, i] = await Promise.all([
            axios.get(`${API_ORIGIN}/api/invoices`, e),
            axios.get(`${API_ORIGIN}/api/payments`, e),
          ]);
        setInvoices(n.data);
        r(i.data);
      } catch (e) {
        console.error(e);
      } finally {
        a(false);
      }
    };
  React.useEffect(() => {
    b();
    let e = (e) => {
      u.current && !u.current.contains(e.target) && l(false);
    };
    document.addEventListener(`mousedown`, e);
    return () => document.removeEventListener(`mousedown`, e);
  }, []);
  let x = (e) => {
      m({
        isOpen: true,
        title: `Delete Bill?`,
        message: `Are you sure you want to delete this GST/Without-GST bill? This action will revert the quotation back to pending and cannot be undone.`,
        onConfirm: async () => {
          let t = toast.loading(`Deleting invoice...`);
          try {
            let n = {
              headers: {
                Authorization: `Bearer ${user.token}`,
              },
            };
            await axios.delete(`${API_ORIGIN}/api/invoices/${e}`, n);
            toast.success(`Invoice deleted successfully`, {
              id: t,
            });
            b();
          } catch (e) {
            let n = e.response?.data?.message || e.message;
            toast.error(`Failed to delete invoice: ` + n, {
              id: t,
            });
          }
        },
      });
    },
    S = invoices
      .map((e) => {
        let t = n
            .filter((t) => t.leadId?._id === e.lead?._id)
            .reduce((e, t) => e + t.amount, 0),
          r = Math.max(0, e.totalAmount - t),
          i = `Unpaid`;
        t > 0 && (i = r <= 0 ? `Paid` : `Partially Paid`);
        return {
          ...e,
          computedBalance: r,
          computedStatus: i,
        };
      })
      .filter((e) => {
        let t =
            MU(e.invoiceNo).toLowerCase().includes(o.toLowerCase()) ||
            e.lead?.name.toLowerCase().includes(o.toLowerCase()),
          n = d.status === `All` || e.computedStatus === d.status,
          r = true;
        if (d.fromDate || d.toDate) {
          let t = new Date(e.createdAt || e.date);
          if (
            (d.fromDate && t < new Date(d.fromDate) && (r = false), d.toDate)
          ) {
            let e = new Date(d.toDate);
            e.setHours(23, 59, 59, 999);
            t > e && (r = false);
          }
        }
        return t && n && r;
      }),
    C = Math.ceil(S.length / 50),
    w = h * 50,
    T = w - 50,
    E = S.slice(T, w),
    D = (d.status === `All` ? 0 : 1) + +!!d.fromDate + +!!d.toDate;
  return i ? (
    <div className="flex flex-col items-center justify-center h-64 gap-4">
      <IconLoaderCircle className="w-8 h-8 text-[#0050A0] animate-spin" />
      <p className="text-xs font-black text-slate-600 uppercase tracking-widest">
        Loading Records...
      </p>
    </div>
  ) : (
    <div className="space-y-6 animate-in fade-in duration-500 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">
            Billing Ledger
          </h1>
          <p className="text-slate-600 text-sm font-bold tracking-tight">
            Invoice history and payment synchronization
          </p>
        </div>
        <div className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-xl border border-slate-100 shadow-sm self-start md:self-center">
          <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
          <span className="text-[10px] font-black uppercase text-slate-600 tracking-widest">
            Real-time Data
          </span>
        </div>
      </div>
      <div className="glass-card p-4 flex items-center gap-4">
        <div className="relative flex-1">
          <IconSearch className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
          <input
            type="text"
            placeholder="Search by ID or name..."
            value={o}
            onChange={(e) => {
              s(e.target.value);
              g(1);
            }}
            className="input-field pl-10"
          />
        </div>
        <div className="relative" ref={u}>
          <button
            onClick={() => l(!c)}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border transition-all text-xs font-black uppercase tracking-wider ${D > 0 ? `bg-[#0050A0]/5 border-[#0050A0] text-[#0050A0]` : `bg-white border-slate-200 text-slate-600 hover:border-slate-400`}`}
          >
            <IconFunnel className="w-4 h-4" />
            Refine
            {D > 0 && (
              <span className="w-5 h-5 bg-[#0050A0] text-white rounded-full flex items-center justify-center text-[10px]">
                {D}
              </span>
            )}
          </button>
          {c && (
            <div className="absolute right-0 mt-3 w-80 bg-white rounded-2xl shadow-2xl border border-slate-100 z-50 p-6 animate-in zoom-in-95 duration-200">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-bold text-slate-900">Filter Ledger</h3>
                <button
                  onClick={() => {
                    f({
                      status: `All`,
                      fromDate: ``,
                      toDate: ``,
                    });
                    l(false);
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
                    Payment Status
                  </label>
                  <select
                    value={d.status}
                    onChange={(e) =>
                      f({
                        ...d,
                        status: e.target.value,
                      })
                    }
                    className="input-field bg-slate-50 border-none"
                  >
                    <option value="All">All Statuses</option>
                    {Object.keys(jU).map((e) => (
                      <option key={e} value={e}>
                        {e}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest flex items-center gap-2">
                    <IconCalendar className="w-3.5 h-3.5" />
                    {` Billing Period`}
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <p className="text-[9px] text-slate-500 font-bold uppercase ml-1">
                        From
                      </p>
                      <input
                        type="date"
                        value={d.fromDate}
                        onChange={(e) =>
                          f({
                            ...d,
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
                        value={d.toDate}
                        onChange={(e) =>
                          f({
                            ...d,
                            toDate: e.target.value,
                          })
                        }
                        className="input-field text-xs py-2 px-3 bg-slate-50 border-none"
                      />
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => l(false)}
                  className="w-full btn-primary justify-center py-3 text-[10px] uppercase tracking-widest shadow-lg shadow-[#0050A0]/20 mt-2"
                >
                  Apply Filter
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
      <div className="grid grid-cols-1 gap-4">
        {E.map((e) => (
          <div
            key={e._id}
            className="glass-card p-6 flex flex-col md:flex-row items-center justify-between gap-6 hover:border-[#0050A0]/20 group transition-all"
          >
            <div className="flex items-center gap-5 w-full md:w-auto">
              <div className="w-14 h-14 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center text-[#0050A0] shrink-0 overflow-hidden shadow-inner">
                {e.lead?.personalInfo?.profileImage ? (
                  <img
                    src={e.lead.personalInfo.profileImage}
                    alt={e.lead.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <IconReceipt className="w-7 h-7" />
                )}
              </div>
              <div className="min-w-0">
                <h3 className="font-black text-slate-900 tracking-tight uppercase leading-none">
                  {MU(e.invoiceNo)}
                </h3>
                <div className="flex items-center gap-2 text-[10px] font-black text-slate-500 uppercase mt-2">
                  <IconCalendar className="w-3.5 h-3.5 text-slate-400" />
                  {new Date(e.createdAt || e.date).toLocaleDateString()}
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 flex-1 w-full">
              <div className="space-y-1">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                  Customer
                </p>
                <p className="text-sm font-bold text-slate-800 truncate">
                  {e.lead?.name}
                </p>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                  Amount
                </p>
                <p className="text-sm font-black text-slate-900">
                  {`₹`}
                  {Math.round(e.totalAmount).toLocaleString(`en-IN`)}
                </p>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                  Balance
                </p>
                <p
                  className={`text-sm font-black ${e.computedBalance > 0 ? `text-orange-600` : `text-emerald-600`}`}
                >
                  {`₹`}
                  {Math.round(e.computedBalance).toLocaleString(`en-IN`)}
                </p>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                  Status
                </p>
                <span
                  className={`badge ${jU[e.computedStatus]} block w-fit shadow-sm`}
                >
                  {e.computedStatus}
                </span>
              </div>
            </div>
            <div className="flex items-center gap-3 w-full md:w-auto">
              {e.computedStatus === `Paid` ? (
                <React.Fragment>
                  <button
                    onClick={() =>
                      navigate(`/dashboard/invoices/view/${e._id}?gst=true`)
                    }
                    className="flex-1 md:flex-none px-4 py-3 bg-[#0050A0]/5 text-[#0050A0] rounded-2xl hover:bg-[#0050A0] hover:text-white transition-all font-black text-[10px] uppercase tracking-widest flex items-center justify-center gap-2 border border-[#0050A0]/10"
                  >
                    <IconEye className="w-3.5 h-3.5" />
                    GST Bill
                  </button>
                  <button
                    onClick={() =>
                      navigate(`/dashboard/invoices/view/${e._id}?gst=false`)
                    }
                    className="flex-1 md:flex-none px-4 py-3 bg-slate-50 text-slate-600 rounded-2xl hover:bg-slate-800 hover:text-white transition-all font-black text-[10px] uppercase tracking-widest flex items-center justify-center gap-2 border border-slate-200"
                  >
                    <IconEye className="w-3.5 h-3.5" />
                    Without GST
                  </button>
                </React.Fragment>
              ) : (
                <span className="text-[10px] font-black text-amber-600 bg-amber-50 border border-amber-100 px-4 py-3 rounded-2xl uppercase tracking-wider flex items-center gap-1.5 shadow-sm">
                  <IconCircleAlert className="w-4 h-4 text-amber-500" />
                  Awaiting Full Payment
                </span>
              )}
              {user?.role === `admin` && (
                <button
                  onClick={() => x(e._id)}
                  className="p-3 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-2xl border border-slate-200 hover:border-rose-100 transition-all active:scale-95 shadow-sm"
                  title="Delete Bill"
                >
                  <IconTrash className="w-4.5 h-4.5" />
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
      {C > 1 && (
        <div className="flex items-center justify-center gap-3 pt-4">
          <button
            disabled={h === 1}
            onClick={() => g((e) => e - 1)}
            className="p-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 disabled:opacity-30 transition-all"
          >
            <IconChevronLeft className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-1">
            {[...Array(C)].map((e, t) => (
              <button
                key={t}
                onClick={() => g(t + 1)}
                className={`w-9 h-9 rounded-lg font-black text-xs transition-all ${h === t + 1 ? `bg-[#0050A0] text-white shadow-sm` : `bg-white text-slate-600 border border-slate-200`}`}
              >
                {t + 1}
              </button>
            ))}
          </div>
          <button
            disabled={h === C}
            onClick={() => g((e) => e + 1)}
            className="p-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 disabled:opacity-30 transition-all"
          >
            <IconChevronRight className="w-5 h-5" />
          </button>
        </div>
      )}
      {S.length === 0 && (
        <div className="text-center py-20 glass-card">
          <IconReceipt className="w-12 h-12 text-slate-200 mx-auto mb-4" />
          <h2 className="text-xl font-bold text-slate-800">No records found</h2>
          <p className="text-slate-600 text-sm mt-1 font-bold uppercase tracking-widest">
            Adjust your search criteria
          </p>
        </div>
      )}
      <ConfirmDialog
        isOpen={p.isOpen}
        onClose={() =>
          m({
            ...p,
            isOpen: false,
          })
        }
        onConfirm={p.onConfirm}
        title={p.title}
        message={p.message}
      />
    </div>
  );
};
export { Invoices };
