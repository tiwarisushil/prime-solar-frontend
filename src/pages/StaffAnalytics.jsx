import { useAuth } from "./Auth.jsx";
import React from "react";
import {
  axios,
  toast,
  IconLoaderCircle,
  IconChartNoAxesColumn,
  IconBriefcase,
  IconPhone,
  IconUsers,
  IconTrendingUp,
  IconActivity,
  A1,
  IconFlame,
} from "../vendor/runtime.js";
import { API_ORIGIN } from "../config.js";
const StaffAnalytics = () => {
  let { user: user } = useAuth(),
    [t, n] = React.useState(true),
    [r, i] = React.useState([]),
    [a, o] = React.useState(`staff`);
  React.useEffect(() => {
    (async () => {
      try {
        let t = {
            headers: {
              Authorization: `Bearer ${user.token}`,
            },
          },
          { data: data } = await axios.get(
            `${API_ORIGIN}/api/staff/analytics`,
            t,
          );
        i(data);
      } catch (e) {
        console.error(e);
        toast.error(`Failed to load analytics data.`);
      } finally {
        n(false);
      }
    })();
  }, [user.token]);
  let s = r.filter((e) => e.role === a);
  if (t)
    return (
      <div className="flex flex-col items-center justify-center h-64 gap-4">
        <IconLoaderCircle className="w-8 h-8 text-[#0050A0] animate-spin" />
        <p className="text-xs font-black text-slate-600 uppercase tracking-widest">
          Loading Analytics...
        </p>
      </div>
    );
  let c = (e) => {
    let t = e.toLowerCase();
    return t.includes(`converted`) || t.includes(`win`)
      ? `bg-emerald-50 text-emerald-600 border-emerald-200`
      : t.includes(`pending`) || t.includes(`new`)
        ? `bg-blue-50 text-blue-600 border-blue-200`
        : t.includes(`progress`) ||
            t.includes(`visit`) ||
            t.includes(`quotation`)
          ? `bg-amber-50 text-amber-600 border-amber-200`
          : t.includes(`lost`) || t.includes(`rejected`)
            ? `bg-red-50 text-red-600 border-red-200`
            : `bg-slate-50 text-slate-600 border-slate-200`;
  };
  return (
    <div className="space-y-6 lg:space-y-8 animate-in fade-in duration-500 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-3">
            <IconChartNoAxesColumn className="w-7 h-7 text-[#0050A0]" />
            Staff Analytics
          </h1>
          <p className="text-slate-600 text-sm font-bold">
            Comprehensive Performance Overview
          </p>
        </div>
      </div>
      <div className="flex items-center gap-4 border-b border-slate-200">
        <button
          onClick={() => o(`staff`)}
          className={`pb-4 px-2 font-black text-sm uppercase tracking-widest transition-all border-b-2 ${a === `staff` ? `border-[#0050A0] text-[#0050A0]` : `border-transparent text-slate-400 hover:text-slate-600`}`}
        >
          <div className="flex items-center gap-2">
            <IconBriefcase className="w-4 h-4" />
            {` Consultants`}
          </div>
        </button>
        <button
          onClick={() => o(`telecaller`)}
          className={`pb-4 px-2 font-black text-sm uppercase tracking-widest transition-all border-b-2 ${a === `telecaller` ? `border-[#0050A0] text-[#0050A0]` : `border-transparent text-slate-400 hover:text-slate-600`}`}
        >
          <div className="flex items-center gap-2">
            <IconPhone className="w-4 h-4" />
            {` Lead Relationship Managers`}
          </div>
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="glass-card p-6 flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center">
            <IconUsers className="w-6 h-6" />
          </div>
          <div>
            <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">
              {`Total `}
              {a === `staff` ? `Consultants` : `Lead Relationship Managers`}
            </p>
            <h3 className="text-2xl font-black text-slate-900">{s.length}</h3>
          </div>
        </div>
        <div className="glass-card p-6 flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
            <IconTrendingUp className="w-6 h-6" />
          </div>
          <div>
            <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">
              {`Total Assigned `}
              {a === `staff` ? `Leads` : `Contacts`}
            </p>
            <h3 className="text-2xl font-black text-slate-900">
              {s.reduce((e, t) => e + t.totalAssigned, 0)}
            </h3>
          </div>
        </div>
      </div>
      <div className="glass-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50 border-b border-slate-100">
                <th className="p-4 text-[10px] font-black text-slate-400 uppercase tracking-widest whitespace-nowrap">
                  Staff Name
                </th>
                <th className="p-4 text-[10px] font-black text-slate-400 uppercase tracking-widest whitespace-nowrap">
                  Total Assigned
                </th>
                <th className="p-4 text-[10px] font-black text-slate-400 uppercase tracking-widest whitespace-nowrap">
                  Performance
                </th>
                <th className="p-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                  Status Breakdown
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {s.length === 0 ? (
                <tr>
                  <td
                    colSpan="3"
                    className="p-8 text-center text-slate-400 font-bold"
                  >
                    No data available.
                  </td>
                </tr>
              ) : (
                s.map((e) => (
                  <tr
                    key={e._id}
                    className="hover:bg-slate-50/50 transition-colors"
                  >
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-xl bg-slate-100 text-[#0050A0] font-black flex items-center justify-center text-xs shrink-0">
                          {e.name.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <p className="font-black text-slate-900 text-sm">
                            {e.name}
                          </p>
                          <p className="text-[10px] font-bold text-slate-500">
                            {e.email}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="flex flex-col gap-1">
                        <span className="font-black text-lg text-slate-700">
                          {e.totalAssigned}
                        </span>
                        {e.lastActiveDate && (
                          <span className="text-[9px] font-bold text-slate-400 flex items-center gap-1 uppercase tracking-wider">
                            <IconActivity className="w-3 h-3 text-emerald-500" />
                            {A1(new Date(e.lastActiveDate), {
                              addSuffix: true,
                            })}
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="flex flex-col gap-2">
                        <div className="flex items-center gap-2">
                          <div className="w-16 h-2 bg-slate-100 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-emerald-500 rounded-full"
                              style={{
                                width: `${e.conversionRate}%`,
                              }}
                            />
                          </div>
                          <span className="text-[10px] font-black text-emerald-600 tracking-wider">
                            {e.conversionRate}
                            {`%`}
                          </span>
                        </div>
                        <div className="flex items-center gap-1.5 text-[9px] font-bold text-slate-500 uppercase tracking-widest">
                          <IconFlame className="w-3 h-3 text-orange-500" />
                          {` `}
                          {e.hotLeadsCount}
                          {` Hot `}
                          {a === `staff` ? `Leads` : `Contacts`}
                        </div>
                      </div>
                    </td>
                    <td className="p-4">
                      {e.totalAssigned === 0 ? (
                        <span className="text-xs font-bold text-slate-400 italic">
                          No assignments yet
                        </span>
                      ) : (
                        <div className="flex flex-wrap gap-2">
                          {Object.entries(e.statusCounts).map(([e, t]) => (
                            <div
                              key={e}
                              className={`px-3 py-1 rounded-lg border text-[10px] font-black uppercase tracking-widest flex items-center gap-2 ${c(e)}`}
                            >
                              <span>{e}</span>
                              <span className="bg-white/50 px-1.5 py-0.5 rounded-md">
                                {t}
                              </span>
                            </div>
                          ))}
                        </div>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
export { StaffAnalytics };
