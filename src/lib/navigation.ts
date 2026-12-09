/**
 * Site navigation. Every href must be a route in src/content/inventory.ts —
 * `npm run qa` fails on any broken internal link.
 */

export interface NavItem {
  label: string;
  href: string;
  description?: string;
}

export interface NavColumn {
  heading: string;
  items: NavItem[];
}

export interface NavMenu {
  label: string;
  href: string;
  columns: NavColumn[];
  /** Highlighted card shown at the side of the mega-menu. */
  feature?: { title: string; body: string; href: string; cta: string };
}

export type PrimaryNavEntry = NavMenu | NavItem;

export const isMenu = (e: PrimaryNavEntry): e is NavMenu => "columns" in e;

export const primaryNav: PrimaryNavEntry[] = [
  // "Home" opens the main home page at the site root. The /prl landing page stays reachable from the footer ("Landing Page").
  { label: "Home", href: "/" },
  {
    label: "Product",
    href: "/features",
    columns: [
      {
        heading: "Create",
        items: [
          { label: "URL Shortener", href: "/features/url-shortening", description: "Clean short links with your own slug" },
          { label: "Custom Slugs", href: "/features/custom-slugs", description: "Your link, your words" },
          { label: "QR Code Generator", href: "/features/qr-code-generator", description: "A print-ready QR for every link" },
          { label: "Bulk Link Creation", href: "/features/bulk-link-creation", description: "Hundreds of links from one file" },
          { label: "Browser Extension", href: "/features/browser-extension", description: "PRL.gg from your browser" },
        ],
      },
      {
        heading: "Track",
        items: [
          { label: "Link Analytics", href: "/features/link-analytics", description: "Clicks, sources, devices, countries" },
          { label: "UTM Tracking", href: "/features/utm-tracking", description: "Campaign parameters on any link" },
          { label: "Campaign Management", href: "/features/campaign-management", description: "Read a campaign as one number" },
          { label: "Referral & Affiliate Tracking", href: "/features/referral-and-affiliate-tracking", description: "Credit links to people and coupons" },
        ],
      },
      {
        heading: "Control",
        items: [
          { label: "Link Security", href: "/features/link-security", description: "Every protection in one place" },
          { label: "Password Protection", href: "/features/password-protection", description: "Gate a destination" },
          { label: "Expiring Links", href: "/features/link-expiration", description: "Links that retire on schedule" },
          { label: "Destination Management", href: "/features/destination-management", description: "Change where a link goes" },
          { label: "Team Link Management", href: "/features/team-link-management", description: "Roles, activity and logs" },
        ],
      },
      {
        heading: "Platform",
        items: [
          { label: "Products", href: "/products" },
          { label: "Services", href: "/services" },
          { label: "Platform Overview", href: "/platform" },
          { label: "Profiles (Link in Bio)", href: "/platform/profiles" },
          { label: "Link Organization", href: "/features/link-organization" },
          { label: "Link Sharing", href: "/features/link-sharing" },
          { label: "All features", href: "/features" },
        ],
      },
    ],
    feature: { title: "Free UTM Builder", body: "Build a tagged campaign URL in seconds, right in your browser.", href: "/tools/utm-builder", cta: "Open the builder" },
  },
  {
    label: "Solutions",
    href: "/use-cases",
    columns: [
      {
        heading: "By role",
        items: [
          { label: "All solutions", href: "/solutions" },
          { label: "Marketers", href: "/use-cases/marketers" },
          { label: "Agencies", href: "/use-cases/agencies" },
          { label: "Businesses", href: "/use-cases/businesses" },
          { label: "Small Businesses", href: "/use-cases/small-businesses" },
          { label: "Creators", href: "/use-cases/creators" },
          { label: "Sales Teams", href: "/use-cases/sales-teams" },
          { label: "Developers", href: "/use-cases/developers" },
        ],
      },
      {
        heading: "By channel",
        items: [
          { label: "Social Media", href: "/use-cases/social-media-marketing" },
          { label: "Email Campaigns", href: "/use-cases/email-campaigns" },
          { label: "WhatsApp Marketing", href: "/use-cases/whatsapp-marketing" },
          { label: "Influencer Campaigns", href: "/use-cases/influencer-campaigns" },
          { label: "Print Marketing", href: "/use-cases/print-marketing" },
          { label: "Event Registration", href: "/use-cases/event-registration" },
          { label: "All use cases", href: "/use-cases" },
        ],
      },
      {
        heading: "By industry",
        items: [
          { label: "Real Estate", href: "/industries/real-estate" },
          { label: "E-Commerce", href: "/industries/ecommerce" },
          { label: "Events", href: "/industries/events" },
          { label: "Retail", href: "/industries/retail" },
          { label: "Restaurants & Cafés", href: "/industries/restaurants-and-cafes" },
          { label: "Education", href: "/industries/education" },
          { label: "All industries", href: "/industries" },
        ],
      },
    ],
    feature: { title: "Why PRL.gg", body: "More than a URL shortener: a control layer between what you publish and where people land.", href: "/why-prl-gg", cta: "See the difference" },
  },
  {
    label: "Resources",
    href: "/resources",
    columns: [
      {
        heading: "Learn",
        items: [
          { label: "All resources", href: "/resources" },
          { label: "How It Works", href: "/how-it-works" },
          { label: "Glossary", href: "/resources/glossary" },
          { label: "FAQ", href: "/resources/faq" },
          { label: "What Is Link Management?", href: "/resources/what-is-link-management" },
          { label: "What Are UTM Parameters?", href: "/utm/what-are-utm-parameters" },
        ],
      },
      {
        heading: "How-to guides",
        items: [
          { label: "Create Your First Short Link", href: "/guides/create-your-first-short-link" },
          { label: "Add UTM Parameters", href: "/guides/add-utm-parameters" },
          { label: "Download a QR Code", href: "/guides/download-a-qr-code" },
          { label: "Password-Protect a Link", href: "/guides/password-protect-a-link" },
          { label: "Bulk Upload Links", href: "/guides/bulk-upload-links" },
          { label: "Read Your Link Analytics", href: "/guides/read-your-link-analytics" },
        ],
      },
      {
        heading: "Library",
        items: [
          { label: "Blog", href: "/blog" },
          { label: "Insights", href: "/insights" },
          { label: "How-to Guides", href: "/guides" },
          { label: "Reports", href: "/reports" },
          { label: "Whitepapers", href: "/whitepapers" },
          { label: "Webinars", href: "/webinars" },
          { label: "Events", href: "/events" },
        ],
      },
      {
        heading: "Tools & more",
        items: [
          { label: "UTM Builder", href: "/tools/utm-builder" },
          { label: "Campaign Launch Checklist", href: "/resources/campaign-launch-checklist" },
          { label: "QR Print Checklist", href: "/resources/qr-print-checklist" },
          { label: "Compare: Traditional Shortener", href: "/compare/traditional-url-shortener" },
          { label: "Developers", href: "/developers" },
          { label: "What's New", href: "/whats-new" },
        ],
      },
    ],
  },
  {
    label: "Company",
    href: "/about",
    columns: [
      {
        heading: "About",
        items: [
          { label: "About PRL.gg", href: "/about" },
          { label: "Our Story", href: "/about/our-story" },
          { label: "Mission & Vision", href: "/about/mission-vision" },
          { label: "Our Values", href: "/about/values" },
          { label: "Leadership", href: "/about/leadership" },
          { label: "Team", href: "/about/team" },
          { label: "Locations", href: "/about/locations" },
          { label: "Awards", href: "/about/awards" },
          { label: "Why PRL.gg", href: "/why-prl-gg" },
        ],
      },
      {
        heading: "Customers & Programs",
        items: [
          { label: "Customers", href: "/customers" },
          { label: "Case Studies", href: "/case-studies" },
          { label: "Testimonials", href: "/testimonials" },
          { label: "Success Stories", href: "/success-stories" },
          { label: "Partners", href: "/partners" },
          { label: "Become a Partner", href: "/partners/become-a-partner" },
          { label: "Find a Partner", href: "/partners/find-a-partner" },
          { label: "Affiliate Program", href: "/affiliates" },
          { label: "Join as an Affiliate", href: "/affiliates/join" },
          { label: "Affiliate Terms", href: "/affiliates/terms" },
          { label: "Vendors", href: "/vendors" },
          { label: "Become a Vendor", href: "/vendors/become-a-vendor" },
          { label: "Vendor Requirements", href: "/vendors/requirements" },
          { label: "Vendor Policies", href: "/vendors/policies" },
        ],
      },
      {
        heading: "Corporate",
        items: [
          { label: "Careers", href: "/careers" },
          { label: "News", href: "/news" },
          { label: "Media & Brand Assets", href: "/media" },
          { label: "Investors", href: "/investors" },
          { label: "Sustainability", href: "/sustainability" },
          { label: "ESG", href: "/esg" },
          { label: "CSR", href: "/csr" },
          { label: "Governance", href: "/governance" },
          { label: "What's New", href: "/whats-new" },
        ],
      },
      {
        heading: "Trust",
        items: [
          { label: "Trust Center", href: "/trust" },
          { label: "Security", href: "/trust/security" },
          { label: "Privacy", href: "/trust/privacy" },
          { label: "Compliance", href: "/trust/compliance" },
          { label: "Certifications", href: "/trust/certifications" },
          { label: "Responsible Disclosure", href: "/trust/responsible-disclosure" },
          { label: "Speak Up", href: "/speak-up" },
          { label: "Anonymous Report", href: "/speak-up/anonymous-report" },
          { label: "Ethics Concerns", href: "/speak-up/ethics" },
          { label: "Workplace Concerns", href: "/speak-up/workplace" },
          { label: "Whistleblower", href: "/speak-up/whistleblower" },
        ],
      },
      {
        heading: "Legal",
        items: [
          { label: "Legal Center", href: "/legal" },
          { label: "Terms", href: "/legal/terms" },
          { label: "Privacy Policy", href: "/legal/privacy" },
          { label: "Cookies", href: "/legal/cookies" },
          { label: "Accessibility", href: "/legal/accessibility" },
          { label: "Legal Notices", href: "/legal/notices" },
          { label: "Disclaimer", href: "/legal/disclaimer" },
          { label: "Licenses", href: "/legal/licenses" },
          { label: "DPA", href: "/legal/dpa" },
          { label: "Acceptable Use", href: "/legal/acceptable-use-policy" },
          { label: "Report Abuse", href: "/legal/abuse-reporting" },
        ],
      },
      {
        heading: "Support & Contact",
        items: [
          { label: "Support", href: "/support" },
          { label: "Help Centre", href: "/support/help-centre" },
          { label: "Support FAQ", href: "/support/faq" },
          { label: "Contact Support", href: "/support/contact" },
          { label: "Contact", href: "/contact" },
          { label: "Sales", href: "/contact/sales" },
          { label: "Media Enquiries", href: "/contact/media" },
          { label: "Partnership Enquiries", href: "/contact/partners" },
          { label: "Office Locations", href: "/contact/locations" },
          { label: "Feedback", href: "/feedback" },
          { label: "Complaints", href: "/feedback/complaints" },
        ],
      },
    ],
  },
  {
    label: "Ecosystem",
    href: "/ecosystem",
    columns: [
      {
        heading: "Customer",
        items: [
          { label: "Account", href: "/ecosystem/account", description: "account.prl.gg" },
          { label: "Customer Portal", href: "/ecosystem/portal", description: "portal.prl.gg" },
          { label: "Support Desk", href: "/ecosystem/support", description: "support.prl.gg" },
          { label: "Community", href: "/ecosystem/community", description: "community.prl.gg" },
          { label: "Academy", href: "/ecosystem/academy", description: "academy.prl.gg" },
          { label: "Billing", href: "/ecosystem/billing", description: "billing.prl.gg" },
          { label: "Onboarding", href: "/ecosystem/onboarding", description: "onboarding.prl.gg" },
          { label: "Feedback Portal", href: "/ecosystem/feedback", description: "feedback.prl.gg" },
        ],
      },
      {
        heading: "Business",
        items: [
          { label: "Partner Portal", href: "/ecosystem/partners", description: "partners.prl.gg" },
          { label: "Vendor Portal", href: "/ecosystem/vendors", description: "vendors.prl.gg" },
          { label: "Affiliate Portal", href: "/ecosystem/affiliates", description: "affiliates.prl.gg" },
          { label: "Reseller Portal", href: "/ecosystem/resellers", description: "resellers.prl.gg" },
          { label: "Marketplace", href: "/ecosystem/marketplace", description: "marketplace.prl.gg" },
          { label: "Procurement", href: "/ecosystem/procurement", description: "procurement.prl.gg" },
        ],
      },
      {
        heading: "Technology",
        items: [
          { label: "Developer Portal", href: "/ecosystem/developers", description: "developers.prl.gg" },
          { label: "Documentation", href: "/ecosystem/docs", description: "docs.prl.gg" },
          { label: "API", href: "/ecosystem/api", description: "api.prl.gg" },
          { label: "System Status", href: "/ecosystem/status", description: "status.prl.gg" },
          { label: "Integrations", href: "/ecosystem/integrations", description: "integrations.prl.gg" },
          { label: "Sandbox", href: "/ecosystem/sandbox", description: "sandbox.prl.gg" },
          { label: "Labs", href: "/ecosystem/labs", description: "labs.prl.gg" },
          { label: "Changelog", href: "/ecosystem/changelog", description: "changelog.prl.gg" },
        ],
      },
      {
        heading: "Corporate",
        items: [
          { label: "Careers Portal", href: "/ecosystem/careers", description: "careers.prl.gg" },
          { label: "Trust Portal", href: "/ecosystem/trust", description: "trust.prl.gg" },
          { label: "Newsroom", href: "/ecosystem/media", description: "media.prl.gg" },
          { label: "Investor Relations", href: "/ecosystem/investors", description: "investors.prl.gg" },
          { label: "Sustainability Hub", href: "/ecosystem/sustainability", description: "sustainability.prl.gg" },
        ],
      },
    ],
    feature: { title: "The PRL.gg Ecosystem", body: "Every PRL.gg subdomain in one place: what is live today and what is planned.", href: "/ecosystem", cta: "Explore the ecosystem" },
  },
  {
    label: "Deals",
    href: "/deals",
    columns: [
      {
        heading: "Seasonal",
        items: [
          { label: "All deals", href: "/deals" },
          { label: "Black Friday", href: "/deals/black-friday" },
          { label: "Cyber Monday", href: "/deals/cyber-monday" },
          { label: "11.11 Singles' Day", href: "/deals/11-11-singles-day" },
          { label: "Christmas", href: "/deals/christmas" },
          { label: "New Year", href: "/deals/new-year" },
          { label: "Boxing Day", href: "/deals/boxing-day" },
          { label: "Year-End Clearance", href: "/deals/year-end-clearance" },
        ],
      },
      {
        heading: "More occasions",
        items: [
          { label: "Easter", href: "/deals/easter" },
          { label: "Valentine's Day", href: "/deals/valentines-day" },
          { label: "Summer Sale", href: "/deals/summer-sale" },
          { label: "Back to Business", href: "/deals/back-to-business" },
          { label: "Spring Sale", href: "/deals/spring-sale" },
          { label: "Anniversary", href: "/deals/anniversary" },
          { label: "Founders' Day", href: "/deals/founders-day" },
        ],
      },
      {
        heading: "Special offers",
        items: [
          { label: "Flash Sale", href: "/deals/flash-sale" },
          { label: "Lifetime Deal", href: "/deals/lifetime-deal" },
          { label: "Startup & Small Business", href: "/deals/startup-small-business" },
          { label: "World Productivity Day", href: "/deals/world-productivity-day" },
          { label: "Halloween", href: "/deals/halloween" },
          { label: "Secret Deal", href: "/deals/secret-deal" },
        ],
      },
    ],
  },
  { label: "Pricing", href: "/pricing" },
];

export const footerNav: NavColumn[] = [
  {
    heading: "Product",
    items: [
      { label: "All features", href: "/features" },
      { label: "URL Shortener", href: "/features/url-shortening" },
      { label: "Custom Slugs", href: "/features/custom-slugs" },
      { label: "Branded Short Links", href: "/url-shortening/branded-short-links" },
      { label: "QR Code Generator", href: "/features/qr-code-generator" },
      { label: "Bulk Link Creation", href: "/features/bulk-link-creation" },
      { label: "Link Sharing", href: "/features/link-sharing" },
      { label: "Link Organization", href: "/features/link-organization" },
      { label: "Browser Extension", href: "/features/browser-extension" },
      { label: "Destination Management", href: "/features/destination-management" },
    ],
  },
  {
    heading: "Platform",
    items: [
      { label: "Platform Overview", href: "/platform" },
      { label: "Link Control Layer", href: "/platform/link-control-layer" },
      { label: "Overview Dashboard", href: "/platform/overview-dashboard" },
      { label: "Creating a Link", href: "/platform/create-link" },
      { label: "Links List", href: "/platform/links-list" },
      { label: "Link History", href: "/platform/link-history" },
      { label: "Issues Page", href: "/platform/issues" },
      { label: "Link Health", href: "/platform/link-health" },
      { label: "Workspaces", href: "/platform/workspaces" },
      { label: "Team Activity", href: "/platform/team-activity" },
      { label: "Profiles (Link in Bio)", href: "/platform/profiles" },
    ],
  },
  {
    heading: "Analytics & UTM",
    items: [
      { label: "Link Analytics", href: "/features/link-analytics" },
      { label: "Unique Visitors", href: "/analytics/unique-visitors" },
      { label: "Traffic Sources", href: "/analytics/traffic-sources" },
      { label: "Country Analytics", href: "/analytics/country-analytics" },
      { label: "Click Heatmap", href: "/analytics/click-heatmap" },
      { label: "Campaign Analytics", href: "/analytics/campaign-analytics" },
      { label: "QR Scan Tracking", href: "/analytics/qr-scan-tracking" },
      { label: "UTM Tracking", href: "/features/utm-tracking" },
      { label: "UTM Builder", href: "/tools/utm-builder" },
      { label: "What Are UTM Parameters?", href: "/utm/what-are-utm-parameters" },
      { label: "UTM Naming Conventions", href: "/utm/utm-naming-conventions" },
    ],
  },
  {
    heading: "Security",
    items: [
      { label: "Link Security", href: "/features/link-security" },
      { label: "Password Protection", href: "/features/password-protection" },
      { label: "Expiring Links", href: "/features/link-expiration" },
      { label: "One-Time Links", href: "/security/one-time-links" },
      { label: "Click Limits", href: "/security/click-limits" },
      { label: "Country Restrictions", href: "/security/country-restrictions" },
      { label: "Disabling a Link", href: "/security/disabling-links" },
      { label: "Link Status Explained", href: "/security/link-status-explained" },
      { label: "Team Permissions", href: "/security/team-permissions" },
      { label: "Secure Document Sharing", href: "/security/secure-document-sharing" },
    ],
  },
  {
    heading: "QR & Bulk",
    items: [
      { label: "Dynamic vs Static QR", href: "/qr-codes/dynamic-vs-static-qr-codes" },
      { label: "Branded QR Frames", href: "/qr-codes/branded-qr-frames" },
      { label: "Editable QR Destinations", href: "/qr-codes/editable-qr-destinations" },
      { label: "QR Codes for Brochures", href: "/qr-codes/qr-codes-for-brochures" },
      { label: "QR Codes for Menus", href: "/qr-codes/qr-codes-for-menus" },
      { label: "QR Code Best Practices", href: "/qr-codes/qr-code-best-practices" },
      { label: "Bulk Upload From CSV", href: "/bulk/csv-upload" },
      { label: "Bulk UTM Tagging", href: "/bulk/bulk-utm-tagging" },
      { label: "Bulk QR Codes", href: "/bulk/bulk-qr-codes" },
      { label: "Bulk Upload History", href: "/bulk/upload-history" },
    ],
  },
  {
    heading: "Campaigns",
    items: [
      { label: "Campaign Management", href: "/features/campaign-management" },
      { label: "Creating a Campaign", href: "/organization/creating-campaigns" },
      { label: "Multi-Channel Tracking", href: "/utm/multi-channel-campaign-tracking" },
      { label: "Referral & Affiliate", href: "/features/referral-and-affiliate-tracking" },
      { label: "Default Coupon Codes", href: "/organization/default-coupon-codes" },
      { label: "Search & Filter Links", href: "/organization/search-and-filter-links" },
      { label: "Editing Links in Bulk", href: "/organization/bulk-editing-links" },
      { label: "Keeping Clients Separate", href: "/organization/agency-client-separation" },
      { label: "Exporting Links", href: "/organization/exporting-links" },
      { label: "Team Link Management", href: "/features/team-link-management" },
    ],
  },
  {
    heading: "Use Cases",
    items: [
      { label: "All use cases", href: "/use-cases" },
      { label: "Marketers", href: "/use-cases/marketers" },
      { label: "Agencies", href: "/use-cases/agencies" },
      { label: "Businesses", href: "/use-cases/businesses" },
      { label: "Small Businesses", href: "/use-cases/small-businesses" },
      { label: "Creators", href: "/use-cases/creators" },
      { label: "Sales Teams", href: "/use-cases/sales-teams" },
      { label: "Social Media", href: "/use-cases/social-media-marketing" },
      { label: "Email Campaigns", href: "/use-cases/email-campaigns" },
      { label: "WhatsApp Marketing", href: "/use-cases/whatsapp-marketing" },
      { label: "Influencer Campaigns", href: "/use-cases/influencer-campaigns" },
      { label: "Event Registration", href: "/use-cases/event-registration" },
    ],
  },
  {
    heading: "Industries",
    items: [
      { label: "All industries", href: "/industries" },
      { label: "Real Estate", href: "/industries/real-estate" },
      { label: "E-Commerce", href: "/industries/ecommerce" },
      { label: "Events", href: "/industries/events" },
      { label: "Retail", href: "/industries/retail" },
      { label: "Restaurants & Cafés", href: "/industries/restaurants-and-cafes" },
      { label: "Hospitality", href: "/industries/hospitality" },
      { label: "Travel & Tourism", href: "/industries/travel-and-tourism" },
      { label: "Education", href: "/industries/education" },
      { label: "SaaS", href: "/industries/saas" },
      { label: "Nonprofits", href: "/industries/nonprofits" },
      { label: "Media & Publishing", href: "/industries/media-and-publishing" },
    ],
  },
  {
    heading: "Guides",
    items: [
      { label: "First Short Link", href: "/guides/create-your-first-short-link" },
      { label: "Add UTM Parameters", href: "/guides/add-utm-parameters" },
      { label: "Links for Several Sources", href: "/guides/create-links-for-several-sources" },
      { label: "Download a QR Code", href: "/guides/download-a-qr-code" },
      { label: "Protect a Link", href: "/guides/password-protect-a-link" },
      { label: "Set an Expiry Date", href: "/guides/set-a-link-expiry-date" },
      { label: "Change a Destination", href: "/guides/change-a-link-destination" },
      { label: "Bulk Upload", href: "/guides/bulk-upload-links" },
      { label: "Build a Campaign", href: "/guides/build-a-campaign" },
      { label: "Read Your Analytics", href: "/guides/read-your-link-analytics" },
      { label: "Create a Profile Page", href: "/guides/create-a-profile-page" },
    ],
  },
  {
    heading: "Resources",
    items: [
      { label: "All resources", href: "/resources" },
      { label: "How It Works", href: "/how-it-works" },
      { label: "Glossary", href: "/resources/glossary" },
      { label: "FAQ", href: "/resources/faq" },
      { label: "What Is a URL Shortener?", href: "/url-shortening/what-is-a-url-shortener" },
      { label: "What Is Link Management?", href: "/resources/what-is-link-management" },
      { label: "Link Management Checklist", href: "/resources/link-management-checklist" },
      { label: "Campaign Launch Checklist", href: "/resources/campaign-launch-checklist" },
      { label: "Link Rot", href: "/resources/link-rot" },
      { label: "Dark Social", href: "/resources/dark-social" },
    ],
  },
  {
    heading: "Compare & Dev",
    items: [
      { label: "vs Traditional Shortener", href: "/compare/traditional-url-shortener" },
      { label: "Shortener vs Link Management", href: "/compare/url-shortener-vs-link-management-platform" },
      { label: "Static QR vs PRL.gg QR", href: "/compare/static-qr-generator-vs-prl-qr" },
      { label: "UTM Spreadsheets vs Library", href: "/compare/utm-spreadsheets-vs-utm-library" },
      { label: "Choosing a URL Shortener", href: "/url-shortening/choosing-a-url-shortener" },
      { label: "Developer Resources", href: "/developers" },
      { label: "API Direction", href: "/developers/api-roadmap" },
      { label: "Short Links in Apps", href: "/developers/short-links-in-apps" },
      { label: "Redirect Basics", href: "/developers/redirect-basics" },
    ],
  },
  {
    heading: "Company",
    items: [
      { label: "About", href: "/about" },
      { label: "Why PRL.gg", href: "/why-prl-gg" },
      { label: "What's New", href: "/whats-new" },
      { label: "Landing Page", href: "/prl" },
      { label: "Pricing", href: "/pricing" },
      { label: "Fair Pricing", href: "/pricing/fair-price-guarantee" },
      { label: "Get Started", href: "/get-started" },
      { label: "Contact", href: "/contact" },
      { label: "Ask Me Anything", href: "/ama" },
      { label: "Talk to Sales", href: "/contact/sales" },
      { label: "Bulk & API Enquiries", href: "/bulk-and-api-enquiries" },
      { label: "Help & Support", href: "/support" },
      { label: "Site Map", href: "/site-map" },
    ],
  },
];

/** Second footer row: company, programs, trust, support, legal and deals pages. */
export const footerNavMore: NavColumn[] = [
  {
    heading: "About",
    items: [
      { label: "About PRL.gg", href: "/about" },
      { label: "Our Story", href: "/about/our-story" },
      { label: "Mission & Vision", href: "/about/mission-vision" },
      { label: "Our Values", href: "/about/values" },
      { label: "Leadership", href: "/about/leadership" },
      { label: "Team", href: "/about/team" },
      { label: "Locations", href: "/about/locations" },
      { label: "Awards", href: "/about/awards" },
    ],
  },
  {
    heading: "Customers & Library",
    items: [
      { label: "Customers", href: "/customers" },
      { label: "Case Studies", href: "/case-studies" },
      { label: "Testimonials", href: "/testimonials" },
      { label: "Success Stories", href: "/success-stories" },
      { label: "Blog", href: "/blog" },
      { label: "Insights", href: "/insights" },
      { label: "How-to Guides", href: "/guides" },
      { label: "Reports", href: "/reports" },
      { label: "Whitepapers", href: "/whitepapers" },
      { label: "Webinars", href: "/webinars" },
      { label: "Events", href: "/events" },
    ],
  },
  {
    heading: "Programs",
    items: [
      { label: "Partners", href: "/partners" },
      { label: "Become a Partner", href: "/partners/become-a-partner" },
      { label: "Find a Partner", href: "/partners/find-a-partner" },
      { label: "Affiliate Program", href: "/affiliates" },
      { label: "Join as an Affiliate", href: "/affiliates/join" },
      { label: "Affiliate Terms", href: "/affiliates/terms" },
      { label: "Vendors", href: "/vendors" },
      { label: "Become a Vendor", href: "/vendors/become-a-vendor" },
      { label: "Vendor Requirements", href: "/vendors/requirements" },
      { label: "Vendor Policies", href: "/vendors/policies" },
    ],
  },
  {
    heading: "Corporate",
    items: [
      { label: "Products", href: "/products" },
      { label: "Services", href: "/services" },
      { label: "Solutions", href: "/solutions" },
      { label: "Careers", href: "/careers" },
      { label: "News", href: "/news" },
      { label: "Media & Brand Assets", href: "/media" },
      { label: "Investors", href: "/investors" },
      { label: "Sustainability", href: "/sustainability" },
      { label: "ESG", href: "/esg" },
      { label: "CSR", href: "/csr" },
      { label: "Governance", href: "/governance" },
    ],
  },
  {
    heading: "Trust & Support",
    items: [
      { label: "Trust Center", href: "/trust" },
      { label: "Security", href: "/trust/security" },
      { label: "Privacy", href: "/trust/privacy" },
      { label: "Compliance", href: "/trust/compliance" },
      { label: "Certifications", href: "/trust/certifications" },
      { label: "Responsible Disclosure", href: "/trust/responsible-disclosure" },
      { label: "Speak Up", href: "/speak-up" },
      { label: "Anonymous Report", href: "/speak-up/anonymous-report" },
      { label: "Ethics Concerns", href: "/speak-up/ethics" },
      { label: "Workplace Concerns", href: "/speak-up/workplace" },
      { label: "Whistleblower", href: "/speak-up/whistleblower" },
      { label: "Support", href: "/support" },
      { label: "Help Centre", href: "/support/help-centre" },
      { label: "Support FAQ", href: "/support/faq" },
      { label: "Contact Support", href: "/support/contact" },
      { label: "Feedback", href: "/feedback" },
      { label: "Complaints", href: "/feedback/complaints" },
    ],
  },
  {
    heading: "Contact & Legal",
    items: [
      { label: "Media Enquiries", href: "/contact/media" },
      { label: "Partnership Enquiries", href: "/contact/partners" },
      { label: "Office Locations", href: "/contact/locations" },
      { label: "Legal Center", href: "/legal" },
      { label: "Terms", href: "/legal/terms" },
      { label: "Privacy Policy", href: "/legal/privacy" },
      { label: "Cookies", href: "/legal/cookies" },
      { label: "Accessibility", href: "/legal/accessibility" },
      { label: "Legal Notices", href: "/legal/notices" },
      { label: "Disclaimer", href: "/legal/disclaimer" },
      { label: "Licenses", href: "/legal/licenses" },
      { label: "DPA", href: "/legal/dpa" },
      { label: "Acceptable Use", href: "/legal/acceptable-use-policy" },
      { label: "Report Abuse", href: "/legal/abuse-reporting" },
    ],
  },
  {
    heading: "Deals",
    items: [
      { label: "All deals", href: "/deals" },
      { label: "Black Friday", href: "/deals/black-friday" },
      { label: "Cyber Monday", href: "/deals/cyber-monday" },
      { label: "11.11 Singles' Day", href: "/deals/11-11-singles-day" },
      { label: "Christmas", href: "/deals/christmas" },
      { label: "New Year", href: "/deals/new-year" },
      { label: "Boxing Day", href: "/deals/boxing-day" },
      { label: "Year-End Clearance", href: "/deals/year-end-clearance" },
      { label: "Easter", href: "/deals/easter" },
      { label: "Valentine's Day", href: "/deals/valentines-day" },
      { label: "Summer Sale", href: "/deals/summer-sale" },
      { label: "Back to Business", href: "/deals/back-to-business" },
      { label: "Spring Sale", href: "/deals/spring-sale" },
      { label: "Anniversary", href: "/deals/anniversary" },
      { label: "Founders' Day", href: "/deals/founders-day" },
      { label: "Flash Sale", href: "/deals/flash-sale" },
      { label: "Lifetime Deal", href: "/deals/lifetime-deal" },
      { label: "Startup & Small Business", href: "/deals/startup-small-business" },
      { label: "World Productivity Day", href: "/deals/world-productivity-day" },
      { label: "Halloween", href: "/deals/halloween" },
      { label: "Secret Deal", href: "/deals/secret-deal" },
    ],
  },
];

/** Third footer row: PRL.gg subdomains (spec sections 2–5). */
export const footerNavEcosystem: NavColumn[] = [
  {
    heading: "Customer Ecosystem",
    items: [
      { label: "Account", href: "/ecosystem/account" },
      { label: "Customer Portal", href: "/ecosystem/portal" },
      { label: "Support Desk", href: "/ecosystem/support" },
      { label: "Community", href: "/ecosystem/community" },
      { label: "Academy", href: "/ecosystem/academy" },
      { label: "Billing", href: "/ecosystem/billing" },
      { label: "Onboarding", href: "/ecosystem/onboarding" },
      { label: "Feedback Portal", href: "/ecosystem/feedback" },
    ],
  },
  {
    heading: "Business Ecosystem",
    items: [
      { label: "Partner Portal", href: "/ecosystem/partners" },
      { label: "Vendor Portal", href: "/ecosystem/vendors" },
      { label: "Affiliate Portal", href: "/ecosystem/affiliates" },
      { label: "Reseller Portal", href: "/ecosystem/resellers" },
      { label: "Marketplace", href: "/ecosystem/marketplace" },
      { label: "Procurement", href: "/ecosystem/procurement" },
    ],
  },
  {
    heading: "Technology Ecosystem",
    items: [
      { label: "Developer Portal", href: "/ecosystem/developers" },
      { label: "Documentation", href: "/ecosystem/docs" },
      { label: "API", href: "/ecosystem/api" },
      { label: "System Status", href: "/ecosystem/status" },
      { label: "Integrations", href: "/ecosystem/integrations" },
      { label: "Sandbox", href: "/ecosystem/sandbox" },
      { label: "Labs", href: "/ecosystem/labs" },
      { label: "Changelog", href: "/ecosystem/changelog" },
    ],
  },
  {
    heading: "Corporate Ecosystem",
    items: [
      { label: "Careers Portal", href: "/ecosystem/careers" },
      { label: "Trust Portal", href: "/ecosystem/trust" },
      { label: "Newsroom", href: "/ecosystem/media" },
      { label: "Investor Relations", href: "/ecosystem/investors" },
      { label: "Sustainability Hub", href: "/ecosystem/sustainability" },
    ],
  },
];

export const legalNav: NavItem[] = [
  { label: "Privacy Policy", href: "/legal/privacy" },
  { label: "Terms of Service", href: "/legal/terms" },
  { label: "Cookie Policy", href: "/legal/cookies" },
  { label: "Acceptable Use", href: "/legal/acceptable-use-policy" },
  { label: "Report Abuse", href: "/legal/abuse-reporting" },
];
