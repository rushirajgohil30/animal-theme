"use client";

import { useState } from "react";
import { CheckCircle2, AlertCircle, Loader2, Send } from "lucide-react";
import Reveal from "./Reveal";
import { validateInquiry } from "@/lib/validation";

const initial = { name: "", email: "", mobile: "", city: "", message: "" };

const fields = [
  { name: "name", label: "Full Name", type: "text", autoComplete: "name", placeholder: "Jane Doe" },
  { name: "email", label: "Email Address", type: "email", autoComplete: "email", placeholder: "jane@example.com" },
  { name: "mobile", label: "Mobile Number", type: "tel", autoComplete: "tel", placeholder: "+91 98765 43210" },
  { name: "city", label: "City", type: "text", autoComplete: "address-level2", placeholder: "Ahmedabad" },
];

const inputClass = (error) =>
  `w-full rounded-lg border bg-bg px-4 py-3 text-white placeholder:text-white/30 outline-none transition-colors focus:border-accent ${
    error ? "border-accent-hover" : "border-white/10"
  }`;

export default function ContactForm() {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: "idle", message: "" }); // idle | loading | success | error

  const loading = status.type === "loading";

  function handleChange(e) {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (loading) return;

    const { errors: found, valid } = validateInquiry(values);
    setErrors(found);
    if (!valid) {
      setStatus({ type: "error", message: "Please correct the highlighted fields." });
      return;
    }

    setStatus({ type: "loading", message: "" });
    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const json = await res.json().catch(() => ({}));

      if (res.ok && json.success) {
        setValues(initial);
        setErrors({});
        setStatus({ type: "success", message: json.message });
      } else {
        if (json.errors) setErrors(json.errors);
        setStatus({ type: "error", message: json.message || "Something went wrong. Please try again." });
      }
    } catch {
      setStatus({ type: "error", message: "Network error. Please check your connection and try again." });
    }
  }

  return (
    <section id="contact" className="bg-bg py-24">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <Reveal className="text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-accent">Contact</p>
          <h2 className="font-display text-4xl font-bold uppercase sm:text-5xl">Get in Touch</h2>
          <p className="mt-4 text-muted">
            Questions, ideas, or want to support wildlife conservation? Send us a message.
          </p>
        </Reveal>

        <Reveal delay={150}>
          <form
            onSubmit={handleSubmit}
            noValidate
            className="mt-12 grid gap-5 rounded-2xl border border-white/5 bg-surface p-6 sm:grid-cols-2 sm:p-10"
          >
            {fields.map((f) => (
              <div key={f.name}>
                <label htmlFor={f.name} className="mb-2 block text-sm font-medium">
                  {f.label} <span className="text-accent">*</span>
                </label>
                <input
                  id={f.name}
                  name={f.name}
                  type={f.type}
                  autoComplete={f.autoComplete}
                  placeholder={f.placeholder}
                  value={values[f.name]}
                  onChange={handleChange}
                  disabled={loading}
                  aria-invalid={Boolean(errors[f.name])}
                  aria-describedby={errors[f.name] ? `${f.name}-error` : undefined}
                  className={inputClass(errors[f.name])}
                />
                {errors[f.name] && (
                  <p id={`${f.name}-error`} className="mt-1.5 text-sm text-accent-hover">
                    {errors[f.name]}
                  </p>
                )}
              </div>
            ))}

            <div className="sm:col-span-2">
              <label htmlFor="message" className="mb-2 block text-sm font-medium">
                Message <span className="text-accent">*</span>
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                placeholder="Tell us how we can help..."
                value={values.message}
                onChange={handleChange}
                disabled={loading}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? "message-error" : undefined}
                className={`${inputClass(errors.message)} resize-y`}
              />
              {errors.message && (
                <p id="message-error" className="mt-1.5 text-sm text-accent-hover">
                  {errors.message}
                </p>
              )}
            </div>

            <div className="sm:col-span-2">
              <button
                type="submit"
                disabled={loading}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent px-8 py-3.5 font-semibold transition-all duration-300 hover:-translate-y-0.5 hover:bg-accent-hover hover:shadow-lg hover:shadow-accent/30 disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0"
              >
                {loading ? (
                  <>
                    <Loader2 size={18} className="animate-spin" /> Sending...
                  </>
                ) : (
                  <>
                    <Send size={18} /> Send Message
                  </>
                )}
              </button>

              <div aria-live="polite" className="mt-4">
                {status.type === "success" && (
                  <p className="flex items-start gap-2 rounded-lg border border-green-500/40 bg-green-500/10 p-4 text-sm text-green-400">
                    <CheckCircle2 size={20} className="shrink-0" /> {status.message}
                  </p>
                )}
                {status.type === "error" && (
                  <p className="flex items-start gap-2 rounded-lg border border-accent/50 bg-accent/10 p-4 text-sm text-accent-hover">
                    <AlertCircle size={20} className="shrink-0" /> {status.message}
                  </p>
                )}
              </div>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
