"use client";

import { useState } from "react";
import { z } from "zod";
import { Mail, Phone, AlertCircle, CheckCircle2 } from "lucide-react";

const schema = z.object({
  fullName: z.string().min(2, "Full name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().min(7, "Please enter a valid phone number"),
  companyName: z.string().min(2, "Company name is required"),
  service: z.string().min(1, "Please select a service"),
  enquiryType: z.enum(["business", "partner", "general"]).default("business"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type FormData = z.infer<typeof schema>;
type FieldError = Partial<Record<keyof FormData, string>>;

export default function ContactForm() {
  const [form, setForm] = useState<Partial<FormData>>({});
  const [errors, setErrors] = useState<FieldError>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [refId, setRefId] = useState("");

  const set = (k: keyof FormData, v: string) => setForm((f) => ({ ...f, [k]: v }));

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
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(result.data),
      });
      const json = await res.json();
      if (json.success) {
        setStatus("success");
        setRefId(json.data?.referenceId ?? "");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  const inputClass = (field: keyof FormData) =>
    `w-full px-4 py-3 rounded-xl border text-sm bg-white text-fg focus:outline-none transition-shadow ${
      errors[field]
        ? "border-danger focus:border-danger focus:shadow-[0_0_0_3px_rgba(185,28,28,0.12)]"
        : "border-abis-light focus:border-abis-blue focus:shadow-[0_0_0_3px_rgba(20,86,200,0.12)]"
    }`;

  if (status === "success") {
    return (
      <div className="card p-10 text-center space-y-4">
        <CheckCircle2 className="w-12 h-12 text-abis-blue mx-auto" />
        <h3 className="text-xl font-bold text-fg">Enquiry Received</h3>
        <p className="text-sm text-fg-muted max-w-sm mx-auto">
          Thank you for reaching out. A member of our team will respond within one business day.
        </p>
        {refId && <p className="text-xs text-fg-subtle font-mono">Reference: {refId}</p>}
      </div>
    );
  }

  return (
    <>
      {/* API not yet connected notice */}
      <div className="mb-6 flex items-start gap-3 p-4 rounded-xl bg-abis-pale border border-abis-light text-sm text-fg-muted">
        <AlertCircle className="w-4 h-4 text-abis-blue shrink-0 mt-0.5" />
        <span>
          <strong className="text-fg">Email delivery not yet configured.</strong> Your submission will be logged but no email will be sent automatically. For immediate assistance, contact us at{" "}
          <a href="mailto:hr@akshayaitsolutions.com" className="text-abis-blue underline">hr@akshayaitsolutions.com</a>{" "}
          or call <a href="tel:04048546345" className="text-abis-blue underline">040-48546345</a>.
        </span>
      </div>

      <form onSubmit={submit} noValidate className="space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label className="block text-sm font-medium text-fg mb-1.5" htmlFor="fullName">Full Name *</label>
            <input id="fullName" className={inputClass("fullName")} placeholder="Your full name" value={form.fullName ?? ""} onChange={(e) => set("fullName", e.target.value)} />
            {errors.fullName && <p className="mt-1 text-xs text-danger">{errors.fullName}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-fg mb-1.5" htmlFor="email">Email Address *</label>
            <input id="email" type="email" className={inputClass("email")} placeholder="you@company.com" value={form.email ?? ""} onChange={(e) => set("email", e.target.value)} />
            {errors.email && <p className="mt-1 text-xs text-danger">{errors.email}</p>}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label className="block text-sm font-medium text-fg mb-1.5" htmlFor="phone">Phone Number *</label>
            <input id="phone" type="tel" className={inputClass("phone")} placeholder="+91 or international" value={form.phone ?? ""} onChange={(e) => set("phone", e.target.value)} />
            {errors.phone && <p className="mt-1 text-xs text-danger">{errors.phone}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-fg mb-1.5" htmlFor="companyName">Company Name *</label>
            <input id="companyName" className={inputClass("companyName")} placeholder="Your organisation" value={form.companyName ?? ""} onChange={(e) => set("companyName", e.target.value)} />
            {errors.companyName && <p className="mt-1 text-xs text-danger">{errors.companyName}</p>}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-fg mb-1.5" htmlFor="service">Service of Interest *</label>
          <select id="service" className={inputClass("service")} value={form.service ?? ""} onChange={(e) => set("service", e.target.value)}>
            <option value="">Select a service</option>
            <option value="permanent-recruitment">Permanent Recruitment</option>
            <option value="contract-staffing">Contract Staffing</option>
            <option value="executive-search-rpo">Executive Search & RPO</option>
            <option value="corporate-training">Corporate Training</option>
            <option value="hr-services">HR Services & Advisory</option>
            <option value="application-development">Application Development</option>
            <option value="other">Other / Not Sure</option>
          </select>
          {errors.service && <p className="mt-1 text-xs text-danger">{errors.service}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-fg mb-1.5">Enquiry Type</label>
          <div className="flex flex-wrap gap-3">
            {(["business", "partner", "general"] as const).map((t) => (
              <label key={t} className="flex items-center gap-2 text-sm cursor-pointer">
                <input
                  type="radio"
                  name="enquiryType"
                  value={t}
                  checked={form.enquiryType === t}
                  onChange={() => set("enquiryType", t)}
                  className="accent-abis-blue"
                />
                <span className="capitalize text-fg-muted">{t}</span>
              </label>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-fg mb-1.5" htmlFor="message">Message *</label>
          <textarea
            id="message"
            rows={4}
            className={inputClass("message")}
            placeholder="Tell us about your requirement..."
            value={form.message ?? ""}
            onChange={(e) => set("message", e.target.value)}
          />
          {errors.message && <p className="mt-1 text-xs text-danger">{errors.message}</p>}
        </div>

        {status === "error" && (
          <div className="flex items-center gap-2 text-sm text-danger p-3 rounded-xl bg-red-50 border border-red-200">
            <AlertCircle className="w-4 h-4 shrink-0" />
            Submission failed. Please try again or email us directly.
          </div>
        )}

        <button
          type="submit"
          disabled={status === "loading"}
          className="w-full py-3.5 rounded-full text-sm font-semibold text-white bg-abis-blue hover:bg-abis-deep disabled:opacity-60 transition-colors shadow-btn hover:shadow-btn-hover active:scale-95"
        >
          {status === "loading" ? "Sending…" : "Send Enquiry"}
        </button>
      </form>
    </>
  );
}
