import type { AmaTopic } from "@/lib/ama";

/**
 * Published AMA answers shown on /ama#published-answers.
 *
 * Add an entry only for a real question a visitor sent and a real answer the PRL.gg team approved.
 * Never add sample, placeholder or invented questions. While the list is empty the page says so.
 */
export interface AmaAnswer {
  question: string;
  topic: AmaTopic;
  /** The asker's name as they gave it, or "Anonymous". */
  askedBy: string;
  answer: string;
  /** Who answered, e.g. "PRL.gg Team". */
  answeredBy: string;
  /** ISO date the answer was published, e.g. "2027-01-15". */
  published: string;
}

export const publishedAnswers: AmaAnswer[] = [];
