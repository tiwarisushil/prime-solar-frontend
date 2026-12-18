import {
  useParams,
  useNavigate,
  axios,
  IconLoaderCircle,
  IconArrowLeft,
  IconRotateCcwClock,
  IconFileText,
  IconIndianRupee,
  toast,
  IconEye,
  IconMail,
  CU,
  IconUser,
  IconMessageSquare,
  IconPaperclip,
  IconDownload,
  wU,
  IconReceipt,
} from "../vendor/runtime.js";
import { useAuth } from "./Auth.jsx";
import React from "react";
import { API_ORIGIN } from "../config.js";
const LeadHistory = () => {
  let { id: id } = useParams(),
    navigate = useNavigate(),
    { user: user } = useAuth(),
    [r, i] = React.useState(null),
    [a, o] = React.useState(true),
    [s, c] = React.useState([]),
    [l, u] = React.useState([]),
    [d, f] = React.useState([]),
    [p, m] = React.useState(false);
  React.useEffect(() => {
    (async () => {
      try {
        let t = {
            headers: {
              Authorization: `Bearer ${user.token}`,
            },
          },
          [r, a, o, s] = await Promise.all([
            axios.get(`${API_ORIGIN}/api/leads/${id}`, t).catch(() => ({
              data: null,
            })),
            axios.get(`${API_ORIGIN}/api/quotations`, t).catch(() => ({
              data: [],
            })),
            axios.get(`${API_ORIGIN}/api/payments`, t).catch(() => ({
              data: [],
            })),
            axios.get(`${API_ORIGIN}/api/invoices`, t).catch(() => ({
              data: [],
            })),
          ]),
          l = r.data;
        i(l);
        l &&
          (c(a.data.filter((t) => t.lead?._id === id)),
          u(o.data.filter((t) => t.leadId?._id === id)),
          f(s.data.filter((t) => t.lead?._id === id)));
      } catch (e) {
        console.error(e);
      } finally {
        o(false);
      }
    })();
  }, [id, user.token]);
  return a ? (
    <div className="flex flex-col items-center justify-center h-64 gap-4">
      <IconLoaderCircle className="w-8 h-8 text-[#0050A0] animate-spin" />
      <p className="text-xs font-black text-slate-600 uppercase tracking-widest">
        Compiling Comprehensive Profile...
      </p>
    </div>
  ) : r ? (
    <div className="space-y-6 lg:space-y-8 animate-in fade-in duration-500 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate(`/dashboard/leads`)}
            className="p-4 bg-white border border-slate-100 rounded-[1.5rem] shadow-sm hover:bg-slate-50 transition-all text-slate-600 active:scale-90"
          >
            <IconArrowLeft className="w-6 h-6" />
          </button>
          <div>
            <div className="flex items-center gap-2 text-[10px] font-black text-[#0050A0] uppercase tracking-[0.2em] mb-1">
              <IconRotateCcwClock className="w-3.5 h-3.5" />
              {` Interaction Archive`}
            </div>
            <h1 className="text-2xl lg:text-3xl font-black text-slate-900 tracking-tight uppercase">
              {r.name}
              {` `}
              <span className="text-slate-400 ml-2 font-black">
                {`#`}
                {r.leadId || r._id.slice(-6).toUpperCase()}
              </span>
            </h1>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() =>
              navigate(`/dashboard/quotations/create?leadId=${r._id}`)
            }
            className="px-6 py-3.5 bg-white border border-slate-200 text-slate-800 font-black rounded-2xl shadow-sm hover:bg-slate-50 active:scale-95 transition-all text-xs uppercase tracking-widest flex items-center gap-2"
          >
            <IconFileText className="w-4 h-4 text-purple-600" />
            Create Quotation
          </button>
          {s.length > 0 && (
            <button
              onClick={() => navigate(`/dashboard/payments?leadId=${r._id}`)}
              className="px-6 py-3.5 bg-[#0050A0] text-white font-black rounded-2xl shadow-lg shadow-[#0050A0]/25 hover:bg-[#32629b] active:scale-95 transition-all text-xs uppercase tracking-widest flex items-center gap-2"
            >
              <IconIndianRupee className="w-4 h-4" />
              Log Payment
            </button>
          )}
        </div>
      </div>
      <div className="bg-white rounded-[2.5rem] shadow-sm border border-slate-100 overflow-hidden transition-all">
        <div className="p-8 border-b border-slate-50 bg-slate-50/20 flex flex-wrap items-center gap-10">
          <div className="flex flex-col">
            <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1.5">
              Direct Contact
            </span>
            {user.role === `staff` && !p ? (
              <div className="flex items-center gap-3">
                <span className="font-black text-slate-900 text-lg tracking-widest">
                  {`******`}
                  {r.phone?.slice(-4)}
                </span>
                <button
                  onClick={async () => {
                    try {
                      let t = {
                        headers: {
                          Authorization: `Bearer ${user.token}`,
                        },
                      };
                      await axios.post(
                        `${API_ORIGIN}/api/leads/${id}/log-view-phone`,
                        {},
                        t,
                      );
                      m(true);
                      toast.success(`Contact number revealed`);
                      let r = await axios.get(
                        `${API_ORIGIN}/api/leads/${id}`,
                        t,
                      );
                      r.data && i(r.data);
                    } catch {
                      toast.error(`Failed to reveal number`);
                    }
                  }}
                  className="px-3 py-1.5 bg-sky-50 text-sky-600 rounded-lg hover:bg-sky-100 flex items-center gap-1.5 transition-colors border border-sky-100/50 shadow-sm"
                >
                  <IconEye className="w-3.5 h-3.5" />
                  <span className="text-[9px] font-black uppercase tracking-wider">
                    Reveal
                  </span>
                </button>
              </div>
            ) : (
              <a
                href={`tel:${r.phone}`}
                className="font-black text-slate-900 text-lg hover:text-[#0050A0] transition-all hover:scale-102 origin-left inline-block w-fit"
                title={`Call ${r.name}`}
              >
                {r.phone}
              </a>
            )}
          </div>
          {r.email && (
            <div className="flex flex-col">
              <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1.5">
                Client Email
              </span>
              <a
                href={`mailto:${r.email}`}
                className="font-bold text-slate-800 text-sm hover:text-[#0050A0] transition-colors flex items-center gap-1.5"
                title={`Email ${r.name}`}
              >
                <IconMail className="w-3.5 h-3.5 text-slate-400" />
                {r.email}
              </a>
            </div>
          )}
          {r.consumerNumber && (
            <div className="flex flex-col">
              <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1.5">
                Consumer No.
              </span>
              <span className="font-bold text-slate-800 text-sm">
                {r.consumerNumber}
              </span>
            </div>
          )}
          <div className="flex flex-col">
            <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1.5">
              Active Phase
            </span>
            <span
              className={`px-4 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-tight border shadow-sm w-fit ${CU[r.status] || `bg-slate-50 text-slate-700 border-slate-200`}`}
            >
              {r.status}
              {` `}
              {r.subStatus ? `- ${r.subStatus}` : ``}
            </span>
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1.5">
              Monthly E-Bill
            </span>
            <span className="font-black text-slate-900 text-[14px] mt-1.5 uppercase tracking-tight">
              {r.monthlyBill || `Below 1800 rs`}
            </span>
            {r.status === `Lead Lost` && r.leadLostReason && (
              <span className="text-[10px] font-bold text-red-600 mt-2 block italic">
                {`Reason: `}
                {r.leadLostReason}
              </span>
            )}
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1.5">
              Lead Assigned To
            </span>
            <span className="font-black text-[#0050A0] uppercase tracking-tight flex items-center gap-2">
              <IconUser className="w-4 h-4" />
              {r.assignedTo?.name || `Unassigned`}
            </span>
          </div>
          {r.source && r.source !== `Direct` && (
            <div className="flex flex-col">
              <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1.5">
                Lead Source
              </span>
              <span className="font-black text-[#E07000] uppercase tracking-tight text-[12px] mt-0.5 flex items-center gap-1.5">
                {r.source}
                {r.source === `Employee Referral` && r.referredByStaff && (
                  <span className="text-slate-500 text-[10px]">
                    {`(`}
                    {r.referredByStaff.name}
                    {`)`}
                  </span>
                )}
                {r.source === `Existing Customer Referral` &&
                  r.referredByCustomer && (
                    <span className="text-slate-500 text-[10px]">
                      {`(`}
                      {r.referredByCustomer.name}
                      {`)`}
                    </span>
                  )}
              </span>
            </div>
          )}
          <div className="flex flex-col">
            <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1.5">
              Payment Mode
            </span>
            <span className="font-black text-slate-900 text-[12px] mt-0.5 uppercase tracking-tight">
              {r.paymentMode || `Direct`}
            </span>
          </div>
        </div>
        <div className="lg:hidden p-6 space-y-8 relative">
          <div className="absolute left-10 top-10 bottom-10 w-px bg-slate-100" />
          {r.history && r.history.length > 0 ? (
            r.history
              .slice()
              .reverse()
              .map((e, t) => (
                <div key={t} className="relative pl-12">
                  <div
                    className={`absolute left-[-5px] top-1 w-2.5 h-2.5 rounded-full border-2 border-white shadow-sm ${e.status === r.status ? `bg-[#0050A0] scale-150` : `bg-slate-300`}`}
                  />
                  <div className="flex flex-col gap-3 p-5 rounded-2xl bg-slate-50/50 border border-slate-100">
                    <div className="flex justify-between items-start">
                      <span
                        className={`px-2 py-0.5 rounded-md text-[8px] font-black uppercase border ${CU[e.status] || `bg-slate-50 text-slate-700 border-slate-200`}`}
                      >
                        {e.status}
                        {` `}
                        {e.subStatus ? `- ${e.subStatus}` : ``}
                      </span>
                      <span className="text-[9px] font-black text-slate-400 uppercase">
                        {new Date(e.updatedAt).toLocaleDateString()}
                      </span>
                    </div>
                    <p className="text-sm font-bold text-slate-800 leading-relaxed italic">
                      {`"`}
                      {e.comment}
                      {`"`}
                    </p>
                    <div className="flex items-center gap-2 pt-2 border-t border-slate-100 mt-1">
                      <IconUser className="w-3 h-3 text-[#0050A0]" />
                      <span className="text-[9px] font-black text-slate-600 uppercase">
                        {`By `}
                        {e.updatedBy?.name || `System`}
                      </span>
                    </div>
                  </div>
                </div>
              ))
          ) : (
            <div className="text-center py-10 opacity-30">
              <IconRotateCcwClock className="w-12 h-12 mx-auto mb-2" />
              <p className="text-xs font-black uppercase">No archive logs</p>
            </div>
          )}
        </div>
        <div className="hidden lg:block overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-slate-50/50">
                <th className="px-8 py-6 text-left text-[11px] font-black text-slate-500 uppercase tracking-[0.2em]">
                  Timeline
                </th>
                <th className="px-8 py-6 text-left text-[11px] font-black text-slate-500 uppercase tracking-[0.2em]">
                  Phase Shift
                </th>
                <th className="px-8 py-6 text-left text-[11px] font-black text-slate-500 uppercase tracking-[0.2em]">
                  Internal Log
                </th>
                <th className="px-8 py-6 text-left text-[11px] font-black text-slate-500 uppercase tracking-[0.2em]">
                  Audited By
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {r.history && r.history.length > 0 ? (
                r.history
                  .slice()
                  .reverse()
                  .map((e, t) => (
                    <tr
                      key={t}
                      className="hover:bg-slate-50/30 transition-colors group"
                    >
                      <td className="px-8 py-8">
                        <div className="flex flex-col">
                          <span className="font-black text-slate-900 text-sm tracking-tight">
                            {new Date(e.updatedAt).toLocaleDateString()}
                          </span>
                          <span className="text-[10px] font-bold text-slate-500 mt-0.5">
                            {new Date(e.updatedAt).toLocaleTimeString()}
                          </span>
                        </div>
                      </td>
                      <td className="px-8 py-8">
                        <span
                          className={`px-4 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-tight inline-block shadow-sm border ${CU[e.status] || `bg-slate-50 text-slate-700 border-slate-200`}`}
                        >
                          {e.status}
                          {` `}
                          {e.subStatus ? `- ${e.subStatus}` : ``}
                        </span>
                      </td>
                      <td className="px-8 py-8">
                        <div className="flex items-start gap-3 max-w-sm">
                          <IconMessageSquare className="w-4.5 h-4.5 text-[#0050A0]/30 mt-1 shrink-0 group-hover:text-[#0050A0] transition-colors" />
                          <p className="text-sm font-bold text-slate-700 leading-relaxed italic">
                            {`"`}
                            {e.comment}
                            {`"`}
                          </p>
                        </div>
                      </td>
                      <td className="px-8 py-8">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-xl bg-[#0050A0]/5 flex items-center justify-center text-[#0050A0] border border-[#0050A0]/10">
                            <IconUser className="w-4.5 h-4.5" />
                          </div>
                          <span className="text-[10px] font-black text-slate-700 uppercase tracking-wider">
                            {e.updatedBy?.name || `System`}
                          </span>
                        </div>
                      </td>
                    </tr>
                  ))
              ) : (
                <tr>
                  <td colSpan="4" className="px-8 py-24 text-center">
                    <div className="flex flex-col items-center gap-5 opacity-20">
                      <IconRotateCcwClock className="w-20 h-20" />
                      <p className="font-black text-sm uppercase tracking-[0.3em]">
                        No interaction logs recorded
                      </p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
      <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-slate-100 space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-blue-50 text-[#0050A0] flex items-center justify-center border border-blue-100">
              <IconPaperclip className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-black text-slate-900 uppercase tracking-widest text-sm">{`Attached Documents & Files`}</h3>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{`Uploaded Customer Documents, PDFs & Images`}</p>
            </div>
          </div>
          <span className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-xs font-black">
            {r.personalInfo?.additionalImages?.length || 0}
            {` Files`}
          </span>
        </div>
        {r.personalInfo?.additionalImages &&
        r.personalInfo.additionalImages.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {r.personalInfo.additionalImages.map((e, t) => {
              let n = typeof e == `object` && !!e,
                r = n ? e.url : e,
                i = n ? e.name : `Attached Document ${t + 1}`,
                a = (n && e.type) || ``,
                o =
                  a.includes(`pdf`) ||
                  r?.startsWith(`data:application/pdf`) ||
                  i.toLowerCase().endsWith(`.pdf`),
                s =
                  a.startsWith(`image/`) ||
                  r?.startsWith(`data:image/`) ||
                  (!o && !n);
              return (
                <div
                  key={t}
                  className="p-4 bg-slate-50/80 border border-slate-100 rounded-2xl flex flex-col justify-between space-y-3 group hover:border-[#0050A0]/30 transition-all shadow-sm hover:shadow"
                >
                  {s ? (
                    <div className="w-full h-32 rounded-xl overflow-hidden bg-slate-200 relative">
                      <img
                        src={r}
                        alt={i}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute top-2 right-2 px-2 py-0.5 bg-black/60 backdrop-blur-sm text-white text-[8px] font-black rounded uppercase">
                        IMAGE
                      </div>
                    </div>
                  ) : (
                    <div className="w-full h-32 rounded-xl bg-white border border-slate-200 flex flex-col items-center justify-center p-3 text-center relative">
                      <IconFileText
                        className={`w-10 h-10 mb-2 ${o ? `text-red-500` : `text-[#0050A0]`}`}
                      />
                      <p className="text-xs font-black text-slate-800 line-clamp-2 uppercase tracking-tight">
                        {i}
                      </p>
                      <div
                        className={`absolute top-2 right-2 px-2 py-0.5 text-[8px] font-black rounded uppercase ${o ? `bg-red-50 text-red-600 border border-red-100` : `bg-blue-50 text-blue-600 border border-blue-100`}`}
                      >
                        {o ? `PDF` : `DOC`}
                      </div>
                    </div>
                  )}
                  <div className="flex items-center justify-between pt-1">
                    <span
                      className="text-[9px] font-bold text-slate-400 uppercase truncate max-w-[110px]"
                      title={i}
                    >
                      {i}
                    </span>
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => {
                          let e = window.open();
                          e &&
                            e.document.write(
                              `<iframe src="${r}" frameborder="0" style="border:0; top:0px; left:0px; bottom:0px; right:0px; width:100%; height:100%;" allowfullscreen></iframe>`,
                            );
                        }}
                        className="p-1.5 bg-white border border-slate-200 rounded-lg text-slate-500 hover:text-[#0050A0] hover:border-[#0050A0] transition-colors"
                        title="View File"
                      >
                        <IconEye className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => {
                          let e = document.createElement(`a`);
                          e.href = r;
                          e.download = i || `document_${t + 1}`;
                          document.body.appendChild(e);
                          e.click();
                          document.body.removeChild(e);
                        }}
                        className="p-1.5 bg-white border border-slate-200 rounded-lg text-slate-500 hover:text-emerald-600 hover:border-emerald-500 transition-colors"
                        title="Download File"
                      >
                        <IconDownload className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-8 bg-slate-50/50 rounded-2xl border border-dashed border-slate-200">
            <IconPaperclip className="w-8 h-8 text-slate-300 mx-auto mb-2" />
            <p className="text-xs font-black text-slate-400 uppercase tracking-widest">
              No attached documents or files
            </p>
          </div>
        )}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-slate-100 flex flex-col">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center border border-purple-100">
              <IconFileText className="w-5 h-5" />
            </div>
            <h3 className="font-black text-slate-900 uppercase tracking-widest text-sm">
              Quotations
            </h3>
          </div>
          <div className="flex-1 space-y-4">
            {s.length > 0 ? (
              s.map((e) => (
                <div
                  key={e._id}
                  className="p-4 rounded-2xl border border-slate-100 bg-slate-50/50 flex justify-between items-center group hover:border-[#0050A0]/30 transition-all"
                >
                  <div>
                    <p className="text-xs font-black text-[#0050A0] mb-1">
                      {wU(e.quotationNo)}
                    </p>
                    <p className="text-[10px] font-bold text-slate-500 uppercase">
                      {new Date(e.createdAt || e.date).toLocaleDateString()}
                    </p>
                    <p className="text-xs font-black text-slate-800 mt-1">
                      {`₹`}
                      {Math.round(e.netEffectivePrice || 0).toLocaleString(
                        `en-IN`,
                      )}
                    </p>
                  </div>
                  <button
                    onClick={() =>
                      navigate(`/dashboard/quotations/view/${e._id}`)
                    }
                    className="p-2 rounded-xl bg-white shadow-sm border border-slate-200 text-slate-400 group-hover:text-[#0050A0] group-hover:border-[#0050A0] transition-all"
                  >
                    <IconEye className="w-4 h-4" />
                  </button>
                </div>
              ))
            ) : (
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest text-center py-6">
                No Quotations
              </p>
            )}
          </div>
        </div>
        <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-slate-100 flex flex-col">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center border border-emerald-100">
              <IconIndianRupee className="w-5 h-5" />
            </div>
            <h3 className="font-black text-slate-900 uppercase tracking-widest text-sm">
              Payments
            </h3>
          </div>
          <div className="flex-1 space-y-4">
            {l.length > 0 ? (
              l.map((e) => (
                <div
                  key={e._id}
                  className="p-4 rounded-2xl border border-slate-100 bg-slate-50/50 flex justify-between items-center group hover:border-emerald-500/30 transition-all"
                >
                  <div>
                    <p className="text-[10px] font-black uppercase text-emerald-600 mb-1 px-2 py-0.5 bg-emerald-100 rounded-md w-fit">
                      {e.paymentType}
                    </p>
                    <p className="text-xs font-black text-slate-800">
                      {`₹`}
                      {e.amount?.toLocaleString(`en-IN`)}
                    </p>
                    <p className="text-[10px] font-bold text-slate-500 uppercase mt-1">
                      {new Date(e.paymentDate).toLocaleDateString()}
                      {` • `}
                      {e.paymentMode}
                    </p>
                  </div>
                  <button
                    onClick={() =>
                      navigate(`/dashboard/payments/receipt/${e._id}`)
                    }
                    className="p-2 rounded-xl bg-white shadow-sm border border-slate-200 text-slate-400 group-hover:text-emerald-600 group-hover:border-emerald-500 transition-all"
                  >
                    <IconDownload className="w-4 h-4" />
                  </button>
                </div>
              ))
            ) : (
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest text-center py-6">
                No Payments
              </p>
            )}
          </div>
        </div>
        <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-slate-100 flex flex-col">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-2xl bg-orange-50 text-orange-600 flex items-center justify-center border border-orange-100">
              <IconReceipt className="w-5 h-5" />
            </div>
            <h3 className="font-black text-slate-900 uppercase tracking-widest text-sm">
              Invoices
            </h3>
          </div>
          <div className="flex-1 space-y-4">
            {d.length > 0 ? (
              d.map((e) => (
                <div
                  key={e._id}
                  className="p-4 rounded-2xl border border-slate-100 bg-slate-50/50 flex justify-between items-center group hover:border-orange-500/30 transition-all"
                >
                  <div>
                    <p className="text-[10px] font-black uppercase text-orange-600 mb-1">
                      {e.invoiceNo}
                    </p>
                    <p className="text-xs font-black text-slate-800">
                      {`₹`}
                      {e.totalAmount?.toLocaleString(`en-IN`)}
                    </p>
                    <p className="text-[10px] font-bold text-slate-500 uppercase mt-1">
                      {new Date(e.createdAt).toLocaleDateString()}
                      {` • `}
                      {e.paymentStatus}
                    </p>
                  </div>
                  <button
                    onClick={() =>
                      navigate(`/dashboard/invoices/view/${e._id}`)
                    }
                    className="p-2 rounded-xl bg-white shadow-sm border border-slate-200 text-slate-400 group-hover:text-orange-600 group-hover:border-orange-500 transition-all"
                  >
                    <IconEye className="w-4 h-4" />
                  </button>
                </div>
              ))
            ) : (
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest text-center py-6">
                No Invoices
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  ) : (
    <div className="text-center py-20 font-black text-slate-400 uppercase tracking-widest">
      Lead not found
    </div>
  );
};
export { LeadHistory };
