import type { PageEntry } from "../types";

const pages: PageEntry[] = [
  {
    slug: "products",
    category: "company",
    template: "company",
    title: "Products",
    seoTitle: "The PRL.gg Product Line-Up",
    description: "The three parts of PRL.gg: the web app for links, analytics, campaigns and QR codes, Profiles for link-in-bio pages, and the browser extension.",
    eyebrow: "Products",
    intro: "PRL.gg is one platform delivered in three places: the web app where links are built and measured, Profiles for link-in-bio pages, and a browser extension for creating links where you already work.",
    audience: "Anyone evaluating PRL.gg who wants a clear picture of what they actually get when they sign up.",
    intent: "commercial",
    capabilities: ["shortening", "custom-slugs", "analytics", "campaigns", "qr", "bulk", "team", "profiles", "extension", "api-future"],
    sections: [
      {
        heading: "The PRL.gg Web App",
        body: [
          "The web app is the centre of the product. It is where you paste a destination, choose a slug such as PRL.gg/offer, add UTM tags, set any protection and review the link before it goes live. Creation runs in clear steps, Link, UTM Tracking, Security, Scheduling and Review, so nothing important is skipped when you are working quickly.",
          "Once links are live, the same app reports on them. Analytics show clicks, unique visitors, sources, referrers, devices, browsers and countries, per link and per campaign. Every link comes with a download-ready QR code, and campaigns group related links so a launch can be read as a whole rather than one link at a time.",
        ],
        bullets: [
          "Short links with custom slugs and editable destinations",
          "Analytics per link and per campaign",
          "QR codes in PNG, SVG and a branded frame",
          "Campaigns, bulk upload from a file and team roles",
          "Passwords, expiry dates, click limits and country rules",
        ],
      },
      {
        heading: "Profiles",
        body: [
          "Profiles are link-in-bio pages built inside the same workspace. You can create one for Creator, Business, Personal or Event use and fill it with links, social icons, blocks and a cover photo, then preview it on mobile and desktop before publishing.",
          "Because Profiles live alongside your short links, their performance is measured in the same place: visits, unique visitors, clicks per link and per social icon, countries, devices and browsers.",
        ],
      },
      {
        heading: "The Browser Extension",
        body: [
          "The extension brings link creation into the browser so you do not have to switch to the app every time you want to share a page. It is available from https://prl.gg/extension/download, arrives pre-configured for your PRL.gg server and tells you when a newer version is ready.",
          "PRL.gg has not documented which browsers the extension supports, so check the download page or ask the team before rolling it out across an organisation.",
        ],
      },
      {
        heading: "What Is Not Part Of The Line-Up Yet",
        body: [
          "PRL.gg is designed with future API integrations in mind, so that links could one day be created and reported on from other applications. That is a direction rather than a product: no public API, SDK or webhook is available today, and this page will be updated if that changes.",
          "If programmatic link creation matters to your plans, the bulk and API enquiries route is the right place to describe what you need.",
        ],
      },
      {
        heading: "Managing Links Once There Are Many",
        body: [
          "The links list is where day-to-day management happens. An At a glance row summarises links, clicks, visitors, the top link, links with no clicks yet and links ending soon, over 7, 30 or 90 days. A Mine / Workspace switch changes those numbers between your own links and the whole team's, and filters narrow the list by person, date and QR code.",
          "Each row shows who created and last edited the link, and a unique visitors column sits beside clicks so you can sort by either. A whole group of links can be edited at once, and more than 50 links can be downloaded as a ready bulk upload file, which makes it practical to adjust a large set and upload it again.",
          "Every link also keeps a History of who changed what, when and what it was before, and a status of Active, Expired, Protected or Disabled that is visible at a glance.",
        ],
      },
      {
        heading: "Crediting, Issues And Notifications",
        body: [
          "Beyond the core tools, the web app includes several quieter features that keep reporting honest. Links can be credited to referrers, affiliates and coupon codes, with columns in the links list and top performers shown on the dashboard. When clicks mostly arrive from a different site than the link's tagged source, PRL.gg raises an issue so you can create a matching link or mark the difference as expected.",
          "A daily notification summarises clicks across your links and names the busiest one, so you can keep an eye on activity without opening the dashboard each morning.",
        ],
        bullets: [
          "Referrer, affiliate and coupon crediting",
          "Issues raised when sources and clicks disagree",
          "Link health scanning for broken destinations",
          "A daily click summary",
        ],
      },
    ],
    faqs: [
      { q: "Can I Edit Many Links At The Same Time?", a: "Yes. A group of links can be edited together from the links list, and larger sets can be downloaded as a bulk upload file, changed and uploaded again." },
      { q: "How Do I Know Whether A Link Has Stopped Working?", a: "PRL.gg scans links for health and marks them as working, broken or showing warnings, and each link's status shows whether it is active, expired, protected or disabled." },
      { q: "Do I Need Separate Accounts For The App, Profiles And The Extension?", a: "No separate products are sold. Profiles are created inside the PRL.gg workspace, and the extension connects to your PRL.gg server, so your links and pages sit together." },
      { q: "Which Browsers Does The Extension Work With?", a: "Supported browsers are not documented. Download it from https://prl.gg/extension/download and contact the team if you need confirmation for a particular browser." },
      { q: "Is There A PRL.gg API?", a: "Not yet. The API is a stated future direction only. For volume needs today, bulk upload from a file is the documented route." },
      { q: "Where Do I See What Has Changed Recently?", a: "The What's New page summarises recent product improvements drawn from the release notes." },
    ],
    related: ["product", "platform/profiles", "product/browser-extension", "whats-new", "bulk-and-api-enquiries"],
    status: "verified",
  },
  {
    slug: "services",
    category: "company",
    template: "company",
    title: "Services",
    seoTitle: "Help Around PRL.gg: Sales, Support And Enquiries",
    description: "The help PRL.gg documents around its platform: sales calls, in-app Support, live chat when enabled and bulk or API enquiries. No consulting is published.",
    eyebrow: "Services",
    intro: "PRL.gg is a self-serve product, and the help around it is practical rather than packaged. This page sets out the ways you can get assistance today and is honest about what is not offered.",
    audience: "Teams deciding whether they will need outside help to adopt PRL.gg, and customers looking for the right support route.",
    intent: "navigational",
    capabilities: ["support", "bulk", "api-future"],
    sections: [
      {
        heading: "Talk To The Sales Team",
        body: [
          "Before you commit, you can book a call at https://prl.gg/book-a-call/. You can pick a time that suits you or meet straight away over Google Meet. A call is the right place to walk through how your team publishes links, which protections you need and how a workspace would be set up.",
          "Pricing is handled the same way. PRL.gg does not publish plan names or prices, so a conversation with sales is how quotes are given.",
        ],
      },
      {
        heading: "Support Inside The App",
        body: [
          "Signed-in customers can use the in-app Support page to request help and follow the status of each request, so nothing disappears into an inbox. When live chat is switched on, it offers a quicker way to ask a short question.",
          "The same area lets you suggest a feature, and the sign-in screens include a way to report an issue if you cannot get into your account.",
        ],
        bullets: [
          "Support requests with visible status",
          "Live chat when it is enabled",
          "Suggest a feature from inside the product",
          "Report an issue from the sign-in screens",
        ],
      },
      {
        heading: "Bulk And API Enquiries",
        body: [
          "If you need to create links in large numbers, bulk upload from a file is available in the product now. For larger or unusual volumes, or for interest in programmatic access, the bulk and API enquiries page is the place to start. Note that an API is a future direction, not something available today.",
        ],
      },
      {
        heading: "What Is Not Offered As A Service",
        body: [
          "PRL.gg has not published any consulting, implementation, migration or managed-service packages, and this page does not imply that they exist. Onboarding help beyond sales calls and support is not documented either.",
          "If your organisation expects a formal service arrangement, raise it on a sales call. This page will be updated if PRL.gg publishes professional services in future.",
        ],
      },
      {
        heading: "Preparing For A Sales Call",
        body: [
          "To make the most of a call, it helps to arrive with a rough picture of how links are used today: which channels you publish to, how many links you create in a typical month, who needs access and whether any links must be protected or time-limited. That lets the conversation focus on fit rather than a general tour.",
        ],
        bullets: [
          "The channels you publish links to today",
          "Roughly how many links you create each month",
          "Who needs access, and at which role",
          "Which links must be protected, limited or time-boxed",
          "Whether you need to upload links in bulk",
        ],
      },
      {
        heading: "Helping Yourself Inside The Product",
        body: [
          "Much of the help PRL.gg offers is built into the product rather than delivered as a service. Link creation runs in steps, Link, UTM Tracking, Security, Scheduling and Review, so each decision is made in order. Test destination checks the page you are linking to and shows its name before you save, which catches a mistyped address early.",
          "The source check warns when a UTM source does not match the URL, offering one-click fixes or the option to keep the link as it is. Bulk upload includes a sample file in Excel or CSV and a column guide with an example for each column, and rows with problems are listed in a downloadable errors and warnings file rather than failing silently.",
          "Recent uploads keep a history of who uploaded each file, when and how many links were created, skipped or failed, so a team can trace a large import without asking for help.",
        ],
      },
      {
        heading: "Choosing The Right Route",
        body: [
          "A simple rule covers most situations. If you are not yet a customer, or your question is about pricing, fit or a rollout, book a sales call. If you are signed in and something is not working as expected, raise a request on the Support page so its status is tracked. If you have an idea that would improve the product, use Suggest a feature. If you cannot sign in at all, use the Report an issue option on the sign-in screens.",
        ],
      },
    ],
    faqs: [
      { q: "Is There Documentation I Can Work Through On My Own?", a: "The product guides each task step by step, and bulk upload includes a sample file and a column guide. Where something is unclear, the Support page is the route for help." },
      { q: "Can PRL.gg Set Up My Workspace For Me?", a: "A done-for-you setup service is not published. The product is designed to be set up by your own team, and a sales call can help you plan it." },
      { q: "How Quickly Does Support Respond?", a: "Response times are not published. The Support page shows the status of each request so you can follow progress." },
      { q: "Is Live Chat Always Available?", a: "Live chat is available when it is switched on. The Support page is always the dependable route." },
      { q: "Who Do I Contact About A Large Rollout?", a: "Book a call at https://prl.gg/book-a-call/ or use the bulk and API enquiries page to describe your volumes." },
    ],
    related: ["contact/sales", "support/contact", "bulk-and-api-enquiries", "get-started", "contact"],
    status: "needs-client-input",
    indexable: true,
  },
  {
    slug: "solutions",
    category: "company",
    template: "hub",
    title: "Solutions",
    seoTitle: "PRL.gg Solutions By Problem, Role And Industry",
    description: "Find the PRL.gg solution for your problem: campaign attribution, print-to-online journeys, time-boxed offers, protected sharing and link work at scale.",
    eyebrow: "Solutions",
    intro: "Every team that publishes links eventually runs into the same handful of problems. The solutions below are organised by role, channel and industry, but they all start from one idea: control before the click, clarity after it.",
    audience: "Marketers, business owners, agencies and teams looking for the PRL.gg approach that fits their situation.",
    intent: "commercial",
    capabilities: ["analytics", "utm", "multi-slugs", "qr", "destination-edit", "expiry", "click-limit", "password", "geo-rules", "bulk", "campaigns", "team"],
    sections: [
      {
        heading: "Knowing Which Channel Worked",
        body: [
          "Attribution is the most common reason teams adopt PRL.gg. Pointing several slugs at one destination, such as one for Instagram, one for email and one for a QR code, gives each channel its own report. UTM tags travel with every link, and campaigns group the results so a launch can be judged as a whole.",
        ],
      },
      {
        heading: "Connecting Print To Online",
        body: [
          "Printed material is permanent, but the page behind it rarely is. A PRL.gg QR code encodes the short link, so you can change where it leads without reprinting, and scans appear in analytics like any other source.",
        ],
      },
      {
        heading: "Offers That Should End On Time",
        body: [
          "Flash sales, launches and limited invitations need links that stop when the offer stops. Expiry dates and click limits retire a link on schedule, so old promotions do not keep circulating after they have closed.",
        ],
      },
      {
        heading: "Sharing With The Right People Only",
        body: [
          "Proposals, pricing and private documents call for more care. Passwords gate a destination, country rules control where a link works, and a link can be disabled the moment it should no longer be used.",
        ],
      },
      {
        heading: "Working At Scale",
        body: [
          "When there are hundreds of links and several people creating them, bulk upload from a file, team roles and a shared workspace keep the work organised. Browse the use cases and industries listed below to find the pages written for your role and sector.",
        ],
      },
      {
        heading: "How To Choose Between The Pages Below",
        body: [
          "Role pages suit you if your work is defined by what you do: a marketer measuring channels, an agency reporting to clients, a creator sharing one link across platforms, or a sales team sending proposals. Channel pages suit you if one medium dominates, such as email, WhatsApp, SMS, print or podcasts. Industry pages bring those threads together for a sector, from restaurants and retail to education and events.",
          "If you are unsure, pick the page closest to your busiest channel. Most teams find that one problem, usually attribution or printed material, leads naturally to the others once their links sit in one workspace.",
        ],
      },
      {
        heading: "Crediting People As Well As Channels",
        body: [
          "Some teams need to know who drove a result, not only where it came from. Links can be credited to referrers, affiliates and coupon codes, and the dashboard and reports show the top performers in each. Campaigns can carry a default coupon code, which keeps partner and promotion work consistent across every link in a launch.",
        ],
      },
      {
        heading: "Keeping Links Healthy After Launch",
        body: [
          "A solution is only as good as the links behind it a month later. PRL.gg scans links for health and flags broken destinations, raises an issue when clicks arrive from a different site than the tagged source, and sends a daily notification naming the busiest link. Together those checks mean problems surface in the product rather than in a customer complaint.",
          "Whichever page below you start from, the same habits apply: give each channel its own slug, tag it consistently, protect what should not stay open and review the results by campaign.",
        ],
      },
    ],
    faqs: [
      { q: "Can These Solutions Help With Partner Or Affiliate Programmes?", a: "Yes. Links can be credited to referrers, affiliates and coupon codes, and reports show the top performers in each, so partner activity can be read alongside channel results." },
      { q: "Which Solution Page Should I Start With?", a: "Start with the problem you feel most often, then read the use case or industry page that matches your role." },
      { q: "Do The Solutions Need Different Plans?", a: "Plan details are not published. Book a call with sales to discuss what your team needs." },
      { q: "Can One Workspace Cover Several Of These Problems?", a: "Yes. The same links, analytics, protections and campaigns apply across every solution described here." },
      { q: "Is There A Solution For Agencies Managing Several Clients?", a: "Yes. The agencies use case explains how campaigns, team roles and per-channel slugs help keep client work separate and reportable." },
    ],
    related: ["use-cases", "industries", "product", "how-it-works", "why-prl-gg"],
    status: "verified",
  },
  {
    slug: "about/our-story",
    category: "about",
    template: "company",
    title: "Our Story",
    seoTitle: "The PRL.gg Story",
    description: "PRL.gg has not yet published its company history. Read what the product was built to solve and how to contact the team while the story is prepared.",
    eyebrow: "Our Story",
    intro: "This page is reserved for the history of PRL.gg. That history has not been published yet, so rather than fill the space with guesswork, this page explains what will appear here and what can already be said about the product.",
    audience: "Readers curious about where PRL.gg came from, including prospective customers, partners and journalists.",
    intent: "informational",
    capabilities: ["shortening", "destination-edit", "analytics", "password", "expiry"],
    sections: [
      {
        heading: "What This Page Will Cover",
        body: [
          "Once PRL.gg supplies the details, this page will tell the story of how the product began and how it has developed. We have deliberately not written a founding date, founder names or a location here, because none of those facts have been published and we will not invent them.",
          "If you are researching PRL.gg for an article or a procurement review and need historical details now, the most reliable step is to ask the team directly.",
        ],
      },
      {
        heading: "The Problem The Product Answers",
        body: [
          "Whatever the company history turns out to be, the product makes its starting point clear. Ordinary links are fire-and-forget: once shared, they cannot be changed, measured or stopped. PRL.gg treats each link as a small piece of infrastructure that stays under your control after it leaves your hands.",
          "That idea shows up in the features. Destinations can be changed without reissuing a link, passwords and expiry dates protect what should not stay open, and analytics report what happened after every click.",
        ],
      },
      {
        heading: "How The Product Has Grown",
        body: [
          "The clearest public record of PRL.gg's development is its release notes, summarised on the What's New page. They show steady work on step-by-step link creation, campaign crediting, Profiles and visibility for teams. That is product history rather than company history, but it is accurate and you can read it today.",
        ],
      },
      {
        heading: "Get In Touch Meanwhile",
        body: [
          "To speak with someone at PRL.gg, book a call at https://prl.gg/book-a-call/ or use the contact page. Media enquiries have their own route, and we will update this page as soon as an official story is available.",
        ],
      },
      {
        heading: "How To Read PRL.gg In The Meantime",
        body: [
          "Without a published history, the most useful context comes from three pages. The about page explains what the name Personal Redirect Link means. The why PRL.gg page sets out the case for treating a link as infrastructure. The how it works page walks through the four steps from a long URL to a tracked short link.",
          "Together they describe the product's character honestly. They do not stand in for a company story, and this page will not present them as one; they simply give you something accurate to work from while the official account is prepared.",
        ],
      },
      {
        heading: "What A Good Company Story Lets You Check",
        body: [
          "A well-written company history is more than a pleasant read. For a buyer, it shows how long a supplier has been operating, whether the product has been developed consistently and whether the people behind it are still involved. For a journalist, it provides dates and names that can be cited with confidence. For a partner, it explains why the company exists and where it is likely to go.",
          "The best story pages make those facts easy to verify: dated milestones, named people with their roles, and links to original announcements. When PRL.gg supplies its history, this page will follow that standard rather than offering a loose narrative.",
        ],
      },
      {
        heading: "Questions You Can Ask PRL.gg Today",
        body: [
          "If the history matters to your decision, you do not have to wait for this page. A sales call is the natural place to ask how long the product has been available, how it is supported and how it is developed. Journalists can send the same questions through the media enquiries route. Write down the answers you receive and note who gave them, so they can be checked against the official story when it is published.",
        ],
        bullets: [
          "How long has the product been available to customers?",
          "How is the product developed and released?",
          "Who should I contact for company background?",
          "Is there anything you can confirm in writing for my review?",
        ],
      },
      {
        heading: "Product Facts You Can Rely On Now",
        body: [
          "While the company story is unwritten, the product record is not. PRL.gg turns long addresses into readable short links on its own domain, with a QR code for every link and analytics that report clicks, unique visitors, sources, referrers, devices, browsers and countries. Links can be protected with passwords, expiry dates, click limits and country rules, and grouped into campaigns.",
          "Around that core sit bulk upload from a file, team roles from Owner to Viewer, Profiles for link-in-bio pages and a browser extension. Each of these is documented on prl.gg or in the release notes, so it can be cited accurately in a review or an article.",
        ],
      },
    ],
    faqs: [
      { q: "Why Not Write A Short History From Public Sources?", a: "Third-party sources can be incomplete or wrong, and a company history should come from the company. Until PRL.gg supplies it, this page states only what has been published." },
      { q: "How Do I Ask For Background For An Article?", a: "Use the media enquiries page and explain what you are writing and when you need it. A named press contact has not been published." },
      { q: "When Was PRL.gg Founded?", a: "A founding date has not been published, so this page does not state one." },
      { q: "Who Started PRL.gg?", a: "Founder information has not been published. Ask the team through the contact page if you need it for a specific purpose." },
      { q: "Where Can I See How The Product Has Changed?", a: "The What's New page summarises recent improvements from PRL.gg's release notes." },
    ],
    related: ["about", "whats-new", "why-prl-gg", "contact", "contact/media"],
    status: "needs-client-input",
    indexable: false,
  },
  {
    slug: "about/mission-vision",
    category: "about",
    template: "company",
    title: "Mission Vision",
    seoTitle: "PRL.gg Mission, Vision And Product Purpose",
    description: "PRL.gg has not published a formal mission or vision. This page sets out what the product stands for, as described on prl.gg, and where it is heading.",
    eyebrow: "Mission",
    intro: "PRL.gg has not yet published a formal mission or vision statement. What it has published is a clear account of what the product is for, and this page describes that purpose as it appears on prl.gg.",
    audience: "Prospective customers, partners and press who want to understand the purpose behind PRL.gg.",
    intent: "informational",
    capabilities: ["shortening", "destination-edit", "analytics", "password", "expiry", "click-limit", "geo-rules", "api-future"],
    sections: [
      {
        heading: "A Note On What This Page Is",
        body: [
          "A company mission is something the company itself should write. Until PRL.gg publishes one, this page avoids putting words in its mouth. Everything below is drawn from how the product describes itself on prl.gg, and it is framed as product purpose rather than corporate commitment.",
        ],
      },
      {
        heading: "What PRL.gg's Product Stands For, As Described On PRL.gg",
        body: [
          "The product's central idea is that a link is infrastructure rather than only a shorter URL. It sits between what you publish and where people land, and that position is a valuable place to make decisions. The homepage puts it simply: one link, full control, every click accounted for.",
          "In practice that purpose splits into two halves. Control before the click means choosing the slug, setting the destination and deciding who may pass through, with passwords, expiry dates, click limits and country rules. Clarity after it means knowing which source, device and country each click came from.",
        ],
      },
      {
        heading: "The Direction The Product Points To",
        body: [
          "The only forward-looking statement PRL.gg has published about the product is that it is designed with future API integrations in mind, so that links might one day be created and reported on from other systems. That is a direction, not a commitment with dates, and no API is available today.",
          "Beyond that, the release notes show a product being refined steadily rather than reinvented: clearer link creation, better crediting for referrers and affiliates, and more visibility for teams.",
        ],
      },
      {
        heading: "When The Formal Statement Arrives",
        body: [
          "When PRL.gg publishes an official mission and vision, they will replace the description on this page. Until then, if you need an authoritative statement for a partnership or a story, ask the team through the contact page or book a call at https://prl.gg/book-a-call/.",
        ],
      },
      {
        heading: "Who The Purpose Serves",
        body: [
          "The product is written for anyone who publishes links and wants to stay responsible for them: marketers measuring campaigns, small businesses printing QR codes, agencies managing links for clients and creators gathering everything on a Profile. The use cases and industries directories show how the same purpose applies to each of them in practice.",
        ],
      },
      {
        heading: "What A Useful Mission Statement Does",
        body: [
          "A good mission statement is short, specific and testable. It says what the company does, for whom and why, in terms that a customer could hold it to. A vision adds a direction of travel: the change the company hopes to make over time. Statements that could apply to any business tell a reader very little, which is one reason this page avoids writing generic ones on PRL.gg's behalf.",
          "When you read any supplier's mission, it is worth checking whether the product reflects it. A company that talks about control should give you real controls; one that talks about clarity should report clearly. That comparison is possible with PRL.gg today, because its product purpose is visible in what it does.",
        ],
      },
      {
        heading: "How The Purpose Appears In The Product",
        body: [
          "Each half of the stated purpose maps to concrete features. The bullets below show where to look if you want to judge for yourself whether the product lives up to its own description.",
        ],
        bullets: [
          "Choosing the words: custom slugs such as PRL.gg/summer",
          "Changing course: destinations editable after a link is shared",
          "Deciding who passes: passwords, expiry dates, click limits and country rules",
          "Knowing what happened: clicks, visitors, sources, devices and countries per link",
          "Reading the whole: campaigns that report a launch as one number",
        ],
      },
      {
        heading: "Why The Distinction Matters To Readers",
        body: [
          "Partners and journalists sometimes need to quote a company's mission word for word. Quoting a description written by someone else as if it were the company's own would be inaccurate, however close it sounds. That is why the wording on this page is labelled as product purpose throughout, and why the safest course for anyone who needs an official line is to request it from PRL.gg.",
          "If you are writing a supplier summary in the meantime, describe what the product does rather than what the company believes. The features are documented and can be stated with confidence; the beliefs behind them have not yet been put in writing by PRL.gg.",
        ],
      },
    ],
    faqs: [
      { q: "Can I Ask PRL.gg About Its Plans For The Product?", a: "Yes. A sales call at https://prl.gg/book-a-call/ is the place to ask what is coming, though only the future API direction has been published." },
      { q: "Who Is The Product's Purpose Written For?", a: "Anyone who publishes links and wants to keep control of them, from marketers and agencies to small businesses and creators." },
      { q: "Is This PRL.gg's Official Mission Statement?", a: "No. A formal mission and vision have not been published. This page describes the purpose the product expresses on prl.gg." },
      { q: "What Does Link As Infrastructure Mean?", a: "It means treating a link as something you manage over time, changing, protecting and measuring it, rather than a one-off address you paste and forget." },
      { q: "Does The Vision Include An API?", a: "PRL.gg describes future API integrations as a design consideration. No API is currently available." },
    ],
    related: ["about", "why-prl-gg", "about/values", "how-it-works", "contact"],
    status: "needs-client-input",
    indexable: true,
  },
  {
    slug: "about/values",
    category: "about",
    template: "company",
    title: "Values",
    seoTitle: "Principles Behind The PRL.gg Product",
    description: "No formal values statement has been published by PRL.gg. Here are the principles its product expresses, as described on prl.gg: control, clarity and care.",
    eyebrow: "Values",
    intro: "PRL.gg has not published a formal values statement. You can, however, read a set of principles in how the product behaves, and this page describes them as they appear on prl.gg rather than as company policy.",
    audience: "Customers and partners who want to know what to expect from PRL.gg as a product.",
    intent: "informational",
    capabilities: ["custom-slugs", "destination-edit", "analytics", "utm", "password", "expiry", "disable", "team", "link-history"],
    sections: [
      {
        heading: "Why We Have Not Written Values For PRL.gg",
        body: [
          "Values describe how a company behaves, and only the company can make that promise. Writing them on PRL.gg's behalf would be marketing rather than fact. The principles below are observations of the product, labelled as such, until an official statement is supplied.",
        ],
      },
      {
        heading: "Principles The Product Expresses",
        body: [
          "Read across the features and release notes on prl.gg, a few consistent priorities stand out. They are worth knowing because they explain why the product is shaped the way it is.",
        ],
        bullets: [
          "Ownership: you choose the words in your link and can change where it goes after it is shared.",
          "Honesty about results: clicks, visitors, sources and countries are reported per link and per campaign.",
          "Restraint: links can expire, be limited, be password protected or be switched off when they have done their job.",
          "Care before saving: the source check warns when a UTM source does not match the URL, before the mistake goes live.",
          "Shared responsibility: roles and link history show who created and edited each link.",
        ],
      },
      {
        heading: "Readable Before It Is Clicked",
        body: [
          "One principle deserves a closer look. PRL.gg favours slugs that tell people what to expect, such as PRL.gg/proposal rather than a string of random characters. A link that can be read before it is tapped is easier to trust, and that small courtesy to the person on the other end runs through the product.",
        ],
      },
      {
        heading: "Where Official Values Will Appear",
        body: [
          "When PRL.gg publishes its values, they will be set out here in the company's own words. If you need to understand how PRL.gg works with customers before then, a sales call at https://prl.gg/book-a-call/ is the most direct way to ask.",
        ],
      },
      {
        heading: "How These Principles Show Up Day To Day",
        body: [
          "In everyday use, these principles appear as small, practical details. A link's status is visible at a glance as Active, Expired, Protected or Disabled. Test destination checks the page and shows its name before you save. Click counts update as clicks arrive, so you are not working from stale figures.",
          "None of these details are grand statements, which is rather the point. They are the kind of choices that suggest a product built for people who care whether their links are right.",
        ],
      },
      {
        heading: "Testing Values Against Behaviour",
        body: [
          "Published values are only useful when they can be checked. A buyer reading any company's values page should ask how each one shows up in practice: in the product, in support and in how mistakes are handled. A value about transparency, for instance, should be visible in clear reporting and honest documentation, not only in a sentence on a website.",
          "For PRL.gg, the product side of that test can be run now. A short link opened once is counted once, so browser prefetching or a restored tab does not inflate figures. Issues are raised when clicks come from a different site than the tagged source. Every link keeps a History of what changed and what it was before. These are small signs of a product that prefers accurate information to flattering numbers.",
        ],
      },
      {
        heading: "Questions To Put To PRL.gg",
        body: [
          "If values matter to your choice of supplier, ask about them directly. Useful questions include how customer feedback reaches the product team, how support requests are prioritised and how changes to the product are communicated. The Suggest a feature option and the visible status of support requests offer part of the answer already; a sales call can cover the rest.",
        ],
      },
      {
        heading: "Care For The Person Who Clicks",
        body: [
          "Several features look after the visitor rather than the publisher. Every hop is served over HTTPS, with link rules applied before the visitor reaches the destination. Passwords ask for access before revealing a page that was not meant for everyone. Expiry dates stop people arriving at offers that have already closed, and country rules prevent a link working where its content does not apply.",
          "Taken together, these choices suggest a product that treats both sides of a link with respect: the person who shares it and the person who follows it. That is an observation, not a published promise, and it will sit alongside PRL.gg's own values once they are written.",
        ],
      },
    ],
    faqs: [
      { q: "Does PRL.gg Count Clicks Honestly?", a: "A short link opened once is counted once. Browser prefetching or restoring a sleeping tab does not add extra clicks." },
      { q: "How Are Product Changes Communicated?", a: "Recent changes are summarised on the What's New page, which draws on PRL.gg's release notes." },
      { q: "Are These PRL.gg's Official Values?", a: "No. They are principles visible in the product as described on prl.gg. Official values have not been published." },
      { q: "Will This Page Change?", a: "Yes. It will be replaced with PRL.gg's own statement once one is available." },
      { q: "How Can I Raise A Question About How PRL.gg Operates?", a: "Use the contact page or book a call with the sales team." },
    ],
    related: ["about/mission-vision", "about", "why-prl-gg", "trust", "contact"],
    status: "needs-client-input",
    indexable: true,
  },
  {
    slug: "about/leadership",
    category: "about",
    template: "company",
    title: "Leadership",
    seoTitle: "PRL.gg Leadership Information",
    description: "Leadership details for PRL.gg have not been published. Learn what this page will contain, and how to reach the company in the meantime for any enquiry.",
    eyebrow: "Leadership",
    intro: "This page is set aside for PRL.gg's founders and senior leadership. Those details have not been published, so no names, titles or biographies appear here, and none have been guessed.",
    audience: "Journalists, partners, investors and buyers who want to know who leads PRL.gg.",
    intent: "navigational",
    capabilities: ["support"],
    sections: [
      {
        heading: "What Will Be Published Here",
        body: [
          "Once PRL.gg supplies the information, this page will introduce the people responsible for the company and the product. Typically that means names, roles and a short background for each person, alongside any photographs the company approves.",
          "Until then, the page stays deliberately empty of personal details. Leadership information is the kind of fact that readers rely on for due diligence, and a wrong name or title would do more harm than a gap.",
        ],
      },
      {
        heading: "Why The Gap Is Acceptable For Now",
        body: [
          "For most people choosing a link management tool, the more pressing questions are about the product: whether links can be changed later, how protection works and what the analytics show. Those are answered in detail across the features pages, and everything there is grounded in what PRL.gg has published.",
          "If knowing who leads the company is part of your procurement checklist, say so on a sales call. The team can tell you what they are able to share.",
        ],
      },
      {
        heading: "Who To Contact Instead",
        body: [
          "For commercial questions, book a call at https://prl.gg/book-a-call/. For press enquiries, use the media enquiries route. For anything else, the contact page lists the ways to reach the team.",
        ],
        bullets: [
          "Sales and evaluations: https://prl.gg/book-a-call/",
          "Journalists: the media enquiries page",
          "Partnerships: the partnership enquiries page",
          "Existing customers: in-app Support",
        ],
      },
      {
        heading: "Keeping This Page Accurate",
        body: [
          "When leadership details are published they will be checked against PRL.gg's own sources before they appear. This page will not list advisers, board members or executives on the strength of third-party profiles or press coverage.",
        ],
      },
      {
        heading: "Making Decisions Without Leadership Details",
        body: [
          "Some organisations need to know who runs a supplier before they sign anything; others only need confidence in the product and a clear route to support. If you are in the first group, put the question to sales early so it does not delay your decision later.",
          "If you are in the second group, the features directory, the Trust Center and the support routes described on the services page cover what has been documented about how PRL.gg works and how customers are helped.",
        ],
      },
      {
        heading: "What A Strong Leadership Page Lets You Verify",
        body: [
          "A good leadership page does more than display portraits. It names each person with their current role, explains what they are responsible for and gives enough background for a reader to understand their experience. It is dated or kept current, so that a buyer is not relying on someone who has since moved on, and it makes clear who is accountable for the product, for customers and for the company as a whole.",
          "For due diligence, the most useful details are often the plainest: who signs contracts, who is responsible for security and who a customer can escalate to if something goes wrong. Those are the facts this page will aim to provide once PRL.gg publishes them.",
        ],
      },
      {
        heading: "Questions To Raise On A Sales Call",
        body: [
          "If leadership information is part of your assessment, a sales call is the quickest route to an answer. It helps to ask specific questions rather than a general request for background, and to note which answers can be confirmed in writing for your records.",
        ],
        bullets: [
          "Who is accountable for the product and its roadmap?",
          "Who is responsible for security and customer data?",
          "Who should we escalate to if a support request stalls?",
          "Can leadership details be shared in writing for our supplier file?",
        ],
      },
      {
        heading: "Accountability You Can See In The Product",
        body: [
          "While company leadership is unpublished, the product makes accountability inside your own team visible. Roles run from Owner and Admin to Manager, Member and Viewer, link history records who changed what and when, and the Logs page records sign-ins, actions and data changes with a per-person timeline. Those features describe your organisation, not PRL.gg's management, but they show the product takes responsibility seriously.",
          "Owners and admins can also see the devices a person is signed in on and sign them out, and anyone given a temporary password must choose their own at first sign-in. These are practical controls for the people who lead your own workspace.",
        ],
      },
    ],
    faqs: [
      { q: "Can I Escalate A Support Request To Someone Senior?", a: "An escalation route has not been published. Follow the request's status on the Support page, and raise the matter on a sales call if it is affecting your business." },
      { q: "Why Is This Page Not Shown In Search Results?", a: "Its subject has not been published at all, so it is kept out of search indexes. That stops people arriving from a search expecting names and biographies that are not here yet." },
      { q: "Who Is The CEO Of PRL.gg?", a: "Leadership details have not been published, so this page does not name anyone." },
      { q: "Can I Request An Interview With A Company Leader?", a: "Use the media enquiries page and explain your request. Availability is not published." },
      { q: "Where Else Might Leadership Information Appear?", a: "If PRL.gg publishes it, this page is where it will be added first." },
    ],
    related: ["about", "about/team", "contact/media", "contact/sales", "contact"],
    status: "needs-client-input",
    indexable: false,
  },
  {
    slug: "about/team",
    category: "about",
    template: "company",
    title: "Team",
    seoTitle: "Meet The PRL.gg Team",
    description: "PRL.gg has not yet published information about its team. See what this page will hold and the routes to reach people at PRL.gg for sales, support or press.",
    eyebrow: "Team",
    intro: "This page is intended to introduce the people behind PRL.gg. The company has not published details of its team, its size or how it is organised, so this page explains the gap and points you to the people you can reach today.",
    audience: "Customers, candidates and partners who want to know who builds and supports PRL.gg.",
    intent: "informational",
    capabilities: ["support", "team"],
    sections: [
      {
        heading: "What Is Missing And Why",
        body: [
          "There is no published headcount, list of departments or team photograph for PRL.gg. Rather than estimate any of those, this page is held back from search engines until real information is supplied. When it is, you can expect to see how the team is organised and who you are likely to work with.",
        ],
      },
      {
        heading: "The People You Can Already Reach",
        body: [
          "Although the team is not profiled, the routes to it are documented. Prospective customers can book time with sales at https://prl.gg/book-a-call/, choosing a slot or meeting straight away on Google Meet. Customers who are signed in can raise a request on the Support page and follow its status, or use live chat when it is switched on.",
          "Feedback is welcome too. The product has a Suggest a feature option, and the feedback page explains how to send ideas.",
        ],
      },
      {
        heading: "Not To Be Confused With Team Features",
        body: [
          "If you arrived here looking for how your own team works in PRL.gg, that is a product feature rather than a company page. Workspaces let several people manage links together, with roles, a Mine / Workspace switch and a record of who created and last edited each link. The team link management page covers it in detail.",
        ],
      },
      {
        heading: "When This Page Will Be Updated",
        body: [
          "This page will be completed once PRL.gg shares approved information about its people. Until then, the contact page is the best way to start any conversation that depends on knowing who is behind the product.",
        ],
      },
      {
        heading: "What A Finished Team Page Would Include",
        body: [
          "When the information is available, a useful team page would show how PRL.gg is organised, for example who builds the product, who looks after customers and who handles sales, together with any people the company chooses to introduce by name.",
          "It would also be the natural place to link to careers information. That page currently carries the same status as this one, since no roles have been published.",
        ],
      },
      {
        heading: "How The Team Shows Up In Your Experience",
        body: [
          "Even without names, you can learn something about how a software team works from what it ships and how it responds. PRL.gg's release notes describe steady, detailed changes: clearer step-by-step link creation, crediting for referrers, affiliates and coupons, Profiles with templates and analytics, and visibility for teams in a shared workspace. That record is summarised on the What's New page and is the most concrete evidence of the work being done.",
          "Support is the other point of contact. Requests raised in the app show their status, so you can see that a request has been received and is being handled rather than wondering whether anyone has read it.",
        ],
      },
      {
        heading: "Questions Worth Asking About The Team",
        body: [
          "If the size or structure of a supplier's team matters to your evaluation, ask the sales team directly. Reasonable questions include how support is staffed, how feature suggestions are reviewed and how releases are planned. Note the answers and who gave them, so they can be compared with the official team information when it is published here.",
        ],
        bullets: [
          "How are support requests handled and by whom?",
          "How are feature suggestions reviewed?",
          "How often is the product updated?",
        ],
      },
      {
        heading: "Working Alongside PRL.gg As A Customer",
        body: [
          "For most customers, the relationship with PRL.gg's team runs through a few predictable moments. Before signing up, a sales call covers fit, pricing and setup. Once you are working in the product, the Support page handles problems, live chat answers quick questions when it is switched on, and Suggest a feature passes ideas to the people who shape the product. If you are locked out, the sign-in screens offer a way to report an issue.",
          "Knowing those routes in advance saves time. It means a question reaches the right place first, and that each request leaves a record you can follow rather than an email that may sit unread.",
        ],
      },
      {
        heading: "A Note For Candidates",
        body: [
          "If you found this page while thinking about working at PRL.gg, the careers page explains the current position: no roles have been advertised and no recruitment contact has been published. Treat any unexpected job approach in PRL.gg's name with caution until a role appears there.",
        ],
      },
    ],
    faqs: [
      { q: "How Can I Tell The Product Is Actively Maintained?", a: "The What's New page summarises PRL.gg's release notes, which describe a steady series of product improvements." },
      { q: "Who Will Help Me If I Become A Customer?", a: "Customer help runs through the in-app Support page, where each request has a visible status, and through live chat when it is switched on. Before you sign up, the sales team is reachable by booking a call." },
      { q: "How Many People Work At PRL.gg?", a: "Headcount has not been published, so it is not stated here." },
      { q: "Can I Speak To Someone On The Product Team?", a: "Use the feedback page or Suggest a feature in the app. Direct contact with specific people is not documented." },
      { q: "How Do I Add My Colleagues To PRL.gg?", a: "That is covered by team link management, which explains workspaces and roles." },
    ],
    related: ["product/team-link-management", "about/leadership", "careers", "feedback", "contact"],
    status: "needs-client-input",
    indexable: false,
  },
  {
    slug: "about/locations",
    category: "about",
    template: "company",
    title: "Locations",
    seoTitle: "PRL.gg Locations And Regional Presence",
    description: "Office locations and regional presence for PRL.gg have not been published. Find out what this page will list and how to contact the team from anywhere.",
    eyebrow: "Locations",
    intro: "This page will describe where PRL.gg has offices and how it is present in different regions. No addresses, cities or regions have been published, so none are listed here.",
    audience: "Buyers, partners and journalists who need to know where PRL.gg is based or which region serves them.",
    intent: "navigational",
    capabilities: ["support", "geo-rules", "analytics", "workspaces"],
    sections: [
      {
        heading: "What This Page Is For",
        body: [
          "Many organisations need to record a supplier's location for contracts, invoicing or data questions. Once PRL.gg publishes its office details and regional presence, they will appear here with the information you need. Until then the page is not indexed, so that search results do not suggest locations that have not been confirmed.",
        ],
      },
      {
        heading: "Working With PRL.gg From Anywhere",
        body: [
          "You do not need to visit an office to start. Sales calls booked at https://prl.gg/book-a-call/ take place over Google Meet, and customer support runs through the in-app Support page. Both work wherever you are.",
          "Workspaces also have a timezone setting, which decides how dashboard days, link dates and report periods are counted. That is useful for teams that work in a different timezone from their audience.",
        ],
      },
      {
        heading: "Locations Inside The Product",
        body: [
          "Location does matter in the product itself, in a different sense. Analytics report the countries clicks come from, and there is a country filter on every Analytics tab. Country rules let you decide where a link works. Those features describe your audience's locations, not PRL.gg's.",
        ],
      },
      {
        heading: "Questions About Where Data Is Handled",
        body: [
          "If your question is really about where data is stored or processed, this page cannot answer it yet, and neither can the published sources. Raise it on a sales call or through the contact page so the team can respond directly. The Trust Center collects the security information that is documented.",
        ],
      },
      {
        heading: "What Will Be Listed When Details Arrive",
        body: [
          "A complete version of this page would give each office address, the region it serves and any local contact details, alongside opening hours where relevant. The office locations and hours page in the contact section is the companion to this one and will be completed at the same time.",
          "Until both pages are filled in with confirmed information, please do not rely on any address for PRL.gg found elsewhere without checking it with the team first.",
        ],
      },
      {
        heading: "Why Location Matters In A Supplier Review",
        body: [
          "Location questions usually stand in for something more specific. Finance teams want a registered address for invoices and contracts. Legal teams want to know which jurisdiction governs the agreement. Security and privacy teams want to know where data is stored and processed. Operations teams want to know whether support hours overlap with their own working day.",
          "A complete locations page should make each of those answers easy to find and easy to cite. When PRL.gg publishes its details, this page will separate them clearly, so that an office address is not mistaken for a data location or the reverse.",
        ],
        bullets: [
          "Registered address for contracts and invoices",
          "Governing jurisdiction for the agreement",
          "Where data is stored and processed",
          "Support hours and the timezone they follow",
        ],
      },
      {
        heading: "What You Can Ask Now",
        body: [
          "Each of the questions above can be raised on a sales call at https://prl.gg/book-a-call/. Invoice details can already be added to a workspace's subscription in the app, so if your question is simply where your own company details appear on invoices, that is handled in billing settings rather than on this page.",
        ],
      },
      {
        heading: "Serving An Audience In Several Countries",
        body: [
          "Whatever PRL.gg's own locations turn out to be, the product already helps teams whose audiences are spread across borders. Analytics show the countries clicks come from, and the Overview Performance chart can compare any date range with the previous span or the same months last year, which helps when seasons differ between markets.",
          "Country rules allow or block visitors by country, so a regional offer can be limited to the places where it applies. A separate slug for each market, pointed at the right destination, gives every region its own report, and a campaign brings them back together for a single view of a launch.",
          "None of this depends on where PRL.gg has offices. It depends only on how you set up your links and workspace, including the timezone your reports follow.",
        ],
      },
    ],
    faqs: [
      { q: "Can I Add My Company Details To Invoices?", a: "Yes. Invoice details can be added to a workspace's subscription in the app." },
      { q: "Which Timezone Do My Reports Use?", a: "Reports follow your workspace's timezone setting, which decides how dashboard days, link dates and report periods are counted. It is set by your workspace rather than by where PRL.gg is based, so a team can match it to the audience it serves." },
      { q: "Can I Restrict A Link To Particular Countries?", a: "Yes. Country rules decide where a link works, and analytics show which countries clicks came from, with a country filter on every Analytics tab." },
      { q: "Where Is PRL.gg Headquartered?", a: "Office locations have not been published, so this page does not name any." },
      { q: "Can I Meet The Team In Person?", a: "In-person meetings are not documented. Sales calls run over Google Meet." },
      { q: "Does PRL.gg Serve Customers In My Country?", a: "Regional availability is not published. Ask the sales team about your situation." },
    ],
    related: ["contact/locations", "contact", "contact/sales", "trust", "product/link-analytics"],
    status: "needs-client-input",
    indexable: false,
  },
  {
    slug: "about/awards",
    category: "about",
    template: "company",
    title: "Awards",
    seoTitle: "PRL.gg Awards And Recognition",
    description: "PRL.gg has not published any awards or industry recognition. This page explains how verified recognition will be shown and where to learn about the product.",
    eyebrow: "Recognition",
    intro: "This page will list awards and recognition PRL.gg has received, once they are published and verified. At present no awards have been published, so this page lists none.",
    audience: "Buyers and journalists looking for independent recognition of PRL.gg.",
    intent: "informational",
    capabilities: ["shortening", "analytics", "qr"],
    sections: [
      {
        heading: "Why The List Is Empty",
        body: [
          "Awards, rankings and badges are easy to exaggerate and hard to check, so this page holds to a simple rule: nothing appears here unless PRL.gg has published it and the source can be confirmed. No such recognition has been published to date.",
        ],
      },
      {
        heading: "How Recognition Will Be Presented",
        body: [
          "When there is something to show, each entry will name the award or listing, the organisation behind it, the year and a link to the original announcement. Review-site ratings, if any are added, will be shown with their date so readers know how current they are.",
          "We will not display logos of publications or awarding bodies without permission, and we will not describe coverage as an endorsement when it is not one.",
        ],
        bullets: [
          "Name of the award or recognition",
          "The awarding organisation",
          "Date received",
          "Link to the original source",
        ],
      },
      {
        heading: "Judging The Product On Its Merits",
        body: [
          "Without third-party recognition to point to, the fairest way to evaluate PRL.gg is to look at what it does. The features directory sets out each capability, the how it works page shows the four steps from a long URL to a tracked link, and the What's New page shows how the product is being improved.",
          "If you want to see it working on your own links, the get started page explains how to create an account and a first link.",
        ],
      },
      {
        heading: "Telling Us About Recognition",
        body: [
          "If you represent an organisation that has recognised PRL.gg, or you are a journalist preparing coverage, the media enquiries route is the right place to get in touch.",
        ],
      },
      {
        heading: "Why We Are Cautious About Recognition",
        body: [
          "Industry recognition can be genuinely helpful when you are comparing tools, but only when it is current and verifiable. A badge without a date or a source tells you very little, and an outdated ranking can mislead.",
          "By publishing nothing until there is something real, this page aims to remain trustworthy when entries do appear. Readers should be able to follow every entry back to its original announcement.",
        ],
      },
      {
        heading: "How To Weigh Awards When Choosing A Tool",
        body: [
          "Recognition is a useful signal only when you know what it measured. Some awards are judged by independent panels, some are based on user reviews and some are open to any company willing to enter. Review-site ratings depend on how many people have left a review and how recently. Before relying on any badge, for any supplier, check who awarded it, on what basis and when.",
          "A practical evaluation of your own often tells you more. Create a few links that match your real work, print a QR code, set a password or an expiry date, and read the analytics after a week. That gives you direct evidence about the features that matter to you.",
        ],
      },
      {
        heading: "A Short Checklist For Trying PRL.gg Yourself",
        body: [
          "If you are comparing link tools without the help of rankings, the list below covers the documented features most teams care about. Each can be tried in the product and checked against the features pages on this site.",
        ],
        bullets: [
          "Create a link with a custom slug and change its destination afterwards",
          "Download its QR code as PNG or SVG and scan it",
          "Add UTM tags and watch the source check at work",
          "Set a password, an expiry date or a click limit",
          "Group links into a campaign and read the results together",
        ],
      },
      {
        heading: "What The Product Record Already Shows",
        body: [
          "In place of awards, PRL.gg's release notes offer a different kind of evidence: a record of what has been built and refined. They describe link creation split into clear steps, a source check that warns before a mistagged link goes live, crediting for referrers, affiliates and coupon codes, Profiles with templates and analytics, and team visibility through roles, link history and logs.",
          "That record is not a third-party judgement, and it should not be presented as one. It is, however, verifiable, because each change is described in PRL.gg's own published notes and summarised on the What's New page. For a reader who values evidence over badges, it is a fair place to start.",
        ],
      },
    ],
    faqs: [
      { q: "What Should I Check Before Trusting An Award For Any Tool?", a: "Check who gave it, how it was judged and when. Dated, sourced recognition is far more useful than an undated badge." },
      { q: "Can I Quote A Ranking For PRL.gg That I Found Elsewhere?", a: "Please check it with PRL.gg first through the media enquiries page. Rankings and badges that have not been published by PRL.gg cannot be confirmed here, and an unconfirmed claim could mislead your readers." },
      { q: "Has PRL.gg Won Any Awards?", a: "None have been published, so none are listed." },
      { q: "Are There Review-Site Ratings For PRL.gg?", a: "None are published on prl.gg. This page will show dated ratings if they are added." },
      { q: "How Can I Evaluate PRL.gg Without Awards?", a: "Read the features directory or create a first link from the get started page." },
    ],
    related: ["product", "how-it-works", "get-started", "contact/media", "about"],
    status: "needs-client-input",
    indexable: false,
  },
  {
    slug: "careers",
    category: "corporate",
    template: "company",
    title: "Careers",
    seoTitle: "Careers And Jobs At PRL.gg",
    description: "PRL.gg has not published any careers information or open roles. Learn what this page will contain and how to contact the company in the meantime.",
    eyebrow: "Careers",
    intro: "This page will be the home of jobs at PRL.gg. No careers information or open roles have been published, so there is nothing to apply for here yet, and this page says so plainly.",
    audience: "People interested in working at PRL.gg.",
    intent: "navigational",
    capabilities: ["support"],
    sections: [
      {
        heading: "No Open Roles Are Published",
        body: [
          "PRL.gg has not listed any vacancies, and it has not published information about how it hires, where people work or what working there is like. This page will not suggest roles, salaries, benefits or locations that have not been announced.",
          "Because there is nothing to apply for, the page is kept out of search results for now. That prevents job seekers from landing here and assuming a live opening exists.",
        ],
      },
      {
        heading: "What A Careers Page Would Include",
        body: [
          "When PRL.gg decides to publish hiring information, you can expect it to appear here in a clear format, with each role, what it involves and how to apply. Any details about working arrangements would come from the company itself.",
        ],
        bullets: [
          "Open roles with a description of each",
          "How the application process works",
          "Where and how the team works",
          "Who to contact with questions",
        ],
      },
      {
        heading: "Getting To Know The Product",
        body: [
          "If you are interested in PRL.gg as a place to work, the product is the best evidence of what the company cares about. It treats a link as infrastructure: something you can change, protect and measure long after it is shared. The why PRL.gg page explains that thinking, and the What's New page shows what has been built recently.",
        ],
      },
      {
        heading: "Contacting PRL.gg",
        body: [
          "There is no published recruitment contact. If you want to introduce yourself, the general contact page is the appropriate route, but please do not expect a reply about a role that has not been advertised.",
        ],
      },
      {
        heading: "Avoiding Recruitment Scams",
        body: [
          "Because PRL.gg has not advertised any roles, be wary of messages that claim to offer a job at PRL.gg, especially ones that ask for payment, bank details or personal documents. Until a role appears on this page, treat any such approach with caution and check with the company through the contact page before responding.",
          "When genuine roles are published, this page will be the place to confirm that an opportunity is real.",
        ],
      },
      {
        heading: "What A Good Careers Page Tells A Candidate",
        body: [
          "A useful careers page answers the questions candidates actually have before they apply. It describes each role in plain terms, including what the work involves day to day and what experience is genuinely required rather than merely preferred. It explains how the process runs, how many stages there are and roughly how long a decision takes. It is clear about working arrangements and about who to contact with questions.",
          "It also stays current. A role that has been filled should come down promptly, so that candidates do not spend time on applications that cannot succeed. When PRL.gg publishes roles, this page will aim for that standard.",
        ],
      },
      {
        heading: "Checking That An Approach Is Genuine",
        body: [
          "Recruitment fraud often borrows the names of real companies. Whichever company is named, a few checks help. Genuine employers do not ask candidates to pay fees or buy equipment before starting. Offers that arrive without any interview, or through messaging apps alone, deserve suspicion. Email addresses that do not match the company's own domain are another warning sign.",
        ],
        bullets: [
          "Never pay to apply or to secure a role",
          "Do not share bank or identity documents before verifying the employer",
          "Check that the role appears on this page",
          "Confirm through the contact page if anything feels wrong",
        ],
      },
      {
        heading: "Learning How The Product Is Built",
        body: [
          "For anyone curious about the kind of work involved, the release notes summarised on What's New give a real picture. They describe careful, detailed improvements, such as counting a link opened once as a single click even when a browser prefetches it, or warning before saving when a UTM source does not match the URL. That attention to detail says more about the work than a general description could.",
        ],
      },
    ],
    faqs: [
      { q: "Can I Learn About The Product Before Any Roles Are Published?", a: "Yes. The features directory explains each capability, the how it works page walks through creating a tracked short link, and the What's New page summarises recent releases. You can also create an account from the get started page and use the product yourself." },
      { q: "What Should I Do If Someone Asks Me To Pay For A PRL.gg Job?", a: "Do not pay. No roles have been advertised, and genuine employers do not charge candidates. Report the approach through the contact page." },
      { q: "How Will I Know When Roles Are Advertised?", a: "This page is where roles will appear first. No job alert or mailing list has been published, so returning here occasionally is the most reliable way to check, and anything listed here can be trusted as genuine." },
      { q: "Is A Job Offer I Received From PRL.gg Genuine?", a: "No roles have been advertised, so treat unexpected offers with caution, never pay to apply, and confirm through the contact page before sharing personal details." },
      { q: "Is PRL.gg Hiring?", a: "No open roles have been published." },
      { q: "Can I Send A Speculative Application?", a: "No recruitment process is published. The general contact page is the only documented route." },
      { q: "Does PRL.gg Offer Internships?", a: "Internships have not been mentioned in any published source." },
    ],
    related: ["about", "about/team", "why-prl-gg", "contact", "whats-new"],
    status: "needs-client-input",
    indexable: false,
  },
  {
    slug: "news",
    category: "corporate",
    template: "company",
    title: "News",
    seoTitle: "PRL.gg News And Announcements",
    description: "Official PRL.gg company announcements have not yet been published. Product updates are summarised on What's New. Find out where news will appear and how to ask.",
    eyebrow: "News",
    intro: "This page is reserved for official PRL.gg announcements. None have been published yet. Product changes, however, are documented, and they are summarised on the What's New page.",
    audience: "Customers, journalists and partners following PRL.gg.",
    intent: "navigational",
    capabilities: ["profiles", "crediting", "create-link-steps", "team"],
    sections: [
      {
        heading: "Company News Versus Product Updates",
        body: [
          "There are two kinds of news about a software company. Company news covers things like partnerships, milestones and appointments. Product updates describe what has changed in the software. PRL.gg has published the second kind through its release notes but not the first.",
          "This page will carry company announcements when PRL.gg starts publishing them. Each will be dated and written in the company's own words.",
        ],
      },
      {
        heading: "Where To Find Product Updates Now",
        body: [
          "The What's New page is a plain-language summary of PRL.gg's release notes. Recent themes include step-by-step link creation, crediting links to referrers, affiliates and coupons, Profiles for link-in-bio pages and more visibility for teams working in one workspace.",
          "If you are deciding whether PRL.gg is actively developed, that page is the most useful evidence available.",
        ],
        bullets: [
          "Clearer, step-by-step link creation",
          "Referrer, affiliate and coupon crediting",
          "Profiles with templates and analytics",
          "Team visibility across a workspace",
        ],
      },
      {
        heading: "For Journalists",
        body: [
          "There is no press release archive and no published press contact. If you are writing about PRL.gg, use the media enquiries page to make contact, and see the media and brand assets page for downloadable logos and the social image.",
        ],
      },
      {
        heading: "Staying Informed",
        body: [
          "PRL.gg has not published a newsletter or announcement feed. Customers will see product changes inside the app and on What's New. For anything that affects a purchase decision, a sales call at https://prl.gg/book-a-call/ is the surest way to get current information.",
        ],
      },
      {
        heading: "How Announcements Will Be Handled",
        body: [
          "When company announcements begin, each item here will carry a date, a short summary and the full text, so that readers can tell at a glance what is new and what is history. Product changes will continue to live on What's New so that the two kinds of update do not become mixed together.",
          "If an announcement affects customers directly, such as a change to how a feature works, it will be reflected on What's New as well.",
        ],
      },
      {
        heading: "Recent Product Changes In More Detail",
        body: [
          "The release notes go further than headline features. Create link now runs as Link, UTM Tracking, Security, Scheduling and Review, with every UTM tag shown as the link is built and an option to make one link or a link for each place. Test destination checks the page and shows its name before saving.",
          "Crediting arrived with Referrers and Affiliates tabs in the UTM library, Credited to and Coupon columns in the links list, and top referrers, affiliates and coupons in reports. Campaigns gained default coupon codes, a review step when existing links are added, and the choice to archive or delete. The links list gained an At a glance row, a Mine / Workspace switch and a unique visitors column.",
          "Profiles brought link-in-bio pages for Creator, Business, Personal and Event use, with templates, ten web fonts, a live mobile and desktop preview and their own analytics.",
        ],
      },
      {
        heading: "What Counts As News Here",
        body: [
          "To keep this page useful, only items that come from PRL.gg itself will appear: official announcements, dated and attributed. Coverage by other publications, opinion pieces and third-party listings will not be reproduced as company news. That separation helps readers tell the difference between what PRL.gg has said and what others have said about it.",
        ],
      },
      {
        heading: "Questions You Can Ask In The Meantime",
        body: [
          "If you need current information for a decision or an article, ask directly. Customers and prospects can book a sales call; journalists can use the media enquiries page. Useful questions include what has changed recently, what is planned and whether any changes affect how existing links behave.",
        ],
      },
    ],
    faqs: [
      { q: "Has The Way Clicks Are Counted Changed Recently?", a: "Yes. According to the release notes, a short link opened once is now counted once, so browser prefetching or restoring a sleeping tab no longer adds extra clicks. Click counts also update on their own as clicks arrive, without refreshing the page." },
      { q: "Are Profiles A New Part Of PRL.gg?", a: "Profiles appear in the release notes as a significant recent addition. They provide link-in-bio pages for Creator, Business, Personal and Event use, with templates, design options, a live preview on mobile and desktop, and analytics covering visits, clicks per link and clicks per social icon." },
      { q: "Will Company News And Product Updates Appear In The Same Place?", a: "No. Company announcements will appear here, and product changes will stay on What's New, with customer-facing changes reflected in both." },
      { q: "Why Does This Page Stay Visible If There Is No News?", a: "People look for a news page when checking whether a company is active. Keeping it visible lets them find an honest answer and a direct route to What's New, which shows the product is being developed through regular releases." },
      { q: "Can I Get Product Updates Explained On A Call?", a: "Yes. A sales call booked at https://prl.gg/book-a-call/ can cover recent changes and how they apply to the way your team publishes links." },
      { q: "Does PRL.gg Publish Press Releases?", a: "No press releases have been published." },
      { q: "Where Can I See Recent Changes To The Product?", a: "On the What's New page, which summarises the release notes." },
      { q: "Is There A News Feed I Can Subscribe To?", a: "No feed or newsletter is documented." },
    ],
    related: ["whats-new", "media", "contact/media", "products", "about"],
    status: "needs-client-input",
    indexable: true,
  },
  {
    slug: "media",
    category: "corporate",
    template: "company",
    title: "Media",
    seoTitle: "PRL.gg Brand Assets, Logos And Colours",
    description: "Download the PRL.gg app icon, wordmarks and social image, and see the brand colours and fonts, with sensible guidance on using them well in print and online.",
    eyebrow: "Media Kit",
    intro: "If you are writing about PRL.gg, designing a partner page or simply need the logo, the files below are ready to download. A press contact has not been published, so enquiries go through the media enquiries page.",
    audience: "Journalists, partners, designers and customers who need PRL.gg's logo or brand details.",
    intent: "navigational",
    capabilities: ["shortening", "custom-slugs"],
    sections: [
      {
        heading: "Downloadable Assets",
        body: [
          "These files are hosted on prl.gg and can be downloaded directly. Use the SVG versions wherever possible, as they stay sharp at any size.",
        ],
        bullets: [
          "App icon: /brand/prl-icon.svg, a gold to olive to green gradient with a white infinity-link mark",
          "Wordmark in forest green: /brand/prl-wordmark.svg",
          "Wordmark in white for dark backgrounds: /brand/prl-wordmark-white.svg",
          "Social sharing image, 1200 × 630: /og-image.png",
          "Apple touch icon: /brand/apple-touch-icon.png",
        ],
      },
      {
        heading: "Colours And Type",
        body: [
          "The PRL.gg palette moves from warm to deep: gold #c19f37, olive #7f8a3a, green #17693f and forest #072018. The icon's gradient runs through the first three, and forest is used for the main wordmark and darker surfaces.",
          "Headings on prl.gg are set in Manrope and body text in Inter. Both are freely available, so you can match the look in your own layouts if needed.",
        ],
      },
      {
        heading: "Using The Assets Well",
        body: [
          "PRL.gg has not published a formal brand policy, so the points below are sensible practice rather than official rules. They are offered to help the brand look as intended wherever it appears.",
        ],
        bullets: [
          "Use the forest wordmark on light backgrounds and the white wordmark on dark ones.",
          "Leave clear space around the icon and wordmark, and do not crop them.",
          "Do not recolour, stretch, rotate or add effects to the files.",
          "Write the name as PRL.gg, and explain that PRL stands for Personal Redirect Link.",
          "Do not use the assets in a way that suggests a partnership or endorsement unless one exists.",
        ],
      },
      {
        heading: "Press Enquiries",
        body: [
          "No press contact, spokesperson or press release archive has been published. For interviews, statements or anything not covered on this page, use the media enquiries page. Company facts such as history, leadership and figures are not published, so please do not attribute them to PRL.gg.",
        ],
      },
      {
        heading: "Describing PRL.gg Accurately",
        body: [
          "When writing about PRL.gg, it helps to stick to what the company has published. The product creates short links with custom slugs, QR codes, UTM tracking and analytics, and lets you protect links with passwords, expiry dates, click limits and country rules. It also offers campaigns, bulk upload, team roles, Profiles and a browser extension.",
        ],
      },
      {
        heading: "Choosing The Right File For The Job",
        body: [
          "Each asset suits a different setting. The wordmark is the best choice wherever the name needs to be read, such as an article header, a partner directory or a comparison table. The app icon works where space is tight or square, for example in a list of integrations, a slide footer or beside a product name in running text. The social sharing image is sized at 1200 × 630 for link previews, and the Apple touch icon is intended for home-screen shortcuts.",
          "For print, use the SVG files, which scale to any size without losing sharpness. For screens, SVG is still preferable where your tools support it; otherwise export a PNG at twice the display size so it stays crisp on high-density displays.",
        ],
        bullets: [
          "Article headers and listings: the wordmark",
          "Square or small spaces: the app icon",
          "Link previews: /og-image.png",
          "Print: SVG files at any size",
        ],
      },
      {
        heading: "Facts That Are Safe To Cite",
        body: [
          "Journalists often need a few dependable facts quickly. The following can be attributed to PRL.gg's published material: PRL stands for Personal Redirect Link; short links use the PRL.gg domain with slugs you choose; every link comes with a QR code that follows destination changes; analytics report clicks, unique visitors, sources, devices, browsers and countries; and links can be protected by password, expiry date, click limit or country.",
          "Statements about the company itself, including when it was founded, who runs it, where it is based and how many customers it has, have not been published and should not be attributed to PRL.gg.",
        ],
      },
      {
        heading: "Using The Brand Colours Accurately",
        body: [
          "When reproducing the palette, use the hex values given above rather than sampling colours from a screenshot, which can shift them. Gold, olive and green work as a gradient sequence; forest is the deep anchor colour. Pair them with Manrope for headings and Inter for text to match prl.gg most closely.",
        ],
      },
    ],
    faqs: [
      { q: "Can I Use The PRL.gg Colours In A Partner Graphic?", a: "You can match the published hex values, but avoid any design that implies a partnership or endorsement unless one exists." },
      { q: "What Does PRL Stand For?", a: "PRL stands for Personal Redirect Link. Write the name as PRL.gg." },
      { q: "Which Logo Should I Use In An Article?", a: "Use /brand/prl-wordmark.svg on a light background or /brand/prl-wordmark-white.svg on a dark one. Use the icon where space is tight." },
      { q: "Is There An Official Brand Guidelines Document?", a: "Not yet. The guidance on this page is sensible practice, not an official policy." },
      { q: "How Should I Describe PRL.gg In One Line?", a: "PRL.gg is a Personal Redirect Link platform for short links, QR codes, tracking and link protection." },
      { q: "Who Do I Contact For A Quote Or Interview?", a: "Use the media enquiries page. A named press contact has not been published." },
    ],
    related: ["contact/media", "news", "about", "products", "contact"],
    status: "needs-client-input",
    indexable: true,
  },
  {
    slug: "investors",
    category: "corporate",
    template: "company",
    title: "Investors",
    seoTitle: "PRL.gg Investor Information",
    description: "PRL.gg has not published investor, funding or financial information. Read what this page is for and how to raise a relevant enquiry with the company.",
    eyebrow: "Investors",
    intro: "This page is reserved for information intended for investors. PRL.gg has not published details of its investors, funding or financial results, so this page contains none of them.",
    audience: "Investors and analysts researching PRL.gg.",
    intent: "navigational",
    capabilities: ["shortening", "analytics", "plans"],
    sections: [
      {
        heading: "What Is And Is Not Available",
        body: [
          "There is no published information about who owns or has invested in PRL.gg, how it is funded, its revenue or its customer numbers. This page will not estimate any of those figures, and readers should treat any third-party claims about them with caution unless PRL.gg confirms them.",
          "The page is excluded from search engines until there is something substantive to show.",
        ],
      },
      {
        heading: "What Can Be Said About The Business",
        body: [
          "The public facts are about the product and how it is sold. PRL.gg is a link management platform: short links with custom slugs, QR codes, UTM tracking, analytics, protections, campaigns, bulk upload, team roles, Profiles and a browser extension. Workspaces run on subscription plans that can be changed or cancelled in the app.",
          "Plan names and prices are not published; quotes are given on sales calls.",
        ],
      },
      {
        heading: "What Would Appear Here",
        body: [
          "If PRL.gg chooses to share investor information, it would be published here in the company's own words. Depending on the company's circumstances, that might include an overview of the business, key announcements and a route for investor enquiries.",
        ],
      },
      {
        heading: "Making An Enquiry",
        body: [
          "No investor relations contact has been published. If you have a genuine enquiry, use the contact page and explain your interest. For a commercial conversation about using PRL.gg, book a call at https://prl.gg/book-a-call/.",
        ],
      },
      {
        heading: "Reading Third-Party Information Carefully",
        body: [
          "Business directories and data aggregators sometimes list figures for companies that have not published them. If you see funding amounts, valuations or headcounts attributed to PRL.gg elsewhere, they have not come from PRL.gg's published sources and should be confirmed with the company before you rely on them.",
          "This page will become the authoritative place for any investor information PRL.gg decides to share, and anything that appears here will come from the company itself rather than from outside estimates.",
        ],
      },
      {
        heading: "What Investor Pages Usually Provide",
        body: [
          "For a public company, investor pages carry regulated material: results, filings, presentations and announcements. A private company has no such obligation and often publishes little or nothing, sharing information directly with existing or prospective investors instead. Neither approach says anything about the health of the business on its own.",
          "Whatever PRL.gg chooses, a good investor page should be clear about what kind of information it offers, how current it is and who to contact. It should never mix product marketing with financial claims, and figures should always be dated and sourced.",
        ],
      },
      {
        heading: "Product Facts Relevant To An Analysis",
        body: [
          "Analysts sometimes need to describe a company's product accurately even when its finances are private. The documented facts are these. PRL.gg sells link management on subscription plans, which customers can change or cancel in the app, with invoice details added in billing. The product covers short links, QR codes, UTM tracking, crediting for referrers and affiliates, analytics, link protection, campaigns, bulk upload, team roles and logs, Profiles and a browser extension.",
          "An API is described only as a future direction. Plan names, prices and limits are not published.",
        ],
        bullets: [
          "Business model: subscription plans managed in the app",
          "Core product: link management with analytics and protection",
          "Additional surfaces: Profiles and a browser extension",
          "Not available: a public API, published prices or plan limits",
        ],
      },
      {
        heading: "Questions To Put To The Company",
        body: [
          "If you are researching PRL.gg for investment purposes, write to the company through the contact page with a clear description of who you are and what you need. Keep a record of any figures you are given and the date they were provided, so that your analysis can be updated if PRL.gg later publishes official information here.",
        ],
      },
    ],
    faqs: [
      { q: "Is There An API That Could Support Integrations Or Partnerships?", a: "Not today. PRL.gg says the product is designed with future API integrations in mind, so links could eventually be created and reported from other systems, but no public programmatic access is available today. Treat it as a stated direction rather than a current capability in any analysis." },
      { q: "Can Third-Party Estimates Of PRL.gg's Size Be Relied On?", a: "They have not come from PRL.gg's published sources, so they cannot be confirmed here. Check any figure with the company before using it, and record when and from whom you received the confirmation." },
      { q: "How Does PRL.gg Charge Customers?", a: "Workspaces run on subscription plans that can be changed or cancelled in the app. Plan names and prices are not published; quotes come from sales calls." },
      { q: "How Many Customers Does PRL.gg Have?", a: "Customer numbers have not been published, and this page does not estimate them. Any figure you see attributed to PRL.gg elsewhere should be confirmed with the company before it is used in an analysis or report." },
      { q: "Where Can I See Evidence That The Product Is Developing?", a: "The What's New page summarises PRL.gg's release notes. It covers product changes such as step-by-step link creation, crediting for referrers and affiliates, Profiles and team visibility, though it is not a financial or company update." },
      { q: "Is PRL.gg Funded By Investors?", a: "Funding information has not been published." },
      { q: "Does PRL.gg Publish Financial Results?", a: "No financial information has been published." },
      { q: "How Do I Contact PRL.gg About Investment?", a: "Use the general contact page. A dedicated investor contact has not been published." },
    ],
    related: ["about", "products", "pricing", "contact", "news"],
    status: "needs-client-input",
    indexable: false,
  },
  {
    slug: "sustainability",
    category: "corporate",
    template: "company",
    title: "Sustainability",
    seoTitle: "Sustainability At PRL.gg",
    description: "PRL.gg has not published sustainability commitments or practices. See what this page will cover and how the product's reusable QR codes can reduce reprints.",
    eyebrow: "Sustainability",
    intro: "This page will describe PRL.gg's sustainability commitments and practices once they are published. None have been published so far, so no targets, policies or measurements are claimed here.",
    audience: "Procurement teams and customers who assess suppliers on environmental practice.",
    intent: "informational",
    capabilities: ["qr", "destination-edit"],
    sections: [
      {
        heading: "No Commitments Have Been Published",
        body: [
          "PRL.gg has not issued a sustainability statement, carbon figures, hosting energy details or reduction targets. This page will not imply any. Because the subject is entirely unpublished, it is kept out of search results until there is something real to report.",
        ],
      },
      {
        heading: "What A Sustainability Page Would Cover",
        body: [
          "When PRL.gg publishes its approach, this page is where you would expect to find it, in the company's own terms. Supplier questionnaires often ask about energy use, hosting arrangements and reporting, and those answers should come from PRL.gg directly.",
        ],
      },
      {
        heading: "A Product Fact Worth Knowing",
        body: [
          "One feature does relate to physical waste, and it is described here as a product fact rather than a company commitment. A PRL.gg QR code encodes the short link, not the final destination. If the destination changes, every printed code goes to the new page without reprinting.",
          "For menus, posters, packaging and signage, that can mean fewer reprints when a page moves or an offer changes. How much difference it makes depends entirely on how you use it, so no saving is claimed.",
        ],
      },
      {
        heading: "Asking About Environmental Practice",
        body: [
          "If your organisation needs sustainability information as part of a supplier review, raise it on a sales call at https://prl.gg/book-a-call/ or through the contact page, so the team can tell you what it is able to provide.",
        ],
      },
      {
        heading: "Reading Environmental Claims With Care",
        body: [
          "Sustainability is an area where vague language is common and unhelpful. When PRL.gg does publish its approach, this page will aim to be specific: what is measured, by whom and over what period. Until then, any environmental claim about PRL.gg that you see elsewhere should be checked with the company directly.",
          "The companion pages on ESG and corporate social responsibility follow the same approach and carry the same status.",
        ],
      },
      {
        heading: "What A Credible Sustainability Page Includes",
        body: [
          "For a software company, the main environmental questions concern the energy used by its hosting, the suppliers it relies on and any travel or office footprint. A credible page states what has been measured, the method used, the period covered and whether anyone independent has reviewed it. Targets, where they exist, come with a baseline year and a date, and progress is reported against them rather than restated.",
          "Equally, a good page is honest about what is not yet measured. Readers trust a short, specific statement more than a long, general one.",
        ],
        bullets: [
          "Scope: what activity the figures cover",
          "Method: how they were calculated",
          "Period: the dates they relate to",
          "Assurance: whether they were independently checked",
        ],
      },
      {
        heading: "Questions For A Supplier Review",
        body: [
          "If your procurement process includes an environmental section, send the questions to PRL.gg through the sales conversation and ask for written answers. Typical questions ask who hosts the service, whether the hosting provider publishes its own environmental data, whether PRL.gg has a policy of its own and who is responsible for it. Recording the answers and their date makes it easy to compare them with anything PRL.gg later publishes here.",
        ],
      },
      {
        heading: "Using Managed Codes Thoughtfully",
        body: [
          "If reducing print waste is one of your own goals, a few habits help. Give printed QR codes their own slug, such as one for a menu and another for a poster, so each can be redirected independently. Point them at a page you control rather than a short-lived campaign page. When an offer ends, change the destination instead of discarding the print. Scans appear in analytics, so you can see which printed items are still being used before deciding whether to reprint.",
        ],
      },
    ],
    faqs: [
      { q: "Should A Sustainability Questionnaire Go To Support Or Sales?", a: "Send it through the sales conversation, booked at https://prl.gg/book-a-call/, or the contact page. The in-app Support page is designed for help with using the product rather than supplier assessments, so a questionnaire is likely to reach the right people faster through sales." },
      { q: "Will This Page List Environmental Certifications?", a: "Only if PRL.gg publishes them. Any certification shown here in future would name the scheme, the issuing body and the date, so that it can be checked at source." },
      { q: "Can I See Whether Printed Codes Are Still Being Scanned?", a: "Yes. QR scans appear in analytics like any other source, so you can check activity before deciding to reprint." },
      { q: "Where Is PRL.gg's Service Hosted?", a: "Hosting details have not been published, including where servers are located and how they are powered. If this matters to your assessment, raise it on a sales call so the team can tell you what it is able to share." },
      { q: "Will Printed QR Codes Keep Working If My Page Moves?", a: "Yes, as long as the short link stays active. Edit the link's destination and every printed code that uses it leads to the new page, which is why a managed QR code can outlast a single campaign." },
      { q: "Does PRL.gg Have A Sustainability Policy?", a: "None has been published." },
      { q: "Is PRL.gg Carbon Neutral?", a: "No such claim has been published, so none is made here." },
      { q: "Can PRL.gg Reduce Printing Waste?", a: "Changing a link's destination updates where printed QR codes lead, which can avoid reprints. No specific saving is claimed." },
    ],
    related: ["esg", "product/qr-code-generator", "qr-codes/dynamic-vs-static-qr-codes", "contact", "about"],
    status: "needs-client-input",
    indexable: false,
  },
  {
    slug: "esg",
    category: "corporate",
    template: "company",
    title: "ESG",
    seoTitle: "PRL.gg ESG Information",
    description: "No environmental, social or governance (ESG) disclosures have been published by PRL.gg. Learn what this page is for and how to request supplier information.",
    eyebrow: "ESG",
    intro: "This page is set aside for PRL.gg's environmental, social and governance information. PRL.gg has not published any ESG commitments, policies or reports, so this page does not describe any.",
    audience: "Procurement, compliance and investment teams who evaluate suppliers against ESG criteria.",
    intent: "informational",
    capabilities: ["support", "team", "logs"],
    sections: [
      {
        heading: "The Current Position",
        body: [
          "ESG disclosures usually cover environmental impact, social responsibilities such as employment and community practice, and how a company is governed. PRL.gg has published nothing under any of those headings. This page is therefore held back from indexing, and none of those areas are summarised or estimated.",
        ],
      },
      {
        heading: "How To Treat This Gap In A Supplier Review",
        body: [
          "If an ESG questionnaire is part of your buying process, the absence of published material does not mean the answers are negative; it means they have to come from PRL.gg directly. Send the questionnaire through the sales conversation rather than relying on this page.",
          "Related pages on sustainability, corporate social responsibility and governance carry the same status and will be updated together when information is supplied.",
        ],
        bullets: [
          "Environmental: see the sustainability page",
          "Social: see the corporate social responsibility page",
          "Governance: see the corporate governance page",
        ],
      },
      {
        heading: "Product Controls That Help Your Own Governance",
        body: [
          "While PRL.gg's corporate governance is unpublished, the product gives your organisation tools for governing its own links. Team roles decide who can do what, link history shows who created and last edited each link, and workspace logs record activity. Those are product features, not statements about PRL.gg as a company.",
        ],
      },
      {
        heading: "Requesting Information",
        body: [
          "Book a call at https://prl.gg/book-a-call/ or use the contact page to request ESG information. The Trust Center gathers the security information that is documented.",
        ],
      },
      {
        heading: "What A Complete ESG Page Would Set Out",
        body: [
          "A finished version of this page would summarise PRL.gg's position under each of the three headings and point to supporting documents, with dates so that readers can judge how current the information is. It would also say who to contact for follow-up questions.",
          "None of that exists yet, and this page will not simulate it with general statements that could apply to any company.",
        ],
      },
      {
        heading: "What Buyers Should Be Able To Verify",
        body: [
          "ESG material is most useful when a reader can check it. Under the environmental heading, that means measured figures with a stated scope and period. Under social, it means policies on employment, supplier conduct and data protection that can be read in full. Under governance, it means a named legal entity, clear accountability and published policies on matters such as conflicts of interest and whistleblowing.",
          "A summary page should link to each underlying document and show when it was last reviewed. Where a company has not addressed a topic, it should say so rather than leave the reader to guess.",
        ],
      },
      {
        heading: "Questions To Send To PRL.gg",
        body: [
          "If you need ESG answers for a supplier record, group them under the three headings and send them through the sales conversation. Ask for written responses, and note who supplied each answer and when, so your record can be updated if PRL.gg later publishes formal disclosures here.",
        ],
        bullets: [
          "Which legal entity provides the service?",
          "Who hosts the service, and where is data processed?",
          "Which policies apply to staff and suppliers?",
          "Who is accountable for ESG matters?",
        ],
      },
      {
        heading: "Product Evidence For Your Own Reporting",
        body: [
          "Some organisations report on how they control the communications they publish. The Logs page records sign-ins, actions, emails and data changes, with date filters, search, export and a per-person timeline. Team activity summarises what each person has done over 7, 30 or 90 days. These records belong to your workspace and can support your own internal reviews.",
        ],
      },
    ],
    faqs: [
      { q: "How Should I Record PRL.gg In An ESG Supplier Register While Disclosures Are Missing?", a: "Record that no ESG disclosures have been published, then attach any written answers PRL.gg provides in response to your questions, with the date and the name of whoever supplied them. Review the entry when this page is updated." },
      { q: "Does PRL.gg Hold Any ESG Ratings Or Certifications?", a: "None have been published. If any are published in future, this page will name the rating or scheme, who issued it and when, so that readers can check it independently." },
      { q: "Does The Trust Center Cover ESG?", a: "No. The Trust Center collects the documented security information about links and accounts, which is related to governance but is not an ESG disclosure." },
      { q: "Can I Export Activity Records For An Internal Review?", a: "Yes. The Logs page includes date filters, search and export, alongside a per-person timeline of activity in your workspace." },
      { q: "Does The Lack Of Published ESG Information Mean PRL.gg Has No Policies?", a: "Not necessarily. It means nothing has been published, so this page cannot say either way. Ask PRL.gg directly for anything your assessment requires, and record the answer from the company itself." },
      { q: "Will The ESG, Sustainability And Governance Pages Be Updated Together?", a: "They share the same status and will be revised as PRL.gg supplies information for each area." },
      { q: "Does PRL.gg Publish An ESG Report?", a: "No ESG report has been published." },
      { q: "Can I Send PRL.gg A Supplier Questionnaire?", a: "Raise it with the sales team, who can tell you what they are able to complete." },
      { q: "Do PRL.gg's Audit Features Relate To ESG?", a: "Roles, link history and logs help you govern your own links. They say nothing about PRL.gg's corporate practice." },
    ],
    related: ["sustainability", "csr", "governance", "trust", "contact/sales"],
    status: "needs-client-input",
    indexable: false,
  },
  {
    slug: "csr",
    category: "corporate",
    template: "company",
    title: "CSR",
    seoTitle: "PRL.gg Corporate Social Responsibility",
    description: "PRL.gg has not published community or social initiatives. Find out what this corporate social responsibility page will hold and how to get in touch.",
    eyebrow: "Responsibility",
    intro: "This page will describe PRL.gg's community and social initiatives once there is something to report. No such initiatives have been published, so this page names no charities, programmes or causes.",
    audience: "Customers, partners and community organisations interested in PRL.gg's social commitments.",
    intent: "informational",
    capabilities: ["profiles", "shortening", "qr"],
    sections: [
      {
        heading: "Nothing Has Been Announced",
        body: [
          "PRL.gg has not published any donations, volunteering, discount programmes for charities or community partnerships. Listing invented initiatives would mislead the organisations most likely to read this page, so it stays empty of claims and out of search results until real information exists.",
        ],
      },
      {
        heading: "What This Page Could Include Later",
        body: [
          "If PRL.gg publishes a social responsibility programme, this page would explain what it supports, why, and how organisations can take part. Any eligibility conditions would be stated clearly and in the company's own words.",
        ],
      },
      {
        heading: "How Community Groups Use The Product Today",
        body: [
          "Community organisations can already use PRL.gg as ordinary customers. A readable short link such as PRL.gg/volunteer is easy to say aloud or print on a poster, a QR code can be added to a flyer, and a Profile can gather an organisation's links and social accounts on one page. None of this implies a special offer for charities, which has not been published.",
        ],
      },
      {
        heading: "Getting In Touch",
        body: [
          "If you represent a charity or community group and want to ask about working with PRL.gg, use the contact page or the partnership enquiries route. Commercial questions can go to sales at https://prl.gg/book-a-call/, where you can pick a time or meet straight away over Google Meet and describe what your organisation does.",
        ],
      },
      {
        heading: "Why We Keep This Page Factual",
        body: [
          "Corporate social responsibility pages are often read by the people they describe: charities, community groups and local organisations looking for support. Promising help that does not exist would waste their time, so this page sets expectations honestly and will change only when there is a real programme to describe.",
          "If PRL.gg launches such a programme, the details will be checked against the company's own announcement before they appear here, and the related pages on ESG and sustainability will be updated alongside it.",
        ],
      },
      {
        heading: "What A Good Responsibility Page Explains",
        body: [
          "When a company runs a genuine social programme, the most helpful page is a practical one. It explains what is supported and why, who is eligible, how to apply and what an organisation can expect in return. It reports what has been done, with dates, rather than only what is intended. It also says plainly when a programme is closed or paused, so that charities do not spend time on applications that cannot succeed.",
          "That is the standard this page will hold to if PRL.gg publishes such a programme.",
        ],
      },
      {
        heading: "Practical Ideas For Community Organisations",
        body: [
          "Charities and community groups use links in many of the same ways as businesses, often with less time to manage them. A few documented features are especially useful. A slug per appeal, such as one for a newsletter and one for a poster, shows which channel brought supporters to your page. Expiry dates retire event links once registration has closed. A Profile gathers your website, social accounts and current appeals in one place, and its analytics show which links people chose.",
        ],
        bullets: [
          "Readable slugs that are easy to say at an event",
          "QR codes on flyers that can be redirected later",
          "Expiry dates for registration links",
          "A Profile with your links and social icons",
        ],
      },
      {
        heading: "Questions You Can Ask Now",
        body: [
          "If you want to know whether PRL.gg can help your organisation, ask directly and describe your work. Useful questions are whether any support for non-profits is available, what would be needed to apply and who to contact. Answers will come from the team rather than from this page until a programme is published.",
        ],
      },
    ],
    faqs: [
      { q: "Can Volunteers Share Our Links Without Seeing Everything In The Workspace?", a: "Roles decide who can create, edit, disable or view links, from Owner and Admin to Manager, Member and Viewer. A group can give volunteers a role suited to what they need to do, and link history shows who changed each link." },
      { q: "Can A Charity See Which Appeal Brought Supporters?", a: "Yes. Give each appeal or channel its own slug pointing at the same page, and each one reports separately, including clicks, sources and countries." },
      { q: "Can A Community Group Retire Event Links Automatically?", a: "Yes. An expiry date disables a link once it passes, so a registration link stops working after the deadline." },
      { q: "Can A Charity Track Donations Through PRL.gg Links?", a: "PRL.gg does not process donations. A charity can, however, send supporters to its own donation page through a short link and see clicks by source, device and country, which helps show which appeals drew attention." },
      { q: "Can PRL.gg Sponsor Our Community Event?", a: "No sponsorship programme has been published. You are welcome to ask through the partnership enquiries page, but there is no documented process or criteria for such requests yet." },
      { q: "Does PRL.gg Offer Discounts To Non-Profits?", a: "No non-profit pricing has been published. Ask the sales team about your situation." },
      { q: "Does PRL.gg Support Any Charities?", a: "No charitable activity has been published." },
      { q: "Can A Community Group Use Profiles?", a: "Yes, as any customer can. Profiles support Creator, Business, Personal and Event use." },
    ],
    related: ["esg", "sustainability", "platform/profiles", "contact/partners", "contact"],
    status: "needs-client-input",
    indexable: false,
  },
  {
    slug: "governance",
    category: "corporate",
    template: "company",
    title: "Governance",
    seoTitle: "PRL.gg Corporate Governance",
    description: "Corporate governance and accountability details for PRL.gg have not been published. See what this page will cover and where security information is kept.",
    eyebrow: "Governance",
    intro: "This page is reserved for how PRL.gg is governed and held accountable. PRL.gg has not published details of its corporate structure, board, policies or oversight, so none are described.",
    audience: "Procurement, legal and compliance teams reviewing PRL.gg as a supplier.",
    intent: "informational",
    capabilities: ["team", "link-history", "logs", "https", "support"],
    sections: [
      {
        heading: "What Is Not Published",
        body: [
          "There is no published information on PRL.gg's legal entity structure, directors, board, committees, codes of conduct or internal policies. This page will not describe any of them. It is excluded from search indexing until PRL.gg supplies approved content.",
        ],
      },
      {
        heading: "Where To Look For Related Information",
        body: [
          "Some questions that arrive under the heading of governance are really about security or legal terms. Security information that has been documented is collected in the Trust Center, and the Legal Center is where the terms for using PRL.gg will be published.",
          "For anything beyond that, a direct request is the right approach.",
        ],
        bullets: [
          "Security controls on links and accounts: the Trust Center",
          "Commercial questions: https://prl.gg/book-a-call/",
          "General enquiries: the contact page",
        ],
      },
      {
        heading: "Governing Your Own Links",
        body: [
          "Separately from PRL.gg's corporate governance, the product helps your organisation stay accountable for the links it publishes. Roles control what each person can do in a workspace, every link records who created it and who last edited it, and activity logs give a history to refer back to. Links can also be disabled immediately if something is published in error.",
        ],
      },
      {
        heading: "When This Page Will Change",
        body: [
          "Governance information will be added here once PRL.gg publishes it. Until then, please do not cite this page as evidence of any particular governance arrangement.",
        ],
      },
      {
        heading: "Typical Questions This Page Will Answer",
        body: [
          "Supplier reviews commonly ask who is legally responsible for the service, how decisions are overseen, how conflicts of interest are handled and where policies can be read. Those questions deserve precise answers from PRL.gg itself, which is why this page currently leaves them open rather than offering general statements.",
          "If your review has a deadline, mention it when you get in touch so the team can respond in good time.",
        ],
      },
      {
        heading: "What A Good Governance Page Lets A Buyer Verify",
        body: [
          "A governance page earns its place when it lets a buyer confirm facts rather than accept assurances. At a minimum, it should name the legal entity that provides the service and where it is registered. It should explain who is accountable for the company's decisions and how they are overseen. It should link to the policies that matter to customers, such as acceptable use, data protection and how security concerns are reported, and say when each was last reviewed.",
          "Good pages are also explicit about change: how customers are told when terms or policies are updated, and where earlier versions can be found.",
        ],
        bullets: [
          "The legal entity and its registration",
          "Who is accountable, and how they are overseen",
          "Policies customers can read in full",
          "How changes to terms and policies are communicated",
        ],
      },
      {
        heading: "Questions To Raise With PRL.gg",
        body: [
          "Until this page is complete, put governance questions to PRL.gg in writing through the sales conversation or the contact page. Ask which entity you would contract with, which policies apply to your use and how you will be told about changes. Keep the answers with your supplier record, noting who provided them and when.",
        ],
      },
      {
        heading: "Controls Your Organisation Can Use Today",
        body: [
          "For your own oversight, the product offers more than roles and history. The Logs page records sign-ins, actions, emails and data changes with export and a per-person timeline. Owners and admins can see the devices each person is signed in on and sign them out. Anyone given a temporary password must choose their own at first sign-in. Every link is served over HTTPS, with its rules applied before the visitor reaches the destination.",
        ],
      },
    ],
    faqs: [
      { q: "Can We Restrict Who Is Able To Disable Or Edit Links?", a: "Yes. Roles in Roles & access decide who can create, edit, disable or view links. Owner, Admin, Manager, Member and Viewer roles let an organisation match permissions to responsibility, and link history records every change made." },
      { q: "Where Are PRL.gg's Policies On Acceptable Use And Data Published?", a: "The Legal Center is where the terms for using PRL.gg will be published. For any policy you cannot find there, ask the team in writing through the contact page or a sales call, and keep the reply with your supplier record." },
      { q: "Can An Admin Sign A Colleague Out Of Their Devices?", a: "Yes. Owners and admins can see the devices a person is signed in on and sign them out." },
      { q: "Which Legal Entity Provides PRL.gg?", a: "The legal entity behind PRL.gg has not been published on the pages this site draws from. Ask the sales team for the details your contract or supplier record needs, and check the legal pages for the terms of use." },
      { q: "Can I Switch Off A Link Published In Error?", a: "Yes. A link can be disabled immediately, and its status then shows as Disabled in the links list, so anyone in the workspace can see that it has been taken out of use." },
      { q: "Who Sits On PRL.gg's Board?", a: "Board information has not been published." },
      { q: "Does PRL.gg Have A Code Of Conduct?", a: "No code of conduct has been published." },
      { q: "How Can My Team Audit Changes To Our Links?", a: "Link history shows who created and last edited each link, and workspace logs record activity." },
    ],
    related: ["trust", "trust/security", "esg", "product/team-link-management", "contact"],
    status: "needs-client-input",
    indexable: false,
  },
];

export default pages;
