import React from "react";
import { useAuth } from "./Auth.jsx";
import {
  useNavigate,
  axios,
  toast,
  IconLoaderCircle,
  IconChartNoAxesColumn,
  IconUserPlus,
  IconSearch,
  IconUserCheck,
  IconShieldCheck,
  IconPhone,
  IconShield,
  IconTrash,
  IconMail,
  IconChevronLeft,
  IconChevronRight,
  IconUsers,
  IconX,
  IconEyeOff,
  IconEye,
} from "../vendor/runtime.js";
import { ConfirmDialog } from "./ConfirmDialog.jsx";
import { API_ORIGIN } from "../config.js";
const Staff = () => {
  let [staff, setStaff] = React.useState([]),
    [n, r] = React.useState(true),
    [i, a] = React.useState(false),
    [o, s] = React.useState(false),
    [c, l] = React.useState(``),
    [u, d] = React.useState(1),
    { user: user } = useAuth(),
    navigate = useNavigate(),
    [m, h] = React.useState({
      name: ``,
      email: ``,
      phone: ``,
      password: ``,
      role: `staff`,
    }),
    [g, _] = React.useState(false),
    [y, b] = React.useState({
      isOpen: false,
      title: ``,
      message: ``,
      onConfirm: () => {},
    }),
    x = async () => {
      try {
        let e = {
            headers: {
              Authorization: `Bearer ${user.token}`,
            },
          },
          { data: data } = await axios.get(`${API_ORIGIN}/api/staff`, e);
        setStaff(data);
      } catch (e) {
        console.error(e);
      } finally {
        r(false);
      }
    };
  React.useEffect(() => {
    x();
  }, []);
  let S = (e) => {
      h({
        ...m,
        [e.target.name]: e.target.value,
      });
    },
    C = async (e) => {
      e.preventDefault();
      let n = toast.loading(`Adding consultant...`);
      _(true);
      try {
        let e = {
            headers: {
              Authorization: `Bearer ${user.token}`,
            },
          },
          { data: data } = await axios.post(`${API_ORIGIN}/api/staff`, m, e);
        toast.success(`Consultant Added!`, {
          id: n,
        });
        a(false);
        h({
          name: ``,
          email: ``,
          phone: ``,
          password: ``,
          role: `staff`,
        });
        setStaff((e) => [data, ...e]);
      } catch (e) {
        let t = e.response?.data?.message || e.message;
        toast.error(`Failed to add consultant: ` + t, {
          id: n,
        });
      } finally {
        _(false);
      }
    },
    w = async (e) => {
      b({
        isOpen: true,
        title: `Delete Consultant?`,
        message: `This action will revoke all access for this consultant immediately. Are you sure you want to proceed?`,
        type: `danger`,
        confirmText: `Delete Consultant`,
        onConfirm: async () => {
          let t = toast.loading(`Removing consultant...`);
          try {
            let n = {
              headers: {
                Authorization: `Bearer ${user.token}`,
              },
            };
            await axios.delete(`${API_ORIGIN}/api/staff/${e}`, n);
            toast.success(`Consultant Removed`, {
              id: t,
            });
            x();
          } catch (e) {
            let n = e.response?.data?.message || e.message;
            toast.error(`Failed to delete consultant: ` + n, {
              id: t,
            });
          }
        },
      });
    },
    T = async (e, n) => {
      let r = n === `active`;
      b({
        isOpen: true,
        title: r ? `Block Consultant?` : `Unblock Consultant?`,
        message: r
          ? `This consultant will be blocked immediately and logged out of any active sessions. Are you sure?`
          : `This consultant will be unblocked and will be able to log back into their account. Are you sure?`,
        type: r ? `danger` : `confirm`,
        confirmText: r ? `Block Consultant` : `Unblock Consultant`,
        onConfirm: async () => {
          let n = r ? `Blocking` : `Unblocking`,
            i = toast.loading(`${n} consultant...`);
          try {
            let n = {
                headers: {
                  Authorization: `Bearer ${user.token}`,
                },
              },
              { data: data } = await axios.patch(
                `${API_ORIGIN}/api/staff/${e}/toggle-status`,
                {},
                n,
              );
            toast.success(
              `Consultant successfully ${data.status === `active` ? `unblocked` : `blocked`}!`,
              {
                id: i,
              },
            );
            setStaff((t) =>
              t.map((t) =>
                t._id === e
                  ? {
                      ...t,
                      status: data.status,
                    }
                  : t,
              ),
            );
          } catch (e) {
            let t = e.response?.data?.message || e.message;
            toast.error(`Failed to update status: ${t}`, {
              id: i,
            });
          }
        },
      });
    },
    E = staff.filter(
      (e) =>
        e.name.toLowerCase().includes(c.toLowerCase()) ||
        e.email.toLowerCase().includes(c.toLowerCase()) ||
        e.phone.includes(c),
    ),
    D = u * 50,
    O = D - 50,
    k = E.slice(O, D),
    A = Math.ceil(E.length / 50);
  React.useEffect(() => {
    d(1);
  }, [c]);
  return n ? (
    <div className="flex flex-col items-center justify-center h-64 gap-4">
      <IconLoaderCircle className="w-8 h-8 text-[#0050A0] animate-spin" />
      <p className="text-xs font-black text-slate-600 uppercase tracking-widest">
        Loading Consultants Registry...
      </p>
    </div>
  ) : (
    <div className="space-y-6 lg:space-y-8 animate-in fade-in duration-500 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">
            Consultants Registry
          </h1>
          <p className="text-slate-600 text-sm font-bold">{`Access Control & Team Management`}</p>
        </div>
        <div className="flex items-center gap-3 self-start md:self-center mt-4 md:mt-0">
          <button
            onClick={() => navigate(`/dashboard/staff-analytics`)}
            className="btn-secondary bg-white text-[#0050A0] border-[#0050A0]/20 hover:bg-[#0050A0]/5"
          >
            <IconChartNoAxesColumn className="w-5 h-5" />
            Staff Analytics
          </button>
          <button onClick={() => a(true)} className="btn-secondary">
            <IconUserPlus className="w-5 h-5" />
            Add Staff
          </button>
        </div>
      </div>
      <div className="glass-card p-4 flex flex-col lg:flex-row items-center gap-4">
        <div className="relative flex-1 w-full">
          <IconSearch className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
          <input
            type="text"
            placeholder="Search by name, email or phone..."
            value={c}
            onChange={(e) => l(e.target.value)}
            className="input-field pl-10"
          />
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-slate-50 rounded-xl border border-slate-100 self-start lg:self-center">
          <IconUserCheck className="w-4 h-4 text-[#0050A0]" />
          <span className="text-[10px] font-black uppercase text-slate-600 tracking-widest">
            {E.length}
            {` Users Found`}
          </span>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-3">
        {k.map((e) => (
          <div
            key={e._id}
            onClick={() => navigate(`/dashboard/staff/${e._id}`)}
            className="glass-card hover:border-[#0050A0]/20 group relative overflow-hidden flex flex-col transition-all cursor-pointer hover:shadow-xl hover:-translate-y-1 active:scale-95"
          >
            <div
              className={`absolute top-0 left-0 w-full h-1 ${e.role === `admin` ? `bg-[#0050A0]` : `bg-slate-200`}`}
            />
            <div className="p-4">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center text-[#0050A0] font-black text-base shadow-inner group-hover:bg-[#0050A0] group-hover:text-white transition-all shrink-0">
                    {e.name.charAt(0).toUpperCase()}
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-black text-slate-900 leading-none mb-1.5 truncate uppercase tracking-tight text-xs">
                      {e.name}
                    </h3>
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span
                        className={`px-1.5 py-0.5 rounded-md text-[7px] font-black uppercase border flex items-center gap-1 w-fit ${e.role === `admin` ? `bg-[#0050A0]/5 text-[#0050A0] border-[#0050A0]/10` : e.role === `telecaller` ? `bg-amber-50 text-amber-700 border-amber-200` : `bg-slate-50 text-slate-600 border-slate-100`}`}
                      >
                        {e.role === `admin` ? (
                          <IconShieldCheck className="w-2.5 h-2.5" />
                        ) : e.role === `telecaller` ? (
                          <IconPhone className="w-2.5 h-2.5" />
                        ) : (
                          <IconShield className="w-2.5 h-2.5" />
                        )}
                        {e.role === `staff`
                          ? `Consultant`
                          : e.role === `telecaller`
                            ? `Lead Relationship Manager`
                            : e.role}
                      </span>
                      <span
                        className={`px-1.5 py-0.5 rounded-md text-[7px] font-black uppercase border w-fit ${e.status === `active` ? `bg-emerald-50 text-emerald-700 border-emerald-200` : `bg-red-50 text-red-700 border-red-200`}`}
                      >
                        {e.status}
                      </span>
                    </div>
                  </div>
                </div>
                <button
                  onClick={(t) => {
                    t.stopPropagation();
                    w(e._id);
                  }}
                  className="p-1.5 text-slate-300 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all active:scale-90"
                >
                  <IconTrash className="w-4 h-4" />
                </button>
              </div>
              <div className="space-y-2 pt-4 border-t border-slate-50">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-600">
                  <IconMail className="w-3.5 h-3.5 text-slate-300 shrink-0" />
                  <span className="truncate text-[10px]">{e.email}</span>
                </div>
                <a
                  href={`tel:${e.phone}`}
                  onClick={(e) => e.stopPropagation()}
                  className="flex items-center gap-2 text-xs font-bold text-slate-600 hover:text-[#0050A0] transition-all hover:scale-102 origin-left w-fit"
                  title={`Call ${e.name}`}
                >
                  <IconPhone className="w-3.5 h-3.5 text-slate-300 group-hover:text-[#0050A0] shrink-0" />
                  <span className="text-[10px]">{e.phone}</span>
                </a>
              </div>
            </div>
            <div className="mt-auto bg-slate-50/50 p-2.5 flex items-center justify-between border-t border-slate-50">
              <span className="text-[8px] font-black text-slate-300 uppercase tracking-widest">
                {`ID: `}
                {e._id.slice(-6).toUpperCase()}
              </span>
              <button
                onClick={(t) => {
                  t.stopPropagation();
                  T(e._id, e.status);
                }}
                className={`text-[8px] font-black uppercase tracking-widest hover:underline transition-all ${e.status === `active` ? `text-red-500 hover:text-red-700` : `text-emerald-500 hover:text-emerald-700`}`}
              >
                {e.status === `active` ? `Block` : `Unblock`}
              </button>
            </div>
          </div>
        ))}
      </div>
      {A > 1 && (
        <div className="flex items-center justify-center gap-3 pt-4">
          <button
            disabled={u === 1}
            onClick={() => d((e) => e - 1)}
            className="p-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 disabled:opacity-30 transition-all"
          >
            <IconChevronLeft className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-1">
            {[...Array(A)].map((e, t) => (
              <button
                key={t}
                onClick={() => d(t + 1)}
                className={`w-9 h-9 rounded-lg font-black text-xs transition-all ${u === t + 1 ? `bg-[#0050A0] text-white shadow-sm` : `bg-white text-slate-600 border border-slate-200`}`}
              >
                {t + 1}
              </button>
            ))}
          </div>
          <button
            disabled={u === A}
            onClick={() => d((e) => e + 1)}
            className="p-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 disabled:opacity-30 transition-all"
          >
            <IconChevronRight className="w-5 h-5" />
          </button>
        </div>
      )}
      {E.length === 0 && (
        <div className="text-center py-20 glass-card">
          <IconUsers className="w-12 h-12 text-slate-200 mx-auto mb-4" />
          <h2 className="text-xl font-bold text-slate-800">
            No consultants found
          </h2>
          <p className="text-slate-600 text-sm mt-1 font-bold uppercase tracking-widest">
            Adjust your search criteria
          </p>
        </div>
      )}
      {i && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[100] flex items-center justify-center p-6 overflow-y-auto">
          <div className="bg-white w-full max-w-md rounded-[2.5rem] shadow-xl overflow-hidden my-auto animate-in zoom-in-95 duration-300">
            <div className="p-8 border-b border-slate-100 bg-[#0050A0]/5 flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-black text-[#0050A0]">
                  Add Staff
                </h2>
                <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mt-1">
                  Access Credentials
                </p>
              </div>
              <button
                onClick={() => {
                  a(false);
                  s(false);
                }}
                className="p-2 hover:bg-slate-50 rounded-lg transition-all text-slate-500"
              >
                <IconX className="w-6 h-6" />
              </button>
            </div>
            <form onSubmit={C} className="p-8 space-y-6">
              <div className="space-y-5">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest ml-1">{`Full Name *`}</label>
                  <input
                    type="text"
                    name="name"
                    required={true}
                    value={m.name}
                    onChange={S}
                    className="input-field"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest ml-1">{`Email *`}</label>
                  <input
                    type="email"
                    name="email"
                    required={true}
                    value={m.email}
                    onChange={S}
                    className="input-field"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest ml-1">{`Phone *`}</label>
                  <input
                    type="text"
                    name="phone"
                    required={true}
                    value={m.phone}
                    onChange={S}
                    className="input-field"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest ml-1">{`Role *`}</label>
                  <select
                    name="role"
                    required={true}
                    value={m.role}
                    onChange={S}
                    className="input-field bg-white"
                  >
                    <option value="staff">Consultant</option>
                    <option value="telecaller">
                      Lead Relationship Manager
                    </option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest ml-1">{`Temporary Password *`}</label>
                  <div className="relative group">
                    <input
                      type={o ? `text` : `password`}
                      name="password"
                      required={true}
                      value={m.password}
                      onChange={S}
                      className="input-field pr-12"
                    />
                    <button
                      type="button"
                      onClick={() => s(!o)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 p-1.5 text-slate-400 hover:text-[#0050A0] transition-colors"
                    >
                      {o ? (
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
                    a(false);
                    s(false);
                  }}
                  className="flex-1 p-4 bg-slate-50 text-slate-600 rounded-2xl font-black uppercase text-[10px] tracking-widest"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={g}
                  className="btn-primary flex-[2] p-4 justify-center rounded-2xl text-[10px] uppercase tracking-widest shadow-lg shadow-[#0050A0]/20"
                >
                  {g ? (
                    <IconLoaderCircle className="w-5 h-5 animate-spin" />
                  ) : (
                    `Confirm Add`
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      <ConfirmDialog
        isOpen={y.isOpen}
        onClose={() =>
          b({
            ...y,
            isOpen: false,
          })
        }
        onConfirm={y.onConfirm}
        title={y.title}
        message={y.message}
        type={y.type || `danger`}
        confirmText={y.confirmText || `Confirm`}
      />
    </div>
  );
};
export { Staff };
