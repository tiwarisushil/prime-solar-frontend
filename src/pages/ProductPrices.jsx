import { useAuth } from "./Auth.jsx";
import React from "react";
import {
  axios,
  toast,
  IconLoaderCircle,
  IconSettings,
  IconPlus,
  Y9,
  u_e,
  IconIndianRupee,
  IconPen,
  IconTrash,
  IconLayers,
  IconX,
  IconChevronDown,
} from "../vendor/runtime.js";
import { ConfirmDialog } from "./ConfirmDialog.jsx";
import { API_ORIGIN } from "../config.js";
const ProductPrices = () => {
  let { user: user } = useAuth(),
    [t, n] = React.useState([]),
    [r, i] = React.useState(true),
    [a, o] = React.useState(false),
    [s, c] = React.useState(null),
    [l, u] = React.useState(false),
    [d, f] = React.useState(`All`),
    [p, m] = React.useState({
      category: `System Size`,
      name: ``,
      price: ``,
      warranty: ``,
    }),
    [h, g] = React.useState({
      isOpen: false,
      title: ``,
      message: ``,
      onConfirm: () => {},
    }),
    _ = async () => {
      try {
        let t = {
            headers: {
              Authorization: `Bearer ${user.token}`,
            },
          },
          { data: data } = await axios.get(
            `${API_ORIGIN}/api/product-prices`,
            t,
          );
        n(data);
      } catch (e) {
        console.error(e);
        toast.error(`Failed to fetch pricing list`);
      } finally {
        i(false);
      }
    };
  React.useEffect(() => {
    _();
  }, []);
  let y = (e) => {
      m({
        ...p,
        [e.target.name]: e.target.value,
      });
    },
    b = () => {
      c(null);
      m({
        category: `System Size`,
        name: ``,
        price: ``,
        warranty: ``,
      });
      o(true);
    },
    x = (e) => {
      c(e);
      m({
        category: e.category,
        name: e.name,
        price: e.price !== void 0 && e.price !== null ? e.price.toString() : ``,
        warranty: e.warranty || ``,
      });
      o(true);
    },
    S = async (t) => {
      if ((t.preventDefault(), !p.category || !p.name))
        return toast.error(`Please fill in Category and Option Label`);
      let r = s ? `Updating price...` : `Adding price...`,
        i = toast.loading(r);
      u(true);
      try {
        let t = {
          headers: {
            Authorization: `Bearer ${user.token}`,
          },
        };
        if (s) {
          let { data: data } = await axios.put(
            `${API_ORIGIN}/api/product-prices/${s._id}`,
            p,
            t,
          );
          toast.success(`Price configuration updated!`, {
            id: i,
          });
          n((t) => t.map((t) => (t._id === s._id ? data : t)));
        } else {
          let { data: data } = await axios.post(
            `${API_ORIGIN}/api/product-prices`,
            p,
            t,
          );
          toast.success(`Price configuration added!`, {
            id: i,
          });
          n((t) => [...t, data]);
        }
        o(false);
      } catch (e) {
        let t = e.response?.data?.message || e.message;
        toast.error(`Failed to save config: ` + t, {
          id: i,
        });
      } finally {
        u(false);
      }
    },
    C = (t) => {
      g({
        isOpen: true,
        title: `Delete Price Rule?`,
        message: `Are you sure you want to delete this pricing configuration? This item will no longer appear in the Quotation drop-downs.`,
        onConfirm: async () => {
          let r = toast.loading(`Removing rule...`);
          try {
            let i = {
              headers: {
                Authorization: `Bearer ${user.token}`,
              },
            };
            await axios.delete(`${API_ORIGIN}/api/product-prices/${t}`, i);
            toast.success(`Pricing rule removed successfully!`, {
              id: r,
            });
            n((e) => e.filter((e) => e._id !== t));
          } catch (e) {
            let t = e.response?.data?.message || e.message;
            toast.error(`Failed to delete pricing rule: ` + t, {
              id: r,
            });
          }
        },
      });
    },
    w = d === `All` ? t : t.filter((e) => e.category === d);
  return r ? (
    <div className="flex flex-col items-center justify-center h-64 gap-4">
      <IconLoaderCircle className="w-8 h-8 text-[#0050A0] animate-spin" />
      <p className="text-xs font-black text-slate-600 uppercase tracking-widest animate-pulse">
        Loading Pricing Structure...
      </p>
    </div>
  ) : (
    <div className="space-y-6 lg:space-y-8 animate-in fade-in duration-500 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-3">
            <IconSettings className="w-7 h-7 text-[#0050A0]" />
            {` PRODUCT PRICE RULES`}
          </h1>
          <p className="text-slate-600 text-sm font-bold">
            Configure components specifications and baseline prices for
            Quotations
          </p>
        </div>
        <button
          onClick={b}
          className="btn-primary self-start md:self-center py-3.5 px-6 rounded-2xl flex items-center gap-2 shadow-lg shadow-[#0050A0]/25 text-xs font-black uppercase tracking-widest"
        >
          <IconPlus className="w-5 h-5" />
          Add Price Rule
        </button>
      </div>
      <div className="flex flex-wrap items-center gap-2 border-b border-slate-100 pb-2">
        {[`All`, ...Y9].map((e) => (
          <button
            key={e}
            onClick={() => f(e)}
            className={`px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all border ${d === e ? `bg-[#0050A0] text-white border-[#0050A0] shadow-sm` : `bg-white text-slate-600 border-slate-200 hover:bg-slate-50`}`}
          >
            {e}
          </button>
        ))}
      </div>
      {w.length > 0 ? (
        <div className="bg-white rounded-[2rem] shadow-sm border border-slate-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/70 border-b border-slate-100">
                  <th className="px-8 py-5 text-[11px] font-black text-slate-500 uppercase tracking-widest">
                    Category
                  </th>
                  <th className="px-8 py-5 text-[11px] font-black text-slate-500 uppercase tracking-widest">
                    Option Value / Label
                  </th>
                  <th className="px-8 py-5 text-[11px] font-black text-slate-500 uppercase tracking-widest">
                    Base Cost
                  </th>
                  <th className="px-8 py-5 text-[11px] font-black text-slate-500 uppercase tracking-widest">
                    Warranty
                  </th>
                  <th className="px-8 py-5 text-right text-[11px] font-black text-slate-500 uppercase tracking-widest">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {w.map((e) => (
                  <tr
                    key={e._id}
                    className="hover:bg-slate-50/30 transition-colors group"
                  >
                    <td className="px-8 py-6">
                      <span
                        className={`px-3 py-1 rounded-lg text-[9px] font-black uppercase border tracking-wider ${u_e[e.category]}`}
                      >
                        {e.category}
                      </span>
                    </td>
                    <td className="px-8 py-6">
                      <div className="font-bold text-slate-900 uppercase text-sm tracking-tight">
                        {e.name}
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <div className="font-black text-slate-900 flex items-center gap-1.5 text-base">
                        <IconIndianRupee className="w-4 h-4 text-emerald-600" />
                        {e.price ? e.price.toLocaleString(`en-IN`) : `0`}
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <div className="font-bold text-slate-700 text-sm">
                        {e.warranty || `N/A`}
                      </div>
                    </td>
                    <td className="px-8 py-6 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => x(e)}
                          className="p-2 text-slate-400 hover:text-[#0050A0] hover:bg-[#0050A0]/5 rounded-xl transition-all active:scale-90"
                          title="Edit Configuration"
                        >
                          <IconPen className="w-4.5 h-4.5" />
                        </button>
                        <button
                          onClick={() => C(e._id)}
                          className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50/50 rounded-xl transition-all active:scale-90"
                          title="Delete Configuration"
                        >
                          <IconTrash className="w-4.5 h-4.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="text-center py-20 bg-white rounded-[2rem] border border-slate-100">
          <IconLayers className="w-16 h-16 text-slate-200 mx-auto mb-4" />
          <h3 className="text-lg font-black text-slate-800 uppercase tracking-wider">
            No price configuration yet
          </h3>
          <p className="text-slate-400 text-xs font-bold mt-1 uppercase tracking-widest">{`Click "Add Price Rule" to define quotation Baseline costs`}</p>
        </div>
      )}
      {a && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[110] flex items-center justify-center p-6 overflow-y-auto">
          <div className="bg-white w-full max-w-md rounded-[2.5rem] shadow-2xl overflow-hidden my-auto animate-in zoom-in-95 duration-300">
            <div className="p-8 border-b border-slate-100 bg-[#0050A0]/5 flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-black text-[#0050A0]">
                  {s ? `Edit Configuration` : `Add Price Rule`}
                </h2>
                <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mt-1">
                  Component Costs
                </p>
              </div>
              <button
                onClick={() => o(false)}
                className="p-2 hover:bg-slate-50 rounded-lg transition-all text-slate-500"
              >
                <IconX className="w-6 h-6" />
              </button>
            </div>
            <form onSubmit={S} className="p-8 space-y-6">
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest ml-1">{`Category *`}</label>
                  <div className="relative">
                    <select
                      name="category"
                      value={p.category}
                      onChange={y}
                      className="input-field bg-white appearance-none cursor-pointer pr-10"
                    >
                      {Y9.map((e) => (
                        <option key={e} value={e}>
                          {e}
                        </option>
                      ))}
                    </select>
                    <IconChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 pointer-events-none" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest ml-1">{`Option Value / Label *`}</label>
                  <input
                    type="text"
                    name="name"
                    required={true}
                    value={p.name}
                    onChange={y}
                    placeholder="e.g. 3 kWp or Adani 540W"
                    className="input-field"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest ml-1">{`Base Price (₹)`}</label>
                  <div className="relative">
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 font-black">{`₹`}</div>
                    <input
                      type="number"
                      name="price"
                      value={p.price}
                      onChange={y}
                      placeholder="0 (Optional)"
                      className="input-field pl-10"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest ml-1">{`Warranty (Years / Details)`}</label>
                  <input
                    type="text"
                    name="warranty"
                    value={p.warranty}
                    onChange={y}
                    placeholder="e.g. 10 Years or 5 Years"
                    className="input-field"
                  />
                </div>
              </div>
              <div className="flex gap-4 pt-4">
                <button
                  type="button"
                  onClick={() => o(false)}
                  className="flex-1 p-4 bg-slate-50 text-slate-600 rounded-2xl font-black uppercase text-[10px] tracking-widest active:scale-95 transition-all"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={l}
                  className="btn-primary flex-[2] p-4 justify-center rounded-2xl text-[10px] uppercase tracking-widest shadow-lg shadow-[#0050A0]/20 active:scale-95 transition-all"
                >
                  {l ? (
                    <IconLoaderCircle className="w-5 h-5 animate-spin" />
                  ) : (
                    `Confirm`
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      <ConfirmDialog
        isOpen={h.isOpen}
        onClose={() =>
          g({
            ...h,
            isOpen: false,
          })
        }
        onConfirm={h.onConfirm}
        title={h.title}
        message={h.message}
        type="danger"
        confirmText="Remove Rule"
      />
    </div>
  );
};
export { ProductPrices };
