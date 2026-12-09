import type { PageEntry } from "../types";

/**
 * Technology and corporate subdomains of the PRL.gg ecosystem.
 * Each page lives at /ecosystem/<name> and is intended to be served at
 * <name>.prl.gg once DNS points there. Facts are limited to ./capabilities.ts.
 */
const pages: PageEntry[] = [
  // ───────────────────────────── TECHNOLOGY ─────────────────────────────
  {
    slug: "ecosystem/developers",
    category: "ecosystem",
    template: "company",
    title: "Developers",
    seoTitle: "developers.prl.gg: The PRL.gg Developer Portal",
    description:
      "What developers.prl.gg is reserved for, why there is no public API or SDK yet, and how technical teams can work with PRL.gg links today.",
    eyebrow: "Developer Portal",
    intro:
      "developers.prl.gg is the address set aside for PRL.gg's future developer home. Nothing programmatic is published yet, so this page explains what the portal is meant to hold and how engineers can work with PRL.gg in the meantime.",
    audience: "Engineers, technical marketers and product teams evaluating PRL.gg for future automation.",
    intent: "informational",
    capabilities: ["api-future", "bulk", "extension", "qr", "utm", "destination-edit"],
    sections: [
      {
        heading: "What This Subdomain Is For",
        body: [
          "The developer portal is planned as a single front door for technical readers: one place to find reference material, account credentials for programmatic access and announcements that affect integrations. It is a subdomain rather than a section of the marketing site so that it can carry its own navigation, search and release cadence when the time comes.",
          "PRL.gg has been designed with future API integrations in mind, with the aim that links could one day be created and reported on from applications, websites, automation systems and marketing platforms. That is a direction, not a shipped product, and this portal will only open properly once there is something real to document.",
        ],
      },
      {
        heading: "What Exists Today",
        body: [
          "There is no public API, SDK, published endpoint list, authentication scheme, rate limit or webhook documentation at present. We would rather say that plainly than leave a placeholder that looks like a working reference. If you see sample code elsewhere claiming to call PRL.gg, it is not official.",
          "What engineers can rely on now is the product itself. Short links have editable destinations, so a URL embedded in an app or a printed asset can be repointed later without a release. Bulk upload accepts CSV or Excel files, which covers many of the jobs people would otherwise script.",
        ],
        bullets: [
          "Editable destinations behind a stable short link",
          "CSV or Excel bulk upload, with an upload history",
          "QR codes downloadable as PNG or SVG files",
          "A browser extension for creating links from the page you are on",
        ],
      },
      {
        heading: "How The Portal Will Be Organised",
        body: [
          "When programmatic access exists, the intention is for this subdomain to gather getting-started material, reference pages and a log of changes that affect integrators, with the detailed reference itself living on docs.prl.gg and the service address on api.prl.gg. Each of those has its own page in this ecosystem section.",
        ],
      },
      {
        heading: "Where To Go Now",
        body: [
          "The main-site Developers section covers the stated roadmap, practical patterns such as avoiding hard-coded URLs, and a way to register interest so that the team understands what technical customers need. That is the most useful starting point until this subdomain carries its own material.",
        ],
      },
      {
        heading: "How To Evaluate A Developer Portal",
        body: [
          "When any developer portal opens, the quality of what it holds matters more than its appearance. A good portal makes it obvious which material describes something you can use today and which describes plans. It explains how access is granted and revoked, how changes are announced in advance and how long older behaviour is kept working. It also offers a contact route that reaches people who understand the technical detail.",
          "Those are the standards PRL.gg intends this subdomain to meet. Until there is a product to describe, the honest position is that none of those reference pages exist, and readers should be wary of any material that appears to fill the gap.",
        ],
        bullets: [
          "Clear separation between available features and roadmap items",
          "Documented access, revocation and change notice processes",
          "A visible record of changes that affect integrators",
          "A direct technical contact route",
        ],
      },
      {
        heading: "Questions Worth Asking PRL.gg Now",
        body: [
          "If your team is planning around future programmatic access, it helps to ask specific questions through the main Developers section or a booked call, and to record the answers you receive. Useful questions include whether any timetable has been agreed, which jobs the first release is expected to cover, and how existing links created by hand would relate to anything created later by code. PRL.gg has not published answers to these, so treat any reply as current thinking rather than a commitment.",
        ],
      },
    ],
    faqs: [
      { q: "Is The Developer Portal Live?", a: "Not as a working portal. The address is reserved, and this page describes its purpose. No API keys, credentials or programmatic access are issued today." },
      { q: "Can I Automate Link Creation Right Now?", a: "The supported route for creating many links at once is bulk upload from a CSV or Excel file inside the app. There is no programmatic interface to automate against." },
      { q: "How Do I Tell PRL.gg What I Would Want From An API?", a: "Use the register-interest page in the main Developers section. Describing your use case helps shape priorities, though it does not guarantee a feature or a date." },
      { q: "Will developers.prl.gg Replace The Developers Section Of The Main Site?", a: "The plan is for it to become the home for technical material once there is a real product to document. Until then, the main-site section remains the source." },
      { q: "Is There Any Official Sample Code For PRL.gg?", a: "No. Because no public interface exists, PRL.gg publishes no sample requests or client libraries. Code presented elsewhere as calling PRL.gg should be treated as unofficial." },
      { q: "What Can An Engineer Do With PRL.gg Today?", a: "Use stable short links with editable destinations in apps and printed material, prepare batches through CSV or Excel bulk upload, download QR codes as PNG or SVG files, and create links from the browser extension." },
    ],
    related: ["developers", "developers/api-roadmap", "developers/register-api-interest", "ecosystem/docs", "ecosystem/api"],
    status: "needs-client-input",
    indexable: true,
  },
  {
    slug: "ecosystem/docs",
    category: "ecosystem",
    template: "company",
    title: "Docs",
    seoTitle: "docs.prl.gg: PRL.gg Documentation Home",
    description:
      "docs.prl.gg will host PRL.gg documentation. Today the user guides and resources on the main site are the place to learn how links, QR codes and UTMs work.",
    eyebrow: "Documentation",
    intro:
      "docs.prl.gg is reserved as the long-term home for PRL.gg documentation. Product documentation already exists in the form of user guides on the main site, while technical reference material will only appear once there is a programmatic product to describe.",
    audience: "Customers learning the product, administrators onboarding a team and technical readers checking what is documented.",
    intent: "navigational",
    capabilities: ["api-future", "create-link-steps", "utm", "qr", "bulk", "team"],
    sections: [
      {
        heading: "Two Kinds Of Documentation",
        body: [
          "Documentation for a link platform usually has two audiences. People using the app need task-based instructions: how to create a link, add campaign tags, download a QR code or invite a colleague. Integrators need reference material describing every request and response. PRL.gg has the first kind today and not the second.",
          "This subdomain is intended to bring both together under one search box, so that a reader does not have to know in advance whether their question is about the app or about a future programmatic interface.",
        ],
      },
      {
        heading: "What Is Documented Today",
        body: [
          "The How-to Guides on the main site walk through real tasks in the current app, from the stepped link creation flow to bulk upload from a spreadsheet. The Resources library adds checklists, a glossary and explainers. Together they are the current documentation set.",
        ],
        bullets: [
          "Creating a first short link and choosing a slug",
          "Adding UTM parameters and reusing saved values",
          "Downloading QR codes as PNG or SVG",
          "Uploading links in bulk from CSV or Excel",
          "Inviting teammates and understanding roles",
        ],
      },
      {
        heading: "What Is Not Documented Yet",
        body: [
          "There is no published API reference, no SDK guide and no description of authentication or rate limits, because none of those exist as public products. PRL.gg describes programmatic access as a future direction. When that changes, the reference will be written here rather than scattered across the marketing site.",
        ],
        note: "If a guide and the app ever disagree, the app is the source of truth. Contact Support so the guide can be corrected.",
      },
      {
        heading: "How docs.prl.gg Will Be Laid Out",
        body: [
          "The intended structure is simple: product guides grouped by task, administrator material for workspace owners, and a separate technical area that stays empty until there is something accurate to publish. Each article should state which version of the web app it was written against, so readers can tell whether it still applies.",
        ],
      },
      {
        heading: "Keeping Guides Accurate",
        body: [
          "Product documentation is only useful if it matches what people see on screen. Guides are reviewed as the app changes, and the version shown under About PRL.gg in the profile menu is the simplest way to confirm which release you are comparing an article against.",
        ],
      },
      {
        heading: "What Good Documentation Looks Like",
        body: [
          "Whatever form docs.prl.gg eventually takes, a few qualities separate useful documentation from a pile of articles. Each guide should start from a task a reader actually has, such as preparing links for a print run, rather than from the name of a screen. It should say who the article is for, which role is needed to complete it and what the reader will have at the end.",
          "Screenshots age quickly, so the words should stand on their own and describe controls by their labels in the app. Where a feature depends on a workspace setting, such as the timezone that shapes report periods, the guide should say so early rather than leaving readers to discover it.",
        ],
        bullets: [
          "Task-first titles that match what readers search for",
          "The role needed, stated at the top",
          "Control names that match the app exactly",
          "A clear end state, so readers know they have finished",
        ],
      },
      {
        heading: "Finding The Right Guide Today",
        body: [
          "Until this subdomain carries the full set, the quickest route is to start from the job you are doing. Someone preparing a campaign will want the UTM and campaign guides; an administrator setting up a team will want the roles material; anyone printing codes should read the QR guidance first. The glossary in the Resources library explains terms such as slug, destination and source when a guide assumes them.",
        ],
      },
    ],
    faqs: [
      { q: "Where Should I Look For Help Using PRL.gg Today?", a: "Start with the How-to Guides on the main site, then the Resources library. Inside the app, the Support area is available for questions the guides do not answer." },
      { q: "Is There API Documentation Anywhere?", a: "No. There is no public API to document. The main Developers section explains the roadmap position and lets you register interest." },
      { q: "Will Existing Guide Links Break When docs.prl.gg Launches?", a: "The aim is for guides to remain reachable, but no migration plan has been published. Bookmark the guide index rather than individual pages if you want the most stable route." },
      { q: "How Do I Know Which App Version A Guide Matches?", a: "Open About PRL.gg in the profile menu to see the version you are running, then compare it with any version noted in the guide. If the screens differ, trust the app and let Support know." },
      { q: "Is There Documentation For Administrators?", a: "Yes, in the sense that the main-site guides cover inviting teammates, roles and access. A dedicated administrator area is part of the intended layout for docs.prl.gg." },
      { q: "Where Can I Look Up A Term I Do Not Recognise?", a: "The glossary in the Resources library explains common terms such as slug, destination, source and campaign. If a term is missing, mention it to Support so the glossary can be extended." },
      { q: "Can I Suggest A New Guide?", a: "Yes. Use Suggest a feature or the Support page in the app and describe the task you could not find instructions for. Requests that name a real job are the easiest to turn into a guide." },
    ],
    related: ["guides", "resources", "developers", "developers/api-roadmap", "ecosystem/developers"],
    status: "needs-client-input",
    indexable: true,
  },
  {
    slug: "ecosystem/api",
    category: "ecosystem",
    template: "company",
    title: "API",
    seoTitle: "api.prl.gg: Planned Programmatic Access To PRL.gg",
    description:
      "api.prl.gg is reserved for future programmatic access to PRL.gg. No public API, keys or reference exist yet; here is what is planned and what to use today.",
    eyebrow: "API",
    intro:
      "api.prl.gg is the hostname reserved for a future PRL.gg API. There is no public API today: no keys, no reference and no supported requests. This page sets out the intention and the alternatives available now.",
    audience: "Engineers and technical buyers checking whether PRL.gg can be called programmatically.",
    intent: "informational",
    capabilities: ["api-future", "bulk", "destination-edit", "analytics"],
    sections: [
      {
        heading: "The Short Answer",
        body: [
          "PRL.gg does not currently offer a public API. Nothing served from this hostname should be treated as a working interface, and no credentials are issued for it. Any integration plan that depends on calling PRL.gg from code needs to wait until the service is formally announced.",
          "The product has been built with future API integrations in mind. The stated aim is that links could eventually be created and their performance reported from other systems, such as applications, websites, automation tools and marketing platforms.",
        ],
      },
      {
        heading: "Why A Dedicated Hostname",
        body: [
          "Keeping programmatic traffic on its own subdomain is common practice. It separates machine requests from people browsing the app, makes it easier to apply different limits and monitoring, and gives integrators a stable address that does not change when the website is redesigned. Reserving api.prl.gg now avoids renaming anything later.",
        ],
      },
      {
        heading: "What To Use Instead Today",
        body: [
          "Most jobs people want an API for can be handled in the app for now, if less automatically. Creating many links at once is done through bulk upload from a CSV or Excel file. Changing where a link points is done by editing its destination, which keeps the short link itself stable. Click data is read in the dashboard.",
        ],
        bullets: [
          "Bulk upload for large batches of links",
          "Editable destinations instead of regenerating links",
          "Dashboard analytics for clicks, countries, devices and referrers",
        ],
      },
      {
        heading: "Helping Shape It",
        body: [
          "If programmatic access matters to your team, the most useful thing you can do is describe the workflow you have in mind through the register-interest page. Concrete examples, such as creating a link whenever a product page is published, are more helpful than a list of desired features.",
        ],
        note: "No release date has been announced. Treat any timeline you see from an unofficial source with caution.",
      },
      {
        heading: "Avoiding Unofficial Workarounds",
        body: [
          "Some teams are tempted to script the web interface directly. That is not supported, can stop working whenever the app changes, and may trip the safety controls that protect accounts. Waiting for an announced interface, and using bulk upload in the meantime, is the steadier path.",
        ],
      },
      {
        heading: "How To Judge Any Link API",
        body: [
          "When you evaluate a link platform's API, whether PRL.gg's in future or another provider's now, a short checklist keeps the conversation practical. Ask how credentials are issued, scoped and revoked, and whether they can be limited to a single workspace. Ask how much traffic is permitted and what happens when that is exceeded. Ask how breaking changes are announced and how long older behaviour keeps working.",
          "It is also worth checking whether everything possible in the app is possible through the API, or only a subset. Link creation alone is rarely enough; teams usually also want to change destinations, read click data and apply the same safety controls they use by hand.",
        ],
        bullets: [
          "Credential scope, rotation and revocation",
          "Usage limits and how they are communicated",
          "Change notice periods and version support",
          "Parity with the controls available in the app",
        ],
        note: "PRL.gg has published none of these details, because there is no public API yet.",
      },
      {
        heading: "Preparing Your Own Systems In The Meantime",
        body: [
          "Teams expecting to automate later can still do useful groundwork now. The most valuable step is to stop hard-coding long destination URLs in places that are expensive to change, such as mobile apps, printed packaging and email templates, and to use PRL.gg short links there instead. When a destination changes, the link is edited once in the dashboard and every placement follows, with no release or reprint.",
          "A second step is to agree naming conventions before volume grows. Consistent slugs, campaign names and saved UTM places make a link library far easier to search by hand today, and they would make any future automated process much simpler to design. Keeping the spreadsheets used for bulk upload under version control, or at least in one shared location, gives you a record of what was created and when, which Recent uploads in the app supports with its own history of each file.",
        ],
      },
    ],
    faqs: [
      { q: "Can I Get An API Key?", a: "No. Keys are not issued because there is no public API. This will be announced clearly if it changes." },
      { q: "Is There An Unofficial Or Private API I Can Use?", a: "None is offered or supported. Automating the web app's interface is not a supported integration and may break without notice." },
      { q: "Will The API Be Included In Every Plan?", a: "Nothing about packaging or availability has been published, so there is nothing reliable to say about which plans might include it." },
      { q: "Where Do I Find The Roadmap Position?", a: "The API roadmap page in the main Developers section describes the direction in more detail and is kept consistent with this page." },
      { q: "Are Rate Limits Or Authentication Methods Documented?", a: "No. Neither exists as a public specification, so there is nothing to document. Any figures you see quoted for PRL.gg are not official." },
      { q: "What Should We Ask PRL.gg If An API Matters To Our Project?", a: "Ask whether any timetable exists, which tasks the first version is expected to cover and how links made by hand would relate to links made by code. Treat answers as current thinking rather than commitments." },
    ],
    related: ["developers", "developers/api-roadmap", "developers/register-api-interest", "ecosystem/developers", "ecosystem/sandbox"],
    status: "needs-client-input",
    indexable: false,
  },
  {
    slug: "ecosystem/status",
    category: "ecosystem",
    template: "company",
    title: "Status",
    seoTitle: "status.prl.gg: PRL.gg Service Status Page",
    description:
      "status.prl.gg is planned as PRL.gg's public service status page. No uptime figures or incident history are published yet; use in-app Support meanwhile.",
    eyebrow: "System Status",
    intro:
      "status.prl.gg is reserved for a public page showing whether PRL.gg's services are working normally. It is not live yet, and no uptime figures or incident history are published, so this page explains what it will show and what to do in the meantime.",
    audience: "Customers who rely on their short links staying available and want to know where to check if something seems wrong.",
    intent: "navigational",
    capabilities: ["support", "link-status", "issues", "notifications"],
    sections: [
      {
        heading: "What A Status Page Is For",
        body: [
          "When a link stops working, the first question is whether the problem is yours or the provider's. A status page answers that quickly. It lists each part of the service, shows whether it is operating normally, and records incidents with a short explanation of what happened and when it was resolved.",
          "Hosting it on a separate subdomain matters. If the main application has trouble, a status page served from the same place could go down with it, which is exactly when people need it most.",
        ],
      },
      {
        heading: "What status.prl.gg Is Intended To Show",
        body: [
          "The plan is to separate the components customers actually notice, so that a problem with one does not look like a problem with everything.",
        ],
        bullets: [
          "Redirects: whether short links are forwarding visitors",
          "Web app: whether you can sign in and manage links",
          "Browser extension: whether link creation from the extension works",
          "Analytics: whether click counts are updating",
          "Incident notes with start time, updates and resolution",
        ],
      },
      {
        heading: "What Is Published Today",
        body: [
          "Nothing yet. PRL.gg does not publish an uptime percentage, a service-level figure or a history of past incidents, and this page will not guess at any. When the status page launches, its figures will come from monitoring rather than from marketing copy.",
        ],
      },
      {
        heading: "If Something Looks Wrong Now",
        body: [
          "Check the link itself in your dashboard first. PRL.gg shows each link's status, so you can see whether it has expired, reached a click limit or been disabled, all of which stop a redirect by design. The Issues and notification areas in the app may also explain what has happened.",
          "If the link looks healthy but visitors still cannot reach the destination, contact Support from inside the app with the short link, the time you noticed the problem and, if possible, the country and device involved.",
        ],
      },
      {
        heading: "Preparing For The Launch",
        body: [
          "When the status page opens, the components listed above will be the ones customers can check. Until then, keeping a short note of the time, link and location whenever something seems wrong makes any later conversation with Support much quicker to resolve.",
        ],
      },
      {
        heading: "What Makes A Status Page Trustworthy",
        body: [
          "Not every status page earns confidence. The useful ones are updated by people who are actually handling an incident, post a first notice quickly even when the cause is unknown, and write updates in plain language rather than vague reassurance. They keep resolved incidents visible afterwards, so customers can see a pattern rather than a permanently green board.",
          "A good page also separates partial problems from complete outages. Slow analytics is a very different event from redirects failing, and customers deserve to know which one they are facing so they can decide whether to pause a campaign or carry on.",
        ],
        bullets: [
          "Early first notices, even before the cause is known",
          "Clear distinction between degraded and unavailable",
          "A visible history of resolved incidents",
          "Times stated with their timezone",
        ],
      },
      {
        heading: "Questions To Ask PRL.gg Today",
        body: [
          "If availability is central to your use of short links, raise it directly before a large campaign rather than after a problem. Reasonable questions include how customers are told about incidents at present, whether any notice is given before planned maintenance and who to contact if redirects appear to fail outside normal working hours. PRL.gg has not published answers, so record what you are told and the date you were told it.",
        ],
      },
      {
        heading: "Telling A Link Problem From A Service Problem",
        body: [
          "Most reports of a broken short link turn out to be about a single link rather than the service. A quick way to tell is to open a different, known-good PRL.gg link from the same device. If that one works, the issue is almost certainly specific to the first link: its status, its destination page or a rule applied to it. The Test destination check used when creating links confirms whether the destination page itself responds.",
          "If several unrelated links fail at once from different devices and networks, that points towards a wider problem and is worth reporting promptly with the details listed below.",
        ],
      },
    ],
    faqs: [
      { q: "Is There An Uptime Guarantee?", a: "No uptime figure or service-level commitment is published. Any agreement of that kind would need to be discussed directly with PRL.gg." },
      { q: "Can I Subscribe To Incident Alerts?", a: "Not yet. Subscriptions are something a status page would typically offer, but there is no status page to subscribe to today." },
      { q: "My Link Is Not Redirecting. Is PRL.gg Down?", a: "Check the link's status first; expiry, click limits, country rules or a disabled link all stop redirects intentionally. If none apply, raise it with in-app Support." },
      { q: "Is There A History Of Past Incidents I Can Review?", a: "No incident history is published. When the status page opens, the intention is for resolved incidents to stay visible there." },
      { q: "What Should I Include When Reporting A Possible Outage?", a: "The short link, the time you noticed the problem with its timezone, the country and device involved, and whether the link's status in your dashboard looks normal." },
      { q: "Will The Status Page Cover The Browser Extension?", a: "That is the intention, alongside redirects, the web app and analytics. Nothing is live yet, so no component list has been finalised." },
    ],
    related: ["support", "security/link-status-explained", "contact", "ecosystem/changelog", "ecosystem"],
    status: "needs-client-input",
    indexable: false,
  },
  {
    slug: "ecosystem/integrations",
    category: "ecosystem",
    template: "company",
    title: "Integrations",
    seoTitle: "integrations.prl.gg: How PRL.gg Connects Today",
    description:
      "integrations.prl.gg is reserved for future integrations. None are published yet; this page covers what genuinely connects today, from pasted links to QR files.",
    eyebrow: "Integrations",
    intro:
      "integrations.prl.gg is set aside for a future directory of connections between PRL.gg and other tools. No integrations are published today, so this page is honest about that and describes the ways PRL.gg already fits into the tools you use.",
    audience: "Marketing and operations teams working out how PRL.gg fits alongside their existing software.",
    intent: "informational",
    capabilities: ["shortening", "extension", "qr", "bulk", "utm"],
    sections: [
      {
        heading: "No Published Integrations Yet",
        body: [
          "PRL.gg does not currently list any official integrations with other software. There is no connector for e-commerce platforms, chat tools, automation services or advertising managers. If you read otherwise, it is not something PRL.gg has announced, and you should not plan around it.",
          "This subdomain exists so that, when integrations are released, each one can have a clear page describing what it does, what permissions it needs and how to remove it.",
        ],
      },
      {
        heading: "How PRL.gg Connects Today",
        body: [
          "The most universal connection is the link itself. A PRL.gg short link is an ordinary web address, so it can be pasted anywhere that accepts a URL: an email, a social post, an ad, a chat message, a document or a product page. Nothing needs installing on the other side.",
        ],
        bullets: [
          "Short links pasted into any tool that accepts a web address",
          "The browser extension, for creating links from the page you are viewing",
          "QR codes downloaded as PNG or SVG for design and print tools",
          "CSV or Excel files for bulk upload from spreadsheets",
        ],
      },
      {
        heading: "Working With Files Rather Than Connectors",
        body: [
          "Files are a practical bridge in the meantime. SVG QR codes scale cleanly in layout software, PNG files drop straight into presentations, and spreadsheets exported from a content plan or product catalogue can become a batch of links through bulk upload. UTM tags added to destinations carry campaign names through to whatever analytics tool you already use.",
        ],
      },
      {
        heading: "Requesting An Integration",
        body: [
          "If a particular connection would change how your team works, tell PRL.gg through Support or the contact page, and explain the job you want done rather than naming a product alone. Requests inform priorities but are not commitments, and no integration roadmap has been published.",
        ],
      },
      {
        heading: "Keeping Connections Tidy",
        body: [
          "Even without formal integrations, consistency helps. Agree a slug convention, store saved UTM values in the library rather than typing them each time, and keep the spreadsheets used for bulk upload in a shared location. When proper connectors arrive, that tidy groundwork will make adopting them far simpler for the whole team.",
        ],
      },
      {
        heading: "How To Assess An Integration When One Appears",
        body: [
          "When a link platform does publish integrations, each one deserves the same scrutiny as any new supplier connection. Check exactly what data passes between the two products and in which direction. Check what permissions the connection asks for, and whether a narrower set would do. Find out who in your organisation can install or remove it, and what happens to existing links if it is disconnected.",
          "A well-documented integration answers all of these on its own page. That is the standard this subdomain is meant to hold, and it is why nothing is listed here until there is something real to describe.",
        ],
        bullets: [
          "Data shared, and in which direction",
          "Permissions requested and whether they can be narrowed",
          "Who can install, pause or remove the connection",
          "The effect on existing links when disconnected",
        ],
      },
      {
        heading: "A Practical Workflow Without Connectors",
        body: [
          "Many teams already run PRL.gg comfortably alongside their other tools by treating the spreadsheet as the meeting point. A content or campaign plan is prepared in Excel, the bulk upload sample file shows the columns expected, and the finished batch is uploaded in one pass. Recent uploads then records who uploaded the file and how many rows were created, skipped or failed, which gives a simple audit trail without any connector.",
        ],
      },
      {
        heading: "Questions To Ask PRL.gg About Connections",
        body: [
          "If your evaluation depends on a particular connection, put the question to PRL.gg directly through Support or a booked call and note the answer with its date. Ask whether the connection you need is being considered at all, whether it would depend on a future API, and how links created today would carry over if a connector were introduced later. Since no integration roadmap is published, any reply is a statement of current thinking. It is still far better than relying on a third-party comparison site that lists integrations PRL.gg has never announced.",
        ],
      },
    ],
    faqs: [
      { q: "Does PRL.gg Integrate With Zapier, Shopify Or Slack?", a: "No official integrations with those or any other tools are published. Short links can still be pasted into any of them like any other URL." },
      { q: "Is The Browser Extension An Integration?", a: "It is the closest thing today: an official PRL.gg tool that works inside your browser so you can shorten the page you are on without opening the app." },
      { q: "Will Integrations Need An API First?", a: "Usually, connections between products are built on programmatic access, which PRL.gg describes as a future direction. No dates are announced for either." },
      { q: "Can PRL.gg Links Be Used With My Analytics Tool?", a: "Yes, indirectly. UTM tags added to a link's destination travel with the visitor, so the analytics tool on your site can read the campaign, source and medium in the usual way." },
      { q: "Can I Bring Links In From A Spreadsheet?", a: "Yes. Bulk upload accepts CSV or Excel files, and a sample file with a column guide shows what each column should contain." },
    ],
    related: ["features/browser-extension", "features/bulk-link-creation", "features/qr-code-generator", "developers/api-roadmap", "ecosystem/developers"],
    status: "needs-client-input",
    // Indexable since the route became the Integrations Directory (src/app/ecosystem/integrations), which lists
    // only real, existing pages and states plainly that no official connectors are published.
  },
  {
    slug: "ecosystem/sandbox",
    category: "ecosystem",
    template: "company",
    title: "Sandbox",
    seoTitle: "sandbox.prl.gg: Planned PRL.gg Testing Environment",
    description:
      "sandbox.prl.gg is reserved for a future isolated test environment. No sandbox exists today; here is how to trial links safely in your normal account instead.",
    eyebrow: "Sandbox",
    intro:
      "sandbox.prl.gg is reserved for an isolated environment where integrations could be tested without touching real links or real click data. No sandbox exists today, because there is no public API to test against.",
    audience: "Developers and careful administrators who want to experiment without affecting live links.",
    intent: "informational",
    capabilities: ["api-future", "expiry", "disable", "password", "link-history"],
    sections: [
      {
        heading: "What A Sandbox Would Be",
        body: [
          "In most software platforms a sandbox is a separate copy of the service with its own accounts and data. Requests made there behave like the real thing but never reach customers, so engineers can build and break things safely. It is closely tied to an API, since the main reason to need one is testing code.",
          "For PRL.gg, the intention would be a place where test links and test clicks never mix with production analytics, and where credentials used for experiments cannot affect a live workspace.",
        ],
      },
      {
        heading: "The Current Position",
        body: [
          "There is no sandbox, no test credentials and no separate environment. Because PRL.gg's API is a stated future direction rather than a released product, there is nothing for a sandbox to mirror yet. This page will be updated if that changes, and will not show placeholder access details in the meantime.",
        ],
      },
      {
        heading: "Trying Things Safely Today",
        body: [
          "You can still trial ideas inside your own account with some care. The controls PRL.gg already provides make it possible to keep a test link contained and to tidy it away afterwards.",
        ],
        bullets: [
          "Give test links an obvious slug so they are easy to find and remove",
          "Set an expiry so a test link stops working on its own",
          "Add a password if the test destination should stay private",
          "Disable the link once you are done, and check its History if you need a record",
        ],
      },
      {
        heading: "Keeping Test Clicks Out Of Reporting",
        body: [
          "Clicks on test links are counted like any other, so they appear in that link's analytics. Keeping experiments on their own links, rather than reusing a live campaign link, stops them distorting the numbers your team reports on.",
        ],
      },
      {
        heading: "When A Sandbox Might Make Sense",
        body: [
          "A separate testing environment becomes valuable once other systems can create or change links automatically, because mistakes in code can then affect many links at once. That is why the sandbox is tied to the API on the roadmap. For people working by hand in the app, the controls above already give a sensible margin of safety, and the link History shows exactly what was changed and when, which makes it easy to undo an experiment that went further than intended.",
        ],
      },
      {
        heading: "How To Evaluate A Sandbox When One Exists",
        body: [
          "A sandbox is only useful if it behaves like the real service in the ways that matter. When PRL.gg or any provider offers one, check that it applies the same rules as production, including expiry, click limits and password protection, so that tests reflect what customers will see. Check that its data is genuinely separate, and that nothing created there can ever be shared with the public by mistake.",
          "It is also worth asking how often the sandbox is brought into line with production, whether it is ever reset and what limits apply. A test environment that drifts away from the live product can give false confidence.",
        ],
        bullets: [
          "Same rules and controls as the live service",
          "Fully separate data and credentials",
          "A stated reset and refresh policy",
          "Clear labelling, so test links are never mistaken for real ones",
        ],
      },
      {
        heading: "A Simple Test Routine For Administrators",
        body: [
          "Before rolling out a new way of working, such as country rules for a regional campaign or one-time links for a giveaway, it helps to rehearse it on a test link. Create the link with a clearly temporary slug, apply the rule you want to trial, then open it from the situations your visitors will be in. Check that the expected page or message appears, and confirm in the link's analytics that the clicks were recorded as you would expect.",
          "Afterwards, disable the link and write a short note for colleagues describing what you learnt. That turns a private experiment into shared knowledge and avoids several people repeating the same test.",
        ],
      },
    ],
    faqs: [
      { q: "Can I Request Sandbox Access?", a: "Not at present. There is no sandbox to grant access to. You can register interest in programmatic access through the main Developers section." },
      { q: "Do Test Clicks Affect My Analytics?", a: "Yes, clicks on any link are recorded on that link. Use separate, clearly named links for tests so live campaign figures stay clean." },
      { q: "Is There A Trial Workspace For Evaluating PRL.gg?", a: "No separate trial environment is published. Evaluation happens in a normal account, using the safety controls described on this page." },
      { q: "Can I Delete A Test Link Entirely?", a: "The documented controls let you disable a link instantly or let it expire. Disabling is the safest way to retire a test, and its History keeps a record of what was done." },
      { q: "Can I Use A One-Time Link For Testing?", a: "Yes. A click limit can disable a link after a set number of clicks, including a single click, which suits a quick check that should not stay open." },
      { q: "Will A Sandbox Be Announced On This Page?", a: "If one is introduced, this subdomain and the main Developers section are where it would be described. No plans or dates have been published." },
    ],
    related: ["developers", "developers/api-roadmap", "ecosystem/api", "security/expiring-links-for-promotions", "security/disabling-links"],
    status: "needs-client-input",
    indexable: false,
  },
  {
    slug: "ecosystem/labs",
    category: "ecosystem",
    template: "company",
    title: "Labs",
    seoTitle: "labs.prl.gg: PRL.gg Experiments And Early Features",
    description:
      "labs.prl.gg is reserved for future experiments and early features. No beta programme is published today; here is how new PRL.gg work reaches customers now.",
    eyebrow: "Labs",
    intro:
      "labs.prl.gg is set aside for experimental and early-access work. PRL.gg does not run a published beta programme today, so this page explains what Labs would be and how new features currently arrive.",
    audience: "Curious customers and teams who like to see what is coming and give early feedback.",
    intent: "informational",
    capabilities: ["support", "notifications", "extension"],
    sections: [
      {
        heading: "What Labs Is Meant To Be",
        body: [
          "Many software companies keep a separate space for ideas that are not yet ready for everyone. Features there can be switched on by choice, may change shape quickly and might be withdrawn entirely if they do not prove useful. Putting them on their own subdomain makes that status obvious and keeps the main product calm.",
          "For PRL.gg, Labs would be the place to describe such experiments honestly: what each one does, who can try it, what feedback is wanted and what might happen to it next.",
        ],
      },
      {
        heading: "What Exists Today",
        body: [
          "There is no published beta or early-access programme, no opt-in list and no experimental features advertised. This page does not name any upcoming feature, because none has been announced in a form that would let us describe it accurately.",
        ],
      },
      {
        heading: "How New Work Reaches Customers Now",
        body: [
          "Improvements arrive as versioned releases of the web app and the browser extension. Inside the app, About PRL.gg in the profile menu shows the current versions and what is new, and the extension panel says when a newer version is ready. The Changelog subdomain and the What's New page describe that history.",
        ],
      },
      {
        heading: "Sharing Ideas In The Meantime",
        body: [
          "Feedback still shapes what gets built. If you have a request or have noticed something awkward, send it through in-app Support with an example of the task you were trying to complete. Specific, real situations are far more useful to a product team than general wishes.",
        ],
        bullets: [
          "Describe the job you were doing rather than only the feature you want",
          "Mention how often the situation comes up",
          "Say what you do today as a workaround",
        ],
      },
      {
        heading: "Principles For Any Future Experiments",
        body: [
          "If Labs opens, a few principles would guide it. Experiments would be clearly labelled, always optional and easy to switch off. Customers would be told what data an experiment uses and what happens to their links if it is withdrawn. Nothing experimental would be switched on for a whole workspace without an administrator choosing it. Those principles matter more than any particular feature, because they keep early access from undermining the reliability people expect from their links.",
        ],
      },
      {
        heading: "How To Judge Any Early-Access Programme",
        body: [
          "Early access can be rewarding, but it is worth knowing what you are agreeing to before you opt in. A well-run programme says how long an experiment is expected to last, whether it may change without notice and what support is offered while it runs. It explains whether feedback is gathered automatically or only when you choose to send it, and what happens to any links or settings created with the feature if it is withdrawn.",
          "For teams whose short links are printed or shared widely, that last point matters most. A link created with an experimental option should keep working, or at least fail predictably, if the option disappears.",
        ],
        bullets: [
          "Expected duration and the chance of change",
          "Support available during the experiment",
          "How feedback is collected",
          "What happens to links if the feature is withdrawn",
        ],
      },
      {
        heading: "Following How The Product Changes",
        body: [
          "Without a Labs programme, the best way to keep pace with PRL.gg is to watch the released product. The release notes show a steady pattern of practical additions: stepped link creation, a UTM library, referrer and affiliate crediting, click limits, country rules, link History and Profiles among them. Reading those notes alongside your own use of the app often reveals features your team has not yet adopted.",
          "Administrators may find it worth checking About PRL.gg in the profile menu every few weeks, noting the version and anything new, and sharing a short summary with colleagues. On 30 November 2026 the web app was reported at version 1.28.0 and the extension at 1.6.0, which gives a fixed point to compare against.",
        ],
      },
    ],
    faqs: [
      { q: "Can I Join A PRL.gg Beta?", a: "No beta programme is published at present. If one is introduced, Labs is where it would be explained." },
      { q: "Are Any Features In The App Experimental?", a: "PRL.gg does not label any current features as experimental. What you see in the app is the released product." },
      { q: "How Will I Know When Something New Is Released?", a: "Check About PRL.gg in the profile menu, which lists what is new, or read the Changelog and What's New pages." },
      { q: "How Do I Suggest A Feature?", a: "Use Suggest a feature or the Support page inside the app. Describe the task you were doing and your current workaround, as that is more useful than a feature name alone." },
      { q: "Will Experiments Ever Be Switched On Without My Agreement?", a: "No Labs programme exists yet. The principle described on this page is that anything experimental would need an administrator to choose it for a workspace." },
      { q: "Is labs.prl.gg Where Upcoming Features Are Announced?", a: "Not at present. Released improvements are described in the changelog and What's New, and no upcoming features have been announced." },
      { q: "Can I See Features Before My Colleagues Do?", a: "No. Without a published early-access programme, every workspace receives the same released product, and changes arrive through versioned releases of the web app and extension." },
    ],
    related: ["whats-new", "ecosystem/changelog", "support", "ecosystem/developers"],
    status: "needs-client-input",
    indexable: false,
  },
  {
    slug: "ecosystem/changelog",
    category: "ecosystem",
    template: "company",
    title: "Changelog",
    seoTitle: "changelog.prl.gg: PRL.gg Versions And Release History",
    description:
      "changelog.prl.gg tracks PRL.gg release history. On 30 November 2026 the web app was version 1.28.0 and the browser extension version 1.6.0.",
    eyebrow: "Changelog",
    intro:
      "changelog.prl.gg is the home for PRL.gg's release history: which version of the web app and browser extension is current, and how changes are recorded. For a readable tour of recent improvements, see What's New on the main site.",
    audience: "Customers, administrators and support teams who need to know which version they are on and what has changed.",
    intent: "informational",
    capabilities: ["create-link-steps", "utm", "crediting", "click-limit", "geo-rules", "link-history", "logs", "profiles", "bulk", "analytics", "extension"],
    sections: [
      {
        heading: "Current Versions",
        body: [
          "PRL.gg publishes a version number for each of its two customer-facing pieces of software. On 30 November 2026, the live version information published by prl.gg reported web app version 1.28.0 and browser extension version 1.6.0. The two are versioned separately because they are released separately.",
        ],
        bullets: [
          "Web app: 1.28.0, as reported on 30 November 2026",
          "Browser extension: 1.6.0, as reported on 30 November 2026",
        ],
        note: "Release dates for individual versions are not published, so this changelog does not list them.",
      },
      {
        heading: "Checking Your Own Version",
        body: [
          "Inside the app, open the profile menu and choose About PRL.gg. It shows the web app and extension versions you are running alongside a summary of what is new. The extension panel itself tells you when a newer version is ready, so you are not left on an old release without knowing.",
          "If you contact Support about unexpected behaviour, including both version numbers from that screen helps the team reproduce what you are seeing.",
        ],
      },
      {
        heading: "Themes In The Release Notes",
        body: [
          "Rather than a list of dated entries, PRL.gg's release notes are best read as themes that have developed across versions. Each one is covered in depth on the relevant feature page.",
        ],
        bullets: [
          "Stepped link creation, guiding each link through clear stages",
          "A UTM library for reusing campaign values",
          "Referrer, affiliate and coupon crediting",
          "Click limits and country rules",
          "Link History and team activity with logs",
          "Profiles, bulk upload history and live click counts",
        ],
      },
      {
        heading: "How Release History Is Presented",
        body: [
          "PRL.gg has not published a versioning policy, so treat the numbers as identifiers and read the release notes for what changed. This subdomain is intended to keep the full sequence in one place, with the main-site What's New page summarising highlights in plain language.",
        ],
      },
      {
        heading: "A Note On Accuracy",
        body: [
          "The figures on this page are tied to the date they were read. If you are reading this later, the versions shown in your own app are the authoritative ones.",
        ],
      },
      {
        heading: "What A Useful Changelog Contains",
        body: [
          "A changelog earns its place when readers can scan it quickly and act on it. Each entry should name the version, say in plain words what changed for the person using the product, and point to fuller guidance where a change alters a familiar workflow. Fixes deserve a mention as well as new features, because they often explain why something now behaves differently.",
          "Administrators benefit most when changes that affect permissions, reporting periods or how clicks are counted are called out clearly. For example, PRL.gg's release notes record that a short link opened once is counted once, even if a browser prefetches it or restores a sleeping tab. That kind of note explains movements in reported numbers that would otherwise be puzzling.",
        ],
        bullets: [
          "Version number for each entry",
          "Plain description of the change for users",
          "Links to the relevant guide or feature page",
          "Clear flags on changes to counting or permissions",
        ],
      },
      {
        heading: "Using The Changelog In A Team",
        body: [
          "For workspaces with several people, release notes are most useful when someone takes responsibility for reading them. A short internal message after each notable release, covering what changed and whether any habit should change with it, keeps everyone working the same way. Changes to how sources are checked, how uploads report warnings or how campaigns handle utm_campaign labels are the kind that deserve a mention, because they affect everyday link creation.",
          "Keep a simple note of the version you were on when an internal process was written. If the process later stops matching the screens, the changelog shows what moved in between.",
        ],
      },
    ],
    faqs: [
      { q: "Why Are There Two Version Numbers?", a: "The web app and the browser extension are separate pieces of software that update on their own schedules, so each has its own version." },
      { q: "When Was Version 1.28.0 Released?", a: "Release dates per version are not published. We can only say that 1.28.0 was the web app version reported on 30 November 2026." },
      { q: "Do I Need To Update The Web App Myself?", a: "The web app is served from prl.gg, so you use the current version when you load it. The extension panel tells you when a newer extension version is ready." },
      { q: "Where Can I Read About Features In More Detail?", a: "What's New on the main site describes recent improvements, and each feature page explains how a capability works." },
      { q: "Does PRL.gg Follow A Published Versioning Policy?", a: "No versioning policy has been published, so the numbers should be read as identifiers. The release notes are the reliable guide to what changed." },
      { q: "Where Does The Extension Tell Me About Updates?", a: "The extension panel shows when a newer version is available, and the download at prl.gg/extension/download is pre-configured for your PRL.gg server." },
      { q: "Should I Quote Version Numbers When Contacting Support?", a: "Yes. Including both the web app and extension versions from About PRL.gg helps the team reproduce what you are seeing." },
      { q: "Why Did My Click Numbers Change After An Update?", a: "Read the release notes for changes to how clicks are counted. For example, PRL.gg records that a short link opened once is counted once, even when a browser prefetches it or restores a sleeping tab." },
    ],
    related: ["whats-new", "features/browser-extension", "ecosystem/labs", "ecosystem/status", "support"],
    status: "verified",
    indexable: true,
  },

  // ───────────────────────────── CORPORATE ─────────────────────────────
  {
    slug: "ecosystem/careers",
    category: "ecosystem",
    template: "company",
    title: "Careers",
    seoTitle: "careers.prl.gg: The PRL.gg Careers Portal",
    description:
      "careers.prl.gg is reserved for a future PRL.gg recruitment portal with role listings and application tracking. For now, the main Careers page is the source.",
    eyebrow: "Careers Portal",
    intro:
      "careers.prl.gg is the address set aside for a dedicated recruitment portal. It is not live yet; the Careers page on the main site remains the place to learn about working at PRL.gg.",
    audience: "People interested in working at PRL.gg and recruiters looking for the right place to direct candidates.",
    intent: "navigational",
    capabilities: [],
    sections: [
      {
        heading: "Why A Separate Careers Portal",
        body: [
          "A careers page tells people what a company is like. A careers portal does the practical work of hiring: it lists open roles, takes applications, and lets candidates see where they stand without chasing anyone by email. Those are different jobs, and separating them keeps the main site focused on the product.",
        ],
      },
      {
        heading: "What The Portal Would Add",
        body: [
          "The intention is for careers.prl.gg to give candidates a clear, respectful experience from first visit to final decision.",
        ],
        bullets: [
          "A list of open roles, each with a full description",
          "An application form that saves progress",
          "Application tracking, so candidates can see their current stage",
          "Interview scheduling and clear communication about next steps",
          "A way to withdraw an application or update details",
        ],
      },
      {
        heading: "What Exists Today",
        body: [
          "None of those portal features are running yet, and this page does not list any vacancies, salaries or hiring timelines. The main-site Careers page is the current source for how PRL.gg thinks about work and how to get in touch about opportunities.",
          "If you have applied or expressed interest through the main site, that remains the channel the team will use. Nothing needs to be repeated here when the portal launches.",
        ],
      },
      {
        heading: "A Note On Recruitment Messages",
        body: [
          "Because this address is reserved but not yet live, be cautious about any message that claims to come from careers.prl.gg or asks for payment, bank details or identity documents early in a process. Genuine contact will be consistent with what the main Careers page describes. If in doubt, check through the contact page.",
        ],
      },
      {
        heading: "Accessibility And Fairness",
        body: [
          "Whatever form the portal takes, the intention is that it should be straightforward to use on any device, readable with assistive technology and clear about what information is being collected and why. Candidates should be able to understand each stage of a process before they enter it, know roughly how decisions are made and receive a reply whatever the outcome. Those expectations are part of why the portal is being planned carefully rather than launched quickly with an off-the-shelf form. Until it exists, the same standards apply to applications handled through the main Careers page, and feedback on that experience is welcome through the contact page.",
        ],
      },
      {
        heading: "What Candidates Should Expect From Any Careers Portal",
        body: [
          "A careers portal is the first piece of a company that many people use in earnest, so it says a lot about how the organisation works. A good one describes each role in concrete terms: the problems the person will work on, who they will work with and how success will be judged. It states the stages of the process before an application begins, and it explains how personal data will be stored and for how long.",
          "Candidates should also be able to save a partly completed application, correct mistakes after submitting and withdraw at any point without awkwardness. These are modest features, but they reflect respect for people's time.",
        ],
        bullets: [
          "Concrete role descriptions rather than generic lists",
          "The process stages, published up front",
          "A plain explanation of how personal data is handled",
          "Easy correction and withdrawal",
        ],
      },
      {
        heading: "Questions To Ask Before You Apply",
        body: [
          "Since the portal is not live, any questions about working at PRL.gg go through the main Careers page or the contact page. It is reasonable to ask whether a role is currently open, what the stages of the process would be and how long a reply usually takes. This page does not answer those on PRL.gg's behalf, because none of that information has been published here.",
        ],
      },
      {
        heading: "Learning About The Product Before Applying",
        body: [
          "Anyone considering PRL.gg as an employer will understand the work better by spending time with the product. The main site describes short links with editable destinations, QR codes, UTM tagging, campaigns, team roles and analytics, and What's New shows how those have developed. Creating an account and building a few links gives a practical sense of what the team builds and the people it serves, which makes any later conversation more specific.",
        ],
      },
    ],
    faqs: [
      { q: "Can I Apply Through careers.prl.gg?", a: "Not yet. Use the route described on the main-site Careers page until the portal is announced." },
      { q: "Will I Be Able To Track My Application?", a: "That is one of the main purposes planned for the portal. It is not available today." },
      { q: "Are There Open Roles Listed Here?", a: "This page does not list vacancies. Check the main Careers page for the current position." },
      { q: "Will PRL.gg Ever Ask For Payment During Recruitment?", a: "A genuine employer should not ask candidates to pay. Treat any such request claiming to come from PRL.gg as suspicious and check it through the contact page." },
      { q: "Can I Send A Speculative Application?", a: "The main Careers page explains how to get in touch about opportunities. This portal does not accept applications yet." },
      { q: "How Will I Know When The Portal Launches?", a: "The main Careers page will point to it once it is live. Until then, no link to careers.prl.gg should be treated as an application route." },
    ],
    related: ["careers", "about", "contact", "ecosystem"],
    status: "needs-client-input",
    indexable: false,
  },
  {
    slug: "ecosystem/trust",
    category: "ecosystem",
    template: "company",
    title: "Trust",
    seoTitle: "trust.prl.gg: The PRL.gg Trust Portal",
    description:
      "trust.prl.gg is reserved for a future portal with a document request flow for security reviews. Today the main Trust page explains PRL.gg's documented controls.",
    eyebrow: "Trust Portal",
    intro:
      "trust.prl.gg is set aside for a dedicated portal that supports security and procurement reviews. It is not live yet; the Trust page on the main site describes how PRL.gg protects links and accounts today.",
    audience: "Security reviewers, procurement teams and administrators assessing PRL.gg for their organisation.",
    intent: "navigational",
    capabilities: ["https", "password", "expiry", "click-limit", "geo-rules", "disable", "team", "logs", "link-history"],
    sections: [
      {
        heading: "What A Trust Portal Is For",
        body: [
          "When a company evaluates a new supplier, its security team usually sends a questionnaire and asks for supporting documents. A trust portal shortens that exchange by gathering the answers in one place and letting reviewers request anything more detailed through a controlled process rather than an email thread.",
        ],
      },
      {
        heading: "What trust.prl.gg Would Add",
        body: [
          "The main-site Trust page explains controls in plain language. The portal is intended to support the formal side of a review.",
        ],
        bullets: [
          "A document request flow, so reviewers can ask for material and see the status of each request",
          "A record of which documents were shared with whom",
          "Structured answers to common questionnaire topics",
          "A single contact route for security questions",
        ],
      },
      {
        heading: "Documented Controls Today",
        body: [
          "PRL.gg can only describe controls that are documented in the product. Links are served over HTTPS. Individual links can be protected with a password, given an expiry, capped with a click limit, restricted by country rules or disabled outright. Workspaces use roles to decide who can do what, and activity is recorded in logs and in each link's History. Account holders can sign out other devices.",
          "No certifications or third-party attestations are published, and this page does not claim any.",
        ],
      },
      {
        heading: "Where To Go Now",
        body: [
          "Read the main Trust page for an overview, and the security guides for detail on each control. If your review needs something those pages do not cover, contact PRL.gg directly and describe what your process requires, so the team can tell you what is available.",
        ],
      },
      {
        heading: "Making The Most Of Existing Controls",
        body: [
          "Reviewers often find that the controls themselves answer many questionnaire items. Expiry and click limits reduce the risk of old links being misused. Country rules restrict where a link can be opened. Roles keep editing rights with the right people, while logs and History give an audit trail of who changed what. Showing a reviewer those settings in a live workspace can be more persuasive than any document, and it reflects exactly how your own team will use PRL.gg.",
        ],
      },
      {
        heading: "Questions Reviewers Commonly Ask",
        body: [
          "Security questionnaires for a link platform tend to return to the same themes. Reviewers want to know how traffic is protected in transit, who inside a customer's organisation can change where links point, how access is removed when someone leaves, and what record exists of changes. PRL.gg can answer several of these from documented product features; others, such as hosting arrangements or data retention periods, are not published and need to be raised directly.",
        ],
        bullets: [
          "Transport security: links are served over HTTPS",
          "Change control: roles of Owner, Admin, Manager, Member and Viewer",
          "Access removal: owners and admins can sign a person out of their devices",
          "Audit trail: the Logs page and each link's History",
          "Not published: certifications, hosting details and retention periods",
        ],
      },
      {
        heading: "Preparing A Review Efficiently",
        body: [
          "Reviews move faster when the questions are specific. Before contacting PRL.gg, separate the items the product pages already answer from the ones that genuinely need a supplier response, and send only the second group. Note who will use PRL.gg, which roles they need and whether links will be printed or shared publicly, because that context shapes which controls matter most to your organisation.",
        ],
      },
      {
        heading: "Configuring A Workspace For Review",
        body: [
          "Before a security review, it helps to set up a workspace the way your organisation would actually run it. Assign roles deliberately, so that only a few people hold Owner or Admin rights and most colleagues work as Members or Viewers. Agree when links should carry an expiry or click limit, and when a password or country rule is appropriate. Then show reviewers the Logs page and a link's History, so they can see the audit trail working rather than reading about it.",
          "Someone given a temporary password must choose their own at first sign-in, and members can see their own sign-ins and the device each came from. Both points are worth mentioning when reviewers ask about account hygiene.",
        ],
      },
    ],
    faqs: [
      { q: "Can I Download Security Documents From trust.prl.gg?", a: "Not yet. The portal, including its document request flow, is planned rather than live. Contact PRL.gg with your review requirements." },
      { q: "Does PRL.gg Hold Any Security Certifications?", a: "None are published. This page names only the product controls that are documented." },
      { q: "How Do I End Sessions On A Lost Device?", a: "PRL.gg lets you sign out other devices from your account. The sessions and devices guide explains how." },
      { q: "Who Can Change Links In A Shared Workspace?", a: "That depends on each member's role. The roles guide sets out what each one allows." },
      { q: "Is There An Audit Trail Of Changes To Links?", a: "Yes. Every link has a History showing who changed what, when and what it was before, and the Logs page records sign-ins, actions and data changes with export." },
      { q: "Where Is PRL.gg Data Hosted?", a: "Hosting details are not published. Ask PRL.gg directly if your review requires them." },
    ],
    related: ["trust", "security/roles-explained", "security/sessions-and-devices", "security/how-password-protected-links-work", "contact"],
    status: "needs-client-input",
    indexable: false,
  },
  {
    slug: "ecosystem/media",
    category: "ecosystem",
    template: "company",
    title: "Media",
    seoTitle: "media.prl.gg: PRL.gg Newsroom And Brand Files",
    description:
      "media.prl.gg is planned as PRL.gg's newsroom, with a press archive and brand files. Download the official icon, wordmarks and share image from here today.",
    eyebrow: "Newsroom",
    intro:
      "media.prl.gg is the address for PRL.gg's newsroom. The full newsroom is still to come; meanwhile, the official brand files below are available and the main-site Media page is the source for press enquiries.",
    audience: "Journalists, writers, event organisers and partners who need accurate information and approved brand assets.",
    intent: "navigational",
    capabilities: ["shortening"],
    sections: [
      {
        heading: "What The Newsroom Will Hold",
        body: [
          "A newsroom gives the press a dependable place to find announcements and assets without having to ask. The intention is for media.prl.gg to keep a dated archive of announcements, so that anyone writing about PRL.gg can see what has been said officially and when.",
        ],
        bullets: [
          "A newsroom archive of announcements",
          "Approved brand files in one download area",
          "Short, factual descriptions of the company and product",
          "A clear contact route for media enquiries",
        ],
      },
      {
        heading: "Brand Files Available Now",
        body: [
          "These are the official PRL.gg brand files. Please use them as supplied rather than recreating the logo, and choose the white wordmark when placing it on dark backgrounds.",
        ],
        bullets: [
          "Icon: /brand/prl-icon.svg",
          "Wordmark: /brand/prl-wordmark.svg",
          "Wordmark for dark backgrounds: /brand/prl-wordmark-white.svg",
          "Social share image: /og-image.png",
        ],
        note: "The SVG files scale to any size without losing sharpness, which makes them the better choice for print.",
      },
      {
        heading: "Describing PRL.gg Accurately",
        body: [
          "PRL.gg stands for Personal Redirect Link. It is a link management platform for creating short links with editable destinations, adding campaign tags, generating QR codes and reading click analytics. Writers are welcome to use that description. Please avoid attributing features, customers or figures that PRL.gg has not published.",
        ],
      },
      {
        heading: "Press Enquiries Today",
        body: [
          "Until the newsroom is fully in place, the Media page on the main site is the source for press information and the contact route for interviews or comment. Mentioning your publication and deadline helps the team respond appropriately.",
        ],
      },
      {
        heading: "Using The Brand Well",
        body: [
          "A few simple habits keep the brand recognisable wherever it appears. Leave clear space around the logo so it is not crowded by other elements. Do not stretch, recolour, rotate or add effects to it. Write the name as PRL.gg, with capitals for PRL and a lower-case gg, and avoid splitting it across lines. When linking to PRL.gg in coverage, link to the main site rather than this subdomain, since the newsroom address is still being prepared. If you need a format that is not listed here, ask through the Media page rather than converting the files yourself, so that colours and proportions stay correct.",
        ],
      },
      {
        heading: "Choosing The Right File",
        body: [
          "Each of the four files has a clear job. The icon suits small spaces such as avatars, favicons in mock-ups and event app listings, where the full name would be too small to read. The standard wordmark is the default for articles and slides on light backgrounds. The white wordmark is for dark or photographic backgrounds. The share image is the picture shown when a PRL.gg page is posted on social platforms, and it is a sensible choice for a header image in online coverage.",
        ],
        bullets: [
          "Small square spaces: the icon",
          "Light backgrounds: the standard wordmark",
          "Dark backgrounds: the white wordmark",
          "Article headers and social previews: the share image",
        ],
      },
      {
        heading: "What Journalists Can Verify",
        body: [
          "Accurate coverage relies on facts that can be checked. Product details, such as editable destinations, QR codes in PNG and SVG, UTM tagging, bulk upload and team roles, are described on the main site and can be confirmed there. Version information is also public: on 30 November 2026 the web app was reported as 1.28.0 and the extension as 1.6.0. Customer names, user numbers and financial figures are not published, so please ask rather than estimate.",
        ],
      },
      {
        heading: "Making A Press Request That Gets Answered",
        body: [
          "A clear request saves time on both sides. State your publication or event, the angle of the piece and your deadline with its timezone. Say whether you need a quote, background information, a product demonstration or only brand files, and list any facts you would like confirmed. If you plan to describe a particular feature, name it, so the reply can point you to the relevant page.",
          "Requests for figures that PRL.gg has not published, such as customer counts or revenue, are unlikely to be answered, so it is better to frame the piece around the product and how it is used.",
        ],
      },
    ],
    faqs: [
      { q: "Can I Use The PRL.gg Logo In An Article?", a: "Yes, for editorial coverage of PRL.gg. Use the official files listed on this page without altering their shape or colours." },
      { q: "Which Logo File Should I Use On A Dark Background?", a: "Use prl-wordmark-white.svg, which is designed for dark backgrounds." },
      { q: "Is There A Press Release Archive?", a: "A newsroom archive is planned for this subdomain. For now, the main Media page and What's New hold the current information." },
      { q: "What Does PRL Stand For?", a: "Personal Redirect Link." },
      { q: "Can PRL.gg Provide User Numbers Or Customer Names For A Story?", a: "None are published. Ask through the Media page, and please do not estimate figures that PRL.gg has not released." },
      { q: "Is There A PNG Version Of The Wordmark?", a: "The wordmarks are supplied as SVG files. If your publishing system needs another format, request it through the Media page rather than converting the files yourself." },
      { q: "How Should PRL.gg Be Written In Copy?", a: "Write it as PRL.gg, with PRL in capitals and gg in lower case, and keep it on one line. On first mention it can help readers to explain that it stands for Personal Redirect Link." },
    ],
    related: ["media", "about", "whats-new", "contact"],
    status: "needs-client-input",
    indexable: true,
  },
  {
    slug: "ecosystem/investors",
    category: "ecosystem",
    template: "company",
    title: "Investors",
    seoTitle: "investors.prl.gg: PRL.gg Investor Relations",
    description:
      "investors.prl.gg is reserved for a future investor relations portal with reports and announcements. The main Investors page is today's source of information.",
    eyebrow: "Investor Relations",
    intro:
      "investors.prl.gg is set aside for an investor relations portal. It is not live and publishes no financial information; the Investors page on the main site is the current place to learn about PRL.gg's position and to make contact.",
    audience: "Prospective and existing investors, analysts and advisers seeking official information about PRL.gg.",
    intent: "navigational",
    capabilities: [],
    sections: [
      {
        heading: "What An Investor Portal Does",
        body: [
          "Investor relations is about consistency: everyone with a legitimate interest receives the same official information at the same time. A dedicated portal supports that by keeping reports, announcements and contact routes together, separate from product marketing that is written for a different audience.",
        ],
      },
      {
        heading: "What investors.prl.gg Would Add",
        body: [
          "If and when PRL.gg chooses to publish investor material, this subdomain is the intended home for it. The aim would be a clear, dated record rather than scattered updates.",
        ],
        bullets: [
          "An archive of reports and announcements, each dated",
          "A sign-up for official updates",
          "Secure access for documents shared with specific parties",
          "A named contact route for investor questions",
        ],
      },
      {
        heading: "What Is Published Today",
        body: [
          "PRL.gg does not publish financial results, valuations, funding details, customer numbers or growth figures, and this page does not offer any. Nothing here should be read as an offer of securities or as a forecast. The main-site Investors page sets out the company's current stance and how to get in touch.",
        ],
        note: "Treat any unsolicited investment offer that claims to come from investors.prl.gg with caution, and verify it through the main site.",
      },
      {
        heading: "Understanding The Product First",
        body: [
          "For anyone assessing the business, the clearest view comes from the product itself. The About page explains what PRL.gg is for, What's New shows how the product has developed, and the feature pages describe what is available today in plain terms.",
        ],
      },
      {
        heading: "How Information Will Be Shared",
        body: [
          "A sound investor relations practice publishes material to everyone at once rather than to selected contacts first. If PRL.gg begins publishing investor material, the intention is that announcements appear on this portal with a date, that later corrections are marked clearly rather than silently edited, and that historic documents remain available so readers can follow a consistent record. Until then, any conversation about investment is a direct one, handled through the contacts described on the main Investors page. That keeps responsibility clear and avoids informal updates being mistaken for official statements, which matters for both the company and anyone assessing it.",
        ],
      },
      {
        heading: "What A Credible Investor Portal Shows",
        body: [
          "Investor portals vary widely in quality. The credible ones date every document, state the period it covers and explain how any figures were prepared. They keep a single archive instead of replacing old material, mark corrections openly and make clear which documents are public and which were shared under specific terms. They also give a named route for questions so that answers come from an accountable source.",
        ],
        bullets: [
          "Every document dated, with its period stated",
          "An unbroken archive, including superseded material",
          "Corrections marked rather than hidden",
          "A clear line between public and restricted documents",
        ],
      },
      {
        heading: "Questions To Put To PRL.gg Directly",
        body: [
          "Because nothing financial is published, anyone with a genuine interest should raise questions through the route on the main Investors page. Sensible starting points are how the company prefers to be approached, what information it is prepared to share at an early stage and under what terms. This page cannot answer those questions, and any answer offered on PRL.gg's behalf by a third party should be confirmed through the official route.",
        ],
      },
      {
        heading: "Protecting Yourself From Impersonation",
        body: [
          "Reserved but inactive addresses are sometimes imitated by people hoping to exploit an organisation's name. Be wary of any message that uses PRL.gg's name to offer shares, tokens or guaranteed returns, that pushes for quick decisions, or that asks for money to be sent to a personal account. PRL.gg publishes no investment offers on this subdomain.",
          "If something arrives that you cannot verify, do not reply to it or follow its links. Instead, reach PRL.gg through the contact details on the main site, which you can find independently, and ask whether the message is genuine.",
        ],
      },
    ],
    faqs: [
      { q: "Does PRL.gg Publish Financial Reports?", a: "No financial reports are published. If that changes, this portal is where they would appear." },
      { q: "How Can I Contact PRL.gg About Investment?", a: "Use the route described on the main Investors page or the contact page." },
      { q: "Is PRL.gg Publicly Listed?", a: "No listing information is published by PRL.gg, and this page does not make any statement about ownership or listing." },
      { q: "Will This Portal Carry Share Price Information?", a: "Nothing of that kind is published or planned publicly. The portal's contents would depend on what PRL.gg decides to share." },
      { q: "Where Can I Learn What The Product Does?", a: "The About page, the feature pages and What's New describe the product as it stands. The web app was reported at version 1.28.0 on 30 November 2026." },
      { q: "Can I Sign Up For Investor Updates?", a: "Not yet. A sign-up is one of the intended features of this portal, but it is not live." },
      { q: "How Can I Check Whether An Investment Approach Is Genuine?", a: "Do not reply to the message or use its links. Find PRL.gg's contact details on the main site yourself and ask the team directly whether the approach came from them." },
      { q: "Does This Page Contain Any Forecast Or Offer?", a: "No. Nothing on this page is an offer of securities, a forecast or a statement about the company's finances, ownership or valuation." },
    ],
    related: ["investors", "about", "whats-new", "contact"],
    status: "needs-client-input",
    indexable: false,
  },
  {
    slug: "ecosystem/sustainability",
    category: "ecosystem",
    template: "company",
    title: "Sustainability",
    seoTitle: "sustainability.prl.gg: PRL.gg Sustainability Hub",
    description:
      "sustainability.prl.gg is reserved for future reporting on PRL.gg's environmental progress. Today the main Sustainability page sets out the company's approach.",
    eyebrow: "Sustainability",
    intro:
      "sustainability.prl.gg is the address set aside for a hub that would track PRL.gg's environmental and social progress over time. It is not live yet, and the Sustainability page on the main site remains the source for the company's current approach.",
    audience: "Customers with supplier sustainability requirements, procurement teams and anyone interested in how PRL.gg operates.",
    intent: "navigational",
    capabilities: ["destination-edit", "qr"],
    sections: [
      {
        heading: "Why A Separate Hub",
        body: [
          "A statement of intent and a record of progress serve different purposes. The main-site page explains how PRL.gg thinks about sustainability. A hub would hold the evidence: dated reports, methods used and how figures change from one period to the next, in a form that procurement and sustainability teams can cite.",
        ],
      },
      {
        heading: "What sustainability.prl.gg Would Add",
        body: [
          "The intended contents follow what supplier reviews commonly ask for.",
        ],
        bullets: [
          "Periodic reports, each with its reporting period stated",
          "An explanation of how any figures were calculated",
          "A request route for supplier questionnaires",
          "A history of commitments and progress against them",
        ],
      },
      {
        heading: "What Is Published Today",
        body: [
          "PRL.gg does not publish emissions figures, energy data, targets or certifications, and this page does not estimate any. Inventing numbers would defeat the purpose of a reporting hub. When figures are published, they will appear here with their method and period.",
        ],
      },
      {
        heading: "Less Reprinting Through Editable Links",
        body: [
          "One practical point is worth making about the product itself. Because a PRL.gg short link's destination can be changed after it is shared, a QR code printed on packaging, signage or brochures can be pointed somewhere new without reprinting the material. That is a design choice that can reduce waste, though PRL.gg does not publish any measurement of the effect.",
        ],
      },
      {
        heading: "Supporting Customer Reporting",
        body: [
          "Many organisations now report on the environmental impact of their suppliers, and they need consistent information to do so. The intention for this hub is to make that easier: a clearly dated set of documents, a plain description of how any figures were produced, and a named contact for follow-up questions. That helps customers fill in their own reports without guessing. Until the hub exists, the best approach is to contact PRL.gg with the specific questions your process asks, so the team can tell you honestly what can and cannot be answered today, rather than offering general statements that would not stand up to review.",
        ],
      },
      {
        heading: "How To Read Any Supplier's Sustainability Claims",
        body: [
          "Sustainability statements from software suppliers range from careful reporting to vague reassurance. The useful ones state a reporting period, say which activities were included and which were left out, and explain where the underlying data came from. Claims about reduced impact should describe what they are compared with. Where a statement uses words such as green or neutral without a method, treat it as an aspiration rather than evidence.",
          "Applying that test to PRL.gg is straightforward at present: no figures or claims are published, so there is nothing to weigh. The hub is meant to change that only when there is something measured to report.",
        ],
        bullets: [
          "A stated reporting period",
          "A clear boundary of what was counted",
          "The source of the underlying data",
          "A comparison point for any reduction claimed",
        ],
      },
      {
        heading: "Practical Choices Customers Can Make",
        body: [
          "While PRL.gg publishes no figures of its own, customers can still make choices with the product that reduce avoidable waste. Printing a QR code that encodes a short link, rather than a long destination URL, means the code can be repointed when a promotion ends or a page moves, so signage and packaging stay usable for longer. Downloading codes as SVG files lets designers scale them for any print size without producing extra proofs.",
          "Expiry dates also help. A link that switches itself off when a campaign ends avoids visitors landing on outdated pages, and the code can be given a new destination later if the printed material is still in circulation.",
        ],
      },
    ],
    faqs: [
      { q: "Does PRL.gg Publish A Sustainability Report?", a: "Not at present. A dedicated hub is planned, and the main Sustainability page describes the current approach." },
      { q: "Can PRL.gg Complete Our Supplier Sustainability Questionnaire?", a: "Contact PRL.gg with the questionnaire. A formal request route is planned for this hub but is not live yet." },
      { q: "Does PRL.gg Set Environmental Targets?", a: "No targets are published. If any are adopted, this hub is where they would be recorded alongside progress." },
      { q: "Can Editing A Link Really Avoid Reprinting?", a: "If a printed QR code uses a PRL.gg short link, you can change where it points without changing the code itself, so the printed item stays usable." },
      { q: "Has PRL.gg Measured The Waste Avoided By Editable Links?", a: "No. The ability to repoint a printed code is a product feature, but no measurement of its environmental effect is published." },
      { q: "What Should We Send When Asking About Sustainability?", a: "Send the specific questions your process requires, with any deadline. Specific questions allow PRL.gg to say clearly what can and cannot be answered." },
      { q: "Does PRL.gg Hold Environmental Certifications?", a: "None are published, and this page does not claim any." },
      { q: "How Can Expiry Dates Help Reduce Waste?", a: "A link that switches itself off when a campaign ends stops visitors reaching outdated pages, and because the destination can be edited, the printed code can later be given a new purpose instead of being discarded." },
      { q: "Will The Hub Include Social As Well As Environmental Topics?", a: "That is the intention, covering both environmental and social progress, but no content has been published yet. The main Sustainability page sets out the current approach." },
    ],
    related: ["sustainability", "about", "features/qr-code-generator", "contact"],
    status: "needs-client-input",
    indexable: false,
  },
];

export default pages;
