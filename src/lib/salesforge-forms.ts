/**
 * Every lead form that is sent to Salesforge (inbound webhook).
 *
 * Not sent:
 * - Demo tools (ProtectionDemo, ShortenerDemo, UtmBuilder, BulkDemo, QrDemo): interactive
 *   product demos, they collect no contact details.
 * - Site search (SearchDialog) and Explore filters: not lead forms.
 * There is no newsletter, pop-up, landing-page or third-party embedded form on this site.
 *
 * Adding a form = add one entry here, call `sendLeadToSalesforge(id, values, context)` from its
 * server handler, and (for browser forms) include `salesforgeTracking()` in its request.
 */
export interface SalesforgeForm {
  name: string;
  /** our lead key -> their form field name */
  fields: Partial<Record<"name" | "first_name" | "last_name" | "phone" | "email" | "city" | "state" | "pincode" | "language" | "notes", string>>;
  /** their field names passed through as extra keys */
  extras?: string[];
  product?: { fixed: string } | { field: string; options: string[] } | { fromPage: true };
  /** left out = default listener; otherwise SALESFORGE_INBOUND_URL_<ROUTE> etc. */
  route?: string;
  /** off = sends nothing */
  enabled?: boolean;
}

export const SALESFORGE_FORMS: Record<string, SalesforgeForm> = {
  contact: {
    name: "Contact form",
    fields: { name: "name", phone: "phone", email: "email", notes: "message" },
    extras: ["company", "topic"],
  },
  ama: {
    name: "Ask Me Anything question",
    fields: { name: "name", email: "email", notes: "question" },
    extras: ["topic", "anonymous", "public_name", "publish_consent"],
  },
};
