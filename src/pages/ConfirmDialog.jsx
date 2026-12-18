import React from "react";
import {
  IconCircleQuestionMark,
  IconCircleAlert,
  IconCircleCheck,
} from "../vendor/runtime.js";
const ConfirmDialog = ({
  isOpen: isOpen,
  onClose: onClose,
  onConfirm: onConfirm,
  title: title,
  message: message,
  type: a = `confirm`,
  confirmText: o = `Confirm`,
  cancelText: s = `Cancel`,
  isLoading: c = false,
}) =>
  isOpen ? (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300">
      <div className="bg-white w-full max-w-md rounded-[2.5rem] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300 border border-white/20">
        <div className="p-8 flex flex-col items-center text-center">
          <div className="w-24 h-24 rounded-[2rem] bg-slate-50 flex items-center justify-center mb-6 border border-slate-100 shadow-inner">
            {
              {
                confirm: (
                  <IconCircleQuestionMark className="w-12 h-12 text-[#0050A0]" />
                ),
                danger: <IconCircleAlert className="w-12 h-12 text-red-500" />,
                success: (
                  <IconCircleCheck className="w-12 h-12 text-emerald-500" />
                ),
              }[a]
            }
          </div>
          <h3 className="text-2xl font-black text-slate-900 tracking-tight mb-3">
            {title}
          </h3>
          <p className="text-slate-500 font-bold text-sm leading-relaxed mb-10 px-4">
            {message}
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-3 w-full">
            <button
              onClick={onClose}
              disabled={c}
              className="w-full py-4 px-6 rounded-2xl bg-slate-50 text-slate-600 font-black text-xs uppercase tracking-[0.2em] hover:bg-slate-100 transition-all active:scale-95 border border-slate-100 disabled:opacity-50"
            >
              {s}
            </button>
            <button
              onClick={async () => {
                onConfirm.constructor.name === `AsyncFunction` ||
                onConfirm().toString().includes(`Promise`)
                  ? await onConfirm()
                  : onConfirm();
                onClose();
              }}
              disabled={c}
              className={`w-full py-4 px-6 flex items-center justify-center gap-2 rounded-2xl text-white font-black text-xs uppercase tracking-[0.2em] transition-all active:scale-95 shadow-xl disabled:opacity-50 ${
                {
                  confirm: `bg-[#0050A0] hover:bg-[#003B78] shadow-[#0050A0]/20`,
                  danger: `bg-red-500 hover:bg-red-600 shadow-red-500/20`,
                  success: `bg-emerald-500 hover:bg-emerald-600 shadow-emerald-500/20`,
                }[a]
              }`}
            >
              {c ? (
                <svg
                  className="animate-spin h-4 w-4 text-white"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  />
                </svg>
              ) : (
                o
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  ) : null;
export { ConfirmDialog };
