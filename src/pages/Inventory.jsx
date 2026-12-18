import React from "react";
import { useAuth } from "./Auth.jsx";
import {
  axios,
  toast,
  A9,
  G9,
  F9,
  IconLoaderCircle,
  IconFileSpreadsheet,
  IconPlus,
  IconSearch,
  IconPackage,
  IconLayers,
  IconTag,
  IconRotateCcwClock,
  IconSquarePen,
  IconTrash,
  IconX,
  IconImage,
  IconCamera,
  IconClock,
  IconCloudUpload,
  IconCircleCheckBig,
} from "../vendor/runtime.js";
import { API_ORIGIN } from "../config.js";
const Inventory = () => {
  let [inventory, setInventory] = React.useState([]),
    [n, r] = React.useState(true),
    [i, a] = React.useState(false),
    [o, s] = React.useState(false),
    [c, l] = React.useState(false),
    [u, d] = React.useState(null),
    [f, p] = React.useState(``),
    [m, h] = React.useState(false),
    [g, _] = React.useState(false),
    [y, b] = React.useState([]),
    [x, S] = React.useState(false),
    { user: user } = useAuth(),
    [w, T] = React.useState({
      productId: ``,
      productName: ``,
      category: ``,
      productType: ``,
      brandName: ``,
      modelNumber: ``,
      description: ``,
      hsnCode: ``,
      quantity: 0,
      uom: `Nos`,
      price: 0,
      image: ``,
    }),
    E = async () => {
      try {
        let e = {
            headers: {
              Authorization: `Bearer ${user.token}`,
            },
          },
          n = await axios.get(`${API_ORIGIN}/api/inventory`, e);
        setInventory(n.data);
      } catch (e) {
        console.error(e);
        toast.error(`Failed to load inventory`);
      } finally {
        r(false);
      }
    };
  React.useEffect(() => {
    E();
  }, []);
  let D = () => {
      T({
        productId: ``,
        productName: ``,
        category: ``,
        productType: ``,
        brandName: ``,
        modelNumber: ``,
        description: ``,
        hsnCode: ``,
        quantity: 0,
        uom: `Nos`,
        price: 0,
        image: ``,
      });
      d(null);
    },
    O = async (e) => {
      let t = e.target.files[0];
      if (!t) return;
      let n = toast.loading(`Uploading image...`);
      try {
        let e = new FormData();
        e.append(`file`, t);
        let r = {
            headers: {
              Authorization: `Bearer ${user.token}`,
              "Content-Type": `multipart/form-data`,
            },
          },
          i = await axios.post(`${API_ORIGIN}/api/upload`, e, r);
        T({
          ...w,
          image: i.data.url,
        });
        toast.success(`Image uploaded successfully`, {
          id: n,
        });
      } catch (e) {
        toast.error(`Image upload failed: ` + e.message, {
          id: n,
        });
      }
    },
    k = async (e) => {
      e.preventDefault();
      let t = toast.loading(o ? `Updating item...` : `Adding item...`);
      h(true);
      try {
        let e = {
          headers: {
            Authorization: `Bearer ${user.token}`,
          },
        };
        o
          ? (await axios.patch(`${API_ORIGIN}/api/inventory/${u._id}`, w, e),
            toast.success(`Item updated successfully`, {
              id: t,
            }),
            s(false))
          : (await axios.post(`${API_ORIGIN}/api/inventory`, w, e),
            toast.success(`Item added successfully`, {
              id: t,
            }),
            a(false));
        D();
        E();
      } catch (e) {
        toast.error(
          `Operation Failed: ` + (e.response?.data?.message || e.message),
          {
            id: t,
          },
        );
      } finally {
        h(false);
      }
    },
    A = async (e) => {
      if (!window.confirm(`Are you sure you want to delete this item?`)) return;
      let t = toast.loading(`Deleting item...`);
      try {
        let n = {
          headers: {
            Authorization: `Bearer ${user.token}`,
          },
        };
        await axios.delete(`${API_ORIGIN}/api/inventory/${e}`, n);
        toast.success(`Item deleted`, {
          id: t,
        });
        E();
      } catch {
        toast.error(`Delete Failed`, {
          id: t,
        });
      }
    },
    j = (e) => {
      let t = e.target.files[0];
      if (!t) return;
      let n = new FileReader();
      n.onload = (e) => {
        try {
          let t = e.target.result,
            n = A9(t, {
              type: `binary`,
            }),
            r = n.SheetNames[0],
            i = n.Sheets[r],
            a = G9.sheet_to_json(i)
              .map((e) => ({
                productId: e.ProductID || e.productId || e[`Product ID`] || ``,
                productName:
                  e.ProductName || e.productName || e[`Product Name`] || ``,
                category: e.Category || e.category || `Uncategorized`,
                productType:
                  e.Type || e.productType || e[`Product Type`] || `Standard`,
                brandName:
                  e.Brand || e.brandName || e[`Brand Name`] || `Unknown`,
                modelNumber:
                  e.Model || e.modelNumber || e[`Model Number`] || ``,
                description: e.Description || e.description || ``,
                hsnCode: e.HSN || e.hsnCode || e[`HSN Code`] || ``,
                quantity: Number(e.Quantity) || Number(e.quantity) || 0,
                uom: e.UOM || e.uom || `Nos`,
                price: Number(e.Price) || Number(e.price) || 0,
              }))
              .filter((e) => e.productId && e.productName);
          if (a.length === 0) {
            toast.error(
              `No valid data found. Ensure ProductID and ProductName are present.`,
            );
            return;
          }
          b(a);
        } catch (e) {
          toast.error(`Error parsing file: ` + e.message);
        }
      };
      n.readAsBinaryString(t);
      e.target.value = ``;
    },
    M = (e) => {
      e.stopPropagation();
      e.preventDefault();
      let t = G9.json_to_sheet([
          {
            ProductID: `SKU-001`,
            ProductName: `Example Solar Panel`,
            Category: `Solar Panel`,
            Type: `Mono PERC`,
            Brand: `Waaree`,
            Model: `W-400`,
            Quantity: 50,
            Price: 12e3,
            UOM: `Nos`,
            Description: `High efficiency solar panel`,
            HSN: `85414011`,
          },
        ]),
        n = G9.book_new();
      G9.book_append_sheet(n, t, `Template`);
      F9(n, `inventory-template.xlsx`);
    },
    N = async () => {
      if (y.length === 0) return;
      S(true);
      let e = toast.loading(`Importing inventory items...`);
      try {
        let t = {
            headers: {
              Authorization: `Bearer ${user.token}`,
            },
          },
          n = await axios.post(
            `${API_ORIGIN}/api/inventory/bulk`,
            {
              items: y,
            },
            t,
          );
        toast.success(n.data.message || `Bulk import successful`, {
          id: e,
        });
        _(false);
        b([]);
        E();
      } catch (t) {
        toast.error(t.response?.data?.message || `Bulk import failed`, {
          id: e,
        });
      } finally {
        S(false);
      }
    },
    P = (e) => {
      d(e);
      T({
        productId: e.productId,
        productName: e.productName,
        category: e.category,
        productType: e.productType,
        brandName: e.brandName,
        modelNumber: e.modelNumber,
        description: e.description || ``,
        hsnCode: e.hsnCode || ``,
        quantity: e.quantity,
        uom: e.uom,
        price: e.price,
        image: e.image || ``,
      });
      s(true);
    },
    F = (e) => {
      d(e);
      l(true);
    },
    I = inventory.filter(
      (e) =>
        e.productName.toLowerCase().includes(f.toLowerCase()) ||
        e.productId.toLowerCase().includes(f.toLowerCase()),
    );
  return n ? (
    <div className="flex flex-col items-center justify-center h-64 gap-4">
      <IconLoaderCircle className="w-8 h-8 text-[#0050A0] animate-spin" />
      <p className="text-xs font-bold text-slate-600 uppercase tracking-widest">
        Loading Inventory...
      </p>
    </div>
  ) : (
    <div className="space-y-6 animate-in fade-in duration-500 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">
            Inventory
          </h1>
          <p className="text-slate-600 text-sm font-bold tracking-tight">
            Manage your products and stock
          </p>
        </div>
        {user?.role === `admin` && (
          <div className="flex items-center gap-3">
            <button
              onClick={() => _(true)}
              className="px-4 py-2 bg-emerald-50 text-emerald-600 rounded-xl font-black text-xs uppercase tracking-widest hover:bg-emerald-100 transition-all flex items-center gap-2"
            >
              <IconFileSpreadsheet className="w-4 h-4" />
              Bulk Import
            </button>
            <button
              onClick={() => {
                D();
                a(true);
              }}
              className="btn-secondary"
            >
              <IconPlus className="w-5 h-5" />
              Add New Item
            </button>
          </div>
        )}
      </div>
      <div className="glass-card p-4 flex items-center gap-4">
        <div className="relative flex-1">
          <IconSearch className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
          <input
            type="text"
            placeholder="Search inventory by Name or SKU..."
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
                  Product
                </th>
                <th className="px-4 py-3 text-[10px] font-black text-slate-500 uppercase tracking-widest">
                  Details
                </th>
                <th className="px-4 py-3 text-[10px] font-black text-slate-500 uppercase tracking-widest text-right">
                  Quantity
                </th>
                <th className="px-4 py-3 text-[10px] font-black text-slate-500 uppercase tracking-widest text-right">
                  Price
                </th>
                {user?.role === `admin` && (
                  <th className="px-4 py-3 text-[10px] font-black text-slate-500 uppercase tracking-widest text-right">
                    Action
                  </th>
                )}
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
                      {e.image ? (
                        <img
                          src={`${API_ORIGIN}${e.image}`}
                          alt={e.productName}
                          className="w-10 h-10 rounded-xl object-cover border border-slate-200 shadow-sm"
                        />
                      ) : (
                        <div className="w-10 h-10 rounded-xl bg-[#0050A0]/10 flex items-center justify-center font-bold text-[#0050A0]">
                          <IconPackage className="w-5 h-5" />
                        </div>
                      )}
                      <div>
                        <div className="text-xs font-bold text-slate-900 uppercase tracking-tight">
                          {e.productName}
                        </div>
                        <div className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">
                          {`SKU: `}
                          {e.productId}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3.5">
                    <div className="flex flex-col gap-1">
                      <div className="flex items-center gap-1.5 text-[10px] text-slate-600 font-semibold">
                        <IconLayers className="w-3 h-3 text-slate-400" />
                        {e.category}
                        {` / `}
                        {e.productType}
                      </div>
                      <div className="flex items-center gap-1.5 text-[10px] text-slate-500 font-semibold">
                        <IconTag className="w-3 h-3 text-slate-400" />
                        {`Brand: `}
                        {e.brandName}
                        {` | Model: `}
                        {e.modelNumber}
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3.5 text-right">
                    <span
                      className={`px-2 py-1 rounded text-[10px] font-black uppercase tracking-wider ${e.quantity <= 0 ? `bg-red-50 text-red-600` : `bg-emerald-50 text-emerald-600`}`}
                    >
                      {e.quantity}
                      {` `}
                      {e.uom}
                    </span>
                  </td>
                  <td className="px-4 py-3.5 text-right">
                    <span className="text-xs font-black text-slate-900">
                      {`₹`}
                      {e.price?.toLocaleString()}
                    </span>
                  </td>
                  {user?.role === `admin` && (
                    <td className="px-4 py-3.5 text-right">
                      <div className="flex justify-end gap-2">
                        <button
                          onClick={() => F(e)}
                          className="p-1.5 text-slate-400 hover:text-indigo-600 bg-slate-50 hover:bg-indigo-50 rounded-lg transition-all"
                          title="View History"
                        >
                          <IconRotateCcwClock className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => P(e)}
                          className="p-1.5 text-slate-400 hover:text-[#0050A0] bg-slate-50 hover:bg-[#0050A0]/10 rounded-lg transition-all"
                          title="Edit"
                        >
                          <IconSquarePen className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => A(e._id)}
                          className="p-1.5 text-slate-400 hover:text-red-600 bg-slate-50 hover:bg-red-50 rounded-lg transition-all"
                          title="Delete"
                        >
                          <IconTrash className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  )}
                </tr>
              ))}
              {I.length === 0 && (
                <tr>
                  <td
                    colSpan={5}
                    className="p-12 text-center text-slate-500 font-bold uppercase tracking-widest text-xs"
                  >
                    No inventory items found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
      {(i || o) && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[110] flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white w-full max-w-2xl rounded-[2rem] shadow-xl overflow-y-auto max-h-[90vh] my-auto">
            <div className="p-6 border-b border-slate-50 flex items-center justify-between bg-[#0050A0]/[0.01]">
              <h2 className="text-xl font-black text-slate-900">
                {o ? `Edit Product` : `Add Product`}
              </h2>
              <button
                onClick={() => {
                  a(false);
                  s(false);
                }}
                className="p-2 hover:bg-slate-50 rounded-lg"
              >
                <IconX className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={k} className="p-6 space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest">{`Product ID / SKU *`}</label>
                  <input
                    type="text"
                    required={true}
                    value={w.productId}
                    onChange={(e) =>
                      T({
                        ...w,
                        productId: e.target.value,
                      })
                    }
                    className="input-field"
                    disabled={o}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest">{`Product Name *`}</label>
                  <input
                    type="text"
                    required={true}
                    value={w.productName}
                    onChange={(e) =>
                      T({
                        ...w,
                        productName: e.target.value,
                      })
                    }
                    className="input-field"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest">{`Category *`}</label>
                  <input
                    type="text"
                    required={true}
                    value={w.category}
                    onChange={(e) =>
                      T({
                        ...w,
                        category: e.target.value,
                      })
                    }
                    className="input-field"
                    placeholder="e.g. Solar Panel"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest">{`Type *`}</label>
                  <input
                    type="text"
                    required={true}
                    value={w.productType}
                    onChange={(e) =>
                      T({
                        ...w,
                        productType: e.target.value,
                      })
                    }
                    className="input-field"
                    placeholder="e.g. Mono PERC"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest">{`Brand Name *`}</label>
                  <input
                    type="text"
                    required={true}
                    value={w.brandName}
                    onChange={(e) =>
                      T({
                        ...w,
                        brandName: e.target.value,
                      })
                    }
                    className="input-field"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest">{`Model Number *`}</label>
                  <input
                    type="text"
                    required={true}
                    value={w.modelNumber}
                    onChange={(e) =>
                      T({
                        ...w,
                        modelNumber: e.target.value,
                      })
                    }
                    className="input-field"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest">
                    HSN Code
                  </label>
                  <input
                    type="text"
                    value={w.hsnCode}
                    onChange={(e) =>
                      T({
                        ...w,
                        hsnCode: e.target.value,
                      })
                    }
                    className="input-field"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest">
                    Description
                  </label>
                  <input
                    type="text"
                    value={w.description}
                    onChange={(e) =>
                      T({
                        ...w,
                        description: e.target.value,
                      })
                    }
                    className="input-field"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest">{`Quantity *`}</label>
                  <input
                    type="number"
                    required={true}
                    min="0"
                    value={w.quantity}
                    onChange={(e) =>
                      T({
                        ...w,
                        quantity: Number(e.target.value),
                      })
                    }
                    className="input-field"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest">{`UOM *`}</label>
                  <select
                    required={true}
                    value={w.uom}
                    onChange={(e) =>
                      T({
                        ...w,
                        uom: e.target.value,
                      })
                    }
                    className="input-field"
                  >
                    <option value="Nos">Nos</option>
                    <option value="Watt">Watt</option>
                    <option value="Meter">Meter</option>
                    <option value="Kg">Kg</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest">{`Unit Price (₹) *`}</label>
                  <input
                    type="number"
                    required={true}
                    min="0"
                    value={w.price}
                    onChange={(e) =>
                      T({
                        ...w,
                        price: Number(e.target.value),
                      })
                    }
                    className="input-field"
                  />
                </div>
                <div className="col-span-2 space-y-2">
                  <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest">
                    Product Image
                  </label>
                  <div className="flex items-center gap-4">
                    {w.image ? (
                      <div className="relative group/img">
                        <img
                          src={`${API_ORIGIN}${w.image}`}
                          alt="Preview"
                          className="w-20 h-20 rounded-2xl object-cover border-2 border-slate-200"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            T({
                              ...w,
                              image: ``,
                            })
                          }
                          className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center shadow-md scale-0 group-hover/img:scale-100 transition-all"
                        >
                          <IconX className="w-3 h-3" />
                        </button>
                      </div>
                    ) : (
                      <div className="w-20 h-20 rounded-2xl bg-slate-50 border-2 border-dashed border-slate-200 flex items-center justify-center">
                        <IconImage className="w-6 h-6 text-slate-300" />
                      </div>
                    )}
                    <div className="flex-1">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={O}
                        className="hidden"
                        id="image-upload"
                      />
                      <label
                        htmlFor="image-upload"
                        className="inline-flex items-center gap-2 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl cursor-pointer text-xs font-bold transition-all"
                      >
                        <IconCamera className="w-4 h-4" />
                        {w.image ? `Change Image` : `Upload Image`}
                      </label>
                      <p className="text-[10px] font-bold text-slate-400 mt-2">{`Recommended: Square format (1:1), max 2MB.`}</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex gap-4 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => {
                    a(false);
                    s(false);
                  }}
                  className="flex-1 p-3 bg-slate-50 text-slate-600 rounded-xl font-black uppercase text-xs tracking-wider"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={m}
                  className="btn-primary flex-1 justify-center rounded-xl"
                >
                  {m ? (
                    <IconLoaderCircle className="w-5 h-5 animate-spin" />
                  ) : (
                    `Save Product`
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      {c && u && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[110] flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white w-full max-w-2xl rounded-[2rem] shadow-xl overflow-hidden my-auto">
            <div className="p-6 border-b border-slate-50 flex items-center justify-between bg-[#0050A0]/[0.01]">
              <div>
                <h2 className="text-xl font-black text-slate-900">
                  Stock Ledger
                </h2>
                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mt-0.5">
                  {u.productName}
                  {` (`}
                  {u.productId}
                  {`)`}
                </p>
              </div>
              <button
                onClick={() => l(false)}
                className="p-2 hover:bg-slate-50 rounded-lg"
              >
                <IconX className="w-5 h-5" />
              </button>
            </div>
            <div className="p-0 overflow-y-auto max-h-[60vh] custom-scrollbar">
              <table className="w-full text-left border-collapse">
                <thead className="sticky top-0 bg-slate-50/90 backdrop-blur border-b border-slate-100 z-10">
                  <tr>
                    <th className="px-6 py-3 text-[10px] font-black text-slate-500 uppercase tracking-widest">
                      Date
                    </th>
                    <th className="px-6 py-3 text-[10px] font-black text-slate-500 uppercase tracking-widest">
                      Action
                    </th>
                    <th className="px-6 py-3 text-[10px] font-black text-slate-500 uppercase tracking-widest text-right">
                      Qty Change
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {u.history?.length > 0 ? (
                    [...u.history].reverse().map((e, t) => (
                      <tr
                        key={t}
                        className="hover:bg-slate-50/50 transition-colors"
                      >
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-1.5 text-xs font-bold text-slate-600">
                            <IconClock className="w-3.5 h-3.5 text-slate-400" />
                            {new Date(e.date).toLocaleString(`en-GB`)}
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="text-xs font-black text-slate-900 uppercase tracking-tight">
                            {e.action.replace(/_/g, ` `)}
                          </div>
                          <div className="text-[10px] font-semibold text-slate-500 mt-0.5">
                            {e.remark || `No remarks`}
                          </div>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <span
                            className={`px-2.5 py-1 rounded-md text-xs font-black uppercase tracking-wider ${e.quantityChange > 0 ? `bg-emerald-50 text-emerald-600` : e.quantityChange < 0 ? `bg-red-50 text-red-600` : `bg-slate-100 text-slate-600`}`}
                          >
                            {e.quantityChange > 0 ? `+` : ``}
                            {e.quantityChange}
                          </span>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td
                        colSpan={3}
                        className="p-12 text-center text-slate-400 font-bold uppercase tracking-widest text-xs"
                      >
                        No history available.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
            <div className="p-4 border-t border-slate-100 bg-slate-50 flex justify-between items-center">
              <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">
                Current Available Stock
              </span>
              <span className="text-lg font-black text-[#0050A0]">
                {u.quantity}
                {` `}
                {u.uom}
              </span>
            </div>
          </div>
        </div>
      )}
      {g && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[110] flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-4xl rounded-[2rem] shadow-xl overflow-hidden flex flex-col max-h-[90vh]">
            <div className="p-6 border-b border-slate-50 flex items-center justify-between bg-emerald-50/30">
              <div>
                <h2 className="text-xl font-black text-slate-900 flex items-center gap-2">
                  <IconFileSpreadsheet className="w-6 h-6 text-emerald-600" />
                  {` Bulk Import Inventory`}
                </h2>
                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mt-1">
                  Upload Excel file with columns: ProductID, ProductName,
                  Category, Type, Brand, Model, Quantity, Price, UOM,
                  Description
                </p>
              </div>
              <button
                onClick={() => {
                  _(false);
                  b([]);
                }}
                className="p-2 hover:bg-slate-100 rounded-lg text-slate-400"
              >
                <IconX className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 flex-1 overflow-hidden flex flex-col gap-6">
              {y.length === 0 ? (
                <div className="flex-1 flex flex-col items-center justify-center border-2 border-dashed border-slate-200 rounded-3xl bg-slate-50 relative group hover:bg-slate-100/50 hover:border-emerald-200 transition-all p-12">
                  <input
                    type="file"
                    accept=".xlsx, .xls, .csv"
                    onChange={j}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                  />
                  <div className="w-20 h-20 bg-white rounded-2xl shadow-sm flex items-center justify-center mb-6 group-hover:scale-110 group-hover:shadow-md transition-all duration-300">
                    <IconCloudUpload className="w-10 h-10 text-emerald-500" />
                  </div>
                  <h3 className="text-lg font-black text-slate-700 mb-2">
                    Upload Inventory Data
                  </h3>
                  <p className="text-xs font-bold text-slate-500 text-center max-w-sm">
                    Drag and drop your Excel file here or click to browse.
                    Ensure it matches the required column format.
                  </p>
                  <button
                    onClick={M}
                    className="mt-6 px-4 py-2 bg-white border border-slate-200 text-slate-600 rounded-xl font-bold text-xs hover:text-emerald-600 hover:border-emerald-200 transition-all z-20"
                  >
                    Download Sample Template
                  </button>
                </div>
              ) : (
                <div className="flex-1 flex flex-col overflow-hidden">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-sm font-black text-slate-700 flex items-center gap-2">
                      <IconCircleCheckBig className="w-5 h-5 text-emerald-500" />
                      {`Previewing `}
                      {y.length}
                      {` items ready to import`}
                    </h3>
                    <button
                      onClick={() => b([])}
                      className="text-[10px] font-black text-red-500 hover:bg-red-50 px-3 py-1.5 rounded-lg uppercase tracking-wider transition-all"
                    >{`Clear & Upload New File`}</button>
                  </div>
                  <div className="flex-1 overflow-auto rounded-2xl border border-slate-100 custom-scrollbar bg-slate-50/50">
                    <table className="w-full text-left border-collapse">
                      <thead className="sticky top-0 bg-slate-100 z-10">
                        <tr>
                          <th className="px-4 py-3 text-[10px] font-black text-slate-500 uppercase tracking-widest whitespace-nowrap">
                            Product ID
                          </th>
                          <th className="px-4 py-3 text-[10px] font-black text-slate-500 uppercase tracking-widest whitespace-nowrap">
                            Name
                          </th>
                          <th className="px-4 py-3 text-[10px] font-black text-slate-500 uppercase tracking-widest whitespace-nowrap">
                            Category/Type
                          </th>
                          <th className="px-4 py-3 text-[10px] font-black text-slate-500 uppercase tracking-widest whitespace-nowrap">
                            Brand
                          </th>
                          <th className="px-4 py-3 text-[10px] font-black text-slate-500 uppercase tracking-widest whitespace-nowrap text-right">
                            Qty
                          </th>
                          <th className="px-4 py-3 text-[10px] font-black text-slate-500 uppercase tracking-widest whitespace-nowrap text-right">
                            Price
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {y.slice(0, 100).map((e, t) => (
                          <tr
                            key={t}
                            className="bg-white hover:bg-slate-50 transition-colors"
                          >
                            <td className="px-4 py-3 text-xs font-bold text-slate-600">
                              {e.productId}
                            </td>
                            <td className="px-4 py-3 text-xs font-bold text-slate-900">
                              {e.productName}
                            </td>
                            <td className="px-4 py-3 text-xs text-slate-500">
                              {e.category}
                              {` / `}
                              {e.productType}
                            </td>
                            <td className="px-4 py-3 text-xs text-slate-500">
                              {e.brandName}
                            </td>
                            <td className="px-4 py-3 text-xs font-bold text-slate-700 text-right">
                              {e.quantity}
                              {` `}
                              {e.uom}
                            </td>
                            <td className="px-4 py-3 text-xs font-bold text-slate-700 text-right">
                              {`₹`}
                              {e.price}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                    {y.length > 100 && (
                      <div className="p-4 text-center text-xs font-bold text-slate-500 bg-slate-50">
                        {`Showing first 100 of `}
                        {y.length}
                        {` items...`}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
            <div className="p-6 border-t border-slate-100 bg-slate-50 flex gap-4">
              <button
                onClick={() => {
                  _(false);
                  b([]);
                }}
                className="flex-1 py-3.5 bg-white border border-slate-200 text-slate-600 rounded-xl font-black text-xs uppercase tracking-wider hover:bg-slate-100 transition-all"
              >
                Cancel
              </button>
              <button
                onClick={N}
                disabled={y.length === 0 || x}
                className="flex-1 py-3.5 bg-emerald-600 text-white rounded-xl font-black text-xs uppercase tracking-wider hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-600/20 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {x ? (
                  <React.Fragment>
                    <IconLoaderCircle className="w-4 h-4 animate-spin" />
                    {` Processing Import...`}
                  </React.Fragment>
                ) : (
                  <React.Fragment>
                    <IconCloudUpload className="w-4 h-4" />
                    {` Import `}
                    {y.length}
                    {` Items`}
                  </React.Fragment>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
export { Inventory };
