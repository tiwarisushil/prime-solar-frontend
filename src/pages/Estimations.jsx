import React from "react";
import { useAuth } from "./Auth.jsx";
import {
  axios,
  toast,
  RQ,
  UX,
  IconLoaderCircle,
  IconPlus,
  IconSearch,
  IconUser,
  IconEye,
  IconDownload,
  IconCircleCheckBig,
  IconCircleX,
  IconX,
  IconShoppingCart,
  IconTrash,
} from "../vendor/runtime.js";
import { EstimationPrint } from "./EstimationPrint.jsx";
import { API_ORIGIN } from "../config.js";
const Estimations = () => {
  let [estimations, setEstimations] = React.useState([]),
    [n, r] = React.useState([]),
    [i, a] = React.useState([]),
    [o, s] = React.useState([]),
    [c, l] = React.useState(true),
    [u, d] = React.useState(false),
    [f, p] = React.useState(``),
    [m, h] = React.useState(false),
    [g, _] = React.useState(null),
    [y, b] = React.useState(false),
    x = React.useRef(null),
    { user: user } = useAuth(),
    [C, w] = React.useState({
      customerType: `Lead`,
      customerId: ``,
      customerName: ``,
      notes: ``,
      items: [],
    }),
    T = async () => {
      try {
        let e = {
            headers: {
              Authorization: `Bearer ${user.token}`,
            },
          },
          [n, i, o, c] = await Promise.all([
            axios.get(`${API_ORIGIN}/api/estimations`, e),
            axios.get(`${API_ORIGIN}/api/inventory`, e),
            axios.get(`${API_ORIGIN}/api/contacts`, e),
            axios.get(`${API_ORIGIN}/api/leads`, e),
          ]);
        setEstimations(n.data);
        r(i.data);
        a(o.data);
        s(c.data);
      } catch (e) {
        console.error(e);
        toast.error(`Failed to load data`);
      } finally {
        l(false);
      }
    };
  React.useEffect(() => {
    T();
  }, []);
  let E = () => {
      w({
        customerType: `Lead`,
        customerId: ``,
        customerName: ``,
        notes: ``,
        items: [],
      });
    },
    D = (e) => {
      let t = e.target.value,
        n = o.find((e) => e._id === t);
      w((e) => ({
        ...e,
        customerId: t,
        customerName: n ? n.name : ``,
        customerType: `Lead`,
      }));
    },
    O = () => {
      w((e) => ({
        ...e,
        items: [
          ...e.items,
          {
            product: ``,
            quantity: 1,
            price: 0,
            name: ``,
          },
        ],
      }));
    },
    k = (e, t, r) => {
      let i = [...C.items];
      if (t === `product`) {
        let t = n.find((e) => e._id === r);
        i[e] = {
          ...i[e],
          product: r,
          price: t ? t.price : 0,
          name: t ? t.productName : ``,
        };
      } else
        i[e] = {
          ...i[e],
          [t]: r,
        };
      w({
        ...C,
        items: i,
      });
    },
    A = (e) => {
      let t = [...C.items];
      t.splice(e, 1);
      w({
        ...C,
        items: t,
      });
    },
    j = () => C.items.reduce((e, t) => e + t.quantity * t.price, 0),
    M = async (e, t = `Draft`) => {
      if ((e.preventDefault(), C.items.length === 0))
        return toast.error(`Please add at least one item`);
      if (t === `Finalized`)
        for (let e of C.items) {
          let t = n.find((t) => t._id === e.product);
          if (t && e.quantity > t.quantity)
            return toast.error(
              `Not enough stock for ${e.name}. Available: ${t.quantity}`,
            );
        }
      let r = toast.loading(`Creating estimation...`);
      h(true);
      try {
        let e = {
            headers: {
              Authorization: `Bearer ${user.token}`,
            },
          },
          n = {
            ...C,
            status: t,
          };
        await axios.post(`${API_ORIGIN}/api/estimations`, n, e);
        toast.success(`Estimation saved successfully`, {
          id: r,
        });
        d(false);
        E();
        T();
      } catch (e) {
        toast.error(
          `Operation Failed: ` + (e.response?.data?.message || e.message),
          {
            id: r,
          },
        );
      } finally {
        h(false);
      }
    },
    N = async (e, t) => {
      let n = toast.loading(`Updating status...`);
      try {
        let r = {
          headers: {
            Authorization: `Bearer ${user.token}`,
          },
        };
        await axios.patch(
          `${API_ORIGIN}/api/estimations/${e}/status`,
          {
            status: t,
          },
          r,
        );
        toast.success(`Estimation marked as ${t}`, {
          id: n,
        });
        T();
      } catch {
        toast.error(`Failed to update`, {
          id: n,
        });
      }
    },
    P = async (e) => {
      _(e);
      b(true);
    };
  React.useEffect(() => {
    y &&
      g &&
      x.current &&
      setTimeout(() => {
        F();
        b(false);
        _(null);
      }, 500);
  }, [y, g]);
  let F = async () => {
      let e = x.current;
      if (!e) return;
      let t = toast.loading(`Generating PDF...`);
      try {
        let n = await (0, RQ.default)(e, {
            scale: 2,
            useCORS: true,
          }),
          r = n.toDataURL(`image/png`),
          i = new UX(`p`, `mm`, `a4`),
          a = i.internal.pageSize.getWidth(),
          o = (n.height * a) / n.width;
        i.addImage(r, `PNG`, 0, 0, a, o);
        i.save(`Estimate_${g._id.slice(-6).toUpperCase()}.pdf`);
        toast.success(`PDF downloaded!`, {
          id: t,
        });
      } catch (e) {
        console.error(e);
        toast.error(`Failed to generate PDF`, {
          id: t,
        });
      }
    },
    I = estimations.filter((e) =>
      e.customerName.toLowerCase().includes(f.toLowerCase()),
    );
  return c ? (
    <div className="flex flex-col items-center justify-center h-64 gap-4">
      <IconLoaderCircle className="w-8 h-8 text-[#0050A0] animate-spin" />
      <p className="text-xs font-bold text-slate-600 uppercase tracking-widest">
        Loading Estimations...
      </p>
    </div>
  ) : (
    <div className="space-y-6 animate-in fade-in duration-500 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">
            Estimations
          </h1>
          <p className="text-slate-600 text-sm font-bold tracking-tight">
            Create estimates and manage inventory allocation
          </p>
        </div>
        <button
          onClick={() => {
            E();
            d(true);
          }}
          className="btn-secondary"
        >
          <IconPlus className="w-5 h-5" />
          Create Estimation
        </button>
      </div>
      <div className="glass-card p-4 flex items-center gap-4">
        <div className="relative flex-1">
          <IconSearch className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
          <input
            type="text"
            placeholder="Search estimations by customer..."
            value={f}
            onChange={(e) => p(e.target.value)}
            className="input-field pl-10"
          />
        </div>
      </div>
      <div className="bg-white rounded-[2rem] border border-slate-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto overflow-y-auto max-h-[60vh] custom-scrollbar">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/75 border-b border-slate-100">
                <th className="px-4 py-3 text-[10px] font-black text-slate-500 uppercase tracking-widest">
                  Customer
                </th>
                <th className="px-4 py-3 text-[10px] font-black text-slate-500 uppercase tracking-widest">
                  Items
                </th>
                <th className="px-4 py-3 text-[10px] font-black text-slate-500 uppercase tracking-widest">
                  Total Amount
                </th>
                <th className="px-4 py-3 text-[10px] font-black text-slate-500 uppercase tracking-widest">
                  Status
                </th>
                <th className="px-4 py-3 text-[10px] font-black text-slate-500 uppercase tracking-widest text-right">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {I.map((e) => (
                <tr
                  key={e._id}
                  className="hover:bg-slate-50/50 transition-colors group"
                >
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-[#0050A0]/10 flex items-center justify-center font-bold text-[#0050A0]">
                        <IconUser className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-slate-900 uppercase tracking-tight">
                          {e.customerName}
                        </div>
                        <div className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">
                          {e.customerType}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3.5">
                    <div className="text-[10px] text-slate-600 font-semibold max-w-[200px] truncate">
                      {e.items
                        .map(
                          (e) =>
                            `${e.product?.productName || `Unknown`} (x${e.quantity})`,
                        )
                        .join(`, `)}
                    </div>
                  </td>
                  <td className="px-4 py-3.5">
                    <span className="text-xs font-black text-slate-900">
                      {`₹`}
                      {e.totalAmount?.toLocaleString()}
                    </span>
                  </td>
                  <td className="px-4 py-3.5">
                    <span
                      className={`px-2 py-1 rounded text-[10px] font-black uppercase tracking-wider ${e.status === `Finalized` ? `bg-emerald-50 text-emerald-600` : e.status === `Cancelled` ? `bg-red-50 text-red-600` : `bg-amber-50 text-amber-600`}`}
                    >
                      {e.status}
                    </span>
                  </td>
                  <td className="px-4 py-3.5 text-right">
                    <div className="flex justify-end gap-2">
                      <button
                        onClick={() => _(e)}
                        title="Preview Estimate"
                        className="p-1.5 text-slate-400 hover:text-[#0050A0] bg-slate-50 hover:bg-[#0050A0]/10 rounded-lg transition-all"
                      >
                        <IconEye className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => P(e)}
                        title="Download PDF"
                        className="p-1.5 text-slate-400 hover:text-[#0050A0] bg-slate-50 hover:bg-[#0050A0]/10 rounded-lg transition-all"
                      >
                        <IconDownload className="w-3.5 h-3.5" />
                      </button>
                      {e.status === `Draft` && (
                        <button
                          onClick={() => N(e._id, `Finalized`)}
                          title="Finalize (Deduct Inventory)"
                          className="p-1.5 text-slate-400 hover:text-emerald-600 bg-slate-50 hover:bg-emerald-50 rounded-lg transition-all"
                        >
                          <IconCircleCheckBig className="w-3.5 h-3.5" />
                        </button>
                      )}
                      {e.status !== `Cancelled` && (
                        <button
                          onClick={() => N(e._id, `Cancelled`)}
                          title="Cancel"
                          className="p-1.5 text-slate-400 hover:text-red-600 bg-slate-50 hover:bg-red-50 rounded-lg transition-all"
                        >
                          <IconCircleX className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
              {I.length === 0 && (
                <tr>
                  <td
                    colSpan={5}
                    className="p-12 text-center text-slate-500 font-bold uppercase tracking-widest text-xs"
                  >
                    No estimations found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
      {u && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[110] flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white w-full max-w-4xl rounded-[2rem] shadow-xl overflow-y-auto max-h-[90vh] my-auto">
            <div className="p-6 border-b border-slate-50 flex items-center justify-between bg-[#0050A0]/[0.01]">
              <h2 className="text-xl font-black text-slate-900">
                Create Estimation
              </h2>
              <button
                onClick={() => d(false)}
                className="p-2 hover:bg-slate-50 rounded-lg"
              >
                <IconX className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-6">
              <div className="grid grid-cols-1 gap-4">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest">{`Select Customer *`}</label>
                  <select
                    required={true}
                    value={C.customerId}
                    onChange={D}
                    className="input-field"
                  >
                    <option value="">Select...</option>
                    {o.map((e) => (
                      <option key={e._id} value={e._id}>
                        {e.name}
                        {` - `}
                        {e.phone}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest">
                    Products
                  </label>
                  <button
                    type="button"
                    onClick={O}
                    className="text-[10px] font-bold text-[#0050A0] uppercase tracking-wider hover:underline flex items-center gap-1"
                  >
                    <IconPlus className="w-3 h-3" />
                    {` Add Product`}
                  </button>
                </div>
                {C.items.length === 0 ? (
                  <div className="p-8 text-center bg-slate-50 rounded-xl border border-dashed border-slate-200">
                    <IconShoppingCart className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                    <p className="text-xs text-slate-500 font-bold uppercase tracking-widest">
                      No products added yet
                    </p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {C.items.map((e, t) => (
                      <div
                        key={t}
                        className="flex items-end gap-3 p-3 bg-slate-50 rounded-xl border border-slate-100"
                      >
                        <div className="flex-1 space-y-1">
                          <label className="text-[9px] font-bold text-slate-500 uppercase ml-1">
                            Product
                          </label>
                          <select
                            required={true}
                            value={e.product}
                            onChange={(e) => k(t, `product`, e.target.value)}
                            className="input-field bg-white py-2"
                          >
                            <option value="">Select Inventory Item...</option>
                            {n.map((e) => (
                              <option
                                key={e._id}
                                value={e._id}
                                disabled={e.quantity <= 0}
                              >
                                {e.productName}
                                {` (`}
                                {e.quantity}
                                {` `}
                                {e.uom}
                                {` left)`}
                              </option>
                            ))}
                          </select>
                        </div>
                        <div className="w-24 space-y-1">
                          <label className="text-[9px] font-bold text-slate-500 uppercase ml-1">
                            Qty
                          </label>
                          <input
                            type="number"
                            required={true}
                            min="1"
                            value={e.quantity}
                            onChange={(e) =>
                              k(t, `quantity`, Number(e.target.value))
                            }
                            className="input-field bg-white py-2"
                          />
                        </div>
                        <div className="w-32 space-y-1">
                          <label className="text-[9px] font-bold text-slate-500 uppercase ml-1">{`Price (₹)`}</label>
                          <input
                            type="number"
                            required={true}
                            min="0"
                            value={e.price}
                            onChange={(e) =>
                              k(t, `price`, Number(e.target.value))
                            }
                            className="input-field bg-white py-2"
                          />
                        </div>
                        <button
                          type="button"
                          onClick={() => A(t)}
                          className="p-2 mb-1 text-red-500 hover:bg-red-50 rounded-lg"
                        >
                          <IconTrash className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                    <div className="flex justify-end p-4 bg-slate-50 rounded-xl mt-2">
                      <div className="text-right">
                        <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">
                          Total Amount
                        </p>
                        <p className="text-xl font-black text-[#0050A0]">
                          {`₹`}
                          {j().toLocaleString()}
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest">
                  Notes
                </label>
                <textarea
                  value={C.notes}
                  onChange={(e) =>
                    w({
                      ...C,
                      notes: e.target.value,
                    })
                  }
                  className="input-field h-20"
                />
              </div>
              <div className="flex gap-4 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={(e) => M(e, `Draft`)}
                  disabled={m}
                  className="btn-secondary flex-1 justify-center rounded-xl bg-white"
                >
                  Save as Draft
                </button>
                <button
                  type="button"
                  onClick={(e) => M(e, `Finalized`)}
                  disabled={m}
                  className="btn-primary flex-1 justify-center rounded-xl bg-emerald-600 hover:bg-emerald-700 shadow-emerald-600/20"
                >
                  {m ? (
                    <IconLoaderCircle className="w-5 h-5 animate-spin" />
                  ) : (
                    `Finalize & Deduct Stock`
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      {g && (
        <div
          className={`fixed inset-0 z-[120] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm overflow-y-auto ${y ? `opacity-0 pointer-events-none` : ``}`}
        >
          <div className="bg-slate-100 w-full max-w-5xl rounded-[2rem] shadow-2xl my-auto overflow-hidden flex flex-col max-h-[90vh]">
            <div className="p-4 bg-white border-b flex justify-between items-center z-10 shrink-0">
              <h3 className="font-black text-slate-800 text-lg">
                Estimate Preview
              </h3>
              <div className="flex gap-2">
                {!y && (
                  <button
                    onClick={F}
                    className="btn-primary py-2 px-4 flex items-center gap-2"
                  >
                    <IconDownload className="w-4 h-4" />
                    {` Download PDF`}
                  </button>
                )}
                {!y && (
                  <button
                    onClick={() => _(null)}
                    className="p-2 hover:bg-slate-100 rounded-lg text-slate-500"
                  >
                    <IconX className="w-5 h-5" />
                  </button>
                )}
              </div>
            </div>
            <div className="p-8 overflow-y-auto custom-scrollbar flex-1 flex justify-center bg-slate-100">
              <div className="shadow-lg bg-white">
                <EstimationPrint ref={x} estimation={g} />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
export { Estimations };
