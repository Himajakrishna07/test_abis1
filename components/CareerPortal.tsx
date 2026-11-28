"use client";

import { useState } from "react";
import { z } from "zod";
import { Briefcase, AlertCircle, CheckCircle2 } from "lucide-react";

const schema = z.object({
  fullName: z.string().min(2, "Full name is required"),
  email: z.string().email("Valid email address is required"),
  phone: z.string().min(7, "Valid phone number is required"),
  jobId: z.string().min(1, "Job reference is required"),
  jobTitle: z.string().min(1, "Job title is required"),
  experienceYears: z.string().min(1, "Please specify years of experience"),
  currentCompany: z.string().optional(),
  noticePeriod: z.string().optional(),
  linkedinUrl: z.string().url().optional().or(z.literal("")),
  coverNote: z.string().optional(),
  fileName: z.string().optional(),
});

type FormData = z.infer<typeof schema>;
type FieldError = Partial<Record<keyof FormData, string>>;

const openings: { id: string; title: string; location: string; type: string }[] = [
  // No openings will be invented. Listings come from ABIS directly.
];

export default function CareerPortal() {
  const [form, setForm] = useState<Partial<FormData>>({ jobId: "general", jobTitle: "General Application" });
  const [errors, setErrors] = useState<FieldError>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [appId, setAppId] = useState("");

  const set = (k: keyof FormData, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const inputClass = (field: keyof FormData) =>
    `w-full px-4 py-3 rounded-xl border text-sm bg-white text-fg focus:outline-none transition-shadow ${
      errors[field]
        ? "border-danger focus:border-danger"
        : "border-abis-light focus:border-abis-blue focus:shadow-[0_0_0_3px_rgba(20,86,200,0.12)]"
    }`;

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const result = schema.safeParse(form);
    if (!result.success) {
      const fieldErrors: FieldError = {};
      result.error.errors.forEach((err) => {
        const f = err.path[0] as keyof FormData;
        if (f) fieldErrors[f] = err.message;
      });
      setErrors(fieldErrors);
      return;
    }
    setErrors({});
    setStatus("loading");
    try {
      const res = await fetch("/api/careers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(result.data),
      });
      const json = await res.json();
      if (json.success) {
        setStatus("success");
        setAppId(json.data?.applicationId ?? "");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="card p-10 text-center space-y-4">
        <CheckCircle2 className="w-12 h-12 text-abis-blue mx-auto" />
        <h3 className="text-xl font-bold text-fg">Application Received</h3>
        <p className="text-sm text-fg-muted max-w-sm mx-auto">
          Our talent team will review your profile and reach out if your background matches a current requirement.
        </p>
        {appId && <p className="text-xs text-fg-subtle font-mono">Application ID: {appId}</p>}
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Current openings section */}
      <div>
        <h2 className="text-xl font-bold text-fg mb-4">Current Openings</h2>
        {openings.length === 0 ? (
          <div className="card p-6 bg-abis-pale text-center space-y-2">
            <Briefcase className="w-8 h-8 text-abis-blue mx-auto" />
            <p className="text-sm font-semibold text-fg">No openings listed at this time</p>
            <p className="text-xs text-fg-subtle">
              Specific job listings require approval from ABIS. Please use the general application form below or email your CV to{" "}
              <a href="mailto:hr@akshayaitsolutions.com" className="text-abis-blue underline">hr@akshayaitsolutions.com</a>.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {openings.map((job) => (
              <div key={job.id} className="card p-5 flex items-center justify-between gap-4">
                <div>
                  <div className="font-semibold text-fg">{job.title}</div>
                  <div className="text-xs text-fg-subtle">{job.location} &bull; {job.type}</div>
                </div>
                <button
                  type="button"
                  onClick={() => { set("jobId", job.id); set("jobTitle", job.title); }}
                  className="px-4 py-2 rounded-full text-xs font-semibold text-white bg-abis-blue hover:bg-abis-deep transition-colors"
                >
                  Apply
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* General application form */}
      <div>
        <h2 className="text-xl font-bold text-fg mb-2">General Application</h2>
        <p className="text-sm text-fg-muted mb-4">
          Submit your profile for consideration against current and upcoming requirements.
        </p>

        {/* Not connected notice */}
        <div className="mb-5 flex items-start gap-3 p-4 rounded-xl bg-abis-pale border border-abis-light text-sm text-fg-muted">
          <AlertCircle className="w-4 h-4 text-abis-blue shrink-0 mt-0.5" />
          <span>
            <strong className="text-fg">Resume upload is not available on this preview.</strong> Please email your CV directly to{" "}
            <a href="mailto:hr@akshayaitsolutions.com" className="text-abis-blue underline">hr@akshayaitsolutions.com</a>{" "}
            with the subject line <em>&ldquo;Career Application — [Your Name]&rdquo;</em>.
          </span>
        </div>

        <form onSubmit={submit} noValidate className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-medium text-fg mb-1.5" htmlFor="car-fullName">Full Name *</label>
              <input id="car-fullName" className={inputClass("fullName")} placeholder="Your full name" value={form.fullName ?? ""} onChange={(e) => set("fullName", e.target.value)} />
              {errors.fullName && <p className="mt-1 text-xs text-danger">{errors.fullName}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-fg mb-1.5" htmlFor="car-email">Email Address *</label>
              <input id="car-email" type="email" className={inputClass("email")} placeholder="you@email.com" value={form.email ?? ""} onChange={(e) => set("email", e.target.value)} />
              {errors.email && <p className="mt-1 text-xs text-danger">{errors.email}</p>}
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-medium text-fg mb-1.5" htmlFor="car-phone">Phone Number *</label>
              <input id="car-phone" type="tel" className={inputClass("phone")} placeholder="+91 or international" value={form.phone ?? ""} onChange={(e) => set("phone", e.target.value)} />
              {errors.phone && <p className="mt-1 text-xs text-danger">{errors.phone}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-fg mb-1.5" htmlFor="car-exp">Years of Experience *</label>
              <select id="car-exp" className={inputClass("experienceYears")} value={form.experienceYears ?? ""} onChange={(e) => set("experienceYears", e.target.value)}>
                <option value="">Select</option>
                {["0–1", "1–3", "3–6", "6–10", "10–15", "15+"].map((v) => <option key={v} value={v}>{v} years</option>)}
              </select>
              {errors.experienceYears && <p className="mt-1 text-xs text-danger">{errors.experienceYears}</p>}
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-medium text-fg mb-1.5" htmlFor="car-company">Current Company</label>
              <input id="car-company" className={inputClass("currentCompany")} placeholder="Current employer (optional)" value={form.currentCompany ?? ""} onChange={(e) => set("currentCompany", e.target.value)} />
            </div>
            <div>
              <label className="block text-sm font-medium text-fg mb-1.5" htmlFor="car-notice">Notice Period</label>
              <select id="car-notice" className={inputClass("noticePeriod")} value={form.noticePeriod ?? ""} onChange={(e) => set("noticePeriod", e.target.value)}>
                <option value="">Select</option>
                {["Immediate", "15 days", "30 days", "60 days", "90 days", "Other"].map((v) => <option key={v} value={v}>{v}</option>)}
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-fg mb-1.5" htmlFor="car-linkedin">LinkedIn Profile URL</label>
            <input id="car-linkedin" type="url" className={inputClass("linkedinUrl")} placeholder="https://linkedin.com/in/..." value={form.linkedinUrl ?? ""} onChange={(e) => set("linkedinUrl", e.target.value)} />
          </div>
          <div>
            <label className="block text-sm font-medium text-fg mb-1.5" htmlFor="car-cover">Cover Note</label>
            <textarea id="car-cover" rows={3} className={inputClass("coverNote")} placeholder="Brief note about your experience and what you're looking for (optional)" value={form.coverNote ?? ""} onChange={(e) => set("coverNote", e.target.value)} />
          </div>

          {status === "error" && (
            <div className="flex items-center gap-2 text-sm text-danger p-3 rounded-xl bg-red-50 border border-red-200">
              <AlertCircle className="w-4 h-4 shrink-0" /> Submission failed. Please email hr@akshayaitsolutions.com directly.
            </div>
          )}

          <button
            type="submit"
            disabled={status === "loading"}
            className="w-full py-3.5 rounded-full text-sm font-semibold text-white bg-abis-blue hover:bg-abis-deep disabled:opacity-60 transition-colors shadow-btn active:scale-95"
          >
            {status === "loading" ? "Submitting…" : "Submit Application"}
          </button>
        </form>
      </div>
    </div>
  );
}
