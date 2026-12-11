/**
 * Ask Me Anything (AMA): shared rules for the /ama form (browser) and /api/ama (server).
 * Topics are PRL.gg's own product areas, each one a real section of this site.
 */
export const AMA_TOPICS = [
  { id: "links", label: "Short Links And Custom Slugs" },
  { id: "qr", label: "QR Codes" },
  { id: "analytics", label: "Analytics And UTM Tracking" },
  { id: "bulk", label: "Bulk Link Creation" },
  { id: "profiles", label: "Profiles And Link In Bio" },
  { id: "security", label: "Link Security" },
  { id: "extension", label: "Browser Extension" },
  { id: "api", label: "API And Developers" },
  { id: "pricing", label: "Pricing And Plans" },
  { id: "account", label: "Account And Support" },
  { id: "other", label: "Something Else" },
] as const;

export type AmaTopic = (typeof AMA_TOPICS)[number]["id"];

export const QUESTION_MIN = 10;
export const QUESTION_MAX = 500;
export const NAME_MIN = 2;
export const NAME_MAX = 60;
export const ANONYMOUS = "Anonymous";

export interface AmaValues {
  question: string;
  topic: string;
  anonymous: boolean;
  name: string;
  email: string;
  consent: boolean;
}

export type AmaField = "question" | "topic" | "name" | "email" | "consent";
export const AMA_FIELD_ORDER: AmaField[] = ["question", "topic", "name", "email", "consent"];

export function amaTopicLabel(id: string): string | undefined {
  return AMA_TOPICS.find((t) => t.id === id)?.label;
}

export function validateAmaField(field: AmaField, v: AmaValues): string | undefined {
  switch (field) {
    case "question": {
      const q = v.question.trim();
      if (!q) return "Write your question.";
      if (q.length < QUESTION_MIN) return `Write at least ${QUESTION_MIN} characters.`;
      if (q.length > QUESTION_MAX) return `Keep your question to ${QUESTION_MAX} characters.`;
      return;
    }
    case "topic":
      return amaTopicLabel(v.topic) ? undefined : "Choose a topic.";
    // Name and email are always required, also in anonymous mode (which only hides the public name).
    case "name": {
      const n = v.name.trim();
      if (!n) return "Please enter your name.";
      if (n.length < NAME_MIN) return `Please enter your name (at least ${NAME_MIN} characters).`;
      if (n.length > NAME_MAX) return `Keep your name to ${NAME_MAX} characters.`;
      // Letters (any language) plus spaces, apostrophes, dots and hyphens; no digits or symbols.
      return /^\p{L}[\p{L}\p{M}\s'’.\-]*$/u.test(n) ? undefined : "Please enter a valid name using letters only.";
    }
    case "email": {
      const e = v.email.trim();
      if (!e) return "Please enter your email address.";
      // name@domain.tld: something before @, a domain, a dot, and a top-level part of 2+ characters.
      return /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)*\.[^\s@.]{2,}$/.test(e) ? undefined : "Please enter a valid email address, like name@domain.com.";
    }
    case "consent":
      return v.consent ? undefined : "Tick the box to agree before sending.";
  }
}

export function validateAma(v: AmaValues): Partial<Record<AmaField, string>> {
  const errors: Partial<Record<AmaField, string>> = {};
  for (const f of AMA_FIELD_ORDER) {
    const e = validateAmaField(f, v);
    if (e) errors[f] = e;
  }
  return errors;
}
