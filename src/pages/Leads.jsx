import React from "react";
import { useAuth } from "./Auth.jsx";
import {
  useNavigate,
  axios,
  toast,
  ud,
  IconArrowUpDown,
  IconLoaderCircle,
  IconDownload,
  IconPlus,
  IconSearch,
  IconUser,
  IconFunnel,
  IconRotateCcw,
  dd,
  IconCalendar,
  IconPhone,
  IconEye,
  IconMail,
  IconMapPin,
  IconZap,
  ld,
  IconRotateCcwClock,
  IconSquarePen,
  IconChevronLeft,
  IconChevronRight,
  IconX,
  IconCamera,
  IconFileText,
  IconSmartphone,
  IconBriefcase,
  IconTarget,
  IconCreditCard,
} from "../vendor/runtime.js";
import { SearchSelect } from "./SearchSelect.jsx";
import { API_ORIGIN } from "../config.js";
const Leads = () => {
  let [leads, setLeads] = React.useState([]),
    [staff, setStaff] = React.useState([]),
    [loading, setLoading] = React.useState(true),
    [o, s] = React.useState(false),
    [c, l] = React.useState(false),
    [u, d] = React.useState(false),
    [f, p] = React.useState(false),
    [leadForm, setLeadForm] = React.useState({
      date: ``,
      time: ``,
      remarks: ``,
    }),
    [g, _] = React.useState(false),
    y = React.useRef(null),
    [b, x] = React.useState(null),
    [S, C] = React.useState(``),
    [w, T] = React.useState(``),
    [E, D] = React.useState(``),
    [O, k] = React.useState(``),
    [A, j] = React.useState(``),
    [M, N] = React.useState(``),
    [P, F] = React.useState(``),
    [I, ee] = React.useState(``),
    [L, R] = React.useState(new Set()),
    [z, B] = React.useState({
      status: `All`,
      assignment: `All`,
      monthlyBill: `All`,
      source: `All`,
      fromDate: ``,
      toDate: ``,
    }),
    [te, ne] = React.useState({
      key: `createdAt`,
      direction: `desc`,
    }),
    [V, re] = React.useState(1),
    { user: user } = useAuth(),
    navigate = useNavigate(),
    [H, oe] = React.useState(`project`),
    [U, W] = React.useState({
      name: ``,
      email: ``,
      consumerNumber: ``,
      phone: ``,
      address: ``,
      solarCapacity: ``,
      monthlyBill: `Below 1800 rs`,
      roofType: `RCC`,
      propertyType: `Residential`,
      assignedTo: ``,
      quotationAmount: ``,
      technicalRemarks: ``,
      companyName: ``,
      companyAddress: ``,
      gstNumber: ``,
      personalInfo: {
        profileImage: ``,
        additionalImages: [],
        alternatePhone: ``,
        whatsappNumber: ``,
        gender: `Male`,
        occupation: ``,
        dob: ``,
        aadhaarNumber: ``,
        panNumber: ``,
      },
      source: `Direct`,
      referredByStaff: ``,
      referredByCustomer: ``,
      paymentMode: `Direct`,
    }),
    [se, ce] = React.useState(false),
    [le, G] = React.useState([]),
    ue = React.useRef(null),
    de = async () => {
      try {
        let e = {
            headers: {
              Authorization: `Bearer ${user.token}`,
            },
          },
          [n, i] = await Promise.all([
            axios.get(`${API_ORIGIN}/api/leads`, e),
            user.role === `admin`
              ? axios.get(`${API_ORIGIN}/api/staff`, e)
              : Promise.resolve({
                  data: [],
                }),
          ]);
        setLeads(n.data);
        setStaff(i.data);
        G(n.data);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
  React.useEffect(() => {
    de();
    let e = (e) => {
      y.current && !y.current.contains(e.target) && _(false);
    };
    document.addEventListener(`mousedown`, e);
    return () => document.removeEventListener(`mousedown`, e);
  }, []);
  let fe = (e, t) => {
      x(e);
      C(t);
      T(``);
      D(``);
      k(``);
      j(``);
      N(``);
      l(true);
    },
    pe = async () => {
      let e =
        [
          `Call Later`,
          `Call Back/DNP/Call Later`,
          `Meeting Schedule`,
          `Meeting Schedule / Follow Up`,
          `Follow up Call`,
          `Meeting Postpone`,
        ].includes(S) ||
        (S === `Contact attempt` &&
          [`Follow up`, `Call later`, `Call back`].includes(w)) ||
        (S === `Meeting path` && w === `Meeting scheduled`);
      if (e && (!O || !A))
        return toast.error(`Please select both date and time for scheduling`);
      if (S === `Lead Lost` && !M)
        return toast.error(`Please select a reason for losing the lead`);
      if (ud[S] && !w) return toast.error(`Please select a sub-status option`);
      let t = toast.loading(`Updating lead status...`);
      ce(true);
      try {
        let n = {
            headers: {
              Authorization: `Bearer ${user.token}`,
            },
          },
          r = {
            status: S,
            subStatus: w,
            comment: E,
            leadLostReason: S === `Lead Lost` ? M : void 0,
          };
        e &&
          ((r.followUpDate = new Date(`${O}T${A}`)),
          (r.followUpRemarks = E),
          (r.followUpStatus = `Pending`));
        await axios.patch(`${API_ORIGIN}/api/leads/${b._id}`, r, n);
        toast.success(`Status Updated Successfully`, {
          id: t,
        });
        l(false);
        de();
      } catch (e) {
        let n = e.response?.data?.message || e.message;
        toast.error(`Update Failed: ` + n, {
          id: t,
        });
      } finally {
        ce(false);
      }
    },
    me = async () => {
      if (!leadForm.date || !leadForm.time)
        return toast.error(`Please select both date and time`);
      let e = toast.loading(`Scheduling follow-up...`);
      ce(true);
      try {
        let t = new Date(`${leadForm.date}T${leadForm.time}`),
          n = {
            headers: {
              Authorization: `Bearer ${user.token}`,
            },
          };
        await axios.patch(
          `${API_ORIGIN}/api/leads/${b._id}`,
          {
            followUpDate: t,
            followUpRemarks: leadForm.remarks,
            followUpStatus: `Pending`,
            status: `Follow up Call`,
            comment: `Follow‑up call scheduled for ${new Date(t).toLocaleString()}`,
          },
          n,
        );
        toast.success(`Follow-up Scheduled!`, {
          id: e,
        });
        p(false);
        de();
      } catch (t) {
        toast.error(
          `Scheduling Failed: ` + (t.response?.data?.message || t.message),
          {
            id: e,
          },
        );
      } finally {
        ce(false);
      }
    },
    he = async (e) => {
      e.preventDefault();
      let t = toast.loading(
        u ? `Updating lead profile...` : `Creating new lead...`,
      );
      ce(true);
      try {
        let e = {
          headers: {
            Authorization: `Bearer ${user.token}`,
          },
        };
        if (u) {
          let n = {
            ...U,
            personalInfo: {
              ...U.personalInfo,
              additionalImages: (U.personalInfo?.additionalImages || []).map(
                (e) =>
                  e && typeof e == `object` && e.stored
                    ? {
                        name: e.name,
                        type: e.type,
                      }
                    : e,
              ),
            },
          };
          await axios.patch(`${API_ORIGIN}/api/leads/${b._id}`, n, e);
          toast.success(`Lead Profile Updated`, {
            id: t,
          });
          d(false);
        } else
          (await axios.post(`${API_ORIGIN}/api/leads`, U, e),
            toast.success(`New Lead Created`, {
              id: t,
            }),
            s(false));
        ge();
        de();
      } catch (e) {
        let n = e.response?.data?.message || e.message;
        toast.error(`Operation Failed: ` + n, {
          id: t,
        });
      } finally {
        ce(false);
      }
    },
    ge = () => {
      W({
        name: ``,
        email: ``,
        consumerNumber: ``,
        phone: ``,
        address: ``,
        solarCapacity: ``,
        monthlyBill: `Below 1800 rs`,
        roofType: `RCC`,
        propertyType: `Residential`,
        assignedTo: ``,
        quotationAmount: ``,
        technicalRemarks: ``,
        companyName: ``,
        companyAddress: ``,
        gstNumber: ``,
        personalInfo: {
          profileImage: ``,
          additionalImages: [],
          alternatePhone: ``,
          whatsappNumber: ``,
          gender: `Male`,
          occupation: ``,
          dob: ``,
          aadhaarNumber: ``,
          panNumber: ``,
        },
        source: `Direct`,
        referredByStaff: ``,
        referredByCustomer: ``,
        paymentMode: `Direct`,
      });
      x(null);
      ue.current = null;
      oe(`project`);
    },
    _e = async (e) => {
      try {
        let t = {
          headers: {
            Authorization: `Bearer ${user.token}`,
          },
        };
        await axios.post(`${API_ORIGIN}/api/leads/${e}/log-view-phone`, {}, t);
        R((t) => new Set(t).add(e));
        toast.success(`Contact number revealed`, {
          id: `reveal`,
        });
      } catch {
        toast.error(`Failed to reveal number`);
      }
    },
    ve = (e) => {
      let t = e.target.files[0];
      if (t) {
        if (t.size > 2097152)
          return toast.error(`Image size should be less than 2MB`);
        let e = new FileReader();
        e.onloadend = () => {
          W({
            ...U,
            personalInfo: {
              ...U.personalInfo,
              profileImage: e.result,
            },
          });
        };
        e.readAsDataURL(t);
      }
    },
    ye = (e) => {
      Array.from(e.target.files).forEach((e) => {
        if (e.size > 10485760)
          return toast.error(`${e.name} is larger than 10MB`);
        let t = new FileReader();
        t.onloadend = () => {
          let n = {
            url: t.result,
            name: e.name,
            type:
              e.type ||
              (e.name.toLowerCase().endsWith(`.pdf`)
                ? `application/pdf`
                : `application/octet-stream`),
          };
          W((e) => ({
            ...e,
            personalInfo: {
              ...e.personalInfo,
              additionalImages: [
                ...(e.personalInfo?.additionalImages || []),
                n,
              ],
            },
          }));
        };
        t.readAsDataURL(e);
      });
    },
    be = (e) => {
      let t = [...(U.personalInfo?.additionalImages || [])];
      t.splice(e, 1);
      W({
        ...U,
        personalInfo: {
          ...U.personalInfo,
          additionalImages: t,
        },
      });
    },
    xe = async (e) => {
      try {
        let t = {
            headers: {
              Authorization: `Bearer ${user.token}`,
            },
          },
          { data: data } = await axios.get(`${API_ORIGIN}/api/leads/${e}`, t);
        if (ue.current !== e) return;
        let r = (data.personalInfo?.additionalImages || []).filter(
          (e) => e && typeof e == `object`,
        );
        W((e) => ({
          ...e,
          personalInfo: {
            ...e.personalInfo,
            additionalImages: (e.personalInfo?.additionalImages || []).map(
              (e) => {
                if (!e || typeof e != `object` || !e.stored || e.url) return e;
                let t = r.findIndex(
                  (t) => t.name === e.name && (t.type || ``) === (e.type || ``),
                );
                if (t === -1) return e;
                let [n] = r.splice(t, 1);
                return {
                  ...e,
                  url: n.url,
                };
              },
            ),
          },
        }));
      } catch (e) {
        console.error(e);
      }
    },
    Se = (e) => {
      let t = (e.personalInfo?.additionalImages || []).map((e) =>
        e && typeof e == `object`
          ? {
              ...e,
              stored: true,
            }
          : e,
      );
      ue.current = e._id;
      t.some((e) => e && typeof e == `object` && !e.url) && xe(e._id);
      x(e);
      W({
        name: e.name,
        email: e.email || ``,
        consumerNumber: e.consumerNumber || ``,
        phone: e.phone,
        address: e.address,
        monthlyBill: e.monthlyBill || `Below 1800 rs`,
        solarCapacity: e.solarCapacity || ``,
        roofType: e.roofType || `RCC`,
        propertyType: e.propertyType || `Residential`,
        assignedTo: e.assignedTo?._id || ``,
        quotationAmount: e.quotationAmount || ``,
        technicalRemarks: e.technicalRemarks || ``,
        companyName: e.companyName || ``,
        companyAddress: e.companyAddress || ``,
        gstNumber: e.gstNumber || ``,
        personalInfo: {
          profileImage: e.personalInfo?.profileImage || ``,
          additionalImages: t,
          alternatePhone: e.personalInfo?.alternatePhone || ``,
          whatsappNumber: e.personalInfo?.whatsappNumber || ``,
          gender: e.personalInfo?.gender || `Male`,
          occupation: e.personalInfo?.occupation || ``,
          dob: e.personalInfo?.dob
            ? new Date(e.personalInfo.dob).toISOString().split(`T`)[0]
            : ``,
          aadhaarNumber: e.personalInfo?.aadhaarNumber || ``,
          panNumber: e.personalInfo?.panNumber || ``,
        },
        source: e.source || `Direct`,
        referredByStaff: e.referredByStaff?._id || ``,
        referredByCustomer: e.referredByCustomer?._id || ``,
        paymentMode: e.paymentMode || `Direct`,
      });
      d(true);
    },
    Ce = leads.filter((e) => {
      let t =
          e.name.toLowerCase().includes(P.toLowerCase()) || e.phone.includes(P),
        n =
          !I ||
          (e.assignedTo?.name &&
            e.assignedTo.name.toLowerCase().includes(I.toLowerCase())),
        r = z.status === `All` || e.status === z.status,
        i = z.monthlyBill === `All` || e.monthlyBill === z.monthlyBill,
        a =
          z.source === `All`
            ? true
            : z.source === `Digital`
              ? [
                  `digital`,
                  `facebook`,
                  `instagram`,
                  `google`,
                  `website`,
                  `fb`,
                ].some((t) => (e.source || ``).toLowerCase().includes(t))
              : e.source === z.source,
        o =
          z.assignment === `All`
            ? true
            : z.assignment === `Assigned`
              ? !!e.assignedTo
              : !e.assignedTo,
        s = true;
      if (z.fromDate || z.toDate) {
        let t = new Date(e.createdAt);
        if ((z.fromDate && t < new Date(z.fromDate) && (s = false), z.toDate)) {
          let e = new Date(z.toDate);
          e.setHours(23, 59, 59, 999);
          t > e && (s = false);
        }
      }
      return t && n && r && i && o && s && a;
    }),
    we = (e) => {
      let t = `asc`;
      te.key === e && te.direction === `asc` && (t = `desc`);
      ne({
        key: e,
        direction: t,
      });
    },
    Te = [...Ce].sort((e, t) => {
      if (!te.key) return 0;
      let n, r;
      switch (te.key) {
        case `name`:
          n = (e.name || ``).toLowerCase();
          r = (t.name || ``).toLowerCase();
          break;
        case `contact`:
          n = (e.phone || ``).toLowerCase();
          r = (t.phone || ``).toLowerCase();
          break;
        case `ebill`:
          n = e.monthlyBill || ``;
          r = t.monthlyBill || ``;
          break;
        case `capacity`:
          n = parseFloat(e.solarCapacity) || 0;
          r = parseFloat(t.solarCapacity) || 0;
          break;
        case `quotation`:
          n = parseFloat(e.quotationAmount) || 0;
          r = parseFloat(t.quotationAmount) || 0;
          break;
        case `assignedTo`:
          n = (e.assignedTo?.name || ``).toLowerCase();
          r = (t.assignedTo?.name || ``).toLowerCase();
          break;
        case `source`:
          n = (e.source || ``).toLowerCase();
          r = (t.source || ``).toLowerCase();
          break;
        case `status`:
          n = (e.status || ``).toLowerCase();
          r = (t.status || ``).toLowerCase();
          break;
        default:
          n = new Date(e.createdAt).getTime();
          r = new Date(t.createdAt).getTime();
      }
      return n < r
        ? te.direction === `asc`
          ? -1
          : 1
        : n > r
          ? te.direction === `asc`
            ? 1
            : -1
          : 0;
    }),
    Ee = Math.ceil(Te.length / 50),
    De = V * 50,
    Oe = De - 50,
    ke = Te.slice(Oe, De),
    Ae =
      (z.status === `All` ? 0 : 1) +
      (z.assignment === `All` ? 0 : 1) +
      (z.monthlyBill === `All` ? 0 : 1) +
      +!!z.fromDate +
      +!!z.toDate,
    je = () => {
      let e = [
          [
            `Lead ID`,
            `Lead Name`,
            `Phone`,
            `Address`,
            `Capacity (kW)`,
            `Quotation Amount`,
            `Assigned To`,
            `Source`,
            `Status`,
            `Created At`,
          ].join(`,`),
          ...Ce.map((e) =>
            [
              `"${e.leadId || e._id.slice(-6).toUpperCase()}"`,
              `"${e.name || ``}"`,
              `"${e.phone || ``}"`,
              `"${(e.address || ``).replace(/"/g, `""`)}"`,
              `"${e.solarCapacity || ``}"`,
              `"${e.quotationAmount || ``}"`,
              `"${e.assignedTo?.name || `NONE`}"`,
              `"${e.source || `Direct`}"`,
              `"${e.status || ``}"`,
              `"${new Date(e.createdAt).toLocaleDateString()}"`,
            ].join(`,`),
          ),
        ].join(`
`),
        t = new Blob([e], {
          type: `text/csv;charset=utf-8;`,
        }),
        n = document.createElement(`a`);
      if (n.download !== void 0) {
        let e = URL.createObjectURL(t);
        n.setAttribute(`href`, e);
        n.setAttribute(`download`, `leads_export.csv`);
        n.style.visibility = `hidden`;
        document.body.appendChild(n);
        n.click();
        document.body.removeChild(n);
      }
    },
    Me = (e) => (
      <IconArrowUpDown
        className={`w-3 h-3 inline-block ml-1 ${te.key === e ? `text-[#0050A0]` : `text-slate-300 opacity-50`}`}
      />
    );
  return loading ? (
    <div className="flex flex-col items-center justify-center h-64 gap-4">
      <IconLoaderCircle className="w-8 h-8 text-[#0050A0] animate-spin" />
      <p className="text-xs font-bold text-slate-600 uppercase tracking-widest">
        Loading Leads...
      </p>
    </div>
  ) : (
    <div className="space-y-6 animate-in fade-in duration-500 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">
            Leads Pipeline
          </h1>
          <p className="text-slate-600 text-sm font-bold tracking-tight">
            Manage and track your customer journey
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={je}
            className="btn-secondary flex items-center gap-2 bg-white text-slate-700 border border-slate-200 hover:bg-slate-50 shadow-sm"
          >
            <IconDownload className="w-4 h-4" />
            <span className="hidden sm:inline">Download Leads</span>
          </button>
          <button
            onClick={() => {
              ge();
              s(true);
            }}
            className="btn-secondary"
          >
            <IconPlus className="w-5 h-5" />
            Add New Lead
          </button>
        </div>
      </div>
      <div className="glass-card p-4 flex flex-col md:flex-row items-center gap-4">
        <div className="relative flex-1 w-full">
          <IconSearch className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
          <input
            type="text"
            placeholder="Search leads by name or contact number..."
            value={P}
            onChange={(e) => {
              F(e.target.value);
              re(1);
            }}
            className="input-field pl-10"
          />
        </div>
        <div className="relative flex-1 w-full">
          <IconUser className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
          <input
            type="text"
            placeholder="Search by consultant name..."
            value={I}
            onChange={(e) => {
              ee(e.target.value);
              re(1);
            }}
            className="input-field pl-10"
          />
        </div>
        <div className="relative" ref={y}>
          <button
            onClick={() => _(!g)}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border transition-all text-xs font-bold uppercase tracking-wider ${Ae > 0 ? `bg-[#0050A0]/5 border-[#0050A0] text-[#0050A0]` : `bg-white border-slate-200 text-slate-600 hover:border-slate-400`}`}
          >
            <IconFunnel className="w-4 h-4" />
            Filters
            {Ae > 0 && (
              <span className="w-5 h-5 bg-[#0050A0] text-white rounded-full flex items-center justify-center text-[10px]">
                {Ae}
              </span>
            )}
          </button>
          {g && (
            <div className="absolute right-0 mt-3 w-80 bg-white rounded-2xl shadow-2xl border border-slate-100 z-50 p-6 animate-in zoom-in-95 duration-200">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-bold text-slate-900">Refine Results</h3>
                <button
                  onClick={() => {
                    B({
                      status: `All`,
                      assignment: `All`,
                      monthlyBill: `All`,
                      source: `All`,
                      fromDate: ``,
                      toDate: ``,
                    });
                    _(false);
                  }}
                  className="text-[10px] font-black text-[#0050A0] uppercase hover:underline flex items-center gap-1"
                >
                  <IconRotateCcw className="w-3 h-3" />
                  {` Reset`}
                </button>
              </div>
              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest">
                    Lead Phase
                  </label>
                  <select
                    value={z.status}
                    onChange={(e) =>
                      B({
                        ...z,
                        status: e.target.value,
                      })
                    }
                    className="input-field bg-slate-50 border-none"
                  >
                    <option value="All">All Phases</option>
                    {dd.map((e) => (
                      <option key={e} value={e}>
                        {e === `Meeting Won` ? `Meeting Won (Order Booked)` : e}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest">
                    Assignment
                  </label>
                  <select
                    value={z.assignment}
                    onChange={(e) =>
                      B({
                        ...z,
                        assignment: e.target.value,
                      })
                    }
                    className="input-field bg-slate-50 border-none w-full"
                  >
                    <option value="All">All Leads</option>
                    <option value="Assigned">Assigned</option>
                    <option value="Unassigned">Unassigned</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest">
                    Monthly E-Bill
                  </label>
                  <select
                    value={z.monthlyBill}
                    onChange={(e) =>
                      B({
                        ...z,
                        monthlyBill: e.target.value,
                      })
                    }
                    className="input-field bg-slate-50 border-none"
                  >
                    <option value="All">All Ranges</option>
                    <option value="Below 1800 rs">Below 1800 rs</option>
                    <option value="1800- 3000">1800- 3000</option>
                    <option value="3000-5000">3000-5000</option>
                    <option value="Above 5000">Above 5000</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest">
                    Lead Source
                  </label>
                  <select
                    value={z.source}
                    onChange={(e) =>
                      B({
                        ...z,
                        source: e.target.value,
                      })
                    }
                    className="input-field bg-slate-50 border-none w-full"
                  >
                    <option value="All">All Sources</option>
                    <option value="Direct">Direct</option>
                    <option value="BTL">BTL</option>
                    <option value="Employee Referral">Employee Referral</option>
                    <option value="Existing Customer Referral">
                      Existing Customer Referral
                    </option>
                    <option value="Digital">Digital</option>
                  </select>
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest flex items-center gap-2">
                    <IconCalendar className="w-3.5 h-3.5" />
                    {` Creation Timeline`}
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <p className="text-[9px] text-slate-500 font-bold uppercase ml-1">
                        From
                      </p>
                      <input
                        type="date"
                        value={z.fromDate}
                        onChange={(e) =>
                          B({
                            ...z,
                            fromDate: e.target.value,
                          })
                        }
                        className="input-field text-xs py-2 px-3 bg-slate-50 border-none"
                      />
                    </div>
                    <div className="space-y-1">
                      <p className="text-[9px] text-slate-500 font-bold uppercase ml-1">
                        To
                      </p>
                      <input
                        type="date"
                        value={z.toDate}
                        onChange={(e) =>
                          B({
                            ...z,
                            toDate: e.target.value,
                          })
                        }
                        className="input-field text-xs py-2 px-3 bg-slate-50 border-none"
                      />
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => _(false)}
                  className="w-full btn-primary justify-center py-3 text-[10px] uppercase tracking-widest shadow-lg shadow-[#0050A0]/20 mt-2"
                >
                  Apply Filters
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
      <div className="bg-white rounded-[2rem] border border-slate-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto overflow-y-auto max-h-[60vh] custom-scrollbar relative">
          <table className="w-full text-left border-collapse">
            <thead className="sticky top-0 z-20 bg-slate-50 shadow-sm outline outline-1 outline-slate-200">
              <tr className="border-b border-slate-200">
                <th
                  className="px-4 py-3 text-[10px] font-black text-slate-500 uppercase tracking-widest cursor-pointer hover:bg-slate-100 transition-colors bg-slate-50"
                  onClick={() => we(`name`)}
                >
                  {`Lead `}
                  {Me(`name`)}
                </th>
                <th
                  className="px-4 py-3 text-[10px] font-black text-slate-500 uppercase tracking-widest cursor-pointer hover:bg-slate-100 transition-colors bg-slate-50"
                  onClick={() => we(`contact`)}
                >
                  {`Contact & Address `}
                  {Me(`contact`)}
                </th>
                <th
                  className="px-4 py-3 text-[10px] font-black text-slate-500 uppercase tracking-widest cursor-pointer hover:bg-slate-100 transition-colors bg-slate-50"
                  onClick={() => we(`ebill`)}
                >
                  {`E-Bill `}
                  {Me(`ebill`)}
                </th>
                <th
                  className="px-4 py-3 text-[10px] font-black text-slate-500 uppercase tracking-widest cursor-pointer hover:bg-slate-100 transition-colors bg-slate-50"
                  onClick={() => we(`capacity`)}
                >
                  {`Requirements `}
                  {Me(`capacity`)}
                </th>
                <th
                  className="px-4 py-3 text-[10px] font-black text-slate-500 uppercase tracking-widest cursor-pointer hover:bg-slate-100 transition-colors bg-slate-50"
                  onClick={() => we(`quotation`)}
                >
                  {`Quotation `}
                  {Me(`quotation`)}
                </th>
                <th
                  className="px-4 py-3 text-[10px] font-black text-slate-500 uppercase tracking-widest cursor-pointer hover:bg-slate-100 transition-colors bg-slate-50"
                  onClick={() => we(`assignedTo`)}
                >
                  {`Assigned To `}
                  {Me(`assignedTo`)}
                </th>
                <th
                  className="px-4 py-3 text-[10px] font-black text-slate-500 uppercase tracking-widest cursor-pointer hover:bg-slate-100 transition-colors bg-slate-50"
                  onClick={() => we(`source`)}
                >
                  {`Source `}
                  {Me(`source`)}
                </th>
                <th
                  className="px-4 py-3 text-[10px] font-black text-slate-500 uppercase tracking-widest cursor-pointer hover:bg-slate-100 transition-colors bg-slate-50"
                  onClick={() => we(`createdAt`)}
                >
                  {`Timeline `}
                  {Me(`createdAt`)}
                </th>
                <th
                  className="px-4 py-3 text-[10px] font-black text-slate-500 uppercase tracking-widest cursor-pointer hover:bg-slate-100 transition-colors bg-slate-50"
                  onClick={() => we(`status`)}
                >
                  {`Status `}
                  {Me(`status`)}
                </th>
                <th className="px-4 py-3 text-[10px] font-black text-slate-500 uppercase tracking-widest text-right bg-slate-50">
                  Action
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {ke.map((e) => {
                let t = e.status === `Closed`;
                return (
                  <tr
                    key={e._id}
                    onClick={() =>
                      navigate(`/dashboard/leads/${e._id}/history`)
                    }
                    className="hover:bg-slate-50/50 transition-colors group cursor-pointer"
                  >
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center font-bold text-xs text-[#0050A0] shrink-0 shadow-sm overflow-hidden">
                          {e.personalInfo?.profileImage ? (
                            <img
                              src={e.personalInfo.profileImage}
                              alt={e.name}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            e.name.charAt(0).toUpperCase()
                          )}
                        </div>
                        <div>
                          <div className="text-xs font-bold text-slate-900 uppercase tracking-tight group-hover:text-[#0050A0] transition-colors">
                            {e.name}
                          </div>
                          <div className="text-[8px] font-black text-slate-400 uppercase tracking-widest mt-0.5">
                            {`#`}
                            {e.leadId || e._id.slice(-6).toUpperCase()}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="flex flex-col gap-1">
                        <div className="flex items-center gap-1.5 text-xs text-slate-600 font-semibold whitespace-nowrap">
                          <IconPhone className="w-3.5 h-3.5 text-slate-400" />
                          {user.role === `staff` && !L.has(e._id) ? (
                            <span className="flex items-center gap-2">
                              {`******`}
                              {e.phone?.slice(-4)}
                              <button
                                onClick={(t) => {
                                  t.stopPropagation();
                                  _e(e._id);
                                }}
                                className="p-1 hover:bg-slate-100 rounded-md transition-colors"
                                title="View Number"
                              >
                                <IconEye className="w-3.5 h-3.5 text-slate-400 hover:text-[#0050A0]" />
                              </button>
                            </span>
                          ) : (
                            e.phone
                          )}
                        </div>
                        {e.email && (
                          <div
                            className="flex items-center gap-1.5 text-[10px] text-slate-500 font-semibold max-w-[140px] truncate"
                            title={e.email}
                          >
                            <IconMail className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                            {e.email}
                          </div>
                        )}
                        <div
                          className="flex items-center gap-1.5 text-[10px] text-slate-500 font-semibold max-w-[140px] truncate"
                          title={e.address}
                        >
                          <IconMapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                          {e.address}
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3.5">
                      <span className="px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-wider bg-slate-100 text-slate-600 inline-block">
                        {e.monthlyBill || `Below 1800 rs`}
                      </span>
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-1.5 font-bold text-slate-900 text-xs">
                        <IconZap className="w-3.5 h-3.5 text-orange-500" />
                        <span>
                          {e.solarCapacity ? `${e.solarCapacity} kW` : `---`}
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-1 font-bold text-slate-900 text-xs">
                        <span className="text-emerald-600 font-black">{`₹`}</span>
                        <span>
                          {e.quotationAmount
                            ? e.quotationAmount.toLocaleString()
                            : `---`}
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-3.5">
                      <div
                        className="flex items-center gap-1.5 font-bold text-[#0050A0] text-xs uppercase truncate max-w-[120px]"
                        title={e.assignedTo?.name}
                      >
                        <IconUser className="w-3.5 h-3.5 text-slate-400" />
                        <span>
                          {e.assignedTo?.name.split(` `)[0] || `NONE`}
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="flex flex-col gap-0.5">
                        <span className="text-[10px] font-bold text-slate-700 uppercase tracking-wider bg-slate-100 px-1.5 py-0.5 rounded-md w-fit">
                          {e.source || `Direct`}
                        </span>
                        {e.source === `Employee Referral` &&
                          e.referredByStaff && (
                            <span className="text-[9px] font-semibold text-slate-500">
                              {`By: `}
                              {e.referredByStaff.name}
                            </span>
                          )}
                        {e.source === `Existing Customer Referral` &&
                          e.referredByCustomer && (
                            <span className="text-[9px] font-semibold text-slate-500">
                              {`By: `}
                              {e.referredByCustomer.name}
                            </span>
                          )}
                      </div>
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="flex flex-col gap-1">
                        {e.followUpDate ? (
                          <div
                            className={`flex items-center gap-1 px-1.5 py-0.5 rounded text-[8px] font-bold uppercase tracking-tighter border w-fit shadow-sm animate-pulse
                            ${new Date(e.followUpDate) < new Date() ? `bg-red-50 text-red-600 border-red-100` : `bg-emerald-50 text-emerald-700 border-emerald-100`}`}
                          >
                            <IconCalendar className="w-2.5 h-2.5" />
                            <span>
                              {`Next: `}
                              {new Date(e.followUpDate).toLocaleDateString(
                                `en-GB`,
                              )}
                            </span>
                          </div>
                        ) : (
                          <div className="text-[10px] text-slate-500 font-semibold">
                            <span>
                              {`Created: `}
                              {new Date(e.createdAt).toLocaleDateString(
                                `en-GB`,
                              )}
                            </span>
                          </div>
                        )}
                        {e.history && e.history.length > 0 && (
                          <div className="flex items-center gap-1 text-[7px] font-bold text-slate-400 uppercase tracking-tighter">
                            <IconRotateCcw className="w-2 h-2" />
                            <span>
                              {`Updated: `}
                              {new Date(
                                e.history[e.history.length - 1].updatedAt,
                              ).toLocaleDateString(`en-GB`)}
                            </span>
                          </div>
                        )}
                      </div>
                    </td>
                    <td
                      className="px-4 py-3.5"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <select
                        value={e.status}
                        disabled={e.status === `Closed`}
                        onChange={(t) => {
                          t.stopPropagation();
                          fe(e, t.target.value);
                        }}
                        className={`text-[8px] font-black px-2 py-1 rounded-md border outline-none transition-all uppercase tracking-wider shadow-sm ${ld[e.status] || `bg-slate-50 text-slate-700 border-slate-200`} ${e.status === `Closed` ? `opacity-60 cursor-not-allowed` : `cursor-pointer`}`}
                      >
                        {!dd.includes(e.status) && (
                          <option value={e.status}>{e.status}</option>
                        )}
                        {dd.map((t) => (
                          <option
                            key={t}
                            value={t}
                            disabled={e.status === `Closed`}
                          >
                            {t}
                          </option>
                        ))}
                      </select>
                      {e.subStatus && (
                        <div className="mt-1 flex w-full">
                          <span
                            className="text-[8.5px] font-black text-slate-600 uppercase tracking-widest px-2 py-1 bg-slate-100/80 rounded-md border border-slate-200 shadow-sm w-full text-left truncate"
                            title={e.subStatus}
                          >
                            {`↳ `}
                            {e.subStatus}
                          </span>
                        </div>
                      )}
                    </td>
                    <td
                      className="px-4 py-3.5 text-right"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <div className="flex justify-end items-center gap-2">
                        {user.role === `staff` && !L.has(e._id) ? (
                          <button
                            onClick={(t) => {
                              t.stopPropagation();
                              _e(e._id);
                            }}
                            className="px-2 py-1 bg-sky-50 hover:bg-sky-500 text-sky-700 hover:text-white border border-sky-100 hover:border-sky-300 rounded-lg transition-all font-black text-[9px] uppercase tracking-wider flex items-center gap-1 active:scale-95 shadow-sm"
                            title="Reveal to Call"
                          >
                            <IconPhone className="w-2.5 h-2.5" />
                            {` Call`}
                          </button>
                        ) : (
                          <a
                            href={`tel:${e.phone}`}
                            onClick={(e) => e.stopPropagation()}
                            className="px-2 py-1 bg-sky-50 hover:bg-sky-500 text-sky-700 hover:text-white border border-sky-100 hover:border-sky-300 rounded-lg transition-all font-black text-[9px] uppercase tracking-wider flex items-center gap-1 active:scale-95 shadow-sm"
                            title={`Call ${e.name}`}
                          >
                            <IconPhone className="w-2.5 h-2.5" />
                            {` Call`}
                          </a>
                        )}
                        <button
                          onClick={(t) => {
                            t.stopPropagation();
                            navigate(`/dashboard/leads/${e._id}/history`);
                          }}
                          className="px-2 py-1 bg-slate-50 hover:bg-[#0050A0]/5 text-slate-600 hover:text-[#0050A0] border border-slate-100 rounded-lg transition-all font-black text-[9px] uppercase tracking-wider flex items-center gap-1 active:scale-95"
                          title="View History"
                        >
                          <IconRotateCcwClock className="w-2.5 h-2.5" />
                          History
                        </button>
                        <button
                          onClick={(n) => {
                            n.stopPropagation();
                            t || Se(e);
                          }}
                          disabled={t}
                          className={`px-2 py-1 border rounded-lg transition-all font-black text-[9px] uppercase tracking-wider flex items-center gap-1 active:scale-95 ${t ? `bg-slate-50 text-slate-300 border-slate-100 cursor-not-allowed` : `bg-orange-50 hover:bg-orange-100 text-orange-700 border-orange-100`}`}
                          title="Edit Profile"
                        >
                          <IconSquarePen className="w-2.5 h-2.5" />
                          Profile
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
              {Ce.length === 0 && (
                <tr>
                  <td colSpan={8} className="p-20 text-center">
                    <IconRotateCcwClock className="w-12 h-12 text-slate-200 mx-auto mb-4" />
                    <h3 className="text-lg font-bold text-slate-800">
                      No leads found
                    </h3>
                    <p className="text-slate-600 text-sm font-bold uppercase tracking-widest mt-1">
                      Create a lead or convert a contact to get started
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
      {Ee > 1 && (
        <div className="flex items-center justify-center gap-3 pt-4">
          <button
            disabled={V === 1}
            onClick={() => re((e) => e - 1)}
            className="p-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 disabled:opacity-30"
          >
            <IconChevronLeft className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-1">
            {[...Array(Ee)].map((e, t) => (
              <button
                key={t}
                onClick={() => re(t + 1)}
                className={`w-9 h-9 rounded-lg font-black text-xs transition-all ${V === t + 1 ? `bg-[#0050A0] text-white shadow-sm` : `bg-white text-slate-600 border border-slate-200`}`}
              >
                {t + 1}
              </button>
            ))}
          </div>
          <button
            disabled={V === Ee}
            onClick={() => re((e) => e + 1)}
            className="p-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 disabled:opacity-30"
          >
            <IconChevronRight className="w-5 h-5" />
          </button>
        </div>
      )}
      {c && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[100] flex items-center justify-center p-6">
          <div className="bg-white w-full max-w-md rounded-[2rem] shadow-xl overflow-hidden">
            <div className="p-6 border-b border-slate-100 bg-[#0050A0]/5">
              <h2 className="text-xl font-black text-[#0050A0]">
                Status Update
              </h2>
              <div className="flex items-center justify-between mt-1">
                <p className="text-[10px] font-black text-slate-600 uppercase tracking-wider">
                  {`New Phase: `}
                  <span className="text-orange-600">{S}</span>
                </p>
                <p className="text-[9px] font-bold text-[#0050A0] uppercase tracking-widest bg-white px-2 py-1 rounded-md border border-[#0050A0]/10">
                  {new Date().toLocaleTimeString([], {
                    hour: `2-digit`,
                    minute: `2-digit`,
                    second: `2-digit`,
                  })}
                </p>
              </div>
            </div>
            <div className="p-6 space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest ml-1">{`Comment (Optional)`}</label>
                <textarea
                  value={E}
                  onChange={(e) => D(e.target.value)}
                  placeholder="Detail the interaction outcome..."
                  className="input-field h-24"
                />
              </div>
              {ud[S] && (
                <div className="space-y-2 animate-in fade-in slide-in-from-top-1 duration-200">
                  <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest ml-1">{`Select Sub-Phase *`}</label>
                  <select
                    value={w}
                    onChange={(e) => T(e.target.value)}
                    className="input-field"
                  >
                    <option value="">Select an option...</option>
                    {ud[S].map((e) => (
                      <option key={e} value={e}>
                        {e}
                      </option>
                    ))}
                  </select>
                </div>
              )}
              {S === `Lead Lost` && (
                <div className="space-y-2 animate-in fade-in slide-in-from-top-1 duration-200">
                  <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest ml-1">{`Lost Reason *`}</label>
                  <select
                    value={M}
                    onChange={(e) => N(e.target.value)}
                    className="input-field"
                  >
                    <option value="">Select a reason...</option>
                    <option value="Lead Lost To competitor">
                      Lead Lost To competitor
                    </option>
                    <option value="Not interested">Not interested</option>
                    <option value="not qualified due to roof in sufficient">
                      Not qualified due to roof in sufficient
                    </option>
                    <option value="due to e-bill less than 1800">
                      Due to e-bill less than 1800
                    </option>
                  </select>
                </div>
              )}
              {([
                `Call Later`,
                `Call Back/DNP/Call Later`,
                `Meeting Schedule`,
                `Meeting Schedule / Follow Up`,
                `Follow up Call`,
                `Meeting Postpone`,
              ].includes(S) ||
                (S === `Contact attempt` &&
                  [`Follow up`, `Call later`, `Call back`].includes(w)) ||
                (S === `Meeting path` && w === `Meeting scheduled`)) && (
                <div className="grid grid-cols-2 gap-4 animate-in fade-in slide-in-from-top-1 duration-200">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest ml-1">{`Scheduled Date *`}</label>
                    <input
                      type="date"
                      required={true}
                      min={new Date().toISOString().split(`T`)[0]}
                      value={O}
                      onChange={(e) => k(e.target.value)}
                      className="input-field"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest ml-1">{`Scheduled Time *`}</label>
                    <input
                      type="time"
                      required={true}
                      value={A}
                      onChange={(e) => j(e.target.value)}
                      className="input-field"
                    />
                  </div>
                </div>
              )}
              <div className="flex gap-3">
                <button
                  onClick={() => l(false)}
                  className="flex-1 p-3 bg-slate-50 text-slate-600 rounded-xl font-black uppercase text-[10px] tracking-wider hover:bg-slate-100 transition-all"
                >
                  Cancel
                </button>
                <button
                  onClick={pe}
                  disabled={se || (S === `Lead Lost` && !M) || (ud[S] && !w)}
                  className="btn-primary flex-1 p-3 justify-center rounded-xl text-[10px] uppercase tracking-wider"
                >
                  {se ? (
                    <IconLoaderCircle className="w-4 h-4 animate-spin" />
                  ) : (
                    `Confirm`
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      {(o || u) && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[110] flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white w-full max-w-3xl rounded-[2rem] md:rounded-[2.5rem] shadow-xl overflow-y-auto max-h-[90vh] my-auto border border-slate-100">
            <div className="p-8 border-b border-slate-50 flex items-center justify-between bg-[#0050A0]/[0.01] rounded-t-[2.5rem]">
              <div>
                <h2 className="text-2xl font-black text-slate-900">
                  {u ? `Edit Lead` : `Create Lead`}
                </h2>
                <p className="text-[10px] font-black text-orange-600 uppercase tracking-[0.2em] mt-1">{`Lead Onboarding & Details`}</p>
              </div>
              <button
                onClick={() => {
                  s(false);
                  d(false);
                }}
                className="p-2 hover:bg-slate-50 rounded-lg transition-all text-slate-500"
              >
                <IconX className="w-6 h-6" />
              </button>
            </div>
            <div className="flex px-8 border-b border-slate-50 bg-slate-50/30">
              <button
                type="button"
                onClick={() => oe(`project`)}
                className={`px-6 py-4 text-[10px] font-black uppercase tracking-widest transition-all border-b-2 ${H === `project` ? `border-[#0050A0] text-[#0050A0]` : `border-transparent text-slate-400 hover:text-slate-600`}`}
              >
                Project Details
              </button>
              <button
                type="button"
                onClick={() => oe(`personal`)}
                className={`px-6 py-4 text-[10px] font-black uppercase tracking-widest transition-all border-b-2 ${H === `personal` ? `border-[#0050A0] text-[#0050A0]` : `border-transparent text-slate-400 hover:text-slate-600`}`}
              >
                Personal Information
              </button>
            </div>
            <form onSubmit={he} className="p-8">
              {H === `project` ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
                  <div className="space-y-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest">{`Full Name *`}</label>
                      <input
                        type="text"
                        required={true}
                        value={U.name}
                        onChange={(e) =>
                          W({
                            ...U,
                            name: e.target.value,
                          })
                        }
                        className="input-field"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest">{`Phone *`}</label>
                      <input
                        type="text"
                        required={true}
                        value={U.phone}
                        onChange={(e) =>
                          W({
                            ...U,
                            phone: e.target.value,
                          })
                        }
                        className="input-field"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest">
                        Email Address
                      </label>
                      <input
                        type="email"
                        value={U.email}
                        onChange={(e) =>
                          W({
                            ...U,
                            email: e.target.value,
                          })
                        }
                        className="input-field"
                        placeholder="e.g. client@example.com"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest">
                        Consumer No.
                      </label>
                      <input
                        type="text"
                        value={U.consumerNumber}
                        onChange={(e) =>
                          W({
                            ...U,
                            consumerNumber: e.target.value,
                          })
                        }
                        className="input-field"
                        placeholder="e.g. 123456789012"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest">{`Address *`}</label>
                      <textarea
                        required={true}
                        value={U.address}
                        onChange={(e) =>
                          W({
                            ...U,
                            address: e.target.value,
                          })
                        }
                        className="input-field h-24"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest">{`Monthly E-Bill *`}</label>
                      <select
                        required={true}
                        value={U.monthlyBill}
                        onChange={(e) =>
                          W({
                            ...U,
                            monthlyBill: e.target.value,
                          })
                        }
                        className="input-field"
                      >
                        <option value="Below 1800 rs">Below 1800 rs</option>
                        <option value="1800- 3000">1800- 3000</option>
                        <option value="3000-5000">3000-5000</option>
                        <option value="Above 5000">Above 5000</option>
                      </select>
                    </div>
                  </div>
                  <div className="space-y-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest">{`Capacity (kW)`}</label>
                      <input
                        type="text"
                        value={U.solarCapacity}
                        onChange={(e) =>
                          W({
                            ...U,
                            solarCapacity: e.target.value,
                          })
                        }
                        className="input-field"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest">
                          Roof Type
                        </label>
                        <select
                          value={U.roofType}
                          onChange={(e) =>
                            W({
                              ...U,
                              roofType: e.target.value,
                            })
                          }
                          className="input-field"
                        >
                          <option>RCC</option>
                          <option>Tin Shade</option>
                          <option>RB roof</option>
                        </select>
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest">
                          Property
                        </label>
                        <select
                          value={U.propertyType}
                          onChange={(e) =>
                            W({
                              ...U,
                              propertyType: e.target.value,
                            })
                          }
                          className="input-field"
                        >
                          <option>Residential</option>
                          <option>Commercial</option>
                        </select>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest">
                        Quotation Amount
                      </label>
                      <input
                        type="number"
                        value={U.quotationAmount}
                        onChange={(e) =>
                          W({
                            ...U,
                            quotationAmount: e.target.value,
                          })
                        }
                        className="input-field"
                      />
                    </div>
                    {user.role === `admin` && (
                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest">
                          Assigned Consultant
                        </label>
                        <SearchSelect
                          value={U.assignedTo}
                          onChange={(e) =>
                            W({
                              ...U,
                              assignedTo: e,
                            })
                          }
                          options={staff
                            .filter(
                              (e) =>
                                e.role === `staff` && e.status === `active`,
                            )
                            .map((e) => ({
                              value: e._id,
                              label: e.name.toUpperCase(),
                            }))}
                          placeholder="Select Consultant..."
                          searchPlaceholder="Search consultant..."
                        />
                      </div>
                    )}
                  </div>
                  <div className="md:col-span-2 space-y-2">
                    <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest">
                      Technical Remarks
                    </label>
                    <textarea
                      value={U.technicalRemarks}
                      onChange={(e) =>
                        W({
                          ...U,
                          technicalRemarks: e.target.value,
                        })
                      }
                      className="input-field h-24"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest">
                      Payment Mode
                    </label>
                    <div className="flex gap-4 items-center h-[42px] px-4 rounded-xl border border-slate-200 bg-slate-50/50">
                      {[`Direct`, `EMI`].map((e) => (
                        <label
                          key={e}
                          className="flex items-center gap-2 cursor-pointer group"
                        >
                          <div
                            className={`w-4 h-4 rounded-full border-2 flex items-center justify-center transition-all ${U.paymentMode === e ? `border-[#0050A0]` : `border-slate-300 group-hover:border-[#0050A0]`}`}
                          >
                            {U.paymentMode === e && (
                              <div className="w-2 h-2 rounded-full bg-[#0050A0]" />
                            )}
                          </div>
                          <span className="text-xs font-bold text-slate-700">
                            {e}
                          </span>
                          <input
                            type="radio"
                            name="paymentMode"
                            value={e}
                            checked={U.paymentMode === e}
                            onChange={(e) =>
                              W({
                                ...U,
                                paymentMode: e.target.value,
                              })
                            }
                            className="hidden"
                          />
                        </label>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest">
                      Lead Source
                    </label>
                    <select
                      value={U.source}
                      onChange={(e) =>
                        W({
                          ...U,
                          source: e.target.value,
                        })
                      }
                      className="input-field"
                    >
                      <option value="Direct">Direct</option>
                      <option value="BTL">BTL</option>
                      <option value="Employee Referral">
                        Employee Referral
                      </option>
                      <option value="Existing Customer Referral">
                        Existing Customer Referral
                      </option>
                      <option value="Digital">Digital</option>
                    </select>
                  </div>
                  {U.source === `Employee Referral` && (
                    <div className="space-y-2 animate-in fade-in slide-in-from-top-1">
                      <label className="text-[10px] font-black text-[#0050A0] uppercase tracking-widest">
                        Select Employee
                      </label>
                      <SearchSelect
                        options={staff.map((e) => ({
                          value: e._id,
                          label: `${e.name} (${e.role})`,
                        }))}
                        value={U.referredByStaff}
                        onChange={(e) =>
                          W({
                            ...U,
                            referredByStaff: e,
                          })
                        }
                        placeholder="-- Choose Employee --"
                      />
                    </div>
                  )}
                  {U.source === `Existing Customer Referral` && (
                    <div className="space-y-1.5 animate-in fade-in slide-in-from-top-1">
                      <label className="text-[10px] font-black text-[#0050A0] uppercase tracking-widest ml-1">
                        Select Customer / Lead
                      </label>
                      <SearchSelect
                        options={le.map((e) => ({
                          value: e._id,
                          label: `${e.name} - ${e.phone}`,
                        }))}
                        value={U.referredByCustomer}
                        onChange={(e) =>
                          W({
                            ...U,
                            referredByCustomer: e,
                          })
                        }
                        placeholder="-- Choose Customer --"
                      />
                    </div>
                  )}
                  {U.propertyType === `Commercial` && (
                    <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-3 gap-6 p-6 bg-[#0050A0]/5 rounded-[2rem] border border-[#0050A0]/10 animate-in zoom-in-95 duration-300">
                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-[#0050A0] uppercase tracking-widest">
                          Company Name
                        </label>
                        <input
                          type="text"
                          value={U.companyName}
                          onChange={(e) =>
                            W({
                              ...U,
                              companyName: e.target.value,
                            })
                          }
                          className="input-field border-[#0050A0]/20 focus:border-[#0050A0]"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-[#0050A0] uppercase tracking-widest">
                          GST Number
                        </label>
                        <input
                          type="text"
                          value={U.gstNumber}
                          onChange={(e) =>
                            W({
                              ...U,
                              gstNumber: e.target.value,
                            })
                          }
                          className="input-field border-[#0050A0]/20 focus:border-[#0050A0]"
                          placeholder="22AAAAA0000A1Z5"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-[#0050A0] uppercase tracking-widest">
                          Company Address
                        </label>
                        <input
                          type="text"
                          value={U.companyAddress}
                          onChange={(e) =>
                            W({
                              ...U,
                              companyAddress: e.target.value,
                            })
                          }
                          className="input-field border-[#0050A0]/20 focus:border-[#0050A0]"
                        />
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-6">
                      <div className="flex flex-col items-center justify-center p-6 bg-slate-50/50 rounded-[2rem] border-2 border-dashed border-slate-200 group hover:border-[#0050A0]/30 transition-all">
                        <div className="relative">
                          <div className="w-32 h-32 rounded-[2.5rem] bg-white shadow-xl flex items-center justify-center overflow-hidden border-4 border-white">
                            {U.personalInfo.profileImage ? (
                              <img
                                src={U.personalInfo.profileImage}
                                alt="Profile"
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              <IconUser className="w-12 h-12 text-slate-200" />
                            )}
                          </div>
                          <label className="absolute -bottom-2 -right-2 w-10 h-10 bg-[#0050A0] text-white rounded-2xl flex items-center justify-center cursor-pointer shadow-lg hover:scale-110 transition-all">
                            <IconCamera className="w-5 h-5" />
                            <input
                              type="file"
                              accept="image/*"
                              className="hidden"
                              onChange={ve}
                            />
                          </label>
                        </div>
                        <div className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">
                          {U.roofType || `N/A`}
                          {` • `}
                          {U.monthlyBill}
                        </div>
                        <div className="text-[9px] font-bold text-[#E07000] uppercase tracking-widest mt-0.5">
                          {`Payment: `}
                          {U.paymentMode || `Direct`}
                        </div>
                      </div>
                      <div className="space-y-3">
                        <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest block ml-1">{`Additional Documents & Files (PDF, Image, Doc)`}</label>
                        <div className="grid grid-cols-3 gap-3">
                          {(U.personalInfo?.additionalImages || []).map(
                            (e, t) => {
                              let n = typeof e == `object` && !!e,
                                r = n ? e.url : e,
                                i = n ? e.name : `Doc ${t + 1}`,
                                a = (n && e.type) || ``,
                                o =
                                  a.includes(`pdf`) ||
                                  r?.startsWith(`data:application/pdf`) ||
                                  i.toLowerCase().endsWith(`.pdf`),
                                s =
                                  a.startsWith(`image/`) ||
                                  r?.startsWith(`data:image/`) ||
                                  (!o && !n);
                              return (
                                <div
                                  key={t}
                                  className="relative aspect-square rounded-xl overflow-hidden border border-slate-200 shadow-sm group bg-slate-50 flex flex-col items-center justify-center p-2 text-center"
                                >
                                  {s ? (
                                    <img
                                      src={r}
                                      alt={i}
                                      className="w-full h-full object-cover absolute inset-0"
                                    />
                                  ) : (
                                    <div className="flex flex-col items-center justify-center space-y-1 z-10 w-full px-1">
                                      <IconFileText
                                        className={`w-8 h-8 ${o ? `text-red-500` : `text-[#0050A0]`}`}
                                      />
                                      <span className="text-[9px] font-black text-slate-700 truncate w-full">
                                        {i}
                                      </span>
                                      <span
                                        className={`text-[7px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded ${o ? `bg-red-50 text-red-600 border border-red-100` : `bg-[#0050A0]/10 text-[#0050A0]`}`}
                                      >
                                        {o ? `PDF` : `DOC`}
                                      </span>
                                    </div>
                                  )}
                                  <button
                                    type="button"
                                    onClick={() => be(t)}
                                    className="absolute top-1 right-1 w-6 h-6 bg-red-500 text-white rounded-lg flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity z-20 shadow-md"
                                    title="Remove File"
                                  >
                                    <IconX className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                              );
                            },
                          )}
                          <label className="aspect-square rounded-xl bg-slate-50 border-2 border-dashed border-slate-200 flex flex-col items-center justify-center text-slate-400 hover:text-[#0050A0] hover:border-[#0050A0]/30 transition-all cursor-pointer">
                            <IconPlus className="w-6 h-6" />
                            <span className="text-[8px] font-black uppercase tracking-tighter mt-1 text-center">
                              Add Doc / Image
                            </span>
                            <input
                              type="file"
                              accept="image/*,.pdf,.doc,.docx,.xls,.xlsx,.txt"
                              multiple={true}
                              className="hidden"
                              onChange={ye}
                            />
                          </label>
                        </div>
                      </div>
                    </div>
                    <div className="space-y-6">
                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest flex items-center gap-2">
                          <IconSmartphone className="w-3.5 h-3.5" />
                          {` Alt. Phone Number`}
                        </label>
                        <input
                          type="text"
                          value={U.personalInfo.alternatePhone}
                          onChange={(e) =>
                            W({
                              ...U,
                              personalInfo: {
                                ...U.personalInfo,
                                alternatePhone: e.target.value,
                              },
                            })
                          }
                          className="input-field"
                          placeholder="e.g. +91 00000 00000"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest flex items-center gap-2">
                          <IconZap className="w-3.5 h-3.5" />
                          {` WhatsApp Number`}
                        </label>
                        <input
                          type="text"
                          value={U.personalInfo.whatsappNumber}
                          onChange={(e) =>
                            W({
                              ...U,
                              personalInfo: {
                                ...U.personalInfo,
                                whatsappNumber: e.target.value,
                              },
                            })
                          }
                          className="input-field"
                          placeholder="Same as primary?"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest flex items-center gap-2">
                            <IconUser className="w-3.5 h-3.5" />
                            {` Gender`}
                          </label>
                          <select
                            value={U.personalInfo.gender}
                            onChange={(e) =>
                              W({
                                ...U,
                                personalInfo: {
                                  ...U.personalInfo,
                                  gender: e.target.value,
                                },
                              })
                            }
                            className="input-field"
                          >
                            <option>Male</option>
                            <option>Female</option>
                            <option>Other</option>
                          </select>
                        </div>
                        <div className="space-y-2">
                          <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest flex items-center gap-2">
                            <IconBriefcase className="w-3.5 h-3.5" />
                            {` Occupation`}
                          </label>
                          <input
                            type="text"
                            value={U.personalInfo.occupation}
                            onChange={(e) =>
                              W({
                                ...U,
                                personalInfo: {
                                  ...U.personalInfo,
                                  occupation: e.target.value,
                                },
                              })
                            }
                            className="input-field"
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest flex items-center gap-2">
                          <IconCalendar className="w-3.5 h-3.5" />
                          {` Date of Birth`}
                        </label>
                        <input
                          type="date"
                          value={U.personalInfo.dob}
                          onChange={(e) =>
                            W({
                              ...U,
                              personalInfo: {
                                ...U.personalInfo,
                                dob: e.target.value,
                              },
                            })
                          }
                          className="input-field"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest flex items-center gap-2">
                            <IconTarget className="w-3.5 h-3.5" />
                            {` Aadhaar Number`}
                          </label>
                          <input
                            type="text"
                            value={U.personalInfo.aadhaarNumber}
                            onChange={(e) =>
                              W({
                                ...U,
                                personalInfo: {
                                  ...U.personalInfo,
                                  aadhaarNumber: e.target.value,
                                },
                              })
                            }
                            className="input-field"
                            placeholder="12 Digit No."
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest flex items-center gap-2">
                            <IconCreditCard className="w-3.5 h-3.5" />
                            {` PAN Card No.`}
                          </label>
                          <input
                            type="text"
                            value={U.personalInfo.panNumber}
                            onChange={(e) =>
                              W({
                                ...U,
                                personalInfo: {
                                  ...U.personalInfo,
                                  panNumber: e.target.value,
                                },
                              })
                            }
                            className="input-field"
                            placeholder="ABCDE1234F"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
              <div className="flex gap-4 pt-10">
                <button
                  type="button"
                  onClick={() => {
                    s(false);
                    d(false);
                  }}
                  className="flex-1 p-4 bg-slate-50 text-slate-600 rounded-2xl font-black uppercase text-[10px] tracking-widest hover:bg-slate-100 transition-all"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={se}
                  className="btn-primary flex-[2] p-4 justify-center rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-xl shadow-[#0050A0]/20 transition-all hover:-translate-y-0.5 active:translate-y-0"
                >
                  {se ? (
                    <IconLoaderCircle className="w-5 h-5 animate-spin" />
                  ) : u ? (
                    `Update Lead Profile`
                  ) : (
                    `Confirm & Save Lead`
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      {f && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[100] flex items-center justify-center p-6">
          <div className="bg-white w-full max-w-md rounded-[2.5rem] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300">
            <div className="p-8 border-b border-slate-100 bg-[#0050A0]/5">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-2xl bg-[#0050A0] text-white flex items-center justify-center shadow-lg shadow-[#0050A0]/20">
                  <IconCalendar className="w-5 h-5" />
                </div>
                <h2 className="text-xl font-black text-slate-900">
                  Schedule Follow-up
                </h2>
              </div>
              <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">
                {`Plan your next meeting with `}
                <span className="text-[#0050A0]">{b?.name}</span>
              </p>
            </div>
            <div className="p-8 space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest ml-1">{`Next Date *`}</label>
                  <input
                    type="date"
                    min={new Date().toISOString().split(`T`)[0]}
                    value={leadForm.date}
                    onChange={(e) =>
                      setLeadForm({
                        ...leadForm,
                        date: e.target.value,
                      })
                    }
                    className="input-field"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest ml-1">{`Next Time *`}</label>
                  <input
                    type="time"
                    value={leadForm.time}
                    onChange={(e) =>
                      setLeadForm({
                        ...leadForm,
                        time: e.target.value,
                      })
                    }
                    className="input-field"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest ml-1">
                  Follow-up Remarks
                </label>
                <textarea
                  value={leadForm.remarks}
                  onChange={(e) =>
                    setLeadForm({
                      ...leadForm,
                      remarks: e.target.value,
                    })
                  }
                  className="input-field h-24 pt-3"
                  placeholder="What needs to be discussed in the next meeting?"
                />
              </div>
              <div className="flex gap-4 pt-2">
                <button
                  onClick={() => p(false)}
                  className="flex-1 p-4 bg-slate-50 text-slate-600 rounded-2xl font-black uppercase text-[10px] tracking-widest hover:bg-slate-100 transition-all"
                >
                  Cancel
                </button>
                <button
                  onClick={me}
                  disabled={se}
                  className="btn-primary flex-[2] p-4 justify-center rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-xl shadow-[#0050A0]/20 transition-all hover:-translate-y-0.5 active:translate-y-0"
                >
                  {se ? (
                    <IconLoaderCircle className="w-5 h-5 animate-spin" />
                  ) : (
                    `Save Follow-up`
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
export { Leads };
