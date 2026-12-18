import {
  useNavigate,
  useParams,
  useLocation,
  axios,
  IconLoaderCircle,
  IconArrowLeft,
  toast,
  IconFileText,
  IconZap,
  IconShieldCheck,
  IconSettings,
  IconChevronDown,
  IconCreditCard,
  kU,
  IconCalculator,
  IconCircleCheck,
  IconSave,
} from "../vendor/runtime.js";
import { useAuth } from "./Auth.jsx";
import React from "react";
import { SearchSelect } from "./SearchSelect.jsx";
import { API_ORIGIN } from "../config.js";
const QuotationForm = () => {
  let navigate = useNavigate(),
    { id: id } = useParams(),
    { user: user } = useAuth(),
    location = useLocation(),
    [leads, setLeads] = React.useState([]),
    [productPrices, setProductPrices] = React.useState([]),
    [loading, setLoading] = React.useState(true),
    [u, d] = React.useState(false),
    [f, p] = React.useState(false),
    [formData, setFormData] = React.useState({
      leadId: ``,
      billingName: ``,
      pricingMode: `Dynamic`,
      customPrices: {
        systemSize: ``,
        solarPanels: ``,
        inverter: ``,
      },
      systemSize: ``,
      solarPanels: ``,
      solarPanelsMake: `Adani/Luminous`,
      solarPanelsQty: `As per capacity`,
      solarPanelsWarranty: `10 Years`,
      inverter: ``,
      inverterMake: `Solis`,
      inverterQty: `1 Unit`,
      inverterWarranty: `5 Years`,
      structureType: `Pre-fabricated HDGI Elevated`,
      structureMake: `Approved Make`,
      structureQty: `For panels`,
      acdbDetails: `For Safe AC Distribution, IP65`,
      acdbMake: `Polycab`,
      acdbQty: `1 Unit`,
      dcdbDetails: `For Safe DC Distribution, IP65`,
      dcdbMake: `Polycab`,
      dcdbQty: `1 Unit`,
      earthingDetails: `Standard earthing for electrical safety`,
      earthingMake: `True Power`,
      earthingQty: `3 Unit`,
      wiringDetails: `For safe and secure wiring`,
      wiringMake: ``,
      wiringQty: `As per Requirement`,
      cablesDetails: `Cu wire 4mm`,
      cablesMake: `Polycab`,
      cablesQty: `1 Set`,
      lightningDetails: `Safely grounds lighting, protecting structure and equipment.`,
      lightningMake: `Approved Make`,
      lightningQty: `1 Set`,
      installationDetails: `Complete Installation & Setup`,
      installationMake: ``,
      installationQty: `Each`,
      offering: `Prime Solar`,
      gsmBased: `Yes`,
      cleaningFrequency: `NO`,
      floorHeight: `G+0`,
      inverterLocation: `Ground`,
      inverterHybrid: `No`,
      battery: `No`,
      batteryRemark: ``,
      baseAmount: ``,
      earlyBirdDiscount: ``,
      additionalDiscount: ``,
      gstPercentage: 8.9,
      includeGST: true,
      centralSubsidy: ``,
      stateSubsidy: ``,
      terms: `Once the commissioning is completed by MNRE, the subsidy amount will be directly transferred to the beneficiary's account.`,
      validUntil: new Date(Date.now() + 2592e6).toISOString().split(`T`)[0],
      loanDetails: {
        required: false,
        bankName: ``,
        bankAddress: ``,
        loanAmount: ``,
        tenureMonths: ``,
        interestRate: ``,
        emiAmount: ``,
        processingFees: ``,
        downPayment: ``,
        remarks: ``,
      },
    }),
    [g, _] = React.useState({
      gstAmount: 0,
      netPrice: 0,
      netEffectivePrice: 0,
    });
  React.useEffect(() => {
    (async () => {
      try {
        let e = {
            headers: {
              Authorization: `Bearer ${user.token}`,
            },
          },
          [r, i] = await Promise.all([
            axios.get(`${API_ORIGIN}/api/leads`, e),
            axios.get(`${API_ORIGIN}/api/product-prices`, e).catch(() => ({
              data: [],
            })),
          ]);
        if ((setLeads(r.data), setProductPrices(i.data), id)) {
          let n = (await axios.get(`${API_ORIGIN}/api/quotations/${id}`, e))
            .data;
          n &&
            setFormData({
              leadId: n.lead?._id || n.lead || ``,
              billingName: n.billingName || ``,
              pricingMode: n.pricingMode || `Dynamic`,
              customPrices: {
                systemSize: n.customPrices?.systemSize || ``,
                solarPanels: n.customPrices?.solarPanels || ``,
                inverter: n.customPrices?.inverter || ``,
              },
              systemSize: n.systemSize || ``,
              solarPanels: n.solarPanels || ``,
              solarPanelsMake: n.solarPanelsMake || `Adani/Luminous`,
              solarPanelsQty: n.solarPanelsQty || `As per capacity`,
              solarPanelsWarranty: n.solarPanelsWarranty || `10 Years`,
              inverter: n.inverter || ``,
              inverterMake: n.inverterMake || `Solis`,
              inverterQty: n.inverterQty || `1 Unit`,
              inverterWarranty: n.inverterWarranty || `5 Years`,
              structureType: n.structureType || `Pre-fabricated HDGI Elevated`,
              structureMake: n.structureMake || `Approved Make`,
              structureQty: n.structureQty || `For panels`,
              acdbDetails: n.acdbDetails || `For Safe AC Distribution, IP65`,
              acdbMake: n.acdbMake || `Polycab`,
              acdbQty: n.acdbQty || `1 Unit`,
              dcdbDetails: n.dcdbDetails || `For Safe DC Distribution, IP65`,
              dcdbMake: n.dcdbMake || `Polycab`,
              dcdbQty: n.dcdbQty || `1 Unit`,
              earthingDetails:
                n.earthingDetails || `Standard earthing for electrical safety`,
              earthingMake: n.earthingMake || `True Power`,
              earthingQty: n.earthingQty || `3 Unit`,
              wiringDetails: n.wiringDetails || `For safe and secure wiring`,
              wiringMake: n.wiringMake || ``,
              wiringQty: n.wiringQty || `As per Requirement`,
              cablesDetails: n.cablesDetails || `Cu wire 4mm`,
              cablesMake: n.cablesMake || `Polycab`,
              cablesQty: n.cablesQty || `1 Set`,
              lightningDetails:
                n.lightningDetails ||
                `Safely grounds lighting, protecting structure and equipment.`,
              lightningMake: n.lightningMake || `Approved Make`,
              lightningQty: n.lightningQty || `1 Set`,
              installationDetails:
                n.installationDetails || `Complete Installation & Setup`,
              installationMake: n.installationMake || ``,
              installationQty: n.installationQty || `Each`,
              offering: n.offering || `Prime Solar`,
              gsmBased: n.gsmBased || `Yes`,
              cleaningFrequency: n.cleaningFrequency || `NO`,
              floorHeight: n.floorHeight || `G+0`,
              inverterLocation: n.inverterLocation || `Ground`,
              inverterHybrid: n.inverterHybrid || `No`,
              battery: n.battery || `No`,
              batteryRemark: n.batteryRemark || ``,
              baseAmount: n.baseAmount || ``,
              earlyBirdDiscount: n.earlyBirdDiscount || ``,
              additionalDiscount: n.additionalDiscount || ``,
              gstPercentage: n.gstPercentage || 8.9,
              includeGST: !n.isGstInclusive,
              centralSubsidy: n.centralSubsidy || ``,
              stateSubsidy: n.stateSubsidy || ``,
              terms: n.terms || ``,
              validUntil: n.validUntil
                ? new Date(n.validUntil).toISOString().split(`T`)[0]
                : new Date(Date.now() + 2592e6).toISOString().split(`T`)[0],
              loanDetails: {
                required: n.loanDetails?.required || false,
                bankName: n.loanDetails?.bankName || ``,
                bankAddress: n.loanDetails?.bankAddress || ``,
                loanAmount: n.loanDetails?.loanAmount || ``,
                tenureMonths: n.loanDetails?.tenureMonths || ``,
                interestRate: n.loanDetails?.interestRate || ``,
                emiAmount: n.loanDetails?.emiAmount || ``,
                processingFees: n.loanDetails?.processingFees || ``,
                downPayment: n.loanDetails?.downPayment || ``,
                remarks: n.loanDetails?.remarks || ``,
              },
            });
        }
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    })();
  }, [id, user.token]);
  React.useEffect(() => {
    let e = new URLSearchParams(location.search).get(`leadId`);
    e &&
      setFormData((t) => ({
        ...t,
        leadId: e,
      }));
  }, [location.search]);
  React.useEffect(() => {
    if (formData.pricingMode === `Dynamic`) {
      let e =
          productPrices.find(
            (e) =>
              e.category === `System Size` && e.name === formData.systemSize,
          )?.price || 0,
        t =
          productPrices.find(
            (e) =>
              e.category === `Solar Panel` && e.name === formData.solarPanels,
          )?.price || 0,
        n =
          productPrices.find(
            (e) =>
              e.category === `Inverter Details` && e.name === formData.inverter,
          )?.price || 0;
      (e > 0 || t > 0 || n > 0) &&
        setFormData((r) => ({
          ...r,
          baseAmount: (e + t + n).toString(),
        }));
    } else if (formData.pricingMode === `Custom`) {
      let e = Number(formData.customPrices.systemSize) || 0,
        t = Number(formData.customPrices.solarPanels) || 0,
        n = Number(formData.customPrices.inverter) || 0;
      setFormData((r) => ({
        ...r,
        baseAmount: (e + t + n).toString(),
      }));
    }
  }, [
    formData.systemSize,
    formData.solarPanels,
    formData.inverter,
    formData.pricingMode,
    formData.customPrices,
    productPrices,
  ]);
  React.useEffect(() => {
    if (formData.solarPanels) {
      let e = productPrices.find(
        (e) => e.category === `Solar Panel` && e.name === formData.solarPanels,
      );
      e &&
        e.warranty &&
        setFormData((t) => ({
          ...t,
          solarPanelsWarranty: e.warranty,
        }));
    }
  }, [formData.solarPanels, productPrices]);
  React.useEffect(() => {
    if (formData.inverter) {
      let e = productPrices.find(
        (e) =>
          e.category === `Inverter Details` && e.name === formData.inverter,
      );
      e &&
        e.warranty &&
        setFormData((t) => ({
          ...t,
          inverterWarranty: e.warranty,
        }));
    }
  }, [formData.inverter, productPrices]);
  React.useEffect(() => {
    let e = Number(formData.baseAmount) || 0,
      t =
        (Number(formData.earlyBirdDiscount) || 0) +
        (Number(formData.additionalDiscount) || 0),
      n = Math.max(0, e - t),
      r = 0,
      i = 0,
      a = Number(formData.gstPercentage) || 0;
    formData.includeGST
      ? ((r = (n * a) / 100), (i = n + r))
      : ((r = (n * a) / (100 + a)), (i = n));
    let o = Number(formData.centralSubsidy) || 0,
      s = Number(formData.stateSubsidy) || 0,
      c = Math.max(0, i - o - s);
    _({
      gstAmount: r,
      netPrice: i,
      netEffectivePrice: c,
    });
  }, [
    formData.baseAmount,
    formData.earlyBirdDiscount,
    formData.additionalDiscount,
    formData.includeGST,
    formData.gstPercentage,
    formData.centralSubsidy,
    formData.stateSubsidy,
  ]);
  React.useEffect(() => {
    if (formData.loanDetails.required) {
      let e = Number(formData.loanDetails.loanAmount) || 0,
        t = g.netPrice || 0;
      if (e > 0 && t > 0) {
        let n = Math.max(0, Math.round(t - e)).toString();
        n !== formData.loanDetails.downPayment &&
          setFormData((e) => ({
            ...e,
            loanDetails: {
              ...e.loanDetails,
              downPayment: n,
            },
          }));
      }
    }
  }, [g.netPrice, formData.loanDetails.required]);
  return loading ? (
    <div className="flex flex-col items-center justify-center h-64 gap-4">
      <IconLoaderCircle className="w-8 h-8 text-[#0050A0] animate-spin" />
      <p className="text-xs font-black text-slate-400 uppercase tracking-widest">
        Waking up components...
      </p>
    </div>
  ) : (
    <div className="space-y-6 lg:space-y-8 animate-in fade-in duration-500 pb-20 max-w-[1400px] mx-auto">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-6">
          <button
            onClick={() => navigate(`/dashboard/quotations`)}
            className="p-4 bg-white border border-slate-200 rounded-[1.25rem] shadow-sm hover:bg-slate-50 transition-all text-slate-500 group"
          >
            <IconArrowLeft className="w-6 h-6 group-hover:-translate-x-1 transition-transform" />
          </button>
          <div>
            <h1 className="text-3xl font-black text-slate-950 tracking-tighter uppercase leading-none mb-1">
              {id ? `Edit Proposal` : `Technical Offer`}
            </h1>
            <p className="text-slate-500 font-bold text-sm">
              {id
                ? `Update project design & commercial terms for proposal`
                : `Configure project design & commercial terms`}
            </p>
          </div>
        </div>
      </div>
      <form
        onSubmit={async (r) => {
          if ((r.preventDefault(), !formData.leadId))
            return toast.error(`Please select a lead`);
          let i = toast.loading(`Engineering your proposal...`);
          d(true);
          let a = {
            ...formData,
            billingName: formData.billingName,
            pricingMode: formData.pricingMode,
            customPrices: formData.customPrices,
            isGstInclusive: !formData.includeGST,
            gstPercentage: Number(formData.gstPercentage) || 0,
            baseAmount: Number(formData.baseAmount) || 0,
            earlyBirdDiscount: Number(formData.earlyBirdDiscount) || 0,
            additionalDiscount: Number(formData.additionalDiscount) || 0,
            centralSubsidy: Number(formData.centralSubsidy) || 0,
            stateSubsidy: Number(formData.stateSubsidy) || 0,
            loanDetails: {
              ...formData.loanDetails,
              loanAmount: Number(formData.loanDetails.loanAmount) || 0,
              tenureMonths: Number(formData.loanDetails.tenureMonths) || 0,
              interestRate: Number(formData.loanDetails.interestRate) || 0,
              emiAmount: Number(formData.loanDetails.emiAmount) || 0,
              processingFees: Number(formData.loanDetails.processingFees) || 0,
              downPayment: Number(formData.loanDetails.downPayment) || 0,
            },
          };
          try {
            let r = {
              headers: {
                Authorization: `Bearer ${user.token}`,
              },
            };
            id
              ? (await axios.put(`${API_ORIGIN}/api/quotations/${id}`, a, r),
                toast.success(`Proposal Updated Successfully!`, {
                  id: i,
                }))
              : (await axios.post(`${API_ORIGIN}/api/quotations`, a, r),
                toast.success(`Proposal Launched Successfully!`, {
                  id: i,
                }));
            navigate(`/dashboard/quotations`);
          } catch (e) {
            console.error(e);
            let t = e.response?.data?.message || e.message;
            toast.error(`Launch Failed: ` + t, {
              id: i,
            });
          } finally {
            d(false);
          }
        }}
        className="grid grid-cols-1 lg:grid-cols-3 gap-8"
      >
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100 space-y-8">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-[#0050A0]/10 flex items-center justify-center text-[#0050A0]">
                <IconFileText className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-black text-slate-900 uppercase tracking-tighter text-lg leading-none">
                  Target Customer
                </h3>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">{`Lead & Timeline`}</p>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="space-y-2">
                <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">{`Select Active Lead *`}</label>
                <SearchSelect
                  required={true}
                  value={formData.leadId}
                  onChange={(e) => {
                    let t = leads.find((t) => t._id === e);
                    setFormData({
                      ...formData,
                      leadId: e,
                      billingName: t ? t.name : ``,
                    });
                  }}
                  options={leads.map((e) => ({
                    value: e._id,
                    label: `${e.name} (${e.phone})`,
                  }))}
                  placeholder="Choose a Lead..."
                  searchPlaceholder="Search leads by name or phone..."
                />
              </div>
              <div className="space-y-2">
                <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">
                  Quotation Billing Name
                </label>
                <input
                  type="text"
                  value={formData.billingName}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      billingName: e.target.value,
                    })
                  }
                  placeholder="Enter alternate name"
                  className="w-full px-6 py-4.5 bg-slate-50 border-2 border-transparent rounded-[1.5rem] outline-none font-bold text-slate-900 focus:bg-white focus:border-[#0050A0] transition-all"
                />
              </div>
              <div className="space-y-2">
                <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">
                  Offer Validity
                </label>
                <input
                  type="date"
                  value={formData.validUntil}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      validUntil: e.target.value,
                    })
                  }
                  className="w-full px-6 py-4.5 bg-slate-50 border-2 border-transparent rounded-[1.5rem] outline-none font-bold text-slate-900 focus:bg-white focus:border-[#0050A0] transition-all"
                />
              </div>
            </div>
            {formData.leadId && (
              <div className="animate-in fade-in slide-in-from-top-4 duration-500">
                {(() => {
                  let e = leads.find((e) => e._id === formData.leadId);
                  return e ? (
                    <div className="bg-slate-50/80 border border-slate-100 rounded-[1.25rem] p-4 relative overflow-hidden group">
                      <div className="flex items-center justify-between gap-6 relative z-10">
                        <div className="flex items-center gap-4 shrink-0">
                          <div className="w-10 h-10 rounded-xl bg-white shadow-sm border border-slate-100 flex items-center justify-center text-[#0050A0] font-black text-sm overflow-hidden shrink-0">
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
                            <h4 className="font-black text-slate-900 uppercase tracking-tight text-sm leading-none mb-1">
                              {e.name}
                            </h4>
                            <span className="px-1.5 py-0.5 bg-white text-[8px] font-black text-slate-400 rounded-md border border-slate-100 uppercase tracking-widest">
                              {e.status}
                            </span>
                          </div>
                        </div>
                        <div className="hidden md:block h-8 w-[1px] bg-slate-200" />
                        <div className="flex-1 flex items-center justify-between gap-4">
                          <div className="text-center">
                            <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest mb-0.5">
                              Contact
                            </p>
                            <p className="text-[10px] font-bold text-slate-700">
                              {e.phone}
                            </p>
                          </div>
                          <div className="text-center">
                            <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest mb-0.5">
                              Capacity
                            </p>
                            <p className="text-[10px] font-bold text-slate-700">
                              {e.solarCapacity || `N/A`}
                            </p>
                          </div>
                          <div className="flex-1 max-w-[200px] hidden sm:block">
                            <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest mb-0.5">
                              Address
                            </p>
                            <p className="text-[10px] font-bold text-slate-700 truncate uppercase">
                              {e.address}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          {e.personalInfo?.whatsappNumber && (
                            <div
                              className="w-6 h-6 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center"
                              title="WhatsApp Active"
                            >
                              <IconZap className="w-3.5 h-3.5 fill-emerald-600" />
                            </div>
                          )}
                          {e.personalInfo?.aadhaarNumber && (
                            <div
                              className="w-6 h-6 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center"
                              title="KYC Verified"
                            >
                              <IconShieldCheck className="w-3.5 h-3.5" />
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  ) : null;
                })()}
              </div>
            )}
          </div>
          <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100 space-y-8">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-[#E07000]/10 flex items-center justify-center text-[#E07000]">
                  <IconSettings className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-black text-slate-900 uppercase tracking-tighter text-lg leading-none">
                    Technical Specifications
                  </h3>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">{`Hardware & Engineering`}</p>
                </div>
              </div>
              <div className="flex bg-slate-100 p-1 rounded-xl">
                <button
                  type="button"
                  onClick={() =>
                    setFormData({
                      ...formData,
                      pricingMode: `Dynamic`,
                    })
                  }
                  className={`px-4 py-2 text-xs font-black uppercase tracking-wider rounded-lg transition-all ${formData.pricingMode === `Dynamic` ? `bg-white shadow-sm text-[#E07000]` : `text-slate-500 hover:text-slate-700`}`}
                >
                  Dynamic
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setFormData({
                      ...formData,
                      pricingMode: `Custom`,
                    })
                  }
                  className={`px-4 py-2 text-xs font-black uppercase tracking-wider rounded-lg transition-all ${formData.pricingMode === `Custom` ? `bg-white shadow-sm text-[#E07000]` : `text-slate-500 hover:text-slate-700`}`}
                >
                  Custom
                </button>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">{`System Size (kWp) *`}</label>
                {formData.pricingMode === `Dynamic` ? (
                  <div className="relative">
                    <select
                      required={true}
                      value={formData.systemSize}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          systemSize: e.target.value,
                        })
                      }
                      className="w-full px-6 py-4.5 bg-slate-50 border-2 border-transparent rounded-[1.5rem] outline-none font-bold text-slate-900 focus:bg-white focus:border-[#E07000] transition-all appearance-none cursor-pointer text-sm"
                    >
                      <option value="">Select System Size...</option>
                      {(() => {
                        let e = [
                          ...productPrices.filter(
                            (e) => e.category === `System Size`,
                          ),
                        ];
                        formData.systemSize &&
                          !e.some((e) => e.name === formData.systemSize) &&
                          e.push({
                            name: formData.systemSize,
                            price: 0,
                          });
                        return e.map((e, t) => (
                          <option key={t} value={e.name}>
                            {e.name}
                            {` `}
                            {e.price > 0
                              ? `(₹${e.price.toLocaleString(`en-IN`)})`
                              : ``}
                          </option>
                        ));
                      })()}
                    </select>
                    <IconChevronDown className="absolute right-6 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 pointer-events-none" />
                  </div>
                ) : (
                  <div className="flex gap-2">
                    <input
                      required={true}
                      type="text"
                      placeholder="Name (e.g. 5kWp)"
                      value={formData.systemSize}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          systemSize: e.target.value,
                        })
                      }
                      className="w-2/3 px-6 py-4 bg-slate-50 border-2 border-transparent rounded-xl outline-none font-bold text-slate-900 focus:bg-white focus:border-[#E07000] transition-all text-sm"
                    />
                    <input
                      required={true}
                      type="number"
                      placeholder="Price"
                      value={formData.customPrices.systemSize}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          customPrices: {
                            ...formData.customPrices,
                            systemSize: e.target.value,
                          },
                        })
                      }
                      className="w-1/3 px-4 py-4 bg-slate-50 border-2 border-transparent rounded-xl outline-none font-bold text-slate-900 focus:bg-white focus:border-[#E07000] transition-all text-sm"
                    />
                  </div>
                )}
              </div>
              <div className="space-y-2">
                <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">{`Solar Panels *`}</label>
                {formData.pricingMode === `Dynamic` ? (
                  <div className="relative">
                    <select
                      required={true}
                      value={formData.solarPanels}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          solarPanels: e.target.value,
                        })
                      }
                      className="w-full px-6 py-4.5 bg-slate-50 border-2 border-transparent rounded-[1.5rem] outline-none font-bold text-slate-900 focus:bg-white focus:border-[#E07000] transition-all appearance-none cursor-pointer text-sm"
                    >
                      <option value="">Select Solar Panel...</option>
                      {(() => {
                        let e = [
                          ...productPrices.filter(
                            (e) => e.category === `Solar Panel`,
                          ),
                        ];
                        formData.solarPanels &&
                          !e.some((e) => e.name === formData.solarPanels) &&
                          e.push({
                            name: formData.solarPanels,
                            price: 0,
                          });
                        return e.map((e, t) => (
                          <option key={t} value={e.name}>
                            {e.name}
                            {` `}
                            {e.price > 0
                              ? `(₹${e.price.toLocaleString(`en-IN`)})`
                              : ``}
                          </option>
                        ));
                      })()}
                    </select>
                    <IconChevronDown className="absolute right-6 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 pointer-events-none" />
                  </div>
                ) : (
                  <div className="flex gap-2">
                    <input
                      required={true}
                      type="text"
                      placeholder="Name (e.g. Adani 540Wp)"
                      value={formData.solarPanels}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          solarPanels: e.target.value,
                        })
                      }
                      className="w-2/3 px-6 py-4 bg-slate-50 border-2 border-transparent rounded-xl outline-none font-bold text-slate-900 focus:bg-white focus:border-[#E07000] transition-all text-sm"
                    />
                    <input
                      required={true}
                      type="number"
                      placeholder="Price"
                      value={formData.customPrices.solarPanels}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          customPrices: {
                            ...formData.customPrices,
                            solarPanels: e.target.value,
                          },
                        })
                      }
                      className="w-1/3 px-4 py-4 bg-slate-50 border-2 border-transparent rounded-xl outline-none font-bold text-slate-900 focus:bg-white focus:border-[#E07000] transition-all text-sm"
                    />
                  </div>
                )}
              </div>
              <div className="space-y-4 bg-slate-50 p-6 rounded-[2rem] border border-slate-100">
                <div className="space-y-2">
                  <label className="block text-[10px] font-black text-[#0050A0] uppercase tracking-widest ml-1">{`Inverter Details *`}</label>
                  {formData.pricingMode === `Dynamic` ? (
                    <div className="relative">
                      <select
                        required={true}
                        value={formData.inverter}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            inverter: e.target.value,
                          })
                        }
                        className="w-full px-6 py-4.5 bg-white border-2 border-transparent rounded-[1.5rem] outline-none font-bold text-slate-900 focus:border-[#E07000] transition-all appearance-none cursor-pointer text-sm"
                      >
                        <option value="">Select Inverter...</option>
                        {(() => {
                          let e = [
                            ...productPrices.filter(
                              (e) => e.category === `Inverter Details`,
                            ),
                          ];
                          formData.inverter &&
                            !e.some((e) => e.name === formData.inverter) &&
                            e.push({
                              name: formData.inverter,
                              price: 0,
                            });
                          return e.map((e, t) => (
                            <option key={t} value={e.name}>
                              {e.name}
                              {` `}
                              {e.price > 0
                                ? `(₹${e.price.toLocaleString(`en-IN`)})`
                                : ``}
                            </option>
                          ));
                        })()}
                      </select>
                      <IconChevronDown className="absolute right-6 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 pointer-events-none" />
                    </div>
                  ) : (
                    <div className="flex gap-2">
                      <input
                        required={true}
                        type="text"
                        placeholder="Name (e.g. Solis 5kW)"
                        value={formData.inverter}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            inverter: e.target.value,
                          })
                        }
                        className="w-2/3 px-6 py-4 bg-white border-2 border-transparent rounded-xl outline-none font-bold text-slate-900 focus:border-[#E07000] transition-all text-sm"
                      />
                      <input
                        required={true}
                        type="number"
                        placeholder="Price"
                        value={formData.customPrices.inverter}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            customPrices: {
                              ...formData.customPrices,
                              inverter: e.target.value,
                            },
                          })
                        }
                        className="w-1/3 px-4 py-4 bg-white border-2 border-transparent rounded-xl outline-none font-bold text-slate-900 focus:border-[#E07000] transition-all text-sm"
                      />
                    </div>
                  )}
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <label className="block text-[10px] font-black text-[#0050A0] uppercase tracking-widest ml-1">
                      Inverter Hybrid?
                    </label>
                    <div className="relative">
                      <select
                        value={formData.inverterHybrid}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            inverterHybrid: e.target.value,
                          })
                        }
                        className="w-full px-5 py-3.5 bg-white border-2 border-transparent rounded-[1.25rem] outline-none font-bold text-slate-900 focus:border-[#E07000] transition-all appearance-none cursor-pointer text-sm"
                      >
                        <option value="Yes">Yes</option>
                        <option value="No">No</option>
                      </select>
                      <IconChevronDown className="absolute right-5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="block text-[10px] font-black text-[#0050A0] uppercase tracking-widest ml-1">
                      Battery Option
                    </label>
                    <div className="relative">
                      <select
                        value={formData.battery}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            battery: e.target.value,
                          })
                        }
                        className="w-full px-5 py-3.5 bg-white border-2 border-transparent rounded-[1.25rem] outline-none font-bold text-slate-900 focus:border-[#E07000] transition-all appearance-none cursor-pointer text-sm"
                      >
                        <option value="Yes">Yes</option>
                        <option value="No">No</option>
                      </select>
                      <IconChevronDown className="absolute right-5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="block text-[10px] font-black text-[#0050A0] uppercase tracking-widest ml-1">
                      Remark / Capacity
                    </label>
                    <input
                      type="text"
                      value={formData.batteryRemark}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          batteryRemark: e.target.value,
                        })
                      }
                      placeholder={
                        formData.battery === `Yes`
                          ? `e.g. 5kW Pack`
                          : `No battery`
                      }
                      disabled={formData.battery !== `Yes`}
                      className="w-full px-5 py-3.5 bg-white border-2 border-transparent rounded-[1.25rem] outline-none font-bold text-slate-900 focus:border-[#E07000] transition-all disabled:opacity-50 text-sm"
                    />
                  </div>
                </div>
              </div>
              <div className="space-y-2">
                <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">
                  Structure Type
                </label>
                <input
                  type="text"
                  value={formData.structureType}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      structureType: e.target.value,
                    })
                  }
                  className="w-full px-6 py-4.5 bg-slate-50 border-2 border-transparent rounded-[1.5rem] outline-none font-bold text-slate-900 focus:bg-white focus:border-[#E07000] transition-all"
                />
              </div>
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">
                    Offering
                  </label>
                  <input
                    type="text"
                    value={formData.offering}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        offering: e.target.value,
                      })
                    }
                    className="w-full px-6 py-4.5 bg-slate-50 border-2 border-transparent rounded-[1.5rem] outline-none font-bold text-slate-900 focus:bg-white focus:border-[#E07000] transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">
                    GSM Based
                  </label>
                  <div className="relative">
                    <select
                      value={formData.gsmBased}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          gsmBased: e.target.value,
                        })
                      }
                      className="w-full px-6 py-4.5 bg-slate-50 border-2 border-transparent rounded-[1.5rem] outline-none font-bold text-slate-900 focus:bg-white focus:border-[#E07000] transition-all appearance-none cursor-pointer"
                    >
                      <option>Yes</option>
                      <option>No</option>
                    </select>
                    <IconChevronDown className="absolute right-6 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 pointer-events-none" />
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">
                    Cleaning Freq
                  </label>
                  <input
                    type="text"
                    value={formData.cleaningFrequency}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        cleaningFrequency: e.target.value,
                      })
                    }
                    className="w-full px-6 py-4.5 bg-slate-50 border-2 border-transparent rounded-[1.5rem] outline-none font-bold text-slate-900 focus:bg-white focus:border-[#E07000] transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">
                    Floor Height
                  </label>
                  <input
                    type="text"
                    value={formData.floorHeight}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        floorHeight: e.target.value,
                      })
                    }
                    className="w-full px-6 py-4.5 bg-slate-50 border-2 border-transparent rounded-[1.5rem] outline-none font-bold text-slate-900 focus:bg-white focus:border-[#E07000] transition-all"
                  />
                </div>
              </div>
              <div className="col-span-1 md:col-span-2 space-y-6 pt-6 border-t border-slate-100 mt-6">
                <button
                  type="button"
                  onClick={() => p(!f)}
                  className="w-full flex items-center justify-between py-4 px-6 bg-slate-50 hover:bg-slate-100/85 rounded-[1.25rem] transition-all"
                >
                  <div className="flex items-center gap-3">
                    <IconSettings className="w-5 h-5 text-[#E07000]" />
                    <span className="font-black text-slate-800 uppercase tracking-widest text-xs">{`Advanced Component Specs (Makes & Qty)`}</span>
                  </div>
                  <IconChevronDown
                    className={`w-5 h-5 text-slate-500 transition-transform duration-300 ${f ? `rotate-180` : ``}`}
                  />
                </button>
                {f && (
                  <div className="space-y-8 animate-in zoom-in-95 duration-200 p-2">
                    <div className="space-y-4">
                      <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] pb-1 border-b border-slate-100">
                        1. Primary System Components
                      </h4>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="space-y-2">
                          <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">
                            Solar Panels Make / Brand
                          </label>
                          <input
                            type="text"
                            list="solarBrands"
                            value={formData.solarPanelsMake}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                solarPanelsMake: e.target.value,
                              })
                            }
                            placeholder="e.g. Adani/Luminous"
                            className="w-full px-5 py-3.5 bg-slate-50 border-2 border-transparent rounded-[1.25rem] outline-none font-bold text-slate-900 focus:bg-white focus:border-[#E07000] transition-all text-sm"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">
                            Solar Panels Quantity
                          </label>
                          <input
                            type="text"
                            value={formData.solarPanelsQty}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                solarPanelsQty: e.target.value,
                              })
                            }
                            placeholder="e.g. As per capacity"
                            className="w-full px-5 py-3.5 bg-slate-50 border-2 border-transparent rounded-[1.25rem] outline-none font-bold text-slate-900 focus:bg-white focus:border-[#E07000] transition-all text-sm"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">
                            Panel Warranty
                          </label>
                          <input
                            type="text"
                            value={formData.solarPanelsWarranty}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                solarPanelsWarranty: e.target.value,
                              })
                            }
                            placeholder="e.g. 10 Years"
                            className="w-full px-5 py-3.5 bg-slate-50 border-2 border-transparent rounded-[1.25rem] outline-none font-bold text-slate-900 focus:bg-white focus:border-[#E07000] transition-all text-sm"
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="space-y-2">
                          <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">
                            Inverter Make / Brand
                          </label>
                          <input
                            type="text"
                            list="inverterBrands"
                            value={formData.inverterMake}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                inverterMake: e.target.value,
                              })
                            }
                            placeholder="e.g. Solis"
                            className="w-full px-5 py-3.5 bg-slate-50 border-2 border-transparent rounded-[1.25rem] outline-none font-bold text-slate-900 focus:bg-white focus:border-[#E07000] transition-all text-sm"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">
                            Inverter Quantity
                          </label>
                          <input
                            type="text"
                            value={formData.inverterQty}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                inverterQty: e.target.value,
                              })
                            }
                            placeholder="e.g. 1 Unit"
                            className="w-full px-5 py-3.5 bg-slate-50 border-2 border-transparent rounded-[1.25rem] outline-none font-bold text-slate-900 focus:bg-white focus:border-[#E07000] transition-all text-sm"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">
                            Inverter Warranty
                          </label>
                          <input
                            type="text"
                            value={formData.inverterWarranty}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                inverterWarranty: e.target.value,
                              })
                            }
                            placeholder="e.g. 5 Years"
                            className="w-full px-5 py-3.5 bg-slate-50 border-2 border-transparent rounded-[1.25rem] outline-none font-bold text-slate-900 focus:bg-white focus:border-[#E07000] transition-all text-sm"
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">
                            Structure Make / Brand
                          </label>
                          <input
                            type="text"
                            list="structureBrands"
                            value={formData.structureMake}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                structureMake: e.target.value,
                              })
                            }
                            placeholder="e.g. Approved Make"
                            className="w-full px-5 py-3.5 bg-slate-50 border-2 border-transparent rounded-[1.25rem] outline-none font-bold text-slate-900 focus:bg-white focus:border-[#E07000] transition-all text-sm"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">
                            Structure Quantity
                          </label>
                          <input
                            type="text"
                            value={formData.structureQty}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                structureQty: e.target.value,
                              })
                            }
                            placeholder="e.g. For panels"
                            className="w-full px-5 py-3.5 bg-slate-50 border-2 border-transparent rounded-[1.25rem] outline-none font-bold text-slate-900 focus:bg-white focus:border-[#E07000] transition-all text-sm"
                          />
                        </div>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] pb-1 border-b border-slate-100">{`2. Distribution & Protection`}</h4>
                      <div className="space-y-2">
                        <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">{`ACDB (AC Distribution Box)`}</span>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                          <input
                            type="text"
                            value={formData.acdbDetails}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                acdbDetails: e.target.value,
                              })
                            }
                            placeholder="Details (e.g. For Safe AC Distribution, IP65)"
                            className="w-full px-4 py-3 bg-slate-50 border-2 border-transparent rounded-xl outline-none font-bold text-slate-900 focus:bg-white focus:border-[#E07000] transition-all text-xs"
                          />
                          <input
                            type="text"
                            list="acdbBrands"
                            value={formData.acdbMake}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                acdbMake: e.target.value,
                              })
                            }
                            placeholder="Make (e.g. Polycab)"
                            className="w-full px-4 py-3 bg-slate-50 border-2 border-transparent rounded-xl outline-none font-bold text-slate-900 focus:bg-white focus:border-[#E07000] transition-all text-xs"
                          />
                          <input
                            type="text"
                            value={formData.acdbQty}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                acdbQty: e.target.value,
                              })
                            }
                            placeholder="Qty (e.g. 1 Unit)"
                            className="w-full px-4 py-3 bg-slate-50 border-2 border-transparent rounded-xl outline-none font-bold text-slate-900 focus:bg-white focus:border-[#E07000] transition-all text-xs"
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">{`DCDB (DC Distribution Box)`}</span>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                          <input
                            type="text"
                            value={formData.dcdbDetails}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                dcdbDetails: e.target.value,
                              })
                            }
                            placeholder="Details (e.g. For Safe DC Distribution, IP65)"
                            className="w-full px-4 py-3 bg-slate-50 border-2 border-transparent rounded-xl outline-none font-bold text-slate-900 focus:bg-white focus:border-[#E07000] transition-all text-xs"
                          />
                          <input
                            type="text"
                            list="dcdbBrands"
                            value={formData.dcdbMake}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                dcdbMake: e.target.value,
                              })
                            }
                            placeholder="Make (e.g. Polycab)"
                            className="w-full px-4 py-3 bg-slate-50 border-2 border-transparent rounded-xl outline-none font-bold text-slate-900 focus:bg-white focus:border-[#E07000] transition-all text-xs"
                          />
                          <input
                            type="text"
                            value={formData.dcdbQty}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                dcdbQty: e.target.value,
                              })
                            }
                            placeholder="Qty (e.g. 1 Unit)"
                            className="w-full px-4 py-3 bg-slate-50 border-2 border-transparent rounded-xl outline-none font-bold text-slate-900 focus:bg-white focus:border-[#E07000] transition-all text-xs"
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">
                          Lightning Arrestor
                        </span>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                          <input
                            type="text"
                            value={formData.lightningDetails}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                lightningDetails: e.target.value,
                              })
                            }
                            placeholder="Details"
                            className="w-full px-4 py-3 bg-slate-50 border-2 border-transparent rounded-xl outline-none font-bold text-slate-900 focus:bg-white focus:border-[#E07000] transition-all text-xs"
                          />
                          <input
                            type="text"
                            list="lightningBrands"
                            value={formData.lightningMake}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                lightningMake: e.target.value,
                              })
                            }
                            placeholder="Make"
                            className="w-full px-4 py-3 bg-slate-50 border-2 border-transparent rounded-xl outline-none font-bold text-slate-900 focus:bg-white focus:border-[#E07000] transition-all text-xs"
                          />
                          <input
                            type="text"
                            value={formData.lightningQty}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                lightningQty: e.target.value,
                              })
                            }
                            placeholder="Qty"
                            className="w-full px-4 py-3 bg-slate-50 border-2 border-transparent rounded-xl outline-none font-bold text-slate-900 focus:bg-white focus:border-[#E07000] transition-all text-xs"
                          />
                        </div>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] pb-1 border-b border-slate-100">{`3. Earthing, Wiring & Cables`}</h4>
                      <div className="space-y-2">
                        <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">
                          3 Copper Earthing
                        </span>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                          <input
                            type="text"
                            value={formData.earthingDetails}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                earthingDetails: e.target.value,
                              })
                            }
                            placeholder="Details"
                            className="w-full px-4 py-3 bg-slate-50 border-2 border-transparent rounded-xl outline-none font-bold text-slate-900 focus:bg-white focus:border-[#E07000] transition-all text-xs"
                          />
                          <input
                            type="text"
                            list="earthingBrands"
                            value={formData.earthingMake}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                earthingMake: e.target.value,
                              })
                            }
                            placeholder="Make"
                            className="w-full px-4 py-3 bg-slate-50 border-2 border-transparent rounded-xl outline-none font-bold text-slate-900 focus:bg-white focus:border-[#E07000] transition-all text-xs"
                          />
                          <input
                            type="text"
                            value={formData.earthingQty}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                earthingQty: e.target.value,
                              })
                            }
                            placeholder="Qty"
                            className="w-full px-4 py-3 bg-slate-50 border-2 border-transparent rounded-xl outline-none font-bold text-slate-900 focus:bg-white focus:border-[#E07000] transition-all text-xs"
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">
                          Closed Wiring in PVC Conduit Pipe
                        </span>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                          <input
                            type="text"
                            value={formData.wiringDetails}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                wiringDetails: e.target.value,
                              })
                            }
                            placeholder="Details"
                            className="w-full px-4 py-3 bg-slate-50 border-2 border-transparent rounded-xl outline-none font-bold text-slate-900 focus:bg-white focus:border-[#E07000] transition-all text-xs"
                          />
                          <input
                            type="text"
                            list="wiringBrands"
                            value={formData.wiringMake}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                wiringMake: e.target.value,
                              })
                            }
                            placeholder="Make"
                            className="w-full px-4 py-3 bg-slate-50 border-2 border-transparent rounded-xl outline-none font-bold text-slate-900 focus:bg-white focus:border-[#E07000] transition-all text-xs"
                          />
                          <input
                            type="text"
                            value={formData.wiringQty}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                wiringQty: e.target.value,
                              })
                            }
                            placeholder="Qty"
                            className="w-full px-4 py-3 bg-slate-50 border-2 border-transparent rounded-xl outline-none font-bold text-slate-900 focus:bg-white focus:border-[#E07000] transition-all text-xs"
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">{`Cables & Accessories`}</span>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                          <input
                            type="text"
                            value={formData.cablesDetails}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                cablesDetails: e.target.value,
                              })
                            }
                            placeholder="Details"
                            className="w-full px-4 py-3 bg-slate-50 border-2 border-transparent rounded-xl outline-none font-bold text-slate-900 focus:bg-white focus:border-[#E07000] transition-all text-xs"
                          />
                          <input
                            type="text"
                            list="cablesBrands"
                            value={formData.cablesMake}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                cablesMake: e.target.value,
                              })
                            }
                            placeholder="Make"
                            className="w-full px-4 py-3 bg-slate-50 border-2 border-transparent rounded-xl outline-none font-bold text-slate-900 focus:bg-white focus:border-[#E07000] transition-all text-xs"
                          />
                          <input
                            type="text"
                            value={formData.cablesQty}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                cablesQty: e.target.value,
                              })
                            }
                            placeholder="Qty"
                            className="w-full px-4 py-3 bg-slate-50 border-2 border-transparent rounded-xl outline-none font-bold text-slate-900 focus:bg-white focus:border-[#E07000] transition-all text-xs"
                          />
                        </div>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] pb-1 border-b border-slate-100">{`4. Labor & Installation`}</h4>
                      <div className="space-y-2">
                        <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">{`Installation & Labour`}</span>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                          <input
                            type="text"
                            value={formData.installationDetails}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                installationDetails: e.target.value,
                              })
                            }
                            placeholder="Details"
                            className="w-full px-4 py-3 bg-slate-50 border-2 border-transparent rounded-xl outline-none font-bold text-slate-900 focus:bg-white focus:border-[#E07000] transition-all text-xs"
                          />
                          <input
                            type="text"
                            list="installationBrands"
                            value={formData.installationMake}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                installationMake: e.target.value,
                              })
                            }
                            placeholder="Make (Optional)"
                            className="w-full px-4 py-3 bg-slate-50 border-2 border-transparent rounded-xl outline-none font-bold text-slate-900 focus:bg-white focus:border-[#E07000] transition-all text-xs"
                          />
                          <input
                            type="text"
                            value={formData.installationQty}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                installationQty: e.target.value,
                              })
                            }
                            placeholder="Qty"
                            className="w-full px-4 py-3 bg-slate-50 border-2 border-transparent rounded-xl outline-none font-bold text-slate-900 focus:bg-white focus:border-[#E07000] transition-all text-xs"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
              <datalist id="solarBrands">
                <option value="Adani/Luminous" />
                <option value="Adani" />
                <option value="Luminous" />
                <option value="Tata Solar" />
                <option value="Waaree" />
                <option value="Vikram Solar" />
                <option value="Goldi Solar" />
              </datalist>
              <datalist id="inverterBrands">
                <option value="Solis" />
                <option value="Growatt" />
                <option value="Sofar" />
                <option value="Sungrow" />
                <option value="Fronius" />
                <option value="Polycab" />
                <option value="Havells" />
                <option value="Luminous" />
              </datalist>
              <datalist id="structureBrands">
                <option value="Approved Make" />
                <option value="HDGI Rust-free solar structure" />
                <option value="Galvanized Iron" />
              </datalist>
              <datalist id="acdbBrands">
                <option value="Polycab" />
                <option value="Schneider" />
                <option value="Havells" />
                <option value="Luminous" />
                <option value="Legrand" />
              </datalist>
              <datalist id="dcdbBrands">
                <option value="Polycab" />
                <option value="Schneider" />
                <option value="Havells" />
                <option value="Luminous" />
                <option value="Legrand" />
              </datalist>
              <datalist id="earthingBrands">
                <option value="True Power" />
                <option value="Approved Make" />
                <option value="Standard Copper" />
              </datalist>
              <datalist id="wiringBrands">
                <option value="Polycab" />
                <option value="RR Kabel" />
                <option value="Finolex" />
                <option value="Havells" />
                <option value="KEI" />
              </datalist>
              <datalist id="cablesBrands">
                <option value="Polycab" />
                <option value="RR Kabel" />
                <option value="Finolex" />
                <option value="Havells" />
                <option value="KEI" />
              </datalist>
              <datalist id="lightningBrands">
                <option value="Approved Make" />
                <option value="Standard" />
              </datalist>
              <datalist id="installationBrands">
                <option value="Prime Solar" />
                <option value={`Complete Installation & Setup`} />
              </datalist>
            </div>
          </div>
          <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100 space-y-8 mt-8">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 flex items-center justify-center text-emerald-600">
                  <IconCreditCard className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-black text-slate-900 uppercase tracking-tighter text-lg leading-none">
                    Financing Options
                  </h3>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">{`Loan & Bank Details`}</p>
                </div>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  className="sr-only peer"
                  checked={formData.loanDetails.required}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      loanDetails: {
                        ...formData.loanDetails,
                        required: e.target.checked,
                      },
                    })
                  }
                />
                <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-500" />
                <span className="ml-3 text-[10px] font-black text-slate-500 uppercase tracking-widest">
                  Required
                </span>
              </label>
            </div>
            {formData.loanDetails.required && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-in zoom-in-95 duration-300">
                <div className="space-y-2">
                  <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">
                    Bank Name
                  </label>
                  <input
                    type="text"
                    value={formData.loanDetails.bankName}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        loanDetails: {
                          ...formData.loanDetails,
                          bankName: e.target.value,
                        },
                      })
                    }
                    placeholder="e.g. State Bank of India"
                    className="w-full px-6 py-4.5 bg-slate-50 border-2 border-transparent rounded-[1.5rem] outline-none font-bold text-slate-900 focus:bg-white focus:border-emerald-500 transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">
                    Bank Address
                  </label>
                  <input
                    type="text"
                    value={formData.loanDetails.bankAddress}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        loanDetails: {
                          ...formData.loanDetails,
                          bankAddress: e.target.value,
                        },
                      })
                    }
                    placeholder="Branch location"
                    className="w-full px-6 py-4.5 bg-slate-50 border-2 border-transparent rounded-[1.5rem] outline-none font-bold text-slate-900 focus:bg-white focus:border-emerald-500 transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">{`Loan Amount (₹)`}</label>
                  <input
                    type="number"
                    value={formData.loanDetails.loanAmount}
                    onChange={(e) => {
                      let t = e.target.value,
                        n = formData.loanDetails.tenureMonths,
                        r = formData.loanDetails.interestRate,
                        i = formData.loanDetails.emiAmount;
                      Number(t) > 0 && Number(n) > 0 && (i = kU(t, r, n));
                      let a = formData.loanDetails.downPayment;
                      g.netPrice > 0 &&
                        Number(t) > 0 &&
                        (a = Math.max(
                          0,
                          Math.round(g.netPrice - Number(t)),
                        ).toString());
                      setFormData({
                        ...formData,
                        loanDetails: {
                          ...formData.loanDetails,
                          loanAmount: t,
                          emiAmount: i,
                          downPayment: a,
                        },
                      });
                    }}
                    placeholder="0.00"
                    className="w-full px-6 py-4.5 bg-slate-50 border-2 border-transparent rounded-[1.5rem] outline-none font-bold text-slate-900 focus:bg-white focus:border-emerald-500 transition-all"
                  />
                </div>
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">{`Tenure (Months)`}</label>
                    <input
                      type="number"
                      value={formData.loanDetails.tenureMonths}
                      onChange={(e) => {
                        let t = e.target.value,
                          n = formData.loanDetails.loanAmount,
                          r = formData.loanDetails.interestRate,
                          i = formData.loanDetails.emiAmount;
                        Number(n) > 0 && Number(t) > 0 && (i = kU(n, r, t));
                        setFormData({
                          ...formData,
                          loanDetails: {
                            ...formData.loanDetails,
                            tenureMonths: t,
                            emiAmount: i,
                          },
                        });
                      }}
                      placeholder="e.g. 60"
                      className="w-full px-6 py-4.5 bg-slate-50 border-2 border-transparent rounded-[1.5rem] outline-none font-bold text-slate-900 focus:bg-white focus:border-emerald-500 transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">{`Interest Rate (%)`}</label>
                    <input
                      type="number"
                      step="0.01"
                      value={formData.loanDetails.interestRate}
                      onChange={(e) => {
                        let t = e.target.value,
                          n = formData.loanDetails.loanAmount,
                          r = formData.loanDetails.tenureMonths,
                          i = formData.loanDetails.emiAmount;
                        Number(n) > 0 && Number(r) > 0 && (i = kU(n, t, r));
                        setFormData({
                          ...formData,
                          loanDetails: {
                            ...formData.loanDetails,
                            interestRate: t,
                            emiAmount: i,
                          },
                        });
                      }}
                      placeholder="8.5"
                      className="w-full px-6 py-4.5 bg-slate-50 border-2 border-transparent rounded-[1.5rem] outline-none font-bold text-slate-900 focus:bg-white focus:border-emerald-500 transition-all"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">{`EMI Amount (₹)`}</label>
                  <input
                    type="number"
                    value={formData.loanDetails.emiAmount}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        loanDetails: {
                          ...formData.loanDetails,
                          emiAmount: e.target.value,
                        },
                      })
                    }
                    placeholder="Monthly Payment"
                    className="w-full px-6 py-4.5 bg-slate-50 border-2 border-transparent rounded-[1.5rem] outline-none font-bold text-slate-900 focus:bg-white focus:border-emerald-500 transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">{`Processing Fees (₹)`}</label>
                  <input
                    type="number"
                    value={formData.loanDetails.processingFees}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        loanDetails: {
                          ...formData.loanDetails,
                          processingFees: e.target.value,
                        },
                      })
                    }
                    placeholder="Bank Charges"
                    className="w-full px-6 py-4.5 bg-slate-50 border-2 border-transparent rounded-[1.5rem] outline-none font-bold text-slate-900 focus:bg-white focus:border-emerald-500 transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">{`Down Payment (₹)`}</label>
                  <input
                    type="number"
                    value={formData.loanDetails.downPayment}
                    onChange={(e) => {
                      let t = e.target.value,
                        n = g.netPrice || 0,
                        r = formData.loanDetails.loanAmount,
                        i = formData.loanDetails.emiAmount;
                      if (n > 0 && Number(t) >= 0) {
                        r = Math.max(0, Math.round(n - Number(t))).toString();
                        let e = formData.loanDetails.tenureMonths,
                          a = formData.loanDetails.interestRate;
                        Number(r) > 0 && Number(e) > 0 && (i = kU(r, a, e));
                      }
                      setFormData({
                        ...formData,
                        loanDetails: {
                          ...formData.loanDetails,
                          downPayment: t,
                          loanAmount: r,
                          emiAmount: i,
                        },
                      });
                    }}
                    placeholder="Paid to Bank"
                    className="w-full px-6 py-4.5 bg-slate-50 border-2 border-transparent rounded-[1.5rem] outline-none font-bold text-slate-900 focus:bg-white focus:border-emerald-500 transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">
                    Loan Remarks
                  </label>
                  <input
                    type="text"
                    value={formData.loanDetails.remarks}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        loanDetails: {
                          ...formData.loanDetails,
                          remarks: e.target.value,
                        },
                      })
                    }
                    placeholder="Any specific notes"
                    className="w-full px-6 py-4.5 bg-slate-50 border-2 border-transparent rounded-[1.5rem] outline-none font-bold text-slate-900 focus:bg-white focus:border-emerald-500 transition-all"
                  />
                </div>
              </div>
            )}
            <div className="space-y-4 p-6 bg-[#E07000]/5 rounded-[1.75rem] border border-[#E07000]/10 mt-8">
              <p className="text-[10px] font-black text-[#E07000] uppercase tracking-[0.2em] flex items-center gap-2 mb-4">
                <IconZap className="w-3 h-3 fill-[#E07000]" />
                {` Expected Subsidies (Reference Only)`}
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="flex flex-col gap-2">
                  <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">
                    Central Govt DBT
                  </span>
                  <input
                    type="number"
                    placeholder="0"
                    value={formData.centralSubsidy}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        centralSubsidy: e.target.value,
                      })
                    }
                    className="w-full bg-slate-50 border-2 border-transparent rounded-[1.5rem] px-6 py-4 text-left font-bold text-slate-900 outline-none focus:bg-white focus:border-[#E07000] transition-all"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">{`State (UPNEEDA)`}</span>
                  <input
                    type="number"
                    placeholder="0"
                    value={formData.stateSubsidy}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        stateSubsidy: e.target.value,
                      })
                    }
                    className="w-full bg-slate-50 border-2 border-transparent rounded-[1.5rem] px-6 py-4 text-left font-bold text-slate-900 outline-none focus:bg-white focus:border-[#E07000] transition-all"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="space-y-8">
          <div className="bg-white rounded-[2.5rem] shadow-2xl p-8 border-4 border-[#0050A0]/5 space-y-8 sticky top-6">
            <div className="flex items-center gap-4">
              <div className="p-4 bg-[#0050A0] rounded-[1.5rem] shadow-lg shadow-[#0050A0]/20">
                <IconCalculator className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="font-black uppercase tracking-tighter text-2xl text-slate-900 leading-none">
                  Commercials
                </h3>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">
                  Financial Analysis
                </p>
              </div>
            </div>
            <div className="space-y-6">
              <div className="space-y-2">
                <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">{`Base Amount (System Cost) *`}</label>
                <div className="relative group">
                  <div className="absolute left-6 top-1/2 -translate-y-1/2 w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center text-slate-900 font-black">{`₹`}</div>
                  <input
                    type="number"
                    required={true}
                    placeholder="0.00"
                    value={formData.baseAmount}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        baseAmount: e.target.value,
                      })
                    }
                    className="w-full pl-20 pr-6 py-5 bg-slate-50 border-2 border-transparent rounded-[1.75rem] outline-none font-black text-2xl text-slate-900 focus:bg-white focus:border-[#0050A0] transition-all placeholder:text-slate-300"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">
                    Early Bird Disc
                  </label>
                  <input
                    type="number"
                    placeholder="0"
                    value={formData.earlyBirdDiscount}
                    onChange={(e) => {
                      if ((Number(e.target.value) || 0) > 1e4) {
                        toast.error(
                          `Early bird discount cannot exceed ₹10,000`,
                        );
                        return;
                      }
                      setFormData({
                        ...formData,
                        earlyBirdDiscount: e.target.value,
                      });
                    }}
                    className="w-full px-6 py-4 bg-slate-50 border-2 border-transparent rounded-[1.25rem] outline-none font-bold text-slate-900 focus:bg-white focus:border-[#0050A0] transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">
                    Add. Discount
                  </label>
                  <input
                    type="number"
                    placeholder="0"
                    value={formData.additionalDiscount}
                    onChange={(e) => {
                      if ((Number(e.target.value) || 0) > 5e3) {
                        toast.error(`Additional discount cannot exceed ₹5,000`);
                        return;
                      }
                      setFormData({
                        ...formData,
                        additionalDiscount: e.target.value,
                      });
                    }}
                    className="w-full px-6 py-4 bg-slate-50 border-2 border-transparent rounded-[1.25rem] outline-none font-bold text-slate-900 focus:bg-white focus:border-[#0050A0] transition-all"
                  />
                </div>
              </div>
              <div className="flex items-center justify-between px-2">
                <div className="flex flex-col">
                  <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">
                    {formData.includeGST
                      ? `GST Added on Top (Exclusive)`
                      : `Included GST (Inclusive)`}
                  </span>
                  <span className="text-[9px] font-bold text-slate-400">
                    {formData.includeGST
                      ? `GST will be added on top (Exclusive)`
                      : `GST is already included in price (Inclusive)`}
                  </span>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    className="sr-only peer"
                    checked={formData.includeGST}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        includeGST: e.target.checked,
                      })
                    }
                  />
                  <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#E07000]" />
                </label>
              </div>
              <div
                className={`grid grid-cols-2 gap-6 p-6 rounded-[1.75rem] border animate-in zoom-in-95 duration-200 ${formData.includeGST ? `bg-slate-50 border-slate-100` : `bg-emerald-50/20 border-emerald-100/40`}`}
              >
                <div className="space-y-2">
                  <label
                    className={`block text-[10px] font-black uppercase tracking-widest ml-1 ${formData.includeGST ? `text-[#E07000]` : `text-emerald-600`}`}
                  >
                    {formData.includeGST
                      ? `GST (%) (Extra)`
                      : `GST (%) (Included)`}
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    value={formData.gstPercentage}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        gstPercentage: e.target.value,
                      })
                    }
                    className={`w-full px-4 py-3 bg-white border-2 rounded-xl outline-none font-black text-lg transition-all ${formData.includeGST ? `border-[#E07000]/20 text-[#E07000] focus:border-[#E07000]` : `border-emerald-600/20 text-emerald-600 focus:border-emerald-600 bg-slate-50`}`}
                  />
                </div>
                <div className="flex flex-col justify-center">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">
                    {formData.includeGST
                      ? `GST Tax Amount (Extra)`
                      : `GST Tax Amount (Inward)`}
                  </p>
                  <p className="font-black text-xl text-slate-900">
                    {`₹ `}
                    {g.gstAmount.toLocaleString(`en-IN`, {
                      maximumFractionDigits: 0,
                    })}
                  </p>
                </div>
              </div>
              <div className="py-6 border-y-2 border-slate-50">
                <div className="flex justify-between items-center">
                  <div className="space-y-0.5">
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                      {formData.includeGST
                        ? `Net Quotation Value`
                        : `Net Price (Inclusive of 8.9% GST)`}
                    </span>
                    <p className="text-xs font-bold text-slate-500 italic">
                      {formData.includeGST
                        ? `(Inclusive of all Taxes)`
                        : `(GST Included)`}
                    </p>
                  </div>
                  <span className="font-black text-2xl text-[#0050A0]">
                    {`₹ `}
                    {g.netPrice.toLocaleString(`en-IN`, {
                      maximumFractionDigits: 0,
                    })}
                  </span>
                </div>
              </div>
              <div className="pt-8 mt-4">
                <div className="bg-slate-950 p-8 rounded-[2rem] shadow-xl shadow-slate-200 group hover:scale-[1.02] transition-all duration-500 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-[#0050A0]/20 rounded-full blur-3xl -mr-16 -mt-16" />
                  <div className="relative z-10">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mb-2">
                      Final Effective Price
                    </p>
                    <p className="text-5xl font-black tracking-tighter text-white">
                      {`₹ `}
                      {g.netEffectivePrice.toLocaleString(`en-IN`, {
                        maximumFractionDigits: 0,
                      })}
                    </p>
                    <p className="text-[9px] font-bold text-[#E07000] uppercase tracking-widest mt-4 flex items-center gap-2">
                      <IconCircleCheck className="w-3 h-3" />
                      {` Guaranteed Solar Savings`}
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <button
              type="submit"
              disabled={u}
              className="w-full py-6 bg-[#0050A0] text-white rounded-[2rem] font-black uppercase tracking-widest shadow-2xl shadow-[#0050A0]/40 hover:bg-[#003B78] hover:translate-y-[-2px] transition-all flex items-center justify-center gap-3 mt-8 active:scale-95 disabled:opacity-50 disabled:pointer-events-none"
            >
              {u ? (
                <IconLoaderCircle className="w-6 h-6 animate-spin" />
              ) : (
                <React.Fragment>
                  <IconSave className="w-5 h-5" />
                  {id ? `Update Proposal` : `Launch Proposal`}
                </React.Fragment>
              )}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};
export { QuotationForm };
