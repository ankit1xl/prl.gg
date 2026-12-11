import type { PageEntry } from "../types";

const pages: PageEntry[] = [
  {
    slug: "use-cases/marketers",
    category: "use-cases",
    template: "use-case",
    title: "Marketers",
    seoTitle: "Link Tracking And Attribution For Marketers",
    description: "Give every channel its own short link, tag it with UTM parameters and read clicks, sources and countries per link and per campaign in PRL.gg.",
    eyebrow: "Marketers",
    intro: "Marketing teams rarely lack links. They lack a reliable way to know which link did the work. PRL.gg gives each channel its own short, tagged link and reports on all of them in one place.",
    audience: "Campaign, growth and performance marketers who need clean attribution across many channels.",
    intent: "commercial",
    capabilities: ["shortening", "multi-slugs", "utm", "campaigns", "analytics", "issues", "destination-edit"],
    sections: [
      {
        heading: "The Attribution Problem Marketers Actually Have",
        body: [
          "A single campaign usually lives in a dozen places at once: a paid social post, a newsletter, a partner mention, a printed flyer. When all of them point to the same long URL, the analytics tool sees a lump of traffic and very little about where it came from.",
          "Hand-built UTM strings help, but they are easy to mistype and awkward to share. A typo in utm_source quietly splits one channel into two rows in a report, and nobody notices until the month-end review.",
        ],
      },
      {
        heading: "One Destination, One Link Per Channel",
        body: [
          "In PRL.gg, many slugs can point at the same destination. A spring campaign could use PRL.gg/spring-ig, PRL.gg/spring-mail and PRL.gg/spring-qr, each carrying its own UTM tags, so each channel reports separately while the landing page stays the same.",
          "The Create link flow has a UTM Tracking step where you can switch from one link to a link for each place. Saved places in the UTM library keep each source's usual medium and terms, so the tagging is consistent from one campaign to the next.",
        ],
        bullets: [
          "utm_source, utm_medium, utm_campaign, utm_term and utm_content on any link",
          "A source check that warns when the chosen source does not match the URL",
          "Links grouped into a campaign and read as one number",
        ],
      },
      {
        heading: "Reading Results Without Exporting Spreadsheets",
        body: [
          "Each link reports total clicks, unique visitors, a click timeline, traffic sources, referrers, devices, browsers and countries. The same view is available at campaign level, so you can see the whole push and then drill into the channel that carried it.",
          "The Overview Performance chart compares any period with the previous span or the same months last year. That makes it straightforward to tell a genuinely strong week from an ordinary seasonal rise.",
        ],
      },
      {
        heading: "Catching Mistakes Before They Distort The Data",
        body: [
          "If a link tagged for Instagram is mostly being clicked from LinkedIn, PRL.gg raises an issue on the Issues page and in the Links list. You can create a dedicated link for the real source or mark the traffic as expected.",
          "When a landing page changes mid-campaign, the destination can be edited without touching the short links already in market, so posts, emails and printed codes keep working.",
        ],
        note: "A recommended starting point: one campaign per launch, one saved place per channel, and a short naming pattern for slugs that everyone on the team follows.",
      },
      {
        heading: "Worked Example: A Seasonal Campaign Across Four Channels",
        body: [
          "Example scenario: a marketing team plans an autumn sale with a paid Instagram post, a newsletter feature, a partner blog mention and a printed in-store card. They create one campaign, then use the link-for-each-place option to produce PRL.gg/autumn-ig, PRL.gg/autumn-mail, PRL.gg/autumn-partner and PRL.gg/autumn-qr, all pointing at the same sale page.",
          "After the first week, the campaign view shows the total, and each link shows its own share. Illustrative figures only: if the newsletter link carried most unique visitors while the printed card produced a slow but steady stream of scans, the team might move budget towards email and keep the card in store rather than reprinting a larger run.",
        ],
        bullets: [
          "Compare unique visitors, not only clicks, when judging channel quality",
          "Use the click timeline to see whether a channel peaks once or keeps working",
          "Check countries before crediting a channel with traffic from an unexpected market",
        ],
      },
      {
        heading: "How Each Role On A Marketing Team Uses It",
        body: [
          "Responsibilities tend to split naturally. The person who owns tagging keeps saved places tidy; campaign managers build links inside the campaign; analysts read the reports. PRL.gg roles let a team match that split rather than giving everyone the same rights.",
        ],
        steps: [
          { title: "Marketing Lead", body: "Agrees the slug pattern and campaign names, and reviews the campaign total against the previous period." },
          { title: "Campaign Manager", body: "Creates the channel links, chooses saved places and tests each destination before anything is published." },
          { title: "Analyst", body: "Reads per-link sources, devices and countries, and resolves anything raised on the Issues page." },
          { title: "Viewer", body: "Stakeholders who only need to follow results can read without being able to change live links." },
        ],
      },
    ],
    faqs: [
      { q: "How Should We Name Slugs Across Campaigns?", a: "Pick one pattern and keep to it, such as campaign word first and channel second, for example PRL.gg/autumn-ig. Consistent names make the Links list easy to search and filter." },
      { q: "Can We Compare This Campaign With Last Year's?", a: "Yes. The Overview Performance chart compares any range with the previous span or the same months last year, which helps separate seasonal rises from genuine improvement." },
      { q: "Do I Need To Write UTM Strings By Hand?", a: "No. The UTM Tracking step builds the tagged URL as you choose a source, medium and campaign, and saved places fill in the usual values for each source." },
      { q: "Can I See A Campaign As A Whole And Per Channel?", a: "Yes. Links grouped into a campaign report together, and each link inside it still has its own clicks, sources and countries." },
      { q: "What Happens If Someone Tags A Link With The Wrong Source?", a: "The source check warns before saving when the chosen source does not match the URL, and the Issues page flags links whose clicks mostly come from a different site." },
      { q: "Does PRL.gg Replace My Web Analytics Tool?", a: "It reports on the click itself. UTM tags travel to the destination, so your existing site analytics can attribute the visit as well." },
    ],
    related: ["product/utm-tracking", "product/campaign-management", "utm/multi-channel-campaign-tracking", "guides/create-links-for-several-sources", "platform/issues"],
    status: "verified",
  },
  {
    slug: "use-cases/businesses",
    category: "use-cases",
    template: "use-case",
    title: "Businesses",
    seoTitle: "Professional Branded Short Links For Businesses",
    description: "Readable short links for sales, service and marketing work, with editable destinations, team roles and link history so every shared link stays accurate.",
    eyebrow: "Businesses",
    intro: "Every business shares links all day: price lists, booking pages, proposals, policies. PRL.gg turns those into short, readable links that the whole team can manage and correct without reissuing them.",
    audience: "Established businesses whose staff share links with customers across sales, service and marketing.",
    intent: "commercial",
    capabilities: ["shortening", "custom-slugs", "branded-links", "destination-edit", "team", "link-history", "link-status", "disable", "expiry"],
    sections: [
      {
        heading: "Why Everyday Links Deserve Attention",
        body: [
          "Most of a company's links are not campaign links. They are the menu sent in a reply, the onboarding guide pasted into a chat, the terms page linked in a quote. They are shared by many people, and they break quietly when a website is reorganised.",
          "A long, unreadable URL also asks the recipient to trust something they cannot inspect. A short link with a meaningful slug, such as PRL.gg/proposal, tells them what they are about to open.",
        ],
      },
      {
        heading: "A Recommended Setup For A Business Team",
        body: [
          "Start with the links that are shared most often and give each a stable, descriptive slug. Because the destination can be changed later, those slugs can stay in email signatures, templates and printed materials for years.",
          "Then decide who may do what. PRL.gg roles run from Owner and Admin through Manager and Member to Viewer, so a team can let staff create links while keeping edits to shared, long-lived links with a smaller group.",
        ],
        steps: [
          { title: "List The Recurring Links", body: "Collect the pages staff send most: pricing, booking, support and policy pages." },
          { title: "Assign Clear Slugs", body: "Choose short words people can read aloud and recognise in a message." },
          { title: "Set Roles", body: "Give creation rights broadly and editing rights for key links narrowly." },
        ],
      },
      {
        heading: "Accountability Built In",
        body: [
          "Every link keeps a history of who changed what, when, and what it was before. If a booking link suddenly points somewhere unexpected, the change can be traced and reversed rather than guessed at.",
          "The Links list shows each link's state at a glance, whether Active, Expired, Protected or Disabled, and who created and last edited it. That is often enough to answer a colleague's question without a meeting.",
        ],
      },
      {
        heading: "When A Link Must Change Or Stop",
        body: [
          "When a page moves, edit the destination and every copy of the link already in circulation follows. When an offer ends or a document is withdrawn, a link can be switched off instantly or given an expiry date in advance.",
        ],
      },
      {
        heading: "Worked Example: A Services Firm Tidies Its Shared Links",
        body: [
          "Example scenario: a regional accountancy practice finds that staff are sending clients a mix of old booking pages, outdated fee schedules and documents saved in personal drives. The office manager gathers the ten most-sent pages and gives each a plain slug such as PRL.gg/book-review, PRL.gg/fees and PRL.gg/onboarding.",
          "Those slugs go into email signatures, reply templates and the printed welcome pack. When the practice later moves its booking system, the office manager edits one destination and every signature, template and printed pack keeps working. Link history records the change, so a partner who asks why the booking page looks different can see who changed it and when.",
        ],
      },
      {
        heading: "A Short Checklist And Common Mistakes",
        body: [
          "Most of the value comes from a few habits applied consistently. The mistakes below are the ones that tend to undo a tidy setup within a few months.",
        ],
        bullets: [
          "Do test each destination before a link goes into a template or signature",
          "Do review links with no clicks yet; they may point at pages nobody needs",
          "Avoid slugs tied to a date or person when the link is meant to last",
          "Avoid giving everyone edit rights on long-lived, widely shared links",
          "Set an expiry date on links for offers or documents that have a natural end",
        ],
        note: "Check the Links list monthly using the 30-day view: it shows clicks, visitors, links with no clicks yet and links ending soon in one row.",
      },
    ],
    faqs: [
      { q: "Can Staff Create Links From Their Browser?", a: "PRL.gg offers a browser extension, available from the Get the Extension download, which is configured for your PRL.gg server. Which browsers it supports is not published, so check with PRL.gg for your team's setup." },
      { q: "What Happens If A Member Of Staff Leaves?", a: "Their links stay in the workspace with a record of who created and last edited them. Owners and admins can see the devices a person is signed in on and sign them out." },
      { q: "Can Links Carry Our Brand Name?", a: "PRL.gg links use the PRL.gg domain with a slug you choose, so branding comes from the slug, for example PRL.gg/offer." },
      { q: "Who Can Edit A Link Once It Is Shared?", a: "That depends on the roles you assign. Owners, Admins and Managers can be trusted with edits while Members create their own links and Viewers only read." },
      { q: "How Do We Know Who Changed A Link?", a: "Each link's History records the person, the time and the previous value of every change." },
      { q: "Can We See Which Shared Links Are Still Being Used?", a: "Yes. The Links list shows clicks and unique visitors per link, and its at-a-glance row highlights links with no clicks yet and links ending soon over 7, 30 or 90 days." },
    ],
    related: ["product/destination-management", "product/team-link-management", "url-shortening/branded-short-links", "platform/link-history", "slugs/slug-naming-conventions"],
    status: "verified",
  },
  {
    slug: "use-cases/agencies",
    category: "use-cases",
    template: "use-case",
    title: "Agencies",
    seoTitle: "Short Links And Campaign Tracking For Agencies",
    description: "Run links for several clients with separate campaigns, consistent UTM places, bulk upload and clear per-campaign analytics that are easy to report back.",
    eyebrow: "Agencies",
    intro: "Agencies manage links on behalf of other people, often for several clients at once. PRL.gg helps keep each client's work in its own campaigns, tagged consistently and reportable without rebuilding numbers by hand.",
    audience: "Marketing, social and performance agencies running link-heavy work for multiple clients.",
    intent: "commercial",
    capabilities: ["campaigns", "utm", "bulk", "analytics", "team", "workspaces", "link-history"],
    sections: [
      {
        heading: "What Makes Agency Link Work Different",
        body: [
          "An in-house team owns one brand's naming habits. An agency juggles several, each with its own campaign calendar, its own preferred sources and its own expectations for reporting. Mixing them in one undifferentiated list is how links end up mislabelled.",
          "Staff also rotate between accounts. Whoever picks up a client mid-quarter needs to see what exists, who made it and how it has performed, without asking the previous account manager.",
        ],
      },
      {
        heading: "Separating Clients With Campaigns",
        body: [
          "The practical unit of separation in PRL.gg is the campaign. Giving each client initiative its own campaign means its links read as one number, its utm_campaign label stays consistent, and it can be archived when the work ends without deleting any links.",
          "Links belong to a workspace, and the Mine / Workspace switch lets each account manager focus on their own links or see the whole team's. Agencies that need stricter separation between clients should confirm the right workspace arrangement with PRL.gg before onboarding.",
        ],
      },
      {
        heading: "Consistent Tagging Across Many Accounts",
        body: [
          "Saved places in the UTM library hold each source's usual medium, spots and terms, and can be imported from Excel or CSV. Building them once means a junior colleague creating links for a new client produces the same tagging as a senior one.",
          "For large launches, bulk upload creates many short links, slugs, UTM sets and QR codes from a single file. Rows whose source does not match their URL are flagged as warnings and listed in a downloadable file for review.",
        ],
        bullets: [
          "One campaign per client initiative",
          "Shared saved places for consistent sources and mediums",
          "Bulk upload for launches with many channel links",
          "Roles that limit who can edit live client links",
        ],
      },
      {
        heading: "Handing Work Between People",
        body: [
          "Team activity shows each person's links made and edited, QR codes, campaigns and issues handled over 7, 30 or 90 days. Combined with link history, it gives an account lead a clear picture of what happened on a client's links while they were away.",
        ],
      },
      {
        heading: "Recommended Onboarding For A New Client",
        body: [
          "A repeatable onboarding routine matters more for an agency than for an in-house team, because it is run many times by different people. The steps below keep each new account consistent from the first link.",
        ],
        steps: [
          { title: "Agree Naming", body: "Settle a campaign naming pattern and a slug prefix for the client, so their links are easy to find with search." },
          { title: "Prepare Saved Places", body: "Add or import the client's usual sources and mediums to the UTM library before anyone builds a link." },
          { title: "Create The First Campaign", body: "Group the opening initiative's links under one campaign and set a default coupon code if the client uses one." },
          { title: "Bulk Upload Channel Links", body: "Use the sample file and column guide to create links, UTM sets and QR codes in one pass, then review any warnings." },
          { title: "Set Access", body: "Decide who may edit live client links and who should only view them, and confirm any external access with PRL.gg." },
        ],
      },
      {
        heading: "Worked Example: A Monthly Client Review",
        body: [
          "Example scenario: an agency runs a spring promotion for a furniture retailer across social, email and printed catalogues. At the monthly review, the account lead opens the campaign, sets the date range to the month and compares it with the previous span.",
          "With illustrative numbers, the campaign might show steady growth overall while the catalogue QR links lag behind. Drilling into those links shows most scans arriving from one country and at weekends, which gives the account lead something concrete to discuss with the client rather than a single total. Any source mismatches flagged on the Issues page are resolved before the numbers are shared.",
        ],
      },
    ],
    faqs: [
      { q: "Can We Keep Each Client's UTM Values Separate?", a: "Saved places can be named and organised per source, and campaigns carry their own utm_campaign label. A clear naming pattern per client keeps values from mixing." },
      { q: "How Do We Check A Colleague's Work On A Client Account?", a: "Link history shows who changed what and the previous value, and team activity summarises each person's links made and edited, QR codes, campaigns and issues handled." },
      { q: "Can Each Client Have Its Own Space?", a: "Campaigns are the documented way to group a client's links. Arrangements for separate workspaces per client should be confirmed with PRL.gg, for example via a booked call." },
      { q: "Can We Give Clients Read-Only Access?", a: "PRL.gg has a Viewer role for people who should see links without changing them. Whether that suits external clients is worth discussing with PRL.gg for your setup." },
      { q: "How Do We Report A Client's Results?", a: "Open the client's campaign to read clicks, unique visitors, sources and countries for the period you choose, then drill into individual links where needed." },
      { q: "What Happens To Links When A Client Engagement Ends?", a: "You can archive the campaign to hide it. If a campaign is deleted, its links remain and become 'No campaign'." },
    ],
    related: ["product/campaign-management", "use-cases/client-campaign-reporting", "utm/utm-library", "product/bulk-link-creation", "guides/invite-your-team"],
    status: "needs-client-input",
  },
  {
    slug: "use-cases/creators",
    category: "use-cases",
    template: "use-case",
    title: "Creators",
    seoTitle: "Short Links And Link-In-Bio Pages For Creators",
    description: "Clean, memorable links for videos, posts and bios, a profile page for all of them, and analytics that show which platform your audience really comes from.",
    eyebrow: "Creators",
    intro: "Creators share the same few links across many platforms, each with its own rules about where a link can go. PRL.gg keeps those links short, memorable and measurable, and gathers them on a profile page.",
    audience: "Independent creators, writers, streamers and artists who publish across several social and content platforms.",
    intent: "commercial",
    capabilities: ["shortening", "custom-slugs", "profiles", "analytics", "multi-slugs", "destination-edit"],
    sections: [
      {
        heading: "The Creator's Link Problem",
        body: [
          "A creator might mention a shop, a newsletter and a sponsor in the same week, on four platforms, each of which treats links differently. Some allow one link in a bio, some show links in descriptions, and some only allow links to be spoken or shown on screen.",
          "That makes two things important: links people can remember and type, and a way to tell which platform actually sent the visit.",
        ],
      },
      {
        heading: "Links You Can Say Out Loud",
        body: [
          "A custom slug such as PRL.gg/yourname or PRL.gg/merch is easy to say in a video and easy to type from a screen. If the destination changes, for example when you move shops, the slug you have been repeating stays valid.",
          "Pointing several slugs at the same page lets you separate audiences without changing the destination. A newsletter sign-up could have one slug for video descriptions and another for podcast mentions.",
        ],
      },
      {
        heading: "A Profile Page For Everything Else",
        body: [
          "Profiles are PRL.gg's link-in-bio pages. The Creator template brings together links, social icons, blocks and a cover photo, with a live mobile and desktop preview while you design it. Social icons cover platforms such as Twitch, Discord, Substack, Bluesky and Behance.",
          "Profile analytics show visits, unique visitors, clicks per link and per social icon, plus countries, devices and browsers, so you can see which links your audience actually uses.",
        ],
        bullets: [
          "10 web fonts, header layouts and photo sizes",
          "Link thumbnails and social icon styles",
          "Clicks per link and per social icon",
        ],
      },
      {
        heading: "A Simple Setup To Start With",
        body: [
          "Begin with one profile page for your bio, one personal slug that points to it, and a separate slug for each recurring promotion. Review the analytics weekly and retire links that no longer earn a place on the page.",
        ],
      },
      {
        heading: "Worked Example: One Video, Three Platforms",
        body: [
          "Example scenario: a cooking creator releases a recipe video and promotes it on a video platform, in an Instagram story and in a short-form clip. Rather than one shared link, they make PRL.gg/stew-yt, PRL.gg/stew-story and PRL.gg/stew-short, all pointing at the written recipe.",
          "A few days later, the link details show which version sent the most unique visitors and when clicks peaked. Illustrative only: if the story link drew a sharp burst on the first evening while the video description link kept producing clicks all week, the creator learns that stories suit launch-day reminders and descriptions suit long-term traffic.",
        ],
        bullets: [
          "Unique visitors show how many different people clicked, not only how often",
          "The clicks heatmap shows which days and times your audience acts",
          "Profile analytics show which links and social icons get used on your page",
        ],
      },
      {
        heading: "Mistakes Creators Commonly Make With Links",
        body: [
          "Most link problems for creators come from reusing one link for everything, or from links that quietly stop working in older posts. A few habits prevent both.",
        ],
        steps: [
          { title: "Separate The Platforms", body: "Give each platform its own slug so you can see where your audience really comes from." },
          { title: "Keep Evergreen Links Evergreen", body: "Use a stable slug for your main shop or newsletter and change its destination rather than replacing the link." },
          { title: "End Time-Limited Links", body: "Set an expiry on giveaway or limited-offer links so old posts do not lead to finished promotions." },
          { title: "Check The Daily Summary", body: "The daily notification names your busiest link, which is a quick way to notice when an old post comes back to life." },
        ],
      },
    ],
    faqs: [
      { q: "What Should Go On My Profile Page Versus A Separate Link?", a: "Your profile page suits the links you want visible all the time, such as your shop, newsletter and latest video. A separate short link suits a single post or promotion, because it reports on that placement alone and can expire when the promotion ends." },
      { q: "Will My Links Still Work In Videos From Years Ago?", a: "Yes, as long as the link stays active. If the page it points to moves, edit the destination and older videos, captions and descriptions follow without any re-upload." },
      { q: "Can I Share A Link Straight To My Socials?", a: "Yes, as a one-tap copy or share to WhatsApp, Facebook, Instagram, LinkedIn, email and SMS. PRL.gg does not post on your behalf or connect to your accounts." },
      { q: "Can I Use My Name As A Slug?", a: "You can choose any available slug, so a short version of your name is a natural choice for your main link." },
      { q: "Does The Profile Page Show Analytics?", a: "Yes. Profile analytics report visits, unique visitors, clicks per link and per social icon, and countries, devices and browsers." },
      { q: "What If I Change Where My Shop Link Goes?", a: "Edit the destination. The slug you have shared in videos, posts and bios keeps working and now leads to the new page." },
      { q: "Can I Tell Which Platform My Visitors Came From?", a: "Each short link reports traffic sources and referrers. Giving each platform its own slug, or tagging links with UTM parameters, makes the split clearer still." },
      { q: "Can I Share A Link Straight To A Social App?", a: "Yes. One tap copies or shares a link to WhatsApp, Facebook, Instagram, LinkedIn, email or SMS, ready to paste into a post or message." },
    ],
    related: ["platform/profiles", "profiles/creator-profile-pages", "slugs/personal-name-slugs", "use-cases/youtube-creators", "guides/create-a-profile-page"],
    status: "verified",
  },
  {
    slug: "use-cases/developers",
    category: "use-cases",
    template: "use-case",
    title: "Developers",
    seoTitle: "Short Links For Developers: Today And The API Direction",
    description: "How developers can use PRL.gg links today in apps and docs, with editable destinations, UTM tags, bulk upload and SVG QR codes, plus the stated API direction.",
    eyebrow: "Developers",
    intro: "PRL.gg does not yet publish a programmatic interface, but developers can already use it to keep links in apps, documentation and products editable and measurable. This page separates what works today from the stated direction.",
    audience: "Developers and technical product teams who place links in applications, websites and documentation.",
    intent: "informational",
    capabilities: ["shortening", "destination-edit", "utm", "bulk", "qr", "https", "link-history", "api-future"],
    sections: [
      {
        heading: "Why Developers Care About Links",
        body: [
          "A URL compiled into an app release or printed in a README is hard to change. If the target page moves, the fix is a new release, a documentation update, or a broken experience for anyone running the old version.",
          "Placing a PRL.gg short link there instead moves that decision out of the codebase. The link stays fixed while the destination can be changed from the dashboard.",
        ],
      },
      {
        heading: "What You Can Do Today",
        body: ["These workflows use only current, documented functionality and need no integration work."],
        bullets: [
          "Use short links in apps, onboarding screens and docs, then edit destinations without shipping a release",
          "Tag in-product links with UTM parameters so product traffic is distinguishable on the destination site",
          "Create many links at once by uploading a CSV or Excel file, using the sample file and column guide",
          "Download QR codes as SVG for crisp rendering on websites, packaging and documentation",
          "Rely on HTTPS for every hop, with link-level rules applied before the redirect",
        ],
      },
      {
        heading: "A Sensible Pattern For Product Teams",
        body: [
          "Treat short links like configuration. Keep a list of the slugs your product references, owned by a named person, and use link history to see when a destination was changed and by whom.",
          "When you need hundreds of links, generate the rows in a spreadsheet or script and import them through bulk upload. Recent uploads keeps a record of each file and the result of every row, which is useful when reconciling with your own list.",
        ],
      },
      {
        heading: "The API Direction",
        body: [
          "PRL.gg states that it is designed with future API integrations in mind, so that links could eventually be created and reported on programmatically from applications, websites, automation systems and marketing platforms.",
          "No public API, SDK or webhook is documented as available today, and none should be assumed. If programmatic access matters to your project, register your interest and describe the workflow you need.",
        ],
        note: "Details such as availability, authentication and limits have not been published. This page will be updated when PRL.gg announces them.",
      },
      {
        heading: "Recommended Setup For A Product Or Documentation Team",
        body: [
          "Until a public API exists, the practical goal is to stop hard-coding destination URLs that may change. Routing them through PRL.gg short links moves the decision about where a link goes out of the release cycle and into a place the team can edit.",
        ],
        steps: [
          { title: "Inventory Outbound Links", body: "List the URLs your app, emails, error messages and documentation point to, especially those owned by other teams or vendors." },
          { title: "Create Stable Slugs", body: "Give each one a descriptive short link, such as PRL.gg/app-help-billing, and use that in code and docs instead of the raw URL." },
          { title: "Bulk Upload Large Sets", body: "Where there are many links, prepare a CSV or Excel file and create them in one pass, then review any warnings in the upload history." },
          { title: "Restrict Edit Rights", body: "Give edit access to the people accountable for destinations, so a link baked into a shipped release cannot be changed casually." },
          { title: "Watch Link Health", body: "Use the health scan and the Links list to spot broken destinations before users report them." },
        ],
      },
      {
        heading: "Worked Example: Help Links Inside A Mobile App",
        body: [
          "Example scenario: a mobile app shows a help link on its billing screen. Originally the link pointed directly at a help-centre article, and when the help centre was restructured the old URL broke for everyone on older app versions until they updated.",
          "With a PRL.gg short link in the app instead, the support team edits the destination the day the article moves, and every installed version follows. The link's history records the change, and its analytics show clicks over time, which also gives product managers a rough signal of how often users reach for help on that screen. These are clicks on the link, not in-app events, so they complement rather than replace product analytics.",
        ],
        note: "Treat anything about endpoints, SDKs or webhooks as unconfirmed. Register interest and confirm the current position with PRL.gg before planning work around programmatic access.",
      },
    ],
    faqs: [
      { q: "Can I Generate Many Links Without An API?", a: "Yes. Bulk upload creates many short links, slugs, campaigns, UTM sets and QR codes from a CSV or Excel file. Upload history shows how many rows were created, skipped or failed." },
      { q: "Will A Destination Change Break Cached Links In My App?", a: "No. The app keeps the same short link and PRL.gg resolves it to the current destination at the moment someone opens it." },
      { q: "Is There A PRL.gg API I Can Use Now?", a: "No public API is documented as available. PRL.gg describes programmatic access as a future direction." },
      { q: "How Can I Create Many Links Without An API?", a: "Use bulk upload with a CSV or Excel file. You can generate the file from your own tooling and import it in one pass." },
      { q: "Which QR Format Suits A Website?", a: "SVG scales without loss, which makes it a good fit for responsive pages and high-resolution screens." },
      { q: "How Do I Ask About API Access?", a: "Use the register interest page or book a call at https://prl.gg/book-a-call/ to describe what you would build." },
    ],
    related: ["developers/api-roadmap", "developers/avoid-hardcoded-urls", "developers/link-creation-at-scale-today", "developers/register-api-interest", "product/bulk-link-creation"],
    status: "needs-client-input",
  },
  {
    slug: "use-cases/small-businesses",
    category: "use-cases",
    template: "use-case",
    title: "Small Businesses",
    seoTitle: "Simple Link Management For Small Businesses",
    description: "Short links, QR codes and plain-language analytics for small businesses without a marketing team, so you can share, update and measure links in minutes.",
    eyebrow: "Small Business",
    intro: "Small businesses often have one person handling the website, the social accounts and the shop counter. PRL.gg keeps link work quick: a short link, a QR code and a clear view of who clicked, without a marketing department.",
    audience: "Owners and small teams of shops, cafés, studios, trades and local services.",
    intent: "commercial",
    capabilities: ["shortening", "qr", "analytics", "destination-edit", "sharing", "expiry", "notifications"],
    sections: [
      {
        heading: "Limited Time, Many Places To Share",
        body: [
          "A small business might post an offer on social media, print it on a counter card and send it to regular customers by text, all in one afternoon. Building separate tracking for each is rarely realistic.",
          "What helps is a short link that takes seconds to make, works everywhere, and can be fixed later without reprinting or reposting.",
        ],
      },
      {
        heading: "Make It Once, Use It Everywhere",
        body: [
          "Paste the destination, choose a slug such as PRL.gg/offer, and PRL.gg creates the link with a download-ready QR code alongside it. One tap copies or shares the link to WhatsApp, Facebook, Instagram, LinkedIn, email or SMS.",
          "The QR code encodes the short link, so if the offer page moves, edit the destination and every printed card follows. There is nothing to reprint.",
        ],
      },
      {
        heading: "Numbers You Can Read In A Minute",
        body: [
          "Analytics show total clicks, unique visitors, countries, devices and where traffic came from, with QR scans appearing as their own source. A daily notification summarises clicks across your links and names the busiest one, which is often all the reporting a small business needs.",
        ],
      },
      {
        heading: "A Recommended Routine",
        body: ["Keep it light. The routine below takes a few minutes per offer and gives you a record you can compare next season."],
        steps: [
          { title: "Create One Link Per Offer", body: "Use a slug customers can read, such as PRL.gg/spring." },
          { title: "Download The QR Code", body: "Print it on cards, windows or receipts." },
          { title: "Set An Expiry Date", body: "Let the link switch off automatically when the offer ends." },
          { title: "Check The Daily Summary", body: "See which offer drew interest and from where." },
        ],
      },
      {
        heading: "Worked Example: A Café With A Counter, A Website And An Instagram Account",
        body: [
          "Example scenario: an independent café wants more people to order its seasonal hampers online. The owner makes PRL.gg/hampers and two channel versions, PRL.gg/hampers-ig for Instagram and PRL.gg/hampers-qr for a card by the till. The QR code is downloaded as a PNG for the card and as an SVG for a window poster.",
          "At the end of the week, the owner opens the Links list. Illustrative figures only: if the till card shows more unique visitors than the Instagram link, it suggests regulars respond to a prompt at the counter, and the poster might be worth moving somewhere more visible. When hampers sell out, the owner switches the destination to a waiting-list page, and the printed card keeps working.",
        ],
      },
      {
        heading: "Mistakes That Cost Small Businesses Time",
        body: [
          "Without a marketing team, it is easy to fall into habits that create extra work later. Each of these has a simple fix.",
        ],
        bullets: [
          "Printing a long website address that changes when the site is rebuilt; print a short link or QR code instead",
          "Using one link for every channel, then guessing where customers came from",
          "Leaving finished offers live; set an expiry date when you create the link",
          "Making new links for the same page each time; reuse a memorable slug and edit its destination",
          "Never checking results; the daily notification gives a one-line summary without logging in to look",
        ],
        note: "If someone else helps with the shop or the socials, invite them as a Member so they can make links without being able to change your long-lived ones.",
      },
    ],
    faqs: [
      { q: "How Often Should I Look At My Links?", a: "A short weekly look is enough for most small businesses. The daily notification already names your busiest link, and the Links list's 7-day view shows clicks, visitors and any links ending soon in a single row." },
      { q: "Can I Stop A Link If I Made A Mistake?", a: "Yes. Any link can be switched off instantly, or its destination corrected, and the link's history records what changed and when so nothing is lost." },
      { q: "Can I Put A QR Code On My Shop Window Or Menu?", a: "Yes. Every short link has a download-ready QR code in PNG, SVG or a branded frame, and scans appear in analytics like any other source." },
      { q: "What If My Website Address Changes?", a: "Edit the link's destination. The short link and any printed QR codes stay the same, so you do not need to reprint menus, cards or signs." },
      { q: "Do I Need Technical Knowledge To Use PRL.gg?", a: "No. Creating a link means pasting a URL, choosing a slug and saving. Tracking and protection are optional extra steps." },
      { q: "Can I Reuse A Printed QR Code For A New Offer?", a: "Yes. Change the destination of the short link and the existing printed code now leads to the new page." },
      { q: "What Happens When An Offer Link Expires?", a: "PRL.gg disables it automatically at the date and time you set. You can extend or reactivate it later without issuing a new link." },
      { q: "Can I Colour The QR Code To Match My Shop?", a: "Yes. QR colours can be set, and the designs PRL.gg offers are scan-tested first. A branded frame is also available alongside PNG and SVG downloads." },
      { q: "Will Scans From A Printed Card Show Up Separately?", a: "QR scans appear in analytics like any other source. For example, a café could give its window poster and its table cards separate links to compare the two." },
    ],
    related: ["product/qr-code-generator", "guides/create-your-first-short-link", "product/link-expiration", "platform/notifications", "product/link-sharing"],
    status: "verified",
  },
  {
    slug: "use-cases/social-media-marketing",
    category: "use-cases",
    template: "use-case",
    title: "Social Media Marketing",
    seoTitle: "Per-Platform Short Links For Social Media Marketing",
    description: "Create a separate short link for each social platform, tag it consistently and see which network really drives clicks, visitors and countries.",
    eyebrow: "Social Media",
    intro: "Social traffic is notoriously hard to attribute. In-app browsers strip context, and the same post is often reshared elsewhere. Giving every platform its own PRL.gg link puts the evidence back in your hands.",
    audience: "Social media managers and content teams publishing across several networks.",
    intent: "commercial",
    capabilities: ["multi-slugs", "utm", "analytics", "issues", "sharing", "campaigns"],
    sections: [
      {
        heading: "Why Social Links Lose Their Attribution",
        body: [
          "Many social apps open links inside their own browser, and some pass little or no referrer information to the destination. A visit that clearly came from a story can arrive in site analytics looking like direct traffic.",
          "Reposting compounds the problem. A link written for one network gets copied into another, and without a distinct link per platform there is no reliable way to separate the two audiences afterwards.",
        ],
      },
      {
        heading: "Recommended Setup: One Slug Per Platform",
        body: [
          "Point several slugs at the same landing page, one for each network you use, and tag each with its own utm_source. A hypothetical autumn collection might use PRL.gg/autumn-ig, PRL.gg/autumn-li and PRL.gg/autumn-fb, grouped in a single campaign.",
          "Save each network as a place in the UTM library with its usual medium and spots, such as bio, story or post. When you create links for several sources at once, those saved values are applied for you.",
        ],
        bullets: [
          "A distinct short link for every network and placement",
          "Consistent utm_source and utm_medium values from saved places",
          "One campaign that adds the platforms together",
        ],
      },
      {
        heading: "Spotting Reshared And Misplaced Links",
        body: [
          "PRL.gg compares where clicks actually come from with the source a link was tagged for. If a link tagged for Instagram is mostly clicked from LinkedIn, it raises an issue offering to create a LinkedIn link or to mark the traffic as expected.",
          "That check turns a silent reporting error into a decision someone can make in a few seconds, which keeps the platform comparison honest.",
        ],
      },
      {
        heading: "Reading Platform Performance",
        body: [
          "Each link reports clicks, unique visitors, devices, browsers and countries, and the campaign rolls them up. Comparing unique visitors rather than raw clicks is usually fairer between platforms, because some audiences tap the same link repeatedly.",
          "Sharing is quick too: one tap copies or shares a link to Facebook, Instagram, LinkedIn and other destinations, ready to paste into a scheduled post.",
        ],
      },
      {
        heading: "Worked Example: One Announcement On Five Networks",
        body: [
          "Example scenario: a fitness brand announces a new class timetable on Instagram, Facebook, LinkedIn, Pinterest and a community Discord. The social lead creates one campaign and uses the link-for-each-place option so each network gets its own slug and UTM source, all pointing at the timetable page.",
          "Two days in, the Issues page flags that the LinkedIn link is mostly being clicked from Facebook. Someone has shared the LinkedIn post into a Facebook group. The social lead creates a dedicated Facebook group link for future shares and marks the existing traffic as expected. Illustrative only: the campaign total might then show Instagram leading on clicks while LinkedIn brings fewer but more desktop visitors, which is useful context when planning the next post.",
        ],
        bullets: [
          "Clicks and unique visitors per network",
          "Devices, which often differ sharply between networks",
          "Click timeline, to see how quickly each network's interest fades",
          "Referrers, to catch reshares into other sites",
        ],
      },
      {
        heading: "How A Social Team Divides The Work",
        body: [
          "Social work usually involves a planner, the people who post, and someone who reports. Setting PRL.gg up to match keeps links consistent even when several people are posting on the same day.",
        ],
        steps: [
          { title: "Social Lead", body: "Creates the campaign, agrees slug names and keeps saved places for each network up to date." },
          { title: "Community Managers", body: "Copy the right link for each network with one tap and avoid creating ad hoc links for the same post." },
          { title: "Reporting", body: "Reads each network's clicks, devices and countries and reviews issues before the weekly summary." },
        ],
      },
    ],
    faqs: [
      { q: "Why Do My Social Clicks Differ From The Platform's Own Numbers?", a: "Platforms often count taps or link views in their own way, while PRL.gg counts a short link opened once as one click, without extra counts from browser prefetching or restored tabs. Expect the two to differ and compare like with like over time." },
      { q: "Can I Use One Link In My Bio And Others In Posts?", a: "Yes. Many teams use a profile page or evergreen slug in the bio and separate campaign links in posts, so each placement reports on its own." },
      { q: "Should Every Post Get A New Link?", a: "Not necessarily. One link per network per campaign is usually enough. Create extra links only where you want to compare specific posts or placements." },
      { q: "Can I Tell When A Post Is Reshared To Another Network?", a: "Often, yes. Referrers show where clicks come from, and the Issues page flags links whose clicks mostly come from a different site than the tagged source." },
      { q: "Does PRL.gg Publish Posts To Social Networks?", a: "No. PRL.gg creates, shares and measures the links. Copying or sharing a link to a network is a one-tap convenience, not a publishing integration." },
      { q: "Why Use Separate Links If The Destination Is The Same?", a: "Separate slugs let each platform report on its own, so you can compare networks without relying on referrer data that in-app browsers may drop." },
      { q: "What Does The Source Mismatch Issue Mean?", a: "It means most clicks on a link come from a different site than its tagged source. You can create a matching link or confirm the traffic is expected." },
      { q: "Should I Compare Clicks Or Unique Visitors?", a: "Both are reported. Unique visitors separate reach from repeat taps, which often gives a fairer comparison between platforms." },
    ],
    related: ["slugs/channel-specific-slugs", "utm/multi-channel-campaign-tracking", "guides/fix-a-source-mismatch", "analytics/traffic-sources", "use-cases/instagram-marketing"],
    status: "verified",
  },
  {
    slug: "use-cases/email-campaigns",
    category: "use-cases",
    template: "use-case",
    title: "Email Campaigns",
    seoTitle: "Tracked Short Links For Email Campaigns",
    description: "Use tagged PRL.gg short links in newsletters and email sequences to see which message and which placement drove each click, and fix links after sending.",
    eyebrow: "Email",
    intro: "Once an email is sent, it cannot be recalled. PRL.gg links let you correct a destination after the send and measure each message and placement separately.",
    audience: "Email marketers, lifecycle teams and anyone sending newsletters or automated sequences.",
    intent: "commercial",
    capabilities: ["shortening", "utm", "destination-edit", "analytics", "multi-slugs", "expiry"],
    sections: [
      {
        heading: "The Permanence Of A Sent Email",
        body: [
          "An email sits in inboxes for months. Subscribers search for it, forward it and open it long after the campaign ends. If a link inside points to a page that has since moved or a sale that has closed, the reader hits a dead end and the sender never finds out.",
          "Long tagged URLs bring their own trouble: they can look suspicious in plain-text versions and are easily broken by line wrapping.",
        ],
      },
      {
        heading: "Fix Links After The Send",
        body: [
          "Because a PRL.gg short link stays the same while its destination can change, a mistake spotted an hour after sending can be corrected in the dashboard. Every copy of the email, including forwarded ones, follows the new destination.",
          "The same applies to time-limited offers. Set an expiry date so the link switches off when the offer ends, or redirect it to a current page so late readers still land somewhere useful.",
        ],
      },
      {
        heading: "Measuring Messages And Placements",
        body: [
          "Use utm_content to separate placements within a single email, such as the header button and the footer text link, and utm_campaign to name the send. Multiple slugs can point at the same page so each placement reports separately.",
          "For an automated sequence, a consistent pattern helps. For example, a five-message onboarding series might use slugs ending in -e1 to -e5, each tagged with the same campaign and a different content value.",
        ],
        bullets: [
          "utm_medium set to email for every link",
          "utm_campaign for the send or sequence name",
          "utm_content for the placement within the message",
        ],
      },
      {
        heading: "What The Reports Show",
        body: [
          "PRL.gg reports the click side: total clicks, unique visitors, the click timeline, devices, browsers and countries. The timeline is particularly useful for email, as it shows how quickly a send was opened and acted upon and whether a reminder produced a second peak.",
          "Opens and deliverability remain in your email platform. PRL.gg complements those figures rather than replacing them.",
        ],
      },
      {
        heading: "Recommended Setup Before You Press Send",
        body: [
          "Email rewards preparation, because nothing can be changed in the message once it lands. A short pre-send routine for links removes most of the risk.",
        ],
        steps: [
          { title: "Create One Link Per Placement", body: "Give the header button, the main feature and the footer their own slugs, all inside the issue's campaign." },
          { title: "Use utm_content For Placements", body: "Keep utm_source and utm_medium the same across the email and vary utm_content so your site analytics can tell placements apart." },
          { title: "Test Every Destination", body: "Run Test destination on each link to confirm the page loads and shows the expected title." },
          { title: "Send A Proof To Yourself", body: "Click each link in the proof and confirm the click appears in PRL.gg before the full send." },
          { title: "Set An End Date Where Needed", body: "If the email promotes a time-limited offer, set an expiry so late openers are not sent to a finished sale." },
        ],
      },
      {
        heading: "Worked Example: Correcting A Link After The Send",
        body: [
          "Example scenario: a retailer sends its weekly email, and within the hour a colleague notices that the main button leads to last week's product page. Because the button uses a PRL.gg link, the email manager edits the destination to the correct page. Everyone who opens the email from that moment reaches the right product, with no follow-up apology needed.",
          "The link history records the change and its time, which helps when someone later asks why the early clicks look different. Comparing the placement links afterwards, with illustrative numbers, might show most clicks on the header button and few on the footer, which could inform how the next email is laid out.",
        ],
      },
    ],
    faqs: [
      { q: "Do Email Security Scanners Inflate My Clicks?", a: "PRL.gg counts a short link opened once as one click and does not add extra clicks for browser prefetching or restored tabs. Unique visitors are also a useful check when a send looks unusually busy." },
      { q: "Can I Reuse The Same Link In Every Newsletter?", a: "For a standing feature such as a footer shop link, yes. For issue-specific content, separate links per issue keep each send's results distinct." },
      { q: "How Do I Compare Two Emails Fairly?", a: "Put each email's links in its own campaign and compare unique visitors over the same length of time after each send, using the click timeline to see how quickly interest falls away." },
      { q: "Will Short Links Look Suspicious In An Email?", a: "A readable slug such as PRL.gg/spring-sale tells the reader where they are going, which is often clearer than a long tracking URL." },
      { q: "Does PRL.gg Connect To My Email Platform?", a: "No integration is documented. You paste PRL.gg links into your emails as you would any other link." },
      { q: "Can I Change A Link In An Email I Have Already Sent?", a: "You cannot change the email, but you can change where its PRL.gg link leads. Everyone who clicks afterwards goes to the new destination." },
      { q: "How Do I Compare Two Buttons In The Same Email?", a: "Give each its own slug, or the same campaign with a different utm_content value, and compare their clicks and unique visitors." },
      { q: "Will Image Proxies Inflate My Click Counts?", a: "PRL.gg counts a link opened once as one click, and browser prefetching or restored tabs do not add extra clicks." },
    ],
    related: ["product/utm-tracking", "guides/add-utm-parameters", "destinations/fix-a-wrong-link", "analytics/click-timeline", "use-cases/newsletter-publishers"],
    status: "verified",
  },
  {
    slug: "use-cases/whatsapp-marketing",
    category: "use-cases",
    template: "use-case",
    title: "WhatsApp Marketing",
    seoTitle: "Measurable Short Links For WhatsApp Marketing",
    description: "Share clean PRL.gg links in WhatsApp chats, groups and statuses and measure the clicks they produce, even though messaging traffic rarely reports a referrer.",
    eyebrow: "WhatsApp",
    intro: "Links shared in WhatsApp travel quickly and quietly. They are forwarded between chats and groups, and they usually arrive at a website with no indication of where they came from. A dedicated PRL.gg link makes that traffic visible.",
    audience: "Businesses and marketers who share offers, catalogues and updates through WhatsApp chats, groups and statuses.",
    intent: "commercial",
    capabilities: ["sharing", "multi-slugs", "utm", "analytics", "destination-edit", "issues"],
    sections: [
      {
        heading: "Why Messaging Traffic Goes Dark",
        body: [
          "Messaging apps typically pass little referrer information to the destination, so visits from a WhatsApp chat often appear as direct traffic in site analytics. Forwarding makes it worse: one shared link can reach several groups you never posted in.",
          "The answer is to make the link itself the source of truth. If a link was only ever shared in WhatsApp, every click on it is WhatsApp traffic.",
        ],
      },
      {
        heading: "A WhatsApp-only Link",
        body: [
          "Create a slug reserved for WhatsApp, for example PRL.gg/sale-wa, and tag it with utm_source=whatsapp. Point it at the same page as your other channel links so each one reports separately.",
          "PRL.gg's sharing options include a one-tap share to WhatsApp, which opens the link ready to send. This is a copy and share shortcut; PRL.gg does not send messages or connect to a WhatsApp Business account.",
        ],
        note: "If you choose WhatsApp as the source but the URL is tagged for a different network, the source check warns you before saving.",
      },
      {
        heading: "Separating Chats, Groups And Statuses",
        body: [
          "Where the distinction matters, give each placement its own slug. A hypothetical bakery could use one link in its status, another in a regular customers' group and a third in one-to-one replies, then compare which drives orders.",
          "Short, readable slugs also help on the receiving end. People are more willing to tap a link that clearly names the business and the offer than an unreadable string.",
        ],
      },
      {
        heading: "Keeping Forwarded Links Useful",
        body: [
          "WhatsApp messages are forwarded long after the original send. When the offer ends, change the link's destination to a current page rather than leaving it to break, or set an expiry so it switches off on a date you choose.",
          "Analytics show clicks, unique visitors, countries and devices, which helps you see whether a forwarded message travelled beyond your usual area.",
        ],
      },
      {
        heading: "Recommended Setup For WhatsApp Sharing",
        body: [
          "Because WhatsApp messages move between private chats, the link itself is the only reliable record of where traffic came from. These steps make that record as useful as possible.",
        ],
        steps: [
          { title: "Make A WhatsApp-specific Slug", body: "Create a link such as PRL.gg/offer-wa with utm_source set to whatsapp, using a saved place so the values are consistent." },
          { title: "Split Where It Matters", body: "If you post to a broadcast list, a community and your status, give each its own link so you can compare them." },
          { title: "Share With One Tap", body: "Use the WhatsApp share option to hand the link to the app, then choose the chat or group yourself." },
          { title: "Watch For Forwarding", body: "Check referrers and countries after a few days; forwarded links often reach places you did not expect." },
        ],
      },
      {
        heading: "Worked Example: A Local Shop's Weekend Offer",
        body: [
          "Example scenario: a garden centre shares a weekend plant offer in its customer community group and on its WhatsApp status. It uses PRL.gg/plants-wa-group and PRL.gg/plants-wa-status, both pointing at the offer page, and sets the links to expire on Sunday evening.",
          "Illustrative figures only: if the group link shows steady clicks spread over several days while the status link peaks within hours, the shop learns that status updates suit last-minute reminders and the group suits the main announcement. After expiry, anyone opening an old forwarded message no longer lands on a finished offer.",
        ],
        bullets: [
          "Unique visitors show how far a forwarded message actually travelled",
          "Countries can reveal forwarding beyond your usual area",
          "The click timeline shows how long a WhatsApp share keeps working",
        ],
      },
    ],
    faqs: [
      { q: "Will The Link Preview Look Right In WhatsApp?", a: "WhatsApp builds its preview from the destination page, so the page's own title and image matter. Use Test destination to confirm the page loads and shows the name you expect before sharing." },
      { q: "Can I Change The Offer After The Message Has Been Forwarded?", a: "Yes. Edit the destination and every copy of the link, including forwarded ones, leads to the new page." },
      { q: "Can I Tell Who Forwarded My Link?", a: "No. PRL.gg reports clicks, unique visitors, devices and countries, not the identity of the people sharing or clicking. Separate links for each group show which group the traffic began in." },
      { q: "Should I Add UTM Tags To WhatsApp Links?", a: "Yes. WhatsApp traffic often arrives at a website without a clear referrer, so a utm_source of whatsapp lets your site analytics attribute the visit correctly." },
      { q: "Does PRL.gg Integrate With WhatsApp Business?", a: "No. PRL.gg offers a one-tap share to WhatsApp so you can send a link quickly. It does not send messages or connect to a WhatsApp account." },
      { q: "How Do I Know Clicks Came From WhatsApp?", a: "Use a link that is only shared in WhatsApp and tag it with a WhatsApp source. All clicks on that link can then be attributed to it." },
      { q: "Can I Track A Link In A WhatsApp Status Separately?", a: "Yes. Give the status its own slug pointing to the same page and compare it with the links used in chats and groups." },
      { q: "What Happens To Forwarded Links After A Promotion?", a: "You can edit the destination so they lead somewhere current, or set an expiry date so they are disabled automatically." },
    ],
    related: ["product/link-sharing", "url-shortening/sharing-links-across-channels", "slugs/channel-specific-slugs", "utm/source-check", "use-cases/sms-marketing"],
    status: "verified",
  },
  {
    slug: "use-cases/sms-marketing",
    category: "use-cases",
    template: "use-case",
    title: "SMS Marketing",
    seoTitle: "Short Campaign Links For SMS Marketing",
    description: "Fit clear, trustworthy short links into text messages, tag them for SMS and measure clicks, devices and countries while keeping each message brief.",
    eyebrow: "SMS",
    intro: "Every character in a text message counts, and recipients are wary of links they cannot read. A short PRL.gg link with a recognisable slug saves space and tells people what they are about to open.",
    audience: "Retailers, services and organisers who send campaign or reminder links by text message.",
    intent: "commercial",
    capabilities: ["shortening", "custom-slugs", "utm", "analytics", "https", "expiry", "sharing"],
    sections: [
      {
        heading: "The Constraints Of A Text Message",
        body: [
          "Text messages are short by design, and a long tagged URL can take up more room than the message itself. On top of that, many people have learned to distrust links from unknown senders, especially ones made of random characters.",
          "A good SMS link is therefore brief, readable and clearly tied to the sender. PRL.gg/offer reads very differently from a forty-character string of letters and numbers.",
        ],
      },
      {
        heading: "Writing The Link For SMS",
        body: [
          "Choose a slug that names the offer or the action, such as PRL.gg/book or PRL.gg/spring. The UTM tags can be as detailed as you like because they sit behind the short link and never appear in the message.",
          "Every hop is served over HTTPS, and link-level rules are applied before the visitor reaches the destination. One tap copies or shares the link to SMS when you are preparing a message on a phone.",
        ],
        bullets: [
          "utm_source=sms and utm_medium set to your usual value for text messages",
          "A slug that names the business or the offer",
          "An expiry date for time-limited promotions",
        ],
      },
      {
        heading: "Measuring A Text Campaign",
        body: [
          "Text messages tend to be read within minutes, which makes the click timeline the most telling report. It shows how fast recipients responded and whether a second, reminder message produced its own peak.",
          "Device and country reports confirm who the message reached. Unique visitors help separate genuine reach from people who tapped the link more than once.",
        ],
      },
      {
        heading: "Retiring Links Cleanly",
        body: [
          "Old text messages stay on phones indefinitely. For a time-bound offer, set an expiry so the link switches off automatically, or redirect it to a current page afterwards. For example, a salon could point last month's booking link at its general booking page rather than letting it lapse.",
        ],
      },
      {
        heading: "Recommended Setup For A Text Campaign",
        body: [
          "Text campaigns are usually sent through a separate SMS provider, so PRL.gg's role is to supply a short, trustworthy link and measure what happens after the tap. Prepare the link first, then paste it into whatever sending tool you use.",
        ],
        steps: [
          { title: "Choose A Readable Slug", body: "Use a short word that matches the message, such as PRL.gg/sale, so the recipient can tell what the link is before tapping." },
          { title: "Tag It For SMS", body: "Set utm_source and utm_medium from a saved place so text traffic is counted consistently in your site analytics." },
          { title: "Test On A Phone", body: "Send the message to a colleague's phone and open the link to confirm the destination works on mobile." },
          { title: "Set The End Date", body: "If the offer has a deadline, add an expiry date and time so late taps do not reach a finished promotion." },
        ],
      },
      {
        heading: "Worked Example: A Reminder Sent In Two Waves",
        body: [
          "Example scenario: a dental practice texts patients a reminder to book check-ups, first to one group of patients and a week later to another. It creates PRL.gg/checkup-1 and PRL.gg/checkup-2, both leading to its booking page, inside one campaign.",
          "With illustrative numbers, the campaign total shows the overall response, while the two links show how each wave performed and how quickly patients acted. The clicks heatmap may show most taps in the evening, which suggests a better time for the next send. Because the booking page is the same, the practice can change it in one place if its booking system moves.",
        ],
        note: "Check the messaging rules that apply to marketing texts in your country, such as consent and opt-out requirements. PRL.gg manages the link, not the message or its recipients.",
      },
    ],
    faqs: [
      { q: "Can I Use The Same Link For SMS And Other Channels?", a: "You can, but a separate SMS link keeps text traffic distinct. Many slugs can point at one destination, so the extra link costs nothing in setup." },
      { q: "What Happens When Someone Taps An Expired Text Link?", a: "PRL.gg disables the link once its expiry passes. If you need it again, extend or reactivate it without changing the link already sent." },
      { q: "How Short Is A PRL.gg Link?", a: "The length depends on the slug you choose. A short word after PRL.gg/ keeps the link compact and readable in a message." },
      { q: "Can I See How Many People Tapped My Text Link?", a: "Yes. Each link reports clicks and unique visitors, along with devices, countries and a click timeline." },
      { q: "Does PRL.gg Send Text Messages?", a: "No. PRL.gg creates and measures the links. The SMS option in sharing simply hands the link to your phone's messaging app." },
      { q: "Do UTM Tags Make The SMS Longer?", a: "No. The tags are part of the destination URL behind the short link, so the message only contains the short PRL.gg link." },
      { q: "Can I Tell How Quickly People Responded?", a: "Yes. The click timeline shows clicks over time, so you can see the response curve after each send." },
      { q: "What If The Offer Page Changes After Sending?", a: "Edit the link's destination. Messages already delivered will lead to the new page." },
      { q: "Should Each Send Get Its Own Link?", a: "It helps. Giving each send, or each audience segment, its own slug pointing to the same page lets you compare them directly rather than reading one combined total." },
    ],
    related: ["url-shortening/memorable-links", "product/url-shortening", "analytics/click-timeline", "guides/set-a-link-expiry-date", "use-cases/whatsapp-marketing"],
    status: "verified",
  },
  {
    slug: "use-cases/influencer-campaigns",
    category: "use-cases",
    template: "use-case",
    title: "Influencer Campaigns",
    seoTitle: "One Credited Short Link Per Influencer",
    description: "Give each influencer a credited PRL.gg link and coupon, compare their clicks and visitors fairly, and change destinations without asking anyone to repost.",
    eyebrow: "Influencers",
    intro: "Influencer campaigns depend on knowing which partner moved the needle. A separate, credited PRL.gg link for each influencer gives you a clean, comparable record of their traffic.",
    audience: "Brand and partnership teams running campaigns with several influencers or content partners.",
    intent: "commercial",
    capabilities: ["crediting", "multi-slugs", "utm", "analytics", "campaigns", "destination-edit", "bulk"],
    sections: [
      {
        heading: "The Difficulty With Shared Links",
        body: [
          "If every influencer shares the same URL, the campaign total is visible but the contribution of each partner is not. Discussions about renewals and fees then rely on screenshots of post metrics rather than traffic you can verify.",
          "Influencers also post on their own schedule and in their own format, which makes a consistent naming and tagging approach essential from the start.",
        ],
      },
      {
        heading: "A Credited Link Per Influencer",
        body: [
          "Create one short link per influencer, all pointing at the campaign landing page, and credit each to that person through the affiliate field (utm_affiliate). The UTM library's Affiliates tab then lists each person with their links and clicks.",
          "If the campaign uses discount codes, add the code with utm_coupon_code, or give the campaign a default coupon. The Links list shows Credited to and Coupon columns so the arrangement is visible at a glance.",
        ],
        steps: [
          { title: "Create The Campaign", body: "Name it after the launch or season, and set a default coupon if one applies." },
          { title: "Add Each Influencer", body: "Enter them in the Affiliates tab, individually or by bulk import." },
          { title: "Create Their Links", body: "One slug each, credited to them, pointing to the same destination." },
          { title: "Send And Review", body: "Share each link with its influencer and review the campaign's top affiliates." },
        ],
      },
      {
        heading: "Comparing Partners Fairly",
        body: [
          "Analytics show top affiliates and coupons on the dashboard and in reports, alongside clicks, unique visitors and countries for each link. Countries matter here: an influencer with a large following outside your delivery area may produce clicks that cannot convert.",
          "Because the landing page can change without changing any influencer's link, you can update the offer or fix a broken page mid-campaign without asking anyone to edit a post.",
        ],
      },
      {
        heading: "Checking That Links Are Used As Agreed",
        body: [
          "Influencers sometimes reuse a link on a platform other than the one agreed. If a link tagged for one source is mostly clicked from another site, PRL.gg raises an issue so you can create a separate link for that platform or confirm the traffic is expected.",
        ],
      },
      {
        heading: "Recommended Setup For An Influencer Programme",
        body: [
          "The work is easiest when partners are added once and every link is credited from the start. Retrofitting credits after a campaign is live is possible but leaves gaps in the early data.",
        ],
        steps: [
          { title: "Add Partners To The Library", body: "Enter each influencer in the Affiliates or Referrers tab, or bulk import them from a file." },
          { title: "Create One Link Per Partner", body: "Give each a recognisable slug, such as PRL.gg/glow-amira, credited to that partner and placed in the campaign." },
          { title: "Attach Coupon Codes", body: "If partners have discount codes, record them with utm_coupon_code or set a default coupon on the campaign." },
          { title: "Share The Brief", body: "Send each partner their link with clear instructions on where to use it and for how long." },
          { title: "Review Weekly", body: "Read top affiliates and coupons in Analytics and check any source mismatches on the Issues page." },
        ],
      },
      {
        heading: "Worked Example: Comparing Three Creators",
        body: [
          "Example scenario: a skincare brand works with three creators for a product launch, one on video, one on Instagram and one writing a blog review. Each receives a credited link and a matching coupon code, and all three links sit in a single launch campaign.",
          "Illustrative figures only: after two weeks, the video creator might show the most clicks, while the blog reviewer shows fewer clicks but a longer tail on the click timeline. Unique visitors and countries help the brand judge whether each audience matches its market. Those comparisons, rather than a single total, inform who is invited back for the next launch.",
        ],
      },
    ],
    faqs: [
      { q: "What If An Influencer Posts The Link On A Different Platform?", a: "If clicks mostly come from a site other than the link's source, PRL.gg raises an issue. You can create a dedicated link for that platform or mark the traffic as expected." },
      { q: "Can We End A Partnership Link When The Contract Finishes?", a: "Yes. Set an expiry date in advance, switch the link off, or redirect it to a general page so old posts still lead somewhere useful." },
      { q: "Can An Influencer See Their Own Numbers?", a: "Access to PRL.gg is governed by workspace roles. Many brands simply share a summary of the partner's clicks, unique visitors and countries for the agreed period." },
      { q: "Does PRL.gg Calculate Influencer Payments?", a: "No. PRL.gg credits links and reports clicks. Any fees, commission or payments are worked out and paid in your own systems." },
      { q: "Should Influencers Use Referrer Or Affiliate Crediting?", a: "Either field credits a link to a person. Many teams use affiliate crediting for paid partners and referrer crediting for informal or customer referrals." },
      { q: "Can I Import A List Of Influencers?", a: "Yes. The Affiliates tab supports bulk import, and bulk upload can create one link per influencer from a file." },
      { q: "Can A Campaign Carry A Discount Code?", a: "Yes. Campaigns can have a default coupon code, and individual links can carry their own coupon value." },
      { q: "Does PRL.gg Report Sales By Influencer?", a: "PRL.gg reports clicks and visitors per credited link. Sales and conversions are measured on your own site or shop using the UTM tags the links carry." },
    ],
    related: ["product/referral-and-affiliate-tracking", "guides/credit-a-link-to-an-affiliate", "analytics/referrer-affiliate-reporting", "utm/coupon-and-referral-parameters", "use-cases/affiliate-marketing"],
    status: "verified",
  },
  {
    slug: "use-cases/affiliate-marketing",
    category: "use-cases",
    template: "use-case",
    title: "Affiliate Marketing",
    seoTitle: "Affiliate-Credited Short Links And Reports",
    description: "Credit short links to affiliates with utm_affiliate, import affiliates in bulk and read top affiliates and coupons across your dashboard and reports.",
    eyebrow: "Affiliates",
    intro: "An affiliate programme only works if every partner trusts the numbers. PRL.gg credits each link to an affiliate and reports on their clicks in a way both sides can follow.",
    audience: "Teams running affiliate programmes and publishers managing many partner links.",
    intent: "commercial",
    capabilities: ["crediting", "bulk", "analytics", "utm", "campaigns", "link-dashboard"],
    sections: [
      {
        heading: "What An Affiliate Programme Needs From Its Links",
        body: [
          "Affiliate links have to identify the partner, survive being pasted into blogs, videos and newsletters, and keep working for as long as the content stays online. They also need to be issued in volume when a programme grows.",
          "Most programmes already rely on parameters to identify partners. The challenge is keeping those parameters consistent across hundreds of links and being able to see, quickly, who is producing traffic.",
        ],
      },
      {
        heading: "Crediting Links To Affiliates",
        body: [
          "PRL.gg credits a link to an affiliate through utm_affiliate. Affiliates are managed in the UTM library's Affiliates tab, where you can add them one by one or bulk import a list, and see each person's links and clicks.",
          "In the Links list, the Credited to column makes it clear which partner owns each link, and a coupon column shows any code attached through utm_coupon_code.",
        ],
      },
      {
        heading: "Issuing Links At Scale",
        body: [
          "When onboarding a group of new partners, bulk upload creates a short link for every row in a CSV or Excel file. A column guide and sample file show the expected format, and Recent uploads records how many links were created, skipped or failed.",
          "For example, a publisher adding forty partners for a seasonal campaign could prepare one row per partner, upload the file once, and then download or share the resulting links.",
        ],
        bullets: [
          "One credited short link per affiliate",
          "Bulk import of affiliates and bulk creation of their links",
          "Top affiliates on the dashboard, Analytics and reports",
        ],
      },
      {
        heading: "Long-Lived Links That Stay Accurate",
        body: [
          "Affiliate content often outlives the offer it promoted. When a product page moves, edit the destination once and every affiliate's link follows, which protects partners from sending readers to dead pages.",
          "Analytics show which affiliates send clicks, from which countries and on which devices, and the period comparison helps you notice when a partner's traffic falls away.",
        ],
      },
      {
        heading: "Worked Example: Onboarding A Batch Of New Affiliates",
        body: [
          "Example scenario: an online bookshop accepts forty new affiliates in one month. Rather than creating links one by one, the programme manager bulk imports the affiliates into the Affiliates tab, then prepares a bulk upload file with one row per affiliate, each credited with utm_affiliate and given a slug such as PRL.gg/books-reader-corner.",
          "Upload history shows how many links were created, skipped or failed, and the downloadable errors and warnings file lists any rows that need fixing. With illustrative numbers, the first month's report might show a handful of affiliates driving most clicks and a long tail with very few, which is a familiar shape for programmes and a prompt to support the quieter partners.",
        ],
      },
      {
        heading: "What To Measure And How To Read It",
        body: [
          "Affiliate numbers are easy to misread when the period, timezone or definition of a click is unclear. Agree the basis with partners before the first report goes out.",
        ],
        bullets: [
          "Clicks per affiliate, with prefetches and restored tabs not counted as extra clicks",
          "Unique visitors, to separate broad reach from repeated clicks by the same people",
          "Coupon usage alongside clicks where partners have their own codes",
          "Countries, to check that traffic matches the markets you serve",
          "The workspace timezone, which sets where report days begin and end",
        ],
        note: "Sales and commission figures come from your own order system. PRL.gg reports on the click that led there.",
      },
    ],
    faqs: [
      { q: "How Do We Handle An Affiliate Who Leaves The Programme?", a: "Switch their links off, let them expire, or point them at a general page. Their past clicks stay in reporting, and link history records any change." },
      { q: "Can Affiliates Create Their Own Links?", a: "That depends on how you set roles. Most programmes keep link creation with the programme team and send each affiliate a ready-made, credited link." },
      { q: "Can An Affiliate Have More Than One Link?", a: "Yes. Credit several links to the same affiliate, for example one per product or channel. The Affiliates tab shows each person's links and clicks together." },
      { q: "What If An Affiliate's Link Points At A Discontinued Product?", a: "Edit the destination to a suitable replacement page. The affiliate's link and its credit stay the same, so their existing posts keep working." },
      { q: "Does PRL.gg Pay Affiliates Or Calculate Commission?", a: "No. PRL.gg credits links and reports clicks. Payments and commission calculations are handled in whichever system you use for that." },
      { q: "Can Affiliates See Their Own Numbers?", a: "Access depends on the roles you assign in your workspace. Discuss the right arrangement for external partners with PRL.gg before inviting them." },
      { q: "Can I Add A Coupon To An Affiliate's Link?", a: "Yes. Links can carry a coupon through utm_coupon_code, and campaigns can set a default coupon." },
      { q: "How Do I Spot Inactive Affiliates?", a: "The Links list highlights links with no clicks yet, and the Affiliates tab shows each person's clicks." },
      { q: "Can I Export Affiliate Links To Send To Partners?", a: "Yes. Once you have more than 50 links, they can be downloaded from the Links list as a ready Bulk Upload file." },
    ],
    related: ["product/referral-and-affiliate-tracking", "bulk/bulk-for-affiliate-programs", "analytics/referrer-affiliate-reporting", "guides/credit-a-link-to-an-affiliate", "use-cases/referral-programs"],
    status: "verified",
  },
  {
    slug: "use-cases/referral-programs",
    category: "use-cases",
    template: "use-case",
    title: "Referral Programs",
    seoTitle: "Referrer-Credited Links For Referral Programmes",
    description: "Give customers and staff their own referrer-credited PRL.gg links, see who sends visitors, and keep every referral link working when pages change.",
    eyebrow: "Referrals",
    intro: "Referral programmes reward people for recommending you, which means you need to know who made each recommendation. PRL.gg credits a short link to each referrer and keeps a tally of the visits it brings.",
    audience: "Businesses running customer, employee or partner referral schemes.",
    intent: "commercial",
    capabilities: ["crediting", "custom-slugs", "analytics", "bulk", "destination-edit", "sharing", "click-limit", "disable", "campaigns"],
    sections: [
      {
        heading: "Referrals Are Personal",
        body: [
          "Unlike an affiliate, a referrer is usually a customer or colleague sharing a link with friends in a chat or an email. They will not tolerate a clumsy process, and they want to feel confident their recommendation is being counted.",
          "That calls for a link that is easy to share, recognisably theirs, and reliably credited. It should also keep working for as long as the programme runs, because referral messages are often reread and forwarded weeks after they were first sent.",
        ],
      },
      {
        heading: "How Crediting Works",
        body: [
          "Each referral link is credited to a person through utm_referral. The UTM library has a Referrers tab where you add people individually or by bulk import and see each person's links and clicks.",
          "A readable slug helps people trust the link they are passing on. For example, a gym running a member-get-member scheme might give each member a slug such as PRL.gg/join-alex, credited to that member.",
        ],
      },
      {
        heading: "Recommended Setup",
        body: ["A simple structure keeps a referral scheme manageable as it grows."],
        steps: [
          { title: "Create A Referral Campaign", body: "Group every referral link in one campaign so the programme reads as one number." },
          { title: "Add Referrers", body: "Import the list into the Referrers tab rather than typing names repeatedly." },
          { title: "Generate Links", body: "Use bulk upload to create one credited link per referrer." },
          { title: "Share With Each Person", body: "Send each referrer their link; they can then copy or share it from their phone." },
        ],
      },
      {
        heading: "Reporting And Fairness",
        body: [
          "The dashboard, Analytics and reports show top referrers, so you can see who is driving visits. Unique visitors are worth watching alongside clicks, as they show whether a referrer is reaching new people rather than one friend tapping several times.",
          "If the sign-up page moves, editing the destination keeps every referrer's link working, so nobody's past messages are wasted.",
        ],
      },
      {
        heading: "Worked Example: A Customer Referral Scheme",
        body: [
          "Example scenario: a meal-kit company invites existing customers to recommend it to friends. The team bulk imports the participating customers into the Referrers tab, then creates a credited link for each, using slugs such as PRL.gg/kit-from-sam that read naturally in a personal message.",
          "Each customer shares their link however they like, often with the one-tap share to WhatsApp, email or SMS. With illustrative numbers, the referral report might show a small group of customers bringing most visits. The team can thank those people personally and look at what they did differently, while the order system confirms which visits became customers and which rewards are due.",
        ],
      },
      {
        heading: "Common Mistakes And How To Avoid Them",
        body: [
          "Referral schemes depend on goodwill, and goodwill erodes quickly when people feel their recommendations went uncounted. Most disputes trace back to a handful of avoidable errors.",
        ],
        bullets: [
          "Issuing links before referrers are in the library, so early clicks lack a credit",
          "Reusing one generic link for several people, which makes fair attribution impossible",
          "Changing the scheme's landing page without editing the existing links' destination",
          "Reporting without stating the date range and workspace timezone used",
          "Treating clicks as conversions; rewards should rest on confirmed outcomes in your own system",
        ],
        note: "Explain to referrers what is counted, a click on their link, and what decides a reward, so expectations match from the start.",
      },
    ],
    faqs: [
      { q: "Can A Referrer Have A Personal Slug?", a: "Yes. You choose each slug, so a first name or short phrase is a common choice, as long as it is still available." },
      { q: "Can I Give Referrers A Coupon As Well As A Link?", a: "Yes. Record a coupon with utm_coupon_code on the link or set a default coupon on the campaign. Analytics and reports show top coupons alongside top referrers." },
      { q: "How Do Referrers See How They Are Doing?", a: "PRL.gg does not send reports to referrers. Teams usually share each person's clicks for the period from the Referrers tab, alongside any rewards confirmed in their own system." },
      { q: "What If A Referrer Shares Their Link Widely In Public?", a: "Their clicks are still credited to them. If that breaks your scheme's rules, you can set a click limit, an expiry date or switch the link off." },
      { q: "What Is The Difference Between Referrer And Affiliate Crediting?", a: "Both credit a link to a person. Referrers are typically customers or staff, while affiliates are commercial partners; PRL.gg keeps them in separate tabs." },
      { q: "Can PRL.gg Issue Rewards To Referrers?", a: "No. PRL.gg credits links and reports activity. Rewards are handled by your own process." },
      { q: "Can Referrers See Their Own Clicks?", a: "Referrer reporting is available to your team. Giving referrers their own access is not documented, so share figures with them directly." },
      { q: "Can A Referral Link Be Limited To One Use?", a: "Yes, if your scheme needs it. A click limit can disable a link after a set number of clicks, including one-time links." },
      { q: "What If A Referrer Leaves The Scheme?", a: "Switch their link off instantly, or point it at a general page so anyone holding an old message still lands somewhere useful." },
    ],
    related: ["product/referral-and-affiliate-tracking", "utm/coupon-and-referral-parameters", "analytics/referrer-affiliate-reporting", "guides/bulk-upload-links", "use-cases/affiliate-marketing"],
    status: "verified",
  },
  {
    slug: "use-cases/product-promotions",
    category: "use-cases",
    template: "use-case",
    title: "Product Promotions",
    seoTitle: "Short Links For Promoting Products Across Channels",
    description: "Promote a product across social, email, print and partners with one landing page, a tracked link per channel, a coupon and an automatic end date.",
    eyebrow: "Promotions",
    intro: "A product promotion is usually short, busy and spread across several channels at once. PRL.gg keeps each channel's link separate, ties them together in one campaign and ends them on time.",
    audience: "Retail, e-commerce and product marketing teams running time-limited promotions.",
    intent: "commercial",
    capabilities: ["multi-slugs", "campaigns", "crediting", "expiry", "qr", "analytics", "destination-edit"],
    sections: [
      {
        heading: "What Makes Promotions Tricky",
        body: [
          "Promotions have hard edges. They start on a given day, end on another, and often change midway when stock runs low or a bundle is added. Links must be live at the right time and must not keep promising an offer that has finished.",
          "They also run in many places: a homepage banner, social posts, an email, perhaps a printed insert in parcels. Without separate links, you cannot see which of those actually sold the idea.",
        ],
      },
      {
        heading: "Structuring A Promotion",
        body: [
          "Create a campaign for the promotion and give it a default coupon code if one applies. Then create a slug per channel pointing at the product page, for example PRL.gg/flash-ig, PRL.gg/flash-mail and PRL.gg/flash-qr for a hypothetical flash sale.",
          "The Create link flow includes a Scheduling step, where you can set an expiry date and time so every promotional link switches off when the sale ends.",
        ],
        bullets: [
          "One campaign per promotion",
          "A slug per channel, all pointing to the same product page",
          "A default coupon code on the campaign",
          "An expiry date matching the end of the offer",
        ],
      },
      {
        heading: "Adjusting Mid-Promotion",
        body: [
          "If a product sells out, change the destination to an alternative or a waiting-list page. Links already shared, including printed QR codes, follow the change immediately.",
          "Live click counts update as clicks arrive, without refreshing, which is helpful on launch morning when you want to see whether a channel has started to respond.",
        ],
      },
      {
        heading: "Learning For Next Time",
        body: [
          "After the promotion, the campaign view shows the combined result while each link shows its own clicks, countries and devices, so the strongest and weakest channels are easy to name. The period comparison lets you set this promotion against the previous one or the same months last year, which is the honest way to judge whether it worked.",
        ],
      },
      {
        heading: "Recommended Setup For A Short Promotion",
        body: [
          "A promotion that runs for a few days leaves little time to fix mistakes, so most of the effort belongs before it starts. This sequence keeps the links consistent and makes sure they end on time.",
        ],
        steps: [
          { title: "Create The Campaign", body: "Name it after the promotion and set a default coupon code if one applies." },
          { title: "Make Channel Links", body: "Use the link-for-each-place option to create one link per channel, such as PRL.gg/flash-ig, PRL.gg/flash-mail and PRL.gg/flash-qr." },
          { title: "Test Destinations", body: "Run Test destination on each link so a broken product page is caught before launch." },
          { title: "Set The Expiry", body: "Give every link the promotion's end date and time, adjusted for the workspace timezone." },
          { title: "Plan The Fallback", body: "Decide where links should go if stock sells out early, and keep that page ready to switch to." },
        ],
      },
      {
        heading: "Worked Example: A Weekend Flash Sale",
        body: [
          "Example scenario: an outdoor clothing shop runs a 48-hour sale on waterproof jackets. It promotes the sale through email, Instagram stories and a QR code on shop-floor posters, each with its own link in one campaign, all set to expire on Sunday night.",
          "On Saturday afternoon the most popular jacket sells out. The marketing manager edits the destinations to the wider jacket range, so nobody arrives at an empty product page. Illustrative figures only: the following week, the campaign view might show email driving most visitors early, with the poster QR code steady across both days, a pattern worth repeating in the next sale.",
        ],
      },
    ],
    faqs: [
      { q: "Can I Extend A Promotion That Is Going Well?", a: "Yes. Extend or reactivate a link without reissuing it, so customers who saved the link can still use it." },
      { q: "How Do I Compare This Promotion With The Last One?", a: "Put each promotion in its own campaign and compare them over the same number of days, using unique visitors and the click timeline rather than totals alone." },
      { q: "Can Posters And Emails Share One Link?", a: "They can, but separate links show which channel performed. Many slugs can point at the same page, so it takes little extra effort." },
      { q: "What Do Customers See After A Promotion Link Expires?", a: "PRL.gg disables the link once its expiry passes. An optional expiry notice page can be shown to visitors, and you can reactivate the link if needed." },
      { q: "Can A Link Go Live And End Automatically?", a: "Expiry is documented: PRL.gg disables a link automatically at the date and time you set. Share links when the promotion starts." },
      { q: "Can I Extend A Promotion?", a: "Yes. Expired links can be extended or reactivated without issuing new ones." },
      { q: "How Do I Attach A Discount Code?", a: "Set a default coupon on the campaign or add utm_coupon_code to individual links, and coupons appear in reports." },
      { q: "Can I See The Promotion As A Whole?", a: "Yes. The campaign reads all its links as one number, while each link keeps its own breakdown." },
      { q: "Can Printed Inserts Point To The Promotion?", a: "Yes. Every short link comes with a download-ready QR code in PNG, SVG or a branded frame, and QR scans report as their own source." },
    ],
    related: ["product/campaign-management", "product/link-expiration", "destinations/seasonal-destination-swaps", "industries/ecommerce", "use-cases/product-launches"],
    status: "verified",
  },
  {
    slug: "use-cases/print-marketing",
    category: "use-cases",
    template: "use-case",
    title: "Print Marketing",
    seoTitle: "Measurable Print Campaigns With Short Links And QR",
    description: "Make posters, flyers, packaging and adverts measurable with readable short links and QR codes whose destination can change after the print run.",
    eyebrow: "Print",
    intro: "Print has always been hard to measure and impossible to correct once it is out. PRL.gg gives each printed piece a short link and QR code that report their own traffic and can be redirected long after the ink is dry.",
    audience: "Marketers and businesses using posters, flyers, adverts, packaging, direct mail and signage.",
    intent: "commercial",
    capabilities: ["qr", "custom-slugs", "destination-edit", "analytics", "multi-slugs", "expiry"],
    sections: [
      {
        heading: "Two Old Problems With Print",
        body: [
          "The first is measurement. A magazine advert or a stack of flyers produces responses, but rarely in a way you can count. The second is permanence: a URL printed on ten thousand leaflets cannot be changed if the page moves or the offer ends.",
          "Short links and QR codes address both, provided each printed item gets its own link and the link, not the website address, is what goes to print.",
        ],
      },
      {
        heading: "Designing A Printable Link",
        body: [
          "Print people type, and phones scan. Use both. A readable slug such as PRL.gg/menu or PRL.gg/open-day can be typed by anyone who prefers not to scan, while the QR code beside it serves everyone else.",
          "QR codes download as PNG for everyday use, SVG for professional print where scaling must stay sharp, or with a branded frame that carries a call to action. Colours can be set, and PRL.gg scan-tests its QR designs before offering them.",
        ],
      },
      {
        heading: "Telling Print Placements Apart",
        body: [
          "Point several slugs at the same page and give one to each printed item. For example, a hypothetical theatre could use separate links on its foyer poster, its season brochure and its newspaper advert, all leading to the booking page.",
          "QR scans appear in analytics as their own source, and each link shows clicks, unique visitors, countries and devices. The click heatmap, which switches between month-wise and time-wise views, shows when people engage with a placement, useful for posters in places with distinct busy hours.",
        ],
        bullets: [
          "A unique slug and QR code per printed item",
          "SVG downloads for print-quality output",
          "One campaign that totals every printed placement",
        ],
      },
      {
        heading: "Reprints You Do Not Need",
        body: [
          "Because the QR code encodes the short link, editing the destination changes where every printed copy goes. A brochure printed for spring can lead to the summer programme in June without a single reprint.",
          "When a printed piece should stop working, for instance a voucher with a deadline, set an expiry date or switch the link off. You can extend or reactivate it later if plans change.",
        ],
      },
      {
        heading: "A Pre-Press Checklist For Printed Links",
        body: [
          "Once a print run is approved, mistakes become expensive. Working through these points before files go to the printer avoids the most common problems.",
        ],
        steps: [
          { title: "Create One Link Per Piece", body: "Give the flyer, poster, business card and packaging their own short links so each reports separately." },
          { title: "Choose The Format", body: "Download SVG for most print work and PNG for office documents; consider the branded frame where a call to action helps." },
          { title: "Check Colours And Contrast", body: "If you set QR colours, keep strong contrast with the background so the code scans reliably." },
          { title: "Print The Short Link Too", body: "Show the readable link beside the code for people who prefer to type it." },
          { title: "Scan A Proof", body: "Scan the printed proof with more than one phone and confirm the scan appears in analytics." },
        ],
      },
      {
        heading: "Worked Example: A Leaflet Drop And A Shop Poster",
        body: [
          "Example scenario: a new gym distributes leaflets door to door in two neighbourhoods and puts a poster in a nearby café. It creates PRL.gg/gym-north, PRL.gg/gym-south and PRL.gg/gym-cafe, all pointing at its opening offer page, and prints each code on the matching material.",
          "With illustrative numbers, the scans might show one neighbourhood responding much more than the other, and the café poster producing a small but steady flow. When the opening offer ends, the gym edits all three destinations to its standard membership page. The leaflets still in kitchen drawers keep working, and future scans continue to report by area.",
        ],
      },
    ],
    faqs: [
      { q: "Can I Tell Which Printed Piece A Visitor Came From?", a: "Yes, if each piece has its own short link and QR code. Scans show up in analytics per link, alongside devices and countries." },
      { q: "Does The QR Code Change If I Edit The Destination?", a: "No. The code encodes the short link, which stays the same. Only the place the link leads to changes." },
      { q: "What If The Printed Link Is No Longer Needed?", a: "Redirect it to a useful general page rather than switching it off, so people who find old material still reach you." },
      { q: "Which QR Format Should I Send To The Printer?", a: "SVG is usually best for print because it scales without losing sharpness. PNG suits documents and screens." },
      { q: "Can I Change A QR Code After Printing?", a: "You do not change the code itself. You change the destination of the short link it encodes, and every printed copy follows." },
      { q: "How Do I Measure A Poster Against A Flyer?", a: "Give each its own short link and QR code pointing to the same page, then compare their clicks and unique visitors." },
      { q: "Should I Print The Short Link As Well As The QR Code?", a: "It is good practice. Some people prefer typing a short, readable address, and it gives the code context." },
    ],
    related: ["product/qr-code-generator", "analytics/qr-scan-tracking", "qr-codes/branded-qr-frames", "guides/download-a-qr-code", "use-cases/qr-enabled-brochures"],
    status: "verified",
  },
  {
    slug: "use-cases/event-registration",
    category: "use-cases",
    template: "use-case",
    title: "Event Registration",
    seoTitle: "Short Links For Event Registration, RSVP And Tickets",
    description: "Share registration, RSVP and ticket links that close on time, can be restricted or password-protected, and show which channel filled your event.",
    eyebrow: "Events",
    intro: "Event links have a life cycle: they open, fill, close and are then forgotten in old messages. PRL.gg lets you manage each stage, from the first invitation to the moment registration ends.",
    audience: "Event organisers, venues, associations and teams running in-person events.",
    intent: "commercial",
    capabilities: ["custom-slugs", "expiry", "click-limit", "password", "geo-rules", "qr", "profiles", "analytics"],
    sections: [
      {
        heading: "The Life Of An Event Link",
        body: [
          "A registration link is shared in invitations, posters, partner newsletters and social posts. Once the event is full or over, those copies remain in circulation, and people keep tapping them. Without control, they land on a closed form or an error page.",
          "Event organisers also often need different links for different audiences: an early-bird list, a speakers' page, a guest list for partners.",
        ],
      },
      {
        heading: "Controls That Fit Event Timing",
        body: [
          "Set an expiry date and time so the registration link is disabled automatically when booking closes. If you extend the deadline, reactivate the link without issuing a new one. For limited places, a click limit can disable a link after a set number of clicks, which suits small allocations such as a handful of complimentary passes.",
          "Private sessions can be protected with a password, which visitors must enter before the redirect resolves. Where an event is only open to a particular region, links can allow or block visitors by country.",
        ],
        bullets: [
          "Expiry that matches the registration deadline",
          "Click limits for small allocations",
          "Passwords for invite-only sessions",
          "Country rules for regional events",
        ],
      },
      {
        heading: "Posters, Badges And Venue Signage",
        body: [
          "Every short link comes with a QR code ready for posters, programmes and badges. Because the code encodes the short link, the same printed sign can lead to registration before the event and to slides or a feedback form afterwards, simply by changing the destination.",
        ],
      },
      {
        heading: "An Event Profile Page",
        body: [
          "PRL.gg profiles include an Event template. A single event page can gather the registration link, venue details through a Google Maps icon, the agenda and social channels, and its analytics show visits and clicks per link.",
          "For example, a regional conference could put one short link on every invitation, pointing to its event profile, then add or remove links on the page as the programme develops.",
        ],
      },
      {
        heading: "Recommended Timeline For Event Links",
        body: [
          "Event links work best when each stage is planned at the outset, rather than adjusted in a hurry as the date approaches. This timeline fits most in-person events.",
        ],
        steps: [
          { title: "Announcement", body: "Create a main link such as PRL.gg/summit and one link per promotion channel, pointed at the registration page." },
          { title: "Registration Window", body: "Set an expiry for the close of registration, or a click limit if places are tied to a fixed number of invitations." },
          { title: "Printed Materials", body: "Download QR codes for posters, badges and signage, linked to pages that will still be useful on the day." },
          { title: "Event Day", body: "Point the main link at the agenda or venue information so late arrivals find what they need." },
          { title: "Afterwards", body: "Redirect to slides, recordings or a thank-you page so the link stays useful after the event." },
        ],
      },
      {
        heading: "Worked Example: A Regional Business Breakfast",
        body: [
          "Example scenario: a chamber of commerce runs a breakfast briefing with limited seating. Invitations go out by email and through partner newsletters, each with its own link, and a password-protected link is sent to speakers for the private briefing pack.",
          "Registration links expire the evening before. On the morning, the main link is switched to the venue map and agenda, and a QR code on the welcome desk leads to the same page. Illustrative figures only: the post-event review might show partner newsletters bringing a large share of registrations, which strengthens the case for working with them again.",
        ],
      },
    ],
    faqs: [
      { q: "Can I Check Registration Traffic By Country?", a: "Yes. Every link reports countries, and a country filter is available on every Analytics tab, which helps when an event draws visitors from outside the region." },
      { q: "Can I Put Event Links On A Profile Page?", a: "Yes. An Event profile can gather registration, agenda, venue and social links on one page, with its own visit and click analytics." },
      { q: "Can One Link Handle Invitations, The Day And The Follow-Up?", a: "Yes. Edit its destination at each stage, from registration to agenda to recordings, while the link people saved stays the same." },
      { q: "Can I Restrict A Link To Invited Guests?", a: "Add a password so visitors must enter it before the redirect, or set a click limit to cap the number of opens." },
      { q: "Can I See Which Channel Filled The Event?", a: "Give each channel its own link inside the event campaign and compare their clicks and unique visitors." },
      { q: "Does PRL.gg Sell Tickets Or Manage RSVPs?", a: "No. PRL.gg manages the links that lead to your registration or ticketing page. Bookings are handled by the system those links point to." },
      { q: "Can A Registration Link Close Automatically?", a: "Yes. Set an expiry date and time and PRL.gg disables the link when it passes." },
      { q: "How Do I See Which Channel Filled The Event?", a: "Give each channel its own slug to the same registration page and compare clicks and unique visitors per link." },
      { q: "Can I Reuse The Event QR Code Next Year?", a: "Yes. Point the same short link at next year's page and existing printed material leads there." },
      { q: "Do Protected Links Still Record Clicks?", a: "Yes. Password-protected links still record analytics, so invite-only sessions can be measured alongside public ones." },
    ],
    related: ["profiles/event-profile-pages", "product/link-expiration", "guides/limit-clicks-on-a-link", "product/password-protection", "use-cases/webinars-and-online-events"],
    status: "verified",
  },
  {
    slug: "use-cases/qr-enabled-brochures",
    category: "use-cases",
    template: "use-case",
    title: "QR-Enabled Brochures",
    seoTitle: "QR Codes For Brochures That Stay Up To Date",
    description: "Add tracked, editable QR codes to brochures and catalogues so each page reports its own scans and points to current content long after printing.",
    eyebrow: "Brochures",
    intro: "Brochures are expensive to print and slow to replace, yet the information they point to changes constantly. QR codes built on PRL.gg short links keep a brochure current and show which pages readers actually act on.",
    audience: "Marketing teams producing brochures, catalogues, prospectuses and sales literature.",
    intent: "commercial",
    capabilities: ["qr", "destination-edit", "analytics", "multi-slugs", "bulk", "link-status"],
    sections: [
      {
        heading: "Why Brochures Go Out Of Date",
        body: [
          "A brochure is designed once and handed out for months, sometimes years. Prices, availability, video content and contact pages change in that time. A static URL printed on page six cannot keep up, and readers who follow it lose confidence in the whole document.",
          "Brochures also leave little trace. You know how many were printed, but not which sections prompted anyone to find out more.",
        ],
      },
      {
        heading: "One Code Per Section",
        body: [
          "Give each section or product spread its own short link and QR code. For example, a hypothetical property developer's brochure might carry separate codes for floor plans, a video tour and a viewing request form.",
          "Each code reports scans as its own source, so after a few weeks you can see which spreads draw interest and which are skimmed. That is useful evidence when the next edition is planned.",
        ],
      },
      {
        heading: "Producing Many Codes Efficiently",
        body: [
          "A catalogue can need dozens of codes. Bulk upload creates short links, slugs and QR codes for every row in a CSV or Excel file, and the Links list filters by QR code so you can check which links already have one made.",
          "Download codes as SVG for print-quality output, or with a branded frame that adds a short call to action. QR colours can be set to suit the brochure's palette, and PRL.gg scan-tests its designs before offering them.",
        ],
        bullets: [
          "A distinct, scannable code for each section",
          "SVG for print, PNG for digital versions",
          "Colours and frames that match the design",
        ],
      },
      {
        heading: "Keeping A Printed Edition Alive",
        body: [
          "When a product is withdrawn or a page moves, change the destination and the printed code follows. When an edition is finally retired, its links can be pointed at the new edition rather than left to fail.",
          "The Links list shows each link's state, Active, Expired, Protected or Disabled, which makes a periodic check of a brochure's codes quick.",
        ],
      },
      {
        heading: "Recommended Setup For A Brochure",
        body: [
          "A brochure with several codes needs a little more planning than a single poster, because each code should report on its own section and stay correct for the life of the edition.",
        ],
        steps: [
          { title: "Map Sections To Pages", body: "List each brochure section and the web page it should lead to, such as specifications, pricing or a booking form." },
          { title: "Name Slugs By Edition And Section", body: "Use a pattern such as PRL.gg/b26-pricing so links are easy to find and clearly belong to one edition." },
          { title: "Create Them In Bulk", body: "Prepare a file with one row per section and use bulk upload to create the links and QR codes together." },
          { title: "Match The Design", body: "Set QR colours to suit the brochure while keeping strong contrast, and use the designs PRL.gg has scan-tested." },
          { title: "Proof And Scan", body: "Scan every code on the printed proof before approving the full run." },
        ],
      },
      {
        heading: "Worked Example: A Property Developer's Sales Brochure",
        body: [
          "Example scenario: a developer prints a brochure for a new block of flats, with codes for the floor plans, the specification, the show-flat booking page and the local area guide. Each code is a separate short link in the development's campaign.",
          "Illustrative figures only: after a month, the floor plans and booking codes might be scanned far more than the area guide, which tells the sales team what buyers want first. When the show flat closes and viewings move to the sales office, the developer edits one destination. The thousands of brochures already handed out keep working, and the next edition can give the area guide less space.",
        ],
      },
    ],
    faqs: [
      { q: "How Many QR Codes Can One Brochure Carry?", a: "As many as the design allows. Each code is its own short link, so every section reports separately in analytics." },
      { q: "Can Brochure Codes Match Our Brand Colours?", a: "QR colours can be set, and designs are scan-tested before being offered. Keep good contrast between the code and its background." },
      { q: "How Do I Know A Brochure Is Still Being Used?", a: "Scans keep appearing in analytics as they happen. The click timeline shows whether an edition is still active months after printing." },
      { q: "Will A Printed QR Code Ever Need Replacing?", a: "Not because the destination changed. The code encodes the short link, and the short link's destination can be edited at any time." },
      { q: "Can I See Scans Per Page Of The Brochure?", a: "Yes, if each page or section has its own short link. Scans then report separately for each one." },
      { q: "How Do I Make Dozens Of Codes At Once?", a: "Use bulk upload with one row per section. PRL.gg creates the short links and QR codes in one pass." },
      { q: "Can The QR Code Match Our Colours?", a: "Yes. QR colours can be set, and the offered designs are scan-tested before you download them." },
    ],
    related: ["product/qr-code-generator", "qr-codes/qr-code-colours", "qr-codes/qr-scan-testing", "industries/real-estate", "use-cases/print-marketing"],
    status: "verified",
  },
  {
    slug: "use-cases/client-campaign-reporting",
    category: "use-cases",
    template: "use-case",
    title: "Client Campaign Reporting",
    seoTitle: "Reporting Link Results To Clients",
    description: "Prepare clear client reports from PRL.gg campaign analytics: totals, channel splits, countries, trends and comparisons with earlier periods.",
    eyebrow: "Reporting",
    intro: "Clients want to know what their campaign achieved, in terms they can follow. PRL.gg's campaign and link analytics give you a consistent basis for that conversation.",
    audience: "Agency account managers, freelancers and in-house teams who report results to clients or stakeholders.",
    intent: "commercial",
    capabilities: ["analytics", "campaigns", "crediting", "workspaces", "logs", "issues"],
    sections: [
      {
        heading: "What Good Link Reporting Answers",
        body: [
          "A useful client report answers three questions: how many people did the campaign reach, which channels did the work, and is this better or worse than before. Raw click totals answer only the first, and not very well.",
          "Answering all three depends on how links were set up. Separate links per channel and a single campaign for the work are what make the later report straightforward.",
        ],
      },
      {
        heading: "Building The Report",
        body: ["A repeatable structure keeps reports comparable from one month to the next."],
        steps: [
          { title: "Set The Period", body: "Choose daily, weekly, monthly or a custom date range that matches the reporting cycle." },
          { title: "Lead With The Campaign Total", body: "Read the campaign as one number: clicks and unique visitors." },
          { title: "Split By Channel", body: "Show each link's contribution and the traffic sources report." },
          { title: "Add Context", body: "Compare with the previous span or the same months last year." },
          { title: "Note Audience Detail", body: "Countries, devices and browsers where they matter to the client." },
        ],
      },
      {
        heading: "Accounting For Timezones And Credits",
        body: [
          "The workspace timezone setting affects dashboard days, link dates and report periods. Setting it to the client's timezone avoids awkward conversations about why a launch-day figure differs from theirs.",
          "Where a campaign involves partners, top referrers, affiliates and coupons appear in the dashboard, Analytics and reports, giving the client a partner-level view without extra spreadsheets.",
        ],
      },
      {
        heading: "Explaining Anomalies Honestly",
        body: [
          "PRL.gg counts a link opened once as one click; browser prefetching and restored tabs do not add extra clicks. That makes figures easier to defend. Where clicks came mostly from an unexpected site, the Issues page records the mismatch, which is worth mentioning rather than hiding.",
          "Activity logs offer date filters, search and export, which can help when a client asks who changed something on their links and when.",
        ],
      },
      {
        heading: "A Recommended Monthly Reporting Routine",
        body: [
          "Reports are more trusted when they are produced the same way every time. A fixed routine also makes it easier for a colleague to take over a client's report at short notice.",
        ],
        steps: [
          { title: "Confirm The Period And Timezone", body: "Set the date range and check the workspace timezone, which decides where each reported day begins and ends." },
          { title: "Start At Campaign Level", body: "Record the campaign's clicks and unique visitors and compare them with the previous span or the same months last year." },
          { title: "Drill Into Channels", body: "Note which links, sources and countries carried the result, and which underperformed." },
          { title: "Resolve Issues First", body: "Check the Issues page for source mismatches and decide whether each is expected before presenting the numbers." },
          { title: "Write The Narrative", body: "Explain what changed, why you think it changed and what you recommend next, in plain language." },
        ],
      },
      {
        heading: "Worked Example: Explaining A Quiet Month",
        body: [
          "Example scenario: a client's campaign shows fewer clicks this month than last. Before the call, the account manager compares the same months last year and sees a similar seasonal dip, then drills into links and finds that one partner placement simply ended.",
          "Illustrative only: the report then says that overall traffic followed the usual seasonal pattern, that the remaining channels held steady in unique visitors, and that the missing partner placement accounts for most of the gap. That is a more useful conversation than a single falling number, and it rests on figures the client can follow.",
        ],
      },
    ],
    faqs: [
      { q: "How Do I Handle A Client Who Wants Weekly And Monthly Views?", a: "The Overview Performance chart switches between daily, weekly, monthly and yearly trends or any custom range, so the same campaign can be read at both levels." },
      { q: "What If A Client Disputes A Number?", a: "Explain the basis: the date range, the workspace timezone and that repeat loads from prefetching or restored tabs are not counted. Link history can show whether anything changed during the period." },
      { q: "Can I Export Data For A Client Report?", a: "Links can be downloaded as a ready Bulk Upload file once there are more than 50, and the Logs page supports export. Confirm with PRL.gg which analytics exports suit your reporting format." },
      { q: "Should I Report Clicks Or Unique Visitors?", a: "Both. Clicks show total activity, while unique visitors show how many different people were reached. Presenting them together avoids overstating results." },
      { q: "How Do I Report On Affiliates Or Coupons For A Client?", a: "Analytics and reports show top referrers, affiliates and coupons, so credited partners can be summarised alongside channels." },
      { q: "Can Clients Log In To See Their Own Reports?", a: "Access is governed by workspace roles, including a Viewer role. Confirm the right arrangement for external clients with PRL.gg before granting access." },
      { q: "Can I Compare This Month With Last Year?", a: "Yes. The Overview Performance chart compares any range with the previous span or the same months last year." },
      { q: "Does PRL.gg Produce Branded PDF Reports?", a: "Branded report exports are not documented. Use the analytics views as the source for your own report format." },
      { q: "Why Might My Numbers Differ From The Client's Site Analytics?", a: "The two measure different moments: the click versus the page view. Ad blockers, timezones and pages that fail to load all create gaps." },
      { q: "Can I Report On A Single Country?", a: "Yes. Every Analytics tab has a country filter, which helps when a client only cares about one market or wants regions reported separately." },
    ],
    related: ["analytics/campaign-analytics", "analytics/period-comparison", "analytics/custom-date-ranges", "guides/compare-performance-periods", "use-cases/agencies"],
    status: "needs-client-input",
  },
  {
    slug: "use-cases/lead-generation",
    category: "use-cases",
    template: "use-case",
    title: "Lead Generation",
    seoTitle: "Short Links For Lead Forms And Landing Pages",
    description: "Send traffic to forms and landing pages through tracked short links, so every lead source is tagged and every form link can be fixed or retired.",
    eyebrow: "Lead Generation",
    intro: "Lead generation lives or dies by knowing where good enquiries come from. Routing every form and landing page link through PRL.gg keeps sources tagged and gives you a single place to fix them.",
    audience: "Demand generation, sales development and marketing teams driving traffic to forms and landing pages.",
    intent: "commercial",
    capabilities: ["utm", "multi-slugs", "destination-edit", "analytics", "issues", "create-link-steps", "geo-rules", "password"],
    sections: [
      {
        heading: "Where Lead Attribution Breaks",
        body: [
          "Forms usually capture UTM parameters from the page URL. If a link is shared without them, or with a typo, the lead arrives labelled as direct or unknown and the channel that produced it gets no credit.",
          "Landing pages also change often. Testing a new form or retiring an old offer can leave links in ads, posts and email signatures pointing at pages that no longer exist.",
        ],
      },
      {
        heading: "Tag Once, Reuse Everywhere",
        body: [
          "Build each lead source as a short link carrying the full set of UTM parameters. Your form receives the tags on every visit, while the person sharing the link only ever handles the short version.",
          "The Create link flow shows every UTM tag as you build the link, and Test destination checks the page and shows its name before you save. That small check catches links pointing at the wrong form.",
        ],
        bullets: [
          "Full UTM tags behind every short link",
          "A slug per source, all pointing to the same form",
          "Test destination before saving",
        ],
      },
      {
        heading: "Swapping Forms Without Losing Traffic",
        body: [
          "When you replace a landing page, for example to test a shorter form, change the destination of the existing links. Ads, posts and signatures keep working and the tags are preserved, so your lead reports remain continuous.",
          "PRL.gg also scans links for health and marks them as working, broken or with warnings, which helps you notice a form that has gone offline before the leads dry up.",
        ],
      },
      {
        heading: "Reading Lead Traffic",
        body: [
          "PRL.gg reports clicks, unique visitors, sources, countries and devices for each link. Compare those with form submissions in your own system to see conversion by source.",
          "For example, a hypothetical training provider could find that a webinar link drives fewer clicks than a social post but far more completed enquiries, which is a reason to invest in the former.",
        ],
      },
      {
        heading: "Recommended Setup For Lead-Generation Links",
        body: [
          "The aim is that every route to a form arrives with a clear source attached, and that the form can be replaced without breaking any of those routes.",
        ],
        steps: [
          { title: "List The Entry Points", body: "Note every place that leads to a form: ads, emails, partner pages, events, printed material and sales signatures." },
          { title: "Create A Link For Each", body: "Use saved places so utm_source and utm_medium are identical every time the same channel is used." },
          { title: "Group By Campaign", body: "Put links for one offer, such as a guide download, in one campaign to read the total." },
          { title: "Test The Destinations", body: "Run Test destination on each link and repeat after any website change." },
          { title: "Watch Link Health", body: "Review health scans so a broken form page is found before the leads dry up." },
        ],
      },
      {
        heading: "Worked Example: A Downloadable Guide",
        body: [
          "Example scenario: a software consultancy offers a guide in exchange for contact details. It promotes the guide through LinkedIn posts, a partner newsletter, a webinar slide and a trade-show stand, each with its own short link to the same form.",
          "Halfway through the quarter the form moves to a new page. The marketing lead edits one destination per link and nothing in market breaks. Illustrative figures only: PRL.gg might show the partner newsletter bringing the most visitors, while the consultancy's own records show the trade-show visitors converting best. Putting both views side by side tells a fuller story than either alone.",
        ],
      },
    ],
    faqs: [
      { q: "Can Sales Staff Have Their Own Lead Links?", a: "Yes. Create a link per person, or credit links to people as referrers, so enquiries from signatures and personal outreach can be told apart." },
      { q: "How Do I Stop Mistyped Sources Splitting My Reports?", a: "Use saved places for each source, and rely on the source check, which warns before saving when the chosen source does not match the URL." },
      { q: "How Do UTM Tags Reach My Lead Records?", a: "The tags travel to the destination page. Whether they are stored with the lead depends on your form or website, which must capture them." },
      { q: "Can I Find Links That Send No Traffic?", a: "Yes. The Links list highlights links with no clicks yet over 7, 30 or 90 days, which helps retire placements that are not working." },
      { q: "What If A Form Page Breaks?", a: "Health scans flag broken destinations. Point the affected links at a working page straight away, and every placement follows." },
      { q: "Does PRL.gg Capture Leads Or Form Submissions?", a: "No. PRL.gg handles the link and the click. The form and the lead record live in your own website or system." },
      { q: "Will UTM Tags Reach My Form?", a: "Yes. The tags are part of the destination URL, so the landing page receives them on every visit through the short link." },
      { q: "Can I Restrict A Lead Form To Certain Countries?", a: "Links can allow or block visitors by country, which suits offers that are only available in some regions." },
      { q: "How Do I Know If A Landing Page Breaks?", a: "PRL.gg scans links for health and flags broken links, so check link health regularly during a campaign." },
      { q: "Can I Gate A Lead Magnet Behind A Password?", a: "Yes, if it suits the offer. A password can be added to any link and visitors enter it before the redirect resolves." },
    ],
    related: ["product/utm-tracking", "destinations/test-destination", "platform/link-health", "guides/add-utm-parameters", "use-cases/sales-teams"],
    status: "verified",
  },
  {
    slug: "use-cases/product-launches",
    category: "use-cases",
    template: "use-case",
    title: "Product Launches",
    seoTitle: "Launch-Day Short Links Across Every Channel",
    description: "Prepare launch links in advance with bulk upload, a campaign and saved UTM places, then watch live clicks and adjust destinations as launch day unfolds.",
    eyebrow: "Launches",
    intro: "A launch compresses weeks of planning into a single day. PRL.gg lets you prepare every channel link beforehand and stay in control when the announcement goes out.",
    audience: "Product marketing and launch teams coordinating announcements across many channels.",
    intent: "commercial",
    capabilities: ["bulk", "campaigns", "utm", "analytics", "destination-edit", "team", "link-history"],
    sections: [
      {
        heading: "What Launch Day Demands",
        body: [
          "On launch day, links appear simultaneously in a press note, a newsletter, social posts, partner announcements and perhaps a printed invitation. Nobody has time to build links by hand, and a single broken link in the main announcement is costly.",
          "Teams also need answers quickly: which channel is working, whether the landing page is coping, and whether anything should be changed before the afternoon posts go out.",
        ],
      },
      {
        heading: "Preparing Links In Advance",
        body: [
          "Create a launch campaign first. Then prepare a file with one row per channel and placement, including slugs and UTM values, and import it through bulk upload. PRL.gg creates the short links, UTM sets and QR codes in one pass, and flags rows whose source does not match their URL.",
          "Point every link at a holding page until launch, then change the destinations to the live page when the announcement goes out. Every link already scheduled in posts and emails follows.",
        ],
        bullets: [
          "One launch campaign",
          "Channel links created in bulk from a single file",
          "Destinations switched to the live page at launch time",
        ],
      },
      {
        heading: "Watching The Day Unfold",
        body: [
          "Click counts update on their own as clicks arrive, without refreshing. The click timeline shows the shape of the day, and the campaign view totals every channel, so you can see within the first hour which announcements are carrying the launch.",
          "If a channel underperforms, the data is there to support a change: an extra post, a different call to action, or a new placement given its own slug.",
        ],
      },
      {
        heading: "Coordinating The Launch Team",
        body: [
          "Roles decide who can create, edit, disable or view links, which matters when several people are working at speed. Link history records who changed what and when, so a destination edited in a hurry can be checked and reversed if needed.",
          "Afterwards, compare the launch period with earlier launches using the Overview Performance chart.",
        ],
      },
      {
        heading: "A Launch-Week Checklist",
        body: [
          "A launch is a series of small tasks that all need to happen in the right order. Working back from the announcement keeps the links from becoming the last-minute problem.",
        ],
        steps: [
          { title: "Two Weeks Before", body: "Agree slugs, campaign name and saved places; prepare the bulk upload file with one row per channel." },
          { title: "One Week Before", body: "Create all links pointing at a holding page, download QR codes and hand links to each channel owner." },
          { title: "The Day Before", body: "Test every destination and confirm roles so only the launch lead can change live links." },
          { title: "Launch Moment", body: "Switch destinations to the live product page and watch click counts update as traffic arrives." },
          { title: "The Week After", body: "Review sources, devices and countries, and resolve any issues before writing the launch summary." },
        ],
      },
      {
        heading: "Worked Example: A Hardware Product Goes On Sale",
        body: [
          "Example scenario: a small electronics company launches a new speaker. Press releases, a newsletter, partner retailers and social posts each carry their own short link, created in one bulk upload a week ahead and pointing at a teaser page.",
          "At nine in the morning, the launch lead edits the destinations to the product page. Within minutes, real-time click counts show which channels are moving. Illustrative only: if one retailer's link barely moves, the team checks it and finds the retailer has not yet published, a problem solved with a phone call rather than discovered at the end-of-month review.",
        ],
      },
    ],
    faqs: [
      { q: "How Should We Split Links For Press And Partners?", a: "Give each publication or partner its own link inside the launch campaign. That shows who actually published and how much traffic each sent." },
      { q: "Can I Check The Upload Worked Before Launch Day?", a: "Yes. Recent uploads shows who uploaded each file and how many links were created, skipped or failed, and you can open an upload to see each row's result." },
      { q: "Can I See Launch Traffic As It Happens?", a: "Yes. Click counts update on their own as clicks arrive, without refreshing the page." },
      { q: "What If The Product Page Is Not Ready On Time?", a: "Keep links pointed at the holding page until it is ready, then edit the destinations. Nothing already published needs changing." },
      { q: "How Do We Stop Accidental Changes On Launch Day?", a: "Use roles to limit who can edit live links, and rely on link history to trace any change that does happen." },
      { q: "Can I Create All Launch Links Before The Day?", a: "Yes. Use bulk upload to create them in advance, pointed at a holding page, and switch the destinations when you launch." },
      { q: "Can Several Colleagues Work On Launch Links At Once?", a: "Yes. Team roles set who can create, edit, disable or view links, and link history shows every change." },
      { q: "How Soon Will I See Launch Clicks?", a: "Click counts update as clicks arrive, without refreshing the page." },
      { q: "Can I Schedule A Link To Go Live At A Set Time?", a: "Scheduling of a start time is not documented. Expiry dates are, so plan to share or switch destinations at launch time." },
      { q: "What If A Bulk Row Has The Wrong Source?", a: "Rows whose source does not match their URL are created as warnings, and Download Errors & Warnings lists them so you can review each one." },
    ],
    related: ["product/bulk-link-creation", "bulk/bulk-for-large-campaigns", "analytics/real-time-click-counts", "guides/build-a-campaign", "use-cases/product-promotions"],
    status: "verified",
  },
  {
    slug: "use-cases/linkedin-outreach",
    category: "use-cases",
    template: "use-case",
    title: "LinkedIn Outreach",
    seoTitle: "Professional Short Links For LinkedIn Posts And Messages",
    description: "Share clear, professional short links in LinkedIn posts, messages and profiles, and see which outreach actually drives visits to your content.",
    eyebrow: "LinkedIn",
    intro: "LinkedIn is a professional setting, and the links you share there reflect on you. PRL.gg keeps them readable and shows whether your posts and messages are prompting anyone to click.",
    audience: "Founders, consultants, sales professionals and B2B marketers who share content on LinkedIn.",
    intent: "commercial",
    capabilities: ["custom-slugs", "branded-links", "utm", "analytics", "sharing", "notifications", "issues", "password", "click-limit"],
    sections: [
      {
        heading: "Why LinkedIn Links Deserve Care",
        body: [
          "A link in a LinkedIn message is read by a person deciding whether you are worth their time. An unreadable tracking URL looks careless; a clear one such as PRL.gg/proposal or PRL.gg/report looks deliberate.",
          "LinkedIn activity is also spread thinly across posts, comments, messages, profile sections and event pages, so it is easy to lose track of which effort produced a visit.",
        ],
      },
      {
        heading: "Separating Posts From Messages",
        body: [
          "Use one slug for public posts and another for direct outreach, both pointing at the same page and tagged with utm_source=linkedin and different utm_medium or utm_content values. Your site analytics can then distinguish broadcast interest from replies to personal messages.",
          "For example, a consultant sharing a new guide could use PRL.gg/guide in a post and PRL.gg/guide-dm in messages, and see after a week which approach produced more unique visitors.",
        ],
      },
      {
        heading: "Knowing When Someone Clicks",
        body: [
          "PRL.gg sends one daily notification summarising clicks across your links and naming the busiest, and the Notifications page lists each link's activity. For outreach, that is a gentle signal of which conversations are worth following up.",
          "Analytics add countries, devices and the click timeline, which can show whether a post is still being read days after it went up.",
        ],
        note: "PRL.gg reports on clicks, not on who the individual visitor was. Use it to judge interest in a link, not to identify people.",
      },
      {
        heading: "Keeping Sources Honest",
        body: [
          "Links shared on LinkedIn are often copied elsewhere. If a link tagged for another network is mostly clicked from LinkedIn, PRL.gg raises an issue suggesting a dedicated LinkedIn link, which keeps reporting accurate.",
          "One tap copies or shares a link to LinkedIn from PRL.gg when you are ready to post.",
          "For material meant for one prospect, you can protect a link with a password or limit it to a set number of clicks before sharing it.",
        ],
      },
      {
        heading: "Recommended Setup For LinkedIn Activity",
        body: [
          "LinkedIn activity usually splits into public posts, comments, direct messages and profile links. Each behaves differently, so each deserves its own short link.",
        ],
        steps: [
          { title: "Profile Link", body: "Use a stable, readable slug in your profile, such as PRL.gg/yourname-work, and change its destination as your focus changes." },
          { title: "Post Links", body: "Create a link per post or series, tagged with a LinkedIn saved place, so public reach reports separately." },
          { title: "Message Links", body: "Use separate links for direct messages, so a handful of personal clicks are not lost among post traffic." },
          { title: "Daily Check", body: "Read the daily notification to see which link was busiest and follow up while the conversation is fresh." },
        ],
      },
      {
        heading: "Worked Example: A Consultant Sharing An Article",
        body: [
          "Example scenario: an independent consultant writes an article on supply-chain planning and shares it in a LinkedIn post, in comments on a relevant discussion and in messages to a few prospective clients. She uses PRL.gg/plan-post, PRL.gg/plan-comment and PRL.gg/plan-dm, all pointing at the same article.",
          "Illustrative figures only: the post link might gather the most clicks, while the message link shows a few unique visitors on desktop during working hours. Those few clicks are a reasonable prompt for a polite follow-up message. A week later, the Issues page flags that the post link is being clicked from another site, revealing that someone shared the article in a newsletter.",
        ],
        note: "PRL.gg reports clicks, devices and countries, not who clicked. Treat a click on a message link as a signal of interest, not an identification.",
      },
    ],
    faqs: [
      { q: "Will A Short Link Look Unprofessional On LinkedIn?", a: "A readable slug usually looks more considered than a long tracking URL, because people can see what it points to before they click." },
      { q: "Should I Put The Link In The Post Or In A Comment?", a: "Either works with PRL.gg. If you try both, give each its own link so you can compare them over the same period." },
      { q: "Can I Use LinkedIn Links In My Email Signature Too?", a: "Yes, but a separate signature link keeps email traffic distinct from LinkedIn traffic. Both can point at the same page." },
      { q: "Does PRL.gg Post To LinkedIn For Me?", a: "No. Sharing to LinkedIn is a one-tap copy or share shortcut; there is no posting or messaging integration." },
      { q: "Can I See Who Clicked My Link?", a: "No. PRL.gg reports clicks, unique visitors, countries, devices and browsers, not the identity of individual visitors." },
      { q: "How Do I Compare Posts With Direct Messages?", a: "Give each its own slug pointing to the same page and compare their clicks and unique visitors." },
      { q: "Can I Put A Short Link In My Profile?", a: "Yes. Any PRL.gg link can be used anywhere LinkedIn accepts a link, including profile and featured sections." },
      { q: "Should I Use My Name In The Slug?", a: "It can help in personal outreach. A slug that includes your name or company tells the recipient who the link is from before they open it." },
    ],
    related: ["url-shortening/branded-short-links", "product/link-sharing", "platform/notifications", "use-cases/sales-teams", "use-cases/social-media-marketing"],
    status: "verified",
  },
  {
    slug: "use-cases/instagram-marketing",
    category: "use-cases",
    template: "use-case",
    title: "Instagram Marketing",
    seoTitle: "Short Links For Instagram Bios, Stories And DMs",
    description: "Use PRL.gg links and a profile page for your Instagram bio, separate links for stories and DMs, and analytics that show which placement drives visits.",
    eyebrow: "Instagram",
    intro: "Instagram limits where links can appear, so each placement matters. PRL.gg gives the bio, stories and direct messages their own links and shows which of them earns attention.",
    audience: "Brands, shops and creators who market through Instagram.",
    intent: "commercial",
    capabilities: ["profiles", "multi-slugs", "utm", "analytics", "destination-edit", "issues", "sharing"],
    sections: [
      {
        heading: "The Bio Link Bottleneck",
        body: [
          "Instagram's most visible link sits in the bio, and it has to serve everything: the latest product, the newsletter, the booking page. Changing it every time a post goes up is tedious, and the old caption that says 'link in bio' soon points nowhere relevant.",
          "Stories and direct messages offer more places for links, but they report poorly unless each placement is distinguishable.",
        ],
      },
      {
        heading: "A Profile Page In The Bio",
        body: [
          "Put a PRL.gg profile page in the bio. It gathers links, social icons and blocks on one mobile-friendly page, with templates for Creator, Business, Personal or Event use and a live preview while you design.",
          "Profile analytics report visits, unique visitors and clicks per link and per social icon, so you can see which item on the page your Instagram audience actually wants.",
        ],
      },
      {
        heading: "Separate Links For Stories And DMs",
        body: [
          "Give stories and direct messages their own slugs pointing to the relevant page, tagged with utm_source=instagram and a medium or content value for the placement. A hypothetical boutique might use PRL.gg/new-story for a story link sticker and PRL.gg/new-dm when replying to enquiries.",
          "Because destinations can be edited, the same story slug can be reused for each week's highlight without creating new links.",
        ],
        bullets: [
          "Bio: one profile page link",
          "Stories: a dedicated slug per recurring feature",
          "DMs: a slug reserved for one-to-one replies",
        ],
      },
      {
        heading: "Keeping The Data Clean",
        body: [
          "Instagram links are often reshared to other networks. If a link tagged for Instagram is mostly clicked from somewhere else, PRL.gg raises an issue with options to create a link for the real source or mark the traffic as expected.",
          "One tap copies or shares a link to Instagram from PRL.gg, ready to paste into a sticker or message.",
        ],
      },
      {
        heading: "Recommended Setup For An Instagram Account",
        body: [
          "A clear structure keeps Instagram links manageable as the account grows: one permanent bio destination, plus short-lived links for stories, messages and individual campaigns.",
        ],
        steps: [
          { title: "Build The Profile Page", body: "Create a Creator or Business profile with your key links, social icons and a cover photo, previewed on mobile." },
          { title: "Put It In The Bio", body: "Use the profile as the single bio link and update its contents rather than changing the bio itself." },
          { title: "Create Story Links", body: "Give each story campaign its own slug, such as PRL.gg/drop-story, so it reports apart from the bio." },
          { title: "Prepare DM Links", body: "Keep a short link ready for replies to common questions, tagged so message traffic is separate." },
          { title: "Review Weekly", body: "Check profile analytics for clicks per link and per social icon, and story links for their click timeline." },
        ],
      },
      {
        heading: "Worked Example: A Jewellery Maker's New Collection",
        body: [
          "Example scenario: a jewellery maker launches a collection on Instagram. The profile page gets a new top link to the collection, a story sequence uses PRL.gg/rings-story, and replies to direct messages use PRL.gg/rings-dm, all leading to the collection page.",
          "Illustrative figures only: profile analytics might show the collection link outperforming the older shop link, while the story link peaks on launch evening and fades within a day. The maker learns to post stories when the collection goes live and to keep the profile link at the top for the following weeks. When the collection sells out, the destinations move to the waiting list.",
        ],
      },
    ],
    faqs: [
      { q: "Why Do Some Instagram Clicks Show Another Referrer?", a: "In-app browsers and reshares can change how a click arrives. If a link's clicks mostly come from a different site than its source, the Issues page flags it so you can decide what to do." },
      { q: "Can I Design The Profile To Match My Feed?", a: "Profiles offer 10 web fonts, header layouts, photo sizes, social icon styles and link thumbnails, with a live mobile preview." },
      { q: "Can I See Which Social Icons People Tap On My Profile?", a: "Yes. Profile analytics show clicks per link and per social icon, along with visits, unique visitors, countries, devices and browsers." },
      { q: "Do Story Links Need UTM Tags?", a: "They are not required, but tagging story links with a saved place means your website analytics can separate story visits from bio visits." },
      { q: "Can I Share A Link To Instagram From PRL.gg?", a: "There is a one-tap copy or share option for Instagram. PRL.gg does not post to Instagram or connect to your account." },
      { q: "Can A PRL.gg Profile Replace My Link-In-Bio Tool?", a: "PRL.gg profiles are link-in-bio pages with links, social icons, blocks, templates and analytics. Whether they cover everything you use today depends on your setup." },
      { q: "How Do I Track Story Links Separately?", a: "Use a dedicated slug for story stickers, tagged for Instagram, and compare it with your bio and DM links." },
      { q: "Does PRL.gg Connect To My Instagram Account?", a: "No. You paste or share PRL.gg links into Instagram; there is no account integration." },
      { q: "Will Instagram Traffic Show As A Source?", a: "Each link reports traffic sources and referrers. A link only used on Instagram, tagged as such, makes attribution clear even when referrer data is limited." },
      { q: "Can My Profile Page Show My Other Social Accounts?", a: "Yes. Profiles support social icons for many platforms, including Pinterest, Snapchat, Discord and Bluesky, and report clicks per icon." },
    ],
    related: ["platform/profiles", "profiles/profile-analytics", "slugs/channel-specific-slugs", "use-cases/social-media-marketing", "use-cases/creators"],
    status: "verified",
  },
  {
    slug: "use-cases/youtube-creators",
    category: "use-cases",
    template: "use-case",
    title: "YouTube Creators",
    seoTitle: "Short Links For YouTube Descriptions And Sponsors",
    description: "Use short, speakable PRL.gg links in YouTube descriptions, pinned comments and sponsor reads, with separate tracking for each placement and sponsor.",
    eyebrow: "YouTube",
    intro: "Videos stay online for years, and the links in them have to keep up. PRL.gg gives YouTube creators short links that can be spoken on camera, tracked per placement and redirected long after upload.",
    audience: "YouTube creators and channel teams who link to products, sponsors, newsletters and other content.",
    intent: "commercial",
    capabilities: ["custom-slugs", "multi-slugs", "destination-edit", "crediting", "analytics", "issues"],
    sections: [
      {
        heading: "Links In A Long-Lived Medium",
        body: [
          "A popular video can keep earning views for years. The description links written on upload day, however, often point to products that have been discontinued, sponsor offers that have ended or pages that have moved. Editing hundreds of old descriptions is rarely realistic.",
          "Links also need to work out loud. A sponsor read or a quick mention on camera only succeeds if viewers can remember and type the address.",
        ],
      },
      {
        heading: "Speakable Slugs",
        body: [
          "A custom slug such as PRL.gg/gear or PRL.gg/yourname-news is easy to say and easy to show on screen. Viewers watching on a television can type it on their phone without pausing the video.",
          "Because the slug stays fixed while the destination can change, the same 'gear' link mentioned across a whole back catalogue can be kept pointing at your current kit list.",
        ],
      },
      {
        heading: "Placements And Sponsors",
        body: [
          "Use separate slugs for the description, the pinned comment and the spoken mention, all leading to the same page. That shows which placement viewers actually use, which is useful when deciding where to put the next call to action.",
          "For sponsors, give each a dedicated link and credit it through the affiliate field. Reports then show clicks per sponsor, and a coupon can be attached with utm_coupon_code if the sponsor provides one.",
        ],
        bullets: [
          "Description link",
          "Pinned comment link",
          "Spoken or on-screen link",
          "A credited link per sponsor",
        ],
      },
      {
        heading: "Keeping The Back Catalogue Working",
        body: [
          "Periodically review your links. PRL.gg scans links for health and marks them as working, broken or with warnings, and the Links list highlights links with no clicks yet. Redirect any broken or stale link to a current page and every old video benefits at once.",
          "When a sponsorship ends, point the sponsor's link to your own page rather than leaving a broken offer in old descriptions.",
        ],
      },
      {
        heading: "Recommended Setup For A YouTube Channel",
        body: [
          "A channel accumulates links quickly: in descriptions, pinned comments, end screens and spoken mentions. A simple structure keeps the back catalogue manageable for years.",
        ],
        steps: [
          { title: "Create Channel-Wide Evergreen Links", body: "Use stable slugs for your shop, newsletter and community, and reuse them in every description." },
          { title: "Add Video-Specific Links Where It Matters", body: "For tutorials or reviews, give the key resource its own slug so you can see which video drives interest." },
          { title: "Credit Sponsors", body: "Give each sponsor a credited link per video, so their report is clean and comparable." },
          { title: "Choose Speakable Slugs", body: "Say the slug aloud before recording; if it needs spelling out, choose a simpler word." },
          { title: "Review Older Videos", body: "Use link health and the no-clicks view to find links in old uploads that need a new destination." },
        ],
      },
      {
        heading: "Worked Example: A Sponsored Tech Review",
        body: [
          "Example scenario: a tech reviewer publishes a sponsored video about a keyboard. The sponsor's link, PRL.gg/keys, is spoken on camera and placed in the description, while PRL.gg/keys-pin goes in the pinned comment. Both are credited to the sponsor as an affiliate.",
          "Illustrative figures only: the sponsor report might show most clicks from the description in the first week and a steady trickle for months afterwards. When the keyboard is replaced by a newer model, the reviewer and sponsor agree a new destination, and the video keeps sending viewers somewhere useful instead of to a discontinued product page.",
        ],
      },
    ],
    faqs: [
      { q: "How Do I Find Broken Links In Old Videos?", a: "PRL.gg scans links for health and marks them as working, broken or with warnings. Fix a broken one by editing its destination." },
      { q: "When Do Viewers Click Most?", a: "The clicks heatmap on each link switches between month-wise and time-wise views, showing which periods and hours bring the most clicks." },
      { q: "Should I Use One Link For The Description And Pinned Comment?", a: "Separate links let you see which placement viewers use. They can point at the same page, so the setup takes little extra time." },
      { q: "How Do I Give A Sponsor Their Results?", a: "Credit the sponsor's links to them and share clicks, unique visitors and countries for the agreed period from Analytics." },
      { q: "Can I Fix A Link In A Video I Cannot Re-Upload?", a: "Yes. Edit the short link's destination and the spoken mention, description and comment all follow." },
      { q: "Does PRL.gg Connect To My YouTube Channel?", a: "No. You paste PRL.gg links into descriptions and comments as usual. There is no channel integration." },
      { q: "Can I Update Links In Old Videos Without Editing Them?", a: "Yes. Edit the destination of the short link and every video that contains it now leads to the new page." },
      { q: "How Do I Report Clicks To A Sponsor?", a: "Give the sponsor their own credited link and share its clicks, unique visitors and countries for the agreed period." },
      { q: "Which Placement Gets The Most Clicks?", a: "Give each placement its own slug pointing to the same page and compare them in analytics." },
      { q: "Can Viewers Type The Link From A TV Screen?", a: "A short, word-based slug is designed for exactly that: easy to read on screen and type on a phone." },
    ],
    related: ["use-cases/creators", "slugs/personal-name-slugs", "destinations/evergreen-links", "analytics/referrer-affiliate-reporting", "url-shortening/memorable-links"],
    status: "verified",
  },
  {
    slug: "use-cases/podcast-promotion",
    category: "use-cases",
    template: "use-case",
    title: "Podcast Promotion",
    seoTitle: "Short Links For Podcast Mentions And Show Notes",
    description: "Give podcast listeners short links they can remember from audio, track show notes and spoken mentions separately, and keep old episodes' links working.",
    eyebrow: "Podcasts",
    intro: "Podcasts are listened to while driving, cooking and running, rarely with a screen in view. PRL.gg links are short enough to remember from audio and flexible enough to stay correct in episodes recorded years ago.",
    audience: "Podcast hosts, producers and the brands that sponsor or promote shows.",
    intent: "commercial",
    capabilities: ["custom-slugs", "multi-slugs", "destination-edit", "crediting", "analytics", "qr", "geo-rules", "bulk"],
    sections: [
      {
        heading: "The Audio Problem",
        body: [
          "A listener hears a link once, in passing, and must remember it later. Long URLs with paths and parameters are almost impossible to recall, and spelling them out wastes airtime.",
          "Podcast episodes are also permanent. A recommendation made in episode twelve is still being heard by new listeners working through the archive.",
        ],
      },
      {
        heading: "Links That Survive Being Heard",
        body: [
          "Choose slugs that are single, unambiguous words, such as PRL.gg/listen or PRL.gg/guide. Avoid words that sound alike or need spelling. Saying 'PRL dot gg slash guide' is quick and memorable.",
          "Since the destination can be changed later, you can mention the same slug across many episodes and keep it pointing at whatever is current: the latest episode, the newsletter, or an evergreen resource.",
        ],
      },
      {
        heading: "Spoken Mentions Versus Show Notes",
        body: [
          "Use one slug for the spoken mention and another for the show notes, both leading to the same page. Comparing them shows whether listeners act on what they hear or on what they read afterwards.",
          "For sponsors, a dedicated credited link per sponsor gives you clicks to report back, and a coupon can be attached where the sponsor offers one. A hypothetical cooking podcast could give each of its three sponsors a separate, spoken slug.",
        ],
        bullets: [
          "One spoken slug per call to action",
          "A separate show-notes link",
          "A credited link for each sponsor",
        ],
      },
      {
        heading: "Promoting The Show Itself",
        body: [
          "When promoting the podcast elsewhere, on social posts, at events or on printed cards, give each channel its own link to the show page. Every link comes with a QR code, which suits printed promotion at live recordings.",
          "Analytics show countries and devices, which helps you understand where your listeners are and how they reach you.",
          "The click timeline and the click heatmap show when clicks arrive, which often reveals whether listeners respond on release day or over the following weeks.",
        ],
      },
      {
        heading: "Recommended Setup For A Podcast",
        body: [
          "Podcast links fall into three groups: the show's own links, links to things discussed in episodes, and sponsor links. Handling each consistently keeps the catalogue reliable as the episode count grows.",
        ],
        steps: [
          { title: "Show Links", body: "Create evergreen slugs for the show's website, newsletter and listening platforms, and mention them often." },
          { title: "Episode Links", body: "Use a pattern such as PRL.gg/ep42 for each episode's show notes, so spoken references stay short." },
          { title: "Sponsor Links", body: "Give each sponsor a single spoken slug and a separate show-notes link, both credited to them." },
          { title: "Test By Ear", body: "Read the slug to someone who has not seen it and check they can type it correctly." },
        ],
      },
      {
        heading: "Worked Example: A Sponsor Read Across A Series",
        body: [
          "Example scenario: a history podcast takes a sponsor for a six-episode series. The host reads PRL.gg/maps aloud in each episode, and the show notes carry PRL.gg/maps-notes. Both are credited to the sponsor as an affiliate and grouped in a campaign for the series.",
          "Illustrative figures only: the click timeline might show small rises after each release and a slow build as listeners catch up on older episodes. The spoken link may bring fewer clicks than the show-notes link, but it shows that the read itself is prompting action. When the sponsorship ends, the links point to the sponsor's general page by agreement, so later listeners are not left at a dead offer.",
        ],
      },
    ],
    faqs: [
      { q: "Can Listeners Scan A Code From Video Versions Of The Show?", a: "Yes. Display the short link's QR code on screen; scans appear in analytics like any other source." },
      { q: "Can I Promote The Podcast On A Single Page?", a: "A Creator or Personal profile can gather listening platforms, the newsletter and social icons, with analytics for each link." },
      { q: "How Do I Report A Sponsor's Results?", a: "Share clicks, unique visitors and countries for their credited links over the agreed dates, with the click timeline to show the effect of each release." },
      { q: "Can I Change A Link In An Episode Already Published?", a: "Yes. The audio stays the same, but the short link's destination can be edited whenever the page it should lead to changes." },
      { q: "Should Spoken And Written Links Be Different?", a: "Separate links show how many people acted on the spoken mention, which is useful evidence for sponsors and for planning ad reads." },
      { q: "What Makes A Good Slug For Audio?", a: "A single, common word that cannot be misspelled or misheard, ideally linked to the topic you are mentioning." },
      { q: "Can I Keep The Same Link Across Many Episodes?", a: "Yes. Mention one slug repeatedly and change its destination whenever the target changes." },
      { q: "How Can I Show A Sponsor Results?", a: "Credit a dedicated link to the sponsor and share its clicks, unique visitors and countries for the campaign period." },
      { q: "Does PRL.gg Track Podcast Downloads?", a: "No. PRL.gg measures clicks on its links. Downloads and listens are reported by your podcast host." },
      { q: "Should Guests Get Their Own Links?", a: "It can be a kind gesture and a useful measure. Give a guest a slug for their book or project, and you can tell them afterwards how many listeners followed it." },
    ],
    related: ["url-shortening/memorable-links", "slugs/how-to-choose-a-good-slug", "product/referral-and-affiliate-tracking", "destinations/evergreen-links", "use-cases/youtube-creators"],
    status: "verified",
  },
  {
    slug: "use-cases/newsletter-publishers",
    category: "use-cases",
    template: "use-case",
    title: "Newsletter Publishers",
    seoTitle: "Sponsor And Issue Links For Newsletter Publishers",
    description: "Newsletter publishers can track sponsor links per issue, credit each advertiser, compare issues over time and keep archived editions' links working.",
    eyebrow: "Newsletters",
    intro: "A newsletter's value to sponsors depends on clicks it can stand behind. PRL.gg helps publishers give every sponsor and issue its own link and report on them clearly.",
    audience: "Independent writers and publishers running sponsored newsletters.",
    intent: "commercial",
    capabilities: ["crediting", "campaigns", "analytics", "destination-edit", "utm", "multi-slugs"],
    sections: [
      {
        heading: "What Sponsors Ask Publishers",
        body: [
          "Sponsors want to know how many readers clicked their placement and whether that compares well with other issues. Publishers want to answer quickly, with figures that do not need caveats.",
          "Readers also return to archived issues on the web, so a sponsor link that expires abruptly can leave old editions full of dead ends.",
        ],
      },
      {
        heading: "One Link Per Sponsor Per Issue",
        body: [
          "Create a campaign per issue, or per sponsor if they buy several placements, and a short link for each placement credited to the sponsor through the affiliate field. Tag the link with utm_medium=email, the issue name in utm_campaign and the placement in utm_content, so the sponsor's own analytics can see your traffic.",
          "For example, a weekly technology newsletter could name its links after the issue number and sponsor, then read each sponsor's results from the Affiliates tab.",
        ],
        bullets: [
          "Credited links show clicks per sponsor",
          "Campaigns group an issue's links together",
          "UTM tags travel to the sponsor's site",
        ],
      },
      {
        heading: "Fair, Defensible Counts",
        body: [
          "PRL.gg counts a link opened once as one click. Browser prefetching and restored tabs do not add extra clicks, and unique visitors separate reach from repeat taps. Both figures are worth sharing with sponsors.",
          "The click timeline shows how quickly readers responded, which is useful when a sponsor wants to know whether their offer worked on the day or kept going.",
        ],
      },
      {
        heading: "Your Own Links, Too",
        body: [
          "Not every link in an issue is sponsored. Links to your own posts, subscription page or referral scheme benefit from the same treatment, and editing destinations later keeps the archive working.",
          "Comparing issues with the Overview Performance chart shows whether engagement is growing across the year.",
          "Group each issue's links in a campaign. Campaigns can be archived once an issue is old, and their links keep working.",
        ],
      },
      {
        heading: "Recommended Setup For A Sponsored Newsletter",
        body: [
          "Sponsors judge a newsletter partly by how carefully it reports. A routine that is identical for every issue makes the numbers easier to defend.",
        ],
        steps: [
          { title: "Add Sponsors Once", body: "Record each sponsor in the Affiliates tab so every link you make for them is credited from the start." },
          { title: "One Link Per Placement", body: "Create a credited link per sponsor per issue, such as PRL.gg/n58-sponsor, inside a campaign for that issue." },
          { title: "Test Before Sending", body: "Run Test destination on every sponsor link and check the page name matches what the sponsor expects." },
          { title: "Report On A Fixed Window", body: "Agree with sponsors how many days after the send you report, and stick to it." },
        ],
      },
      {
        heading: "Worked Example: A Weekly Industry Newsletter",
        body: [
          "Example scenario: a weekly newsletter for the hospitality trade carries one main sponsor and two classified placements per issue. The publisher creates a campaign per issue and a credited link for each placement, plus their own links to the archive and subscription page.",
          "Illustrative figures only: after seven days, the main sponsor's link might show several hundred unique visitors and a click timeline that peaks on the morning of the send. The publisher shares those figures with the sponsor, explaining that prefetches and restored tabs are not counted as extra clicks. Over a quarter, the per-issue campaigns also show which topics brought the strongest sponsor engagement.",
        ],
      },
    ],
    faqs: [
      { q: "What If A Sponsor's Page Changes After The Send?", a: "Edit the destination. Readers who open the newsletter later reach the updated page, and link history records the change for the sponsor's report." },
      { q: "Should I Report Clicks Or Unique Visitors To Sponsors?", a: "Report both and say which is which. Unique visitors show reach, while clicks show total activity on the placement." },
      { q: "Can I Compare Sponsor Performance Across Issues?", a: "Yes. With a campaign per issue and consistent slugs, you can compare placements over the same window after each send." },
      { q: "Do I Need A Different Link For Every Issue?", a: "For sponsor placements, yes; it keeps each issue's results distinct. Standing links such as your subscription page can be reused." },
      { q: "Can I Show Sponsors Which Countries Readers Came From?", a: "Yes. Every link reports countries, and there is a country filter on every Analytics tab." },
      { q: "Does PRL.gg Connect To My Newsletter Platform?", a: "No integration is documented. You paste PRL.gg links into the newsletter as you would any other link." },
      { q: "Can I Give A Sponsor A Report On Their Clicks?", a: "Yes. Their credited links show clicks, unique visitors and countries, and you can choose the date range." },
      { q: "Does PRL.gg Count Email Security Scanners As Clicks?", a: "PRL.gg counts a link opened once as one click and ignores browser prefetching. How every security scanner behaves is not documented, so compare unique visitors as well." },
      { q: "What Happens To Sponsor Links In Old Issues?", a: "They keep working until you change or disable them. When a sponsorship ends, point the link to a relevant page rather than leaving it broken." },
      { q: "Does PRL.gg Send My Newsletter?", a: "No. PRL.gg provides the links. Your newsletter platform sends the issue." },
      { q: "Can I Compare This Year's Issues With Last Year's?", a: "Yes. The Overview Performance chart compares any range with the previous span or the same months last year, which helps when discussing rates with returning sponsors." },
    ],
    related: ["use-cases/email-campaigns", "product/referral-and-affiliate-tracking", "analytics/accurate-click-counting", "analytics/unique-visitors", "product/campaign-management"],
    status: "verified",
  },
  {
    slug: "use-cases/sales-teams",
    category: "use-cases",
    template: "use-case",
    title: "Sales Teams",
    seoTitle: "Short Links For Proposals, Follow-Ups And Sales Reps",
    description: "Sales teams can share clear proposal and follow-up links, credit links to each rep, protect sensitive documents and see which prospects engage.",
    eyebrow: "Sales",
    intro: "Sales conversations are full of links: proposals, pricing sheets, case material, booking pages. PRL.gg makes each one clear, controllable and credited to the rep who shared it.",
    audience: "Sales representatives, sales managers and business development teams.",
    intent: "commercial",
    capabilities: ["custom-slugs", "password", "expiry", "click-limit", "crediting", "team", "analytics", "extension"],
    sections: [
      {
        heading: "The Links A Sales Team Shares",
        body: [
          "A rep might send a proposal in the morning, a pricing document after lunch and a meeting link before the end of the day. Each one is a moment where the prospect decides whether to engage, and each one is easy to lose track of once it leaves the outbox.",
          "Some of those documents are sensitive. A proposal forwarded beyond the intended recipient, or a pricing sheet still accessible six months later, is a real concern.",
        ],
      },
      {
        heading: "Controlling Sensitive Material",
        body: [
          "Add a password to a proposal link so visitors must enter it before the redirect resolves; you can change or remove it at any time, and the link still records analytics. Set an expiry so a quote stops working after its validity period, or a click limit so a document link can only be opened a set number of times.",
          "A readable slug such as PRL.gg/proposal-acme signals that the link was prepared for that recipient.",
        ],
        bullets: [
          "Passwords for confidential proposals",
          "Expiry dates that match quote validity",
          "Click limits for single-use access",
        ],
      },
      {
        heading: "Crediting Links To Reps",
        body: [
          "Credit each rep's links through the referrer field so the dashboard, Analytics and reports show who is driving engagement. Team activity adds a per-person view of links made and edited and clicks on their links over 7, 30 or 90 days.",
          "Managers can use the Mine / Workspace switch to move between their own links and the whole team's.",
        ],
      },
      {
        heading: "Working At The Speed Of A Conversation",
        body: [
          "The PRL.gg browser extension lets reps work with short links from the browser while they write emails or messages. A daily notification summarises clicks across their links and names the busiest, a useful prompt for the next follow-up.",
          "For example, a rep who sees that a proposal link was opened three times in an afternoon might reasonably call that prospect first.",
        ],
      },
      {
        heading: "Recommended Setup For A Sales Team",
        body: [
          "Sales links divide into shared resources everyone uses and personal links for individual deals. Setting both up deliberately keeps material consistent and credit clear.",
        ],
        steps: [
          { title: "Shared Resources", body: "Sales operations creates stable links for the pricing sheet, product overview and booking page, with edit rights kept to a few people." },
          { title: "Personal Deal Links", body: "Each rep creates a link per proposal, such as PRL.gg/proposal-harbour, so activity on that deal is visible." },
          { title: "Protect Sensitive Material", body: "Add a password to proposals or pricing that should not be passed on, and set an expiry for time-limited quotes." },
          { title: "Use The Extension", body: "Reps can create links from the browser extension without leaving the page they are working on." },
          { title: "Review Team Activity", body: "Managers read links made, edited and clicked per person over 7, 30 or 90 days." },
        ],
      },
      {
        heading: "Worked Example: A Proposal With A Deadline",
        body: [
          "Example scenario: an account executive sends a proposal for a facilities contract. She creates a password-protected link to the proposal document, shares the password in a separate message, and sets the link to expire on the date the quoted price runs out.",
          "Illustrative only: the daily notification shows clicks on the proposal link two days later, from two countries and on both mobile and desktop, suggesting the document is being reviewed by more than one person. That is a reasonable cue to offer a call. If the quote is extended, she extends the link rather than sending a new one.",
        ],
      },
    ],
    faqs: [
      { q: "Can A Rep's Links Be Handed Over If They Move Territory?", a: "Links stay in the workspace with a record of who created and last edited them, so a colleague can pick them up. Link history shows any change made since." },
      { q: "Can We Stop A Prospect Forwarding Our Pricing?", a: "A password means anyone who receives a forwarded link still needs the password. A country rule or click limit can narrow access further." },
      { q: "Does PRL.gg Connect To Our CRM?", a: "No integration is documented. Reps paste PRL.gg links into emails and records as they would any other link." },
      { q: "Can I See Exactly Who Opened My Proposal?", a: "No. PRL.gg reports clicks, unique visitors, countries and devices, not visitor identities. A link sent to one person, however, gives a strong signal." },
      { q: "Can I Stop A Proposal Link Working After The Deal Closes?", a: "Yes. Disable it instantly or set an expiry date in advance." },
      { q: "Which Browsers Does The Extension Support?", a: "Supported browsers are not documented. Download it from the PRL.gg extension page and check with PRL.gg if you have a specific browser in mind." },
      { q: "How Do Managers See Each Rep's Activity?", a: "Team activity shows each person's days active, links made and edited and clicks on their links over 7, 30 or 90 days." },
      { q: "Can A Proposal Link Point To An Updated Version?", a: "Yes. If you revise a proposal, change the link's destination and the prospect opens the latest version from the same link." },
    ],
    related: ["product/password-protection", "product/browser-extension", "platform/team-activity", "guides/password-protect-a-link", "use-cases/linkedin-outreach"],
    status: "verified",
  },
  {
    slug: "use-cases/customer-support-teams",
    category: "use-cases",
    template: "use-case",
    title: "Customer Support Teams",
    seoTitle: "Updatable Help Links For Customer Support Teams",
    description: "Support teams can share short help-article links in replies and macros, update destinations when articles move and see which help content customers open.",
    eyebrow: "Support",
    intro: "Support teams paste the same help links hundreds of times a week, into replies, saved responses and chat. PRL.gg keeps those links short and correct, even when the help centre is reorganised.",
    audience: "Customer support and success teams who share help articles, guides and forms with customers.",
    intent: "commercial",
    capabilities: ["custom-slugs", "destination-edit", "analytics", "issues", "team", "link-history", "create-link-steps", "link-dashboard"],
    sections: [
      {
        heading: "Saved Replies Age Badly",
        body: [
          "Support macros and saved replies are written once and reused for months. When the help centre is restructured or an article is rewritten under a new address, every macro containing the old link quietly starts sending customers to a missing page.",
          "Finding and updating every saved reply across several tools is tedious, and a few are always missed.",
        ],
      },
      {
        heading: "Short Links As Stable References",
        body: [
          "Put PRL.gg short links in macros instead of direct article URLs. Slugs such as PRL.gg/reset-password or PRL.gg/returns describe the topic, which helps agents pick the right one and reassures customers about what they are opening.",
          "When an article moves, an editor changes the destination once in PRL.gg and every macro, chat reply and email already sent follows.",
        ],
        steps: [
          { title: "List Your Most-Shared Articles", body: "Start with the twenty or so links agents paste most often." },
          { title: "Create A Short Link For Each", body: "Use topic-based slugs agents can recognise at a glance." },
          { title: "Swap Them Into Macros", body: "Replace long article URLs in saved replies with the short links." },
          { title: "Assign An Owner", body: "Give editing rights to the person who maintains the help centre." },
        ],
      },
      {
        heading: "Finding Broken Help Links Early",
        body: [
          "PRL.gg scans links for health and marks them as working, broken or with warnings. A periodic look at link health catches articles that have been removed before customers start reporting them.",
          "Link history shows who changed a destination and what it pointed to before, which helps when an article is replaced by mistake.",
        ],
      },
      {
        heading: "Which Help Content Is Used",
        body: [
          "Clicks per link show which articles agents share most and which ones customers actually open. For example, a team might notice that its returns article receives far more clicks than expected and decide to surface it on the order confirmation page.",
          "The Links list can be searched and filtered by person and date, so agents can find the right link without leaving their workflow for long.",
        ],
      },
      {
        heading: "Recommended Setup For A Support Team",
        body: [
          "The goal is that every help link an agent pastes is short, readable and owned by someone who will keep it correct. A small amount of structure achieves that.",
        ],
        steps: [
          { title: "Audit Saved Replies", body: "List every URL in macros and saved responses, and note which help articles appear most often." },
          { title: "Create Topic Slugs", body: "Give each common article a plain slug such as PRL.gg/reset-password and replace the raw URLs in saved replies." },
          { title: "Assign Owners", body: "Let support leads edit destinations and give agents rights to create but not change shared links." },
          { title: "Coordinate With Content Changes", body: "When the help centre is reorganised, update destinations on the same day the pages move." },
          { title: "Check Health Weekly", body: "Review health scans and the Links list for broken destinations and links nobody uses." },
        ],
      },
      {
        heading: "Worked Example: A Help-Centre Migration",
        body: [
          "Example scenario: a software company moves its help centre to a new platform, and every article URL changes. Its support team had already replaced raw links in saved replies with PRL.gg short links, so the team lead exports the list of links, maps each to its new article and edits the destinations during the migration window.",
          "Agents keep using the same saved replies without any edits. Old tickets, emails and community posts that contain the short links also lead to the new articles. Illustrative only: the clicks per link afterwards show which articles customers open most, which helps the documentation team decide what to improve first.",
        ],
      },
    ],
    faqs: [
      { q: "Can Agents Create Their Own Links During A Chat?", a: "Yes, if their role allows it. The browser extension lets them create a link without leaving the page." },
      { q: "How Do We Know Which Help Links Are Actually Used?", a: "Each link reports clicks and unique visitors, and the Links list highlights links with no clicks yet over the period you choose." },
      { q: "What If An Article Is Removed Altogether?", a: "Point its short link at the closest remaining article or the help centre home, so old replies still lead somewhere useful." },
      { q: "Does PRL.gg Integrate With Our Help Desk?", a: "No integration is documented. Agents paste PRL.gg links into replies and macros as they would any other link." },
      { q: "What Happens To Old Replies When An Article Moves?", a: "If the reply used a PRL.gg link, change its destination and the old reply leads to the new article." },
      { q: "Can We Stop Agents Editing Important Links?", a: "Yes. Roles decide who can create, edit, disable or view links, so editing can be limited to a few people." },
      { q: "How Do We Spot Help Links That No Longer Work?", a: "PRL.gg scans links for health and flags broken links and warnings." },
      { q: "Can We Check Where A Help Link Goes Before Sharing It?", a: "When creating a link, Test destination checks the page and shows its name, which catches a wrong article before it reaches a customer." },
    ],
    related: ["product/destination-management", "destinations/moved-pages-and-site-changes", "destinations/avoiding-dead-links", "platform/link-health", "guides/change-a-link-destination"],
    status: "verified",
  },
  {
    slug: "use-cases/recruiting",
    category: "use-cases",
    template: "use-case",
    title: "Recruiting",
    seoTitle: "Short Links For Job Posts And Applications",
    description: "Share job posts and application links that close when a role is filled, track which job boards and channels bring applicants and keep careers links tidy.",
    eyebrow: "Recruiting",
    intro: "Job adverts appear on boards, social posts, referral messages and printed notices, and every one needs to stop when the role is filled. PRL.gg gives hiring teams that control and shows where applicants come from.",
    audience: "In-house recruiters, hiring managers and small businesses advertising roles.",
    intent: "commercial",
    capabilities: ["multi-slugs", "utm", "expiry", "destination-edit", "crediting", "analytics", "qr", "geo-rules", "bulk"],
    sections: [
      {
        heading: "Hiring Links Outlive The Vacancy",
        body: [
          "A job advert is copied to several boards, shared by employees and reposted by contacts. When the role is filled, those copies remain, and candidates keep applying for a position that no longer exists.",
          "Recruiters also want to know which channels bring good applicants, so that next time the budget goes where it works.",
        ],
      },
      {
        heading: "One Link Per Channel",
        body: [
          "Point several slugs at the same application page, one for each job board, social network or community, tagged with the channel as utm_source. Applicant tracking systems that read UTM parameters can then attribute each application.",
          "A hypothetical engineering role might use PRL.gg/join-eng-li for LinkedIn, PRL.gg/join-eng-board for a job board and PRL.gg/join-eng-qr on a printed poster at a meetup.",
        ],
      },
      {
        heading: "Employee Referrals",
        body: [
          "Give employees their own links, credited to them through the referrer field. Referrer reports show who is spreading the word, which helps when your company runs a referral bonus scheme.",
        ],
      },
      {
        heading: "Closing The Role Cleanly",
        body: [
          "Set an expiry date matching the application deadline so every link is disabled automatically. If the role reopens, reactivate the links rather than creating new ones.",
          "Alternatively, point the links at your general careers page once the role is filled. Candidates who find an old advert then see what is currently open instead of an error.",
        ],
        bullets: [
          "Expiry that matches the closing date",
          "Redirect to the careers page once filled",
          "Reactivate if the role reopens",
        ],
      },
      {
        heading: "Reading Applicant Traffic",
        body: [
          "Analytics show clicks, unique visitors, countries and devices per channel. Countries are particularly useful for roles with location requirements, as they reveal whether an advert is reaching the right region.",
          "For a hiring drive with many vacancies, bulk upload creates short links, slugs, UTM sets and QR codes for every row in a CSV or Excel file in one pass.",
        ],
      },
      {
        heading: "Worked Example: Hiring For A Warehouse Team",
        body: [
          "Example scenario: a logistics company needs several warehouse operatives at one site. The recruiter creates PRL.gg/jobs-site-board, PRL.gg/jobs-site-social and PRL.gg/jobs-site-poster, plus credited links for employees who want to refer friends, all pointing at the application page.",
          "A QR code poster goes up in the local community centre, and the links are set to expire on the closing date. Illustrative figures only: the poster code might bring more applicant visits than expected, and the employee referral links a smaller but steady flow. When the roles are filled early, the recruiter points every link at the general careers page, so nobody reaches a closed vacancy.",
        ],
      },
      {
        heading: "How Each Person In The Hiring Process Uses It",
        body: [
          "Hiring involves several people with different needs from the same links. Matching roles in PRL.gg to those needs keeps job links accurate without slowing anyone down.",
        ],
        bullets: [
          "Recruiters create channel links, set closing dates and read applicant traffic by source and country",
          "Hiring managers view results for their roles without changing live links",
          "Employees share their credited referral links in their own networks with one tap",
          "Talent leads compare channels across many roles to decide where to advertise next time",
        ],
        note: "Applicant details and decisions belong in your recruitment system. PRL.gg handles the link and the click before the application begins.",
      },
    ],
    faqs: [
      { q: "Can I Reuse A Job Link When We Hire For The Same Role Again?", a: "Yes. Reactivate the link or extend its expiry, and update the destination to the new advert, so posters and saved messages work again." },
      { q: "Which Channel Brought The Most Applicants?", a: "PRL.gg shows clicks and unique visitors per channel link. Completed applications are counted in your recruitment system, so compare both views." },
      { q: "Can I Put A Job Link On A Printed Notice?", a: "Yes. Every short link comes with a QR code in PNG, SVG or a branded frame, and scans appear in analytics." },
      { q: "Can I Limit A Job Link To One Country?", a: "Yes. Link protection can allow or block visitors by country, which suits roles that are only open to candidates in certain locations." },
      { q: "How Do I Credit Employee Referrals?", a: "Add employees to the Referrers tab and credit a link to each. Their clicks appear in referrer reporting." },
      { q: "What Happens To A Job Link After The Closing Date?", a: "If you set an expiry, PRL.gg disables the link automatically. You can also redirect it to your careers page instead." },
      { q: "Does PRL.gg Connect To Applicant Tracking Systems?", a: "No integration is documented. UTM tags on the link reach your application page, where your system can read them if it supports that." },
      { q: "Can Job Links Close Automatically?", a: "Yes. Set an expiry date and time and PRL.gg disables the link when it passes." },
      { q: "How Do I Credit Employee Referrals?", a: "Credit each employee's link through the referrer field and review top referrers in the reports." },
      { q: "Can I Restrict An Advert To One Country?", a: "Links can allow or block visitors by country, which may suit roles open only to candidates in specific locations." },
      { q: "How Do I Advertise A Role At A Careers Fair?", a: "Download the QR code for the role's short link and print it on your stand materials. Give the fair its own slug so applicants from the event are counted separately." },
    ],
    related: ["product/link-expiration", "slugs/channel-specific-slugs", "guides/restrict-a-link-by-country", "analytics/country-analytics", "use-cases/referral-programs"],
    status: "verified",
  },
  {
    slug: "use-cases/internal-communications",
    category: "use-cases",
    template: "use-case",
    title: "Internal Communications",
    seoTitle: "Short Links For Company Announcements And Resources",
    description: "Internal communications teams can share memorable links to policies, resources and announcements, protect sensitive pages and keep every link current.",
    eyebrow: "Internal Comms",
    intro: "Staff should not have to search an intranet for the holiday policy or the benefits form. PRL.gg gives internal resources short, memorable links that stay correct as systems change.",
    audience: "Internal communications, HR and operations teams sharing resources with employees.",
    intent: "commercial",
    capabilities: ["custom-slugs", "destination-edit", "password", "geo-rules", "analytics", "qr", "team", "disable", "workspaces"],
    sections: [
      {
        heading: "Internal Links Are Surprisingly Fragile",
        body: [
          "Policies, forms and handbooks move every time the company changes a document system or reorganises its intranet. Links shared in onboarding packs, emails and posters then break, and employees fall back on asking colleagues.",
          "Many internal URLs are also long and opaque, which makes them hard to remember and easy to mistype.",
        ],
      },
      {
        heading: "Memorable Links For Common Resources",
        body: [
          "Give recurring resources simple slugs, for example PRL.gg/handbook, PRL.gg/benefits or PRL.gg/it-help. Staff can type them from memory, and they read well in presentations and town-hall slides.",
          "When the document moves, update the destination and every onboarding pack, email and slide containing the link keeps working.",
        ],
      },
      {
        heading: "Protecting What Should Stay Internal",
        body: [
          "Short links are easy to share, so think about access. Add a password to links for sensitive material; visitors must enter it before the redirect resolves. Where staff are concentrated in particular countries, links can also allow or block visitors by country.",
          "Remember that the destination system's own sign-in still applies. PRL.gg adds a layer in front of the link; it does not replace your document permissions.",
        ],
        note: "Treat a password-protected short link as an extra safeguard, not a substitute for proper access control on the documents themselves.",
      },
      {
        heading: "Posters And Office Screens",
        body: [
          "Every short link has a QR code ready for posters in kitchens, meeting rooms and break areas. Because the code encodes the short link, the same poster can point to this quarter's survey and next quarter's update without being replaced.",
        ],
      },
      {
        heading: "Seeing Whether Messages Land",
        body: [
          "Clicks and unique visitors on an announcement's link show whether staff actually opened it. For example, an HR team could compare engagement with a benefits update across two different emails and choose the more effective format next time.",
          "If staff work across regions, set the workspace timezone deliberately. It affects dashboard days, link dates and report periods.",
        ],
      },
      {
        heading: "Recommended Setup For Internal Resources",
        body: [
          "A small, well-named set of internal links does more good than a long list nobody remembers. Start with the questions staff ask most and build outwards.",
        ],
        steps: [
          { title: "Collect Common Questions", body: "Ask HR, IT and facilities which documents and forms they point people to most often." },
          { title: "Choose Memorable Slugs", body: "Use plain words such as PRL.gg/holiday-policy or PRL.gg/it-help that staff can guess." },
          { title: "Decide Protection", body: "Add a password or country rule to anything sensitive, and keep the underlying system's permissions in place." },
          { title: "Assign Owners", body: "Make each department responsible for keeping its links' destinations current." },
          { title: "Publish The List", body: "Share the links in the staff handbook, on office posters and on the intranet home page." },
        ],
      },
      {
        heading: "Worked Example: A Benefits Enrolment Window",
        body: [
          "Example scenario: an HR team runs an annual benefits enrolment. It creates PRL.gg/benefits for the enrolment form, shares it in an all-staff email and an internal chat announcement, and prints a QR code for posters in the canteen and warehouse, each with its own channel link.",
          "The links expire when enrolment closes. Illustrative only: the analytics might show the canteen poster reaching people who rarely open email, which is useful evidence for future announcements aimed at shift workers. Next year, the same slug is reactivated with a new destination, so staff who remember it find the current form.",
        ],
      },
    ],
    faqs: [
      { q: "Can We Tell Whether An Announcement Reached Staff?", a: "Clicks and unique visitors per channel link show how many people opened the resource and when. They indicate reach, not whether a message was read in full." },
      { q: "Can We Take A Link Offline Quickly?", a: "Yes. Any link can be switched off instantly, and switched back on later without changing it." },
      { q: "Can Office Posters Use QR Codes?", a: "Yes. Download the code as PNG, SVG or with a branded frame, and point it at a page you can update without reprinting." },
      { q: "Can We See Who In The Company Opened A Link?", a: "No. PRL.gg reports clicks, unique visitors, devices and countries, not individual identities." },
      { q: "What Happens To Internal Links When We Change Systems?", a: "Edit each link's destination when the system moves. Handbooks, posters and old messages keep working." },
      { q: "Can Several Departments Manage Their Own Links?", a: "Yes. Roles decide who can create, edit, disable or view links, and link history shows who changed what." },
      { q: "Are PRL.gg Links Private?", a: "Short links can be opened by anyone who has them. Add a password or country rule where needed, and keep your document system's permissions in place." },
      { q: "Can We Update An Onboarding Pack's Links Without Reissuing It?", a: "Yes. Change the destinations of the short links and the existing pack leads to the new pages." },
      { q: "Can HR And IT Manage Their Own Links?", a: "Roles control who can create, edit, disable or view links, so several departments can work in one workspace with appropriate rights." },
      { q: "Can We Tell If Staff Opened An Announcement?", a: "You can see clicks and unique visitors on its link, though not which employee clicked." },
      { q: "Can We Switch Off A Link To A Withdrawn Policy?", a: "Yes. Any link can be disabled instantly, or redirected to the replacement policy so staff with old copies still find the current version." },
    ],
    related: ["product/link-security", "product/password-protection", "destinations/evergreen-links", "product/team-link-management", "guides/password-protect-a-link"],
    status: "verified",
  },
  {
    slug: "use-cases/webinars-and-online-events",
    category: "use-cases",
    template: "use-case",
    title: "Webinars And Online Events",
    seoTitle: "Registration And Join Links For Webinars",
    description: "Run webinar registration, join and replay links through PRL.gg so each stage can be switched, protected and measured without sending new links.",
    eyebrow: "Webinars",
    intro: "An online event has three moments: registration, the live session and the replay. A single PRL.gg link can move through all three, while separate channel links show where attendees came from.",
    audience: "Marketing, education and community teams hosting webinars, live streams and virtual events.",
    intent: "commercial",
    capabilities: ["destination-edit", "multi-slugs", "utm", "password", "click-limit", "expiry", "analytics"],
    sections: [
      {
        heading: "Three Links, One Audience",
        body: [
          "Most webinars send attendees a registration link, then a join link, then a replay link, often from different platforms. Each change is another email, and people inevitably click the wrong one or arrive at an old page.",
          "There is also the question of attribution: knowing which promotion filled the registration form helps plan the next event.",
        ],
      },
      {
        heading: "One Link That Moves With The Event",
        body: [
          "Use a single memorable slug, for example PRL.gg/live, in all your promotion. Point it at the registration page beforehand, switch the destination to the join page shortly before the session, and change it to the replay afterwards.",
          "Every reminder email, social post and calendar note containing that link stays correct through each stage, without sending anything new.",
        ],
        steps: [
          { title: "Before", body: "Point the link at the registration page." },
          { title: "During", body: "Switch it to the live session or join page." },
          { title: "After", body: "Change it to the replay or a follow-up resource." },
        ],
      },
      {
        heading: "Where Registrations Came From",
        body: [
          "For promotion, create separate slugs for each channel pointing at the same registration page, tagged with UTM parameters. The registration platform can read the tags if it supports them, and PRL.gg shows clicks and unique visitors per channel.",
          "The click timeline is revealing for online events: it shows the rush after each reminder and the late spike as the session begins.",
        ],
      },
      {
        heading: "Protecting The Session",
        body: [
          "For paid or invite-only sessions, protect the join link with a password, or apply a click limit to restrict how many times it can be opened. Set an expiry after the session if the link should not be reused.",
          "For example, a training provider might share a password-protected join link with registered attendees only, then point the public link to a recording page once the session ends.",
          "For a webinar series, keep one slug for the series and point it at each new session in turn, so regular attendees always know where to go.",
        ],
      },
      {
        heading: "Recommended Timeline For An Online Event",
        body: [
          "Online events move quickly from promotion to replay. Planning the link at each stage means attendees always land on the right page, whichever message they open.",
        ],
        steps: [
          { title: "Promotion", body: "Create a main link such as PRL.gg/webinar-data and channel links for email, LinkedIn and partners, all to the registration page." },
          { title: "Registration Close", body: "Set an expiry on channel links if registration has a deadline, or switch them to a waiting list." },
          { title: "Live Session", body: "Point the main link at the session page shortly before start, with a password if the session is private." },
          { title: "Replay", body: "After the event, move the destination to the recording so latecomers and attendees find it in the same place." },
          { title: "Review", body: "Compare channel links and read the click timeline to see when interest peaked." },
        ],
      },
      {
        heading: "Worked Example: A Product Training Webinar",
        body: [
          "Example scenario: a software company runs a monthly training webinar for customers. The customer success team promotes it in the product newsletter, in support replies and on LinkedIn, with a separate link for each, and keeps one main link for reminders.",
          "On the day, the main link switches from registration to the live session, and afterwards to the replay. Illustrative figures only: the analytics might show support replies driving a meaningful share of registrations, while the replay link keeps collecting clicks for weeks. The team decides to add the replay link to saved replies for common questions.",
        ],
      },
    ],
    faqs: [
      { q: "Can I Send A Private Link To Speakers?", a: "Yes. Create a separate password-protected link for speaker materials and keep it out of public promotion." },
      { q: "How Long Does Replay Interest Last?", a: "The click timeline on the replay link shows how clicks build and fade, which helps decide how long to keep promoting the recording." },
      { q: "Can Attendees Use The Same Link Before, During And After?", a: "Yes. Edit the main link's destination at each stage, and the link in calendar invitations and reminders stays the same." },
      { q: "Can I Stop The Session Link Being Shared Publicly?", a: "Add a password, a click limit or a country rule, or switch the link off once the session ends." },
      { q: "How Do I See Which Channel Filled The Webinar?", a: "Give each promotion channel its own link in one campaign and compare clicks and unique visitors." },
      { q: "Does PRL.gg Host Webinars?", a: "No. PRL.gg manages the links to your webinar, registration and replay pages, wherever they are hosted." },
      { q: "Can One Link Serve Registration, Live And Replay?", a: "Yes. Change its destination at each stage and every copy already shared follows." },
      { q: "Can I Limit Who Joins?", a: "You can add a password to the join link or set a click limit. Your webinar platform's own access controls still apply." },
      { q: "How Do I See Which Promotion Worked?", a: "Use a separate slug per channel to the registration page and compare their clicks and unique visitors." },
      { q: "What If The Meeting Room Address Changes At The Last Minute?", a: "Update the join link's destination. Attendees who click the link in their reminder email reach the new room without needing a fresh invitation." },
    ],
    related: ["use-cases/event-registration", "destinations/seasonal-destination-swaps", "guides/change-a-link-destination", "product/password-protection", "analytics/click-timeline"],
    status: "verified",
  },
];

export default pages;
