
import { useEffect, useState } from "react";
import { useLead } from "../hook/useLead.js";
import { useNavigate, useParams } from "react-router";
import { useSelector } from "react-redux";

const EditLead = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const { handleUpdateLead, handleGetLead } = useLead();

    const leads = useSelector((state) => state.leadData?.lead || []);

    const [submitting, setSubmitting] = useState(false);
    const [loading, setLoading] = useState(true);

    const [formdata, setFormdata] = useState({
        name: "",
        email: "",
        phone: "",
        company: "",
        source: "",
        status: ""
    });

    // Find the lead using its ID
    useEffect(() => {
        const loadLead = async () => {
            try {
                let currentLead = leads.find(
                    (lead) => lead._id === id
                );

                // If lead is not available in Redux, fetch it
                if (!currentLead) {
                    const allLeads = await handleGetLead();

                    currentLead = allLeads?.find(
                        (lead) => lead._id === id
                    );
                }

                if (currentLead) {
                    setFormdata({
                        name: currentLead.name || "",
                        email: currentLead.email || "",
                        phone: currentLead.phone || "",
                        company: currentLead.company || "",
                        source: currentLead.source || "",
                        status: currentLead.status || ""
                    });
                }
            } catch (error) {
                console.log("Error loading lead:", error);
            } finally {
                setLoading(false);
            }
        };

        loadLead();
    }, [id]);

    // Handle input changes
    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormdata((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    // Handle form submission
    const handleSubmit = async (e) => {
        e.preventDefault();

        if (submitting) return;

        try {
            setSubmitting(true);

            await handleUpdateLead(id, formdata);

            navigate("/api/lead/allLeads");
        } catch (error) {
            console.log("Error updating lead:", error);
            alert(
                error.response?.data?.message ||
                "Failed to update lead"
            );
        } finally {
            setSubmitting(false);
        }
    };

    const inputClass =
        "w-full min-w-0 px-3.5 py-2.5 text-base sm:text-sm border border-slate-300 rounded-xl bg-slate-50/40 text-slate-800 " +
        "placeholder:text-slate-400 hover:border-slate-400 focus:bg-white focus:outline-none focus:ring-4 focus:ring-blue-500/15 focus:border-blue-500 " +
        "transition disabled:bg-slate-100 disabled:text-slate-500";

    const labelClass =
        "block text-sm font-medium text-slate-700 mb-1.5";

    if (loading) {
        return (
            <div className="h-full flex items-center justify-center">
                Loading lead details...
            </div>
        );
    }

    if (!formdata.name && !formdata.email) {
        return (
            <div className="h-full flex flex-col items-center justify-center gap-4">
                <p className="text-slate-600">Lead not found.</p>

                <button
                    onClick={() => navigate("/api/lead/newLead")}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg"
                >
                    Create New Leads
                </button>
            </div>
        );
    }

    return (
        <div className="h-full w-full overflow-y-auto overscroll-contain bg-gradient-to-br from-slate-50 via-blue-50/40 to-indigo-50/60">

            <div className="min-h-full w-full flex items-center justify-center px-3 pt-5 pb-12 sm:px-6 sm:py-8 lg:px-8">

                <div className="w-full max-w-xl sm:max-w-2xl lg:max-w-3xl mx-auto bg-white shadow-xl shadow-slate-200/60 border border-slate-200/80 rounded-2xl p-5 sm:p-7 md:p-9">

                    {/* Top Actions */}
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-5 sm:mb-6">

                        <button
                            type="button"
                            onClick={() => navigate(-1)}
                            className="px-3.5 py-2 text-sm font-medium text-slate-700 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl"
                        >
                            ← Back
                        </button>

                        <button
                            type="button"
                            onClick={() => navigate("/api/lead/allLeads")}
                            className="px-3.5 py-2 text-sm font-medium text-blue-600 bg-blue-50 hover:bg-blue-100 border border-blue-200 rounded-xl"
                        >
                            All Leads →
                        </button>

                    </div>

                    {/* Heading */}
                    <div className="text-center mb-6 sm:mb-8">

                        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                            Edit Lead
                        </h2>

                        <p className="text-xs sm:text-sm text-slate-500 mt-1.5">
                            Update the lead details below.
                        </p>

                    </div>

                    {/* Edit Form */}
                    <form
                        onSubmit={handleSubmit}
                        className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5"
                    >

                        {/* Name */}
                        <div>
                            <label htmlFor="name" className={labelClass}>
                                Name
                            </label>

                            <input
                                id="name"
                                type="text"
                                name="name"
                                value={formdata.name}
                                onChange={handleChange}
                                placeholder="Enter name"
                                required
                                className={inputClass}
                            />
                        </div>

                        {/* Company */}
                        <div>
                            <label htmlFor="company" className={labelClass}>
                                Company
                            </label>

                            <input
                                id="company"
                                type="text"
                                name="company"
                                value={formdata.company}
                                onChange={handleChange}
                                placeholder="Enter company name"
                                required
                                className={inputClass}
                            />
                        </div>

                        {/* Email */}
                        <div>
                            <label htmlFor="email" className={labelClass}>
                                Email
                            </label>

                            <input
                                id="email"
                                type="email"
                                name="email"
                                value={formdata.email}
                                onChange={handleChange}
                                placeholder="Enter email"
                                required
                                className={inputClass}
                            />
                        </div>

                        {/* Phone */}
                        <div>
                            <label htmlFor="phone" className={labelClass}>
                                Phone No.
                            </label>

                            <input
                                id="phone"
                                type="tel"
                                name="phone"
                                value={formdata.phone}
                                onChange={handleChange}
                                placeholder="Enter phone number"
                                required
                                className={inputClass}
                            />
                        </div>

                        {/* Source */}
                        <div>
                            <label htmlFor="source" className={labelClass}>
                                Source
                            </label>

                            <select
                                id="source"
                                name="source"
                                value={formdata.source}
                                onChange={handleChange}
                                required
                                className={`${inputClass} cursor-pointer`}
                            >
                                <option value="" disabled>
                                    Select Source
                                </option>

                                <option value="Website">Website</option>
                                <option value="LinkedIn">LinkedIn</option>
                                <option value="Referral">Referral</option>
                                <option value="Advertisement">Advertisement</option>
                                <option value="Other">Other</option>
                            </select>
                        </div>

                        {/* Status */}
                        <div>
                            <label htmlFor="status" className={labelClass}>
                                Status
                            </label>

                            <select
                                id="status"
                                name="status"
                                value={formdata.status}
                                onChange={handleChange}
                                required
                                className={`${inputClass} cursor-pointer`}
                            >
                                <option value="" disabled>
                                    Select Status
                                </option>

                                <option value="New">New</option>
                                <option value="Contacted">Contacted</option>
                                <option value="Qualified">Qualified</option>
                                <option value="Lost">Lost</option>
                            </select>
                        </div>

                        {/* Submit */}
                        <div className="sm:col-span-2 pt-2 sm:pt-3">

                            <button
                                type="submit"
                                disabled={submitting}
                                className="w-full min-h-12 px-4 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold rounded-xl shadow-md hover:from-blue-700 hover:to-indigo-700 active:scale-[0.98] transition disabled:opacity-60 disabled:cursor-not-allowed"
                            >
                                {submitting
                                    ? "Updating..."
                                    : "Update Lead"
                                }
                            </button>

                        </div>

                    </form>

                </div>
            </div>
        </div>
    );
};

export default EditLead;
