/**
 * Site-wide configuration. Product destinations are the real prl.gg routes
 * verified during the audit; override the base with NEXT_PUBLIC_APP_URL.
 */
const APP = (process.env.NEXT_PUBLIC_APP_URL ?? "https://prl.gg").replace(/\/+$/, "");

export const site = {
  name: "PRL.gg",
  fullName: "Personal Redirect Link",
  tagline: "Short Links. Smarter Redirects. Total Control.",
  description:
    "PRL.gg is a smart URL shortener and link management platform for creating customizable, trackable, secure and shareable redirect links.",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://prl.gg").replace(/\/+$/, ""),
  links: {
    signup: `${APP}/signup`,
    login: `${APP}/login`,
    bookCall: `${APP}/book-a-call/`,
    extension: `${APP}/extension/download`,
  },
  // TODO: replace with the real support inbox and social profile URLs.
  email: "contact@prl.gg",
  social: {
    facebook: "https://www.facebook.com/",
    instagram: "https://www.instagram.com/",
    linkedin: "https://www.linkedin.com/",
    x: "https://x.com/",
    youtube: "https://www.youtube.com/",
  },
} as const;
