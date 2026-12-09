import { NextResponse, after } from "next/server";
import { ANONYMOUS, amaTopicLabel, validateAma, type AmaValues } from "@/lib/ama";
import { sendLeadToSalesforge, type LeadContext } from "@/lib/salesforge";

/**
 * AMA question endpoint (/ama form). Runs the same rules as the browser form (src/lib/ama.ts)
 * and returns field errors with HTTP 422. Valid questions go to the same Salesforge inbound
 * webhook as the contact form (form id "ama" in src/lib/salesforge-forms.ts), after the response.
 */
export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: real visitors never fill this hidden field.
  if (typeof body.website === "string" && body.website.trim()) return NextResponse.json({ ok: true });

  const s = (k: string) => (typeof body[k] === "string" ? (body[k] as string).trim() : "");
  const anonymous = body.anonymous === true;
  const data: AmaValues = {
    question: s("question"),
    topic: s("topic"),
    anonymous,
    name: s("name"),
    email: s("email"),
    consent: body.consent === true,
  };

  const errors = validateAma(data);
  if (Object.keys(errors).length) return NextResponse.json({ ok: false, errors }, { status: 422 });

  // Never fake success: without a configured inbox the question could not be delivered.
  if (!process.env.SALESFORGE_INBOUND_URL?.trim()) return NextResponse.json({ ok: false, error: "not-configured" }, { status: 503 });

  const ctx = readContext(body);
  after(() =>
    sendLeadToSalesforge(
      "ama",
      {
        name: data.name,
        email: data.email,
        public_name: anonymous ? ANONYMOUS : data.name,
        question: data.question,
        topic: amaTopicLabel(data.topic) ?? data.topic,
        anonymous: anonymous ? "yes" : "no",
        publish_consent: "yes",
      },
      ctx,
    ),
  );
  return NextResponse.json({ ok: true });
}

function readContext(body: Record<string, unknown>): LeadContext {
  const obj = (v: unknown) => (v && typeof v === "object" ? (v as Record<string, unknown>) : {});
  const s = (v: unknown) => (typeof v === "string" ? v : undefined);
  const page = obj(body.page);
  const utm = obj(body.utm);
  return {
    page: { url: s(page.url), title: s(page.title) },
    utm: { source: s(utm.source), medium: s(utm.medium), campaign: s(utm.campaign), term: s(utm.term), content: s(utm.content) },
  };
}
