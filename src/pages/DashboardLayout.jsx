import { useAuth } from "./Auth.jsx";
import React from "react";
import {
  useNavigate,
  useLocation,
  IconLayoutDashboard,
  IconUsers,
  IconBookOpen,
  IconSquareUserRound,
  IconPackage,
  IconClipboardList,
  IconFileText,
  IconTruck,
  IconCreditCard,
  IconReceipt,
  IconSettings,
  axios,
  IconChevronLeft,
  IconChevronRight,
  brandLogoUrl,
  IconX,
  xn,
  IconLogOut,
  IconMenu,
  Vs,
  IconShare2,
  IconBell,
  IconCircle,
} from "../vendor/runtime.js";
import { API_ORIGIN } from "../config.js";
const DashboardLayout = ({ children: children }) => {
  let { user: user, logout: logout } = useAuth(),
    [r, i] = React.useState(window.innerWidth > 1024),
    [a, o] = React.useState(window.innerWidth > 1024),
    [s, c] = React.useState(false),
    l = React.useRef(null),
    navigate = useNavigate(),
    location = useLocation();
  React.useEffect(() => {
    let e = () => {
      let e = window.innerWidth > 1024;
      o(e);
      e || i(false);
    };
    window.addEventListener(`resize`, e);
    let t = (e) => {
      l.current && !l.current.contains(e.target) && c(false);
    };
    document.addEventListener(`mousedown`, t);
    return () => {
      window.removeEventListener(`resize`, e);
      document.removeEventListener(`mousedown`, t);
    };
  }, []);
  let f = () => {
      logout();
      navigate(`/login`);
    },
    p = [
      {
        name: `Home`,
        path: `/dashboard/stats`,
        icon: IconLayoutDashboard,
        roles: [`admin`, `staff`, `telecaller`],
      },
      {
        name: `Staff`,
        path: `/dashboard/staff`,
        icon: IconUsers,
        roles: [`admin`],
      },
      {
        name:
          user?.role === `telecaller` ? `My Overall Leads` : `Overall Leads`,
        path: `/dashboard/contacts`,
        icon: IconBookOpen,
        roles: [`admin`, `telecaller`],
      },
      {
        name: `Leads`,
        path: `/dashboard/leads`,
        icon: IconSquareUserRound,
        roles: [`admin`, `staff`],
      },
      {
        name: `Inventory`,
        path: `/dashboard/inventory`,
        icon: IconPackage,
        roles: [`admin`],
      },
      {
        name: `Estimations`,
        path: `/dashboard/estimations`,
        icon: IconClipboardList,
        roles: [`admin`, `staff`],
      },
      {
        name: `Quotations`,
        path: `/dashboard/quotations`,
        icon: IconFileText,
        roles: [`admin`, `staff`],
      },
      {
        name: `Order View`,
        path: `/dashboard/orders`,
        icon: IconTruck,
        roles: [`admin`, `staff`],
      },
      {
        name: `Payments`,
        path: `/dashboard/payments`,
        icon: IconCreditCard,
        roles: [`admin`, `staff`],
      },
      {
        name: `Invoices`,
        path: `/dashboard/invoices`,
        icon: IconReceipt,
        roles: [`admin`, `staff`],
      },
      {
        name: `Product Price`,
        path: `/dashboard/product-prices`,
        icon: IconSettings,
        roles: [`admin`],
      },
      {
        name: `Settings`,
        path: `/dashboard/settings`,
        icon: IconSettings,
        roles: [`admin`],
      },
    ].filter((e) => e.roles.includes(user?.role)),
    m = p.slice(0, 5),
    [h, g] = React.useState([]),
    [_, y] = React.useState(0),
    b = async () => {
      try {
        let e = {
            headers: {
              Authorization: `Bearer ${user.token}`,
            },
          },
          { data: data } = await axios.get(
            `${API_ORIGIN}/api/notifications`,
            e,
          );
        g(data);
        y(data.filter((e) => !e.isRead).length);
      } catch (e) {
        console.error(`Failed to fetch notifications:`, e);
      }
    };
  React.useEffect(() => {
    if (user) {
      b();
      let e = setInterval(b, 6e4);
      return () => clearInterval(e);
    }
  }, [user]);
  let x = async () => {
      try {
        let e = {
          headers: {
            Authorization: `Bearer ${user.token}`,
          },
        };
        await axios.patch(`${API_ORIGIN}/api/notifications/read-all`, {}, e);
        b();
      } catch (e) {
        console.error(e);
      }
    },
    S = (e) => {
      let t = Math.floor((new Date() - new Date(e)) / 1e3);
      if (t < 60) return `Just now`;
      let n = Math.floor(t / 60);
      if (n < 60) return `${n}m ago`;
      let r = Math.floor(n / 60);
      return r < 24 ? `${r}h ago` : new Date(e).toLocaleDateString(`en-GB`);
    };
  return (
    <div className="min-h-screen bg-[#f0f7ff] flex font-sans selection:bg-[#0050A0]/10">
      <aside
        className={`
        fixed inset-y-0 left-0 z-[60] bg-white border-r border-slate-100 transition-all duration-300 flex flex-col
        ${r ? `w-64 translate-x-0` : `w-20 lg:w-20 -translate-x-full lg:translate-x-0`}
      `}
      >
        {a && (
          <button
            type="button"
            onClick={() => i((e) => !e)}
            aria-label={r ? `Collapse sidebar` : `Expand sidebar`}
            title={r ? `Collapse sidebar` : `Expand sidebar`}
            className="hidden lg:flex absolute -right-3 top-[4.25rem] z-[70] h-7 w-7 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 shadow-md transition-all hover:border-[#0050A0]/30 hover:text-[#0050A0] active:scale-95"
          >
            {r ? (
              <IconChevronLeft className="w-4 h-4" />
            ) : (
              <IconChevronRight className="w-4 h-4" />
            )}
          </button>
        )}
        <div
          className={`p-6 flex items-center gap-3 shrink-0 ${!r && a ? `justify-center px-3` : ``}`}
        >
          <img
            src={brandLogoUrl}
            alt="Logo"
            className="h-10 w-auto object-contain shrink-0"
          />
          {r && (
            <div className="flex flex-col truncate animate-in fade-in duration-500 min-w-0 flex-1">
              <span className="text-lg font-bold text-[#1B3A6B] leading-none">
                PRIME
              </span>
              <span className="text-[9px] font-bold text-[#E07000] uppercase tracking-wider mt-1 opacity-90">
                Solar
              </span>
            </div>
          )}
          {!a && r && (
            <button
              type="button"
              onClick={() => i(false)}
              aria-label="Close menu"
              className="ml-auto p-2 rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition-colors shrink-0"
            >
              <IconX className="w-5 h-5" />
            </button>
          )}
        </div>
        <nav className="flex-1 px-4 py-4 space-y-1 overflow-y-auto custom-scrollbar">
          {p.map((e) => {
            let t = location.pathname === e.path;
            return React.createElement(xn, {
              to: e.path,
              onClick: () => window.innerWidth <= 1024 && i(false),
              title: !r && a ? e.name : void 0,
              className: `
                  flex items-center gap-3 py-3 rounded-xl transition-all group
                  ${r || !a ? `px-4` : `px-0 justify-center`}
                  ${t ? `bg-[#0050A0] text-white shadow-md` : `text-slate-600 hover:bg-blue-50 hover:text-[#0050A0]`}
                `,
              children: [
                <e.icon
                  className={`w-5 h-5 shrink-0 ${t ? `text-white` : `text-slate-500 group-hover:text-[#0050A0]`}`}
                />,
                r && (
                  <span className="font-bold text-sm whitespace-nowrap tracking-tight">
                    {e.name}
                  </span>
                ),
              ],
              key: e.path,
            });
          })}
        </nav>
        <div className="p-4 border-t border-slate-50">
          <div
            className={`flex items-center gap-3 p-3 bg-blue-50 rounded-xl mb-2 ${!r && a ? `justify-center` : ``}`}
          >
            <div className="w-10 h-10 rounded-lg bg-[#0050A0] text-white flex items-center justify-center font-bold shadow-sm shrink-0">
              {user?.name?.charAt(0).toUpperCase()}
            </div>
            {r && (
              <div className="flex flex-col min-w-0">
                <span className="text-xs font-bold text-slate-900 truncate">
                  {user?.name}
                </span>
                <span className="text-[10px] text-[#E07000] font-bold uppercase tracking-wider">
                  {user?.role === `staff`
                    ? `consultant`
                    : user?.role === `telecaller`
                      ? `Lead Relationship Manager`
                      : user?.role}
                </span>
              </div>
            )}
          </div>
          <button
            type="button"
            onClick={f}
            title={!r && a ? `Logout` : void 0}
            className={`w-full flex items-center gap-3 py-3 text-slate-500 hover:bg-red-50 hover:text-red-600 rounded-xl transition-all font-bold text-sm ${r || !a ? `px-4` : `justify-center px-0`}`}
          >
            <IconLogOut className="w-5 h-5 shrink-0" />
            {r && <span>Logout</span>}
          </button>
        </div>
      </aside>
      {r && !a && (
        <div
          className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[55] lg:hidden"
          onClick={() => i(false)}
        />
      )}
      <main
        className={`flex-1 flex flex-col min-h-screen transition-all duration-300 min-w-0 
        ${r ? `lg:ml-64` : `lg:ml-20`}
      `}
      >
        <header className="h-16 bg-white/80 backdrop-blur-md border-b border-slate-50 flex items-center justify-between px-4 lg:px-8 shrink-0 z-30 sticky top-0">
          <div className="flex items-center gap-4">
            {!a && (
              <button
                type="button"
                onClick={() => i(true)}
                aria-label="Open menu"
                className="p-2 hover:bg-slate-50 rounded-lg text-slate-500 transition-all active:scale-95 lg:hidden"
              >
                <IconMenu className="w-5 h-5" />
              </button>
            )}
            <div className="lg:hidden flex items-center gap-2">
              <img src={brandLogoUrl} alt="Logo" className="h-7 w-auto" />
              <span className="font-black text-[#1B3A6B] text-sm tracking-tight">
                PRIME SOLAR
              </span>
            </div>
          </div>
          <div className="flex items-center gap-2 lg:gap-4">
            <button
              onClick={() => {
                navigator.clipboard.writeText(
                  `https://docs.google.com/forms/d/e/1FAIpQLSeJSI7f5MnTRX0lkYEH8LSwSmRImRoK_RE7yva0Uy3QuBBoqw/viewform`,
                );
                Vs.success(`Referral link copied to clipboard!`);
              }}
              className="hidden items-center gap-2 bg-[#0050A0]/10 text-[#0050A0] px-4 py-2 rounded-xl font-bold text-xs hover:bg-[#0050A0] hover:text-white transition-all"
            >
              <IconShare2 className="w-4 h-4" />
              {`Refer & Earn`}
            </button>
            <div className="relative" ref={l}>
              <button
                onClick={() => c(!s)}
                className={`p-2 rounded-lg transition-all relative ${s ? `bg-[#0050A0] text-white` : `bg-blue-50 text-slate-400 hover:text-[#0050A0]`}`}
              >
                <IconBell className="w-5 h-5" />
                <div className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-[#E07000] rounded-full border-2 border-white" />
              </button>
              {s && (
                <div className="absolute right-0 mt-3 w-80 max-w-[calc(100vw-2rem)] bg-white rounded-2xl shadow-2xl border border-slate-100 z-50 overflow-hidden animate-in zoom-in-95 duration-200">
                  <div className="p-4 bg-slate-50 border-b border-slate-100 flex items-center justify-between">
                    <h3 className="text-xs font-black text-slate-900 uppercase tracking-widest">
                      Notifications
                    </h3>
                    {_ > 0 && (
                      <span className="px-2 py-0.5 bg-[#E07000] text-white text-[9px] font-bold rounded-full">
                        {_}
                        {` New`}
                      </span>
                    )}
                  </div>
                  <div className="max-h-[350px] overflow-y-auto custom-scrollbar">
                    {h.length > 0 ? (
                      h.map((e) => (
                        <div
                          key={e._id}
                          className={`p-4 border-b border-slate-50 hover:bg-blue-50/30 transition-colors cursor-pointer flex gap-3 ${e.isRead ? `` : `bg-blue-50/30`}`}
                        >
                          <div
                            className={`mt-1.5 w-2 h-2 rounded-full shrink-0 ${e.isRead ? `bg-slate-200` : `bg-[#E07000]`}`}
                          />
                          <div>
                            <p
                              className={`text-xs font-bold leading-tight ${e.isRead ? `text-slate-500` : `text-slate-900`}`}
                            >
                              {e.title}
                            </p>
                            <p className="text-[10px] text-slate-600 mt-1 font-medium">
                              {e.message}
                            </p>
                            <p className="text-[8px] text-slate-400 mt-1 font-black uppercase tracking-tighter">
                              {S(e.createdAt)}
                            </p>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="p-10 text-center text-slate-400">
                        <IconBell className="w-8 h-8 mx-auto mb-2 opacity-10" />
                        <p className="text-[10px] font-bold uppercase tracking-widest">
                          No notifications yet
                        </p>
                      </div>
                    )}
                  </div>
                  <button
                    onClick={x}
                    className="w-full py-3 text-[10px] font-black text-[#0050A0] uppercase tracking-widest hover:bg-blue-50 transition-colors border-t border-slate-50"
                  >
                    Mark All as Read
                  </button>
                </div>
              )}
            </div>
            <div className="h-8 w-[1px] bg-slate-100 hidden sm:block" />
            <div
              className="flex items-center gap-2 lg:gap-3 cursor-pointer group"
              onClick={() => navigate(`/dashboard/stats`)}
            >
              <div className="text-right hidden sm:block">
                <p className="text-xs font-black text-slate-900 leading-none mb-1 group-hover:text-[#0050A0] transition-colors">
                  {user?.name}
                </p>
                <p className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest leading-none flex items-center justify-end gap-1">
                  <IconCircle className="w-1.5 h-1.5 fill-current" />
                  {` Active`}
                </p>
              </div>
              <div className="w-8 h-8 lg:w-9 lg:h-9 rounded-lg bg-blue-50 border border-blue-100 flex items-center justify-center font-black text-[#0050A0] text-xs lg:text-sm group-hover:bg-[#0050A0] group-hover:text-white transition-all shadow-sm">
                {user?.name?.charAt(0).toUpperCase()}
              </div>
            </div>
          </div>
        </header>
        <div className="flex-1 p-4 lg:p-8 pb-24 lg:pb-8 overflow-x-hidden">
          <div className="max-w-7xl mx-auto">{children}</div>
        </div>
        <nav className="fixed bottom-0 left-0 right-0 h-16 bg-white border-t border-slate-100 flex items-center justify-around px-2 z-50 lg:hidden shadow-[0_-5px_20px_rgba(0,0,0,0.05)]">
          {m.map((e) => {
            let t = location.pathname === e.path;
            return React.createElement(xn, {
              to: e.path,
              className: `flex flex-col items-center gap-1 p-2 min-w-[64px] transition-all
                   ${t ? `text-[#0050A0]` : `text-slate-600`}
                 `,
              children: [
                <div
                  className={`p-1.5 rounded-lg transition-all ${t ? `bg-[#0050A0]/5 scale-110` : ``}`}
                >
                  <e.icon className="w-5 h-5" />
                </div>,
                <span
                  className={`text-[9px] font-bold uppercase tracking-wider ${t ? `opacity-100` : `opacity-70`}`}
                >
                  {e.name === `Dashboard` ? `Home` : e.name}
                </span>,
              ],
              key: e.path,
            });
          })}
        </nav>
      </main>
    </div>
  );
};
export { DashboardLayout };
