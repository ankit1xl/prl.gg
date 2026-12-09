"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { CheckCircle2, EyeOff, Send } from "lucide-react";
import { site } from "@/lib/site";
import {
  AMA_FIELD_ORDER, AMA_TOPICS, ANONYMOUS, NAME_MAX, QUESTION_MAX, validateAma, validateAmaField,
  type AmaField, type AmaValues,
} from "@/lib/ama";

type Status = { kind: "idle" } | { kind: "sending" } | { kind: "sent" } | { kind: "error"; message: string; offline?: boolean };
type Errors = Partial<Record<AmaField, string>>;

const EMPTY: AmaValues = { question: "", topic: "", anonymous: false, name: "", email: "", consent: false };

/**
 * AMA question form. Same validation pattern as the contact form: errors appear once a field
 * has been left or the form is submitted, and clear as soon as the value is valid.
 * The server repeats the checks (src/lib/ama.ts) and never reports success it did not achieve.
 */
export function AmaForm() {
  const id = useId();
  const [v, setV] = useState<AmaValues>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState<Partial<Record<AmaField, boolean>>>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const fid = (f: AmaField) => `${id}-${f}`;

  function set<K extends keyof AmaValues>(key: K, value: AmaValues[K]) {
    const next = { ...v, [key]: value };
    setV(next);
    if (status.kind === "error") setStatus({ kind: "idle" });
    // Re-check the field that changed.
    if (key === "anonymous") return;
    const field = key as AmaField;
    const err = validateAmaField(field, next);
    setErrors((e) => {
      const copy = { ...e };
      if (err && (touched[field] || copy[field])) copy[field] = err;
      else delete copy[field];
      return copy;
    });
  }

  function blur(f: AmaField) {
    setTouched((t) => ({ ...t, [f]: true }));
    const err = validateAmaField(f, v);
    setErrors((e) => {
      const copy = { ...e };
      if (err) copy[f] = err;
      else delete copy[f];
      return copy;
    });
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const all = validateAma(v);
    setErrors(all);
    setTouched(Object.fromEntries(AMA_FIELD_ORDER.map((f) => [f, true])));
    const first = AMA_FIELD_ORDER.find((f) => all[f]);
    if (first) return document.getElementById(fid(first))?.focus();

    setStatus({ kind: "sending" });
    try {
      const website = (e.currentTarget.elements.namedItem("website") as HTMLInputElement | null)?.value ?? "";
      const payload = {
        question: v.question.trim(),
        topic: v.topic,
        anonymous: v.anonymous,
        name: v.name.trim(),
        email: v.email.trim(),
        consent: v.consent,
        website,
        ...(window.salesforgeTracking?.() ?? {}),
      };
      const res = await fetch("/api/ama", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(payload) });
      const json = await res.json().catch(() => ({}));
      if (res.ok && json.ok) return setStatus({ kind: "sent" });
      if (res.status === 422 && json.errors) {
        setErrors(json.errors);
        const f = AMA_FIELD_ORDER.find((k) => json.errors[k]);
        if (f) document.getElementById(fid(f))?.focus();
        return setStatus({ kind: "idle" });
      }
      if (json.error === "not-configured") {
        return setStatus({ kind: "error", offline: true, message: "This form isn't connected to an inbox yet, so your question was not sent." });
      }
      setStatus({ kind: "error", message: "Your question couldn't be delivered. Please try again in a moment." });
    } catch {
      setStatus({ kind: "error", message: "Check your connection and try again." });
    }
  }

  if (status.kind === "sent") {
    return (
      <div className="card p-6 sm:p-8" role="status">
        <CheckCircle2 className="size-8 text-emerald-600" aria-hidden />
        <h3 className="mt-3 text-xl font-extrabold">Question Received</h3>
        <p className="mt-2 text-sm leading-relaxed text-ink-500">
          Thank you. The PRL.gg team will read your question and email you at {v.email.trim()} if it is answered.
        </p>
        <button type="button" className="btn-ghost mt-5" onClick={() => { setV(EMPTY); setErrors({}); setTouched({}); setStatus({ kind: "idle" }); }}>
          Ask Another Question
        </button>
      </div>
    );
  }

  const err = (f: AmaField) => errors[f] && <p id={`${fid(f)}-e`} className="mt-1.5 text-xs text-danger">{errors[f]}</p>;
  const described = (f: AmaField, extra?: string) => [errors[f] ? `${fid(f)}-e` : "", extra ?? ""].filter(Boolean).join(" ") || undefined;
  const count = v.question.length;

  return (
    <form className="card grid gap-5 p-5 sm:p-7" onSubmit={onSubmit} noValidate aria-label="Ask a question">
      {/* Question */}
      <div>
        <div className="flex items-baseline justify-between gap-3">
          <label htmlFor={fid("question")} className="label">Your Question *</label>
          <span id={`${fid("question")}-count`} className={`text-xs tabular-nums ${count >= QUESTION_MAX ? "font-semibold text-gold-700" : "text-ink-500"}`} aria-live="polite">
            {count} / {QUESTION_MAX}
          </span>
        </div>
        <textarea
          id={fid("question")}
          name="question"
          value={v.question}
          maxLength={QUESTION_MAX}
          rows={5}
          placeholder="For example: How do I change where a short link goes after I have shared it?"
          className="field resize-y"
          aria-invalid={!!errors.question}
          aria-describedby={described("question", `${fid("question")}-count`)}
          onChange={(e) => set("question", e.target.value)}
          onBlur={() => blur("question")}
        />
        {err("question")}
      </div>

      {/* Topic */}
      <div>
        <label htmlFor={fid("topic")} className="label">Topic *</label>
        <select
          id={fid("topic")}
          name="topic"
          value={v.topic}
          className="field"
          aria-invalid={!!errors.topic}
          aria-describedby={described("topic")}
          onChange={(e) => set("topic", e.target.value)}
          onBlur={() => blur("topic")}
        >
          <option value="" disabled>Choose a topic</option>
          {AMA_TOPICS.map((t) => <option key={t.id} value={t.id}>{t.label}</option>)}
        </select>
        {err("topic")}
      </div>

      {/* Anonymous */}
      <button
        type="button"
        role="switch"
        aria-checked={v.anonymous}
        aria-describedby={`${id}-anon-d`}
        onClick={() => set("anonymous", !v.anonymous)}
        className={`flex w-full items-center gap-4 rounded-2xl border p-4 text-left transition-colors motion-reduce:transition-none ${v.anonymous ? "border-emerald-500 bg-emerald-50" : "border-line bg-surface-2/60 hover:border-emerald-500"}`}
      >
        <EyeOff className="size-5 shrink-0 text-emerald-700" aria-hidden />
        <span className="min-w-0 flex-1">
          <span className="block text-sm font-bold text-ink-900">Ask Anonymously</span>
          <span id={`${id}-anon-d`} className="mt-0.5 block text-xs leading-relaxed text-ink-500">
            We still need your name and email, but the question is published as &ldquo;{ANONYMOUS}&rdquo;.
          </span>
        </span>
        <span aria-hidden className={`relative inline-flex h-6 w-11 shrink-0 rounded-full transition-colors motion-reduce:transition-none ${v.anonymous ? "bg-emerald-600" : "bg-ink-400/40"}`}>
          <span className={`absolute top-0.5 size-5 rounded-full bg-white shadow transition-transform motion-reduce:transition-none ${v.anonymous ? "translate-x-[22px]" : "translate-x-0.5"}`} />
        </span>
      </button>

      {/* Name + email */}
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={fid("name")} className="label">Your Name *</label>
          <input
            id={fid("name")}
            name="name"
            value={v.name}
            required
            maxLength={NAME_MAX}
            autoComplete="name"
            className="field"
            aria-invalid={!!errors.name}
            aria-describedby={described("name", `${fid("name")}-h`)}
            onChange={(e) => set("name", e.target.value)}
            onBlur={() => blur("name")}
          />
          <p id={`${fid("name")}-h`} className="mt-1.5 text-xs text-ink-500">{v.anonymous ? `Kept private. The question is published as "${ANONYMOUS}".` : "Shown with your question."}</p>
          {err("name")}
        </div>
        <div>
          <label htmlFor={fid("email")} className="label">Email *</label>
          <input
            id={fid("email")}
            name="email"
            type="email"
            required
            value={v.email}
            maxLength={200}
            autoComplete="email"
            className="field"
            aria-invalid={!!errors.email}
            aria-describedby={described("email", `${fid("email")}-h`)}
            onChange={(e) => set("email", e.target.value)}
            onBlur={() => blur("email")}
          />
          <p id={`${fid("email")}-h`} className="mt-1.5 text-xs text-ink-500">We will tell you when it is answered. Never published or shared.</p>
          {err("email")}
        </div>
      </div>

      {/* Consent */}
      <div>
        <label className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-ink-700">
          <input
            id={fid("consent")}
            type="checkbox"
            name="consent"
            checked={v.consent}
            className="mt-1 size-4 shrink-0 accent-emerald-600"
            aria-invalid={!!errors.consent}
            aria-describedby={described("consent")}
            onChange={(e) => { set("consent", e.target.checked); setTouched((t) => ({ ...t, consent: true })); }}
          />
          <span>I agree that my question may be published on this page, and I have not included passwords or other people&apos;s personal data. *</span>
        </label>
        {err("consent")}
      </div>

      <div className="hidden" aria-hidden>
        <label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>

      {status.kind === "error" && (
        <p className="rounded-xl bg-gold-100 p-3 text-sm text-gold-700" role="alert">
          {status.message}{" "}
          {status.offline && <>Please <Link href="/contact" className="font-semibold underline">contact the PRL.gg team</Link> or <a href={site.links.bookCall} className="font-semibold underline">book a call</a> instead.</>}
        </p>
      )}

      <button type="submit" className="btn-primary w-full sm:w-fit" disabled={status.kind === "sending"}>
        <Send className="size-4" aria-hidden /> {status.kind === "sending" ? "Sending…" : "Submit Question"}
      </button>
    </form>
  );
}
