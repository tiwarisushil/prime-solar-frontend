import React from "react";
import { IconChevronDown, IconSearch, IconX } from "../vendor/runtime.js";
const SearchSelect = ({
  options: e = [],
  value: t = ``,
  onChange: onChange,
  placeholder: r = `Select...`,
  searchPlaceholder: i = `Search...`,
  required: a = false,
}) => {
  let [o, s] = React.useState(false),
    [c, l] = React.useState(``),
    u = React.useRef(null);
  React.useEffect(() => {
    let e = (e) => {
      u.current && !u.current.contains(e.target) && s(false);
    };
    document.addEventListener(`mousedown`, e);
    return () => document.removeEventListener(`mousedown`, e);
  }, []);
  let d = e.filter((e) => e.label.toLowerCase().includes(c.toLowerCase())),
    f = e.find((e) => e.value === t),
    p = (e) => {
      onChange(e);
      s(false);
      l(``);
    };
  return (
    <div className="relative w-full" ref={u}>
      <div
        onClick={() => s(!o)}
        className={`w-full px-6 py-4.5 bg-slate-50 border-2 ${o ? `border-[#0050A0] bg-white` : `border-transparent`} rounded-[1.5rem] outline-none font-bold text-slate-900 transition-all flex items-center justify-between cursor-pointer`}
      >
        <span className={f ? `text-slate-900` : `text-slate-400 font-bold`}>
          {f ? f.label : r}
        </span>
        <IconChevronDown
          className={`w-5 h-5 text-slate-400 transition-transform duration-300 ${o ? `rotate-180 text-[#0050A0]` : ``}`}
        />
      </div>
      <input
        type="text"
        required={a}
        value={t}
        onChange={() => {}}
        tabIndex={-1}
        className="absolute bottom-0 left-1/2 w-0 h-0 opacity-0 pointer-events-none"
      />
      {o && (
        <div className="absolute left-0 right-0 mt-2 bg-white rounded-[1.5rem] shadow-2xl border border-slate-100 z-[999] overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
          <div className="p-3 border-b border-slate-50 relative flex items-center">
            <IconSearch className="absolute left-6 w-4 h-4 text-slate-400" />
            <input
              type="text"
              autoFocus={true}
              placeholder={i}
              value={c}
              onChange={(e) => l(e.target.value)}
              className="w-full pl-10 pr-10 py-3 bg-slate-50 border border-slate-100 rounded-xl text-sm font-bold text-slate-800 outline-none focus:bg-white focus:border-[#0050A0] transition-all"
            />
            {c && (
              <button
                type="button"
                onClick={() => l(``)}
                className="absolute right-6 p-1 text-slate-400 hover:text-slate-600 rounded-full"
              >
                <IconX className="w-4 h-4" />
              </button>
            )}
          </div>
          <div className="max-h-60 overflow-y-auto py-1">
            {d.length > 0 ? (
              d.map((e) => {
                let n = e.value === t;
                return (
                  <div
                    key={e.value}
                    onClick={() => p(e.value)}
                    className={`px-6 py-3.5 text-sm font-bold cursor-pointer transition-all ${n ? `bg-[#0050A0]/10 text-[#0050A0]` : `text-slate-700 hover:bg-slate-50 hover:text-[#0050A0]`}`}
                  >
                    {e.label}
                  </div>
                );
              })
            ) : (
              <div className="px-6 py-4 text-xs font-bold text-slate-400 text-center uppercase tracking-widest">
                No matching results
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
export { SearchSelect };
