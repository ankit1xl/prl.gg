import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CircleHelp, ClipboardCheck, Globe2, MessageSquareText, PenLine, Inbox } from "lucide-react";
import { AmaForm } from "@/components/ama/AmaForm";
import { Breadcrumbs } from "@/components/page/blocks";
import { JsonLd } from "@/components/seo/JsonLd";
import { TypeText } from "@/components/ui/TypeText";
import { amaTopicLabel } from "@/lib/ama";
import { publishedAnswers } from "@/content/ama";
import { site } from "@/lib/site";

/* Ask Me Anything. Standalone route (listed in the proxy's `standalone` set, the sitemap and the site map).
   Questions go to /api/ama. Answers appear only once added to src/content/ama.ts: nothing is invented. */

const title = "Ask Me Anything (AMA)";
const description =
  "Ask the PRL.gg team anything about short links, QR codes, analytics, bulk uploads or pricing. Publish anonymously if you prefer; selected answers appear here.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/ama" },
  openGraph: {
    type: "website",
    url: "/ama",
    title: `${title} | PRL.gg`,
    description,
    siteName: "PRL.gg",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "PRL.gg | Personal Redirect Link" }],
  },
  twitter: { card: "summary_large_image", title: `${title} | PRL.gg`, description, images: ["/og-image.png"] },
};

const STEPS = [
  { n: "01", icon: PenLine, title: "Ask", body: "Type your question, pick a topic and add your name and email. Switch on anonymous mode to keep your name off this page." },
  { n: "02", icon: ClipboardCheck, title: "We Review", body: "Our team reads every question and shortlists the ones most useful to everyone." },
  { n: "03", icon: MessageSquareText, title: "We Answer", body: "The PRL.gg team writes clear, honest answers." },
  { n: "04", icon: Globe2, title: "Published Here", body: "Selected questions and answers appear on this page for everyone to read." },
];

const fmtDate = (iso: string) => new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export default function AmaPage() {
  const crumbs = [{ name: "Home", href: "/" }, { name: "Ask Me Anything", href: "/ama" }];
  return (
    <>
      {publishedAnswers.length > 0 && (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "QAPage",
            url: `${site.url}/ama`,
            mainEntity: publishedAnswers.map((a) => ({
              "@type": "Question",
              name: a.question,
              author: { "@type": "Person", name: a.askedBy },
              acceptedAnswer: { "@type": "Answer", text: a.answer, datePublished: a.published, author: { "@type": "Organization", name: a.answeredBy } },
            })),
          }}
        />
      )}

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-line bg-offwhite">
        <div className="aurora" aria-hidden />
        <div className="grid-bg pointer-events-none absolute inset-0 opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent)]" aria-hidden />
        <div className="container-x relative py-8 sm:py-12 lg:py-14">
          <Breadcrumbs items={crumbs} />
          <div className="mx-auto mt-6 max-w-3xl text-center sm:mt-8">
            <p className="eyebrow"><CircleHelp className="size-3.5" aria-hidden /> Ask Me Anything (AMA)</p>
            <h1 className="mt-4 text-[34px] font-extrabold leading-[1.08] sm:text-5xl lg:text-[52px]"><TypeText text="Ask The PRL.gg Team Anything" /></h1>
            <p className="mt-4 text-lg leading-relaxed text-ink-500 sm:mt-5 sm:text-xl">
              Questions about short links, QR codes, analytics, bulk uploads or pricing? Send them here. Selected questions are answered
              and published on this page for everyone.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3 sm:mt-8">
              <a href="#ask-form" className="btn-primary">Ask A Question <ArrowRight className="size-4" aria-hidden /></a>
              <a href="#published-answers" className="btn-ghost">Read Answers</a>
            </div>
          </div>
        </div>
      </section>

      {/* Ask */}
      <section id="ask-form" aria-labelledby="ask-title" className="scroll-mt-24 bg-surface py-12 sm:py-16 lg:py-20">
        <div className="container-x grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-14">
          <div className="min-w-0">
            <p className="eyebrow"><PenLine className="size-3.5" aria-hidden /> Your Question</p>
            <h2 id="ask-title" className="mt-4 text-3xl font-extrabold sm:text-4xl"><TypeText text="Ask In Under A Minute" /></h2>
            <p className="mt-4 max-w-xl leading-relaxed text-ink-500">
              Write your question, choose a topic and add your name and email, so we can verify the question and tell you when it is answered. Switch on anonymous mode to publish it without your name.
            </p>
            <ol className="mt-8 grid gap-4">
              {STEPS.map(({ n, icon: Icon, title: t, body }) => (
                <li key={n} className="flex gap-4 rounded-2xl border border-line bg-offwhite p-4">
                  <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700" aria-hidden>
                    <Icon className="size-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="flex items-baseline gap-2">
                      <span className="text-xs font-bold tabular-nums text-gold-600" aria-hidden>{n}</span>
                      <span className="font-extrabold text-ink-900">{t}</span>
                    </span>
                    <span className="mt-1 block text-sm leading-relaxed text-ink-500">{body}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
          {/* data-no-motion: the form swaps to a confirmation state; the site reveal animation must not hide it. */}
          <div className="min-w-0 lg:pt-2" data-no-motion="">
            <AmaForm />
          </div>
        </div>
      </section>

      {/* Published answers */}
      <section id="published-answers" aria-labelledby="answers-title" className="scroll-mt-24 bg-offwhite py-12 sm:py-16 lg:py-20">
        <div className="container-x">
          <p className="eyebrow"><MessageSquareText className="size-3.5" aria-hidden /> Answers</p>
          <h2 id="answers-title" className="mt-4 text-3xl font-extrabold sm:text-4xl"><TypeText text="Published Answers" /></h2>
          {publishedAnswers.length ? (
            <ul className="mt-8 grid gap-4">
              {publishedAnswers.map((a) => (
                <li key={a.question} className="card p-5 sm:p-7">
                  <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">{amaTopicLabel(a.topic)}</p>
                  <h3 className="mt-2 text-lg font-extrabold leading-snug">{a.question}</h3>
                  <p className="mt-1 text-xs text-ink-500">Asked by {a.askedBy}</p>
                  <p className="mt-4 whitespace-pre-line leading-relaxed text-ink-700">{a.answer}</p>
                  <p className="mt-4 text-xs text-ink-500">Answered by {a.answeredBy} · <time dateTime={a.published}>{fmtDate(a.published)}</time></p>
                </li>
              ))}
            </ul>
          ) : (
            <div className="mt-8 rounded-[var(--radius-card)] border border-dashed border-line bg-surface p-6 text-center sm:p-10">
              <Inbox className="mx-auto size-9 text-ink-400" aria-hidden />
              <h3 className="mt-3 text-lg font-extrabold">No Answers Published Yet</h3>
              <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-ink-500">
                The first selected questions and their answers will appear here. Until then, the FAQ covers the questions people ask most.
              </p>
              <div className="mt-5 flex flex-wrap justify-center gap-3">
                <a href="#ask-form" className="btn-primary">Ask The First Question</a>
                <Link href="/resources/faq" className="btn-ghost">Read The FAQ <ArrowRight className="size-4" aria-hidden /></Link>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
