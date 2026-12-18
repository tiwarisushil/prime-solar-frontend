import { useAuth } from "./Auth.jsx";
import {
  useNavigate,
  axios,
  toast,
  A9,
  G9,
  F9,
  IconLoaderCircle,
  IconUpload,
  IconUserCheck,
  IconTrash,
  IconPlus,
  IconSearch,
  IconUser,
  IconFunnel,
  IconRotateCcw,
  K9,
  q9,
  IconCalendar,
  IconArrowUpDown,
  IconPhone,
  IconMail,
  IconMapPin,
  IconClock,
  IconSquarePen,
  IconSparkles,
  IconBookOpen,
  IconX,
  IconFileSpreadsheet,
  IconDownload,
  IconCircleAlert,
  IconCamera,
  IconFileText,
  IconSmartphone,
  IconZap,
  IconBriefcase,
  IconTarget,
  IconCreditCard,
} from "../vendor/runtime.js";
import React from "react";
import { SearchSelect } from "./SearchSelect.jsx";
import { ConfirmDialog } from "./ConfirmDialog.jsx";
import { API_ORIGIN } from "../config.js";
const Contacts = () => {
  let { user: user } = useAuth(),
    t = user?.role === `admin`,
    navigate = useNavigate(),
    [contacts, setContacts] = React.useState([]),
    [loading, setLoading] = React.useState(true),
    [s, c] = React.useState(``),
    [l, u] = React.useState(``),
    [d, f] = React.useState(1),
    [p, m] = React.useState(0),
    [h, g] = React.useState(1),
    [_, y] = React.useState(false),
    b = React.useRef(null),
    [x, S] = React.useState({
      status: `All`,
      subStatus: `All`,
      assignment: `All`,
      monthlyBill: `All`,
      source: `All`,
      fromDate: ``,
      toDate: ``,
    }),
    [C, w] = React.useState({
      key: `createdAt`,
      direction: `desc`,
    }),
    [T, E] = React.useState(false),
    [D, O] = React.useState(false),
    [k, A] = React.useState(false),
    [j, M] = React.useState([]),
    [N, P] = React.useState([]),
    [F, I] = React.useState([]),
    [ee, L] = React.useState([]),
    [R, z] = React.useState(``),
    [B, te] = React.useState(`manual`),
    [ne, V] = React.useState(`10`),
    [re, ie] = React.useState(false),
    [ae, H] = React.useState(false),
    [oe, U] = React.useState(null),
    [W, se] = React.useState({
      callingStatus: ``,
      subStatus: ``,
      remarks: ``,
      callBackDate: ``,
      callBackTime: ``,
    }),
    [ce, le] = React.useState(`project`),
    [G, ue] = React.useState({
      name: ``,
      email: ``,
      consumerNumber: ``,
      phone: ``,
      address: ``,
      monthlyBill: `Below 1800 rs`,
      solarCapacity: ``,
      roofType: `RCC`,
      propertyType: `Residential`,
      quotationAmount: ``,
      technicalRemarks: ``,
      companyName: ``,
      companyAddress: ``,
      gstNumber: ``,
      remarks: ``,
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
      assignedTo: ``,
    }),
    [de, fe] = React.useState(false),
    [pe, me] = React.useState({
      name: ``,
      phone: ``,
      email: ``,
      consumerNumber: ``,
      address: ``,
      monthlyBill: `Below 1800 rs`,
      callingStatus: ``,
      subStatus: ``,
      remarks: ``,
      source: `Direct`,
      referredByStaff: ``,
      referredByCustomer: ``,
      paymentMode: `Direct`,
    }),
    [he, ge] = React.useState([]),
    [_e, ve] = React.useState(``),
    [ye, be] = React.useState({
      isOpen: false,
      title: ``,
      message: ``,
      onConfirm: () => {},
    }),
    xe = async () => {
      try {
        let n = {
            headers: {
              Authorization: `Bearer ${user.token}`,
            },
          },
          r = await axios.get(`${API_ORIGIN}/api/staff`, n);
        I(r.data);
        let i = r.data.filter(
          (e) => e.role === `telecaller` && e.status === `active`,
        );
        if ((P(i), t)) {
          let e = await axios.get(`${API_ORIGIN}/api/leads`, n);
          L(e.data);
        }
      } catch (e) {
        console.error(e);
        toast.error(`Failed to load static data`);
      }
    },
    Se = async () => {
      try {
        setLoading(true);
        let t = {
            headers: {
              Authorization: `Bearer ${user.token}`,
            },
          },
          n = new URLSearchParams({
            page: d,
            limit: 50,
            search: s,
            telecallerSearchTerm: l,
            status: x.status,
            subStatus: x.subStatus,
            assignment: x.assignment,
            monthlyBill: x.monthlyBill,
            source: x.source,
            fromDate: x.fromDate,
            toDate: x.toDate,
            sortBy: C.key,
            sortDir: C.direction,
          }),
          r = await axios.get(`${API_ORIGIN}/api/contacts?${n.toString()}`, t);
        setContacts(r.data.contacts || []);
        m(r.data.totalContacts || 0);
        g(r.data.totalPages || 1);
      } catch (e) {
        console.error(e);
        toast.error(`Failed to load contacts`);
      } finally {
        setLoading(false);
      }
    };
  React.useEffect(() => {
    xe();
  }, []);
  React.useEffect(() => {
    let e = setTimeout(() => {
      Se();
    }, 300);
    return () => clearTimeout(e);
  }, [d, s, l, x, C]);
  React.useEffect(() => {
    let e = (e) => {
      b.current && !b.current.contains(e.target) && y(false);
    };
    document.addEventListener(`mousedown`, e);
    return () => document.removeEventListener(`mousedown`, e);
  }, []);
  let Ce = (e) => {
      me({
        ...pe,
        [e.target.name]: e.target.value,
      });
    },
    we = async (t) => {
      t.preventDefault();
      fe(true);
      let n = toast.loading(`Adding contact...`);
      try {
        let t = {
            headers: {
              Authorization: `Bearer ${user.token}`,
            },
          },
          { data: data } = await axios.post(
            `${API_ORIGIN}/api/contacts`,
            pe,
            t,
          );
        toast.success(`Contact Added!`, {
          id: n,
        });
        setContacts((e) => [data, ...e]);
        E(false);
        me({
          name: ``,
          phone: ``,
          email: ``,
          address: ``,
          monthlyBill: `Below 1800 rs`,
          callingStatus: ``,
          subStatus: ``,
          remarks: ``,
          source: `Direct`,
          referredByStaff: ``,
          referredByCustomer: ``,
          paymentMode: `Direct`,
        });
      } catch (e) {
        let t = e.response?.data?.message || e.message;
        toast.error(`Failed to add contact: ` + t, {
          id: n,
        });
      } finally {
        fe(false);
      }
    },
    Te = (e) => {
      let t = e.target.files[0];
      if (!t) return;
      ve(t.name);
      let n = new FileReader();
      n.onload = (e) => {
        try {
          let t = A9(new Uint8Array(e.target.result), {
              type: `array`,
            }),
            n = t.SheetNames[0],
            r = t.Sheets[n],
            i = G9.sheet_to_json(r, {
              header: 1,
            });
          if (i.length < 2) {
            toast.error(`File appears to be empty or missing headers`);
            return;
          }
          let a = Array.from(i[0] || []).map((e) =>
              String(e || ``)
                .trim()
                .toLowerCase(),
            ),
            o = a.findIndex(
              (e) =>
                e &&
                (e === `full_name` ||
                  e === `name` ||
                  e === `full name` ||
                  e === `customer` ||
                  e === `customer name`),
            );
          o === -1 &&
            (o = a.findIndex(
              (e) =>
                e &&
                e.includes(`name`) &&
                !e.includes(`ad_name`) &&
                !e.includes(`adset_name`) &&
                !e.includes(`campaign_name`) &&
                !e.includes(`form_name`),
            ));
          let s = a.findIndex(
            (e) =>
              e &&
              (e === `phone_number` ||
                e === `phone` ||
                e === `mobile` ||
                e === `contact number` ||
                e === `whatsapp`),
          );
          s === -1 &&
            (s = a.findIndex(
              (e) =>
                e &&
                (e.includes(`phone`) ||
                  e.includes(`mobile`) ||
                  e.includes(`number`) ||
                  e.includes(`contact`)),
            ));
          let c = a.findIndex((e) => e && e === `address`);
          c === -1 &&
            (c = a.findIndex((e) => e && (e === `city` || e === `location`)));
          c === -1 &&
            (c = a.findIndex(
              (e) =>
                e &&
                (e === `zip_code` ||
                  e === `zipcode` ||
                  e === `pincode` ||
                  e === `pin code`),
            ));
          c === -1 &&
            (c = a.findIndex(
              (e) =>
                e &&
                (e.includes(`address`) ||
                  e.includes(`location`) ||
                  e.includes(`city`)),
            ));
          c === -1 &&
            (c = a.findIndex(
              (e) => e && (e.includes(`zip`) || e.includes(`pin`)),
            ));
          let l = a.findIndex(
              (e) =>
                e &&
                (e === `monthly bill` ||
                  e === `e-bill` ||
                  e === `bill` ||
                  e.includes(`बिजली_बिल`) ||
                  e.includes(`bill`)),
            ),
            u = a.findIndex(
              (e) =>
                e &&
                (e === `email` ||
                  e === `email_address` ||
                  e === `mail` ||
                  e.includes(`email`)),
            ),
            d = a.findIndex(
              (e) =>
                e &&
                (e.includes(`calling status`) ||
                  e.includes(`calling_status`) ||
                  e === `calling status`),
            ),
            f = a.findIndex(
              (e) =>
                e &&
                (e.includes(`sub status`) ||
                  e.includes(`sub_status`) ||
                  e === `substatus`),
            ),
            p = a.findIndex(
              (e) => e && (e.includes(`remark`) || e === `remarks`),
            );
          if (
            (o === -1 && (o = 0),
            s === -1 && (s = a.length > 1 ? 1 : -1),
            o === -1 || s === -1 || o === s)
          ) {
            toast.error(
              `Could not auto-detect Name and Phone columns. Please ensure your file has columns representing Name and Phone/Mobile.`,
            );
            return;
          }
          let m = [];
          for (let e = 1; e < i.length; e++) {
            let t = i[e];
            if (!t || t.length === 0) continue;
            let n = o !== -1 && t[o] ? String(t[o]).trim() : ``,
              r = s !== -1 && t[s] ? String(t[s]).trim() : ``,
              a = u !== -1 && t[u] ? String(t[u]).trim() : ``,
              h = c !== -1 && t[c] ? String(t[c]).trim() : ``,
              g = d !== -1 && t[d] ? String(t[d]).trim() : ``,
              _ = f !== -1 && t[f] ? String(t[f]).trim() : ``,
              v = p !== -1 && t[p] ? String(t[p]).trim() : ``,
              y = `0-1000`,
              b = [`Below 1800 rs`, `1800- 3000`, `3000-5000`, `Above 5000`];
            if (l !== -1 && t[l]) {
              let e = String(t[l]).trim();
              b.includes(e) && (y = e);
            }
            n &&
              r &&
              m.push({
                name: n,
                phone: r,
                email: a,
                address: h,
                monthlyBill: y,
                callingStatus: g,
                subStatus: _,
                remarks: v,
              });
          }
          m.length === 0
            ? toast.error(`No valid rows found (Name & Phone are required)`)
            : (ge(m),
              toast.success(`${m.length} contacts parsed successfully!`));
        } catch (e) {
          console.error(e);
          toast.error(`Failed to parse file: ` + e.message);
        }
      };
      n.readAsArrayBuffer(t);
      e.target.value = ``;
    },
    Ee = () => {
      let e = [
          [`Name`, `Phone`, `Email`, `Address`, `Monthly Bill`, `Remarks`],
        ],
        t = [
          [
            `Sushil Kumar`,
            `9876543210`,
            `sushil@example.com`,
            `123, Eco Street, Jaipur, Rajasthan`,
            `1001-3000`,
            `Interested in 5kW solar system`,
          ],
          [
            `Amit Sharma`,
            `9123456789`,
            `amit@example.com`,
            `456, Solar Sector, Noida, UP`,
            `Below 1800 rs`,
            `Call back tomorrow morning`,
          ],
        ],
        n = [...e, ...t];
      try {
        let e = G9.book_new(),
          t = G9.aoa_to_sheet(n);
        t[`!cols`] = [
          {
            wch: 20,
          },
          {
            wch: 15,
          },
          {
            wch: 25,
          },
          {
            wch: 40,
          },
          {
            wch: 15,
          },
          {
            wch: 35,
          },
        ];
        G9.book_append_sheet(e, t, `Contacts Template`);
        F9(e, `sample_contacts.xlsx`);
        toast.success(`Excel template downloaded successfully!`);
      } catch (e) {
        console.error(e);
        toast.error(`Failed to generate template Excel file`);
      }
    },
    De = async () => {
      if (he.length === 0) return;
      fe(true);
      let t = toast.loading(`Uploading ${he.length} contacts...`);
      try {
        let n = {
          headers: {
            Authorization: `Bearer ${user.token}`,
          },
        };
        await axios.post(`${API_ORIGIN}/api/contacts/bulk`, he, n);
        toast.success(`All contacts uploaded successfully!`, {
          id: t,
        });
        Se();
        O(false);
        ge([]);
        ve(``);
      } catch (e) {
        let n = e.response?.data?.message || e.message;
        toast.error(`Failed to upload contacts: ` + n, {
          id: t,
        });
      } finally {
        fe(false);
      }
    },
    Oe = (t) => {
      be({
        isOpen: true,
        title: `Delete Contact?`,
        message: `Are you sure you want to delete this contact? This action cannot be undone.`,
        onConfirm: async () => {
          fe(true);
          let n = toast.loading(`Deleting contact...`);
          try {
            let r = {
              headers: {
                Authorization: `Bearer ${user.token}`,
              },
            };
            await axios.delete(`${API_ORIGIN}/api/contacts/${t}`, r);
            toast.success(`Contact deleted`, {
              id: n,
            });
            Se();
          } catch (e) {
            let t = e.response?.data?.message || e.message;
            toast.error(`Failed to delete contact: ` + t, {
              id: n,
            });
          } finally {
            fe(false);
          }
        },
      });
    },
    ke = () => {
      j.length !== 0 &&
        be({
          isOpen: true,
          title: `Delete Selected Contacts?`,
          message: `Are you sure you want to delete ${j.length} contacts? This action cannot be undone.`,
          onConfirm: async () => {
            fe(true);
            let t = toast.loading(`Deleting contacts...`);
            try {
              let n = {
                headers: {
                  Authorization: `Bearer ${user.token}`,
                },
                data: {
                  contactIds: j,
                },
              };
              await axios.delete(`${API_ORIGIN}/api/contacts/bulk`, n);
              toast.success(`${j.length} contacts deleted`, {
                id: t,
              });
              M([]);
              Se();
            } catch (e) {
              let n = e.response?.data?.message || e.message;
              toast.error(`Failed to delete contacts: ` + n, {
                id: t,
              });
            } finally {
              fe(false);
            }
          },
        });
    },
    Ae = () => {
      j.length > 0 ? te(`manual`) : te(`all_filtered`);
      V(`10`);
      z(``);
      A(true);
    },
    je = async (t) => {
      t.preventDefault();
      let n = [];
      if (B === `manual`) n = j;
      else if (B === `all_filtered`) {
        let t = {
            headers: {
              Authorization: `Bearer ${user.token}`,
            },
          },
          r = new URLSearchParams({
            fetchAll: `true`,
            search: s,
            telecallerSearchTerm: l,
            status: x.status,
            subStatus: x.subStatus,
            assignment: x.assignment,
            monthlyBill: x.monthlyBill,
            source: x.source,
            fromDate: x.fromDate,
            toDate: x.toDate,
          });
        n = (
          await axios.get(`${API_ORIGIN}/api/contacts?${r.toString()}`, t)
        ).data
          .slice(0, parseInt(ne, 10) || 0)
          .map((e) => e._id);
      } else if (B === `unassigned_filtered`) {
        let t = {
            headers: {
              Authorization: `Bearer ${user.token}`,
            },
          },
          r = new URLSearchParams({
            fetchAll: `true`,
            search: s,
            telecallerSearchTerm: l,
            status: x.status,
            subStatus: x.subStatus,
            assignment: `Unassigned`,
            monthlyBill: x.monthlyBill,
            source: x.source,
            fromDate: x.fromDate,
            toDate: x.toDate,
          });
        n = (
          await axios.get(`${API_ORIGIN}/api/contacts?${r.toString()}`, t)
        ).data
          .slice(0, parseInt(ne, 10) || 0)
          .map((e) => e._id);
      }
      if (n.length === 0) {
        toast.error(
          B === `manual`
            ? `No contacts selected`
            : B === `all_filtered`
              ? `No filtered contacts matching current parameters`
              : `No unassigned contacts available to assign`,
        );
        return;
      }
      fe(true);
      let r = toast.loading(`Assigning contacts...`);
      try {
        let t = {
          headers: {
            Authorization: `Bearer ${user.token}`,
          },
        };
        await axios.patch(
          `${API_ORIGIN}/api/contacts/assign`,
          {
            contactIds: n,
            assignedTo: R === `unassign` ? null : R || null,
          },
          t,
        );
        toast.success(`Assignment updated successfully!`, {
          id: r,
        });
        Se();
        M([]);
        A(false);
        z(``);
      } catch (e) {
        let t = e.response?.data?.message || e.message;
        toast.error(`Failed to assign contacts: ` + t, {
          id: r,
        });
      } finally {
        fe(false);
      }
    },
    Me = async (t) => {
      if ((t.preventDefault(), !oe)) return;
      let n =
        W.subStatus === `Call Back` ||
        W.subStatus === `Meeting Scheduled` ||
        W.callingStatus === `Meeting Scheduled`;
      if (n && (!W.callBackDate || !W.callBackTime)) {
        toast.error(
          `Please select both ${W.subStatus === `Call Back` ? `callback` : `meeting`} date and time`,
        );
        return;
      }
      fe(true);
      let r = toast.loading(`Updating status...`);
      try {
        let t = {
            headers: {
              Authorization: `Bearer ${user.token}`,
            },
          },
          a = {
            callingStatus: W.callingStatus,
            subStatus: W.subStatus,
            remarks: W.remarks,
          };
        n && (a.callBackDate = new Date(`${W.callBackDate}T${W.callBackTime}`));
        let { data: data } = await axios.patch(
          `${API_ORIGIN}/api/contacts/${oe._id}`,
          a,
          t,
        );
        toast.success(`Contact updated successfully!`, {
          id: r,
        });
        setContacts((e) =>
          e.map((e) =>
            e._id === oe._id
              ? {
                  ...e,
                  ...data,
                }
              : e,
          ),
        );
        ie(false);
        U(null);
      } catch (e) {
        let t = e.response?.data?.message || e.message;
        toast.error(`Failed to update contact: ` + t, {
          id: r,
        });
      } finally {
        fe(false);
      }
    },
    Ne = async (t) => {
      if ((t.preventDefault(), !oe)) return;
      fe(true);
      let n = toast.loading(`Converting to Lead...`);
      try {
        let t = {
            headers: {
              Authorization: `Bearer ${user.token}`,
            },
          },
          { data: data } = await axios.post(
            `${API_ORIGIN}/api/contacts/${oe._id}/convert`,
            G,
            t,
          );
        toast.success(`Lead created and Contact converted!`, {
          id: n,
        });
        setContacts((e) =>
          e.map((e) =>
            e._id === oe._id
              ? {
                  ...e,
                  status: `Converted`,
                  remarks: G.remarks || e.remarks,
                }
              : e,
          ),
        );
        H(false);
        U(null);
      } catch (e) {
        let t = e.response?.data?.message || e.message;
        toast.error(`Failed to convert contact: ` + t, {
          id: n,
        });
      } finally {
        fe(false);
      }
    },
    Pe = (e) => {
      if ((U(e), e.subStatus === `Call Back` && e.callBackDate)) {
        let t = new Date(e.callBackDate);
        se({
          callingStatus: e.callingStatus || ``,
          subStatus: e.subStatus || ``,
          remarks: ``,
          callBackDate: t.toISOString().split(`T`)[0],
          callBackTime: t.toTimeString().slice(0, 5),
        });
      } else
        se({
          callingStatus: e.callingStatus || ``,
          subStatus: e.subStatus || ``,
          remarks: ``,
          callBackDate: ``,
          callBackTime: ``,
        });
      ie(true);
    },
    Fe = (e) => {
      U(e);
      ue({
        name: e.name || ``,
        email: e.email || ``,
        consumerNumber: e.consumerNumber || ``,
        phone: e.phone || ``,
        address: e.address || ``,
        solarCapacity: ``,
        roofType: `RCC`,
        propertyType: `Residential`,
        quotationAmount: ``,
        technicalRemarks: ``,
        companyName: ``,
        companyAddress: ``,
        gstNumber: ``,
        remarks: e.remarks || ``,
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
        assignedTo: ``,
      });
      le(`project`);
      H(true);
    },
    Ie = (e) => {
      let t = e.target.files[0];
      if (t) {
        let e = new FileReader();
        e.onloadend = () => {
          ue((t) => ({
            ...t,
            personalInfo: {
              ...t.personalInfo,
              profileImage: e.result,
            },
          }));
        };
        e.readAsDataURL(t);
      }
    },
    Le = (e) => {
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
          ue((e) => ({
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
    Re = (e) => {
      ue((t) => ({
        ...t,
        personalInfo: {
          ...t.personalInfo,
          additionalImages: t.personalInfo.additionalImages.filter(
            (t, n) => n !== e,
          ),
        },
      }));
    },
    ze = (e) => {
      e.target.checked ? M(contacts.map((e) => e._id)) : M([]);
    },
    Be = (e) => {
      M((t) => (t.includes(e) ? t.filter((t) => t !== e) : [...t, e]));
    },
    Ve = (e) => {
      let t = `asc`;
      C.key === e && C.direction === `asc` && (t = `desc`);
      w({
        key: e,
        direction: t,
      });
    },
    He =
      (x.status === `All` ? 0 : 1) +
      (x.assignment === `All` ? 0 : 1) +
      (x.monthlyBill === `All` ? 0 : 1) +
      (x.source === `All` ? 0 : 1) +
      +!!x.fromDate +
      +!!x.toDate,
    Ue = d * 50,
    We = Ue - 50;
  React.useEffect(() => {
    f(1);
  }, [s, x]);
  return loading ? (
    <div className="flex flex-col items-center justify-center h-64 gap-4">
      <IconLoaderCircle className="w-8 h-8 text-[#0050A0] animate-spin" />
      <p className="text-xs font-black text-slate-600 uppercase tracking-widest">
        Loading Overall Leads...
      </p>
    </div>
  ) : (
    <div className="space-y-6 lg:space-y-8 animate-in fade-in duration-500 pb-28 relative">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">
            {t ? `Overall Leads Directory` : `My Overall Leads`}
          </h1>
          <p className="text-slate-600 text-sm font-bold">
            {t
              ? `Manage calling databases, bulk import excel sheets and assign tasks`
              : `Call clients, update logs, and convert prospective databases to leads`}
          </p>
        </div>
        {t && (
          <div className="flex items-center gap-3">
            <button
              onClick={() => O(true)}
              className="btn-secondary flex items-center gap-2 self-start md:self-center"
            >
              <IconUpload className="w-4 h-4" />
              {`Bulk Import (Excel/CSV)`}
            </button>
            <button
              onClick={Ae}
              className="btn-secondary flex items-center gap-2 self-start md:self-center"
            >
              <IconUserCheck className="w-4 h-4" />
              Assign to Lead Relationship Manager
            </button>
            {j.length > 0 && (
              <button
                onClick={ke}
                className="bg-red-50 text-red-600 hover:bg-red-100 border border-red-200 px-4 py-2.5 rounded-xl font-bold transition-all text-xs uppercase tracking-wider flex items-center gap-2 self-start md:self-center"
              >
                <IconTrash className="w-4 h-4" />
                {`Delete Selected (`}
                {j.length}
                {`)`}
              </button>
            )}
            <button
              onClick={() => E(true)}
              className="btn-primary flex items-center gap-2 self-start md:self-center shadow-lg shadow-[#0050A0]/10"
            >
              <IconPlus className="w-4 h-4" />
              Add Overall Lead
            </button>
          </div>
        )}
      </div>
      <div className="glass-card p-4 flex flex-col lg:flex-row items-center gap-4">
        <div className="relative flex-1 w-full">
          <IconSearch className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
          <input
            type="text"
            placeholder="Search by name, phone or address..."
            value={s}
            onChange={(e) => c(e.target.value)}
            className="input-field pl-10"
          />
        </div>
        {t && (
          <div className="relative flex-1 w-full">
            <IconUser className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <input
              type="text"
              placeholder="Search by manager name..."
              value={l}
              onChange={(e) => {
                u(e.target.value);
                f(1);
              }}
              className="input-field pl-10 w-full"
            />
          </div>
        )}
        <div className="relative w-full lg:w-auto" ref={b}>
          <button
            onClick={() => y(!_)}
            className={`flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border transition-all text-xs font-bold uppercase tracking-wider w-full lg:w-auto ${He > 0 ? `bg-[#0050A0]/5 border-[#0050A0] text-[#0050A0]` : `bg-white border-slate-200 text-slate-600 hover:border-slate-400`}`}
          >
            <IconFunnel className="w-4 h-4" />
            Filters
            {He > 0 && (
              <span className="w-5 h-5 bg-[#0050A0] text-white rounded-full flex items-center justify-center text-[10px]">
                {He}
              </span>
            )}
          </button>
          {_ && (
            <div className="absolute right-0 mt-3 w-80 bg-white rounded-2xl shadow-2xl border border-slate-100 z-50 p-6 animate-in zoom-in-95 duration-200">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-bold text-slate-900">Refine Results</h3>
                <button
                  onClick={() => {
                    S({
                      status: `All`,
                      subStatus: `All`,
                      assignment: `All`,
                      monthlyBill: `All`,
                      source: `All`,
                      fromDate: ``,
                      toDate: ``,
                    });
                    y(false);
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
                    Calling Status
                  </label>
                  <select
                    value={x.status}
                    onChange={(e) =>
                      S({
                        ...x,
                        status: e.target.value,
                      })
                    }
                    className="input-field bg-slate-50 border-none w-full"
                  >
                    <option value="All">All Calling Statuses</option>
                    {K9.map((e) => (
                      <option key={e} value={e}>
                        {e}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest">
                    Sub Status
                  </label>
                  <select
                    value={x.subStatus}
                    onChange={(e) =>
                      S({
                        ...x,
                        subStatus: e.target.value,
                      })
                    }
                    className="input-field bg-slate-50 border-none w-full"
                  >
                    <option value="All">All Sub Statuses</option>
                    {q9.map((e) => (
                      <option key={e} value={e}>
                        {e}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest">
                    Assignment
                  </label>
                  <select
                    value={x.assignment}
                    onChange={(e) =>
                      S({
                        ...x,
                        assignment: e.target.value,
                      })
                    }
                    className="input-field bg-slate-50 border-none w-full"
                  >
                    <option value="All">All Overall Leads</option>
                    <option value="Assigned">Assigned</option>
                    <option value="Unassigned">Unassigned</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest">
                    Monthly E-Bill
                  </label>
                  <select
                    value={x.monthlyBill}
                    onChange={(e) =>
                      S({
                        ...x,
                        monthlyBill: e.target.value,
                      })
                    }
                    className="input-field bg-slate-50 border-none w-full"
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
                    value={x.source}
                    onChange={(e) =>
                      S({
                        ...x,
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
                        value={x.fromDate}
                        onChange={(e) =>
                          S({
                            ...x,
                            fromDate: e.target.value,
                          })
                        }
                        className="input-field text-xs py-2 px-3 bg-slate-50 border-none w-full"
                      />
                    </div>
                    <div className="space-y-1">
                      <p className="text-[9px] text-slate-500 font-bold uppercase ml-1">
                        To
                      </p>
                      <input
                        type="date"
                        value={x.toDate}
                        onChange={(e) =>
                          S({
                            ...x,
                            toDate: e.target.value,
                          })
                        }
                        className="input-field text-xs py-2 px-3 bg-slate-50 border-none w-full"
                      />
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => y(false)}
                  className="w-full btn-primary justify-center py-3 text-[10px] uppercase tracking-widest shadow-lg shadow-[#0050A0]/20 mt-2"
                >
                  Apply Filters
                </button>
              </div>
            </div>
          )}
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-slate-50 rounded-xl border border-slate-100 self-start lg:self-center">
          <IconUserCheck className="w-4 h-4 text-[#0050A0]" />
          <span className="text-[10px] font-black uppercase text-slate-600 tracking-widest">
            {p}
            {` Overall Leads Found`}
          </span>
        </div>
      </div>
      <div className="bg-white rounded-[2rem] border border-slate-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto overflow-y-auto max-h-[60vh] custom-scrollbar relative">
          <table className="w-full text-left border-collapse">
            <thead className="sticky top-0 z-20 bg-slate-50 shadow-sm outline outline-1 outline-slate-200">
              <tr className="border-b border-slate-200">
                {t && (
                  <th className="px-4 py-3 w-10 text-center bg-slate-50">
                    <input
                      type="checkbox"
                      onChange={ze}
                      checked={
                        contacts.length > 0 && j.length === contacts.length
                      }
                      disabled={contacts.length === 0}
                      className="rounded border-slate-300 text-[#0050A0] focus:ring-[#0050A0] w-4 h-4 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                    />
                  </th>
                )}
                <th
                  className="px-4 py-3 text-[10px] font-black text-slate-500 uppercase tracking-widest cursor-pointer hover:bg-slate-100 transition-colors bg-slate-50"
                  onClick={() => Ve(`name`)}
                >
                  {`Name `}
                  <IconArrowUpDown
                    className={`w-3 h-3 inline-block ml-1 ${C.key === `name` ? `text-[#0050A0]` : `text-slate-300 opacity-50`}`}
                  />
                </th>
                <th
                  className="px-4 py-3 text-[10px] font-black text-slate-500 uppercase tracking-widest cursor-pointer hover:bg-slate-100 transition-colors bg-slate-50"
                  onClick={() => Ve(`phone`)}
                >
                  {`Phone `}
                  <IconArrowUpDown
                    className={`w-3 h-3 inline-block ml-1 ${C.key === `phone` ? `text-[#0050A0]` : `text-slate-300 opacity-50`}`}
                  />
                </th>
                <th
                  className="px-4 py-3 text-[10px] font-black text-slate-500 uppercase tracking-widest cursor-pointer hover:bg-slate-100 transition-colors bg-slate-50"
                  onClick={() => Ve(`address`)}
                >
                  {`Address `}
                  <IconArrowUpDown
                    className={`w-3 h-3 inline-block ml-1 ${C.key === `address` ? `text-[#0050A0]` : `text-slate-300 opacity-50`}`}
                  />
                </th>
                <th
                  className="px-4 py-3 text-[10px] font-black text-slate-500 uppercase tracking-widest cursor-pointer hover:bg-slate-100 transition-colors bg-slate-50"
                  onClick={() => Ve(`monthlyBill`)}
                >
                  {`E-Bill `}
                  <IconArrowUpDown
                    className={`w-3 h-3 inline-block ml-1 ${C.key === `monthlyBill` ? `text-[#0050A0]` : `text-slate-300 opacity-50`}`}
                  />
                </th>
                <th
                  className="px-4 py-3 text-[10px] font-black text-slate-500 uppercase tracking-widest cursor-pointer hover:bg-slate-100 transition-colors bg-slate-50"
                  onClick={() => Ve(`callingStatus`)}
                >
                  {`Calling Status `}
                  <IconArrowUpDown
                    className={`w-3 h-3 inline-block ml-1 ${C.key === `callingStatus` ? `text-[#0050A0]` : `text-slate-300 opacity-50`}`}
                  />
                </th>
                <th
                  className="px-4 py-3 text-[10px] font-black text-slate-500 uppercase tracking-widest cursor-pointer hover:bg-slate-100 transition-colors bg-slate-50"
                  onClick={() => Ve(`subStatus`)}
                >
                  {`Sub Status `}
                  <IconArrowUpDown
                    className={`w-3 h-3 inline-block ml-1 ${C.key === `subStatus` ? `text-[#0050A0]` : `text-slate-300 opacity-50`}`}
                  />
                </th>
                <th
                  className="px-4 py-3 text-[10px] font-black text-slate-500 uppercase tracking-widest cursor-pointer hover:bg-slate-100 transition-colors bg-slate-50"
                  onClick={() => Ve(`assignedTo`)}
                >
                  {`Assigned To `}
                  <IconArrowUpDown
                    className={`w-3 h-3 inline-block ml-1 ${C.key === `assignedTo` ? `text-[#0050A0]` : `text-slate-300 opacity-50`}`}
                  />
                </th>
                <th
                  className="px-4 py-3 text-[10px] font-black text-slate-500 uppercase tracking-widest cursor-pointer hover:bg-slate-100 transition-colors bg-slate-50"
                  onClick={() => Ve(`source`)}
                >
                  {`Source `}
                  <IconArrowUpDown
                    className={`w-3 h-3 inline-block ml-1 ${C.key === `source` ? `text-[#0050A0]` : `text-slate-300 opacity-50`}`}
                  />
                </th>
                <th
                  className="px-4 py-3 text-[10px] font-black text-slate-500 uppercase tracking-widest cursor-pointer hover:bg-slate-100 transition-colors bg-slate-50"
                  onClick={() => Ve(`remarks`)}
                >
                  {`Remarks `}
                  <IconArrowUpDown
                    className={`w-3 h-3 inline-block ml-1 ${C.key === `remarks` ? `text-[#0050A0]` : `text-slate-300 opacity-50`}`}
                  />
                </th>
                <th className="px-4 py-3 text-[10px] font-black text-slate-500 uppercase tracking-widest text-right bg-slate-50">
                  Action
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {contacts.map((e) => (
                <tr
                  key={e._id}
                  className="hover:bg-slate-50/50 transition-colors group"
                >
                  {t && (
                    <td className="px-4 py-3.5 text-center">
                      <input
                        type="checkbox"
                        checked={j.includes(e._id)}
                        onChange={() => Be(e._id)}
                        title="Select for assignment"
                        className="rounded border-slate-300 text-[#0050A0] focus:ring-[#0050A0] w-4 h-4 cursor-pointer"
                      />
                    </td>
                  )}
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center font-bold text-xs text-[#0050A0] shrink-0 shadow-sm">
                        {e.name.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <div
                          onClick={() =>
                            navigate(`/dashboard/contacts/${e._id}`)
                          }
                          className="text-xs font-bold text-slate-900 uppercase tracking-tight hover:text-[#0050A0] hover:underline cursor-pointer"
                        >
                          {e.name}
                        </div>
                        {e.leadId && (
                          <div className="mt-0.5">
                            <span className="text-[9px] font-black text-[#0050A0] bg-[#0050A0]/10 px-1.5 py-0.5 rounded-md uppercase tracking-widest inline-block">
                              {e.leadId}
                            </span>
                          </div>
                        )}
                        <div
                          className="flex items-center gap-1 text-[9px] text-slate-400 font-bold uppercase mt-0.5"
                          title="Creation Details"
                        >
                          <IconCalendar className="w-2.5 h-2.5 shrink-0 text-slate-400" />
                          <span>
                            {new Date(e.createdAt).toLocaleString(`en-GB`, {
                              dateStyle: `short`,
                              timeStyle: `short`,
                            })}
                          </span>
                          {e.createdBy?.name && (
                            <span className="text-slate-500 font-black text-[8px] px-1.5 py-0.5 bg-slate-100 rounded ml-1 tracking-wider whitespace-nowrap">
                              {`BY: `}
                              {e.createdBy.name.split(` `)[0].toUpperCase()}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3.5">
                    <div className="flex flex-col gap-0.5">
                      <div className="flex items-center gap-1.5 text-xs text-slate-600 font-semibold whitespace-nowrap">
                        <IconPhone className="w-3.5 h-3.5 text-slate-400" />
                        {e.phone}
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
                    </div>
                  </td>
                  <td className="px-4 py-3.5">
                    <div
                      className="flex items-center gap-1.5 text-xs text-slate-600 font-semibold max-w-[140px] truncate"
                      title={e.address}
                    >
                      <IconMapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      {e.address}
                    </div>
                  </td>
                  <td className="px-4 py-3.5">
                    <span className="px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-wider bg-slate-100 text-slate-600 inline-block">
                      {e.monthlyBill || `Below 1800 rs`}
                    </span>
                  </td>
                  <td className="px-4 py-3.5">
                    <span className="text-[11px] font-bold text-slate-800 bg-slate-100 px-2 py-1 rounded-md">
                      {e.callingStatus || `New`}
                    </span>
                    <div
                      className="flex items-center gap-1 text-[9px] text-slate-400 font-bold uppercase mt-2"
                      title="Last update time"
                    >
                      <IconClock className="w-2.5 h-2.5 shrink-0" />
                      <span>
                        {new Date(e.updatedAt).toLocaleString(`en-GB`, {
                          dateStyle: `short`,
                          timeStyle: `short`,
                        })}
                      </span>
                      {e.updatedBy?.name && (
                        <span className="text-[#0050A0] font-black text-[8px] px-1.5 py-0.5 bg-slate-50 border border-slate-100 rounded ml-1 tracking-wider whitespace-nowrap">
                          {`BY: `}
                          {e.updatedBy.name.split(` `)[0].toUpperCase()}
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="px-4 py-3.5">
                    <span className="text-[11px] font-bold text-slate-700">
                      {e.subStatus || `-`}
                    </span>
                    {e.subStatus === `Call Back` && e.callBackDate && (
                      <div
                        className="flex items-center gap-1 text-[9px] text-[#0050A0] font-black uppercase mt-1"
                        title="Scheduled Callback time"
                      >
                        <IconCalendar className="w-2.5 h-2.5 shrink-0" />
                        <span>
                          {`Callback: `}
                          {new Date(e.callBackDate).toLocaleString(`en-GB`, {
                            dateStyle: `short`,
                            timeStyle: `short`,
                          })}
                        </span>
                      </div>
                    )}
                  </td>
                  <td className="px-4 py-3.5">
                    {e.assignedTo ? (
                      <div
                        className="flex items-center gap-1 text-slate-600 font-bold text-xs uppercase truncate max-w-[120px] tracking-tight"
                        title={e.assignedTo.name}
                      >
                        <IconUser className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        <span>{e.assignedTo.name.split(` `)[0]}</span>
                      </div>
                    ) : (
                      <div className="flex items-center gap-1 text-slate-400 font-bold text-xs uppercase tracking-tight">
                        <IconUser className="w-3.5 h-3.5 text-slate-300 shrink-0" />
                        <span>Unassigned</span>
                      </div>
                    )}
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
                    <span
                      className="text-xs font-semibold text-slate-500 italic truncate max-w-[120px] block"
                      title={e.remarks}
                    >
                      {e.remarks || `No remarks`}
                    </span>
                  </td>
                  <td className="px-4 py-3.5 text-right">
                    <div className="flex justify-end items-center gap-2">
                      <a
                        href={`tel:${e.phone}`}
                        className="px-2 py-1 bg-sky-50 hover:bg-sky-500 text-sky-700 hover:text-white border border-sky-100 hover:border-sky-300 rounded-lg transition-all font-black text-[9px] uppercase tracking-wider flex items-center gap-1 active:scale-95 shadow-sm"
                        title={`Call ${e.name}`}
                      >
                        <IconPhone className="w-2.5 h-2.5" />
                        Call
                      </a>
                      {e.status === `Converted` ? (
                        <span className="px-2 py-1 bg-teal-50 text-teal-700 border border-teal-100 rounded-lg text-[9px] font-black uppercase tracking-wider">
                          Lead Active
                        </span>
                      ) : (
                        <React.Fragment>
                          <button
                            onClick={() => Pe(e)}
                            className="px-2 py-1 bg-slate-50 hover:bg-[#0050A0]/5 text-slate-600 hover:text-[#0050A0] border border-slate-100 rounded-lg transition-all font-black text-[9px] uppercase tracking-wider flex items-center gap-1 active:scale-95"
                            title="Update Status / Remarks"
                          >
                            <IconSquarePen className="w-2.5 h-2.5" />
                            Update
                          </button>
                          <button
                            onClick={() => Fe(e)}
                            className="px-2 py-1 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-100 rounded-lg transition-all font-black text-[9px] uppercase tracking-wider flex items-center gap-1 active:scale-95"
                            title="Convert to Lead"
                          >
                            <IconSparkles className="w-2.5 h-2.5" />
                            Convert
                          </button>
                        </React.Fragment>
                      )}
                      {t && (
                        <button
                          onClick={() => Oe(e._id)}
                          className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-all active:scale-95"
                          title="Delete Contact"
                        >
                          <IconTrash className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
              {contacts.length === 0 && (
                <tr>
                  <td colSpan={t ? 10 : 9} className="p-20 text-center">
                    <IconBookOpen className="w-12 h-12 text-slate-200 mx-auto mb-4" />
                    <h3 className="text-lg font-bold text-slate-800">
                      No overall leads found
                    </h3>
                    <p className="text-slate-600 text-sm font-bold uppercase tracking-widest mt-1">
                      {t
                        ? `Add a single overall lead or upload a database to start calling`
                        : `No calls assigned to you. Contact admin for list assignments.`}
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        {p > 0 && (
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-6 p-4 bg-white rounded-2xl shadow-sm border border-slate-100">
            <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest">
              {`Showing `}
              {We + 1}
              {` to `}
              {Math.min(Ue, p)}
              {` of `}
              {p}
              {` entries`}
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => f((e) => Math.max(e - 1, 1))}
                disabled={d === 1}
                className="px-4 py-2 text-[10px] font-black text-slate-600 uppercase tracking-widest bg-white border border-slate-200 rounded-xl disabled:opacity-50 hover:bg-[#0050A0] hover:text-white hover:border-[#0050A0] transition-all shadow-sm"
              >
                Prev
              </button>
              <div className="flex items-center px-4 text-[10px] font-black text-slate-800 bg-white border border-slate-200 rounded-xl shadow-sm">
                {`Page `}
                {d}
                {` / `}
                {h || 1}
              </div>
              <button
                onClick={() => f((e) => Math.min(e + 1, h))}
                disabled={d === h || h === 0}
                className="px-4 py-2 text-[10px] font-black text-slate-600 uppercase tracking-widest bg-white border border-slate-200 rounded-xl disabled:opacity-50 hover:bg-[#0050A0] hover:text-white hover:border-[#0050A0] transition-all shadow-sm"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>
      {t && j.length > 0 && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 w-full max-w-xl px-4 z-40 animate-in slide-in-from-bottom-5 duration-300">
          <div className="backdrop-blur-md bg-white/90 border border-slate-200/80 p-4 rounded-3xl shadow-[0_15px_40px_-5px_rgba(0,0,0,0.15)] flex items-center justify-between gap-4">
            <div className="flex items-center gap-2 pl-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#E07000] animate-pulse" />
              <span className="text-[10px] font-black uppercase tracking-widest text-slate-700">
                {j.length}
                {` Selected`}
              </span>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => M([])}
                className="px-4 py-2.5 text-slate-500 hover:text-slate-800 text-[10px] font-black uppercase tracking-widest"
              >
                Clear
              </button>
              <button
                onClick={Ae}
                className="btn-primary px-5 py-2.5 flex items-center gap-2 rounded-2xl text-[10px] uppercase tracking-widest shadow-lg shadow-[#0050A0]/20"
              >
                <IconUserCheck className="w-4 h-4" />
                Assign Lead Relationship Manager
              </button>
            </div>
          </div>
        </div>
      )}
      {k && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[100] flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white w-full max-w-md rounded-[2rem] md:rounded-[2.5rem] shadow-xl overflow-y-auto max-h-[90vh] my-auto animate-in zoom-in-95 duration-300">
            <div className="p-8 border-b border-slate-100 bg-[#0050A0]/5 rounded-t-[2.5rem] flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-black text-[#0050A0]">
                  Assign Tasks
                </h2>
                <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mt-1">
                  {B === `manual`
                    ? `Assigning ${j.length} contacts manually`
                    : B === `all_filtered`
                      ? `Assigning all ${p} filtered contacts`
                      : `Auto-assigning top contacts`}
                </p>
              </div>
              <button
                onClick={() => A(false)}
                className="p-2 hover:bg-slate-50 rounded-lg transition-all text-slate-500"
              >
                <IconX className="w-6 h-6" />
              </button>
            </div>
            <form onSubmit={je} className="p-8 space-y-6">
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest ml-1">
                    Assignment Scope
                  </label>
                  <div className="grid grid-cols-1 gap-2 bg-slate-50 p-2 rounded-2xl border border-slate-100">
                    {j.length > 0 ? (
                      <button
                        type="button"
                        onClick={() => te(`manual`)}
                        className={`px-4 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all text-left flex justify-between items-center ${B === `manual` ? `bg-[#0050A0] text-white shadow-sm` : `text-slate-600 hover:bg-white`}`}
                      >
                        <span>Selected Contacts Only</span>
                        <span>
                          {j.length}
                          {` Selected`}
                        </span>
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => te(`auto`)}
                        className={`px-4 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all text-left flex justify-between items-center ${B === `auto` ? `bg-[#0050A0] text-white shadow-sm` : `text-slate-600 hover:bg-white`}`}
                      >
                        <span>{`Auto-Assign (Unassigned Only)`}</span>
                        <span>Top X</span>
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => te(`all_filtered`)}
                      className={`px-4 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all text-left flex justify-between items-center ${B === `all_filtered` ? `bg-[#0050A0] text-white shadow-sm` : `text-slate-600 hover:bg-white`}`}
                    >
                      <span>{`All Filtered Contacts (Reassign All)`}</span>
                      <span>
                        {p}
                        {` Total`}
                      </span>
                    </button>
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest ml-1">
                    Select Lead Relationship Manager
                  </label>
                  <SearchSelect
                    required={true}
                    value={R}
                    onChange={(e) => z(e)}
                    options={[
                      {
                        value: `unassign`,
                        label: `Unassigned (Clear assignment)`,
                      },
                      ...N.map((e) => ({
                        value: e._id,
                        label: `${e.name.toUpperCase()} (${e.email})`,
                      })),
                    ]}
                    placeholder="-- Choose Manager --"
                    searchPlaceholder="Search managers..."
                  />
                </div>
                {B === `manual` && (
                  <div className="p-4 bg-slate-50/50 rounded-2xl border border-slate-100 space-y-1 animate-in fade-in duration-200">
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">
                      Description
                    </span>
                    <p className="text-[11px] font-bold text-slate-600 leading-relaxed">
                      {`Manually assigning `}
                      {j.length}
                      {` contact`}
                      {j.length > 1 ? `s` : ``}
                      {` that you selected using the checkboxes.`}
                    </p>
                  </div>
                )}
                {B === `all_filtered` && (
                  <div className="space-y-1.5 animate-in fade-in slide-in-from-top-1 duration-200">
                    <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest ml-1">{`Number of Contacts to Reassign *`}</label>
                    <div className="relative">
                      <input
                        type="number"
                        required={true}
                        min="1"
                        max={p}
                        value={ne}
                        onChange={(e) => V(e.target.value)}
                        placeholder="e.g. 10"
                        className="input-field pr-20"
                      />
                      <span className="absolute right-4 top-1/2 -translate-y-1/2 text-[9px] font-black text-slate-400 uppercase tracking-wider">
                        {`Max: `}
                        {p}
                      </span>
                    </div>
                  </div>
                )}
                {B === `auto` && (
                  <div className="space-y-1.5 animate-in fade-in slide-in-from-top-1 duration-200">
                    <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest ml-1">{`Number of Contacts to Assign *`}</label>
                    <div className="relative">
                      <input
                        type="number"
                        required={true}
                        min="1"
                        max={p}
                        value={ne}
                        onChange={(e) => V(e.target.value)}
                        placeholder="e.g. 10"
                        className="input-field pr-20"
                      />
                      <span className="absolute right-4 top-1/2 -translate-y-1/2 text-[9px] font-black text-slate-400 uppercase tracking-wider">
                        {`Max: `}
                        {p}
                      </span>
                    </div>
                    <p className="text-[9px] font-bold text-slate-400 uppercase tracking-wide ml-1">
                      {`Assigns the first `}
                      {ne || 0}
                      {` unassigned contacts matching current search/filters.`}
                    </p>
                  </div>
                )}
              </div>
              <div className="flex gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => A(false)}
                  className="flex-1 p-4 bg-slate-50 text-slate-600 rounded-2xl font-black uppercase text-[10px] tracking-widest"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={de}
                  className="btn-primary flex-[2] p-4 justify-center rounded-2xl text-[10px] uppercase tracking-widest shadow-lg shadow-[#0050A0]/20"
                >
                  {de ? (
                    <IconLoaderCircle className="w-5 h-5 animate-spin" />
                  ) : (
                    `Confirm Assignment`
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      {T && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[100] flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white w-full max-w-md rounded-[2rem] md:rounded-[2.5rem] shadow-xl overflow-y-auto max-h-[90vh] my-auto animate-in zoom-in-95 duration-300">
            <div className="p-8 border-b border-slate-100 bg-[#0050A0]/5 flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-black text-[#0050A0]">
                  Add Overall Lead
                </h2>
                <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mt-1">
                  Manual entry
                </p>
              </div>
              <button
                onClick={() => E(false)}
                className="p-2 hover:bg-slate-50 rounded-lg transition-all text-slate-500"
              >
                <IconX className="w-6 h-6" />
              </button>
            </div>
            <form onSubmit={we} className="p-8 space-y-6">
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest ml-1">{`Full Name *`}</label>
                  <input
                    type="text"
                    name="name"
                    required={true}
                    value={pe.name}
                    onChange={Ce}
                    className="input-field"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest ml-1">{`Phone Number *`}</label>
                  <input
                    type="text"
                    name="phone"
                    required={true}
                    value={pe.phone}
                    onChange={Ce}
                    className="input-field"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest ml-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={pe.email}
                    onChange={Ce}
                    className="input-field"
                    placeholder="e.g. client@example.com"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest ml-1">
                    Consumer No.
                  </label>
                  <input
                    type="text"
                    name="consumerNumber"
                    value={pe.consumerNumber}
                    onChange={Ce}
                    className="input-field"
                    placeholder="e.g. 123456789012"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest ml-1">{`Address *`}</label>
                  <textarea
                    name="address"
                    required={true}
                    value={pe.address}
                    onChange={Ce}
                    className="input-field h-20 pt-3"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest ml-1">{`Monthly E-Bill Range *`}</label>
                  <select
                    name="monthlyBill"
                    required={true}
                    value={pe.monthlyBill}
                    onChange={Ce}
                    className="input-field"
                  >
                    <option value="Below 1800 rs">Below 1800 rs</option>
                    <option value="1800- 3000">1800- 3000</option>
                    <option value="3000-5000">3000-5000</option>
                    <option value="Above 5000">Above 5000</option>
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest ml-1">
                    Calling Status
                  </label>
                  <select
                    name="callingStatus"
                    value={pe.callingStatus}
                    onChange={Ce}
                    className="input-field"
                  >
                    <option value="">{`-- Select --`}</option>
                    {K9.map((e) => (
                      <option key={e} value={e}>
                        {e}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest ml-1">
                    Sub Status
                  </label>
                  <select
                    name="subStatus"
                    value={pe.subStatus}
                    onChange={Ce}
                    className="input-field"
                  >
                    <option value="">{`-- Select --`}</option>
                    {q9.map((e) => (
                      <option key={e} value={e}>
                        {e}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest ml-1">
                    Remarks
                  </label>
                  <input
                    type="text"
                    name="remarks"
                    value={pe.remarks}
                    onChange={Ce}
                    className="input-field"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest ml-1">
                    Payment Mode
                  </label>
                  <div className="flex gap-4 items-center h-[42px] px-4 rounded-xl border border-slate-200 bg-slate-50/50">
                    {[`Direct`, `EMI`].map((e) => (
                      <label
                        key={e}
                        className="flex items-center gap-2 cursor-pointer group"
                      >
                        <div
                          className={`w-4 h-4 rounded-full border-2 flex items-center justify-center transition-all ${pe.paymentMode === e ? `border-[#0050A0]` : `border-slate-300 group-hover:border-[#0050A0]`}`}
                        >
                          {pe.paymentMode === e && (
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
                          checked={pe.paymentMode === e}
                          onChange={(e) =>
                            me({
                              ...pe,
                              paymentMode: e.target.value,
                            })
                          }
                          className="hidden"
                        />
                      </label>
                    ))}
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest ml-1">
                    Lead Source
                  </label>
                  <select
                    name="source"
                    value={pe.source}
                    onChange={Ce}
                    className="input-field"
                  >
                    <option value="Direct">Direct</option>
                    <option value="BTL">BTL</option>
                    <option value="Employee Referral">Employee Referral</option>
                    <option value="Existing Customer Referral">
                      Existing Customer Referral
                    </option>
                    <option value="Digital">Digital</option>
                  </select>
                </div>
                {pe.source === `Employee Referral` && (
                  <div className="space-y-1.5 animate-in fade-in slide-in-from-top-1">
                    <label className="text-[10px] font-black text-[#0050A0] uppercase tracking-widest ml-1">
                      Select Employee
                    </label>
                    <SearchSelect
                      options={F.map((e) => ({
                        value: e._id,
                        label: `${e.name} (${e.role})`,
                      }))}
                      value={pe.referredByStaff}
                      onChange={(e) =>
                        me({
                          ...pe,
                          referredByStaff: e,
                        })
                      }
                      placeholder="-- Choose Employee --"
                    />
                  </div>
                )}
                {pe.source === `Existing Customer Referral` && (
                  <div className="space-y-1.5 animate-in fade-in slide-in-from-top-1">
                    <label className="text-[10px] font-black text-[#0050A0] uppercase tracking-widest ml-1">
                      Select Customer / Lead
                    </label>
                    <SearchSelect
                      options={ee.map((e) => ({
                        value: e._id,
                        label: `${e.name} - ${e.phone}`,
                      }))}
                      value={pe.referredByCustomer}
                      onChange={(e) =>
                        me({
                          ...pe,
                          referredByCustomer: e,
                        })
                      }
                      placeholder="-- Choose Customer --"
                    />
                  </div>
                )}
              </div>
              <div className="flex gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => E(false)}
                  className="flex-1 p-4 bg-slate-50 text-slate-600 rounded-2xl font-black uppercase text-[10px] tracking-widest"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={de}
                  className="btn-primary flex-[2] p-4 justify-center rounded-2xl text-[10px] uppercase tracking-widest shadow-lg shadow-[#0050A0]/20"
                >
                  {de ? (
                    <IconLoaderCircle className="w-5 h-5 animate-spin" />
                  ) : (
                    `Confirm Add`
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      {D && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[100] flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white w-full max-w-xl rounded-[2rem] md:rounded-[2.5rem] shadow-xl overflow-y-auto max-h-[90vh] my-auto animate-in zoom-in-95 duration-300">
            <div className="p-8 border-b border-slate-100 bg-[#0050A0]/5 flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-black text-[#0050A0]">
                  Bulk Import Overall Leads
                </h2>
                <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mt-1">{`Excel (.xlsx) or CSV format`}</p>
              </div>
              <button
                onClick={() => {
                  O(false);
                  ge([]);
                  ve(``);
                }}
                className="p-2 hover:bg-slate-50 rounded-lg transition-all text-slate-500"
              >
                <IconX className="w-6 h-6" />
              </button>
            </div>
            <div className="p-8 space-y-6">
              <div className="border-2 border-dashed border-slate-200 rounded-3xl p-8 text-center bg-slate-50 hover:bg-slate-100/50 hover:border-[#0050A0] transition-all relative flex flex-col items-center justify-center cursor-pointer group">
                <input
                  type="file"
                  accept=".xlsx, .xls, .csv"
                  onChange={Te}
                  className="absolute inset-0 opacity-0 cursor-pointer w-full h-full z-10"
                />
                <div className="p-4 bg-white rounded-2xl shadow-sm text-slate-400 group-hover:text-[#0050A0] group-hover:scale-110 transition-all mb-3">
                  <IconFileSpreadsheet className="w-8 h-8" />
                </div>
                <h3 className="text-sm font-black text-slate-800 uppercase tracking-tight">
                  {_e || `Choose spreadsheet file`}
                </h3>
                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-1">
                  Drag and drop or click to browse
                </p>
              </div>
              <div className="flex items-center justify-between p-4 bg-slate-50 rounded-3xl border border-slate-100">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-emerald-50 rounded-2xl text-emerald-600">
                    <IconFileSpreadsheet className="w-5 h-5" />
                  </div>
                  <div className="text-left">
                    <p className="text-xs font-black text-slate-800 uppercase tracking-tight">
                      Need a template?
                    </p>
                    <p className="text-[9px] text-slate-500 font-bold uppercase tracking-widest mt-0.5">
                      Download the ready-to-use sample sheet
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={Ee}
                  className="px-4 py-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-100 rounded-2xl transition-all font-black text-[9px] uppercase tracking-wider flex items-center gap-1.5 active:scale-95 shadow-sm"
                >
                  <IconDownload className="w-3.5 h-3.5" />
                  Download Template
                </button>
              </div>
              <div className="flex items-start gap-3 p-4 bg-[#0050A0]/5 rounded-2xl border border-[#0050A0]/10 text-xs">
                <IconCircleAlert className="w-5 h-5 text-[#0050A0] shrink-0 mt-0.5" />
                <div>
                  <p className="font-black text-[#0050A0] uppercase tracking-wide">{`Dynamic File Upload (Flexible Columns)`}</p>
                  <p className="text-slate-600 font-medium mt-1">
                    {`You can upload `}
                    <strong className="text-slate-800">
                      any Excel/CSV file
                    </strong>
                    {`. The system will automatically detect the columns representing `}
                    <strong className="text-slate-800">Name</strong>
                    {`, `}
                    <strong className="text-slate-800">Phone</strong>
                    {`, and `}
                    <strong className="text-slate-800">Address</strong>
                    {`. All other custom columns will be combined and saved in the `}
                    <strong className="text-slate-800">Remarks</strong>
                    {` field.`}
                  </p>
                </div>
              </div>
              {he.length > 0 && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between px-1">
                    <span className="text-[10px] font-black uppercase text-slate-600 tracking-widest">
                      {`Import Preview (`}
                      {he.length}
                      {` items parsed)`}
                    </span>
                    <button
                      onClick={() => {
                        ge([]);
                        ve(``);
                      }}
                      className="text-[10px] font-black text-rose-600 uppercase tracking-widest hover:underline"
                    >
                      Clear
                    </button>
                  </div>
                  <div className="max-h-60 overflow-y-auto border border-slate-100 rounded-2xl custom-scrollbar bg-slate-50/50">
                    <table className="w-full text-left text-xs border-collapse">
                      <thead>
                        <tr className="bg-slate-100 sticky top-0 border-b border-slate-200">
                          <th className="p-3 font-bold text-slate-700">Name</th>
                          <th className="p-3 font-bold text-slate-700">
                            Phone
                          </th>
                          <th className="p-3 font-bold text-slate-700">
                            Calling Status
                          </th>
                          <th className="p-3 font-bold text-slate-700">
                            Sub Status
                          </th>
                          <th className="p-3 font-bold text-slate-700">
                            Address
                          </th>
                          <th className="p-3 font-bold text-slate-700">
                            Remarks
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {he.slice(0, 10).map((e, t) => (
                          <tr
                            key={t}
                            className="hover:bg-slate-100/30 transition-colors"
                          >
                            <td className="p-3 font-bold text-slate-800 uppercase">
                              {e.name}
                            </td>
                            <td className="p-3 font-medium text-slate-600">
                              {e.phone}
                            </td>
                            <td className="p-3 font-medium text-slate-600">
                              {e.callingStatus || `-`}
                            </td>
                            <td className="p-3 font-medium text-slate-600">
                              {e.subStatus || `-`}
                            </td>
                            <td className="p-3 font-medium text-slate-600 truncate max-w-[120px]">
                              {e.address}
                            </td>
                            <td className="p-3 font-medium text-slate-500 italic truncate max-w-[120px]">
                              {e.remarks || `-`}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                    {he.length > 10 && (
                      <div className="p-3 text-center text-[10px] font-black text-slate-400 bg-slate-100 border-t border-slate-200 uppercase tracking-widest">
                        {`And `}
                        {he.length - 10}
                        {` more rows...`}
                      </div>
                    )}
                  </div>
                </div>
              )}
              <div className="flex gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    O(false);
                    ge([]);
                    ve(``);
                  }}
                  className="flex-1 p-4 bg-slate-50 text-slate-600 rounded-2xl font-black uppercase text-[10px] tracking-widest"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  disabled={de || he.length === 0}
                  onClick={De}
                  className="btn-primary flex-[2] p-4 justify-center rounded-2xl text-[10px] uppercase tracking-widest shadow-lg shadow-[#0050A0]/20 disabled:opacity-50 disabled:pointer-events-none"
                >
                  {de ? (
                    <IconLoaderCircle className="w-5 h-5 animate-spin" />
                  ) : (
                    `Confirm Upload`
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      {re && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[100] flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white w-full max-w-md rounded-[2rem] md:rounded-[2.5rem] shadow-xl overflow-y-auto max-h-[90vh] my-auto animate-in zoom-in-95 duration-300">
            <div className="p-8 border-b border-slate-100 bg-[#0050A0]/5 flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-black text-[#0050A0]">
                  Update Client
                </h2>
                <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mt-1">
                  Log status and calling notes
                </p>
              </div>
              <button
                onClick={() => {
                  ie(false);
                  U(null);
                }}
                className="p-2 hover:bg-slate-50 rounded-lg transition-all text-slate-500"
              >
                <IconX className="w-6 h-6" />
              </button>
            </div>
            <form onSubmit={Me} className="p-8 space-y-6">
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest ml-1">
                    Calling Status
                  </label>
                  <select
                    value={W.callingStatus}
                    onChange={(e) =>
                      se({
                        ...W,
                        callingStatus: e.target.value,
                      })
                    }
                    className="input-field bg-white cursor-pointer"
                  >
                    <option value="">{`-- Select --`}</option>
                    {K9.map((e) => (
                      <option key={e} value={e}>
                        {e}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest ml-1">
                    Sub Status
                  </label>
                  <select
                    value={W.subStatus}
                    onChange={(e) =>
                      se({
                        ...W,
                        subStatus: e.target.value,
                      })
                    }
                    className="input-field bg-white cursor-pointer"
                  >
                    <option value="">{`-- Select --`}</option>
                    {q9.map((e) => (
                      <option key={e} value={e}>
                        {e}
                      </option>
                    ))}
                  </select>
                </div>
                {(W.subStatus === `Call Back` ||
                  W.subStatus === `Meeting Scheduled` ||
                  W.callingStatus === `Meeting Scheduled`) && (
                  <div className="grid grid-cols-2 gap-4 animate-in fade-in slide-in-from-top-1 duration-200">
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest ml-1">
                        {W.subStatus === `Call Back` ? `Callback` : `Meeting`}
                        {` Date *`}
                      </label>
                      <input
                        type="date"
                        required={true}
                        min={new Date().toISOString().split(`T`)[0]}
                        value={W.callBackDate}
                        onChange={(e) =>
                          se({
                            ...W,
                            callBackDate: e.target.value,
                          })
                        }
                        className="input-field"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest ml-1">
                        {W.subStatus === `Call Back` ? `Callback` : `Meeting`}
                        {` Time *`}
                      </label>
                      <input
                        type="time"
                        required={true}
                        value={W.callBackTime}
                        onChange={(e) =>
                          se({
                            ...W,
                            callBackTime: e.target.value,
                          })
                        }
                        className="input-field"
                      />
                    </div>
                  </div>
                )}
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest ml-1">
                    Remarks / Calling Notes
                  </label>
                  <textarea
                    value={W.remarks}
                    onChange={(e) =>
                      se({
                        ...W,
                        remarks: e.target.value,
                      })
                    }
                    className="input-field h-24 pt-3"
                    placeholder="Enter call notes or comments here..."
                  />
                </div>
              </div>
              <div className="flex gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    ie(false);
                    U(null);
                  }}
                  className="flex-1 p-4 bg-slate-50 text-slate-600 rounded-2xl font-black uppercase text-[10px] tracking-widest"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={de}
                  className="btn-primary flex-[2] p-4 justify-center rounded-2xl text-[10px] uppercase tracking-widest shadow-lg shadow-[#0050A0]/20"
                >
                  {de ? (
                    <IconLoaderCircle className="w-5 h-5 animate-spin" />
                  ) : (
                    `Save Update`
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      {ae && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[100] flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white w-full max-w-3xl rounded-[2rem] md:rounded-[2.5rem] shadow-xl overflow-y-auto max-h-[90vh] my-auto border border-slate-100 animate-in zoom-in-95 duration-300">
            <div className="p-8 border-b border-slate-100 bg-[#0050A0]/5 flex items-center justify-between rounded-t-[2.5rem]">
              <div>
                <h2 className="text-2xl font-black text-[#0050A0]">
                  Convert to Lead
                </h2>
                <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mt-1">
                  Add technical details to pipeline
                </p>
              </div>
              <button
                onClick={() => {
                  H(false);
                  U(null);
                }}
                className="p-2 hover:bg-slate-50 rounded-lg transition-all text-slate-500"
              >
                <IconX className="w-6 h-6" />
              </button>
            </div>
            <div className="flex px-8 border-b border-slate-50 bg-slate-50/30">
              <button
                type="button"
                onClick={() => le(`project`)}
                className={`px-6 py-4 text-[10px] font-black uppercase tracking-widest transition-all border-b-2 ${ce === `project` ? `border-[#0050A0] text-[#0050A0]` : `border-transparent text-slate-400 hover:text-slate-600`}`}
              >
                Project Details
              </button>
              <button
                type="button"
                onClick={() => le(`personal`)}
                className={`px-6 py-4 text-[10px] font-black uppercase tracking-widest transition-all border-b-2 ${ce === `personal` ? `border-[#0050A0] text-[#0050A0]` : `border-transparent text-slate-400 hover:text-slate-600`}`}
              >
                Personal Information
              </button>
            </div>
            <form onSubmit={Ne} className="p-8">
              {ce === `project` ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
                  <div className="space-y-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest">{`Full Name *`}</label>
                      <input
                        type="text"
                        required={true}
                        value={G.name}
                        onChange={(e) =>
                          ue({
                            ...G,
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
                        value={G.phone}
                        onChange={(e) =>
                          ue({
                            ...G,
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
                        value={G.email}
                        onChange={(e) =>
                          ue({
                            ...G,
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
                        value={G.consumerNumber}
                        onChange={(e) =>
                          ue({
                            ...G,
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
                        value={G.address}
                        onChange={(e) =>
                          ue({
                            ...G,
                            address: e.target.value,
                          })
                        }
                        className="input-field h-24"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest">
                        Monthly E-Bill
                      </label>
                      <select
                        required={true}
                        value={G.monthlyBill}
                        onChange={(e) =>
                          ue({
                            ...G,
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
                        value={G.solarCapacity}
                        onChange={(e) =>
                          ue({
                            ...G,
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
                          value={G.roofType}
                          onChange={(e) =>
                            ue({
                              ...G,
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
                          value={G.propertyType}
                          onChange={(e) =>
                            ue({
                              ...G,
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
                        value={G.quotationAmount}
                        onChange={(e) =>
                          ue({
                            ...G,
                            quotationAmount: e.target.value,
                          })
                        }
                        className="input-field"
                      />
                    </div>
                  </div>
                  <div className="md:col-span-2 space-y-2">
                    <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest">
                      Technical Remarks
                    </label>
                    <textarea
                      value={G.technicalRemarks}
                      onChange={(e) =>
                        ue({
                          ...G,
                          technicalRemarks: e.target.value,
                        })
                      }
                      className="input-field h-24"
                    />
                  </div>
                  <div className="md:col-span-2 space-y-2">
                    <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest">
                      Assign to Consultant
                    </label>
                    <SearchSelect
                      options={F.filter((e) => e.role === `staff`).map((e) => ({
                        value: e._id,
                        label: `${e.name} (${e.role})`,
                      }))}
                      value={G.assignedTo}
                      onChange={(e) =>
                        ue({
                          ...G,
                          assignedTo: e,
                        })
                      }
                      placeholder="-- Assign to Consultant --"
                    />
                  </div>
                  <div className="md:col-span-2 space-y-2">
                    <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest">
                      Conversion Remarks / Calling Notes
                    </label>
                    <textarea
                      value={G.remarks}
                      onChange={(e) =>
                        ue({
                          ...G,
                          remarks: e.target.value,
                        })
                      }
                      className="input-field h-24"
                      placeholder="Provide details about call outcome and solar project interest..."
                    />
                  </div>
                  {G.propertyType === `Commercial` && (
                    <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-3 gap-6 p-6 bg-[#0050A0]/5 rounded-[2rem] border border-[#0050A0]/10 animate-in zoom-in-95 duration-300">
                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-[#0050A0] uppercase tracking-widest">
                          Company Name
                        </label>
                        <input
                          type="text"
                          value={G.companyName}
                          onChange={(e) =>
                            ue({
                              ...G,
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
                          value={G.gstNumber}
                          onChange={(e) =>
                            ue({
                              ...G,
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
                          value={G.companyAddress}
                          onChange={(e) =>
                            ue({
                              ...G,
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
                            {G.personalInfo.profileImage ? (
                              <img
                                src={G.personalInfo.profileImage}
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
                              onChange={Ie}
                            />
                          </label>
                        </div>
                        <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mt-4">
                          Profile Image
                        </p>
                      </div>
                      <div className="space-y-3">
                        <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest block ml-1">{`Additional Documents & Files (PDF, Image, Doc)`}</label>
                        <div className="grid grid-cols-3 gap-3">
                          {(G.personalInfo?.additionalImages || []).map(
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
                                    onClick={() => Re(t)}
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
                              onChange={Le}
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
                          value={G.personalInfo.alternatePhone}
                          onChange={(e) =>
                            ue({
                              ...G,
                              personalInfo: {
                                ...G.personalInfo,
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
                          value={G.personalInfo.whatsappNumber}
                          onChange={(e) =>
                            ue({
                              ...G,
                              personalInfo: {
                                ...G.personalInfo,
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
                            value={G.personalInfo.gender}
                            onChange={(e) =>
                              ue({
                                ...G,
                                personalInfo: {
                                  ...G.personalInfo,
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
                            value={G.personalInfo.occupation}
                            onChange={(e) =>
                              ue({
                                ...G,
                                personalInfo: {
                                  ...G.personalInfo,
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
                          value={G.personalInfo.dob}
                          onChange={(e) =>
                            ue({
                              ...G,
                              personalInfo: {
                                ...G.personalInfo,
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
                            value={G.personalInfo.aadhaarNumber}
                            onChange={(e) =>
                              ue({
                                ...G,
                                personalInfo: {
                                  ...G.personalInfo,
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
                            value={G.personalInfo.panNumber}
                            onChange={(e) =>
                              ue({
                                ...G,
                                personalInfo: {
                                  ...G.personalInfo,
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
                    H(false);
                    U(null);
                  }}
                  className="flex-1 p-4 bg-slate-50 text-slate-600 rounded-2xl font-black uppercase text-[10px] tracking-widest"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={de}
                  className="btn-primary flex-[2] p-4 justify-center rounded-2xl text-[10px] uppercase tracking-widest shadow-lg shadow-emerald-500/20 bg-emerald-600 hover:bg-emerald-700 border-emerald-600 hover:border-emerald-700"
                >
                  {de ? (
                    <IconLoaderCircle className="w-5 h-5 animate-spin" />
                  ) : (
                    `Convert & Save Lead`
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      <ConfirmDialog
        isOpen={ye.isOpen}
        onClose={() =>
          be({
            ...ye,
            isOpen: false,
          })
        }
        onConfirm={ye.onConfirm}
        title={ye.title}
        message={ye.message}
        type="danger"
        confirmText="Delete Contact"
        isLoading={de}
      />
    </div>
  );
};
export { Contacts };
