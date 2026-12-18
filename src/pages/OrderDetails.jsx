import {
  useParams,
  useNavigate,
  axios,
  toast,
  g_e,
  IconLoaderCircle,
  IconArrowLeft,
  Q9,
  IconCreditCard,
  IconCircleCheck,
  __e,
  IconArrowRight,
  IconRotateCcwClock,
  IconClock,
  IconPaperclip,
  IconX,
  IconFileText,
} from "../vendor/runtime.js";
import { useAuth } from "./Auth.jsx";
import React from "react";
import { API_ORIGIN } from "../config.js";
const OrderDetails = () => {
  let { id: id } = useParams(),
    { user: user } = useAuth(),
    navigate = useNavigate(),
    [r, i] = React.useState(null),
    [a, o] = React.useState(true),
    [s, c] = React.useState(false),
    [l, u] = React.useState(false),
    [d, f] = React.useState(null),
    [p, m] = React.useState(``),
    [h, g] = React.useState(null),
    [_, y] = React.useState(``),
    b = async () => {
      try {
        let n = {
            headers: {
              Authorization: `Bearer ${user.token}`,
            },
          },
          r = await axios.get(`${API_ORIGIN}/api/quotations/${id}`, n);
        i(r.data);
        r.data.loanApplicationId && y(r.data.loanApplicationId);
      } catch {
        toast.error(`Failed to load order details`);
        navigate(`/dashboard/orders`);
      } finally {
        o(false);
      }
    };
  React.useEffect(() => {
    id && b();
  }, [id]);
  let x = (e) => g_e.indexOf(e),
    S = (e) => {
      f(e);
      m(``);
      g(null);
      u(true);
    },
    C = async () => {
      if (!d) return;
      c(true);
      let e = toast.loading(`Updating fulfillment status...`);
      try {
        let n = {
            headers: {
              Authorization: `Bearer ${user.token}`,
            },
          },
          i = null;
        if (h) {
          let e = new FormData();
          e.append(`file`, h);
          let t = await axios.post(`${API_ORIGIN}/api/upload`, e, {
            headers: {
              ...n.headers,
              "Content-Type": `multipart/form-data`,
            },
          });
          i = {
            url: t.data.url,
            name: t.data.name,
          };
        }
        await axios.patch(
          `${API_ORIGIN}/api/quotations/${r._id}/fulfillment`,
          {
            status: d,
            comment: p,
            attachment: i,
          },
          n,
        );
        toast.success(`Status updated successfully!`, {
          id: e,
        });
        b();
        u(false);
      } catch (t) {
        let n = t.response?.data?.message || t.message;
        toast.error(`Update failed: ${n}`, {
          id: e,
        });
      } finally {
        c(false);
      }
    },
    w = async (e) => {
      c(true);
      let n = toast.loading(`Updating EMI status...`);
      try {
        let i = {
          headers: {
            Authorization: `Bearer ${user.token}`,
          },
        };
        await axios.patch(
          `${API_ORIGIN}/api/quotations/${r._id}/emi-status`,
          {
            emiStatus: e,
            loanApplicationId: _,
          },
          i,
        );
        toast.success(`EMI Status updated successfully!`, {
          id: n,
        });
        b();
      } catch (e) {
        let t = e.response?.data?.message || e.message;
        toast.error(`Update failed: ${t}`, {
          id: n,
        });
      } finally {
        c(false);
      }
    };
  return a || !r ? (
    <div className="flex flex-col items-center justify-center h-64 gap-4">
      <IconLoaderCircle className="w-8 h-8 text-[#0050A0] animate-spin" />
      <p className="text-xs font-black text-slate-600 uppercase tracking-widest">
        Loading Timeline...
      </p>
    </div>
  ) : (
    <div className="space-y-6 lg:space-y-8 animate-in fade-in duration-500 pb-20">
      <div className="flex items-center gap-4 border-b border-slate-200 pb-6">
        <button
          onClick={() => navigate(`/dashboard/orders`)}
          className="p-2 hover:bg-slate-100 rounded-xl transition-all text-slate-500 hover:text-slate-900 border border-transparent hover:border-slate-200 shadow-sm"
        >
          <IconArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2 py-0.5 bg-[#E07000]/10 text-[#E07000] font-black text-[10px] uppercase tracking-widest rounded-md border border-[#E07000]/20">
              Order Timeline
            </span>
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
              {r.orderId
                ? `${r.orderId} (${Q9(r.quotationNo)})`
                : Q9(r.quotationNo)}
            </span>
          </div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">
            {r.lead?.name || `Unknown Client`}
          </h1>
        </div>
      </div>
      <div className="bg-white rounded-[2rem] border border-slate-100 shadow-sm p-8">
        {r.lead?.paymentMode === `EMI` && (
          <div className="mb-10 bg-slate-50 p-6 rounded-3xl border border-orange-100/50">
            <h3 className="text-[10px] font-black text-orange-600 uppercase tracking-widest mb-6 flex items-center justify-center gap-2">
              <IconCreditCard className="w-4 h-4" />
              {` EMI Status Tracker`}
            </h3>
            <div className="flex flex-col md:flex-row items-center justify-center gap-6 mb-8">
              <div className="w-full md:w-auto">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2 block">
                  Loan Application ID
                </label>
                <input
                  type="text"
                  value={_}
                  onChange={(e) => y(e.target.value)}
                  placeholder="Enter Bank App ID..."
                  className="px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm font-semibold focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/10 transition-all w-full md:w-64"
                />
              </div>
            </div>
            <div className="flex justify-center items-center gap-4 flex-wrap">
              {[
                `Not Applicable`,
                `EMI Applied`,
                `EMI Approved`,
                `EMI Disbursed`,
              ].map((e) => {
                let t =
                  r.emiStatus === e || (!r.emiStatus && e === `Not Applicable`);
                return (
                  <button
                    key={e}
                    disabled={s}
                    onClick={() => w(e)}
                    className={`px-4 py-3 rounded-2xl border-2 transition-all font-black text-[10px] uppercase tracking-widest flex items-center gap-2 ${t ? `bg-orange-500 border-orange-500 text-white shadow-lg shadow-orange-500/30` : `bg-white border-slate-200 text-slate-500 hover:border-orange-300 hover:text-orange-600`}`}
                  >
                    {t && <IconCircleCheck className="w-4 h-4" />}
                    {e}
                  </button>
                );
              })}
            </div>
          </div>
        )}
        <div className="mb-12">
          <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-8 text-center bg-slate-50 py-2 rounded-xl">{`Fulfillment & Installation Flow`}</h3>
          <div className="flex flex-col gap-10 max-w-5xl mx-auto">
            {__e.map((e, t) => (
              <div key={t} className="relative">
                <div className="flex items-center justify-between mb-4 px-2">
                  <span className="text-xs font-black text-slate-800 uppercase tracking-widest bg-slate-100 px-3 py-1 rounded-lg border border-slate-200">
                    {e.title}
                  </span>
                </div>
                <div className="flex items-center gap-3 overflow-x-auto pb-4 custom-scrollbar">
                  {e.stages.map((t, n) => {
                    let i = x(r.fulfillmentStatus || `Quotation Created`),
                      a = x(t),
                      o = a <= i,
                      c = a === i,
                      l = a === i + 1,
                      u = e.gate === t,
                      d = e.end === t,
                      f = o
                        ? `bg-slate-100 border-slate-300`
                        : `bg-white border-slate-200`,
                      p = o ? `text-slate-800` : `text-slate-400`;
                    c &&
                      ((f = `bg-[#0050A0]/10 border-[#0050A0] shadow-[0_0_15px_rgba(63,122,190,0.15)]`),
                      (p = `text-[#0050A0]`));
                    u && o
                      ? ((f = `bg-[#E07000] border-[#E07000] shadow-lg shadow-[#E07000]/30`),
                        (p = `text-white`))
                      : u &&
                        !o &&
                        ((f = `bg-white border-[#E07000]/50 border-dashed`),
                        (p = `text-[#E07000]/50`));
                    d &&
                      o &&
                      ((f = `bg-[#E07000] border-[#E07000] shadow-lg shadow-[#E07000]/30`),
                      (p = `text-white`));
                    return (
                      <React.Fragment key={t}>
                        <div className="flex-shrink-0 flex flex-col items-center gap-3 w-40">
                          <button
                            disabled={!l || s}
                            onClick={() => S(t)}
                            className={`w-full h-24 p-3 border-2 flex flex-col items-center justify-center text-center transition-all ${f} ${l ? `hover:border-[#0050A0] hover:shadow-lg cursor-pointer transform hover:-translate-y-1` : `cursor-default`} rounded-xl`}
                          >
                            {o && !u && !d && (
                              <IconCircleCheck
                                className={`w-5 h-5 mb-1 ${c ? `text-[#0050A0]` : `text-emerald-500`}`}
                              />
                            )}
                            {(u || d) && o && (
                              <IconCircleCheck className="w-5 h-5 mb-1 text-white" />
                            )}
                            <span
                              className={`text-[10px] font-black uppercase tracking-wider ${p} leading-tight`}
                            >
                              {t}
                            </span>
                            {l && (
                              <span className="mt-2 px-2 py-0.5 bg-[#0050A0] text-white text-[8px] font-bold uppercase rounded-full animate-pulse">
                                Click to Update
                              </span>
                            )}
                          </button>
                          {u && (
                            <span className="text-[9px] font-bold text-[#E07000] uppercase">
                              Gate
                            </span>
                          )}
                          {d && (
                            <span className="text-[9px] font-bold text-[#E07000] uppercase">
                              Final Handover
                            </span>
                          )}
                        </div>
                        {n < e.stages.length - 1 && (
                          <div
                            className={`flex-shrink-0 flex items-center justify-center w-8 ${a < i ? `text-slate-400` : `text-slate-200`}`}
                          >
                            <IconArrowRight className="w-5 h-5" />
                          </div>
                        )}
                      </React.Fragment>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="max-w-5xl mx-auto border-t border-slate-200 pt-10">
          <div className="bg-slate-50 p-8 rounded-[2rem] border border-slate-100 shadow-inner">
            <h3 className="text-xs font-black text-slate-800 uppercase tracking-widest mb-8 flex items-center gap-2">
              <IconRotateCcwClock className="w-5 h-5 text-[#E07000]" />
              Detailed Audit Trail
            </h3>
            <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-300 before:to-transparent">
              {r.fulfillmentHistory && r.fulfillmentHistory.length > 0 ? (
                r.fulfillmentHistory
                  .slice()
                  .reverse()
                  .map((e, t) => (
                    <div
                      key={t}
                      className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active"
                    >
                      <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white bg-slate-200 text-slate-600 shadow-md shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 relative z-10">
                        <IconClock className="w-4 h-4" />
                      </div>
                      <div className="w-[calc(100%-3rem)] md:w-[calc(50%-2rem)] p-5 rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                        <div className="flex flex-col gap-1.5 mb-2">
                          <span className="text-xs font-black text-[#0050A0] uppercase tracking-wider">
                            {e.status}
                          </span>
                          <span className="text-[10px] font-bold text-slate-400 uppercase">
                            {new Date(e.date).toLocaleString()}
                          </span>
                        </div>
                        {e.comment && (
                          <p className="text-sm font-semibold text-slate-700 mt-3 p-3 bg-slate-50 rounded-xl border border-slate-100">
                            {e.comment}
                          </p>
                        )}
                        {e.attachment && e.attachment.url && (
                          <div className="mt-4 border-t border-slate-100 pt-3">
                            <a
                              href={`${API_ORIGIN}${e.attachment.url}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-2 px-4 py-2 bg-slate-100 hover:bg-[#0050A0] hover:text-white text-slate-700 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all group-hover/btn:shadow-md"
                            >
                              <IconPaperclip className="w-4 h-4" />
                              <span className="truncate max-w-[200px]">
                                {e.attachment.name || `View Attached Document`}
                              </span>
                            </a>
                          </div>
                        )}
                      </div>
                    </div>
                  ))
              ) : (
                <div className="text-center py-16 opacity-50">
                  <IconRotateCcwClock className="w-12 h-12 mx-auto mb-3 text-slate-400" />
                  <span className="text-xs font-black uppercase tracking-widest text-slate-500">
                    No timeline history recorded
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      {l && d && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[200] flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50">
              <div>
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                  Update to Stage
                </span>
                <h3 className="text-lg font-black text-[#0050A0]">{d}</h3>
              </div>
              <button
                onClick={() => u(false)}
                className="p-2 bg-white hover:bg-slate-200 rounded-xl transition-all"
              >
                <IconX className="w-5 h-5 text-slate-500" />
              </button>
            </div>
            <div className="p-6 space-y-6">
              <div>
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2 flex items-center gap-2">
                  <IconFileText className="w-3 h-3" />
                  Remarks / Comment
                </label>
                <textarea
                  value={p}
                  onChange={(e) => m(e.target.value)}
                  placeholder="Enter details about this update..."
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 text-sm font-semibold outline-none focus:border-[#0050A0] focus:bg-white transition-all resize-none h-28"
                />
              </div>
              <div>
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2 flex items-center gap-2">
                  <IconPaperclip className="w-3 h-3" />
                  {`Attachment (Optional)`}
                </label>
                <div className="flex items-center gap-3">
                  <label className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-slate-50 border-2 border-dashed border-slate-300 hover:border-[#0050A0] hover:bg-[#0050A0]/5 rounded-xl cursor-pointer transition-all text-xs font-bold text-slate-600">
                    <span className="truncate">
                      {h ? h.name : `Upload Image / PDF`}
                    </span>
                    <input
                      type="file"
                      accept="image/*,application/pdf"
                      className="hidden"
                      onChange={(e) => g(e.target.files[0])}
                    />
                  </label>
                  {h && (
                    <button
                      onClick={() => g(null)}
                      className="text-slate-400 p-2 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all border border-transparent hover:border-red-200"
                    >
                      <IconX className="w-5 h-5" />
                    </button>
                  )}
                </div>
              </div>
              <div className="pt-2">
                <button
                  disabled={s}
                  onClick={C}
                  className="w-full py-4 bg-[#0050A0] hover:bg-[#2d5f96] text-white rounded-xl font-black text-xs uppercase tracking-widest transition-all shadow-lg shadow-[#0050A0]/30 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {s ? (
                    <IconLoaderCircle className="w-4 h-4 animate-spin" />
                  ) : (
                    `Confirm Update`
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
export { OrderDetails };
