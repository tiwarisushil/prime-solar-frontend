import React from "react";
import { brandLogoUrl } from "../vendor/runtime.js";
const EstimationPrint = (0, React.forwardRef)(
  ({ estimation: estimation }, t) => {
    if (!estimation) return null;
    let n = estimation.items.reduce((e, t) => e + t.quantity * t.price, 0),
      r = new Date(estimation.createdAt).toLocaleDateString(`en-GB`, {
        day: `2-digit`,
        month: `2-digit`,
        year: `numeric`,
      });
    return (
      <div
        ref={t}
        className="bg-[#ffffff] p-12 w-[800px] text-[#1e293b] font-sans mx-auto"
        style={{
          minHeight: `1056px`,
        }}
      >
        <div className="flex justify-between items-start mb-16">
          <div>
            <h1 className="text-5xl font-black text-[#1e293b] tracking-tight mb-6">
              ESTIMATE
            </h1>
            <p>PRIME SOLAR</p>
            <p>{`Plot #332 & 333, Lane :12, Panchseel Enclave, HT Road, Kompally – 500100`}</p>
            <p>Ph: 8978062233, 9985826226</p>
            <p>{`Email: prime.solar26226@gmail.com`}</p>
          </div>
          <div className="w-24 h-24 rounded-xl flex items-center justify-center overflow-hidden border border-slate-100">
            <img
              src={brandLogoUrl}
              alt="Prime Solar"
              className="w-full h-full object-contain"
            />
          </div>
        </div>
        <div className="flex justify-between mb-12 text-sm">
          <div className="flex gap-16">
            <div>
              <h3 className="font-bold text-[#0050A0] uppercase mb-2 tracking-widest">
                Bill To
              </h3>
              <div className="font-medium space-y-1">
                <p>{estimation.customerName}</p>
                <p className="text-[#64748b]">Contact: Available on file</p>
              </div>
            </div>
            <div>
              <h3 className="font-bold text-[#0050A0] uppercase mb-2 tracking-widest">
                Ship To
              </h3>
              <div className="font-medium space-y-1">
                <p>{estimation.customerName}</p>
                <p className="text-[#64748b]">Same as billing</p>
              </div>
            </div>
          </div>
          <div className="w-64">
            <div className="flex justify-between mb-2">
              <span className="font-bold text-[#0050A0] uppercase tracking-widest">{`Estimate #`}</span>
              <span className="font-medium">
                {estimation._id?.slice(-6).toUpperCase() || `EST-001`}
              </span>
            </div>
            <div className="flex justify-between mb-2">
              <span className="font-bold text-[#0050A0] uppercase tracking-widest">
                Estimate Date
              </span>
              <span className="font-medium">{r}</span>
            </div>
            <div className="flex justify-between">
              <span className="font-bold text-[#0050A0] uppercase tracking-widest">{`P.O.#`}</span>
              <span className="font-medium">N/A</span>
            </div>
          </div>
        </div>
        <div className="mb-12">
          <div className="grid grid-cols-12 gap-4 border-t-2 border-b-2 border-[#E07000] py-3 mb-4">
            <div className="col-span-2 font-bold text-[#0050A0] uppercase tracking-widest text-center">
              QTY
            </div>
            <div className="col-span-6 font-bold text-[#0050A0] uppercase tracking-widest">
              DESCRIPTION
            </div>
            <div className="col-span-2 font-bold text-[#0050A0] uppercase tracking-widest text-right">
              UNIT PRICE
            </div>
            <div className="col-span-2 font-bold text-[#0050A0] uppercase tracking-widest text-right">
              AMOUNT
            </div>
          </div>
          <div className="space-y-4">
            {estimation.items.map((e, t) => (
              <div
                key={t}
                className="grid grid-cols-12 gap-4 text-sm font-medium"
              >
                <div className="col-span-2 text-center">{e.quantity}</div>
                <div className="col-span-6">{e.name}</div>
                <div className="col-span-2 text-right">
                  {`₹`}
                  {e.price.toFixed(2)}
                </div>
                <div className="col-span-2 text-right">
                  {`₹`}
                  {(e.quantity * e.price).toFixed(2)}
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="flex justify-between items-end mb-16">
          <div className="w-1/2" />
          <div className="w-64">
            <div className="flex justify-between mb-3 text-sm">
              <span className="font-medium">Subtotal</span>
              <span className="font-medium">
                {`₹`}
                {n.toFixed(2)}
              </span>
            </div>
            <div className="flex justify-between mb-4 text-sm">
              <span className="font-medium">{`Sales Tax 0%`}</span>
              <span className="font-medium">{`₹0.00`}</span>
            </div>
            <div className="flex justify-between items-center py-2 border-t-2 border-[#f3f4f6] mb-8">
              <span className="font-bold text-xl text-[#0050A0] uppercase tracking-widest">
                Total
              </span>
              <span className="font-bold text-xl">
                {`₹`}
                {n.toFixed(2)}
              </span>
            </div>
            <div className="mt-12 text-center">
              <div className="font-[cursive] text-4xl mb-2 text-[#1e293b] -rotate-3">
                PRIME SOLAR
              </div>
            </div>
          </div>
        </div>
        <div className="flex justify-between items-end mt-auto pt-16">
          <div>
            <div className="font-[cursive] text-6xl text-[#1e293b] opacity-90 mb-4">
              Thank you
            </div>
            <p className="text-xs font-black text-[#E07000] uppercase tracking-widest bg-[#E07000]/10 px-4 py-2 rounded-lg inline-block">
              Thank you for choosing PRIME SOLAR!
            </p>
          </div>
          <div className="w-72 border-l-2 border-[#E07000] pl-4 space-y-4">
            <h4 className="font-bold text-[#E07000] uppercase tracking-widest text-sm">{`Terms & Conditions`}</h4>
            <div className="text-xs space-y-2 font-medium text-[#334155]">
              <p>Payment is due within 15 days</p>
              <p>Please make checks payable to: MEESALA HARISH</p>
            </div>
          </div>
        </div>
      </div>
    );
  },
);
export { EstimationPrint };
