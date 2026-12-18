import { useAuth } from "./Auth.jsx";
import React from "react";
import {
  toast,
  IconLoaderCircle,
  IconSettings,
  IconShield,
  axios,
  IconUser,
  IconGlobe,
  IconLink,
  IconUnlink,
} from "../vendor/runtime.js";
import { API_ORIGIN } from "../config.js";
const Settings = () => {
  let { user: user, login: login } = useAuth(),
    [n, r] = React.useState(false),
    [i, a] = React.useState([]),
    [o, s] = React.useState(false),
    [c, l] = React.useState(``),
    [u, d] = React.useState(``),
    [f, p] = React.useState(false),
    [m, h] = React.useState(user?.email || ``),
    [g, _] = React.useState(``),
    [y, b] = React.useState(false),
    x = user?.companyDetails?.fbPageId || ``,
    S = user?.companyDetails?.fbPageName || ``;
  React.useEffect(() => {
    let e = window.location.hash;
    if (e && e.includes(`access_token=`)) {
      let t = new URLSearchParams(e.replace(`#`, `?`)).get(`access_token`);
      t && (d(t), C(t));
      window.history.replaceState(null, null, window.location.pathname);
    }
  }, []);
  let C = async (e) => {
    let t = toast.loading(`Fetching your Facebook Pages...`);
    try {
      let n = await (
        await fetch(
          `https://graph.facebook.com/v19.0/me/accounts?access_token=${e}`,
        )
      ).json();
      if (n.error) {
        toast.error(`Meta API Error: ${n.error.message}`, {
          id: t,
        });
        return;
      }
      if (!n.data || n.data.length === 0) {
        console.log(`Facebook API Response:`, n);
        toast.error(`API returned 0 pages. Raw Data: ${JSON.stringify(n)}`, {
          id: t,
          duration: 8e3,
        });
        return;
      }
      a(n.data);
      l(n.data[0].id);
      s(true);
      toast.dismiss(t);
    } catch (e) {
      console.error(e);
      toast.error(`Failed to query Facebook Pages.`, {
        id: t,
      });
    }
  };
  return n ? (
    <div className="p-20 text-center flex flex-col items-center justify-center gap-3">
      <IconLoaderCircle className="w-8 h-8 text-[#0050A0] animate-spin" />
      <p className="text-xs font-black text-slate-400 uppercase tracking-widest">
        Loading Settings...
      </p>
    </div>
  ) : (
    <div className="max-w-5xl mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-700 pb-20">
      <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex items-center gap-4">
        <div className="w-12 h-12 rounded-2xl bg-[#0050A0]/10 text-[#0050A0] flex items-center justify-center shrink-0">
          <IconSettings className="w-6 h-6" />
        </div>
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">
            System Settings
          </h1>
          <p className="text-xs text-slate-500 font-medium mt-1">
            Configure integrations and application settings.
          </p>
        </div>
      </div>
      <div className="space-y-6">
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-4">
          <div className="flex items-center gap-2 border-b border-slate-50 pb-3">
            <IconShield className="w-5 h-5 text-indigo-500" />
            <h3 className="text-xs font-black text-slate-900 uppercase tracking-widest">
              Account Security
            </h3>
          </div>
          <form
            onSubmit={async (n) => {
              n.preventDefault();
              b(true);
              let r = toast.loading(`Updating profile...`);
              try {
                let n = {
                    headers: {
                      Authorization: `Bearer ${user.token}`,
                    },
                  },
                  { data: data } = await axios.put(
                    `${API_ORIGIN}/api/auth/profile`,
                    {
                      email: m,
                      password: g,
                    },
                    n,
                  );
                toast.success(data.message, {
                  id: r,
                });
                data.user && (login(data.user), _(``));
              } catch (e) {
                let t = e.response?.data?.message || e.message;
                toast.error(`Update failed: ` + t, {
                  id: r,
                });
              } finally {
                b(false);
              }
            }}
            className="space-y-4 pt-2"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2 flex items-center gap-2">
                  <IconUser className="w-3 h-3" />
                  {` Email Address`}
                </label>
                <input
                  type="email"
                  required={true}
                  value={m}
                  onChange={(e) => h(e.target.value)}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold focus:outline-none focus:border-indigo-500 focus:bg-white transition-all"
                />
              </div>
              <div>
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2 flex items-center gap-2">
                  <IconShield className="w-3 h-3" />
                  {` New Password`}
                </label>
                <input
                  type="password"
                  placeholder="Leave blank to keep current"
                  value={g}
                  onChange={(e) => _(e.target.value)}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold focus:outline-none focus:border-indigo-500 focus:bg-white transition-all"
                />
              </div>
            </div>
            <div className="flex justify-end pt-2">
              <button
                type="submit"
                disabled={y}
                className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-[10px] font-black uppercase tracking-widest transition-all shadow-md flex items-center gap-2 disabled:opacity-50"
              >
                {y ? (
                  <IconLoaderCircle className="w-4 h-4 animate-spin" />
                ) : (
                  `Update Profile`
                )}
              </button>
            </div>
          </form>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-4">
          <div className="flex items-center gap-2 border-b border-slate-50 pb-3">
            <IconGlobe className="w-5 h-5 text-[#1877f2]" />
            <h3 className="text-xs font-black text-slate-900 uppercase tracking-widest">
              Meta Lead Ads Integration
            </h3>
          </div>
          <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wide leading-relaxed">{`Connect your Meta (Facebook & Instagram) Page to automatically import leads from your Lead Ads campaigns into the CRM.`}</p>
          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 flex flex-col md:flex-row items-center justify-between gap-4">
            {x ? (
              <React.Fragment>
                <div className="space-y-1">
                  <span className="px-2 py-0.5 bg-emerald-50 border border-emerald-200 text-emerald-700 rounded text-[9px] font-black uppercase tracking-wider flex items-center gap-1 w-max">
                    <IconLink className="w-3 h-3" />
                    {` Connected`}
                  </span>
                  <h4 className="text-xs font-black text-slate-900 mt-1 uppercase tracking-wide">
                    {`Connected Page: `}
                    <span className="text-[#0050A0]">{S}</span>
                  </h4>
                  <p className="text-[9px] text-slate-400 font-bold uppercase tracking-widest mt-0.5">
                    {`Page ID: `}
                    {x}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={async () => {
                    if (
                      !window.confirm(
                        `Are you sure you want to disconnect your Facebook Page? Leads will stop syncing.`,
                      )
                    )
                      return;
                    let t = toast.loading(`Disconnecting page...`);
                    try {
                      let n = {
                          headers: {
                            Authorization: `Bearer ${user.token}`,
                          },
                        },
                        { data: data } = await axios.post(
                          `${API_ORIGIN}/api/auth/facebook/disconnect`,
                          {},
                          n,
                        );
                      toast.success(data.message, {
                        id: t,
                      });
                      let i = JSON.parse(localStorage.getItem(`userInfo`));
                      i &&
                        ((i.companyDetails = data.companyDetails),
                        localStorage.setItem(`userInfo`, JSON.stringify(i)),
                        window.location.reload());
                    } catch {
                      toast.error(`Failed to disconnect Facebook page`, {
                        id: t,
                      });
                    }
                  }}
                  className="px-4 py-2.5 bg-red-50 hover:bg-red-600 text-red-600 hover:text-white rounded-xl text-[10px] font-black uppercase tracking-widest transition-all border border-red-100 flex items-center gap-2"
                >
                  <IconUnlink className="w-3.5 h-3.5" />
                  {` Disconnect Page`}
                </button>
              </React.Fragment>
            ) : (
              <React.Fragment>
                <div className="space-y-1">
                  <span className="px-2 py-0.5 bg-slate-200 text-slate-600 rounded text-[9px] font-black uppercase tracking-wider">
                    Not Integrated
                  </span>
                  <h4 className="text-xs font-black text-slate-800 mt-1 uppercase tracking-wide">
                    Sync Meta Ads Campaigns
                  </h4>
                  <p className="text-[9px] text-slate-400 font-bold uppercase tracking-widest mt-0.5">
                    Integrate Facebook Forms in 1-Click
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    let e = `https://www.facebook.com/v19.0/dialog/oauth?client_id=1043418245433810&redirect_uri=${encodeURIComponent(window.location.origin + `/dashboard/settings`)}&scope=pages_read_engagement,pages_show_list,leads_retrieval,pages_manage_metadata,business_management&response_type=token`;
                    window.location.href = e;
                  }}
                  className="px-6 py-3 bg-[#1877f2] hover:bg-[#145dbf] text-white rounded-xl text-[10px] font-black uppercase tracking-widest transition-all shadow-md flex items-center gap-2"
                >
                  <IconGlobe className="w-4 h-4" />
                  {` Connect Facebook Page`}
                </button>
              </React.Fragment>
            )}
          </div>
        </div>
      </div>
      {o && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl shadow-xl w-full max-w-md overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="p-6 border-b border-slate-100">
              <h3 className="text-lg font-black text-slate-900 tracking-tight">
                Select Facebook Page
              </h3>
              <p className="text-xs text-slate-500 font-medium mt-1">
                Choose the page you want to sync leads from.
              </p>
            </div>
            <div className="p-6 space-y-4 max-h-[60vh] overflow-y-auto custom-scrollbar">
              {i.map((e) => (
                <label
                  key={e.id}
                  className={`flex items-center gap-3 p-4 rounded-2xl border-2 cursor-pointer transition-all ${c === e.id ? `border-[#0050A0] bg-[#0050A0]/5` : `border-slate-100 hover:border-slate-200 bg-slate-50`}`}
                >
                  <input
                    type="radio"
                    name="fbPage"
                    value={e.id}
                    checked={c === e.id}
                    onChange={(e) => l(e.target.value)}
                    className="w-4 h-4 text-[#0050A0] focus:ring-[#0050A0]"
                  />
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">
                      {e.name}
                    </h4>
                    <p className="text-[10px] text-slate-500 font-medium">
                      {e.category}
                    </p>
                  </div>
                </label>
              ))}
            </div>
            <div className="p-4 border-t border-slate-100 bg-slate-50 flex gap-3">
              <button
                type="button"
                onClick={() => s(false)}
                className="flex-1 px-4 py-3 bg-white border border-slate-200 text-slate-700 hover:bg-slate-100 rounded-xl text-xs font-black uppercase tracking-widest transition-all"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={async () => {
                  if (!c || !u) return;
                  p(true);
                  let t = toast.loading(`Linking Facebook page to your CRM...`);
                  try {
                    let n = {
                        headers: {
                          Authorization: `Bearer ${user.token}`,
                        },
                      },
                      { data: data } = await axios.post(
                        `${API_ORIGIN}/api/auth/facebook/connect`,
                        {
                          userAccessToken: u,
                          selectedPageId: c,
                        },
                        n,
                      );
                    toast.success(data.message || `Page linked successfully!`, {
                      id: t,
                    });
                    let i = JSON.parse(localStorage.getItem(`userInfo`));
                    i &&
                      ((i.companyDetails = data.companyDetails),
                      localStorage.setItem(`userInfo`, JSON.stringify(i)),
                      window.location.reload());
                    s(false);
                  } catch (e) {
                    let n = e.response?.data?.message || e.message;
                    toast.error(`Connection failed: ` + n, {
                      id: t,
                    });
                  } finally {
                    p(false);
                  }
                }}
                disabled={f || !c}
                className="flex-1 px-4 py-3 bg-[#0050A0] text-white hover:bg-[#003B78] rounded-xl text-xs font-black uppercase tracking-widest transition-all disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {f ? (
                  <IconLoaderCircle className="w-4 h-4 animate-spin" />
                ) : (
                  `Connect Page`
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
export { Settings };
