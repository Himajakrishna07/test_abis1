"use client";

import { useState } from "react";
import { z } from "zod";
import { Mail, AlertCircle, CheckCircle2 } from "lucide-react";

const schema = z.object({
  fullName: z.string().min(2, "Full name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().optional(),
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
  const [status, setStatus] = useState<"idle" | "loading" | "validated" | "error">("idle");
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
        setStatus("validated");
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

  if (status === "validated") {
    return (
      <div className="card p-10 text-center space-y-4">
        <CheckCircle2 className="w-12 h-12 text-abis-blue mx-auto" />
        <h3 className="text-xl font-bold text-fg">Input Validated (Not Yet Connected)</h3>
        <p className="text-sm text-fg-muted max-w-md mx-auto">
          This contact form is not yet connected to email delivery, so your message has not been sent. Please email your enquiry directly to{" "}
          <a href="mailto:hr@akshayaitsolutions.com" className="text-abis-blue underline font-semibold">
            hr@akshayaitsolutions.com
          </a>.
        </p>
        {refId && <p className="text-xs text-fg-subtle font-mono">Validation Ref: {refId}</p>}
      </div>
    );
  }

  return (
    <>
      {/* API not yet connected notice */}
      <div className="mb-6 flex items-start gap-3 p-4 rounded-xl bg-abis-pale border border-abis-light text-sm text-fg-muted">
        <AlertCircle className="w-4 h-4 text-abis-blue shrink-0 mt-0.5" aria-hidden="true" />
        <span>
          <strong className="text-fg">Contact form not yet connected.</strong> This form validates your input only and does not deliver email automatically. Please email us directly at{" "}
          <a href="mailto:hr@akshayaitsolutions.com" className="text-abis-blue underline font-semibold">
            hr@akshayaitsolutions.com
          </a>.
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
            <label className="block text-sm font-medium text-fg mb-1.5" htmlFor="contact-ref">Contact Number (optional)</label>
            <input id="contact-ref" type="text" className={inputClass("phone")} placeholder="Optional contact number" value={form.phone ?? ""} onChange={(e) => set("phone", e.target.value)} />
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
            <option value="permanent-staffing">Permanent Recruitment &amp; Executive Search</option>
            <option value="staff-augmentation">Contract Staffing &amp; Workforce Solutions (incl. VOP)</option>
            <option value="rpo-executive-search">RPO &amp; Managed Hiring</option>
            <option value="it-digital-technology">IT &amp; Digital | IMS &amp; Networking</option>
            <option value="semiconductor">Akshaya Semiconductor Tech</option>
            <option value="automotive">Automotive &amp; Mobility Solutions</option>
            <option value="ai-data-technology">AI, Data &amp; Intelligent Technology</option>
            <option value="model-n">Model N Consulting &amp; Managed Services</option>
            <option value="corporate-training">Corporate Training &amp; Skill Development</option>
            <option value="application-development">Application Development &amp; Managed Services</option>
            <option value="other">Other</option>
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
            Validation failed. Please check your inputs or email{" "}
            <a href="mailto:hr@akshayaitsolutions.com" className="underline font-semibold">
              hr@akshayaitsolutions.com
            </a>.
          </div>
        )}

        <div className="flex flex-col sm:flex-row gap-3">
          <button
            type="submit"
            disabled={status === "loading"}
            className="flex-1 py-3.5 px-6 rounded-full text-sm font-semibold text-white bg-abis-blue hover:bg-abis-deep disabled:opacity-60 transition-colors shadow-btn hover:shadow-btn-hover active:scale-95"
          >
            {status === "loading" ? "Validating..." : "Validate Enquiry"}
          </button>
          <a
            href="mailto:hr@akshayaitsolutions.com?subject=ABIS%20Website%20Enquiry"
            className="inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-full text-sm font-semibold text-abis-blue bg-white border border-abis-light hover:bg-abis-pale transition-colors"
          >
            <Mail className="w-4 h-4" />
            Email HR Directly
          </a>
        </div>
      </form>
    </>
  );
}
