/**
 * Footer block that mirrors the client's "Master Website & Subdomain Architecture"
 * document section by section (all sections except section 6), listing every page.
 * Checked by `npm run spec-coverage`.
 */
import type { NavColumn } from "./navigation";

export interface SpecFooterSection {
  title: string;
  columns: NavColumn[];
}

const sub = (name: string, label: string) => ({ label, href: `/ecosystem/${name}` });

export const specFooter: SpecFooterSection[] = [
  {
    title: "Main Website Pages",
    columns: [
      {
        heading: "About Us",
        items: [
          { label: "About", href: "/about" },
          { label: "Our Story", href: "/about/our-story" },
          { label: "Mission & Vision", href: "/about/mission-vision" },
          { label: "Values", href: "/about/values" },
          { label: "Leadership", href: "/about/leadership" },
          { label: "Team", href: "/about/team" },
          { label: "Locations", href: "/about/locations" },
          { label: "Awards", href: "/about/awards" },
        ],
      },
      {
        heading: "Products & Solutions",
        items: [
          { label: "Products", href: "/products" },
          { label: "Services", href: "/services" },
          { label: "Solutions", href: "/solutions" },
          { label: "Industries", href: "/industries" },
        ],
      },
      {
        heading: "Customers",
        items: [
          { label: "Customers", href: "/customers" },
          { label: "Case Studies", href: "/case-studies" },
          { label: "Testimonials", href: "/testimonials" },
          { label: "Success Stories", href: "/success-stories" },
        ],
      },
      {
        heading: "Resources",
        items: [
          { label: "Resources", href: "/resources" },
          { label: "Blog", href: "/blog" },
          { label: "Insights", href: "/insights" },
          { label: "Guides", href: "/guides" },
          { label: "Reports", href: "/reports" },
          { label: "Whitepapers", href: "/whitepapers" },
          { label: "Webinars", href: "/webinars" },
          { label: "Events", href: "/events" },
        ],
      },
      {
        heading: "Business",
        items: [
          { label: "Partners", href: "/partners" },
          { label: "Become a Partner", href: "/partners/become-a-partner" },
          { label: "Find a Partner", href: "/partners/find-a-partner" },
          { label: "Vendors", href: "/vendors" },
          { label: "Become a Vendor", href: "/vendors/become-a-vendor" },
          { label: "Vendor Requirements", href: "/vendors/requirements" },
          { label: "Vendor Policies", href: "/vendors/policies" },
          { label: "Affiliates", href: "/affiliates" },
          { label: "Join as Affiliate", href: "/affiliates/join" },
          { label: "Affiliate Terms", href: "/affiliates/terms" },
        ],
      },
      {
        heading: "Corporate",
        items: [
          { label: "Careers", href: "/careers" },
          { label: "News", href: "/news" },
          { label: "Media", href: "/media" },
          { label: "Investors", href: "/investors" },
          { label: "Sustainability", href: "/sustainability" },
          { label: "ESG", href: "/esg" },
          { label: "CSR", href: "/csr" },
          { label: "Governance", href: "/governance" },
        ],
      },
      {
        heading: "Trust & Security",
        items: [
          { label: "Trust Center", href: "/trust" },
          { label: "Security", href: "/trust/security" },
          { label: "Privacy", href: "/trust/privacy" },
          { label: "Compliance", href: "/trust/compliance" },
          { label: "Certifications", href: "/trust/certifications" },
          { label: "Responsible Disclosure", href: "/trust/responsible-disclosure" },
        ],
      },
      {
        heading: "Engagement & Reporting",
        items: [
          { label: "Feedback", href: "/feedback" },
          { label: "Complaints", href: "/feedback/complaints" },
          { label: "Speak Up", href: "/speak-up" },
          { label: "Anonymous Report", href: "/speak-up/anonymous-report" },
          { label: "Ethics", href: "/speak-up/ethics" },
          { label: "Workplace", href: "/speak-up/workplace" },
          { label: "Whistleblower", href: "/speak-up/whistleblower" },
        ],
      },
      {
        heading: "Support",
        items: [
          { label: "Support", href: "/support" },
          { label: "Help Centre", href: "/support/help-centre" },
          { label: "Support FAQ", href: "/support/faq" },
          { label: "Contact Support", href: "/support/contact" },
        ],
      },
      {
        heading: "Contact",
        items: [
          { label: "Contact", href: "/contact" },
          { label: "Sales", href: "/contact/sales" },
          { label: "Media Enquiries", href: "/contact/media" },
          { label: "Partner Enquiries", href: "/contact/partners" },
          { label: "Locations", href: "/contact/locations" },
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
          { label: "Notices", href: "/legal/notices" },
          { label: "Disclaimer", href: "/legal/disclaimer" },
          { label: "Licenses", href: "/legal/licenses" },
          { label: "DPA", href: "/legal/dpa" },
        ],
      },
    ],
  },
  {
    title: "2-5. Ecosystem Subdomains",
    columns: [
      {
        heading: "Customer Ecosystem",
        items: [
          sub("account", "Account"), sub("portal", "Portal"), sub("support", "Support"), sub("community", "Community"),
          sub("academy", "Academy"), sub("billing", "Billing"), sub("onboarding", "Onboarding"), sub("feedback", "Feedback"),
        ],
      },
      {
        heading: "Business Ecosystem",
        items: [
          sub("partners", "Partners"), sub("vendors", "Vendors"), sub("affiliates", "Affiliates"),
          sub("resellers", "Resellers"), sub("marketplace", "Marketplace"), sub("procurement", "Procurement"),
        ],
      },
      {
        heading: "Technology Ecosystem",
        items: [
          sub("developers", "Developers"), sub("docs", "Docs"), sub("api", "API"), sub("status", "Status"),
          sub("integrations", "Integrations"), sub("sandbox", "Sandbox"), sub("labs", "Labs"), sub("changelog", "Changelog"),
        ],
      },
      {
        heading: "Corporate & Governance",
        items: [
          sub("careers", "Careers"), sub("trust", "Trust"), sub("media", "Media"),
          sub("investors", "Investors"), sub("sustainability", "Sustainability"),
        ],
      },
    ],
  },
  {
    title: "Promotional Campaigns",
    columns: [
      {
        heading: "Live Deals",
        items: [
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
          { label: "Spring Sale", href: "/deals/spring-sale" },
          { label: "Halloween", href: "/deals/halloween" },
          { label: "World Productivity Day", href: "/deals/world-productivity-day" },
          { label: "Back to Business", href: "/deals/back-to-business" },
          { label: "Anniversary", href: "/deals/anniversary" },
          { label: "Founders' Day", href: "/deals/founders-day" },
          { label: "Flash Sale", href: "/deals/flash-sale" },
          { label: "Lifetime Deal", href: "/deals/lifetime-deal" },
          { label: "Startup & Small Business", href: "/deals/startup-small-business" },
          { label: "Secret Deal", href: "/deals/secret-deal" },
        ],
      },
    ],
  },
];
