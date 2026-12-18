import { useNavigate, IconArrowLeft } from "../vendor/runtime.js";
import React from "react";
const Referral = () => {
  let navigate = useNavigate();
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center py-6 px-4 font-sans">
      <div className="max-w-3xl w-full">
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={() => navigate(-1)}
            className="p-3 bg-white border border-slate-200 rounded-2xl shadow-sm hover:bg-slate-50 text-slate-500 transition-all"
          >
            <IconArrowLeft className="w-6 h-6" />
          </button>
          <div className="text-right">
            <h1 className="text-xl font-black text-slate-900 tracking-tight">
              Referral Lead Form
            </h1>
            <p className="text-slate-500 text-xs font-semibold">
              Powered by Prime Solar
            </p>
          </div>
        </div>
        <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden w-full flex justify-center pb-8 pt-4">
          <iframe
            src="https://docs.google.com/forms/d/e/1FAIpQLSePMU0wYxzDg62jYTosH2V30TQ8RcDkUYJbWunW_GTBshOkrA/viewform?embedded=true"
            width="100%"
            height="1100"
            frameBorder="0"
            marginHeight="0"
            marginWidth="0"
            className="max-w-2xl"
          >{`Loading…`}</iframe>
        </div>
      </div>
    </div>
  );
};
export { Referral };
