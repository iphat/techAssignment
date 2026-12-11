import { useState } from "react";
import { useLead } from "../hook/useLead.js";
import { useNavigate } from "react-router";
import { useSelector } from 'react-redux';


const CreateLead = () => {
  const { handleCreateLead } = useLead();
  const navigate = useNavigate();

  const error = useSelector((state) => state.leadData.error);


  // const [errorMessage, setErrorMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const [formdata, setFormdata] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    source: "",
    status: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormdata((prev) => ({ ...prev, [name]: value }));
  };

const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    setSubmitting(true);

    await handleCreateLead(formdata);

    navigate("/api/lead/allLeads");

   } catch (error) {
      console.log(error);
   } finally {
      setSubmitting(false);
  }
};

    if (error) {
    return (
        <div className="min-h-screen flex items-center justify-center">
            <div className="bg-red-50 border border-red-200 p-6 rounded-lg text-center">
                <h2 className="text-xl font-bold text-red-600">
                    Access Denied
                </h2>

                <p className="text-red-700 mt-2">
                    {error}
                </p>

                <button
                    onClick={() => navigate("/api/auth/login")}
                    className="mt-4 bg-blue-600 text-white px-5 py-2 rounded-lg"
                >
                    Login
                </button>
            </div>
        </div>
    );
}


  const inputClass =
    "w-full min-w-0 px-3.5 py-2.5 text-base sm:text-sm border border-slate-300 rounded-xl bg-slate-50/40 text-slate-800 " +
    "placeholder:text-slate-400 hover:border-slate-400 focus:bg-white focus:outline-none focus:ring-4 focus:ring-blue-500/15 focus:border-blue-500 " +
    "transition disabled:bg-slate-100 disabled:text-slate-500";

  const labelClass = "block text-sm font-medium text-slate-700 mb-1.5";

  return (
    <div className="h-full w-full overflow-y-auto overscroll-contain bg-gradient-to-br from-slate-50 via-blue-50/40 to-indigo-50/60">
      <div className="min-h-full w-full flex items-center justify-center px-3 pt-5 pb-12 sm:px-6 sm:py-8 lg:px-8">
        <div className="w-full max-w-xl sm:max-w-2xl lg:max-w-3xl mx-auto bg-white shadow-xl shadow-slate-200/60 border border-slate-200/80 rounded-2xl p-5 sm:p-7 md:p-9">
          {/* Top Actions */}
          <div className="flex flex-wrap items-center justify-between gap-2 mb-5 sm:mb-6">

            <button
              type="button"
              onClick={() => navigate("/api/lead/allLeads")}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-medium text-blue-600 bg-blue-50/80 hover:bg-blue-100/80 border border-blue-200/80 rounded-xl transition cursor-pointer focus:outline-none focus:ring-4 focus:ring-blue-500/15 touch-manipulation"
            >
              All Leads
              <svg width="16" height="16" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path d="M7.5 5l5 5-5 5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>

          {/* Heading */}
          <div className="text-center mb-6 sm:mb-8">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              Create Lead
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1.5">
              Enter the details below to create a new lead.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5"
          >
            {/* Name */}
            <div className="min-w-0">
              <label htmlFor="name" className={labelClass}>Name</label>
              <input
                id="name"
                type="text"
                name="name"
                autoComplete="name"
                value={formdata.name}
                onChange={handleChange}
                placeholder="Enter your name"
                required
                className={inputClass}
              />
            </div>

            {/* Company */}
            <div className="min-w-0">
              <label htmlFor="company" className={labelClass}>Company</label>
              <input
                id="company"
                type="text"
                name="company"
                autoComplete="organization"
                value={formdata.company}
                onChange={handleChange}
                placeholder="Enter company name"
                required
                className={inputClass}
              />
            </div>

            {/* Email */}
            <div className="min-w-0">
              <label htmlFor="email" className={labelClass}>Email</label>
              <input
                id="email"
                type="email"
                name="email"
                inputMode="email"
                autoComplete="email"
                value={formdata.email}
                onChange={handleChange}
                placeholder="Enter email"
                required
                className={inputClass}
              />
            </div>

            {/* Phone */}
            <div className="min-w-0">
              <label htmlFor="phone" className={labelClass}>Phone No.</label>
              <input
                id="phone"
                type="tel"
                name="phone"
                inputMode="tel"
                autoComplete="tel"
                value={formdata.phone}
                onChange={handleChange}
                placeholder="Enter phone number"
                required
                className={inputClass}
              />
            </div>

            {/* Source */}
            <div className="min-w-0">
              <label htmlFor="source" className={labelClass}>Source</label>
              <div className="relative">
                <select
                  id="source"
                  name="source"
                  value={formdata.source}
                  onChange={handleChange}
                  required
                  className={`${inputClass} appearance-none pr-10 cursor-pointer ${!formdata.source ? "text-slate-400" : ""
                    }`}
                >
                  <option value="" disabled>Select Source</option>
                  <option value="Website" className="text-slate-800">Website</option>
                  <option value="LinkedIn" className="text-slate-800">LinkedIn</option>
                  <option value="Referral" className="text-slate-800">Referral</option>
                  <option value="Advertisement" className="text-slate-800">Advertisement</option>
                  <option value="Other" className="text-slate-800">Other</option>
                </select>
                <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-slate-400">
                  <svg width="16" height="16" viewBox="0 0 20 20" aria-hidden="true">
                    <path d="M5.5 7.5L10 12l4.5-4.5" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </div>
            </div>

            {/* Status */}
            <div className="min-w-0">
              <label htmlFor="status" className={labelClass}>Status</label>
              <div className="relative">
                <select
                  id="status"
                  name="status"
                  value={formdata.status}
                  onChange={handleChange}
                  required
                  className={`${inputClass} appearance-none pr-10 cursor-pointer ${!formdata.status ? "text-slate-400" : ""
                    }`}
                >
                  <option value="" disabled>Select Status</option>
                  <option value="New" className="text-slate-800">New</option>
                  <option value="Contacted" className="text-slate-800">Contacted</option>
                  <option value="Qualified" className="text-slate-800">Qualified</option>
                  <option value="Lost" className="text-slate-800">Lost</option>
                </select>
                <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-slate-400">
                  <svg width="16" height="16" viewBox="0 0 20 20" aria-hidden="true">
                    <path d="M5.5 7.5L10 12l4.5-4.5" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </div>
            </div>

            {/* Submit */}
            <div className="sm:col-span-2 pt-2 sm:pt-3">
              <button
                type="submit"
                disabled={submitting}
                className="w-full min-h-12 px-4 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold text-sm sm:text-base
                           rounded-xl shadow-md shadow-blue-600/20 hover:from-blue-700 hover:to-indigo-700 hover:shadow-lg
                           active:scale-[0.98] transition duration-200 cursor-pointer
                           focus:outline-none focus:ring-4 focus:ring-blue-500/25
                           disabled:opacity-60 disabled:cursor-not-allowed disabled:active:scale-100
                           touch-manipulation"
              >
                {submitting ? "Creating…" : "Create Lead"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CreateLead;
