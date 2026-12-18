import React from "react";
import { useAuth } from "./Auth.jsx";
import {
  useNavigate,
  IconShieldCheck,
  toast,
  IconMail,
  IconLock,
  IconEyeOff,
  IconEye,
  IconLoaderCircle,
  IconArrowRight,
  IconZap,
} from "../vendor/runtime.js";
import { BrandLogo } from "./BrandLogo.jsx";
const Login = () => {
  let [email, setEmail] = React.useState(``),
    [password, setPassword] = React.useState(``),
    [showPassword, setShowPassword] = React.useState(false),
    [submitting, setSubmitting] = React.useState(false),
    [errorMessage, setErrorMessage] = React.useState(``),
    { login: login } = useAuth(),
    navigate = useNavigate();
  return (
    <div className="min-h-screen bg-[#f7f7f7] flex items-center justify-center p-4 lg:p-8 font-sans">
      <div className="fixed top-0 left-0 w-full h-1 bg-gradient-to-r from-[#0050A0] via-[#E07000] to-[#0050A0]" />
      <div className="w-full max-w-[1100px] bg-white rounded-[2.5rem] shadow-2xl shadow-slate-200/50 flex flex-col lg:flex-row overflow-hidden border border-slate-100 animate-in fade-in zoom-in-95 duration-700">
        <div className="hidden lg:flex lg:w-[54%] bg-[#f7f7f7] px-12 py-14 flex-col justify-between relative overflow-hidden">
          <div className="relative z-10">
            <BrandLogo className="w-full" />
            <h1 className="text-5xl font-black text-slate-900 mt-10 tracking-tight leading-tight">
              {`Clean Energy.  `}
              <span className="text-[#E07000]">Brighter Future.</span>
            </h1>
            <p className="text-slate-500 text-lg mt-5 font-medium max-w-sm leading-relaxed">
              Access the workspace to manage your solar projects.
            </p>
          </div>
        </div>
        <div className="flex-1 p-8 lg:p-16 flex flex-col justify-center bg-white">
          <div className="lg:hidden flex justify-center mb-8">
            <BrandLogo className="w-full max-w-sm" />
          </div>
          <div className="max-w-md mx-auto w-full">
            <div className="mb-10 text-center lg:text-left">
              <h2 className="text-3xl font-black text-slate-900 tracking-tight">
                Welcome Back
              </h2>
              <p className="text-slate-500 font-medium mt-2">
                Please enter your details to sign in
              </p>
            </div>
            {errorMessage && (
              <div className="mb-8 p-4 bg-red-50 border border-red-100 rounded-2xl flex items-center gap-3 animate-in slide-in-from-top-2">
                <div className="w-8 h-8 rounded-full bg-red-500 flex items-center justify-center shrink-0">
                  <IconShieldCheck className="w-4 h-4 text-white" />
                </div>
                <p className="text-xs font-bold text-red-600 uppercase tracking-wide">
                  {errorMessage}
                </p>
              </div>
            )}
            <form
              onSubmit={async (t) => {
                t.preventDefault();
                let r = toast.loading(`Authenticating security pin...`);
                setSubmitting(true);
                setErrorMessage(``);
                let i = await login(email, password);
                i.success
                  ? (toast.success(
                      `Welcome back, ` +
                        (i.user?.name?.split(` `)[0] || `User`),
                      {
                        id: r,
                      },
                    ),
                    navigate(`/dashboard/stats`))
                  : (setErrorMessage(i.message),
                    toast.error(i.message, {
                      id: r,
                    }),
                    setSubmitting(false));
              }}
              className="space-y-6"
            >
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1 flex items-center gap-2">
                  <IconMail className="w-3 h-3" />
                  {` Email Address`}
                </label>
                <div className="relative group">
                  <input
                    type="email"
                    required={true}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@company.com"
                    className="w-full px-6 py-4 bg-blue-50 border-2 border-transparent rounded-2xl outline-none focus:bg-white focus:border-[#0050A0] transition-all font-medium text-slate-900 group-hover:bg-blue-100/50"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between px-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                    <IconLock className="w-3 h-3" />
                    {` Security Pin`}
                  </label>
                </div>
                <div className="relative group">
                  <input
                    type={showPassword ? `text` : `password`}
                    required={true}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full px-6 py-4 bg-blue-50 border-2 border-transparent rounded-2xl outline-none focus:bg-white focus:border-[#0050A0] transition-all font-medium text-slate-900 group-hover:bg-blue-100/50 pr-14"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 p-2 text-slate-400 hover:text-[#0050A0] transition-colors"
                  >
                    {showPassword ? (
                      <IconEyeOff className="w-5 h-5" />
                    ) : (
                      <IconEye className="w-5 h-5" />
                    )}
                  </button>
                </div>
              </div>
              <div className="pt-4">
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full bg-[#0050A0] text-white py-5 justify-center rounded-[1.25rem] text-sm font-bold flex items-center gap-3 shadow-xl shadow-[#0050A0]/20 group active:scale-95 transition-all"
                >
                  {submitting ? (
                    <IconLoaderCircle className="w-5 h-5 animate-spin" />
                  ) : (
                    <React.Fragment>
                      Secure Access
                      <IconArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                    </React.Fragment>
                  )}
                </button>
              </div>
            </form>
            <div className="mt-12 flex items-center justify-center gap-6 opacity-40">
              <div className="flex items-center gap-2">
                <IconShieldCheck className="w-4 h-4" />
                <span className="text-[9px] font-bold uppercase tracking-widest text-slate-600">
                  SSL Encrypted
                </span>
              </div>
              <div className="flex items-center gap-2">
                <IconZap className="w-4 h-4" />
                <span className="text-[9px] font-bold uppercase tracking-widest text-slate-600">
                  Fast Sync
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export { Login };
