import { useAuth } from "./Auth.jsx";
import {
  useNavigate,
  axios,
  toast,
  X9,
  Z9,
  IconLoaderCircle,
  IconSearch,
  IconFunnel,
  IconPackageCheck,
  IconIndianRupee,
  IconClock,
  IconFileText,
  IconChevronLeft,
  IconChevronRight,
} from "../vendor/runtime.js";
import React from "react";
import { API_ORIGIN } from "../config.js";
const Orders = () => {
  let { user: user } = useAuth(),
    navigate = useNavigate(),
    [n, r] = React.useState([]),
    [i, a] = React.useState(true),
    [o, s] = React.useState(``),
    [c, l] = React.useState(``),
    [u, d] = React.useState(1),
    f = async () => {
      try {
        let t = {
            headers: {
              Authorization: `Bearer ${user.token}`,
            },
          },
          n = await axios.get(`${API_ORIGIN}/api/quotations?isOrder=true`, t);
        r(n.data);
      } catch {
        toast.error(`Failed to load orders`);
      } finally {
        a(false);
      }
    };
  React.useEffect(() => {
    f();
  }, []);
  let p = (e) => X9.indexOf(e),
    m = n.filter((e) => {
      let t = o.toLowerCase(),
        n = (e.lead?.name || ``).toLowerCase(),
        r = (e.orderId || Z9(e.quotationNo) || ``).toLowerCase(),
        i = n.includes(t) || r.includes(t),
        a = !c || (e.fulfillmentStatus || `Quotation Created`) === c;
      return i && a;
    }),
    h = Math.ceil(m.length / 10),
    g = m.slice((u - 1) * 10, u * 10);
  return i ? (
    <div className="flex flex-col items-center justify-center h-64 gap-4">
      <IconLoaderCircle className="w-8 h-8 text-[#0050A0] animate-spin" />
      <p className="text-xs font-black text-slate-600 uppercase tracking-widest">
        Loading Orders...
      </p>
    </div>
  ) : (
    <div className="space-y-6 lg:space-y-8 animate-in fade-in duration-500 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">{`Orders & Fulfillment`}</h1>
          <p className="text-slate-600 text-sm font-bold tracking-tight">
            Track post-quotation journey and installation progress
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative">
            <IconSearch className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search Client or Order ID..."
              value={o}
              onChange={(e) => {
                s(e.target.value);
                d(1);
              }}
              className="pl-9 pr-4 py-2 bg-white border border-slate-200 rounded-xl text-sm font-semibold focus:outline-none focus:border-[#0050A0] focus:ring-2 focus:ring-[#0050A0]/10 transition-all w-full sm:w-64"
            />
          </div>
          <div className="relative">
            <IconFunnel className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <select
              value={c}
              onChange={(e) => {
                l(e.target.value);
                d(1);
              }}
              className="pl-9 pr-8 py-2 bg-white border border-slate-200 rounded-xl text-sm font-semibold focus:outline-none focus:border-[#0050A0] focus:ring-2 focus:ring-[#0050A0]/10 transition-all appearance-none w-full sm:w-48"
            >
              <option value="">All Stages</option>
              {X9.map((e) => (
                <option key={e} value={e}>
                  {e}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 bg-emerald-50 rounded-xl flex items-center justify-center text-emerald-600">
            <IconPackageCheck className="w-6 h-6" />
          </div>
          <div>
            <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">
              Total Orders
            </p>
            <h3 className="text-2xl font-black text-slate-900">{m.length}</h3>
          </div>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600">
            <IconIndianRupee className="w-6 h-6" />
          </div>
          <div>
            <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">
              Total Order Value
            </p>
            <h3 className="text-2xl font-black text-slate-900">
              {`₹`}
              {m
                .reduce((e, t) => e + (t.netEffectivePrice || 0), 0)
                .toLocaleString(`en-IN`)}
            </h3>
          </div>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 bg-amber-50 rounded-xl flex items-center justify-center text-amber-600">
            <IconClock className="w-6 h-6" />
          </div>
          <div>
            <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">
              Pending Installation
            </p>
            <h3 className="text-2xl font-black text-slate-900">
              {
                m.filter(
                  (e) =>
                    p(e.fulfillmentStatus || `Quotation Created`) <
                    p(`Installation done`),
                ).length
              }
            </h3>
          </div>
        </div>
      </div>
      <div className="bg-white rounded-[2rem] border border-slate-100 shadow-sm overflow-hidden flex flex-col">
        <div className="overflow-x-auto overflow-y-auto max-h-[70vh] custom-scrollbar flex-1">
          <table className="w-full text-left border-collapse min-w-[800px]">
            <thead>
              <tr className="bg-slate-50/75 border-b border-slate-100">
                <th className="px-6 py-4 text-[10px] font-black text-slate-500 uppercase tracking-widest sticky top-0 bg-slate-50 z-10">
                  Order No
                </th>
                <th className="px-6 py-4 text-[10px] font-black text-slate-500 uppercase tracking-widest sticky top-0 bg-slate-50 z-10">
                  Client Name
                </th>
                <th className="px-6 py-4 text-[10px] font-black text-slate-500 uppercase tracking-widest sticky top-0 bg-slate-50 z-10">
                  System Size
                </th>
                <th className="px-6 py-4 text-[10px] font-black text-slate-500 uppercase tracking-widest sticky top-0 bg-slate-50 z-10">
                  Net Value
                </th>
                <th className="px-6 py-4 text-[10px] font-black text-slate-500 uppercase tracking-widest sticky top-0 bg-slate-50 z-10">
                  Amount Paid
                </th>
                <th className="px-6 py-4 text-[10px] font-black text-slate-500 uppercase tracking-widest sticky top-0 bg-slate-50 z-10">
                  Balance Due
                </th>
                <th className="px-6 py-4 text-[10px] font-black text-slate-500 uppercase tracking-widest sticky top-0 bg-slate-50 z-10">
                  Loan Status
                </th>
                <th className="px-6 py-4 text-[10px] font-black text-slate-500 uppercase tracking-widest sticky top-0 bg-slate-50 z-10">
                  Loan App ID
                </th>
                <th className="px-6 py-4 text-[10px] font-black text-slate-500 uppercase tracking-widest sticky top-0 bg-slate-50 z-10">
                  Fulfillment Stage
                </th>
                <th className="px-6 py-4 text-[10px] font-black text-slate-500 uppercase tracking-widest text-right sticky top-0 bg-slate-50 z-10">
                  Action
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {g.map((e) => {
                let n = e.fulfillmentStatus || `Quotation Created`,
                  r = Math.round((p(n) / (X9.length - 1)) * 100);
                return (
                  <tr
                    key={e._id}
                    className="hover:bg-slate-50/50 transition-colors group"
                  >
                    <td className="px-6 py-4">
                      <div className="flex flex-col gap-1">
                        <div className="flex items-center gap-2">
                          <IconFileText className="w-4 h-4 text-purple-400" />
                          <span className="font-black text-slate-900 text-sm">
                            {e.orderId || Z9(e.quotationNo)}
                          </span>
                        </div>
                        {e.orderId && (
                          <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest pl-6">
                            {`Ref: `}
                            {Z9(e.quotationNo)}
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4 font-bold text-slate-700 uppercase text-xs">
                      {e.lead?.name || `Unknown`}
                    </td>
                    <td className="px-6 py-4 text-xs font-black text-slate-600">
                      {e.systemSize}
                    </td>
                    <td className="px-6 py-4">
                      <span className="font-black text-slate-900">
                        {`₹`}
                        {e.netEffectivePrice?.toLocaleString(`en-IN`)}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="font-black text-emerald-600">
                        {`₹`}
                        {(e.amountPaid || 0).toLocaleString(`en-IN`)}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`font-black ${(e.balanceDue || 0) === 0 ? `text-emerald-500` : `text-orange-500`}`}
                      >
                        {`₹`}
                        {(e.balanceDue || 0).toLocaleString(`en-IN`)}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest border whitespace-nowrap ${e.emiStatus === `EMI Disbursed` ? `bg-emerald-50 text-emerald-600 border-emerald-200` : e.emiStatus === `EMI Approved` ? `bg-blue-50 text-blue-600 border-blue-200` : e.emiStatus === `EMI Applied` ? `bg-amber-50 text-amber-600 border-amber-200` : `bg-slate-50 text-slate-500 border-slate-200`}`}
                      >
                        {e.emiStatus === `Not Applicable`
                          ? `N/A`
                          : e.emiStatus || `N/A`}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-[10px] font-bold text-slate-600">
                      {e.loanApplicationId ? (
                        <span className="bg-slate-100 px-2 py-1 rounded border border-slate-200 tracking-wider whitespace-nowrap">
                          {e.loanApplicationId}
                        </span>
                      ) : (
                        <span className="text-slate-400 italic">{`--`}</span>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-col gap-1.5 w-48">
                        <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-wider">
                          <span
                            className={`px-2 py-0.5 rounded border whitespace-nowrap ${r === 100 ? `bg-emerald-50 text-emerald-600 border-emerald-200` : r > 70 ? `bg-blue-50 text-blue-600 border-blue-200` : r > 30 ? `bg-amber-50 text-amber-600 border-amber-200` : `bg-slate-50 text-slate-600 border-slate-200`}`}
                          >
                            {n}
                          </span>
                          <span className="text-[#0050A0]">
                            {r}
                            {`%`}
                          </span>
                        </div>
                        <div className="w-full bg-slate-100 rounded-full h-1.5">
                          <div
                            className="bg-[#0050A0] h-1.5 rounded-full transition-all duration-500"
                            style={{
                              width: `${r}%`,
                            }}
                          />
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button
                        onClick={() => navigate(`/dashboard/orders/${e._id}`)}
                        className="px-4 py-2 bg-[#0050A0]/5 hover:bg-[#0050A0] text-[#0050A0] hover:text-white border border-[#0050A0]/20 rounded-xl transition-all font-black text-[10px] uppercase tracking-wider shadow-sm active:scale-95"
                      >{`View & Update`}</button>
                    </td>
                  </tr>
                );
              })}
              {g.length === 0 && (
                <tr>
                  <td colSpan={8} className="p-20 text-center">
                    <IconPackageCheck className="w-12 h-12 text-slate-200 mx-auto mb-4" />
                    <h3 className="text-lg font-bold text-slate-800">
                      No orders found
                    </h3>
                    <p className="text-slate-600 text-sm font-bold uppercase tracking-widest mt-1">
                      {o || c
                        ? `Adjust your filters to see more results`
                        : `Convert leads to quotations to see them here`}
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        {h > 1 && (
          <div className="p-4 border-t border-slate-100 flex items-center justify-between bg-slate-50">
            <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">
              {`Showing `}
              {(u - 1) * 10 + 1}
              {` to `}
              {Math.min(u * 10, m.length)}
              {` of `}
              {m.length}
            </span>
            <div className="flex items-center gap-2">
              <button
                onClick={() => d((e) => Math.max(1, e - 1))}
                disabled={u === 1}
                className="p-1.5 rounded-lg border border-slate-200 bg-white text-slate-600 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-slate-100 transition-all"
              >
                <IconChevronLeft className="w-4 h-4" />
              </button>
              <div className="flex gap-1">
                {[...Array(h)].map((e, t) => (
                  <button
                    key={t}
                    onClick={() => d(t + 1)}
                    className={`w-7 h-7 rounded-lg text-xs font-black flex items-center justify-center transition-all ${u === t + 1 ? `bg-[#0050A0] text-white` : `bg-white border border-slate-200 text-slate-600 hover:bg-slate-100`}`}
                  >
                    {t + 1}
                  </button>
                ))}
              </div>
              <button
                onClick={() => d((e) => Math.min(h, e + 1))}
                disabled={u === h}
                className="p-1.5 rounded-lg border border-slate-200 bg-white text-slate-600 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-slate-100 transition-all"
              >
                <IconChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
export { Orders };
