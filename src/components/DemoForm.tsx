"use client";

import { useState } from "react";

type Fields = { fname: string; lname: string; email: string; phone: string; company: string; title: string; message: string };
const EMPTY: Fields = { fname: "", lname: "", email: "", phone: "", company: "", title: "", message: "" };
const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

function Field({
  id, label, value, onChange, type = "text", invalid, textarea, placeholder, autoComplete,
}: {
  id: keyof Fields; label: string; value: string; onChange: (v: string) => void;
  type?: string; invalid?: boolean; textarea?: boolean; placeholder?: string; autoComplete?: string;
}) {
  const cls = `w-full rounded-[9px] border bg-bg px-3.5 py-[11px] text-[15px] text-ink transition-colors focus:border-blue focus:bg-white focus:outline-none ${
    invalid ? "border-alert" : "border-hairline"
  }`;
  return (
    <div className="mb-4">
      <label htmlFor={id} className="mb-[7px] block font-mono text-[11.5px] font-medium uppercase tracking-[0.04em] text-muted">
        {label}
      </label>
      {textarea ? (
        <textarea id={id} value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} rows={3} className={`${cls} min-h-[82px] resize-y`} />
      ) : (
        <input id={id} type={type} value={value} autoComplete={autoComplete} onChange={(e) => onChange(e.target.value)} className={cls} />
      )}
    </div>
  );
}

export function DemoForm() {
  const [f, setF] = useState<Fields>(EMPTY);
  const [bad, setBad] = useState<string[]>([]);
  const [msg, setMsg] = useState<{ kind: "ok" | "err"; text: string } | null>(null);
  const set = (k: keyof Fields) => (v: string) => setF((s) => ({ ...s, [k]: v }));

  function submit() {
    const problems: string[] = [];
    if (!f.fname.trim()) problems.push("fname");
    if (!f.lname.trim()) problems.push("lname");
    if (!isEmail(f.email.trim())) problems.push("email");
    if (!f.company.trim()) problems.push("company");
    setBad(problems);
    if (problems.length) {
      setMsg({ kind: "err", text: "Please add your name, a valid work email, and your organization." });
      return;
    }
    setMsg({ kind: "ok", text: `Thank you, ${f.fname.trim()}. Your demo request is in — our team will reach out within one business day.` });
    setF(EMPTY);
  }

  return (
    <div className="card rounded-[18px] p-[30px] shadow-[var(--shadow-soft)]">
      <div className="grid gap-3.5 sm:grid-cols-2">
        <Field id="fname" label="First name" value={f.fname} onChange={set("fname")} invalid={bad.includes("fname")} autoComplete="given-name" />
        <Field id="lname" label="Last name" value={f.lname} onChange={set("lname")} invalid={bad.includes("lname")} autoComplete="family-name" />
      </div>
      <Field id="email" label="Work email" type="email" value={f.email} onChange={set("email")} invalid={bad.includes("email")} autoComplete="email" />
      <div className="grid gap-3.5 sm:grid-cols-2">
        <Field id="phone" label="Phone" type="tel" value={f.phone} onChange={set("phone")} autoComplete="tel" />
        <Field id="company" label="Organization" value={f.company} onChange={set("company")} invalid={bad.includes("company")} autoComplete="organization" />
      </div>
      <Field id="title" label="Job title" value={f.title} onChange={set("title")} autoComplete="organization-title" />
      <Field id="message" label="What would you like to see?" value={f.message} onChange={set("message")} textarea placeholder="Tell us about your units, intervals, and current process." />
      <button type="button" onClick={submit} className="btn btn-primary w-full">
        Request my demo
      </button>
      <p className="mt-1 text-[12.5px] text-muted">We’ll only use your details to arrange the demo. No PHI, please.</p>
      {msg && (
        <div
          role="status"
          aria-live="polite"
          className={`mt-3.5 rounded-[9px] border p-3.5 text-[14.5px] font-medium ${
            msg.kind === "ok" ? "border-blue/30 bg-blue/[0.09] text-blue-deep" : "border-alert/30 bg-alert/[0.07] text-alert"
          }`}
        >
          {msg.text}
        </div>
      )}
    </div>
  );
}
