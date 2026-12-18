import {
  useParams,
  useNavigate,
  toast,
  axios,
  IconLoaderCircle,
  IconCircleAlert,
  IconChevronLeft,
  IconSquarePen,
  IconShield,
  IconMail,
  IconPhone,
  IconCalendar,
  IconActivity,
  IconSearch,
  IconZap,
  q$,
  IconCircleCheck,
  IconMapPin,
  IconClock,
  IconFunnel,
  IconChevronRight,
  IconX,
  IconEyeOff,
  IconEye,
} from "../vendor/runtime.js";
import { useAuth } from "./Auth.jsx";
import React from "react";
import { API_ORIGIN } from "../config.js";
const StaffDetails = () => {
  let { id: id } = useParams(),
    navigate = useNavigate(),
    { user: user } = useAuth(),
    [r, i] = React.useState(null),
    [a, o] = React.useState(true),
    [s, c] = React.useState(``),
    [l, u] = React.useState(`all`),
    [d, f] = React.useState(``),
    [p, m] = React.useState(``),
    [h, g] = React.useState(`all`),
    [_, y] = React.useState(1),
    [b, x] = React.useState(false),
    [S, C] = React.useState(false),
    [w, T] = React.useState(false),
    [E, D] = React.useState({
      name: ``,
      email: ``,
      phone: ``,
      role: ``,
      password: ``,
    }),
    O = () => {
      r &&
        r.staff &&
        (D({
          name: r.staff.name || ``,
          email: r.staff.email || ``,
          phone: r.staff.phone || ``,
          role: r.staff.role || `staff`,
          password: ``,
        }),
        x(true));
    },
    k = async (t) => {
      t.preventDefault();
      T(true);
      let r = toast.loading(`Saving changes...`);
      try {
        let t = {
            headers: {
              Authorization: `Bearer ${user.token}`,
            },
          },
          a = {
            name: E.name,
            email: E.email,
            phone: E.phone,
            role: E.role,
          };
        E.password.trim() !== `` && (a.password = E.password);
        let { data: data } = await axios.put(
          `${API_ORIGIN}/api/staff/${id}`,
          a,
          t,
        );
        toast.success(`Staff Details Updated Successfully!`, {
          id: r,
        });
        i((e) => ({
          ...e,
          staff: {
            ...e.staff,
            ...data.staff,
          },
        }));
        x(false);
        C(false);
      } catch (e) {
        let t = e.response?.data?.message || e.message;
        toast.error(`Failed to update details: ` + t, {
          id: r,
        });
      } finally {
        T(false);
      }
    };
  if (
    (React.useEffect(() => {
      (async () => {
        try {
          let t = {
              headers: {
                Authorization: `Bearer ${user.token}`,
              },
            },
            { data: data } = await axios.get(
              `${API_ORIGIN}/api/staff/${id}`,
              t,
            );
          i(data);
        } catch (e) {
          console.error(e);
        } finally {
          o(false);
        }
      })();
    }, [id, user.token]),
    React.useEffect(() => {
      y(1);
    }, [s, l, d, p, h]),
    a)
  )
    return (
      <div className="flex flex-col items-center justify-center h-screen gap-4">
        <IconLoaderCircle className="w-10 h-10 text-[#0050A0] animate-spin" />
        <p className="text-xs font-black text-slate-500 uppercase tracking-widest">
          Loading Consultant Intel...
        </p>
      </div>
    );
  if (!r)
    return (
      <div className="flex flex-col items-center justify-center h-screen gap-6">
        <IconCircleAlert className="w-16 h-16 text-red-500 opacity-20" />
        <h2 className="text-2xl font-black text-slate-900">
          Consultant Not Found
        </h2>
        <button onClick={() => navigate(-1)} className="btn-secondary">
          Go Back
        </button>
      </div>
    );
  let { staff: staff, leads: j = [], contacts: M = [] } = r,
    N = staff.role === `telecaller`,
    P = N
      ? M.filter((e) => e.status === `Converted`).length
      : j.filter((e) => e.status === `Completed`).length,
    F = N
      ? M.filter((e) => e.status === `Call Back`).length
      : j.filter((e) => e.status !== `Completed` && e.status !== `Cancelled`)
          .length,
    I = N ? M.length : j.length,
    ee = (e) => {
      let t = ((e.name || ``) + ` ` + (e.phone || ``) + ` ` + (e.status || ``))
          .toLowerCase()
          .includes(s.toLowerCase()),
        n =
          h === `all` ||
          e.status === h ||
          e.callingStatus === h ||
          e.subStatus === h,
        r = true,
        i = new Date(e.updatedAt);
      if ((i.setHours(0, 0, 0, 0), l === `today`)) {
        let e = new Date();
        e.setHours(0, 0, 0, 0);
        r = i.getTime() === e.getTime();
      } else if (l === `custom` && d && p) {
        let e = new Date(d);
        e.setHours(0, 0, 0, 0);
        let t = new Date(p);
        t.setHours(0, 0, 0, 0);
        r = i >= e && i <= t;
      }
      return t && n && r;
    },
    L = N ? M.filter(ee) : j.filter(ee),
    R = Math.ceil(L.length / 10) || 1,
    z = L.slice((_ - 1) * 10, _ * 10),
    B = (e) => {
      if (N) {
        if (e.subStatus) return e.subStatus;
        if (e.callingStatus) return e.callingStatus;
      }
      return e.source || `Manual`;
    };
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate(-1)}
            className="p-3 bg-white rounded-2xl shadow-sm border border-slate-100 hover:bg-slate-50 transition-all active:scale-95 group"
          >
            <IconChevronLeft className="w-6 h-6 text-slate-600 group-hover:-translate-x-1 transition-transform" />
          </button>
          <div>
            <h1 className="text-2xl font-black text-slate-900 tracking-tight">
              Consultant Dossier
            </h1>
            <p className="text-slate-500 text-sm font-bold uppercase tracking-widest">
              {`Consultant: `}
              {staff.name}
            </p>
          </div>
        </div>
        <button
          onClick={O}
          className="btn-secondary self-start sm:self-center flex items-center gap-2"
        >
          <IconSquarePen className="w-4 h-4" />
          Edit Profile
        </button>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="space-y-6">
          <div className="bg-white rounded-[3rem] shadow-sm border border-slate-100 overflow-hidden">
            <div className="bg-[#0050A0] h-32 relative">
              <div className="absolute -bottom-12 left-8">
                <div className="w-24 h-24 rounded-[2rem] bg-white p-1.5 shadow-xl">
                  <div className="w-full h-full rounded-[1.75rem] bg-slate-50 flex items-center justify-center text-3xl font-black text-[#0050A0] border border-slate-100">
                    {staff.name.charAt(0).toUpperCase()}
                  </div>
                </div>
              </div>
            </div>
            <div className="p-8 pt-16">
              <div className="flex items-center gap-3 mb-1">
                <h2 className="text-2xl font-black text-slate-900 truncate uppercase">
                  {staff.name}
                </h2>
                <IconShield className="w-5 h-5 text-[#0050A0]" />
                <span
                  className={`px-1.5 py-0.5 rounded-md text-[7px] font-black uppercase border w-fit ${staff.status === `active` ? `bg-emerald-50 text-emerald-700 border-emerald-200` : `bg-red-50 text-red-700 border-red-200`}`}
                >
                  {staff.status}
                </span>
              </div>
              <p className="text-xs font-black text-slate-400 uppercase tracking-[0.2em]">
                {staff.role === `staff`
                  ? `Consultant`
                  : staff.role === `telecaller`
                    ? `Lead Relationship Manager`
                    : staff.role}
                {` Operative`}
              </p>
              <div className="mt-8 space-y-4">
                <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100 transition-colors hover:bg-white hover:shadow-lg group">
                  <IconMail className="w-5 h-5 text-slate-400 group-hover:text-[#0050A0]" />
                  <div className="min-w-0">
                    <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">
                      Email Protocol
                    </p>
                    <p className="text-sm font-bold text-slate-700 truncate">
                      {staff.email}
                    </p>
                  </div>
                </div>
                <a
                  href={`tel:${staff.phone}`}
                  className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100 transition-colors hover:bg-white hover:shadow-lg hover:border-emerald-200 group"
                  title={`Call ${staff.name}`}
                >
                  <IconPhone className="w-5 h-5 text-slate-400 group-hover:text-emerald-500" />
                  <div className="min-w-0">
                    <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">
                      Direct Comms
                    </p>
                    <p className="text-sm font-bold text-slate-700">
                      {staff.phone}
                    </p>
                  </div>
                </a>
                <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100 transition-colors hover:bg-white hover:shadow-lg group">
                  <IconCalendar className="w-5 h-5 text-slate-400 group-hover:text-orange-500" />
                  <div className="min-w-0">
                    <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">
                      Commissioned On
                    </p>
                    <p className="text-sm font-bold text-slate-700">
                      {new Date(staff.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-white p-8 rounded-[3rem] shadow-sm border border-slate-100">
            <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest mb-6 flex items-center gap-2">
              <IconActivity className="w-4 h-4 text-[#0050A0]" />
              {` Output Metrics`}
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-5 bg-emerald-50 rounded-3xl border border-emerald-100">
                <p className="text-[9px] font-black text-emerald-600 uppercase tracking-widest mb-1">
                  {N ? `Converted` : `Successful`}
                </p>
                <p className="text-3xl font-black text-emerald-700">{P}</p>
              </div>
              <div className="p-5 bg-[#0050A0]/5 rounded-3xl border border-[#0050A0]/20">
                <p className="text-[9px] font-black text-[#0050A0] uppercase tracking-widest mb-1">
                  {N ? `Callbacks` : `In Pipeline`}
                </p>
                <p className="text-3xl font-black text-[#0050A0]">{F}</p>
              </div>
            </div>
            <div className="mt-4 p-5 bg-slate-50 rounded-3xl border border-slate-100">
              <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest mb-1">
                Total Assignments
              </p>
              <p className="text-3xl font-black text-slate-900">{I}</p>
            </div>
          </div>
        </div>
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-8 rounded-[3rem] shadow-sm border border-slate-100 min-h-[600px] flex flex-col overflow-hidden">
            <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-6 mb-10">
              <div>
                <h3 className="text-2xl font-black text-slate-900 tracking-tight">
                  Assigned Operations
                </h3>
                <p className="text-xs font-bold text-slate-500 mt-1 uppercase tracking-widest">
                  {N
                    ? `Active assigned calls & logs`
                    : `Active deployments & client history`}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <select
                  value={h}
                  onChange={(e) => g(e.target.value)}
                  className="px-4 py-3 bg-slate-50 border-2 border-transparent rounded-2xl outline-none focus:bg-white focus:border-[#0050A0] transition-all font-bold text-xs uppercase tracking-widest cursor-pointer"
                >
                  <option value="all">All Statuses</option>
                  <option value="Converted">Converted</option>
                  <option value="Meeting Scheduled">Meeting Scheduled</option>
                  <option value="Follow up Call">Follow up Call</option>
                  <option value="Call Back">Call Back</option>
                  <option value="Interested">Interested</option>
                  <option value="Not Interested">Not Interested</option>
                  <option value="New">New</option>
                </select>
                <select
                  value={l}
                  onChange={(e) => u(e.target.value)}
                  className="px-4 py-3 bg-slate-50 border-2 border-transparent rounded-2xl outline-none focus:bg-white focus:border-[#0050A0] transition-all font-bold text-xs uppercase tracking-widest cursor-pointer"
                >
                  <option value="all">All Time</option>
                  <option value="today">Today</option>
                  <option value="custom">Custom Range</option>
                </select>
                {l === `custom` && (
                  <div className="flex items-center gap-2 animate-in fade-in zoom-in-95 duration-200">
                    <input
                      type="date"
                      value={d}
                      onChange={(e) => f(e.target.value)}
                      className="px-4 py-3 bg-slate-50 border-2 border-transparent rounded-2xl outline-none focus:bg-white focus:border-[#0050A0] transition-all font-bold text-xs uppercase tracking-widest"
                    />
                    <span className="text-slate-400 font-bold">{`-`}</span>
                    <input
                      type="date"
                      value={p}
                      onChange={(e) => m(e.target.value)}
                      className="px-4 py-3 bg-slate-50 border-2 border-transparent rounded-2xl outline-none focus:bg-white focus:border-[#0050A0] transition-all font-bold text-xs uppercase tracking-widest"
                    />
                  </div>
                )}
                <div className="relative group flex-1 min-w-[200px]">
                  <IconSearch className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-[#0050A0] transition-colors" />
                  <input
                    type="text"
                    placeholder={N ? `Filter contacts...` : `Filter leads...`}
                    value={s}
                    onChange={(e) => c(e.target.value)}
                    className="w-full pl-11 pr-6 py-3 bg-slate-50 border-2 border-transparent rounded-2xl outline-none focus:bg-white focus:border-[#0050A0] transition-all font-bold text-xs uppercase tracking-widest"
                  />
                </div>
              </div>
            </div>
            <div className="flex-1 flex flex-col">
              <div className="overflow-x-auto rounded-3xl border border-slate-100 bg-white shadow-sm">
                <table className="w-full text-left border-collapse min-w-[800px]">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-100">
                      <th className="px-6 py-5 text-[10px] font-black text-slate-500 uppercase tracking-widest whitespace-nowrap">
                        Client Info
                      </th>
                      <th className="px-6 py-5 text-[10px] font-black text-slate-500 uppercase tracking-widest whitespace-nowrap">
                        Work Status
                      </th>
                      <th className="px-6 py-5 text-[10px] font-black text-slate-500 uppercase tracking-widest whitespace-nowrap">
                        Last Action / Remarks
                      </th>
                      <th className="px-6 py-5 text-[10px] font-black text-slate-500 uppercase tracking-widest whitespace-nowrap">{`Date & Time`}</th>
                      <th className="px-6 py-5 text-[10px] font-black text-slate-500 uppercase tracking-widest text-right whitespace-nowrap">
                        Action
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {z.length > 0 ? (
                      z.map((e) => (
                        <tr
                          key={e._id}
                          className="border-b border-slate-50 hover:bg-slate-50/50 transition-colors group"
                        >
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-4">
                              <div className="w-10 h-10 rounded-2xl bg-white border border-slate-100 shadow-sm flex items-center justify-center text-slate-400 group-hover:bg-[#0050A0] group-hover:text-white transition-all shrink-0">
                                {N ? (
                                  <IconPhone className="w-4 h-4" />
                                ) : (
                                  <IconZap className="w-4 h-4" />
                                )}
                              </div>
                              <div>
                                <p className="text-sm font-black text-slate-900 tracking-tight leading-none mb-1.5">
                                  {e.name}
                                </p>
                                <div className="flex items-center gap-1.5 text-[9px] font-bold text-slate-400 uppercase tracking-widest">
                                  {e.phone && (
                                    <React.Fragment>
                                      <IconPhone className="w-2.5 h-2.5" />
                                      {` `}
                                      {e.phone}
                                    </React.Fragment>
                                  )}
                                </div>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <div
                              className={`inline-flex px-3 py-1.5 rounded-lg border text-[9px] font-black uppercase tracking-widest ${q$[e.status] || `bg-slate-50 text-slate-600 border-slate-200`}`}
                            >
                              {e.status}
                            </div>
                            <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mt-2 flex items-center gap-1">
                              <IconCircleCheck className="w-3 h-3" />
                              {` `}
                              {B(e)}
                            </p>
                          </td>
                          <td className="px-6 py-4 max-w-[200px]">
                            <p
                              className="text-xs font-bold text-slate-700 truncate"
                              title={e.remarks}
                            >
                              {e.remarks || `No remarks provided`}
                            </p>
                            <div
                              className="flex items-center gap-1 text-[9px] font-black text-slate-400 uppercase tracking-widest mt-1.5 truncate"
                              title={e.address}
                            >
                              <IconMapPin className="w-3 h-3 shrink-0" />
                              {` `}
                              {e.address}
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-1.5 text-xs font-bold text-slate-700">
                              <IconCalendar className="w-3 h-3 text-slate-400" />
                              {new Date(e.updatedAt).toLocaleDateString(
                                `en-GB`,
                                {
                                  day: `2-digit`,
                                  month: `short`,
                                  year: `numeric`,
                                },
                              )}
                            </div>
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1.5 flex items-center gap-1">
                              <IconClock className="w-3 h-3" />
                              {new Date(e.updatedAt).toLocaleTimeString([], {
                                hour: `2-digit`,
                                minute: `2-digit`,
                              })}
                            </p>
                          </td>
                          <td className="px-6 py-4 text-right">
                            <button
                              onClick={() =>
                                navigate(
                                  N
                                    ? `/dashboard/contacts/${e._id}`
                                    : `/dashboard/leads`,
                                )
                              }
                              className="px-4 py-2 bg-white border border-slate-200 shadow-sm hover:bg-[#0050A0] text-slate-600 hover:text-white hover:border-[#0050A0] rounded-xl text-[10px] font-black uppercase tracking-widest transition-all"
                            >
                              View Details
                            </button>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="5" className="px-6 py-20 text-center">
                          <div className="flex flex-col items-center justify-center opacity-40">
                            <div className="w-16 h-16 bg-slate-100 rounded-[2rem] flex items-center justify-center mb-4">
                              <IconFunnel className="w-6 h-6" />
                            </div>
                            <p className="text-xs font-black uppercase tracking-[0.3em]">
                              No assignments match filters
                            </p>
                          </div>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
              {R > 1 && (
                <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">
                    {`Showing `}
                    {(_ - 1) * 10 + 1}
                    {` to `}
                    {Math.min(_ * 10, L.length)}
                    {` of `}
                    {L.length}
                    {` records`}
                  </p>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => y((e) => Math.max(1, e - 1))}
                      disabled={_ === 1}
                      className="w-10 h-10 flex items-center justify-center rounded-xl bg-white border border-slate-200 shadow-sm text-slate-600 hover:bg-[#0050A0] hover:text-white hover:border-[#0050A0] transition-all disabled:opacity-50 disabled:pointer-events-none"
                    >
                      <IconChevronLeft className="w-5 h-5" />
                    </button>
                    <div className="flex items-center gap-1">
                      {Array.from({
                        length: R,
                      }).map((e, t) => (
                        <button
                          key={t}
                          onClick={() => y(t + 1)}
                          className={`w-10 h-10 flex items-center justify-center rounded-xl font-black text-xs transition-all ${_ === t + 1 ? `bg-[#0050A0] text-white shadow-lg shadow-[#0050A0]/30` : `bg-white border border-slate-200 shadow-sm text-slate-600 hover:bg-slate-50`}`}
                        >
                          {t + 1}
                        </button>
                      ))}
                    </div>
                    <button
                      onClick={() => y((e) => Math.min(R, e + 1))}
                      disabled={_ === R}
                      className="w-10 h-10 flex items-center justify-center rounded-xl bg-white border border-slate-200 shadow-sm text-slate-600 hover:bg-[#0050A0] hover:text-white hover:border-[#0050A0] transition-all disabled:opacity-50 disabled:pointer-events-none"
                    >
                      <IconChevronRight className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      {b && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[100] flex items-center justify-center p-6 overflow-y-auto">
          <div className="bg-white w-full max-w-md rounded-[2.5rem] shadow-xl overflow-hidden my-auto animate-in zoom-in-95 duration-300">
            <div className="p-8 border-b border-slate-100 bg-[#0050A0]/5 flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-black text-[#0050A0]">
                  Edit Profile
                </h2>
                <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mt-1">
                  Consultant Info
                </p>
              </div>
              <button
                onClick={() => {
                  x(false);
                  C(false);
                }}
                className="p-2 hover:bg-slate-50 rounded-lg transition-all text-slate-500"
              >
                <IconX className="w-6 h-6" />
              </button>
            </div>
            <form onSubmit={k} className="p-8 space-y-6">
              <div className="space-y-5">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest ml-1">{`Full Name *`}</label>
                  <input
                    type="text"
                    required={true}
                    value={E.name}
                    onChange={(e) =>
                      D({
                        ...E,
                        name: e.target.value,
                      })
                    }
                    className="input-field"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest ml-1">{`Email *`}</label>
                  <input
                    type="email"
                    required={true}
                    value={E.email}
                    onChange={(e) =>
                      D({
                        ...E,
                        email: e.target.value,
                      })
                    }
                    className="input-field"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest ml-1">{`Phone *`}</label>
                  <input
                    type="text"
                    required={true}
                    value={E.phone}
                    onChange={(e) =>
                      D({
                        ...E,
                        phone: e.target.value,
                      })
                    }
                    className="input-field"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest ml-1">{`Role *`}</label>
                  <select
                    required={true}
                    value={E.role}
                    onChange={(e) =>
                      D({
                        ...E,
                        role: e.target.value,
                      })
                    }
                    className="input-field bg-white"
                  >
                    <option value="staff">Consultant</option>
                    <option value="telecaller">
                      Lead Relationship Manager
                    </option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest ml-1">{`Update Password (Leave blank to keep current)`}</label>
                  <div className="relative group">
                    <input
                      type={S ? `text` : `password`}
                      placeholder="Enter new password..."
                      value={E.password}
                      onChange={(e) =>
                        D({
                          ...E,
                          password: e.target.value,
                        })
                      }
                      className="input-field pr-12"
                    />
                    <button
                      type="button"
                      onClick={() => C(!S)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 p-1.5 text-slate-400 hover:text-[#0050A0] transition-colors"
                    >
                      {S ? (
                        <IconEyeOff className="w-4.5 h-4.5" />
                      ) : (
                        <IconEye className="w-4.5 h-4.5" />
                      )}
                    </button>
                  </div>
                </div>
              </div>
              <div className="flex gap-4 pt-4">
                <button
                  type="button"
                  onClick={() => {
                    x(false);
                    C(false);
                  }}
                  className="flex-1 p-4 bg-slate-50 text-slate-600 rounded-2xl font-black uppercase text-[10px] tracking-widest"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={w}
                  className="btn-primary flex-[2] p-4 justify-center rounded-2xl text-[10px] uppercase tracking-widest shadow-lg shadow-[#0050A0]/20"
                >
                  {w ? (
                    <IconLoaderCircle className="w-5 h-5 animate-spin" />
                  ) : (
                    `Save Changes`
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
export { StaffDetails };
