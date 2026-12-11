"use client";

import { useEffect, useId, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { ChevronDown, Loader2, MessageCircle, Minus, Send, ShieldCheck, Sparkles } from "lucide-react";
import { AMA_FIELD_ORDER, AMA_TOPICS, QUESTION_MAX, validateAma, validateAmaField, type AmaField, type AmaValues } from "@/lib/ama";

type Msg = { id: number; from: "bot" | "user"; text: string; tone?: "error" };

const WELCOME = "Hi! Ask me anything about PRL.gg: short links, QR codes, analytics, security or pricing. Selected questions are reviewed, answered and published.";

/**
 * Floating "Ask Me Anything" chatbot. Submits to the existing /api/ama endpoint (same validation,
 * same Salesforge inbox, same review-and-publish workflow as the /ama form). Hidden on /ama itself.
 */
export function AmaChat() {
  const id = useId();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [details, setDetails] = useState(true);
  const [msgs, setMsgs] = useState<Msg[]>([{ id: 0, from: "bot", text: WELCOME }]);
  const [question, setQuestion] = useState("");
  const [topic, setTopic] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [sending, setSending] = useState(false);
  const [fieldErr, setFieldErr] = useState<Partial<Record<keyof AmaValues, string>>>({});
  const list = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLTextAreaElement>(null);
  const next = useRef(1);
  const tried = useRef(false); // set after the first send attempt; before that, empty fields are not flagged on blur

  useEffect(() => { list.current?.scrollTo({ top: list.current.scrollHeight, behavior: "smooth" }); }, [msgs, sending]);
  useEffect(() => { if (open) setTimeout(() => input.current?.focus(), 250); }, [open]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  if (pathname === "/ama") return null;

  const push = (m: Omit<Msg, "id">) => setMsgs((x) => [...x, { ...m, id: next.current++ }]);

  async function send() {
    if (sending) return;
    const values: AmaValues = { question: question.trim(), topic, anonymous: false, name: name.trim(), email: email.trim(), consent: true };
    tried.current = true;
    const errors = validateAma(values);
    setFieldErr(errors);
    if (Object.keys(errors).length) {
      // Show every error inline, open the details if one is in there, and focus the first invalid field.
      const first = AMA_FIELD_ORDER.find((k) => errors[k]);
      if (first && first !== "question") setDetails(true);
      setTimeout(() => (first === "question" ? input.current : document.getElementById(`${id}-${first}`))?.focus(), 30);
      return;
    }
    push({ from: "user", text: values.question });
    setSending(true);
    try {
      const website = "";
      const res = await fetch("/api/ama", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...values, website, ...(window.salesforgeTracking?.() ?? {}) }),
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok && json.ok) {
        push({ from: "bot", text: `Thank you! Your question was received. The team will review it and email you at ${values.email} if it is answered.` });
        setQuestion("");
        tried.current = false;
        setFieldErr({});
        setDetails(false);
      } else if (res.status === 422 && json.errors) {
        setFieldErr(json.errors);
        setDetails(true);
        push({ from: "bot", tone: "error", text: Object.values(json.errors as Record<string, string>)[0] ?? "Please check your details." });
      } else if (json.error === "not-configured") {
        push({ from: "bot", tone: "error", text: "This form isn't connected to an inbox yet, so your question was not sent. Please use the contact page instead." });
      } else {
        push({ from: "bot", tone: "error", text: "Your question couldn't be delivered. Please try again in a moment." });
      }
    } catch {
      push({ from: "bot", tone: "error", text: "Check your connection and try again." });
    } finally {
      setSending(false);
    }
  }

  const f = "w-full rounded-xl border border-ink-400/40 bg-surface-2 px-3 py-2.5 text-sm text-ink-900 placeholder:text-ink-400 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20";
  const bad = (k: keyof AmaValues) => (fieldErr[k] ? "!border-danger focus:!ring-danger/20" : "");
  const cur = (): AmaValues => ({ question, topic, anonymous: false, name, email, consent: true });
  // Check one field: on blur, and on change once it already shows an error (so it clears as soon as it is valid).
  const check = (k: AmaField, over?: Partial<AmaValues>) => {
    const e = validateAmaField(k, { ...cur(), ...over });
    setFieldErr((x) => { const c = { ...x }; if (e) c[k] = e; else delete c[k]; return c; });
  };
  const live = (k: AmaField, over: Partial<AmaValues>) => { if (fieldErr[k]) check(k, over); };
  const props = (k: AmaField) => ({ "aria-invalid": !!fieldErr[k], "aria-describedby": fieldErr[k] ? `${id}-${k}-e` : undefined, onBlur: () => { if (tried.current || String(cur()[k] ?? "").trim()) check(k); } });
  const msg = (k: AmaField) => fieldErr[k] && <p id={`${id}-${k}-e`} role="alert" className="mt-1 text-xs font-medium text-danger">{fieldErr[k]}</p>;

  return (
    <>
      {/* Launcher */}
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open Ask Me Anything chat"
        aria-expanded={open}
        aria-controls={`${id}-panel`}
        className={`ama-launch fixed right-[3.75rem] bottom-3 z-40 inline-flex h-11 items-center gap-2 rounded-full bg-primary px-4 text-sm font-bold text-primary-fg shadow-[var(--shadow-lift)] ring-2 ring-white/40 dark:ring-black/20 transition duration-300 hover:-translate-y-0.5 hover:bg-primary-hover sm:right-[5.5rem] sm:bottom-6 motion-reduce:transition-none ${open ? "pointer-events-none scale-75 opacity-0" : "scale-100 opacity-100"}`}
      >
        <span className="relative flex">
          <MessageCircle className="size-[18px]" aria-hidden />
          <span className="absolute -top-1 -right-1 size-2 rounded-full bg-gold-400 ring-2 ring-primary" aria-hidden />
        </span>
        Ask Me
      </button>

      {/* Panel */}
      <section
        id={`${id}-panel`}
        role="dialog"
        aria-label="Ask Me Anything"
        aria-hidden={!open}
        inert={!open}
        className={`fixed inset-x-3 bottom-3 z-50 flex max-h-[min(640px,calc(100dvh-1.5rem))] origin-bottom-right flex-col overflow-hidden rounded-3xl border border-ink-400/40 bg-surface text-ink-900 ring-1 ring-black/5 dark:ring-white/10 shadow-[0_30px_80px_-20px_rgb(0_0_0/0.55)] transition duration-300 ease-out sm:inset-x-auto sm:right-[5.5rem] sm:bottom-6 sm:w-[380px] motion-reduce:transition-none ${open ? "translate-y-0 scale-100 opacity-100" : "pointer-events-none translate-y-4 scale-90 opacity-0"}`}
      >
        <header className="flex items-center gap-3 bg-gradient-to-r from-[#0b3d2a] to-[#17693f] px-4 py-3.5 text-white">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-white/20"><Sparkles className="size-4" aria-hidden /></span>
          <div className="min-w-0 flex-1">
            <h2 className="!text-white text-base leading-tight font-extrabold">Ask Me Anything</h2>
            <p className="text-xs text-white/85">PRL.gg Link Management</p>
          </div>
          <button type="button" onClick={() => setOpen(false)} aria-label="Minimize chat" className="flex size-9 items-center justify-center rounded-full bg-white/20 transition hover:bg-white/30">
            <Minus className="size-5" aria-hidden />
          </button>
        </header>

        <div ref={list} className="min-h-[140px] flex-1 space-y-3 overflow-y-auto px-4 py-4" aria-live="polite">
          {msgs.map((m) => (
            <p
              key={m.id}
              className={`ama-msg max-w-[88%] rounded-2xl border px-3.5 py-2.5 text-sm leading-relaxed ${
                m.from === "user" ? "ml-auto rounded-br-md border-transparent bg-primary text-primary-fg" : m.tone === "error" ? "rounded-bl-md border-danger/40 bg-danger/10 text-ink-900" : "rounded-bl-md border-ink-400/30 bg-surface-2 text-ink-900"
              }`}
            >
              {m.text}
            </p>
          ))}
          {sending && (
            <p className="flex w-fit items-center gap-1 rounded-2xl rounded-bl-md border border-line bg-surface-2 px-4 py-3" aria-label="Sending">
              {[0, 1, 2].map((i) => <i key={i} className="size-1.5 animate-bounce rounded-full bg-ink-400" style={{ animationDelay: `${i * 150}ms` }} />)}
            </p>
          )}
        </div>

        <form className="border-t border-ink-400/30 bg-surface p-3" onSubmit={(e) => { e.preventDefault(); void send(); }} noValidate>
          <button type="button" onClick={() => setDetails((d) => !d)} aria-expanded={details} className="flex w-full items-center gap-2 rounded-xl border border-ink-400/40 bg-surface-2 px-3 py-2 text-xs font-semibold text-ink-700">
            <ShieldCheck className="size-4" aria-hidden /> Your details · Choose a category
            <ChevronDown className={`ml-auto size-4 transition-transform ${details ? "" : "rotate-180"}`} aria-hidden />
          </button>

          {details && (
            <div className="mt-3 space-y-2.5">
              <div className="grid grid-cols-2 gap-2">
                <div className="min-w-0">
                  <input id={`${id}-name`} aria-label="Your name" placeholder="Your name" autoComplete="name" maxLength={60} value={name} onChange={(e) => { setName(e.target.value); live("name", { name: e.target.value }); }} className={`${f} ${bad("name")}`} {...props("name")} />
                  {msg("name")}
                </div>
                <div className="min-w-0">
                  <input id={`${id}-email`} aria-label="Email" type="email" placeholder="you@company.com" autoComplete="email" maxLength={200} value={email} onChange={(e) => { setEmail(e.target.value); live("email", { email: e.target.value }); }} className={`${f} ${bad("email")}`} {...props("email")} />
                  {msg("email")}
                </div>
              </div>
              <div>
                <select id={`${id}-topic`} aria-label="Category" value={topic} onChange={(e) => { setTopic(e.target.value); live("topic", { topic: e.target.value }); }} className={`${f} ${bad("topic")}`} {...props("topic")}>
                  <option value="" disabled>Select a category</option>
                  {AMA_TOPICS.map((t) => <option key={t.id} value={t.id}>{t.label}</option>)}
                </select>
                {msg("topic")}
              </div>
            </div>
          )}

          <div className="mt-3 flex items-end gap-2">
            <textarea
              ref={input}
              aria-label="Type your question"
              placeholder="Type your question..."
              rows={2}
              maxLength={QUESTION_MAX}
              value={question}
              onChange={(e) => { setQuestion(e.target.value); live("question", { question: e.target.value }); }}
              onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); void send(); } }}
              className={`${f} min-w-0 flex-1 resize-none ${bad("question")}`}
              {...props("question")}
            />
            <button type="submit" disabled={sending} aria-label="Send question" className="flex size-11 shrink-0 items-center justify-center rounded-full bg-primary text-primary-fg shadow-[var(--shadow-soft)] transition hover:bg-primary-hover disabled:opacity-60">
              {sending ? <Loader2 className="size-4 animate-spin" aria-hidden /> : <Send className="size-4" aria-hidden />}
            </button>
          </div>
          {msg("question")}
          <p className="mt-1.5 text-right text-[11px] text-ink-500">{QUESTION_MAX - question.length} characters left · Enter to send</p>
        </form>
      </section>
    </>
  );
}
