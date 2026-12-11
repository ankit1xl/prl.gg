import type { PageEntry } from "../types";

const pages: PageEntry[] = [
  {
    slug: "product/url-shortening",
    category: "url-shortening",
    template: "feature",
    title: "URL Shortening",
    seoTitle: "URL Shortener With Custom Slugs And Tracking",
    description: "Turn long, complicated URLs into clean PRL.gg short links with a slug you choose, optional UTM tracking, protection and a QR code ready to download.",
    eyebrow: "Core Feature",
    intro: "PRL.gg turns a long, complicated URL into a short link on the PRL.gg domain, with words you choose at the end. Every link you create can carry tracking, protection and a QR code, and stays editable after you share it.",
    audience: "Marketers, business owners, creators and teams who share links across many channels and want them short, readable and measurable.",
    intent: "commercial",
    capabilities: ["shortening", "custom-slugs", "create-link-steps", "utm", "qr", "analytics", "destination-edit", "https", "link-status"],
    sections: [
      {
        heading: "From Long URL To Short Link",
        body: [
          "A campaign page, a shared document or a product listing often arrives as a URL full of paths, IDs and parameters. PRL.gg replaces it with something like PRL.gg/summer: short enough for a bio, a slide or a text message, and readable enough that people know roughly where it leads.",
          "Creating a link follows a guided sequence rather than a single box, so the optional parts are there when you need them and easy to skip when you don't.",
        ],
        steps: [
          { title: "Link", body: "Paste the destination URL and choose the slug. Test destination checks the page and shows its name, so you can confirm it is the right one." },
          { title: "UTM Tracking", body: "Add utm_source, utm_medium, utm_campaign and the other tags, and watch each one appear as the link is built." },
          { title: "Security", body: "Optionally add a password, an expiry, a click limit or a country rule." },
          { title: "Scheduling And Review", body: "Check everything in one place before PRL.gg creates the link." },
        ],
      },
      {
        heading: "What Comes With Every Link",
        body: ["A PRL.gg short link is more than a shorter string. Each one is created with the following available from the start:"],
        bullets: [
          "A download-ready QR code in PNG or SVG, with a branded frame option.",
          "Click analytics: total clicks, unique visitors, sources, referrers, devices, browsers and countries.",
          "A destination you can change later without changing the link people already have.",
          "A status you can read at a glance: Active, Expired, Protected or Disabled.",
        ],
      },
      {
        heading: "What Happens When Someone Clicks",
        body: [
          "The visitor reaches PRL.gg over HTTPS, any rules you set on the link are applied, and they are sent on to the destination in milliseconds while the click details are recorded. If the link is password protected, expired or disabled, those rules apply before anyone reaches the destination.",
        ],
        note: "PRL.gg does not publish a specific redirect time. 'In milliseconds' is the claim the product itself makes.",
      },
      {
        heading: "Where To Go Next",
        body: [
          "If you are new to PRL.gg, start with a single link for something you share often, then look at its analytics after a few days. You can create an account at https://prl.gg/signup, or sign in at https://prl.gg/login if you already have one.",
        ],
      },
      {
        heading: "Worked Example: One Offer, Three Places",
        body: [
          "Illustrative example: a small shop runs a weekend offer on a product page whose address includes a category path, a product ID and several tracking parameters. The owner creates PRL.gg/flash, tests the destination to confirm the page name is the offer page, adds utm_campaign for the weekend, and sets an expiry for Sunday night.",
          "The same link goes into an Instagram bio, a WhatsApp broadcast and a printed counter card using its QR code. On Monday the link has disabled itself, and the analytics show how many clicks and unique visitors each source produced, which countries they came from and which devices they used.",
        ],
      },
      {
        heading: "Common Mistakes And How To Avoid Them",
        body: ["Most problems with short links come from a few habits that are easy to correct at creation:"],
        bullets: [
          "Skipping Test destination: a typo in the long URL travels with every share. Check the page name before saving.",
          "Choosing a slug tied to a date or price that will change: prefer words that stay true if the offer is extended.",
          "Sharing one link everywhere when you need channel figures: point several slugs at the same destination instead.",
          "Forgetting the end date: if an offer stops, set an expiry or switch the link off so visitors are not sent to a stale page.",
        ],
      },
      {
        heading: "What To Measure After Launch",
        body: [
          "Open the Links list after a few days and look at the 'At a glance' row: clicks, visitors, the top link, links with no clicks yet and links ending soon. A link with no clicks usually points to a placement problem rather than a link problem. For links that matter, open the link details to read the click timeline and heatmap, and compare sources to see which channel is doing the work.",
        ],
      },
    ],
    faqs: [
      { q: "Can I Create Many Short Links At Once?", a: "Yes. You can upload a CSV or Excel file to create many short links, slugs, campaigns, UTM sets and QR codes in one pass, and Recent uploads shows what was created, skipped or failed." },
      { q: "Is There A Browser Extension For Creating Links?", a: "Yes. PRL.gg offers a browser extension from its download page. Which browsers it supports has not been published, so check the download page for current details." },
      { q: "Do PRL.gg Short Links Use My Own Domain?", a: "No. Links are created on the PRL.gg domain, for example PRL.gg/offer. The branding comes from the slug you choose rather than from a separate domain." },
      { q: "Do I Have To Add UTM Tags Or Protection?", a: "No. Tracking and protection are optional steps. You can create a plain short link with just a destination and a slug." },
      { q: "Can I Change Where A Link Goes After I Have Shared It?", a: "Yes. You can change the destination at any time, and the short link and its QR code keep working with the new address." },
      { q: "Is There A QR Code For Every Short Link?", a: "Yes. Every short link comes with a QR code you can download as PNG or SVG." },
    ],
    related: ["product/custom-slugs", "platform/create-link", "guides/create-your-first-short-link", "product/qr-code-generator", "url-shortening/what-is-a-url-shortener"],
    demo: "shortener",
    status: "verified",
  },
  {
    slug: "url-shortening/what-is-a-url-shortener",
    category: "url-shortening",
    template: "resource",
    title: "What Is A URL Shortener?",
    seoTitle: "What Is A URL Shortener? A Plain-English Definition",
    description: "A URL shortener swaps a long web address for a short one that redirects to it. Learn how they work, why people use them and what to look for beyond length.",
    eyebrow: "Definition",
    intro: "A URL shortener is a service that gives a long web address a short alias. When someone opens the short version, the service sends them on to the original address.",
    audience: "Anyone meeting short links for the first time, or explaining them to colleagues and clients.",
    intent: "informational",
    capabilities: ["shortening", "custom-slugs", "analytics", "destination-edit"],
    sections: [
      {
        heading: "The Basic Idea",
        body: [
          "Web addresses grow long for good reasons. A shop page may include a category path and a product ID; a campaign link may carry five tracking parameters; a shared file may include a long access token. None of that is meant for people to read, yet people are the ones who have to copy, paste, type or trust these addresses.",
          "A shortener stores the long address against a short code and answers requests for that code with a redirect. The visitor sees a brief hop and lands on the original page. The short address is a pointer, not a copy of the page.",
        ],
      },
      {
        heading: "Why People Use Them",
        body: ["The reasons have widened over time. Length was the first, but it is rarely the only one now."],
        bullets: [
          "Space: bios, text messages, slides and printed material have little room.",
          "Readability: a short link can be read aloud or typed from a poster.",
          "Measurement: because every click passes through the service, it can be counted.",
          "Control: the destination can often be changed after the link is shared.",
        ],
      },
      {
        heading: "Random Codes Versus Chosen Words",
        body: [
          "Many shorteners generate a random string, such as a jumble of letters and numbers. It is short, but it tells the reader nothing. Others let you choose the ending, which is usually called the slug. A chosen slug like PRL.gg/proposal tells someone what they are about to open, which tends to matter when the link arrives from someone they do not know well.",
        ],
      },
      {
        heading: "How PRL.gg Fits The Definition",
        body: [
          "PRL.gg is a URL shortener in the sense above: paste a destination, choose a slug, and PRL.gg creates a short link on its domain. It then adds the parts that make a link manageable over time, including click analytics, UTM tracking, QR codes, protections such as passwords and expiry dates, and the ability to change the destination without changing the link.",
          "That is why PRL.gg describes itself as a link management platform rather than just a shortener. The short link is the starting point.",
        ],
      },
      {
        heading: "A Worked Example In Plain Terms",
        body: [
          "Illustrative example: a charity wants supporters to find its annual report, which lives at a long address on a document-sharing service. Read aloud at an event, that address is useless. A short link such as PRL.gg/report can be said in two words, printed on a programme and typed on a phone in seconds.",
          "If the report is later moved to the charity's own website, the short link can be pointed there and nobody who already has it needs to be told. That single example covers the three things a shortener usually offers: brevity, readability and a pointer that can be redirected.",
        ],
      },
      {
        heading: "What To Look For Beyond Length",
        body: ["Almost any shortener will make an address shorter. The differences appear later, once links are in use. As a checklist:"],
        bullets: [
          "Can you choose the words at the end, or only accept a random code?",
          "Can you change the destination after sharing, and see a record of past changes?",
          "Does it report clicks, unique visitors, sources and countries rather than only a total?",
          "Can a link be protected, given an expiry date, or switched off?",
          "Can a team share the work with clear roles?",
        ],
      },
      {
        heading: "Common Misunderstandings",
        body: [
          "People sometimes assume a short link is a security feature, or that it hides the destination permanently. Neither is quite right. A short link changes the address people see, not the safety of the page it leads to, and anyone who follows it will arrive at the destination. Another frequent assumption is that a short link lasts forever on its own; in practice it is only as useful as the page it points to, which is why being able to update and monitor it matters.",
        ],
      },
    ],
    faqs: [
      { q: "Why Do Some Short Links Look Like Random Characters?", a: "Many services generate a code automatically to save effort. It works as a pointer but tells the reader nothing about the destination. PRL.gg lets you choose a slug instead." },
      { q: "Can A Short Link Be Turned Off?", a: "On PRL.gg, yes. You can switch a link off at any time, set an expiry date, or set a click limit so it disables itself." },
      { q: "Does A Short Link Host A Copy Of The Page?", a: "No. It only points to the original address. If the original page is removed, the short link still redirects, but to a page that no longer exists, unless its destination is updated." },
      { q: "Is A URL Shortener The Same As A Redirect?", a: "A shortener uses redirects. The redirect is the mechanism; the shortener is the service that creates and manages the short addresses that trigger them." },
      { q: "What Is The Part After The Slash Called?", a: "It is usually called the slug or the back-half. In PRL.gg/summer, the slug is 'summer'." },
      { q: "Can I See Who Clicked A Short Link?", a: "PRL.gg reports aggregate details such as clicks, unique visitors, countries, devices, browsers and referrers. It does not describe identifying individual people." },
    ],
    related: ["url-shortening/how-url-redirects-work", "slugs/what-is-a-url-slug", "product/url-shortening", "compare/url-shortener-vs-link-management-platform", "resources/what-is-link-management"],
    status: "verified",
  },
  {
    slug: "url-shortening/how-url-redirects-work",
    category: "url-shortening",
    template: "resource",
    title: "How URL Redirects Work",
    seoTitle: "How URL Redirects Work, From Click To Destination",
    description: "What happens in the moment between tapping a short link and seeing the page: the request, the redirect response, the rules in between and the click record.",
    eyebrow: "Explainer",
    intro: "Between the tap on a short link and the page appearing, there is a short exchange between the browser and the redirect service. Understanding it makes it easier to see what a short link can and cannot do.",
    audience: "Marketers, support teams and curious readers who want a clear mental model of redirects without the jargon.",
    intent: "informational",
    capabilities: ["shortening", "https", "analytics", "password", "expiry", "disable", "geo-rules", "click-limit"],
    sections: [
      {
        heading: "The General Sequence",
        body: ["As general web knowledge, a redirect works in a few small steps:"],
        steps: [
          { title: "The Browser Asks For The Short Address", body: "Your browser contacts the service that owns the short domain and requests the slug." },
          { title: "The Service Looks Up The Slug", body: "It finds the destination stored for that slug, along with any rules attached to it." },
          { title: "The Service Answers With A New Location", body: "Instead of a page, it responds with an instruction to go elsewhere. HTTP has several redirect status codes for this, which differ mainly in how browsers and search engines are told to treat the move." },
          { title: "The Browser Follows", body: "It requests the destination and shows that page. To the visitor, this feels like a single click." },
        ],
      },
      {
        heading: "Where PRL.gg's Rules Sit",
        body: [
          "The middle step is where a link management platform does its work. On PRL.gg, every hop is served over HTTPS and link-level rules are applied before the visitor reaches the destination. Depending on how the link is set up, that can mean asking for a password first, refusing a visitor from a blocked country, or stopping because the link has expired, reached its click limit or been disabled.",
          "If none of those rules apply, the visitor is sent straight on. PRL.gg describes this as happening in milliseconds; it does not publish a specific figure.",
        ],
      },
      {
        heading: "Where The Click Is Recorded",
        body: [
          "Because the request passes through PRL.gg, the click details are recorded along the way: the time, the referring site, the device, browser and country. That is the source of everything in the link's analytics. PRL.gg also avoids counting the same open twice when a browser prefetches a link or restores a sleeping tab.",
        ],
      },
      {
        heading: "What A Redirect Cannot Do",
        body: [
          "A redirect only decides where someone goes. It cannot repair a broken destination page, and it does not change the content of the page itself. If the destination is removed or moved, the redirect will faithfully send people to the old address until you update it.",
        ],
        note: "PRL.gg does not document which HTTP status code its redirects use, so this page does not state one.",
      },
      {
        heading: "Worked Example: Following One Click",
        body: [
          "Illustrative example: someone taps PRL.gg/offer in a text message. Their phone contacts PRL.gg over HTTPS and asks for 'offer'. PRL.gg finds the stored destination and checks the link's rules. Suppose the link has an expiry date that has not yet passed and no password, so nothing stops the visitor.",
          "PRL.gg records the click details and answers with the destination address. The phone then requests the shop page and displays it. If the same person had tapped the link a day after the expiry, the rules check would have stopped them before the shop page, and the link status in the dashboard would read Expired.",
        ],
      },
      {
        heading: "Troubleshooting A Redirect That Seems Wrong",
        body: ["When a short link does not behave as expected, the cause usually sits in one of a few places. Work through them in order:"],
        steps: [
          { title: "Check The Link's Status", body: "In the Links list, see whether it is Active, Expired, Protected or Disabled. A rule may be doing exactly what it was set to do." },
          { title: "Check The Stored Destination", body: "Open the link and confirm the destination address. The History shows whether someone changed it recently." },
          { title: "Test The Destination Itself", body: "Use Test destination to confirm the page exists and shows the expected name." },
          { title: "Check The Country Rule", body: "If one visitor cannot get through and others can, a country allow or block rule may apply to them." },
        ],
      },
      {
        heading: "Redirects And The Wider Link Journey",
        body: [
          "A redirect is one hop in a longer chain. The destination site may add its own redirects, for example sending a visitor from an old page to a new one, and each extra hop adds a little time. As a general habit, point short links at the final address rather than at an address that itself redirects. It keeps the journey shorter and makes the destination shown by Test destination match the page visitors actually see.",
        ],
      },
    ],
    faqs: [
      { q: "What Happens If A Link Reaches Its Click Limit?", a: "PRL.gg disables the link once the set number of clicks is reached, so later visitors are stopped before the destination. This is how one-time links work." },
      { q: "Can I See Where A Link Pointed Before A Redirect Was Changed?", a: "Yes. Every link has a History that records who changed what, when, and what it was before." },
      { q: "Why Does A Short Link Sometimes Show A Page Before The Destination?", a: "On PRL.gg, that happens when a rule applies first, for example a password prompt on a protected link or a notice when a link has expired." },
      { q: "Does A Redirect Slow The Page Down?", a: "There is an extra request, but on PRL.gg it resolves in milliseconds. The destination page's own loading time usually matters far more." },
      { q: "Can A Redirect Change The Page Content?", a: "No. It only decides the address the browser goes to. What appears there is controlled by the destination site." },
      { q: "Are Clicks Still Recorded On Protected Links?", a: "Yes. PRL.gg says protected links still record analytics." },
    ],
    related: ["url-shortening/what-is-a-url-shortener", "url-shortening/https-redirects", "url-shortening/fast-redirects", "developers/redirect-basics", "analytics/accurate-click-counting"],
    status: "verified",
  },
  {
    slug: "url-shortening/what-is-a-personal-redirect-link",
    category: "url-shortening",
    template: "resource",
    title: "What Is A Personal Redirect Link?",
    seoTitle: "What Is A Personal Redirect Link? The Idea Behind PRL",
    description: "PRL stands for Personal Redirect Link: a short link that carries your words, stays under your control and can be redirected wherever it needs to go next.",
    eyebrow: "The PRL Idea",
    intro: "PRL.gg takes its name from the Personal Redirect Link. The phrase describes a link that is yours in three ways: it says what you choose, it goes where you decide, and you can change that decision later.",
    audience: "People curious about the name, and anyone deciding whether a link should be treated as something to manage rather than something to paste and forget.",
    intent: "informational",
    capabilities: ["shortening", "custom-slugs", "destination-edit", "analytics", "expiry", "disable", "team"],
    sections: [
      {
        heading: "Personal: Your Words At The End",
        body: [
          "Most links are generated for you. A Personal Redirect Link ends in words you chose, such as PRL.gg/offer or PRL.gg/proposal. The reference copy for PRL.gg sums it up as 'Your link, your words'. A chosen slug makes the link readable to the person receiving it and recognisable to your own team months later.",
        ],
      },
      {
        heading: "Redirect: It Points, It Does Not Hold",
        body: [
          "The link itself contains nothing but an instruction to go somewhere else. That separation is what makes it useful. The address you print, post or send stays fixed, while the place it leads can change behind it.",
          "On PRL.gg you can change a link's destination without changing the link already shared, so a printed brochure, a pinned social post or a QR code on a shop window stays valid when the page it should open changes.",
        ],
      },
      {
        heading: "Link: Managed For Its Whole Life",
        body: ["A link is shared once but used for months. Treating it as personal means you stay in charge of each stage of that life:"],
        bullets: [
          "Before sharing: test the destination, add UTM tags, set protection.",
          "While live: watch clicks, visitors, sources and countries.",
          "When things change: update the destination, extend the expiry or reactivate it.",
          "When it is done: let it expire or switch it off.",
        ],
      },
      {
        heading: "Why The Distinction Matters",
        body: [
          "For example, a consultant might send PRL.gg/proposal to a prospective client. If the proposal document is revised, the consultant updates the destination rather than emailing a new link. If the deal falls through, the link can be disabled. The client only ever sees one address.",
          "That is the practical difference between a short URL and a Personal Redirect Link: the second one remains answerable to the person who made it.",
        ],
      },
      {
        heading: "Setting Up Your First Personal Redirect Link",
        body: ["The idea only becomes useful once a link is set up to be managed. A sensible first link looks like this:"],
        steps: [
          { title: "Pick Something You Share Often", body: "A booking page, a portfolio or a current offer. Frequent sharing is where control pays back." },
          { title: "Choose Words That Will Stay True", body: "PRL.gg/book will outlast PRL.gg/book-march, because the destination can change behind it." },
          { title: "Test The Destination", body: "Confirm the page name before saving so the first version is right." },
          { title: "Decide On Its End", body: "If the link has a natural end date, set an expiry. If it is meant to last, leave it open and review it periodically." },
        ],
      },
      {
        heading: "Mistakes That Undo The Idea",
        body: ["A Personal Redirect Link only stays personal if it is looked after. These habits quietly erode that control:"],
        bullets: [
          "Pasting the raw destination in some places and the short link in others, so only part of the traffic can be redirected or measured.",
          "Creating a fresh link every time a page changes, leaving older copies pointing at stale pages.",
          "Letting nobody own the link in a team, so changes are made without anyone checking the History.",
          "Never opening the analytics, so a link that stopped earning clicks is not noticed.",
        ],
      },
      {
        heading: "How It Connects To The Rest Of PRL.gg",
        body: [
          "The concept sits underneath every other part of the platform. Each link comes with a QR code that encodes the short address, so printed codes inherit the same ability to be redirected. UTM tags travel with the destination, so campaigns stay measurable after a change. Profiles, the link-in-bio pages, give a person or business a home that their own short link can point to. The common thread is one stable address with a destination and rules that remain under your control.",
        ],
      },
    ],
    faqs: [
      { q: "Does A Personal Redirect Link Need My Name In It?", a: "No. 'Personal' describes ownership and control. The slug can be any words that suit the link, such as PRL.gg/offer or PRL.gg/menu." },
      { q: "What Should I Measure On A Personal Redirect Link?", a: "Start with clicks and unique visitors over 7, 30 or 90 days, then look at sources and countries. If a link's clicks fall away, check whether the destination still suits the people arriving, and update it rather than issuing a new link." },
      { q: "Can Several People Manage The Same Link?", a: "Yes, within a workspace. Roles decide who can create, edit, disable or view links, and the link's History shows each change and who made it." },
      { q: "What Does PRL Stand For?", a: "Personal Redirect Link. It is the concept behind the product name PRL.gg." },
      { q: "Is A Personal Redirect Link Only For Individuals?", a: "No. 'Personal' refers to control over the link, not the size of the user. Teams use PRL.gg with roles such as Owner, Admin, Manager, Member and Viewer." },
      { q: "Can I Retire A Link I No Longer Want People To Use?", a: "Yes. You can switch it off at any time, or set an expiry date so it disables itself." },
      { q: "Do I Need A Different Link For Each Version Of A Page?", a: "Not necessarily. You can keep one link and update its destination when the page changes." },
      { q: "Can I See What A Link Pointed To Before?", a: "Yes. Every PRL.gg link has a History showing who changed what, when, and what it was before, so earlier destinations are not lost when you update one." },
    ],
    related: ["about", "product/custom-slugs", "product/destination-management", "url-shortening/what-is-a-url-shortener", "why-prl-gg"],
    status: "verified",
  },
  {
    slug: "url-shortening/branded-short-links",
    category: "url-shortening",
    template: "topic",
    title: "Branded Short Links",
    seoTitle: "Branded Short Links People Recognise Before They Tap",
    description: "Make short links recognisable with a branded slug on PRL.gg, so people can see what they are opening and your team can tell links apart at a glance.",
    eyebrow: "Branding",
    intro: "A branded short link is one that carries a recognisable word rather than a random code. On PRL.gg, that branding lives in the slug: PRL.gg/yourbrand-offer instead of a meaningless string.",
    audience: "Brands, agencies and small businesses who want shared links to look deliberate and trustworthy.",
    intent: "commercial",
    capabilities: ["branded-links", "custom-slugs", "multi-slugs", "qr"],
    sections: [
      {
        heading: "What 'Branded' Means On PRL.gg",
        body: [
          "PRL.gg links are created on the PRL.gg domain. The branded part is the slug you choose after it. A link such as PRL.gg/harbour-cafe or PRL.gg/autumn-menu names the business and the purpose in one readable phrase.",
        ],
        note: "Using your own separate domain for short links is not part of PRL.gg's documented features. Branding is done through the slug.",
      },
      {
        heading: "Why Recognisable Links Earn The Click",
        body: [
          "People decide whether to tap in a fraction of a second, often from a message preview or a crowded caption. A link that names the sender and the subject gives them something to recognise. A random code gives them nothing, and may look like the kind of link people have been told to avoid.",
          "Branded slugs help on your side too. In a list of hundreds of links, PRL.gg/spring-sale-ig is easy to find and understand; a random code needs a lookup. The Links list lets you search and filter, and a meaningful slug is what makes that search work.",
        ],
      },
      {
        heading: "Building A Branded Slug",
        body: ["A useful branded slug usually combines two or three parts:"],
        bullets: [
          "A short brand or product word that people already know.",
          "The purpose or offer, such as menu, booking or launch.",
          "Optionally, a channel marker such as -ig or -mail when you need separate tracking.",
        ],
      },
      {
        heading: "One Brand, Many Channels",
        body: [
          "PRL.gg lets many slugs point at the same destination. For example, a salon might share PRL.gg/glow-ig on Instagram, PRL.gg/glow-wa on WhatsApp and PRL.gg/glow-qr on a counter card. Each is branded consistently, and each reports its own clicks, so the salon can see which channel actually sent people.",
          "Every link also comes with a QR code, available with a branded frame, so printed material can carry the same naming as your digital posts.",
        ],
      },
      {
        heading: "Worked Example: A Bakery's Branded Set",
        body: [
          "Illustrative example: a bakery called Crumb launches a new loaf. It creates PRL.gg/crumb-sourdough as the main link, then PRL.gg/crumb-sourdough-ig and PRL.gg/crumb-sourdough-qr for Instagram and a window poster, all pointing at the same product page.",
          "Customers see the bakery's name and the product before they tap. The team sees three clearly named rows in the Links list, can search for 'crumb' to find every bakery link, and can compare clicks between the post and the poster without opening each link.",
        ],
      },
      {
        heading: "Mistakes That Weaken A Branded Link",
        body: ["Branding only helps if it stays consistent and readable. Watch for these:"],
        bullets: [
          "Abbreviating the brand so heavily that customers no longer recognise it.",
          "Mixing styles, such as CrumbSourdough in one place and crumb_sourdough in another, which makes links look unrelated.",
          "Putting a price or date in the slug that becomes untrue when the offer changes.",
          "Using a branded slug for a page that does not match it, which undermines the trust the name was meant to build.",
        ],
      },
      {
        heading: "Measuring Whether Branding Is Working",
        body: [
          "PRL.gg does not publish figures comparing branded and unbranded links, so judge it on your own data. Watch clicks and unique visitors per link, and compare similar placements over similar periods. The Overview Performance chart can compare a span with the previous one, which helps when you switch from an old naming style to a branded one. Look at referrers as well: a branded link that is being passed on tends to show up from sources you did not post to yourself.",
        ],
      },
      {
        heading: "Deciding When A Link Should Be Branded",
        body: [
          "Not every link needs careful naming. A link you send once to a colleague can use whatever slug is quickest. Branding earns its effort when a link will be seen by customers, shared publicly, printed, or kept for months. As a rule of thumb, if the link will appear somewhere your logo would appear, give it a branded slug. If it will be read by your team in the Links list for a long time, give it a descriptive one. Both habits cost a few seconds at creation and save confusion later, when dozens of similar links sit side by side.",
        ],
      },
    ],
    faqs: [
      { q: "Will A Branded Slug Stop People Being Cautious?", a: "It helps them recognise the sender and subject, but careful readers will still judge the context. Make sure the destination matches what the slug promises." },
      { q: "Can I Use My Own Domain Instead Of PRL.gg?", a: "Separate short domains are not among PRL.gg's documented features. Branding is applied through the slug on the PRL.gg domain." },
      { q: "How Long Should A Branded Slug Be?", a: "Short enough to read at a glance and type without errors. Two or three short words joined by hyphens is usually enough." },
      { q: "Can Several Branded Slugs Open The Same Page?", a: "Yes. You can point many slugs at one destination, and each one reports separately." },
      { q: "Do Branded QR Codes Exist Too?", a: "Yes. QR codes can be downloaded with a branded frame as well as in plain PNG and SVG." },
      { q: "Should Every Team Member Invent Their Own Branded Slugs?", a: "It works better with an agreed pattern, such as brand, then offer, then channel. A shared convention keeps the Links list readable and stops two people creating near-identical slugs for the same campaign." },
    ],
    related: ["url-shortening/link-trust", "slugs/how-to-choose-a-good-slug", "slugs/channel-specific-slugs", "qr-codes/branded-qr-frames", "security/branded-trust"],
    status: "verified",
  },
  {
    slug: "url-shortening/short-vs-long-urls",
    category: "url-shortening",
    template: "resource",
    title: "Short Vs Long URLs",
    seoTitle: "Short URLs Vs Long URLs: When Each One Works",
    description: "Long URLs are precise but fragile in print, speech and messages. See where long addresses fail, where short links help, and when a long URL is still fine.",
    eyebrow: "Comparison",
    intro: "Long URLs are not wrong. They are precise and descriptive for machines. They just fail in places where people have to read, type, say or trust them, and that is where short links earn their place.",
    audience: "Marketers and teams deciding when to shorten a link and when to leave it alone.",
    intent: "informational",
    capabilities: ["shortening", "custom-slugs", "analytics", "destination-edit"],
    sections: [
      {
        heading: "Where Long URLs Work Well",
        body: [
          "Inside a website's own navigation, in a browser's address bar or in a hyperlink behind anchor text, a long URL rarely causes trouble. Nobody needs to read it, and it carries useful structure. If a link will only ever be clicked, never seen, length is mostly irrelevant.",
        ],
      },
      {
        heading: "Where Long URLs Fail",
        body: ["Problems start when the address itself is exposed to people or to cramped layouts:"],
        bullets: [
          "Printed material: nobody types forty characters from a leaflet correctly.",
          "Spoken channels: a podcast host cannot read out a query string.",
          "Messages and bios: limited space, and long strings wrap or get cut.",
          "Trust: a wall of parameters looks suspicious to a cautious reader.",
          "Change: a long URL is tied to one page; if the page moves, every copy breaks.",
        ],
      },
      {
        heading: "What A Short Link Adds",
        body: [
          "A short link such as PRL.gg/menu fixes the human problems directly: it is easy to read, type and say. On PRL.gg it also adds things a long URL cannot do on its own. Clicks are counted with sources, devices and countries; the destination can be changed after sharing; and the link can be protected, scheduled to expire or switched off.",
        ],
      },
      {
        heading: "A Simple Decision Rule",
        body: [
          "Shorten a link when a person will see it, type it, say it or scan it, or when you want to measure it or change it later. Leave it long when it is hidden behind anchor text on your own site and you have no need to track or redirect it.",
          "For example, a restaurant might keep long URLs in its website menu navigation but use PRL.gg/menu on the table card, where guests will type or scan it.",
        ],
      },
      {
        heading: "Worked Comparison: The Same Page, Two Ways",
        body: [
          "Illustrative example: a gym shares a class timetable at an address containing a site path, a location ID, a week number and three UTM parameters, roughly ninety characters in all. On a poster it would need two lines of small type. As PRL.gg/timetable, it fits on one line, can be read from across the room and is far less likely to be mistyped.",
          "The long version would also need reprinting each week if the week number changed. The short version keeps its address, and the gym updates the destination when the new timetable is published.",
        ],
      },
      {
        heading: "Checklist: Should I Shorten This Link?",
        body: ["Ask these questions before deciding. One 'yes' is usually enough reason to shorten:"],
        bullets: [
          "Will a person need to read, type or say this address?",
          "Will it appear in print, on a slide, in a bio or in a text message?",
          "Do I want to know how many people opened it and from where?",
          "Might the destination change while the link is still in circulation?",
          "Do I want the option to protect, expire or switch off the link later?",
        ],
      },
      {
        heading: "Mistakes On Both Sides",
        body: [
          "The common error with long URLs is exposing them where they do not belong, such as pasting a tracking-heavy address into a printed flyer. The common error with short links is shortening without a purpose: a random code adds a hop but no readability, and an untracked link with no plans to change it adds little. If you shorten, choose a meaningful slug, test the destination and decide how you will use the analytics. If none of that matters, a plain hyperlink may be enough.",
        ],
      },
    ],
    faqs: [
      { q: "Is A Long URL Ever More Trustworthy Than A Short One?", a: "Sometimes, when it shows a familiar domain the reader already knows. A short link with a descriptive slug and a clear message around it closes much of that gap, while being far easier to read and type." },
      { q: "Should Internal Website Links Be Shortened?", a: "Usually not. Links within your own pages are clicked rather than read, so a long address causes no problem there. Short links are most useful where people see or share the address." },
      { q: "Does A Short Link Hide The Long URL Completely?", a: "It shows the short address in place of the long one, but visitors still arrive at the destination and will see its full address in their browser." },
      { q: "Are Short Links Worse For Search Engines?", a: "Short links are usually shared in places search engines do not rank, such as messages, print and bios. For pages on your own site, use the full URL in your internal navigation." },
      { q: "Do Short Links Hide Where They Go?", a: "They can. That is why a readable slug matters: it tells people what to expect even though the full address is not shown." },
      { q: "Should I Shorten Links Inside Emails?", a: "If you want to measure clicks per email or change the destination later, yes. If the link is hidden behind text and needs neither, it is optional." },
      { q: "Can A Long URL Be Tracked Without Shortening It?", a: "UTM tags can be added to a long URL, but PRL.gg's click analytics apply to its short links, because the click passes through PRL.gg." },
      { q: "Does Shortening Change The Page People See?", a: "No. Visitors land on exactly the same page the long URL would open, including any tracking tags attached to it." },
    ],
    related: ["url-shortening/long-links-that-break", "url-shortening/memorable-links", "url-shortening/what-is-a-url-shortener", "utm/hide-long-utm-urls", "product/url-shortening"],
    status: "verified",
  },
  {
    slug: "url-shortening/shorten-long-campaign-urls",
    category: "url-shortening",
    template: "topic",
    title: "Shorten Long Campaign URLs",
    seoTitle: "Shorten Long Campaign URLs Without Losing UTM Tags",
    description: "Keep every UTM tag on a campaign link while sharing a clean PRL.gg short link instead. Tags stay on the destination, the shared address stays short.",
    eyebrow: "Campaign Links",
    intro: "Campaign URLs grow long because tracking needs detail: source, medium, campaign name and more. PRL.gg keeps that detail on the destination and gives you a short, clean link to share in its place.",
    audience: "Marketers running campaigns across several channels who need full UTM tagging without ugly links.",
    intent: "commercial",
    capabilities: ["shortening", "utm", "create-link-steps", "multi-slugs", "campaigns", "analytics", "issues"],
    sections: [
      {
        heading: "The Problem With Parameter-Heavy URLs",
        body: [
          "A tagged URL can easily stretch past a hundred characters once utm_source, utm_medium, utm_campaign, utm_term and utm_content are added. It works, but it is awkward to post, tiring to read and easy to break when someone copies only part of it.",
        ],
      },
      {
        heading: "How PRL.gg Handles It",
        body: [
          "In PRL.gg, UTM tags are added during link creation, on the UTM Tracking step. Each tag is shown as the link is built, so you can see the full tagged destination before saving. The short link you share stays clean, for example PRL.gg/summer-mail, while the visitor still arrives with every parameter in place.",
        ],
        steps: [
          { title: "Paste The Landing Page", body: "Use the plain page URL as the destination." },
          { title: "Choose A Slug", body: "Name it after the campaign and, if useful, the channel." },
          { title: "Add The Tags", body: "Fill in the UTM fields, or pick a saved place from your UTM library to reuse its usual medium and terms." },
          { title: "Review And Create", body: "Check the tagged destination, then create the link and share the short version." },
        ],
      },
      {
        heading: "One Campaign, One Link Per Channel",
        body: [
          "On the UTM Tracking step you can switch between one link and a link for each place. That creates a separate short link per source, each with its own tags, so Instagram, email and WhatsApp traffic do not blur together. Group them into a campaign and you can read the whole campaign as one number, or open each link for its own figures.",
        ],
      },
      {
        heading: "Catching Tagging Mistakes",
        body: [
          "If the Source you choose does not match the URL, for example the URL already says utm_source=whatsapp but you picked Facebook, PRL.gg warns before saving and offers one-click fixes or 'Keep as it is'. After launch, if clicks mostly arrive from a different site than the tagged Source, PRL.gg raises an issue so you can create a better-matched link.",
        ],
      },
      {
        heading: "Worked Example: A Newsletter And Two Socials",
        body: [
          "Illustrative example: a bookshop promotes an author evening. The landing page is the event page on its website. On the UTM Tracking step, the team switches to a link for each place and picks three saved places: newsletter, Instagram and Facebook. PRL.gg creates PRL.gg/author-night-mail, PRL.gg/author-night-ig and PRL.gg/author-night-fb, each carrying the right utm_source and utm_medium, all sharing utm_campaign=author-night.",
          "The newsletter goes out with a clean link, the social posts carry their own, and the campaign view later shows the evening's total alongside each channel's share. Nobody had to paste a hundred-character URL anywhere.",
        ],
      },
      {
        heading: "Common Tagging Mistakes To Avoid",
        body: ["Most campaign reporting problems start with inconsistent tags rather than with the links themselves:"],
        bullets: [
          "Mixing capitalisation, such as Instagram and instagram, which analytics tools usually treat as different sources.",
          "Reusing a link tagged for one channel in another, so its clicks are credited to the wrong place.",
          "Leaving utm_campaign blank on some links, which splits the campaign into unlabelled fragments.",
          "Typing tags by hand each time instead of using saved places from the UTM library.",
        ],
      },
      {
        heading: "What To Check Once The Campaign Is Running",
        body: [
          "Open the campaign and read its total first, then compare channels. Watch the Issues page: if a link tagged for Instagram is mostly being clicked from LinkedIn, PRL.gg raises an issue, and you can choose 'Create a … link' for the real source or mark it 'This is expected'. In your web analytics tool, check that the sessions arriving carry the same source and medium you set, which confirms the tags survived the journey intact.",
        ],
      },
      {
        heading: "Shortening Many Campaign Links At Once",
        body: [
          "For larger campaigns, creating links one at a time becomes slow. Bulk Upload accepts a CSV or Excel file and creates the short links, slugs, campaigns, UTM sets and QR codes in one pass. Download the sample file, follow the column guide, and upload. Rows whose Source does not match their URL are created with warnings, and 'Download Errors & Warnings' lists them so you can review each one. Recent uploads records who uploaded the file and how many links were created, skipped or failed.",
        ],
      },
    ],
    faqs: [
      { q: "Should The Slug Repeat The UTM Values?", a: "It helps when it reflects them loosely, such as -mail for an email link, because people reading the Links list can match a link to its tags without opening it. It does not need to copy every tag." },
      { q: "Do The UTM Tags Survive The Redirect?", a: "Yes. The tags are part of the destination, so the visitor lands on the fully tagged URL." },
      { q: "Can I Reuse The Same Tags Across Campaigns?", a: "Yes. Saved places in the UTM library keep each source's usual medium, spots and terms, and can be imported from Excel or CSV." },
      { q: "Can I Create The Per-Channel Links In Bulk?", a: "Yes. You can pick several places at once on the UTM Tracking step, or use Bulk Upload with a spreadsheet." },
      { q: "Will A Mismatched Source Be Blocked?", a: "No. PRL.gg warns you and suggests fixes, but you can choose 'Keep as it is' if the mismatch is intentional." },
      { q: "Can I Add A Coupon Or Referrer To A Campaign Link?", a: "Yes. Links can be credited to referrers, affiliates and coupon codes using utm_referral, utm_affiliate and utm_coupon_code, and a campaign can have a default coupon code." },
    ],
    related: ["product/utm-tracking", "utm/hide-long-utm-urls", "guides/create-links-for-several-sources", "utm/source-check", "product/campaign-management"],
    status: "verified",
  },
  {
    slug: "url-shortening/fast-redirects",
    category: "url-shortening",
    template: "topic",
    title: "Fast Redirects",
    seoTitle: "Fast Redirects: What PRL.gg Says About Speed",
    description: "Why redirect speed matters for short links, what PRL.gg states about its redirects resolving in milliseconds, and which performance figures are not published.",
    eyebrow: "Performance",
    intro: "A short link adds one small step before the destination. PRL.gg says its redirects resolve in milliseconds, so the audience lands on the page before they notice the hop. This page explains why that matters and what has not yet been published.",
    audience: "Marketers and technical reviewers who want to understand redirect performance before adopting a link platform.",
    intent: "informational",
    capabilities: ["https", "shortening", "create-link-steps"],
    sections: [
      {
        heading: "Why Redirect Speed Matters",
        body: [
          "Every extra moment between a tap and a visible page is a chance for someone to give up, especially on mobile connections. A redirect should be invisible: the visitor taps PRL.gg/offer and simply sees the offer.",
          "In practice, the destination page's own loading time is usually the larger factor. A fast redirect in front of a slow page still feels slow, so speed is best treated as a shared responsibility between the link and the page.",
          "QR scans follow the same path. A PRL.gg QR code encodes the same short link, so a scan goes through the same redirect as a tap; any delay people notice is usually the camera app rather than the link.",
        ],
      },
      {
        heading: "What PRL.gg States",
        body: ["The verified claims are deliberately modest:"],
        bullets: [
          "Redirects resolve in milliseconds.",
          "Every hop is served over HTTPS.",
          "Link-level rules, such as passwords, expiry or country restrictions, are applied before the visitor reaches the destination.",
          "Click details are recorded while the visitor is redirected.",
        ],
      },
      {
        heading: "What Is Not Published Yet",
        body: [
          "PRL.gg has not published a specific latency figure, an uptime figure or the HTTP status code its redirects use. This page will not invent them. If those numbers matter to your evaluation, ask the team directly through https://prl.gg/book-a-call/.",
        ],
        note: "Awaiting client input: published redirect performance figures, if PRL.gg chooses to share them.",
      },
      {
        heading: "Keeping The Whole Journey Quick",
        body: ["A few habits help the experience feel fast from tap to page, whichever platform you use:"],
        bullets: [
          "Point links at the final page, not at another redirect or a shortened URL.",
          "Use Test destination when creating the link to confirm the page loads and is the right one.",
          "Check mobile load time of landing pages, since most taps on shared links happen on phones.",
          "Remove protections you no longer need, as a password step is deliberately an extra pause.",
        ],
      },
      {
        heading: "How To Judge Speed In Your Own Evaluation",
        body: ["Without a published figure, the fairest approach is to look at the experience your audience actually has. A simple check:"],
        steps: [
          { title: "Create A Test Link", body: "Point a PRL.gg link at a page you know loads quickly, so the page itself does not dominate the result." },
          { title: "Open It On Real Devices", body: "Try a phone on mobile data and a laptop on office Wi-Fi, since those are where your links will be opened." },
          { title: "Compare With The Direct Address", body: "Open the destination directly and note whether the difference is noticeable to a person rather than only to a timer." },
          { title: "Record What You Saw", body: "Treat the result as your own observation, not as a published PRL.gg figure." },
        ],
      },
      {
        heading: "Common Causes Of A Link That Feels Slow",
        body: [
          "When someone reports that a short link is slow, the redirect is rarely the main cause. As general guidance, the usual culprits are a heavy landing page, a destination that redirects again to another address, an in-app browser that is slow to start, or a weak mobile signal. Checking the destination with Test destination and opening the final page directly helps separate a slow page from a slow hop.",
        ],
      },
      {
        heading: "What We Are Waiting To Confirm",
        body: ["This page is marked as awaiting client input. The following details are not yet published by PRL.gg, and they will be added here only if the team confirms them:"],
        bullets: [
          "A measured redirect latency figure and how it was measured.",
          "An uptime or availability figure.",
          "The HTTP status code used for redirects.",
        ],
      },
      {
        heading: "What You Can Measure Today",
        body: [
          "While redirect timings are unpublished, PRL.gg's analytics still show whether people are getting through. Clicks and unique visitors per link, the click timeline and the devices and browsers report all reflect completed visits. If a link's clicks look healthy but your website analytics show far fewer arrivals, the gap usually points to the destination page or to tagging rather than to the hop. Comparing the two sets of figures is a practical way to spot where visitors drop away, without relying on any speed figure PRL.gg has not stated.",
        ],
      },
    ],
    faqs: [
      { q: "Is A Published Speed Figure Likely To Be Added?", a: "That is for PRL.gg to decide. Until a figure is published, this page will only repeat the stated claim that redirects resolve in milliseconds." },
      { q: "How Fast Is A PRL.gg Redirect Exactly?", a: "PRL.gg states that redirects resolve in milliseconds. A precise figure has not been published." },
      { q: "Do Protections Slow The Redirect?", a: "A password prompt adds a step by design, because the visitor must enter it first. Other rules are applied before the destination is reached." },
      { q: "Does Chaining Short Links Slow Things Down?", a: "Generally yes. Each redirect is another request, so point PRL.gg links straight at the final page." },
      { q: "Where Can I Ask About Performance Commitments?", a: "Book a call with the PRL.gg team at https://prl.gg/book-a-call/." },
      { q: "Does Recording The Click Delay The Visitor?", a: "PRL.gg describes click details being recorded while the visitor is redirected, rather than as a separate step the visitor waits for. It has not published a breakdown of timings." },
    ],
    related: ["url-shortening/how-url-redirects-work", "url-shortening/https-redirects", "destinations/test-destination", "contact/sales"],
    status: "needs-client-input",
  },
  {
    slug: "url-shortening/https-redirects",
    category: "url-shortening",
    template: "topic",
    title: "HTTPS Redirects",
    seoTitle: "HTTPS Redirects For Every Short Link Hop",
    description: "PRL.gg serves every redirect hop over HTTPS and applies link rules before the visitor arrives. Learn what that protects, and what it leaves to the destination.",
    eyebrow: "Secure Hops",
    intro: "PRL.gg serves every hop over HTTPS, with link-level rules applied before the visitor reaches the destination. Here is what that means in plain terms, and where its responsibility ends.",
    audience: "Teams sharing links with customers who expect the padlock, and anyone reviewing link safety.",
    intent: "informational",
    capabilities: ["https", "password", "expiry", "geo-rules", "click-limit", "disable", "create-link-steps"],
    sections: [
      {
        heading: "HTTPS In Brief",
        body: [
          "As general web knowledge, HTTPS is the secure version of the web's transfer protocol. It protects the connection between the browser and the server so that the request cannot easily be read or altered in transit, and it is why browsers show a padlock rather than a warning.",
          "For a short link, the first connection is to the link service, not to your site. That hop should be protected just as much as the destination itself, because it is where the visitor first decides whether the link looks safe and where any rules on the link are checked.",
        ],
      },
      {
        heading: "How PRL.gg Applies It",
        body: [
          "Every PRL.gg hop is served over HTTPS. When someone opens PRL.gg/proposal, the connection to PRL.gg is secure, and the rules attached to the link are checked at that point. A password prompt, a country rule, a click limit or an expiry all take effect before anyone is sent onward.",
        ],
      },
      {
        heading: "Where The Destination Takes Over",
        body: ["A redirect hands the visitor to another address. From then on, the destination's own setup applies:"],
        bullets: [
          "If the destination uses https://, the whole journey stays secure.",
          "If the destination still uses http://, the visitor's browser may show a warning on arrival.",
          "PRL.gg cannot fix certificate problems on someone else's site.",
        ],
        note: "Where possible, paste https:// destinations. Test destination will show you the page's name before you save, which is a quick way to confirm it loads.",
      },
      {
        heading: "HTTPS And Protected Links",
        body: [
          "HTTPS protects the connection; it does not decide who is allowed through. For sensitive material such as a proposal or a private document, combine it with PRL.gg's protections: a password the recipient must enter, an expiry date, or a click limit for one-time access. You can change or remove the password at any time, and protected links still record analytics.",
        ],
      },
      {
        heading: "Worked Example: Sending A Quote Securely",
        body: [
          "Illustrative example: an architect sends a client a fee quote stored as a shared document. Rather than pasting the document's long address, she creates PRL.gg/quote-elm-street with the document as an https:// destination, adds a password she shares by phone, and sets an expiry for the end of the month.",
          "The client opens the link over HTTPS, enters the password, and reaches the document. After the expiry date passes, the link disables itself. If the client asks for more time, the architect extends the expiry without sending a new link.",
        ],
      },
      {
        heading: "Checklist Before Sharing A Sensitive Link",
        body: ["HTTPS covers the connection. These checks cover the rest of the journey:"],
        bullets: [
          "The destination begins with https:// and Test destination shows the expected page name.",
          "The destination's own sharing settings are correct, since a redirect cannot override them.",
          "A password is set if only certain people should get through, and it is sent by a different route from the link.",
          "An expiry date or click limit is set if access should end.",
          "You know where to switch the link off if it is forwarded unexpectedly.",
        ],
      },
      {
        heading: "Mistakes That Undermine A Secure Link",
        body: [
          "The most common is pasting an http:// version of a page that also exists on https://, which can produce a browser warning that makes the whole link look unsafe. Another is sending the password in the same message as the link, so anyone who receives one receives both. A third is relying on HTTPS alone for private material. After sharing, check the link's countries and referrers: activity from places you did not expect is a reason to tighten the rules or switch the link off.",
        ],
      },
      {
        heading: "Deciding How Much Protection A Link Needs",
        body: ["HTTPS is always present. Everything beyond it is a choice that depends on what sits behind the link:"],
        bullets: [
          "Public offers and menus: HTTPS alone is usually enough; extra steps only add friction.",
          "Client documents and proposals: add a password and an expiry.",
          "One-off downloads or invitations: a click limit closes the link after use.",
          "Region-specific material: a country rule allows or blocks visitors by country.",
          "Anything that may need to stop suddenly: know that you can switch the link off instantly.",
        ],
      },
    ],
    faqs: [
      { q: "Can I See Whether A Protected Link Has Been Opened?", a: "Yes. Protected links still record analytics, so you can see clicks, unique visitors, countries and devices for them." },
      { q: "Is Every PRL.gg Link Served Over HTTPS?", a: "Yes. PRL.gg states that every hop is served over HTTPS." },
      { q: "What If My Destination Is An http:// Page?", a: "The PRL.gg hop is still secure, but the destination's lack of HTTPS may trigger a browser warning when the visitor arrives." },
      { q: "Does HTTPS Make A Link Private?", a: "No. It secures the connection. To limit who can reach the destination, add a password, expiry, click limit or country rule." },
      { q: "Are Link Rules Checked Before The Redirect?", a: "Yes. Link-level rules are applied before the visitor reaches the destination." },
      { q: "Does PRL.gg Name A Security Standard Beyond HTTPS?", a: "No further standard is documented, so this page does not claim one. What PRL.gg states is that every hop is served over HTTPS, with link-level rules applied first." },
    ],
    related: ["url-shortening/how-url-redirects-work", "product/link-security", "product/password-protection", "url-shortening/fast-redirects", "resources/link-security-checklist"],
    status: "verified",
  },
  {
    slug: "url-shortening/memorable-links",
    category: "url-shortening",
    template: "topic",
    title: "Memorable Links",
    seoTitle: "Memorable Short Links People Can Remember And Type",
    description: "Design short links that people remember after one glance and type without mistakes: plain words, no lookalike characters and a slug that names the purpose.",
    eyebrow: "Readability",
    intro: "Some links are clicked; others have to be remembered and typed. When a person carries a link in their head from a poster to their phone, the slug's wording decides whether they arrive.",
    audience: "Anyone sharing links in print, on stage, on air or by word of mouth.",
    intent: "informational",
    capabilities: ["custom-slugs", "shortening", "qr", "multi-slugs"],
    sections: [
      {
        heading: "The Memory Test",
        body: [
          "A useful check: could someone glance at the link for two seconds, walk to their desk and type it correctly? PRL.gg/menu passes, and so does PRL.gg/book-now. A random seven-character code does not, however short it is, because it has no meaning to hold onto and contains characters that look alike.",
        ],
      },
      {
        heading: "Habits That Make Links Typeable",
        body: ["These are general writing habits rather than PRL.gg rules, but they work well with any custom slug:"],
        bullets: [
          "Use real words people already know how to spell.",
          "Prefer one or two words over a sentence.",
          "Avoid characters that are easily confused, such as a capital I and lower-case l, or 0 and O.",
          "Keep it lower case, so nobody wonders whether capitals matter.",
          "Avoid clever spellings that sound right but are typed wrong.",
        ],
      },
      {
        heading: "Say It, Then Write It",
        body: [
          "If a link will be heard, read it out loud before you publish it. 'P-R-L dot G-G slash autumn' is easy. A slug with a hyphen, a number and an abbreviation is not. Where a hyphen is necessary, consider whether a single word would do.",
          "For example, a yoga studio announcing a timetable in class might choose PRL.gg/timetable rather than PRL.gg/tt-2026-v2, because the second one has to be spelled out letter by letter.",
        ],
      },
      {
        heading: "Pair The Typed Link With A Scan",
        body: [
          "Every PRL.gg short link comes with a QR code. On printed material, show both: the QR code for people with a camera ready, and the memorable link for everyone else. Because the QR encodes the same short link, both routes reach the same destination and both appear in analytics.",
          "If you want to know which route people used, give the printed version its own slug, such as PRL.gg/timetable-qr, pointing at the same page.",
        ],
      },
      {
        heading: "Worked Example: From Flyer To Phone",
        body: [
          "Illustrative example: a community choir prints a flyer for new members. The first draft shows PRL.gg/jn-chr-25. Tested on three volunteers, two type it wrongly after looking away. The second draft shows PRL.gg/join-the-choir, and all three type it correctly.",
          "The choir then creates PRL.gg/join-the-choir-qr for the code on the same flyer, pointing at the same sign-up page. A month later, the analytics show how many people typed the link and how many scanned, which tells the choir whether the printed words are pulling their weight.",
        ],
      },
      {
        heading: "A Quick Test Before You Publish",
        body: ["Testing a slug takes a few minutes and avoids printing a link nobody can use:"],
        steps: [
          { title: "Show It Briefly", body: "Let a colleague read the full link for two or three seconds, then cover it." },
          { title: "Ask Them To Type It", body: "On a phone, from memory, without help." },
          { title: "Read It Aloud", body: "Ask someone else to type it only from hearing it." },
          { title: "Adjust And Repeat", body: "If either attempt fails, simplify the slug before it goes anywhere permanent." },
        ],
      },
      {
        heading: "Mistakes That Make Links Forgettable",
        body: [
          "The usual faults are internal codes that make sense only to the team, version numbers, near-duplicate slugs that differ by one letter, and puns that people spell the obvious way rather than the clever one. Another is changing the slug for each new campaign when the audience has already learned the old one. If people know PRL.gg/menu, keep it and update its destination; a memorable link is an asset that builds with repetition.",
        ],
      },
      {
        heading: "Choosing Between Two Memorable Options",
        body: [
          "Sometimes two slugs both pass the memory test, such as PRL.gg/menu and PRL.gg/food. Choose the one that matches the words already used around it: if the poster says 'See our menu', the slug should say menu. Matching the call to action means people do not have to remember two different words. When the choice is still close, prefer the word your customers use in conversation over the word your team uses internally, because customers are the ones who will type it.",
        ],
      },
    ],
    faqs: [
      { q: "Are Hyphens Hard To Remember?", a: "They can be, especially when heard. One hyphen between two familiar words is usually fine; several hyphens make a link harder to recall and to say." },
      { q: "How Do I Know If People Are Mistyping My Link?", a: "PRL.gg does not document reporting on mistyped slugs. Watch for a printed link that gets far fewer visits than you expect from its placement, and test the slug on a few people." },
      { q: "Are PRL.gg Slugs Case-Sensitive?", a: "PRL.gg has not documented this. To be safe, use lower-case slugs and print them in lower case." },
      { q: "Should I Include A Year In The Slug?", a: "Only if the link is genuinely tied to that year. An undated slug can be reused by changing its destination." },
      { q: "Is A Shorter Slug Always Better?", a: "Not always. A slightly longer real word is easier to remember than a short abbreviation." },
      { q: "Can I Track Typed Visits Separately From Scans?", a: "Yes. Give each route its own slug pointing at the same destination, and each one reports separately." },
      { q: "What If The Page Behind A Memorable Link Changes?", a: "Keep the slug and change the destination. People who remembered PRL.gg/timetable will still arrive, just at the new page, which is exactly why a memorable slug is worth protecting." },
    ],
    related: ["slugs/how-to-choose-a-good-slug", "url-shortening/short-links-for-podcasts", "url-shortening/short-links-for-print", "url-shortening/random-vs-custom-short-links", "url-shortening/short-links-for-presentations"],
    status: "verified",
  },
  {
    slug: "url-shortening/link-trust",
    category: "url-shortening",
    template: "resource",
    title: "Link Trust",
    seoTitle: "Link Trust: Why People Click Links They Recognise",
    description: "People hesitate before unfamiliar links. Learn the signals that build click confidence, from readable slugs to consistent naming, and their limits.",
    eyebrow: "Click Confidence",
    intro: "Before anyone taps a link, they make a quick judgement about whether it is safe and worth it. Recognisable links make that judgement easier; unreadable ones make people pause, and many never tap at all.",
    audience: "Marketers, communicators and support teams whose links arrive in crowded inboxes, chats and feeds.",
    intent: "informational",
    capabilities: ["branded-links", "custom-slugs", "https", "password", "link-status"],
    sections: [
      {
        heading: "The Split-Second Judgement",
        body: [
          "People have been taught, rightly, to be wary of links. Phishing messages rely on addresses that look official at a glance or hide their real target. As a result, many readers scan a link for clues before they tap: does it name something I expect, from someone I know, about something I asked for?",
          "A link that answers those questions quickly gets tapped. One that answers none of them tends to be ignored, or worse, reported.",
        ],
      },
      {
        heading: "Signals That Build Confidence",
        body: ["None of these is a guarantee, but together they make a link feel deliberate rather than suspicious:"],
        bullets: [
          "A readable slug that names the purpose, such as PRL.gg/invoice-help or PRL.gg/booking.",
          "Consistency with the message around it: the post mentions a menu, the link says menu.",
          "Consistency over time, so your audience learns what your links look like.",
          "A secure connection: every PRL.gg hop is served over HTTPS.",
          "No unexplained strings of characters or parameters in the visible link.",
        ],
      },
      {
        heading: "Trust Runs Both Ways",
        body: [
          "Earning trust also means not abusing it. If a link says /pricing, it should open pricing, not a sign-up wall. If a page has moved, update the destination so the slug's promise still holds. On PRL.gg you can change a destination without changing the link, which keeps the words and the outcome aligned.",
          "For sensitive material, a password prompt can reassure rather than deter: it tells the recipient the sender has thought about who should see the page. PRL.gg lets you add, change or remove a password on any link.",
        ],
      },
      {
        heading: "The Limits Of Recognisable Links",
        body: [
          "A readable slug is a signal, not a credential. Anyone can choose friendly words, which is why recipients should still consider who sent a link. Organisations can help by telling customers which link formats they use, and by being consistent about it.",
        ],
        note: "PRL.gg links appear on the PRL.gg domain. If you tell customers to expect your links, describe them as PRL.gg links with your brand in the slug.",
      },
      {
        heading: "Worked Example: A Delivery Update",
        body: [
          "Illustrative example: an online florist sends two versions of a delivery message in a trial. One ends with a random-character link; the other ends with PRL.gg/track-your-flowers. The florist does not publish any comparison, but the reasoning is easy to follow: the second link tells the customer exactly what tapping will do and matches the message it sits in.",
          "Because each version has its own slug, the florist can compare clicks and unique visitors for the two messages directly in PRL.gg rather than guessing.",
        ],
      },
      {
        heading: "A Trust Checklist For Every Link You Send",
        body: ["Before a link goes out, especially to customers, run through these questions:"],
        bullets: [
          "Does the slug describe what the reader will see?",
          "Does the surrounding message explain why they are receiving it?",
          "Does the destination begin with https:// and load the expected page?",
          "Is the link consistent with how your organisation usually names links?",
          "If the material is private, is it protected rather than merely obscure?",
        ],
      },
      {
        heading: "Watching For Signs That Trust Has Slipped",
        body: [
          "Trust problems often show up in the numbers before anyone mentions them. A link sent to a known list that gets few clicks may be landing badly. A link that suddenly draws visits from countries or sites you never shared it with may have been forwarded beyond its intended audience. PRL.gg reports referrers and countries per link, and raises an issue when clicks mostly come from a different site than the tagged source. If something looks wrong, you can add a password, set an expiry or switch the link off.",
        ],
      },
    ],
    faqs: [
      { q: "Does A QR Code Carry The Same Trust Signals?", a: "Less so, because people cannot read a code before scanning it. Print the short link beside the QR code so readers can see the words, and describe what the code opens." },
      { q: "Should I Explain My Link Format To Customers?", a: "It can help. Telling customers that your links are PRL.gg links with your brand in the slug gives them a pattern to recognise and makes unfamiliar formats stand out." },
      { q: "Does A Branded Slug Prove A Link Is Safe?", a: "No. It makes intent clearer, but anyone can choose words. Readers should still consider the sender and the context." },
      { q: "Why Do Random-Character Links Feel Risky?", a: "They give the reader nothing to check. With no clue about the destination, a cautious person has to tap to find out, and many choose not to." },
      { q: "Can A Password Make People More Willing To Click?", a: "Often for private material, yes. It signals that access is controlled. For public offers it adds friction, so use it where it fits." },
      { q: "How Do I Keep Trust After A Page Moves?", a: "Update the link's destination to the new page so the slug still leads where it promises." },
      { q: "Should Support Teams Use Readable Slugs Too?", a: "Yes. Customers receiving a link in a support reply are often already anxious, and a slug like /reset-guide is far easier to trust than a random code." },
    ],
    related: ["url-shortening/branded-short-links", "security/branded-trust", "url-shortening/random-vs-custom-short-links", "url-shortening/https-redirects", "slugs/how-to-choose-a-good-slug"],
    status: "verified",
  },
  {
    slug: "url-shortening/short-links-for-print",
    category: "url-shortening",
    template: "use-case",
    title: "Short Links For Print",
    seoTitle: "Short Links For Print, Signage And Packaging",
    description: "Put short, typeable links on posters, leaflets, signage and packaging, with a matching QR code and a destination you can change after the print run.",
    eyebrow: "Print",
    intro: "Print is permanent; websites are not. A short link on paper gives people something they can type, and gives you a way to change where it leads long after the ink is dry.",
    audience: "Businesses and marketers producing leaflets, posters, signage, menus and product packaging.",
    intent: "commercial",
    capabilities: ["shortening", "custom-slugs", "qr", "destination-edit", "multi-slugs", "analytics"],
    sections: [
      {
        heading: "Why Print Needs Short Links",
        body: [
          "Nobody copies and pastes from a poster. Every character of a printed URL has to be read and typed by hand, usually on a phone, often while walking. Long addresses lose people at the first awkward character. A short link such as PRL.gg/open-day can be typed in a few seconds and remembered on the way home.",
          "There is also a time problem. A brochure may sit in a reception area for a year, while the page it points to is redesigned twice. A printed long URL breaks quietly when that happens.",
        ],
      },
      {
        heading: "Print It Once, Change It Later",
        body: [
          "PRL.gg lets you change a link's destination without changing the link already shared. The printed PRL.gg/open-day can point to this year's event page now and next year's page later, with no reprint. The same applies to the QR code: it encodes the short link, so updating the destination updates where every printed code goes.",
        ],
      },
      {
        heading: "Show Both A Link And A QR Code",
        body: ["Every PRL.gg short link comes with a QR code in PNG or SVG, with a branded frame option. Good printed layouts usually include both routes:"],
        bullets: [
          "The QR code for people ready to scan.",
          "The short link printed beside it for people who prefer to type, or whose camera struggles with the code.",
          "A few words saying what they will get, such as 'Full menu and allergens'.",
        ],
      },
      {
        heading: "Measuring What Paper Does",
        body: [
          "Print has traditionally been hard to measure. Because each visit passes through PRL.gg, clicks and scans appear in analytics with dates, devices and countries. To compare placements, give each one its own slug pointing at the same page.",
          "For example, an estate agent might use PRL.gg/riverside-board on a property board and PRL.gg/riverside-flyer on a leaflet drop. Both open the same listing; each reports separately, showing which piece of print actually brought people in.",
        ],
      },
      {
        heading: "Setting Up A Print Link Step By Step",
        body: ["A print link has to be right before it goes to the printer, so it is worth a careful setup:"],
        steps: [
          { title: "Choose A Slug For The Long Term", body: "Pick words that will still make sense if the destination changes, such as PRL.gg/open-day rather than a dated version." },
          { title: "Test The Destination", body: "Use Test destination to confirm the page name before you save." },
          { title: "Download The QR Code", body: "Take the SVG for large formats or the PNG for smaller layouts, with a frame if it suits the design." },
          { title: "Proof The Printed Text", body: "Check the slug on the proof letter by letter, then scan the proof's QR code with a phone." },
        ],
      },
      {
        heading: "Common Print Mistakes",
        body: ["Most print link failures come from layout rather than from the link itself:"],
        bullets: [
          "Printing the slug too small or in a decorative font that confuses similar letters.",
          "Placing the QR code where it cannot be scanned easily, such as across a fold or behind glare.",
          "Using a slug that only makes sense for one season, then wanting to reuse the material.",
          "Sending a print file before testing the destination, so a typo is fixed in hundreds of copies.",
        ],
      },
      {
        heading: "What To Review After The Print Run",
        body: [
          "Check the click timeline in the first days after distribution, when interest is usually most concentrated, and again weeks later to see how long the piece stays active. The clicks heatmap can show whether people respond at particular times of day. If a placement produces nothing, look at where it was displayed before blaming the link. When the material reaches the end of its life, decide whether to point the link at a general page or set an expiry.",
        ],
      },
      {
        heading: "Packaging And Signage That Lasts For Years",
        body: [
          "Packaging and fixed signs live much longer than leaflets. For these, use a slug that describes a lasting purpose, such as PRL.gg/care-guide on a product box or PRL.gg/visit on a shopfront, and plan to update the destination rather than the print. Check these long-life links during routine reviews, since PRL.gg's health scan can flag a destination that has started failing.",
        ],
      },
    ],
    faqs: [
      { q: "Can I Change The QR Code Colours For Print?", a: "Yes. QR colours can be set, and PRL.gg scan-tests its QR designs before offering them. Still test the printed proof with a phone before the full run." },
      { q: "Do I Need To Reprint If The Web Page Changes?", a: "No. Change the link's destination in PRL.gg and the printed link and QR code follow." },
      { q: "Which QR Format Is Best For Print?", a: "PRL.gg offers PNG and SVG. SVG is a vector format, which generally scales cleanly for large print; check with your printer." },
      { q: "Can I Tell Scans From Typed Visits?", a: "Use separate slugs for the QR code and the printed text if you want to compare them. QR scans show up in analytics like any other source." },
      { q: "What If The Printed Link Should Stop Working After An Event?", a: "Set an expiry date so PRL.gg disables it automatically, or point it at a general page instead." },
      { q: "How Should I Print The Slug?", a: "In plain lower case, in a clear typeface, large enough to read at the expected distance, without decorative characters." },
    ],
    related: ["use-cases/print-marketing", "qr-codes/qr-code-print-size-and-placement", "product/destination-management", "url-shortening/short-links-for-business-cards", "resources/qr-print-checklist"],
    status: "verified",
  },
  {
    slug: "url-shortening/short-links-for-sms",
    category: "url-shortening",
    template: "use-case",
    title: "Short Links For SMS",
    seoTitle: "Short Links For SMS And Text Message Campaigns",
    description: "Fit links into text messages without crowding out the message itself. Use a readable PRL.gg slug, share it in one tap and see the clicks each message sends.",
    eyebrow: "SMS",
    intro: "A text message has little room and little patience. A short, readable link leaves space for the words that matter and tells the recipient what they are about to open.",
    audience: "Businesses sending appointment reminders, offers, delivery updates and event notices by SMS.",
    intent: "commercial",
    capabilities: ["shortening", "custom-slugs", "sharing", "utm", "analytics", "expiry"],
    sections: [
      {
        heading: "The Constraints Of A Text Message",
        body: [
          "As general knowledge, SMS messages are limited in length, and longer messages are split into parts by the network. A tagged campaign URL can take up much of that space on its own. Worse, an unreadable link inside a text from an unfamiliar number looks a lot like the scam messages people are warned about.",
          "A short link such as PRL.gg/collect or PRL.gg/reschedule takes little space and explains itself.",
        ],
      },
      {
        heading: "Writing A Good SMS Link",
        body: ["A few habits make text-message links work harder:"],
        bullets: [
          "Name the action, not the campaign: /reschedule is clearer to the reader than /q3-remind.",
          "Put the link after one plain sentence explaining why you are sending it.",
          "Keep tracking tags in the destination, not in the visible link.",
          "Avoid sending two links in one message unless both are essential.",
        ],
      },
      {
        heading: "Tracking Replies You Never See",
        body: [
          "SMS rarely tells you what happened after delivery. Each PRL.gg link records clicks, unique visitors, devices and countries. Add utm_source=sms and a utm_campaign on the UTM Tracking step and the visits also arrive in your website analytics labelled correctly.",
          "For example, a dental practice might send PRL.gg/reschedule in reminders and PRL.gg/checkup-offer in a seasonal text. Comparing the two links shows which kind of message people act on.",
        ],
      },
      {
        heading: "Time-Limited Messages",
        body: [
          "Many texts are only relevant for a short while. You can set an expiry date and time on a PRL.gg link so it disables itself once the offer or the appointment window has passed. If plans change, extend or reactivate the link without sending a new one.",
          "PRL.gg also lets you copy or share a link in one tap to SMS, alongside WhatsApp, email and the main social networks, which helps when you are sending from a phone.",
        ],
      },
      {
        heading: "Worked Example: An Appointment Reminder",
        body: [
          "Illustrative example: a hair salon sends reminders the day before each appointment. The message reads: 'Hi, a reminder of your cut tomorrow at 10:00 with Rosa. Need to move it? PRL.gg/salon-rebook'. The link points at the salon's booking page and carries utm_source=sms and utm_campaign=reminders.",
          "Over a month, the salon sees how many clients opened the rebooking link and at what times of day, using the click timeline and heatmap. That shows whether reminders should go out in the morning or the evening, a decision based on the salon's own data rather than a general rule.",
        ],
      },
      {
        heading: "SMS Checklist Before You Send",
        body: ["Text messages cannot be recalled once sent, so check these first:"],
        bullets: [
          "The message names your business before the link appears.",
          "The slug describes the action, such as rebook, track or offer.",
          "Test destination confirms the page, and the page works well on a phone.",
          "UTM tags label the traffic as SMS for your website analytics.",
          "An expiry is set if the link should stop once the offer ends.",
        ],
      },
      {
        heading: "Mistakes That Waste A Text",
        body: [
          "The most expensive mistake is sending a broken or wrong link to a whole list, because a correction costs a second message and some trust. Testing the destination first avoids most of it, and if a wrong page does slip through, changing the destination fixes it for every recipient. Other common errors are linking to a desktop-only page, putting the link before any explanation, and reusing the same link for different campaigns so their results cannot be separated.",
        ],
      },
      {
        heading: "One Message, Several Audiences",
        body: [
          "When the same offer goes to different groups, such as new customers and returning ones, give each group's message its own slug pointing at the same page, for example PRL.gg/spring-new and PRL.gg/spring-back. Each reports separately, so you can see which group responded without building two landing pages. If you send to many groups regularly, saved places in the UTM library keep the source and medium consistent, and grouping the links in one campaign shows the overall total alongside each group's share.",
        ],
      },
    ],
    faqs: [
      { q: "Can I Fix A Link After The Text Has Gone Out?", a: "Yes. Change the destination in PRL.gg and everyone who taps the link from then on reaches the corrected page. The message itself does not need to be resent." },
      { q: "Does PRL.gg Send The Text Messages?", a: "No. PRL.gg creates and manages the link. You send the message through your own SMS tool or phone." },
      { q: "How Do I Label SMS Traffic In Web Analytics?", a: "Add UTM tags such as utm_source=sms and a campaign name when creating the link. They travel with the visitor to the destination." },
      { q: "Can An SMS Link Stop Working After An Offer Ends?", a: "Yes. Set an expiry date and time and PRL.gg disables the link automatically." },
      { q: "Will People Trust A Short Link In A Text?", a: "A readable slug that names the action helps. Pair it with a sentence that identifies your business." },
      { q: "Can I See How Many People Opened The Link?", a: "PRL.gg shows clicks and unique visitors for each link, so you can see both total taps and how many different people they came from." },
    ],
    related: ["use-cases/sms-marketing", "url-shortening/sharing-links-across-channels", "product/link-expiration", "utm/utm-source", "url-shortening/link-trust"],
    status: "verified",
  },
  {
    slug: "url-shortening/short-links-for-presentations",
    category: "url-shortening",
    template: "use-case",
    title: "Short Links For Presentations",
    seoTitle: "Short Links For Slides That Audiences Can Type",
    description: "Put links on slides that a room can read and type before you move on. Choose a clear PRL.gg slug, add a QR code, and update the destination after the talk.",
    eyebrow: "Presentations",
    intro: "A link on a slide has a few seconds to be read from the back of a room. A short, spoken-friendly link gives the audience a real chance to follow up, during the talk or after it.",
    audience: "Speakers, trainers, educators and sales teams who share resources from slides and webinars.",
    intent: "commercial",
    capabilities: ["shortening", "custom-slugs", "qr", "destination-edit", "analytics", "expiry"],
    sections: [
      {
        heading: "The Back-Row Test",
        body: [
          "A slide is seen from a distance, briefly, by people who may not have a pen ready. A long URL fails all three conditions. A link such as PRL.gg/workshop-notes can be read from the back row, typed on a phone in a few seconds, and said aloud without spelling out symbols.",
        ],
      },
      {
        heading: "Putting The Link On The Slide",
        body: ["Small layout choices make a large difference:"],
        bullets: [
          "Show the link in large type on its own line, not buried in a paragraph.",
          "Add the QR code beside it; every PRL.gg link comes with one.",
          "Keep the slide up long enough for people to scan or type.",
          "Repeat the link on the final slide, where people expect to find resources.",
          "Say it aloud once, so people who missed the slide can still find it.",
        ],
      },
      {
        heading: "Changing The Destination After The Talk",
        body: [
          "Slides get downloaded and shared, sometimes for years. If the link points to a resource that later moves, every copy of the deck breaks. On PRL.gg you can change the destination without changing the link, so the slide stays valid.",
          "For example, a trainer might point PRL.gg/workshop-notes at a sign-up form before the session, then switch it to the recording and handout afterwards. Attendees use one link throughout.",
        ],
      },
      {
        heading: "Seeing Whether Anyone Followed Up",
        body: [
          "Each PRL.gg link reports clicks, unique visitors and a click timeline. A spike during the talk shows people engaged live; a trickle over the following weeks shows the deck being passed on. If you give the same talk at several events, a separate slug per event shows which audience responded.",
          "If a resource should only be available for a limited time, such as a discount for attendees, set an expiry on the link so it closes on schedule.",
        ],
      },
      {
        heading: "Preparing A Talk Link Step By Step",
        body: ["Set the link up a few days before the talk, so it can be checked in the room:"],
        steps: [
          { title: "Decide What The Link Opens", body: "A resources page is usually better than a single file, because you can add to it afterwards." },
          { title: "Create The Link And Test It", body: "Choose a sayable slug and use Test destination to confirm the page name." },
          { title: "Add The QR Code To The Slide", body: "Download the PNG or SVG and place it at a size that can be scanned from the middle of the room." },
          { title: "Rehearse Saying It", body: "Say the full link aloud once while practising, and adjust the slug if it trips you up." },
        ],
      },
      {
        heading: "Mistakes Speakers Make With Links",
        body: ["These come up again and again in talks and webinars:"],
        bullets: [
          "Showing the link only once, on a slide that moves on after a few seconds.",
          "Linking straight to a large file that is slow to open on a phone.",
          "Using a slug with internal shorthand that means nothing to the audience.",
          "Forgetting to update the destination after the talk, so latecomers land on a sign-up form for an event that has passed.",
        ],
      },
      {
        heading: "How This Connects To The Rest Of PRL.gg",
        body: [
          "A talk link is often part of something larger. If you speak at several events in a season, group the per-event links into a campaign and read the season as one number. If attendees are offered a discount, credit the link to a coupon code so it is visible in the coupon reports. If a resource should only be open to attendees, add a password and announce it in the room. And if a colleague manages the follow-up, roles let them edit the link while the History records every change.",
        ],
      },
      {
        heading: "Reading The Numbers After A Talk",
        body: [
          "Compare the clicks during the talk with the days after. A strong live response with little afterwards suggests people acted in the room; a slow build suggests the deck or recording is doing the work. Use the country filter for online events with an international audience.",
        ],
      },
    ],
    faqs: [
      { q: "How Large Should The QR Code Be On A Slide?", a: "PRL.gg does not publish a size rule. As a general guide, test it from the back of the actual room or a similar distance, and make it larger if scanning is unreliable." },
      { q: "Should I Use A QR Code Or A Typed Link On Slides?", a: "Both. Some people scan, others type, and in large rooms the QR code may be too far away to scan reliably." },
      { q: "Can I Use One Link For The Whole Talk?", a: "Yes, and point it at a page listing all resources. That is easier for the audience than several links." },
      { q: "What If I Update The Slides After Presenting?", a: "You may not need to. Change the link's destination in PRL.gg and the existing slides point to the new material." },
      { q: "How Do I Compare Responses At Different Events?", a: "Create a slug per event, all pointing at the same page. Each one reports separately." },
      { q: "Is A Webinar Different From A Live Talk?", a: "In a webinar people can usually click, but a readable link still helps those watching on another device or a recording." },
    ],
    related: ["use-cases/webinars-and-online-events", "url-shortening/memorable-links", "analytics/click-timeline", "product/qr-code-generator", "destinations/evergreen-links"],
    status: "verified",
  },
  {
    slug: "url-shortening/short-links-for-video-descriptions",
    category: "url-shortening",
    template: "use-case",
    title: "Short Links For Video Descriptions",
    seoTitle: "Short Links For Video Descriptions And On-Screen Text",
    description: "Use clean PRL.gg links in video descriptions and on-screen captions, measure which videos send visitors, and update destinations on older uploads.",
    eyebrow: "Video",
    intro: "Video descriptions fill up quickly, and on-screen links have to be read in a moment. Short links keep descriptions tidy, give viewers something they can type from the screen, and keep old uploads pointing at current pages.",
    audience: "Video creators, educators and brands publishing on video platforms.",
    intent: "commercial",
    capabilities: ["shortening", "custom-slugs", "analytics", "destination-edit", "multi-slugs", "utm"],
    sections: [
      {
        heading: "Two Places A Video Link Lives",
        body: [
          "A video link usually appears twice: in the description, where viewers can click, and on screen, where they have to read and type it. Each needs something different. In the description, clarity matters because a list of links is easy to skim past. On screen, brevity matters because the text may be visible for only a few seconds.",
          "A slug such as PRL.gg/gear-list works in both places.",
        ],
      },
      {
        heading: "Writing Description Links",
        body: ["A tidy description helps viewers find the one link they came for:"],
        bullets: [
          "Put the most important link near the top, before the platform truncates the description.",
          "Label each link in plain words, such as 'Recipe card' or 'Kit list'.",
          "Use one slug per purpose, not one per video, where the purpose repeats.",
          "Keep tracking tags hidden in the destination rather than visible in the description.",
        ],
      },
      {
        heading: "Old Videos, Current Destinations",
        body: [
          "Videos keep earning views long after upload, but the products, sign-up pages and offers they mention change. With PRL.gg you can change a link's destination without editing the video or its description. A link spoken in a two-year-old video can point at this year's page.",
          "For example, a cookery channel might mention PRL.gg/knives in many videos. When the recommended set changes, the channel updates one destination instead of editing dozens of descriptions.",
        ],
      },
      {
        heading: "Knowing Which Videos Send Visitors",
        body: [
          "Video platforms report views; they do not always show what happened after a click leaves the platform. Each PRL.gg link reports clicks, unique visitors, referrers and devices. If you want per-video figures, point several slugs at the same destination, such as /knives-v1 and /knives-v2, and compare them. Add UTM tags if you also want the visits labelled in your website analytics.",
        ],
      },
      {
        heading: "Worked Example: A Tutorial Series",
        body: [
          "Illustrative example: a woodworking channel publishes a ten-part series. Each episode mentions PRL.gg/workshop-tools on screen and in the description, pointing at the current tool list. Episodes three and seven also feature a sponsor, so those use PRL.gg/workshop-sponsor, credited to an affiliate.",
          "When the tool list moves to a new page, one destination change keeps all ten videos current. When the sponsorship ends, the sponsor link is pointed at the general tool list instead, so viewers of older episodes still arrive somewhere useful.",
        ],
      },
      {
        heading: "Setting Up Links For A New Upload",
        body: ["A short routine before each upload keeps links consistent across the channel:"],
        steps: [
          { title: "Reuse Before Creating", body: "Search the Links list for an existing slug that already serves the same purpose." },
          { title: "Create Only What Is New", body: "Add a fresh link for genuinely new resources, with a slug that describes them." },
          { title: "Tag The Traffic", body: "Add utm_source and utm_campaign so visits are labelled in your website analytics." },
          { title: "Check On A Phone", body: "Open each description link on a phone, where most viewers will tap it." },
        ],
      },
      {
        heading: "Mistakes To Avoid In Video Links",
        body: [
          "Common faults include burying the main link below several social profile links, showing an on-screen link too briefly to read, and pointing evergreen videos at short-lived offer pages without a plan to update them. Another is creating a new slug for every upload when the purpose is identical, which scatters the figures. Review the Links list for links with no clicks yet: a video link with no activity after a reasonable period often means the link is placed too low or not mentioned aloud.",
        ],
      },
      {
        heading: "What To Measure Across A Channel",
        body: [
          "Look at three things over time. First, which links are clicked most, which shows the resources viewers actually want. Second, the click timeline after each upload, which shows how quickly a new video sends visitors and how long the effect lasts. Third, the devices report, which tells you whether viewers tap from phones or from computers, and therefore which kind of page your links should open. A Performance chart comparison with the previous span helps you see whether a change in how you present links made any difference.",
        ],
      },
    ],
    faqs: [
      { q: "Should The On-Screen Link And The Description Link Be The Same?", a: "Usually yes, so viewers who remember the on-screen version can find it in the description. Use different slugs only if you want to compare the two routes." },
      { q: "Can I Change A Link In A Video I Can No Longer Edit?", a: "If the video shows a PRL.gg link, yes. Change its destination in PRL.gg and the on-screen link leads to the new page." },
      { q: "Should Each Video Have Its Own Link?", a: "If you want per-video figures, yes. If you only care about the total, one shared slug is simpler." },
      { q: "Will The Platform Show Where Clicks Came From?", a: "PRL.gg reports referrers and traffic sources for each link, which often shows the platform the click came from." },
      { q: "How Do I Show A Link On Screen?", a: "Use large, plain text for a few seconds and say it aloud. A readable slug makes both easier." },
      { q: "Can I Add A QR Code On Screen?", a: "Yes. Every PRL.gg link has a QR code, which can help viewers watching on a television switch to their phone." },
    ],
    related: ["use-cases/youtube-creators", "url-shortening/short-links-for-podcasts", "analytics/referrers", "slugs/multiple-slugs-one-destination", "use-cases/creators"],
    status: "verified",
  },
  {
    slug: "url-shortening/short-links-for-podcasts",
    category: "url-shortening",
    template: "use-case",
    title: "Short Links For Podcasts",
    seoTitle: "Short Links For Podcasts: Links You Can Say Aloud",
    description: "Give podcast listeners a link they can hear once and type later. Choose a sayable PRL.gg slug, keep sponsor links current and see which episodes drive visits.",
    eyebrow: "Podcasts",
    intro: "Podcast listeners are often driving, walking or cooking. A link has to survive being heard once and remembered until they reach a screen, which rules out anything with symbols, numbers or random characters.",
    audience: "Podcast hosts, producers and sponsors who mention links in audio.",
    intent: "commercial",
    capabilities: ["shortening", "custom-slugs", "analytics", "destination-edit", "multi-slugs", "crediting"],
    sections: [
      {
        heading: "Designing A Link For The Ear",
        body: [
          "A spoken link must be unambiguous when heard, often over traffic noise or through one earbud. 'PRL dot gg slash garden' leaves no room for mistakes. A slug with hyphens, digits or homophones forces the host to spell it out, and listeners still get it wrong.",
        ],
        bullets: [
          "Use a single real word, or two very common ones.",
          "Avoid words with several spellings, such as 'there' or 'write'.",
          "Avoid numbers, which can be heard as words or digits.",
          "Say the full link the same way every time.",
        ],
      },
      {
        heading: "Show Notes And Spoken Links Together",
        body: [
          "Listeners who remember only part of the link will look in the show notes. Put the same short link there, labelled clearly, so the spoken and written versions match. If an episode mentions several resources, a single spoken link to an episode page is often easier than reading out three.",
        ],
      },
      {
        heading: "Sponsor Links That Stay Accurate",
        body: [
          "Episodes stay in feeds for years, but sponsor offers end. With PRL.gg you can change the destination behind PRL.gg/sponsorname without re-editing the audio. When a sponsorship ends, point the link at a general page or disable it.",
          "PRL.gg can also credit links to referrers, affiliates and coupon codes using utm_referral, utm_affiliate and utm_coupon_code. That gives a sponsor a clear record of visits that came from the show.",
        ],
      },
      {
        heading: "Which Episodes Drive Visits",
        body: [
          "Audio platforms report downloads, not actions. A PRL.gg link reports clicks, unique visitors and a click timeline, so you can see visits arrive after each release. To compare episodes, give each one its own slug pointing at the same destination.",
          "For example, a gardening podcast might use PRL.gg/garden for the general show page and PRL.gg/garden-ep12 for a one-off resource, and see which approach listeners actually follow up.",
        ],
      },
      {
        heading: "Worked Example: A Sponsor Read",
        body: [
          "Illustrative example: a cycling podcast takes on a bike-light brand as sponsor for six episodes. The host says 'PRL dot gg slash lights' in each read. The link points at the sponsor's offer page, carries utm_source=podcast, and is credited to the sponsor's coupon code.",
          "After six weeks the producer shares the link's clicks, unique visitors and countries with the sponsor, along with the click timeline showing the rise after each release. When the deal ends, the link is pointed at the podcast's own gear page so older episodes still lead somewhere sensible.",
        ],
      },
      {
        heading: "Checklist For A New Spoken Link",
        body: ["Before recording, check that the link will survive the journey from ear to screen:"],
        bullets: [
          "Say it aloud to someone who has not seen it, and ask them to type it.",
          "Confirm it does not sound like another common word.",
          "Put the same link in the show notes, labelled clearly.",
          "Test the destination on a phone.",
          "Decide what the link should do when the episode is old: stay, change or expire.",
        ],
      },
      {
        heading: "Mistakes That Lose Listeners",
        body: [
          "The most common is reading out a full long address or a sponsor's own complicated URL; most listeners will not catch it. Others include using a different slug in the audio from the one in the show notes, changing the spoken slug from episode to episode for the same resource, and letting a sponsor link lead to an expired offer. Check the Links list for sponsor links that are ending soon, and decide in advance where each one should point afterwards.",
        ],
      },
      {
        heading: "Choosing Between One Show Link And Many",
        body: [
          "A single show link, such as PRL.gg/garden pointing at an episode list, is easiest for listeners and builds familiarity across episodes. Separate links give sharper figures but ask listeners to remember something new each time. A sensible middle path is one permanent show link for general mentions, plus a dedicated slug only for sponsors or resources whose results someone needs to see on their own. Group the dedicated links into a campaign if you want a season's total.",
        ],
      },
    ],
    faqs: [
      { q: "Can Listeners Scan A QR Code For An Audio Show?", a: "Not from the audio itself, but if the podcast also has video or episode artwork, the link's QR code can appear there and leads to the same destination." },
      { q: "Should I Spell Out The Link On Air?", a: "Only if you must. A single-word slug usually needs no spelling, which is the point of choosing one." },
      { q: "Can I Change A Sponsor Link In An Old Episode?", a: "Yes. Change the PRL.gg link's destination; the audio does not need editing." },
      { q: "How Do I Give A Sponsor Their Numbers?", a: "Share the link's clicks and visitors, and credit the link to a coupon or affiliate if the arrangement uses one." },
      { q: "Do Typed Visits Count The Same As Clicks?", a: "Yes. Whether someone clicks from show notes or types the link, the visit passes through PRL.gg and is counted." },
      { q: "Can One Link Serve Every Episode?", a: "It can, if it points to an episode list. Use separate slugs only when you want per-episode figures, or when a sponsor needs its own count." },
    ],
    related: ["use-cases/podcast-promotion", "url-shortening/memorable-links", "product/referral-and-affiliate-tracking", "url-shortening/short-links-for-video-descriptions", "analytics/click-timeline"],
    status: "verified",
  },
  {
    slug: "url-shortening/short-links-for-documents",
    category: "url-shortening",
    template: "use-case",
    title: "Short Links For Documents",
    seoTitle: "Short Links For Documents And PDFs You Can Update",
    description: "Links inside PDFs, reports and handbooks outlive the pages they point to. Use PRL.gg links so you can update destinations without reissuing the document.",
    eyebrow: "Documents",
    intro: "A PDF is sent once and kept for years. Links inside it are frozen at the moment of export, so when a page moves the document quietly breaks. Short links give those documents a way to stay current.",
    audience: "Teams producing reports, handbooks, proposals, training material and downloadable guides.",
    intent: "commercial",
    capabilities: ["shortening", "destination-edit", "password", "expiry", "analytics", "issues"],
    sections: [
      {
        heading: "Why Document Links Go Stale",
        body: [
          "Once a document is exported and emailed, you no longer control the copies. A link to a policy page, a price list or a sign-up form inside that document will point to the same address for as long as the file exists. If the page is renamed or removed, readers hit an error and the document looks out of date.",
          "Printed documents have the same problem, with the added difficulty that readers must type the address.",
        ],
      },
      {
        heading: "Using Short Links Inside Documents",
        body: ["Replace direct links with PRL.gg links before exporting:"],
        steps: [
          { title: "List The Outbound Links", body: "Go through the document and note every external address it mentions." },
          { title: "Create A PRL.gg Link For Each", body: "Choose slugs that describe the target, such as /handbook-leave or /report-data." },
          { title: "Insert And Export", body: "Use the short links both as clickable text and, where printed, as visible addresses." },
          { title: "Update When Pages Move", body: "Change the destination in PRL.gg; every copy of the document follows." },
        ],
      },
      {
        heading: "Sensitive Documents",
        body: [
          "Some documents contain links to material not everyone should see, such as pricing appendices or draft contracts. A PRL.gg link can carry a password that visitors must enter before the redirect resolves, an expiry after which it disables itself, or a click limit for one-time access. You can change or remove the password at any time.",
        ],
      },
      {
        heading: "Knowing Which Parts Get Read",
        body: [
          "A document gives no feedback on its own. Each PRL.gg link reports clicks, visitors and countries, which shows which references readers actually follow. PRL.gg also scans links for health and marks them as working, broken or with warnings, which helps you notice a destination that has failed before a reader tells you.",
          "For example, an HR team might find that the leave policy link in its handbook is opened far more than any other, and decide to move that topic to the front.",
        ],
      },
      {
        heading: "Worked Example: An Annual Report",
        body: [
          "Illustrative example: a housing association publishes an annual report as a PDF with links to its complaints process, a data appendix and a tenant survey. Each uses a PRL.gg link: /ha-complaints, /ha-data and /ha-survey. Six months later the website is rebuilt and all three pages move.",
          "Instead of reissuing the report, the communications team updates three destinations. The survey closes, so /ha-survey is pointed at a results page. Every downloaded and printed copy keeps working, and the History shows each change for anyone who asks later.",
        ],
      },
      {
        heading: "Mistakes That Leave Documents Fragile",
        body: ["A few habits undo the benefit of short links in documents:"],
        bullets: [
          "Mixing direct and short links in the same file, so only some can be updated.",
          "Showing the long address as visible text while the hyperlink uses the short one, so printed copies still break.",
          "Pointing a link at a file whose sharing settings later change, which the redirect cannot fix.",
          "Never reviewing document links once the file is published.",
        ],
      },
      {
        heading: "A Review Routine For Long-Lived Documents",
        body: [
          "Treat document links as maintained, not finished. Every few months, open the Links list and filter to the document's links; a shared prefix in the slugs, such as ha-, makes them easy to search. Check the health status for anything marked broken or with warnings, look at links ending soon, and read which references are opened most. Before any website change, list the documents that point at affected pages so destinations can be updated on the day.",
        ],
      },
      {
        heading: "Sharing The Work Across A Team",
        body: [
          "Documents often have several authors, so decide who owns their links. Roles control who can create, edit, disable or view links, which lets an editor update destinations without being able to remove them. Each link's History records who changed what and what it was before, so an unexpected destination can be traced quickly. If a document contains many links, Bulk Upload can create them all from one spreadsheet, which also gives you a tidy record of every link the document uses.",
        ],
      },
    ],
    faqs: [
      { q: "Should The Visible Text In A PDF Show The Short Link?", a: "Yes, where the document may be printed. Showing the short link as text means readers of a paper copy can type it, and it stays updatable." },
      { q: "Do I Need To Reissue A PDF When A Page Moves?", a: "Not if the PDF uses PRL.gg links. Change the destination and existing copies point to the new page." },
      { q: "Can I Protect A Link Inside A Document?", a: "Yes. Add a password, an expiry date or a click limit to the PRL.gg link." },
      { q: "Will I Know If A Document Link Breaks?", a: "PRL.gg scans links for health and shows whether each is working, broken or has warnings." },
      { q: "Should Printed Documents Show The Link Text?", a: "Yes. Readers of a printed copy cannot click, so print the short link plainly." },
      { q: "Can Several Documents Share One Link?", a: "Yes. If many documents refer to the same page, one link means one place to update." },
    ],
    related: ["security/secure-document-sharing", "destinations/moved-pages-and-site-changes", "platform/link-health", "product/destination-management", "destinations/avoiding-dead-links"],
    status: "verified",
  },
  {
    slug: "url-shortening/short-links-in-social-bios",
    category: "url-shortening",
    template: "use-case",
    title: "Short Links In Social Bios",
    seoTitle: "Short Links In Social Bios With Limited Space",
    description: "Make the single link in a social bio count: a readable PRL.gg slug, a destination you can rotate, and figures showing how many visits the bio sends.",
    eyebrow: "Social Bios",
    intro: "Most social profiles give you one link and very little space around it. A short link with a clear slug makes that space count, and lets you change where it leads without editing your profile every week.",
    audience: "Creators, small businesses and social media managers who rely on a single bio link.",
    intent: "commercial",
    capabilities: ["shortening", "custom-slugs", "destination-edit", "analytics", "profiles", "sharing"],
    sections: [
      {
        heading: "One Link, Many Jobs",
        body: [
          "A bio link is expected to do a lot: show the latest product, the newest video, the booking page, the current offer. Editing the bio each time is tedious and easy to forget. A PRL.gg short link such as PRL.gg/studio-latest stays in the bio, while its destination changes behind it.",
        ],
      },
      {
        heading: "Two Ways To Use The Bio Link",
        body: ["Depending on how many things you want to promote, choose one of these approaches:"],
        bullets: [
          "Rotate one destination: point the bio link at whatever matters most this week and update it as priorities change.",
          "Link to a profile page: PRL.gg Profiles create link-in-bio pages with several links, social icons, blocks and a cover photo, for Creator, Business, Personal or Event use.",
        ],
        note: "A profile page is a good fit when visitors regularly want different things. A rotating single link is simpler when there is one clear priority.",
      },
      {
        heading: "Measuring What The Bio Sends",
        body: [
          "Social platforms show profile visits, but not always what happens after the tap. PRL.gg reports clicks, unique visitors, devices, browsers and countries for the bio link. If you use a profile page, Profile analytics show visits, unique visitors and clicks per link and per social icon.",
          "If you keep the same bio link across several platforms, consider a separate slug for each, such as /studio-ig and /studio-tt, so you can compare them.",
        ],
      },
      {
        heading: "Choosing The Bio Slug",
        body: [
          "The bio link is often the most-seen link you own, so it is worth a little thought. Use your name or brand, keep it short, and avoid anything tied to a single campaign. For example, a ceramicist might use PRL.gg/clayworks for years, changing its destination with each new collection while the bio never changes.",
        ],
      },
      {
        heading: "Worked Example: A Weekly Rotation",
        body: [
          "Illustrative example: an independent illustrator keeps PRL.gg/inkwell in every bio. On Monday it points at a new print in her shop; midweek she switches it to a livestream; at the weekend it points at a commission form. Her bio never changes, and followers learn that the same link always leads to whatever is newest.",
          "Each switch is recorded in the link's History, so she can look back and match a jump in the click timeline to the destination that was live at the time. That tells her which kind of post her followers act on most.",
        ],
      },
      {
        heading: "Setting Up A Bio Link Step By Step",
        body: ["A bio link is worth setting up carefully because it will be used for a long time:"],
        steps: [
          { title: "Choose A Lasting Slug", body: "Your name or brand, with no campaign or date attached." },
          { title: "Decide On The Destination Type", body: "A single rotating page, or a PRL.gg profile page with several links." },
          { title: "Add Per-Platform Slugs If Needed", body: "Point /yourname-ig and /yourname-tt at the same destination to compare platforms." },
          { title: "Tag The Traffic", body: "Add utm_source for each platform so visits are labelled in your website analytics." },
        ],
      },
      {
        heading: "Common Bio Link Mistakes",
        body: ["These are easy to make and easy to fix:"],
        bullets: [
          "Changing the bio slug itself, which breaks screenshots and old shares; change the destination instead.",
          "Pointing the bio at a page that is slow or awkward on a phone, where nearly all bio taps happen.",
          "Forgetting to switch the destination back after a short promotion ends.",
          "Mentioning 'link in bio' in a post when the bio currently leads somewhere unrelated.",
        ],
      },
      {
        heading: "Reading Bio Results Over Time",
        body: [
          "Bio links are long-lived, so read them over weeks rather than days. Use the Overview Performance chart to compare this month with the last, or the same months last year. Match rises in the click timeline to the destinations recorded in the History, so you know which kind of content pulled people through. If you use per-platform slugs, compare unique visitors rather than raw clicks, since a handful of loyal followers tapping repeatedly can inflate a total. Over a season, those comparisons tell you which platform deserves the most effort and which destination keeps followers engaged.",
        ],
      },
    ],
    faqs: [
      { q: "Can My Profile Page Have Its Own Analytics?", a: "Yes. Profile analytics show visits, unique visitors, clicks per link and per social icon, countries, devices and browsers." },
      { q: "Do I Need To Edit My Bio Each Time I Change The Destination?", a: "No. Change the destination in PRL.gg and the bio link leads to the new page." },
      { q: "Should I Use A Single Link Or A Profile Page?", a: "Use a single link when there is one priority at a time, and a PRL.gg profile page when visitors need several options." },
      { q: "Can I See Clicks From Each Platform Separately?", a: "Yes, if you give each platform its own slug pointing at the same destination." },
      { q: "Which Social Icons Can A Profile Page Show?", a: "The documented list includes Pinterest, Snapchat, Discord, Twitch, Behance, Dribbble, Medium, Substack, Bluesky and Google Maps, among others." },
      { q: "Is A Bio Link Different From Other Short Links?", a: "Technically no. It is a normal PRL.gg link, chosen and managed with its long life in mind." },
    ],
    related: ["platform/profiles", "resources/link-in-bio-explained", "profiles/creator-profile-pages", "use-cases/instagram-marketing", "destinations/evergreen-links"],
    status: "verified",
  },
  {
    slug: "url-shortening/short-links-for-customer-support",
    category: "url-shortening",
    template: "use-case",
    title: "Short Links For Customer Support",
    seoTitle: "Short Links For Customer Support Replies",
    description: "Share help articles, forms and guides in support replies with readable PRL.gg links your team can reuse, update centrally and measure over time.",
    eyebrow: "Support",
    intro: "Support teams send the same handful of links again and again: the reset guide, the returns form, the setup video. Readable short links make those replies clearer to customers and easier for the team to keep accurate.",
    audience: "Customer support and success teams answering by email, chat, phone and messaging apps.",
    intent: "commercial",
    capabilities: ["shortening", "custom-slugs", "destination-edit", "sharing", "team", "analytics", "link-dashboard"],
    sections: [
      {
        heading: "Why Support Links Deserve Care",
        body: [
          "Customers contacting support are often already frustrated or anxious. A reply containing a long, unreadable link adds friction and can look suspicious. A link such as PRL.gg/returns-form says exactly what it is, and an agent can read it out on a phone call without spelling out a query string.",
        ],
      },
      {
        heading: "A Shared Set Of Support Links",
        body: ["Treat common support links as a small shared library:"],
        bullets: [
          "Create one PRL.gg link per frequent answer, with a descriptive slug.",
          "Keep them in the team workspace, so everyone uses the same links.",
          "Use the Links list search and filters to find the right one quickly.",
          "Assign roles so agents can use and view links while fewer people can edit them.",
        ],
        note: "PRL.gg roles are Owner, Admin, Manager, Member and Viewer, configured in Roles & access.",
      },
      {
        heading: "Updating The Answer, Not Every Reply",
        body: [
          "Help centres change: articles are rewritten, forms move to new tools. If agents have been sending direct links, every saved reply and macro needs editing. With PRL.gg, change the destination once and every link already sent, and every template that contains it, leads to the current page.",
          "Every link also keeps a History of who changed what and when, which helps when a team needs to know why a support link now opens a different page.",
        ],
      },
      {
        heading: "Learning From What Customers Open",
        body: [
          "Each link reports clicks and unique visitors over time. A sudden rise in clicks on PRL.gg/reset-guide may be an early sign of a product problem. Links with no clicks may be answers that nobody needs, or that agents are not using.",
          "For example, a software company might notice its billing guide link being opened more each month and decide to improve the billing page itself.",
        ],
      },
      {
        heading: "Setting Up A Support Link Library",
        body: ["A small, well-run set of links is more useful than a large, messy one. A workable setup:"],
        steps: [
          { title: "List The Top Answers", body: "Pull the ten or twenty questions agents answer most often." },
          { title: "Create One Link Per Answer", body: "Use a shared prefix such as help- so the set is easy to search, for example PRL.gg/help-returns." },
          { title: "Set Roles", body: "Let agents view and use the links, and give editing rights to a few people who own the help content." },
          { title: "Add The Links To Saved Replies", body: "Use the short links in templates and macros so every reply uses the same set." },
        ],
      },
      {
        heading: "Worked Example: A Help Article That Moves",
        body: [
          "Illustrative example: an online retailer moves its help centre to a new tool. Thousands of past replies contain PRL.gg/help-returns. On migration day, the support lead updates the destination to the new returns article. Customers opening an old reply now land on the right page, and the History records the change for the team.",
          "Had the replies contained direct links, every one sent before the move would now lead to an error page.",
        ],
      },
      {
        heading: "Mistakes That Weaken Support Links",
        body: [
          "Common problems include agents creating their own copies of the same link, so figures are split and some copies are never updated; slugs that use internal ticket codes customers cannot understand; and links to pages that require signing in without saying so in the reply. Review the Links list now and then, filtered by person, to spot duplicates and consolidate them. Team activity shows how many links each person makes and edits, which helps keep the library tidy.",
        ],
      },
      {
        heading: "Links For One Customer Only",
        body: [
          "Some support replies include material meant for a single person, such as an account-specific document or a replacement voucher. For these, create a dedicated link rather than using the shared library. Add a password sent by a separate route, an expiry date, or a click limit so the link closes after use. Protected links still record analytics, so the agent can see whether the customer opened it before following up. Keep such links out of saved replies, so they are never sent to the wrong person by accident.",
        ],
      },
    ],
    faqs: [
      { q: "Should Each Agent Have Their Own Copy Of A Support Link?", a: "Usually not. One shared link per answer keeps figures in one place and means a single destination update fixes every reply." },
      { q: "Can Agents Share Links Straight Into Chat Apps?", a: "PRL.gg can copy or share a link in one tap to WhatsApp, Facebook, Instagram, LinkedIn, email and SMS." },
      { q: "How Do We Stop Agents Editing Shared Links By Mistake?", a: "Use roles. Decide who can create, edit, disable or view links in Roles & access." },
      { q: "What Happens To Old Replies When A Help Article Moves?", a: "If they used PRL.gg links, update the destination and the old replies lead to the new article." },
      { q: "Can We See Which Help Links Are Never Used?", a: "Yes. The Links list shows links with no clicks yet in its 'At a glance' row." },
      { q: "Should Support Links Have Passwords?", a: "Usually not for public help content. Use a password only for links to material meant for one customer, and share the password through a separate message." },
    ],
    related: ["use-cases/customer-support-teams", "product/team-link-management", "platform/link-history", "security/roles-explained", "url-shortening/link-trust"],
    status: "verified",
  },
  {
    slug: "url-shortening/short-links-for-business-cards",
    category: "url-shortening",
    template: "use-case",
    title: "Short Links For Business Cards",
    seoTitle: "Short Links For Business Cards That Never Go Stale",
    description: "Print one short link on your business card and change where it leads as your portfolio, booking page or role changes, with a QR code for quick scanning.",
    eyebrow: "Business Cards",
    intro: "A business card is handed over once and kept in a drawer for years. A short link on the card lets the person who finds it later still reach your current portfolio, booking page or profile.",
    audience: "Professionals, freelancers, consultants and sales teams who hand out printed cards.",
    intent: "commercial",
    capabilities: ["shortening", "custom-slugs", "destination-edit", "qr", "profiles", "analytics", "workspaces"],
    sections: [
      {
        heading: "The Problem With Printed Contact Links",
        body: [
          "Cards are printed in batches of hundreds and last far longer than most web pages. A portfolio moves, a booking tool changes, a job title changes. Every one of those changes makes the remaining cards slightly wrong, and few people reprint until the box is empty.",
          "Long addresses make it worse. A portfolio hosted on a third-party service often has an address that is awkward to fit on a card and harder still to type from one. The person holding your card has to want to reach you quite badly to persevere.",
        ],
      },
      {
        heading: "One Link That Follows You",
        body: [
          "Print a PRL.gg link with your name or business as the slug, such as PRL.gg/annaporter. Point it at whatever represents you best today: a portfolio, a calendar booking page or a profile page. When that changes, update the destination in PRL.gg. The cards in circulation keep working.",
        ],
      },
      {
        heading: "Designing The Card",
        body: ["Space on a card is tight, so each element should earn its place:"],
        bullets: [
          "Print the short link in plain, legible type.",
          "Add the QR code from PRL.gg, in PNG or SVG, if there is room.",
          "Label it simply, for example 'Work and booking'.",
          "Check that the colours you choose for the QR code still contrast well with the card.",
        ],
        note: "PRL.gg QR designs are scan-tested before being offered, and QR colours can be set.",
      },
      {
        heading: "Profiles And Follow-Up",
        body: [
          "If you want the card to lead to several things at once, such as a website, social accounts and a booking link, point it at a PRL.gg profile page. Profiles support links, social icons, blocks and a cover photo, with live mobile and desktop preview.",
          "The link's analytics show when people actually follow up. For example, a photographer might see clicks rise in the week after a wedding fair, and know the cards handed out there are being used.",
        ],
      },
      {
        heading: "Worked Example: A Career Change",
        body: [
          "Illustrative example: a graphic designer prints cards showing PRL.gg/leo-hart, pointing at her portfolio. A year later she starts taking on teaching work. She points the link at a profile page with both her portfolio and her course booking, and the cards in hundreds of drawers now reflect what she does today.",
          "When she moves to a new booking tool, she updates the profile page's link. The card, its QR code and the slug never change.",
        ],
      },
      {
        heading: "Checklist Before Sending Cards To Print",
        body: ["A card print run is hard to correct, so check these first:"],
        bullets: [
          "The slug is spelled correctly on the proof and printed in lower case.",
          "The QR code on the proof scans with at least two different phones.",
          "Test destination confirms the page name, and the page looks right on a phone.",
          "The link sits in the right workspace: company or personal.",
          "The label beside the link says what people will find.",
        ],
      },
      {
        heading: "Measuring How Cards Are Used",
        body: [
          "Cards are usually handed out in bursts, at events, meetings and fairs. If you want to know which events work, print a small batch with an event-specific slug pointing at the same destination, such as /leo-hart-fair. Over the following weeks, compare clicks and unique visitors for each version. The click timeline shows how long follow-ups continue after an event, which can help you decide where to spend time and money next season.",
        ],
      },
      {
        heading: "Cards For A Whole Team",
        body: [
          "When a company orders cards for many staff, the same principles scale. Each person gets a link in the company workspace, following a shared pattern such as the company name and the person's name. Bulk Upload can create the whole set from a spreadsheet, with a QR code for each. When someone leaves, the company can point their card link at a general contact page, so cards still in circulation lead somewhere useful. Roles decide who can make those changes, and the History records each one.",
        ],
      },
    ],
    faqs: [
      { q: "Will A Card Link Still Work If The Person Leaves?", a: "If the link sits in the company workspace, the company keeps it and can point it at a general contact page." },
      { q: "Can I Use Different Slugs On Different Batches Of Cards?", a: "Yes. Point each batch's slug at the same destination and each reports separately, which shows which events or contacts led to follow-ups." },
      { q: "What Should The Card Link Point To?", a: "Whatever best represents you now: a portfolio, a booking page or a PRL.gg profile page. You can change it later." },
      { q: "Can I Change The Destination After Printing?", a: "Yes. Update it in PRL.gg; every card already handed out follows." },
      { q: "Is A QR Code Necessary?", a: "No, but it helps people who prefer to scan. The printed short link remains the reliable fallback." },
      { q: "Should I Use My Name As The Slug?", a: "Often, yes. Whether a particular slug is available depends on PRL.gg, so check when you create it." },
      { q: "What If I Leave My Company?", a: "Links belong to a workspace, so a company card link stays with the company's workspace. Use a personal account for a personal card." },
    ],
    related: ["slugs/personal-name-slugs", "url-shortening/short-links-for-print", "platform/profiles", "qr-codes/qr-code-colours", "profiles/personal-profile-pages"],
    status: "verified",
  },
  {
    slug: "url-shortening/random-vs-custom-short-links",
    category: "url-shortening",
    template: "resource",
    title: "Random Vs Custom Short Links",
    seoTitle: "Random Vs Custom Short Links: Why Chosen Slugs Win",
    description: "Compare random-character short links with custom slugs on readability, trust, memory and team management, and see when a random code is still acceptable.",
    eyebrow: "Comparison",
    intro: "Short links come in two broad styles: a random string chosen by the service, or a slug chosen by you. Both are short. Only one tells anybody anything.",
    audience: "Marketers and teams deciding how to name the links they create.",
    intent: "informational",
    capabilities: ["custom-slugs", "shortening", "link-dashboard", "multi-slugs"],
    sections: [
      {
        heading: "Side By Side",
        body: ["Consider the same destination behind two different short links: a random code of seven mixed characters, and PRL.gg/spring-menu. They compare like this:"],
        bullets: [
          "Readability: the random code says nothing; the custom slug names the subject.",
          "Memory: nobody remembers a random code; a two-word slug survives a glance.",
          "Typing: random codes mix lookalike characters; words are spelled once and correctly.",
          "Trust: a meaningless string resembles spam; a descriptive slug looks intentional.",
          "Management: a random code needs a lookup; a slug is self-explanatory in a list.",
        ],
      },
      {
        heading: "Where Custom Slugs Pay Off Most",
        body: [
          "The benefits grow wherever a person, rather than a machine, handles the link. Printed material, spoken mentions, messages from unknown senders and slides all depend on the reader understanding the link at once. PRL.gg's own framing is simple: 'Your link, your words'.",
          "Custom slugs also help the people managing links. In a busy Links list, slugs like /summer-ig and /summer-mail can be found by search and understood without opening them.",
        ],
      },
      {
        heading: "When A Random Code Is Acceptable",
        body: [
          "Not every link needs a name. If a link is hidden behind button text, used once by a system and never seen, a chosen word adds little. The same is true when you deliberately do not want the slug to reveal anything about the destination.",
          "Even then, consider whether your team will need to recognise the link later. A slug that is meaningful to you, without being revealing to others, is often a good compromise.",
        ],
      },
      {
        heading: "Choosing Slugs In PRL.gg",
        body: [
          "In PRL.gg, you choose the slug on the first step of creating a link, after pasting the destination. Because many slugs can point to the same destination, you are not forced into a single name: one destination can have /offer for general use and /offer-wa for WhatsApp, each reporting separately.",
          "For example, a florist might use PRL.gg/mothers-day on a shop window and PRL.gg/mothers-day-ig on Instagram, both opening the same order page.",
        ],
      },
      {
        heading: "A Decision Guide",
        body: ["Ask these questions about each link. If any answer is yes, choose a custom slug:"],
        bullets: [
          "Will a person see the link before tapping it?",
          "Will it be printed, spoken or shown on a screen?",
          "Will it reach people who do not know you well?",
          "Will your team need to find or recognise it later?",
          "Will it live for more than a few days?",
        ],
      },
      {
        heading: "Worked Example: Auditing An Old Set Of Links",
        body: [
          "Illustrative example: a marketing team inherits a spreadsheet of fifty random-code links from a previous tool, with no notes on what each one was for. Working out which links still matter means opening each one in turn.",
          "Rebuilding the important ones in PRL.gg with descriptive slugs, such as /summer-ig and /summer-mail, turns the same list into something readable at a glance. Bulk Upload can create the new set from a spreadsheet, and the Links list search then finds them by word.",
        ],
      },
      {
        heading: "Mistakes When Switching To Custom Slugs",
        body: [
          "Teams moving from random codes sometimes overcorrect, writing slugs that are long sentences or full of internal jargon. Others give every link a unique creative name with no pattern, which is readable but hard to search. The better habit is a short, consistent pattern, such as subject first and channel second, agreed by everyone who creates links. That keeps the benefit of meaning while preserving the tidiness that made random codes feel simple.",
        ],
      },
      {
        heading: "What To Measure Once You Switch",
        body: [
          "If you move from random codes to custom slugs, compare like with like. Take similar placements, such as two newsletters of similar size, and compare clicks and unique visitors over matching periods using a custom date range. Look beyond totals: a readable link that is passed on tends to pick up referrers you did not post to yourself. Also measure the team's side. How quickly can someone find a link in the Links list? How often are links duplicated? Those management gains are harder to chart but often matter most.",
        ],
      },
    ],
    faqs: [
      { q: "Can I Change A Random-Looking Link Into A Custom One?", a: "Renaming a slug is not documented. The reliable route is to create a new link with the slug you want and point it at the same destination." },
      { q: "Do Custom Slugs Perform Better Than Random Ones?", a: "PRL.gg does not publish comparison figures. The practical advantages are readability, memorability and easier management." },
      { q: "Can PRL.gg Create Links Without My Choosing A Slug?", a: "PRL.gg's documented flow has you choose a slug when you create the link. Choosing one is the point of the feature." },
      { q: "Can Two Slugs Point To The Same Page?", a: "Yes. Many slugs can share one destination, and each one is tracked separately." },
      { q: "Is A Long Slug A Problem?", a: "It defeats the purpose if it becomes hard to read or type. Two or three short words is usually plenty." },
      { q: "Does A Custom Slug Reveal The Destination?", a: "Only as much as you choose. The slug is a label; the full destination address is not shown in the short link." },
    ],
    related: ["product/custom-slugs", "slugs/how-to-choose-a-good-slug", "url-shortening/memorable-links", "url-shortening/link-trust", "slugs/what-is-a-url-slug"],
    status: "verified",
  },
  {
    slug: "url-shortening/long-links-that-break",
    category: "url-shortening",
    template: "resource",
    title: "Long Links That Break",
    seoTitle: "Why Long Links Break: Wrapping, Truncation And Typos",
    description: "Long URLs get wrapped, cut off and mistyped in emails, chats and print. Learn the common ways they fail and how a short link with a managed destination helps.",
    eyebrow: "Link Failures",
    intro: "A long URL that works perfectly in your browser can fail the moment it is pasted, wrapped, printed or read aloud. Most of these failures are silent: the sender never knows, and the reader simply gives up.",
    audience: "Anyone who shares links by email, chat, print or document and wants them to arrive intact.",
    intent: "informational",
    capabilities: ["shortening", "destination-edit", "issues", "create-link-steps"],
    sections: [
      {
        heading: "The Common Ways Long Links Fail",
        body: ["These are general patterns seen across email, messaging and print:"],
        bullets: [
          "Wrapping: an email client or document breaks the URL across lines, and only the first line becomes clickable.",
          "Truncation: a preview, a character limit or a careless copy cuts off the end, often the part carrying parameters.",
          "Mangling: special characters such as ampersands and percent signs are altered when text passes through different tools.",
          "Typos: a person copying from print or a screen gets one character wrong, and the page does not load.",
          "Rot: the page behind the address is moved or deleted, and every shared copy now leads to an error.",
        ],
      },
      {
        heading: "Why The Failures Go Unnoticed",
        body: [
          "When a link breaks in someone else's inbox, nobody tells you. The reader sees an error page or a slightly wrong page and moves on. You see only that fewer people responded than expected, with no way to know why.",
          "Tracking parameters are particularly fragile. A truncated URL may still open the page but lose its UTM tags, so the visit appears in your analytics as untagged traffic and the campaign looks weaker than it was.",
        ],
      },
      {
        heading: "How A Short Link Avoids Them",
        body: [
          "A short link such as PRL.gg/report has no line breaks to wrap, no special characters to mangle and very little to mistype. The long, parameter-heavy address is stored on PRL.gg as the destination, where it cannot be damaged in transit.",
          "Rot is handled differently. Because the shared link and the destination are separate, you can change where the link goes without changing the link people already have. If a page moves, update the destination once.",
        ],
      },
      {
        heading: "Catching Problems Early",
        body: [
          "PRL.gg helps catch some mistakes before and after sharing. When creating a link, Test destination checks the page and shows its name. Once links are live, PRL.gg scans them for health and shows whether each one is working, broken or has warnings.",
          "For example, a newsletter editor might paste a tagged URL into PRL.gg, confirm with Test destination that it opens the right article, and send the short link instead, knowing the tags will arrive intact.",
        ],
      },
      {
        heading: "Worked Example: A Newsletter That Lost Its Tags",
        body: [
          "Illustrative example: a museum emails members a link to an exhibition page, tagged with five UTM parameters. Some members forward the email, and their email clients wrap the address. Forwarded readers who tap the first line arrive at the page without tags, and the visits show up as direct traffic. The museum underestimates the newsletter's reach.",
          "The next month, the museum sends PRL.gg/exhibition-mail instead. The tags sit safely on the destination, forwarded copies arrive intact, and both the link's clicks and the website analytics tell the same story.",
        ],
      },
      {
        heading: "A Checklist For Links That Must Survive",
        body: ["Before sending a link anywhere it may be copied, forwarded or printed, check:"],
        bullets: [
          "Is the visible address short enough to sit on one line?",
          "Does it contain characters that other tools might alter?",
          "Could a person type it correctly from a screen or paper?",
          "If the page moves, can you fix every copy without resending?",
          "Will you notice if it stops working?",
        ],
      },
      {
        heading: "How It Connects To The Rest Of PRL.gg",
        body: [
          "Avoiding breakage is the first step; keeping a link healthy over time is the second. The Links list highlights links with no clicks yet, which may signal a link that broke on its way to readers. The issues feature flags links whose clicks come from unexpected places. Each link's History records destination changes, and the QR code for every link encodes the short address, so printed codes avoid the same failures as typed ones.",
        ],
      },
    ],
    faqs: [
      { q: "Do Long Links Break More Often In Print?", a: "As a general pattern, yes, because every character must be typed by hand. A short, readable link and a QR code beside it give readers two reliable routes instead of one fragile one." },
      { q: "Do Special Characters In URLs Really Cause Problems?", a: "As general web knowledge, characters such as ampersands, spaces and percent signs can be altered or escaped when text passes through different tools. A short link has none to lose." },
      { q: "Can A QR Code Avoid Typing Errors?", a: "Yes, for people who scan. Every PRL.gg link comes with a QR code that encodes the short link, so a scan reaches the same destination." },
      { q: "Why Does My Link Only Half Work In Emails?", a: "The email client has probably wrapped it, so only part of the address is clickable. A short link avoids the wrap." },
      { q: "Why Did My UTM Tags Disappear?", a: "A common cause is truncation, where the end of the URL is cut off when copied. Keeping tags on the destination of a short link protects them." },
      { q: "Does A Short Link Stop Link Rot?", a: "Not by itself, but it lets you fix rot. Change the destination and every shared copy works again." },
      { q: "How Will I Know A Destination Has Broken?", a: "PRL.gg scans links for health and shows them as working, broken or with warnings." },
    ],
    related: ["resources/link-rot", "url-shortening/short-vs-long-urls", "destinations/avoiding-dead-links", "platform/link-health", "utm/hide-long-utm-urls"],
    status: "verified",
  },
  {
    slug: "url-shortening/sharing-links-across-channels",
    category: "url-shortening",
    template: "topic",
    title: "Sharing Links Across Channels",
    seoTitle: "Share Short Links To WhatsApp, Email, SMS And Social",
    description: "Copy or share a PRL.gg link in one tap to WhatsApp, Facebook, Instagram, LinkedIn, email and SMS, and give each channel its own slug to compare results.",
    eyebrow: "Sharing",
    intro: "Creating a link is half the job; getting it into the right places is the other half. PRL.gg lets you copy or share a link in one tap to WhatsApp, Facebook, Instagram, LinkedIn, email and SMS.",
    audience: "Marketers, small business owners and creators who post the same link in many places.",
    intent: "commercial",
    capabilities: ["sharing", "multi-slugs", "utm", "analytics", "issues", "create-link-steps"],
    sections: [
      {
        heading: "One Tap To Share",
        body: [
          "After you create a link, you can copy it or share it directly to WhatsApp, Facebook, Instagram, LinkedIn, email or SMS. That saves switching apps and pasting by hand, and it means the link you share is exactly the one you created, with nothing trimmed or mistyped along the way.",
        ],
      },
      {
        heading: "Same Link Everywhere, Or One Per Channel",
        body: ["There are two sensible approaches, and the right one depends on what you need to know afterwards:"],
        bullets: [
          "One link everywhere: simplest to manage, and you see the total. Traffic sources and referrers still show roughly where clicks came from.",
          "One slug per channel: for example /launch-wa, /launch-li and /launch-mail, all pointing at the same page. Each reports separately, so the comparison is exact.",
        ],
      },
      {
        heading: "Creating Channel Links Quickly",
        body: [
          "On the UTM Tracking step of creating a link, you can switch between one link and a link for each place. Choose several places and PRL.gg creates a separate link for each, with matching UTM tags, in one pass. Saved places in the UTM library remember each source's usual medium and terms.",
        ],
        steps: [
          { title: "Paste The Destination", body: "Use the page you want every channel to open." },
          { title: "Choose 'A Link For Each Place'", body: "Pick the channels you plan to share on." },
          { title: "Review The Tags", body: "Each link shows its UTM tags as it is built." },
          { title: "Share Each Link To Its Channel", body: "Use one-tap sharing so the right link goes to the right place." },
        ],
      },
      {
        heading: "When A Link Travels Further Than Planned",
        body: [
          "Links get forwarded. A link meant for Instagram may be copied into a LinkedIn post. When clicks mostly come from a different site than the link's Source, PRL.gg raises an issue on the Issues page and in the Links list, offering 'Create a … link' for the new channel or 'This is expected' to dismiss it.",
          "For example, a bakery sharing PRL.gg/bread-club-ig might find most clicks coming from WhatsApp groups and create a dedicated WhatsApp link to track that audience properly.",
        ],
      },
      {
        heading: "Worked Example: A Product Launch",
        body: [
          "Illustrative example: a skincare brand launches a serum. It creates per-channel links for WhatsApp, LinkedIn, email and Instagram, grouped into a launch campaign, and shares each one in a tap from PRL.gg. After a week, the campaign total shows overall interest, and each link shows its own clicks, unique visitors and countries.",
          "The email link performs strongly, the LinkedIn link weakly, and an issue flags the Instagram link because most of its clicks are coming from WhatsApp. The team creates a WhatsApp-specific link for the community where the post was being reshared.",
        ],
      },
      {
        heading: "Deciding Which Approach Fits",
        body: ["Choose based on the question you will ask afterwards:"],
        bullets: [
          "'Did the launch work overall?' One link everywhere is enough.",
          "'Which channel should get more effort next time?' Use one slug per channel.",
          "'Which person or partner drove sales?' Credit links to referrers, affiliates or coupon codes as well.",
          "'Did print or digital work better?' Give the QR code its own slug.",
        ],
      },
      {
        heading: "Mistakes To Avoid When Sharing Widely",
        body: [
          "The commonest is sharing the wrong channel's link, so email clicks are counted as Instagram. One-tap sharing from the right link reduces that risk. Another is creating channel links but forgetting to group them, which leaves the total scattered across rows; adding them to a campaign solves it. A third is ignoring issues about mismatched sources, which are often the best clue to where an audience really is.",
        ],
      },
      {
        heading: "What To Measure Across Channels",
        body: [
          "Compare unique visitors per channel as well as clicks, since some channels produce repeat taps from the same people. Use the country filter if your channels reach different regions, and check devices to see whether one channel's audience is more likely to be on a computer. Over several campaigns, the pattern matters more than any single result.",
        ],
      },
    ],
    faqs: [
      { q: "Can I Add Existing Channel Links To A Campaign Later?", a: "Yes. You can add existing links to a campaign without leaving it, with a review step, and choose how their utm_campaign label is handled." },
      { q: "Is Sharing To Instagram The Same As Putting A Link In My Bio?", a: "Sharing sends the link to the app; where it appears depends on how you post. For a lasting bio link, choose a slug intended to stay there." },
      { q: "Which Apps Can I Share To From PRL.gg?", a: "WhatsApp, Facebook, Instagram, LinkedIn, email and SMS, as well as copying the link." },
      { q: "Should I Use A Different Link For Each Channel?", a: "If you want exact per-channel figures, yes. Point several slugs at the same destination." },
      { q: "What If People Share My Link Somewhere Else?", a: "PRL.gg notices when clicks mostly come from a different site than the tagged Source and raises an issue so you can respond." },
      { q: "Can I Create All Channel Links At Once?", a: "Yes. Choose a link for each place on the UTM Tracking step, or use Bulk Upload for larger sets." },
    ],
    related: ["product/link-sharing", "slugs/channel-specific-slugs", "guides/create-links-for-several-sources", "platform/issues", "use-cases/whatsapp-marketing"],
    status: "verified",
  },
  {
    slug: "url-shortening/url-shortener-best-practices",
    category: "url-shortening",
    template: "resource",
    title: "URL Shortener Best Practices",
    seoTitle: "URL Shortener Best Practices For Clean, Durable Links",
    description: "Practical rules for creating short links well: test the destination, name slugs clearly, tag consistently, protect where needed and review links regularly.",
    eyebrow: "Best Practice",
    intro: "Short links are easy to create and easy to create badly. These practical rules cover the whole life of a link, from the moment you paste a URL to the day you switch it off.",
    audience: "Teams and individuals who create short links regularly and want them to stay useful.",
    intent: "informational",
    capabilities: ["create-link-steps", "custom-slugs", "utm", "password", "expiry", "link-dashboard", "issues", "disable"],
    sections: [
      {
        heading: "Before You Create",
        body: ["A few seconds of checking avoids most problems later:"],
        bullets: [
          "Use the final destination, not another short link or a redirect.",
          "Prefer https:// destinations so the whole journey stays secure.",
          "Use Test destination in PRL.gg to confirm the page loads and shows the expected name.",
          "Decide whether you will need per-channel figures, so you create the right number of links.",
        ],
      },
      {
        heading: "While You Create",
        body: [
          "Name the slug for the reader first and your team second. A slug like /open-evening tells a parent what they will see; adding a channel suffix such as -mail helps your reporting without confusing anyone.",
          "Tag consistently. Use the same utm_source and utm_medium values every time for the same channel, ideally from saved places in the UTM library rather than typed fresh. PRL.gg's source check warns when the chosen Source does not match the URL.",
          "Add protection only where it fits: a password for private material, an expiry for time-bound offers, a click limit for one-time access, a country rule where content is regional.",
        ],
      },
      {
        heading: "After You Share",
        body: [
          "Look at the link's analytics after a few days. If clicks come mostly from somewhere unexpected, PRL.gg will raise an issue; decide whether to create a dedicated link or mark it as expected.",
          "Review regularly. The Links list shows links with no clicks yet and links ending soon, which are good starting points for a monthly tidy.",
        ],
      },
      {
        heading: "When A Link's Job Is Done",
        body: [
          "Retire links deliberately rather than leaving them to drift. Either point them at a sensible general page, let them expire, or switch them off. A disabled link is better than one that opens an outdated offer.",
          "For example, a gym might redirect PRL.gg/january-offer to its standard membership page in February, rather than leave visitors on an expired promotion.",
        ],
        note: "PRL.gg keeps a History for every link, so changes made during a tidy-up can be traced later.",
      },
      {
        heading: "Worked Example: One Link, Start To Finish",
        body: [
          "Illustrative example: a theatre creates PRL.gg/panto-tickets for its winter show. It tests the destination, tags the link for its newsletter, and sets an expiry for the closing night. During the run, the team checks the analytics weekly and responds to one issue when a link tagged for the newsletter starts drawing clicks from Facebook. After closing night the link expires automatically, and in spring the team extends and repoints it to next season's booking page.",
        ],
      },
      {
        heading: "Team Practices That Keep Links Healthy",
        body: ["Best practice for individuals becomes a shared habit in a team:"],
        bullets: [
          "Agree a slug pattern and write it down where everyone can find it.",
          "Use the UTM library's saved places instead of typing tags.",
          "Give editing rights to the people who own each area, and view rights to everyone else.",
          "Check the Links list's 'At a glance' row in a regular meeting.",
          "Use the Mine / Workspace switch to review your own links before the team's.",
        ],
      },
      {
        heading: "What To Measure, And When",
        body: [
          "In the first days, look at clicks and unique visitors to confirm the link is reaching people. After a week or two, compare sources, devices and countries to see who it reaches. At the end of a campaign, read the campaign total and compare it with the previous span on the Performance chart. Over the longer term, watch the health scan and links ending soon, which are the early warnings that a link needs attention.",
        ],
      },
      {
        heading: "Common Mistakes, In Brief",
        body: ["If a team does only one review, look for these:"],
        bullets: [
          "Links pointing at other short links or redirects, adding unnecessary hops.",
          "Duplicate links for the same purpose, splitting figures.",
          "Expired offers still reachable because no expiry was set.",
          "Inconsistent tags for the same channel, such as Email and email.",
          "Old campaign links nobody has looked at in months.",
        ],
      },
    ],
    faqs: [
      { q: "Should I Set An Expiry On Every Link?", a: "No. Set one where the link's purpose has a natural end, such as an offer or event. Long-lived links, such as a menu or a bio link, are better left open and reviewed." },
      { q: "What Is The Single Most Useful Habit?", a: "Testing the destination before saving. It catches the majority of mistakes at the only moment they cost nothing to fix." },
      { q: "Should Every Link Have UTM Tags?", a: "Not necessarily. Tag links that lead to your own website when you want visits labelled in your analytics. A link to a third-party page gains little from tags." },
      { q: "Should I Shorten A Link That Is Already Short?", a: "Only if you need tracking, protection or the ability to change the destination later." },
      { q: "How Often Should I Review My Links?", a: "A monthly look at links with no clicks and links ending soon is a reasonable habit for most teams." },
      { q: "Is It Bad To Reuse An Old Slug For A New Campaign?", a: "It can confuse your figures, because old and new clicks mix together. A new slug keeps reporting clean." },
      { q: "What Should I Do With Links From Finished Campaigns?", a: "Point them at a general page, let them expire, or disable them, depending on whether people still need them." },
    ],
    related: ["resources/link-management-checklist", "slugs/how-to-choose-a-good-slug", "utm/utm-naming-conventions", "organization/cleaning-up-old-links", "resources/link-hygiene-for-teams"],
    status: "verified",
  },
  {
    slug: "url-shortening/choosing-a-url-shortener",
    category: "url-shortening",
    template: "resource",
    title: "Choosing A URL Shortener",
    seoTitle: "How To Choose A URL Shortener: A Neutral Checklist",
    description: "A neutral checklist for evaluating URL shorteners: slugs, destination changes, analytics, tracking, protection, teamwork and honestly documented limits.",
    eyebrow: "Buyer's Checklist",
    intro: "Most shorteners make a URL shorter. The differences appear later, when you need to change a destination, measure a campaign, protect a link or work with a team. This checklist helps you ask the right questions of any service, including PRL.gg.",
    audience: "People comparing link tools for a business, a team or their own projects.",
    intent: "commercial",
    capabilities: ["custom-slugs", "destination-edit", "analytics", "utm", "password", "expiry", "team", "bulk", "api-future", "plans"],
    sections: [
      {
        heading: "Questions About The Links Themselves",
        body: ["Start with what your audience will see and what happens when things change:"],
        bullets: [
          "Can you choose the slug, or are links random?",
          "Can you change the destination after a link is shared?",
          "Does every link come with a QR code, and in which formats?",
          "Is every hop served over HTTPS?",
        ],
      },
      {
        heading: "Questions About Measurement",
        body: ["Clicks alone rarely answer the questions a campaign raises. Ask what else is reported:"],
        bullets: [
          "Unique visitors as well as clicks?",
          "Sources, referrers, devices, browsers and countries?",
          "Campaign-level totals across many links?",
          "How are prefetches and restored tabs handled, so the count is honest?",
          "Is UTM tagging built in, with a way to keep naming consistent?",
        ],
      },
      {
        heading: "Questions About Control And Teams",
        body: [
          "Ask whether links can be protected by password, expiry, click limit or country, and whether they can be switched off instantly. For teams, ask about roles, activity history and whether you can see who changed a link and what it was before.",
          "For volume, ask how bulk creation works, how errors are reported, and whether there is a history of uploads. If you plan to automate, ask what developer access exists today, not what is planned.",
        ],
      },
      {
        heading: "How PRL.gg Answers, Honestly",
        body: [
          "PRL.gg offers custom slugs, destination changes, QR codes in PNG and SVG, HTTPS hops, detailed analytics, a UTM builder and library, password, expiry, click-limit and country protections, team roles, link History and Bulk Upload with a history of uploads.",
          "Some answers are not yet published. Plan names, prices and limits are not documented on this site, so ask the team at https://prl.gg/book-a-call/. PRL.gg is designed with future API integrations in mind, but no public API is documented as available today.",
        ],
        note: "Be wary of any comparison that cannot tell you what a service does not do. Clear limits are a sign of an honest vendor.",
      },
      {
        heading: "A Practical Trial Plan",
        body: ["Feature lists only go so far. A short, realistic trial shows how a service behaves with your own links:"],
        steps: [
          { title: "Create Real Links", body: "Make five links for things you actually share, with slugs you would use in public." },
          { title: "Share Them In Different Channels", body: "Include at least one printed or QR use and one message." },
          { title: "Change A Destination", body: "Point one link somewhere new and confirm the old shares follow." },
          { title: "Read The Analytics After A Week", body: "Check whether the reports answer the questions you care about." },
          { title: "Involve A Colleague", body: "Test roles and see whether the History makes their changes clear." },
        ],
      },
      {
        heading: "Mistakes Buyers Make",
        body: [
          "The commonest is choosing purely on how short the links are, when every shortener produces short links. Another is ignoring what happens when you leave: links shared on a service stay tied to it, so changing later means reissuing them. A third is trusting a roadmap as if it were a feature list. Ask which capabilities exist today, and treat anything described as planned, including API access, as a possibility rather than a commitment.",
        ],
      },
      {
        heading: "Matching The Choice To Your Situation",
        body: ["Different users weigh the questions differently:"],
        bullets: [
          "Individuals and creators: readable slugs, an editable bio link and profile pages.",
          "Small businesses: QR codes for print, destination changes and simple analytics.",
          "Marketing teams: UTM consistency, campaigns, per-channel links and bulk creation.",
          "Larger teams: roles, activity logs, link History and workspace-wide reporting.",
        ],
      },
      {
        heading: "What To Measure During An Evaluation",
        body: [
          "Decide in advance what would count as success. Useful measures include how long it takes a new colleague to create a correctly tagged link, whether the analytics answer your usual reporting questions without exporting to a spreadsheet, and whether a destination change is reflected straight away on a printed QR code. Note also what support looks like: PRL.gg has an in-app Support page for requests, and sales questions can be raised on a booked call. Write the results down so the decision rests on evidence rather than impressions.",
        ],
      },
    ],
    faqs: [
      { q: "What Should I Ask About Leaving A Shortener Later?", a: "Ask what happens to links already shared. Because the short address belongs to the service, moving usually means creating new links and updating where they appear." },
      { q: "Is The Cheapest Shortener The Best Choice?", a: "Only if you will never need to change, measure or protect links. Those needs tend to arrive after links are already shared." },
      { q: "Does PRL.gg Publish Its Prices?", a: "Plan details are not published on this site. Book a call at https://prl.gg/book-a-call/ to discuss them." },
      { q: "Can I Automate Link Creation With PRL.gg?", a: "PRL.gg is designed with future API integrations in mind. Today, the documented route for volume is Bulk Upload." },
      { q: "What Matters Most For A Team?", a: "Roles, a shared workspace, a History of changes and a way to find links quickly." },
      { q: "Should I Trial A Shortener Before Committing?", a: "It is sensible to create a handful of real links, share them, change one destination and read the analytics a week later. That shows more than any feature list." },
    ],
    related: ["compare/traditional-url-shortener", "compare/url-shortener-vs-link-management-platform", "resources/url-shortener-myths", "pricing", "product"],
    status: "verified",
  },
  {
    slug: "product/custom-slugs",
    category: "slugs-destinations",
    template: "feature",
    title: "Custom Slugs",
    seoTitle: "Custom Slugs: Choose The Words At The End Of Your Link",
    description: "Choose meaningful words for the end of every PRL.gg link instead of random characters, and point many slugs at one destination to track each channel.",
    eyebrow: "Slugs",
    intro: "The slug is the part after PRL.gg/. Instead of accepting random characters, you choose the words: PRL.gg/summer, PRL.gg/offer, PRL.gg/proposal. Your link, your words.",
    audience: "Anyone creating links that people will read, type, say or need to trust.",
    intent: "commercial",
    capabilities: ["custom-slugs", "multi-slugs", "shortening", "create-link-steps", "link-dashboard", "bulk"],
    sections: [
      {
        heading: "What A Custom Slug Does",
        body: [
          "A custom slug turns a short link into a short message. PRL.gg/proposal tells the recipient what they are opening before they tap. PRL.gg/flash tells a follower there is a time-limited sale. The same words help your team later, when they scan a list of links and need to recognise each one without opening it.",
          "Because each link is reported on its own, the slug is also how you recognise a link's figures in the Links list, the dashboard and campaign reports. A clear slug pays off every time someone reads a report.",
        ],
      },
      {
        heading: "Choosing The Slug When You Create A Link",
        body: ["The slug is chosen on the first step of PRL.gg's link creation flow:"],
        steps: [
          { title: "Paste The Destination", body: "Add the long URL you want to share. Test destination shows the page name so you can confirm it." },
          { title: "Choose The Slug", body: "Type the words you want after PRL.gg/." },
          { title: "Add Tracking Or Protection If Needed", body: "Continue through UTM Tracking, Security and Scheduling, or skip them." },
          { title: "Review And Create", body: "Check the full short link before saving." },
        ],
      },
      {
        heading: "Many Slugs, One Destination",
        body: [
          "A single page can have as many slugs as you need. PRL.gg's own example is a summer campaign shared as /summer-ig, /summer-mail, /summer-wa and /summer-qr. Every one opens the same page, and every one reports its own clicks, so you can see exactly which channel worked.",
          "This also lets you serve different audiences with different words. For example, a language school might share /spanish-course with adults and /spanish-club with parents, both leading to the same enrolment page.",
        ],
      },
      {
        heading: "Slugs At Scale",
        body: [
          "When you need dozens or hundreds of slugs, Bulk Upload takes a CSV or Excel file and creates the links in one pass. The sample file and column guide show how to set out each row, and the Links list lets you search and filter by slug afterwards.",
        ],
        note: "PRL.gg has not published rules on which characters a slug may contain, or whether a slug can be renamed after creation. Choose carefully the first time, and keep to plain lower-case words and hyphens.",
      },
      {
        heading: "Worked Example: A Consultant's Set Of Slugs",
        body: [
          "Illustrative example: an independent consultant uses PRL.gg/proposal for client proposals, PRL.gg/book for her calendar and PRL.gg/case-studies for her portfolio. Each slug says what it opens, so clients know what to expect and she can name them aloud on a call.",
          "When a new client asks for a proposal, she points PRL.gg/proposal at the new document and adds a password and an expiry. The slug she has used for a year keeps its meaning, while its destination and rules suit each client in turn.",
        ],
      },
      {
        heading: "Common Slug Mistakes",
        body: ["Most poor slugs come from writing for the creator rather than the reader:"],
        bullets: [
          "Internal shorthand, such as campaign codes or project numbers.",
          "Mixed case or underscores that make a slug look different every time it is written.",
          "Dates and prices that turn false when the offer changes.",
          "Near-duplicates, such as /offer and /offers, that send people to different places.",
          "Slugs so long that they lose the advantage of a short link.",
        ],
      },
      {
        heading: "How Slugs Connect To The Rest Of PRL.gg",
        body: [
          "The slug is the thread that ties a link's features together. It is what people type and what the QR code leads to. It is what you search for in the Links list and what appears in the dashboard's top link. In campaigns it identifies each link within the total, and when the Issues page flags a mismatched source, the slug is what tells you which link to look at. A well-chosen slug makes all of those views easier to read.",
        ],
      },
      {
        heading: "Deciding On A Slug Quickly",
        body: [
          "When you are in a hurry, ask three questions: would a stranger understand it, could they type it, and will it still be true next month? If all three answers are yes, the slug is good enough. Spend more time only on links that will be printed, spoken or kept for a long time.",
        ],
      },
    ],
    faqs: [
      { q: "Should A Slug Describe The Page Or The Action?", a: "Either can work. Page words such as /menu suit reference material; action words such as /book suit links that ask people to do something. Choose whichever the reader will understand first." },
      { q: "What Is A Slug?", a: "The words after PRL.gg/ in a short link. In PRL.gg/summer, the slug is 'summer'." },
      { q: "Can Several Slugs Open The Same Page?", a: "Yes. Point as many slugs as you like at one destination; each reports separately." },
      { q: "Can I Change A Slug After Creating The Link?", a: "This is not documented. You can change the destination, so choose a slug that will stay meaningful." },
      { q: "Can I Create Slugs In Bulk?", a: "Yes. Bulk Upload creates many links, slugs and QR codes from a single file." },
      { q: "Is A Custom Slug The Same As Using My Own Domain?", a: "No. A custom slug is the wording after PRL.gg/. Links stay on the PRL.gg domain, and using a separate domain is not part of PRL.gg's documented features." },
    ],
    related: ["slugs/what-is-a-url-slug", "slugs/how-to-choose-a-good-slug", "slugs/multiple-slugs-one-destination", "bulk/bulk-slugs", "product/url-shortening"],
    demo: "shortener",
    status: "verified",
  },
  {
    slug: "product/destination-management",
    category: "slugs-destinations",
    template: "feature",
    title: "Destination Management",
    seoTitle: "Destination Management: Change Where A Link Goes",
    description: "Change where a PRL.gg link goes without changing the link already shared. Print, social posts and QR codes stay valid while the page behind them moves.",
    eyebrow: "Destinations",
    intro: "A shared link is fixed the moment it leaves your hands. Its destination does not have to be. PRL.gg lets you change where a link goes while the link people already have keeps working.",
    audience: "Marketers, businesses and teams whose links outlive the pages they first pointed to.",
    intent: "commercial",
    capabilities: ["destination-edit", "qr", "link-history", "create-link-steps", "expiry", "disable", "issues"],
    sections: [
      {
        heading: "The Link Stays, The Destination Moves",
        body: [
          "Every PRL.gg link has two parts: the short link you share and the destination it opens. Because they are separate, you can update the destination at any time. Printed material, social posts, emails already sent and QR codes all stay valid, because they contain the short link rather than the destination.",
        ],
      },
      {
        heading: "When It Is Useful",
        body: ["Destination changes solve a range of ordinary problems:"],
        bullets: [
          "A typo in the original destination, spotted after the link was shared.",
          "A website restructure that moves the page to a new address.",
          "A seasonal offer that should give way to the next one.",
          "A document replaced by a newer version.",
          "A QR code printed on packaging that needs to open a different page.",
        ],
      },
      {
        heading: "Changing A Destination Safely",
        body: [
          "Treat a destination change as a small release. Check the new page loads and is the right one; Test destination shows the page's name. Keep any UTM tags the old destination carried if you still want visits labelled the same way.",
          "Every link keeps a History showing who changed what, when, and what it was before. If a change turns out to be wrong, you can see the previous destination and put it back.",
        ],
      },
      {
        heading: "Destination Changes And The Rest Of The Link",
        body: [
          "Changing the destination does not reset the link. Its slug, QR code and click history stay the same, so analytics continue as one record. If you need to separate figures before and after a change, note the date and use a custom date range, or create a new slug.",
          "Destination management sits alongside PRL.gg's other controls. If a link should stop working instead of moving, let it expire, extend or reactivate it later, or switch it off instantly.",
        ],
        note: "For example, a theatre might point PRL.gg/whats-on at the current season's programme and update it each season, so posters around town never go out of date.",
      },
      {
        heading: "Worked Example: A Restaurant Menu",
        body: [
          "Illustrative example: a restaurant prints PRL.gg/menu on table cards, window stickers and takeaway bags, with the QR code beside it. The menu is a PDF that changes every few weeks. Each time, the manager uploads the new file and updates the link's destination.",
          "Nothing printed changes. When the restaurant later moves its menu to a web page, the same update points every card, sticker and bag at the page. The History shows each version and who changed it, and the analytics continue as one record across all of them.",
        ],
      },
      {
        heading: "Checklist For A Destination Change",
        body: ["Run through this whenever you update where a link goes:"],
        bullets: [
          "Is the new page live, public and the right version?",
          "Does Test destination show the expected page name?",
          "Have the UTM tags been carried across, if you need them?",
          "Do the slug's words still describe what people will see?",
          "Have you noted the date, if you want to compare figures before and after?",
        ],
      },
      {
        heading: "Common Mistakes And How To Avoid Them",
        body: [
          "The most frequent is pointing a link at a page that is not live yet, which sends visitors to an error until it is published. Update at the moment the page goes live instead. Another is dropping UTM tags during the change, so traffic suddenly looks untagged. A third is changing the destination to something the slug no longer describes, such as pointing /menu at a booking form. If the purpose has changed, create a new link with a fitting slug and retire the old one deliberately.",
        ],
      },
      {
        heading: "What To Watch After A Change",
        body: [
          "In the hours after a destination change, open the link from a phone and check that clicks continue to arrive in the timeline. Over the following days, compare clicks and unique visitors with the same span before the change, using a custom date range, to see whether the new page holds attention as well as the old one. Keep an eye on link health, since a new destination can break just as an old one can. If several people manage the link, the History is the place to confirm the change was made once, correctly, and by the right person.",
        ],
      },
    ],
    faqs: [
      { q: "Can I Change Many Destinations At Once?", a: "Yes. You can edit a whole group of links at once from the Links list, changing shared details for all of them." },
      { q: "Do I Need A New QR Code After Changing The Destination?", a: "No. The QR code encodes the short link, so it follows the new destination with no reprint." },
      { q: "Will The Link's Click History Be Lost?", a: "No. The link's analytics continue as one record after the destination changes." },
      { q: "Can I See What A Link Used To Point To?", a: "Yes. Every link has a History showing what changed, who changed it and when." },
      { q: "Can I Change The Slug As Well?", a: "Changing the slug is not documented. Changing the destination is, and it is the change that keeps shared links working." },
      { q: "Who Can Change Destinations?", a: "That depends on roles. Owners decide who can create, edit, disable or view links." },
    ],
    related: ["destinations/change-destination-url", "guides/change-a-link-destination", "qr-codes/editable-qr-destinations", "platform/link-history", "destinations/fix-a-wrong-link"],
    status: "verified",
  },
  {
    slug: "slugs/what-is-a-url-slug",
    category: "slugs-destinations",
    template: "resource",
    title: "What Is A URL Slug?",
    seoTitle: "What Is A URL Slug? Meaning In Short Links",
    description: "A URL slug is the readable part at the end of an address. Learn what slugs mean on websites and in short links, with examples of good and poor slugs on PRL.gg.",
    eyebrow: "Definition",
    intro: "A slug is the readable label at the end of a web address. In a short link such as PRL.gg/summer, the slug is 'summer': the part you choose, and the part people remember.",
    audience: "People new to link management, and anyone asked to 'choose a slug' for the first time.",
    intent: "informational",
    capabilities: ["custom-slugs", "multi-slugs", "shortening"],
    sections: [
      {
        heading: "Where The Word Comes From",
        body: [
          "The term comes from newspaper publishing, where a slug was a short working name for a story as it moved through production. Websites borrowed it for the human-readable part of a page address, such as /about-us or /winter-coats. As general web knowledge, a good website slug describes the page in a few words.",
        ],
      },
      {
        heading: "Slugs In Short Links",
        body: [
          "In a short link, the slug does a slightly different job. It does not describe where a page sits on a site; it labels a redirect. PRL.gg/proposal is not a page on PRL.gg; it is an instruction to send the visitor to a proposal stored somewhere else.",
          "That makes the short-link slug unusually free. It can be the name of a campaign, a product, a person or an action, regardless of how long or awkward the destination URL is. The destination may be a deep page on another site, a shared file or a form, and the slug can still be a single plain word.",
        ],
      },
      {
        heading: "Good And Poor Slugs",
        body: ["A few illustrative examples, using PRL.gg-style links:"],
        bullets: [
          "PRL.gg/menu: clear, short and easy to type from a table card.",
          "PRL.gg/summer-ig: names the campaign and the channel for reporting.",
          "PRL.gg/q3-cmp-v2-final: meaningful only to the person who created it.",
          "PRL.gg/xK7p9Qa: short, but tells the reader nothing at all.",
        ],
      },
      {
        heading: "One Destination, Several Slugs",
        body: [
          "Because a slug is just a label for a redirect, one destination can have several of them. PRL.gg lets many slugs point at the same page, so each channel or audience gets its own wording and its own click count. For example, a charity might use /donate on its website footer and /donate-radio when mentioning it on air.",
          "On PRL.gg you choose each slug yourself, when creating the link, right after pasting the destination. When links are created through Bulk Upload, the slug comes from the spreadsheet row instead.",
        ],
      },
      {
        heading: "Website Slugs And Short-Link Slugs Compared",
        body: ["The same word covers two related ideas. The differences matter when you choose one:"],
        bullets: [
          "A website slug usually reflects the page title; a short-link slug can be any words you choose.",
          "A website slug is tied to one page; a short-link slug can be pointed at a new destination.",
          "A website slug sits at the end of a longer path; a short-link slug follows the domain directly.",
          "A website slug is mainly for the site's structure; a short-link slug is mainly for the person reading it.",
        ],
      },
      {
        heading: "Worked Example: Anatomy Of A Short Link",
        body: [
          "Illustrative example: in PRL.gg/spring-menu-ig, 'PRL.gg' is the domain that receives the request, and 'spring-menu-ig' is the slug. Within the slug, 'spring-menu' tells the reader what they will see, and '-ig' tells your team the link was made for Instagram. Behind it sits the destination, perhaps a long menu address carrying utm_source=instagram. The reader sees only the first two parts; your reports draw on all three.",
        ],
      },
      {
        heading: "What A Slug Cannot Do",
        body: [
          "A slug is a label, not a guarantee. It cannot make an unsafe page safe, and it cannot keep a page from moving. Nor does it hide anything from someone determined to see the destination, since visitors arrive there anyway. Its job is to be understood by people and recognised by your team. The rest of the link's behaviour, including where it goes and who can reach it, is set separately on PRL.gg.",
        ],
      },
      {
        heading: "Choosing Your First Slug",
        body: [
          "If you are creating your first short link, start with something you share often and name it with one plain word that describes it, such as /menu, /book or /portfolio. Test the destination, save the link, and share it in one place. After a week, look at its clicks. The experience of seeing a readable slug in the Links list beside its figures explains the idea of slugs better than any definition.",
        ],
      },
    ],
    faqs: [
      { q: "Can Two Links Have The Same Slug?", a: "No two short links can share the exact same address, because the slug is what identifies the link. Several different slugs can, however, point at the same destination." },
      { q: "Is A Slug The Same As A URL?", a: "No. The slug is only the last part. The full short link is the domain plus the slug, such as PRL.gg/summer." },
      { q: "Is A Slug Sometimes Called Something Else?", a: "Yes. People also call it the back-half, path or alias of a short link." },
      { q: "Does The Slug Affect Where The Link Goes?", a: "Not by itself. The destination is set separately, and on PRL.gg it can be changed while the slug stays the same." },
      { q: "Which Characters Can A PRL.gg Slug Use?", a: "PRL.gg has not published its rules. Plain lower-case words and hyphens are the safest choice." },
      { q: "Do Slugs Matter For People Who Never See Them?", a: "Yes. Even when a link sits behind button text, your team still sees the slug in the Links list and in reports, so a clear one saves time when you are reviewing performance." },
    ],
    related: ["product/custom-slugs", "slugs/how-to-choose-a-good-slug", "url-shortening/random-vs-custom-short-links", "resources/glossary", "url-shortening/what-is-a-url-shortener"],
    status: "verified",
  },
  {
    slug: "slugs/how-to-choose-a-good-slug",
    category: "slugs-destinations",
    template: "topic",
    title: "How To Choose A Good Slug",
    seoTitle: "How To Choose A Good Slug For A Short Link",
    description: "Criteria for slugs that stay readable and useful: clear words, the right length, durability over time, and when to add a channel or audience marker.",
    eyebrow: "Slug Criteria",
    intro: "A good slug is read once by a stranger and many times by your team. It should make sense to both, survive being typed from print, and still be accurate months later.",
    audience: "Anyone choosing slugs for links that will be shared publicly or managed over time.",
    intent: "informational",
    capabilities: ["custom-slugs", "multi-slugs", "destination-edit", "link-dashboard"],
    sections: [
      {
        heading: "Five Criteria",
        body: ["Before saving a slug, check it against these:"],
        bullets: [
          "Clear: a stranger can guess what it opens.",
          "Short: one to three words, so it fits anywhere and types quickly.",
          "Typeable: real words, lower case, no lookalike characters.",
          "Durable: still accurate if the destination changes next month.",
          "Distinct: not easily confused with another slug your team uses.",
        ],
      },
      {
        heading: "Durability Is The One People Forget",
        body: [
          "Because PRL.gg lets you change a destination without changing the link, a slug may outlive several destinations. A slug like /offer can carry this month's promotion and next month's. A slug like /20-percent-march becomes misleading the moment the offer changes.",
          "Ask yourself: if I reused this link in six months, would the words still be true? If not, either choose more general words or accept that the link will be retired when the campaign ends.",
        ],
        note: "PRL.gg has not documented whether a slug can be renamed after creation, so durability is worth deciding up front.",
      },
      {
        heading: "When To Add A Marker",
        body: [
          "Sometimes the reader-friendly word is not enough for your reporting. Adding a short suffix gives each channel or audience its own link while keeping the core word readable. PRL.gg's own example is /summer-ig, /summer-mail, /summer-wa and /summer-qr, all pointing to the same page.",
          "Keep markers short and consistent. If Instagram is -ig on one campaign, it should be -ig on every campaign.",
        ],
      },
      {
        heading: "Worked Example",
        body: [
          "For example, a bookshop promoting a reading festival might consider several slugs. /festival is clear but may clash with other events. /readfest-2026 is distinctive but dated. /readfest is short, distinctive and reusable next year. For the printed programme, /readfest-print gives the shop separate figures for paper.",
          "Before committing, read the shortlisted slug to a colleague once and ask them to type it. If they hesitate or get it wrong, simplify it before you publish.",
        ],
      },
      {
        heading: "A Step-By-Step Method",
        body: ["When a slug matters, a short routine produces better results than the first idea that comes to mind:"],
        steps: [
          { title: "Write Down The Reader's Question", body: "What would someone want to know before tapping? Usually 'what is this?' or 'what will it let me do?'" },
          { title: "List Three Candidates", body: "One plain noun, one action word and one with your brand." },
          { title: "Apply The Five Criteria", body: "Strike out any that fail on clarity, length, typing, durability or distinctness." },
          { title: "Search Your Links List", body: "Check that nothing similar already exists that could cause confusion." },
          { title: "Test It On A Person", body: "Say it once and ask them to type it." },
        ],
      },
      {
        heading: "Common Mistakes",
        body: [
          "The usual faults are clever spellings that people type the obvious way, abbreviations that mean something only to the creator, and hyphenated phrases where one word would do. Another is choosing a slug for this month's destination when the link will be printed for a year. If a slug fails the 'six months from now' question, either broaden the words or plan for the link's retirement from the start.",
        ],
      },
      {
        heading: "Decision Guide: Specific Or General?",
        body: ["Specific slugs, such as /readfest-tickets, are clearer for a one-off. General slugs, such as /tickets, can carry many events over time. As a rough guide:"],
        bullets: [
          "Choose specific when the link is for one campaign that will end.",
          "Choose general when the link will be printed, kept in a bio or reused.",
          "Combine them when you need both: a general link for long-life placements and a specific one for the campaign's own posts.",
        ],
      },
      {
        heading: "How The Slug Affects What You Can Measure",
        body: [
          "A slug is also a reporting decision. One slug used everywhere gives you a single total. Separate slugs for each channel or placement give you separate counts, which the Links list shows side by side and a campaign can add together. Decide what you will want to know at the end of the campaign before you create the first link, because the slugs you choose now determine which questions your figures can answer later.",
        ],
      },
    ],
    faqs: [
      { q: "Should The Slug Include My Brand Name?", a: "When the link reaches people who may not know the sender, yes. A brand word helps them recognise you. For links shared only with people who already know you, the purpose alone is often enough." },
      { q: "Can I Use Numbers In A Slug?", a: "PRL.gg has not published slug character rules. As a general habit, avoid numbers where words will do, because they are easy to mishear and mistype." },
      { q: "How Long Should A Slug Be?", a: "Usually one to three short words. Shorter is better only while it stays clear." },
      { q: "Should I Use Hyphens?", a: "Hyphens make multi-word slugs readable. Avoid them when a single word will do." },
      { q: "Should A Slug Include A Date?", a: "Only if the link genuinely belongs to that date. Undated slugs can be reused by changing the destination." },
      { q: "What If The Slug I Want Is Taken?", a: "Add a short distinguishing word, such as your brand or the audience, rather than random numbers." },
      { q: "Should The Slug Match The Page Title?", a: "Not necessarily. The page title is written for people already on the page; the slug is written for people deciding whether to open it. A shorter, action-led word often works better." },
    ],
    related: ["slugs/slug-naming-conventions", "slugs/channel-specific-slugs", "url-shortening/memorable-links", "product/custom-slugs", "url-shortening/branded-short-links"],
    status: "verified",
  },
  {
    slug: "slugs/slug-naming-conventions",
    category: "slugs-destinations",
    template: "topic",
    title: "Slug Naming Conventions",
    seoTitle: "Slug Naming Conventions For Teams Sharing Links",
    description: "Agree a slug pattern your whole team follows, so links are predictable, searchable and easy to report on. Includes a sample convention you can adapt.",
    eyebrow: "Team Conventions",
    intro: "When one person creates links, their habits are the convention. When a team creates them, habits collide. A short written convention keeps slugs predictable, searchable and easy to report on.",
    audience: "Marketing teams, agencies and organisations where several people create links in a shared workspace.",
    intent: "informational",
    capabilities: ["custom-slugs", "link-dashboard", "team", "workspaces", "utm", "bulk"],
    sections: [
      {
        heading: "Why Teams Need A Convention",
        body: [
          "Without agreement, the same campaign produces /SummerSale, /summer-sale, /sale-summer and /ss24 from four different people. Each works, but together they make the Links list hard to search, reports hard to read, and duplicates easy to create by accident.",
          "PRL.gg's Links list shows who created and who last edited each link, and lets you filter by person and date. A convention makes those tools far more useful, because slugs follow a pattern you can search for.",
        ],
      },
      {
        heading: "A Sample Convention",
        body: ["Adapt this to your own needs; the value lies in agreeing one, not in this exact pattern:"],
        bullets: [
          "Order: subject first, then audience or channel. Example: /spring-menu-ig.",
          "Case: lower case only.",
          "Separators: hyphens between words, nothing else.",
          "Channel markers: a fixed list, such as ig, fb, li, wa, mail, sms, qr, print.",
          "Dates: only where the link genuinely belongs to a date.",
          "Client prefix for agencies: a short client code first, such as /acme-launch-li.",
        ],
      },
      {
        heading: "Aligning Slugs With UTM Tags",
        body: [
          "The channel marker in a slug and the utm_source on its destination describe the same thing, so keep them in step. If -wa means WhatsApp in the slug, utm_source should be whatsapp. PRL.gg's UTM library stores each place's usual source, medium and terms, which helps everyone tag in the same way. Its source check warns when a chosen Source does not match the URL.",
        ],
      },
      {
        heading: "Making It Stick",
        body: [
          "Write the convention down where the team will see it, keep it to one page, and include examples. Use roles to limit who creates links for important campaigns, and review the Links list now and then for slugs that drift. When creating many links through Bulk Upload, build the convention into the spreadsheet so every row follows it.",
          "For example, an agency might give each client a two-letter prefix and require every slug to start with it, so filtering a client's links becomes a simple search.",
        ],
      },
      {
        heading: "Rolling Out A Convention Step By Step",
        body: ["A convention only helps once people follow it. A light rollout:"],
        steps: [
          { title: "Review Current Slugs", body: "Look through the Links list and note the patterns people already use." },
          { title: "Draft One Page", body: "Write the pattern, the channel marker list and five good examples." },
          { title: "Align The UTM Library", body: "Make sure saved places use the same channel names as the markers." },
          { title: "Share And Agree", body: "Walk the team through it and adjust anything that does not fit real work." },
          { title: "Check After A Month", body: "Filter the Links list by date and spot slugs that drifted." },
        ],
      },
      {
        heading: "Worked Example: An Agency With Three Clients",
        body: [
          "Illustrative example: an agency manages links for a gym, a florist and a bakery. Its convention gives each a prefix: gy-, fl- and bk-. A florist's Mother's Day post on Instagram becomes /fl-mothers-day-ig, with utm_source=instagram from a saved place.",
          "When the florist asks for a report, an account manager searches 'fl-' and sees every relevant link at once. Bulk Upload files follow the same pattern, so links created in bulk sit neatly alongside those made by hand.",
        ],
      },
      {
        heading: "Mistakes That Sink A Convention",
        body: [
          "Conventions fail when they are too complicated to remember, when they live in a document nobody opens, or when they change every month. They also fail when exceptions pile up without anyone noticing. Keep the rules few, put examples first, and review the Links list now and then. Team activity shows who has been creating links recently, which helps you offer a friendly reminder to the right person rather than to everyone.",
        ],
      },
      {
        heading: "Measuring Whether The Convention Works",
        body: [
          "A convention earns its keep in reporting. Signs that it is working include finding a campaign's links with a single search, reading the Links list without opening links to understand them, and fewer issues raised about mismatched sources. Signs that it is not include near-duplicate slugs, links created outside the pattern, and campaign totals that need manual adding up. Review these signs every few months and adjust the convention if real work keeps bending it.",
        ],
      },
    ],
    faqs: [
      { q: "How Long Should A Convention Document Be?", a: "One page is usually enough: the pattern, the list of channel markers and a handful of examples. Longer documents tend not to be read." },
      { q: "Should Bulk Upload Files Follow The Convention Too?", a: "Yes. Slugs in a Bulk Upload file come from the spreadsheet, so build the convention into the file before uploading." },
      { q: "Does PRL.gg Enforce A Naming Convention?", a: "No convention enforcement is documented. The convention is an agreement within your team." },
      { q: "Should Channel Markers Go At The Start Or The End?", a: "Either works if everyone does the same. Putting the subject first keeps related links together when sorted." },
      { q: "How Do Agencies Keep Clients' Links Apart?", a: "A client prefix in the slug helps, alongside PRL.gg's workspaces and the Mine / Workspace switch." },
      { q: "What About Links Created Before The Convention?", a: "Leave working links alone. Apply the convention to new links and retire old ones as campaigns end." },
      { q: "Who Should Own The Convention?", a: "One person, usually whoever runs reporting, should own and update it. Others can suggest changes, but a single owner keeps it consistent." },
    ],
    related: ["slugs/how-to-choose-a-good-slug", "utm/utm-naming-conventions", "organization/naming-campaigns", "resources/link-hygiene-for-teams", "product/team-link-management"],
    status: "verified",
  },
  {
    slug: "slugs/multiple-slugs-one-destination",
    category: "slugs-destinations",
    template: "topic",
    title: "Multiple Slugs, One Destination",
    seoTitle: "Multiple Slugs Pointing To One Destination URL",
    description: "Point many PRL.gg slugs at the same destination so each channel, audience or placement gets its own trackable link, then read them separately or together.",
    eyebrow: "Many To One",
    intro: "A destination does not have to have just one short link. PRL.gg lets you point many different slugs at the same page, so every channel, audience or placement gets its own link and its own figures.",
    audience: "Marketers and teams who promote one page in several places and want to know which place works.",
    intent: "informational",
    capabilities: ["multi-slugs", "custom-slugs", "analytics", "campaigns", "utm", "create-link-steps"],
    sections: [
      {
        heading: "Why One Page Needs Several Links",
        body: [
          "If the same link appears on Instagram, in a newsletter, on WhatsApp and on a poster, its click total tells you how popular the page is, but not which placement earned those clicks. Referrer data helps, yet it is incomplete: messaging apps and printed material often arrive with no referrer at all.",
          "Separate slugs remove the guesswork. Each placement has its own link, so each one has its own count. Every PRL.gg short link also comes with its own QR code, so a printed code can be tracked apart from the same page's social links.",
        ],
      },
      {
        heading: "How It Looks In Practice",
        body: ["PRL.gg's own illustration uses a summer campaign with four slugs, all opening the same page:"],
        bullets: [
          "PRL.gg/summer-ig for Instagram.",
          "PRL.gg/summer-mail for the email newsletter.",
          "PRL.gg/summer-wa for WhatsApp.",
          "PRL.gg/summer-qr for printed QR codes.",
        ],
        note: "Each of these links reports separately, while the visitor experience is identical.",
      },
      {
        heading: "Creating The Set",
        body: [
          "You can create each link individually, or let PRL.gg build the set for you. On the UTM Tracking step of creating a link, switch to a link for each place, pick the places you need, and PRL.gg creates one link per place, each with matching UTM tags. For very large sets, Bulk Upload accepts a spreadsheet with one row per link.",
        ],
      },
      {
        heading: "Reading The Results Together",
        body: [
          "Separate links are only useful if you can also see the whole. Group the set into a PRL.gg campaign and you can read the campaign as one number, then open each link to compare channels. The dashboard and Analytics also show traffic sources, devices and countries across links.",
          "For example, a music venue promoting a gig might discover that its poster link outperformed every social channel, and shift budget towards print for the next show.",
        ],
      },
      {
        heading: "Deciding How Many Slugs You Need",
        body: ["More links mean more precise figures but more to manage. Decide with these questions:"],
        bullets: [
          "Will you act differently depending on which channel performs best? If not, one link may do.",
          "Is a placement large enough to be worth measuring on its own?",
          "Does a partner, affiliate or sponsor need their own count?",
          "Will print and digital versions appear side by side, so their separate figures matter?",
        ],
      },
      {
        heading: "Mistakes With Multi-Slug Sets",
        body: [
          "The commonest is updating one slug's destination and forgetting the others, so some channels lead to the new page and some to the old. Editing the group together from the Links list avoids that. Another is creating channel slugs but sharing the wrong one in a channel, which credits clicks to the wrong place. A third is leaving the set ungrouped, so the overall total has to be added up by hand instead of read from a campaign.",
        ],
      },
      {
        heading: "Worked Example: A Charity Appeal",
        body: [
          "Illustrative example: a charity runs a winter appeal with one donation page and five slugs: /winter-mail, /winter-fb, /winter-wa, /winter-qr and /winter-radio for a mention on local radio. All five are grouped in a 'Winter appeal' campaign. The campaign total gives the trustees one number to follow. The individual links show that the radio mention, though modest in clicks, brought visitors from a part of the county the charity rarely reaches, which shapes next year's plan.",
        ],
      },
      {
        heading: "Setting Up A Set Step By Step",
        body: ["For a typical campaign promoted in several places:"],
        steps: [
          { title: "Paste The Shared Destination", body: "Use Test destination to confirm the page name once, before the set is built." },
          { title: "Pick The Places", body: "On the UTM Tracking step, choose a link for each place and select the channels you will use." },
          { title: "Check The Slugs And Tags", body: "Make sure each slug's marker agrees with its utm_source." },
          { title: "Create And Group", body: "Save the set and add it to a campaign so the total and the parts are both visible." },
        ],
      },
    ],
    faqs: [
      { q: "Does Each Slug Get Its Own QR Code?", a: "Yes. Every PRL.gg short link comes with its own QR code, so a printed placement can have a code that reports separately from the others." },
      { q: "Can I Add A New Channel Slug Halfway Through A Campaign?", a: "Yes. Create the link and add it to the existing campaign; the campaign view includes it from then on." },
      { q: "Is There A Limit To How Many Slugs Can Share A Destination?", a: "PRL.gg has not published a limit. Its homepage describes this capability as 'Thousands of Slugs'." },
      { q: "Do Visitors Notice Which Slug They Used?", a: "No. Every slug opens the same destination, so the experience is the same." },
      { q: "If I Change The Destination, Do All Slugs Change?", a: "Each slug is its own link with its own destination. Update each one, or use the Links list to edit a group of links at once." },
      { q: "Can I See The Combined Total?", a: "Yes. Put the links into one campaign and read the campaign as one number." },
      { q: "Should Every Page Get Several Slugs?", a: "Only pages promoted in more than one place. A page shared in one channel needs one link." },
    ],
    related: ["slugs/channel-specific-slugs", "product/custom-slugs", "product/campaign-management", "utm/multi-channel-campaign-tracking", "organization/bulk-editing-links"],
    status: "verified",
  },
  {
    slug: "slugs/channel-specific-slugs",
    category: "slugs-destinations",
    template: "topic",
    title: "Channel-Specific Slugs",
    seoTitle: "Channel-Specific Slugs Such As /summer-ig And /summer-wa",
    description: "Name slugs per channel, such as /summer-ig and /summer-wa, to separate Instagram, WhatsApp, email and print traffic. Includes a suffix list and UTM advice.",
    eyebrow: "Per Channel",
    intro: "A channel-specific slug adds a short marker for where the link is shared: /summer-ig for Instagram, /summer-wa for WhatsApp. It is the simplest way to see exactly which channel sent each visit.",
    audience: "Social media managers, email marketers and small businesses posting across several channels.",
    intent: "informational",
    capabilities: ["multi-slugs", "custom-slugs", "utm", "issues", "sharing", "analytics"],
    sections: [
      {
        heading: "Choosing Channel Markers",
        body: ["Pick short, obvious markers and use them every time. An illustrative set:"],
        bullets: [
          "-ig for Instagram, -fb for Facebook, -li for LinkedIn.",
          "-wa for WhatsApp, -sms for text messages.",
          "-mail for email newsletters.",
          "-qr for printed QR codes, -print for typed links on paper.",
          "-bio for a profile bio link that stays in place for months.",
        ],
        note: "These are suggestions, not PRL.gg rules. What matters is that your team uses one set consistently.",
      },
      {
        heading: "Matching The Slug To The UTM Source",
        body: [
          "A channel slug and its UTM tags should agree. If the slug ends -wa, utm_source on the destination should be whatsapp. PRL.gg's source check helps here: if the chosen Source does not match the URL, for example the URL says utm_source=whatsapp but you chose Facebook, PRL.gg warns before saving and offers one-click fixes or 'Keep as it is'.",
          "Saved places in the UTM library hold each channel's usual medium, spots and terms, so the tags behind /summer-ig look the same as the tags behind /autumn-ig.",
        ],
      },
      {
        heading: "When Links Wander Between Channels",
        body: [
          "People forward links. A slug created for Instagram may be pasted into a LinkedIn message by a follower. PRL.gg watches for this: when clicks mostly come from a different site than the link's Source, it raises an issue on the Issues page and in the Links list, with 'Create a … link' to make a dedicated link for the new channel, or 'This is expected' to dismiss it.",
        ],
      },
      {
        heading: "An Everyday Example",
        body: [
          "For example, a café announcing a new brunch menu might share /brunch-ig in an Instagram story, /brunch-wa in its WhatsApp customer group and /brunch-qr on a table card. A week later the café can see that WhatsApp drove most visits, while the table card mostly reached people already sitting inside, and plan the next announcement accordingly.",
          "Sharing each link to the right place is quick, because PRL.gg can copy or share a link in one tap to WhatsApp, Facebook, Instagram, LinkedIn, email and SMS.",
        ],
      },
      {
        heading: "Setting Up Channel Slugs For A Campaign",
        body: ["A dependable routine for each new campaign:"],
        steps: [
          { title: "Choose The Core Word", body: "Pick the readable part first, such as brunch or open-day." },
          { title: "List The Channels You Will Really Use", body: "Only those you plan to post in this time." },
          { title: "Create A Link For Each Place", body: "Use the UTM Tracking step to generate the set with matching tags." },
          { title: "Group Them", body: "Add the links to one campaign so the total is easy to read." },
        ],
      },
      {
        heading: "Mistakes That Blur Channel Figures",
        body: ["Channel slugs only help if the right link reaches the right place. Watch for:"],
        bullets: [
          "Copying the Instagram link into an email because it was the last one on the clipboard.",
          "Using -fb on one campaign and -facebook on another.",
          "Letting a channel marker and its utm_source disagree.",
          "Dismissing every mismatch issue without checking whether a new audience has appeared.",
        ],
      },
      {
        heading: "What To Compare Afterwards",
        body: [
          "Start with clicks and unique visitors per channel link, then look beneath the totals. Devices show whether a channel's audience is mainly on phones. Countries show whether a channel reaches beyond your home market. The click timeline shows how quickly each channel responds and how long the interest lasts. A channel with fewer clicks but a longer tail may be worth more than its total suggests.",
        ],
      },
      {
        heading: "When Not To Use Channel Slugs",
        body: [
          "Channel slugs are not always worth it. A link shared in only one place gains nothing from a marker. A long-lived bio or print link may be better as a clean, single word that people remember. And if you will not act on per-channel figures, the extra links simply add rows to manage. Use channel slugs where the comparison will change a decision, such as where to spend time or budget next.",
        ],
      },
    ],
    faqs: [
      { q: "Can I Use Channel Slugs For Partners As Well As Platforms?", a: "Yes. The same idea works for partners, such as a slug per newsletter that features you. For partners who earn commission, also credit the link to a referrer or affiliate." },
      { q: "Do I Need Channel Slugs If I Already Use UTM Tags?", a: "Not strictly, but they help. The slug makes the channel visible in PRL.gg's Links list at a glance, and it keeps links distinct when they are shared side by side." },
      { q: "Do Channel Markers Confuse Readers?", a: "Rarely. A short suffix after a readable word is easy to ignore, and it helps your reporting a great deal." },
      { q: "Is A Channel Slug Enough Without UTM Tags?", a: "For PRL.gg's own figures, yes. Add UTM tags if you also want the visits labelled in your website analytics." },
      { q: "What If A Channel Link Is Shared Elsewhere?", a: "PRL.gg raises an issue when clicks mostly come from a different site than the tagged Source, so you can respond." },
      { q: "Should I Create A Channel Link Before I Know I Will Use That Channel?", a: "No. Create links for channels you actually plan to use; extra unused links just clutter the list." },
      { q: "Can I Create All Channel Slugs In One Go?", a: "Yes. Choose a link for each place on the UTM Tracking step, or prepare them in a Bulk Upload file." },
    ],
    related: ["slugs/multiple-slugs-one-destination", "utm/source-check", "url-shortening/sharing-links-across-channels", "analytics/traffic-sources", "guides/fix-a-source-mismatch"],
    status: "verified",
  },
  {
    slug: "slugs/personal-name-slugs",
    category: "slugs-destinations",
    template: "topic",
    title: "Personal Name Slugs",
    seoTitle: "Personal Name Slugs Like PRL.gg/yourname",
    description: "Use your own name as a PRL.gg slug for a portfolio, profile or booking page, and keep it current by changing the destination as your work moves on.",
    eyebrow: "Your Name",
    intro: "A personal name slug, such as PRL.gg/yourname, turns your name into an address. It is easy to say when introducing yourself, easy to print on a card, and it can lead wherever represents you best at the time.",
    audience: "Freelancers, creators, consultants, job seekers and professionals building a personal presence.",
    intent: "informational",
    capabilities: ["custom-slugs", "destination-edit", "profiles", "qr", "analytics"],
    sections: [
      {
        heading: "Why Use Your Name",
        body: [
          "Your name is the one word everybody you meet already associates with you. Saying 'it's PRL.gg slash your name' at the end of a conversation needs no spelling and no explanation. It works on a business card, an email signature, a conference badge or a slide.",
        ],
      },
      {
        heading: "Where It Should Lead",
        body: ["A name slug is most useful when it points at something that summarises you. Common choices include:"],
        bullets: [
          "A PRL.gg profile page with your links, social icons and cover photo. Profiles offer Creator, Business, Personal and Event types.",
          "A portfolio or personal website.",
          "A booking or scheduling page, for consultants and coaches.",
          "A current project, for a limited period.",
        ],
        note: "Because you can change the destination at any time, the slug can follow your career without you reprinting anything.",
      },
      {
        heading: "Choosing The Exact Form",
        body: [
          "Full names are clearest but can be long; initials are short but hard to recognise. A common pattern is first and last name joined by a hyphen, or a professional name you already use elsewhere. Keep it lower case and avoid nicknames you might outgrow.",
          "For example, an illustrator called Maya Chen might choose PRL.gg/mayachen-art if the plain name is not available, which still reads clearly and adds what she does.",
        ],
      },
      {
        heading: "What PRL.gg Has Not Yet Published",
        body: [
          "Some questions about name slugs are not covered by PRL.gg's published material: how slug availability is decided, whether a slug can be reserved or renamed, and what happens to a slug if an account is closed. This page does not guess at those answers. If they matter to you, ask the PRL.gg team at https://prl.gg/book-a-call/ before printing your name slug widely.",
        ],
        note: "Awaiting client input: slug availability, reservation and renaming rules.",
      },
      {
        heading: "Setting Up A Name Link",
        body: ["A name link is worth a careful first setup, since it may be printed and spoken for years:"],
        steps: [
          { title: "Decide The Destination", body: "A profile page is often the most flexible, because you can add and remove links without changing the destination." },
          { title: "Choose The Form Of Your Name", body: "Try the plain version first, then a variant with what you do." },
          { title: "Test The Destination", body: "Check the page name and look at it on a phone." },
          { title: "Download The QR Code", body: "Keep the PNG and SVG ready for cards, slides and email signatures." },
        ],
      },
      {
        heading: "Mistakes To Avoid With Name Slugs",
        body: ["A few choices make a name link harder to use:"],
        bullets: [
          "Using a nickname that new contacts would not know.",
          "Adding a job title that will change, such as a role at a current employer.",
          "Pointing the link at a page that requires signing in.",
          "Creating the link in an employer's workspace when it is meant to be personal.",
        ],
      },
      {
        heading: "What To Measure On A Name Link",
        body: [
          "A name link tends to see small, steady traffic, with bursts after events, interviews or published work. The click timeline shows those bursts and helps you connect them to what caused them. Countries and devices show where your audience is and how they reach you. If the destination is a profile page, profile analytics add clicks per link and per social icon, which show what people actually look for when they look you up.",
        ],
      },
      {
        heading: "Worked Example: A Freelance Photographer",
        body: [
          "Illustrative example: a photographer called Sam Okafor creates PRL.gg/sam-okafor and points it at a PRL.gg profile page with his portfolio, booking form and social icons. He says the link at the end of client calls, prints it on cards and adds it to his email signature with the QR code. When he starts running workshops, he adds a workshop link to the profile page. The name link never changes, and profile analytics show that most visitors open the portfolio first.",
        ],
      },
    ],
    faqs: [
      { q: "Should I Put My Name Link In My Email Signature?", a: "It is a natural place for it. A readable name link in a signature is easy to recognise, and its analytics show how often people follow it from your messages." },
      { q: "Is A Name Slug Suitable For A Business Owner?", a: "Yes, especially when people know the owner by name. Some owners keep a name link for themselves and a brand link for the business, both pointing at suitable pages." },
      { q: "Can I Claim PRL.gg/myname?", a: "You choose a slug when creating a link. How availability is handled when a name is already taken has not been published." },
      { q: "What Should My Name Slug Point To?", a: "Usually a PRL.gg profile page, a portfolio or a booking page. You can change it later." },
      { q: "Can I See Who Visits My Name Link?", a: "PRL.gg reports clicks, unique visitors, countries, devices and browsers. Profile analytics add clicks per link and per social icon." },
      { q: "Does A Name Slug Come With A QR Code?", a: "Yes. Every PRL.gg short link comes with a QR code in PNG or SVG." },
      { q: "Can I Rename The Slug If I Change My Name?", a: "Renaming a slug is not documented. You could create a new slug and point the old one at the same page." },
    ],
    related: ["platform/profiles", "profiles/personal-profile-pages", "url-shortening/short-links-for-business-cards", "product/custom-slugs", "use-cases/creators"],
    status: "needs-client-input",
  },
  {
    slug: "destinations/change-destination-url",
    category: "slugs-destinations",
    template: "topic",
    title: "Change Destination URL",
    seoTitle: "Change A Short Link's Destination: What It Affects",
    description: "What changing a PRL.gg link's destination does and does not affect: the slug, QR code, analytics, UTM tags, protection and the History of the link.",
    eyebrow: "Destination Changes",
    intro: "Changing a link's destination is simple; knowing exactly what changes with it is what makes it safe. Here is what moves, what stays, and what to check before you save.",
    audience: "Anyone about to update a live link that people are already using.",
    intent: "informational",
    capabilities: ["destination-edit", "qr", "analytics", "link-history", "utm", "password", "create-link-steps"],
    sections: [
      {
        heading: "What Changes",
        body: [
          "Only the place visitors are sent. From the moment you save, anyone opening the short link, typing it from print or scanning its QR code arrives at the new destination. Nothing about the link people hold has to change, which is the whole point.",
          "Telling people about the change is usually unnecessary if the link's words still describe what it opens. If the new page is substantially different, a short note in your next message avoids surprises.",
        ],
      },
      {
        heading: "What Stays The Same",
        body: ["The rest of the link is unaffected by a destination change:"],
        bullets: [
          "The slug and the full short link, such as PRL.gg/offer.",
          "The QR code, because it encodes the short link rather than the destination.",
          "The link's analytics history, which continues as one record.",
          "Protection you have set, such as a password, expiry or click limit.",
          "The link's membership of any campaign.",
        ],
      },
      {
        heading: "What To Check Before Saving",
        body: [
          "UTM tags belong to the destination. If the old destination carried tags and you paste a plain new URL, visits will arrive untagged. Copy the tags across, or rebuild them, so reporting stays consistent.",
          "Confirm the new page is the right one. Test destination checks the page and shows its name. It also helps to open the short link yourself after saving, ideally on a phone.",
          "Consider your figures. Clicks before and after the change are counted together. If you need to compare them, note the date of the change and use a custom date range in analytics.",
        ],
      },
      {
        heading: "Keeping A Record",
        body: [
          "Every link has a History showing who changed what, when, and what it was before. That matters when several people manage links, and when someone later asks why a poster now opens a different page. If a change was a mistake, the previous destination is right there to restore.",
          "For example, a council events team might update PRL.gg/bin-collections when a new schedule is published, and later use the History to confirm exactly when residents started seeing it.",
        ],
      },
      {
        heading: "Changing A Destination Step By Step",
        body: ["The change itself takes a minute. A careful sequence:"],
        steps: [
          { title: "Find The Link", body: "Search the Links list by slug, or filter by person or date." },
          { title: "Copy The Old Destination's Tags", body: "Note any UTM parameters you want to keep." },
          { title: "Paste The New Destination", body: "Add the tags back, then use Test destination to confirm the page name." },
          { title: "Save And Open The Link", body: "Try it on a phone and scan the QR code if one is printed." },
          { title: "Note The Date", body: "Useful later when comparing figures before and after." },
        ],
      },
      {
        heading: "When A New Link Is The Better Choice",
        body: [
          "A destination change is right when the link's purpose stays the same and only the page differs. It is the wrong tool when the purpose changes, for example turning /menu into a job advert, because the people holding the link expect the old purpose. It is also worth a new link when you need completely separate figures, such as for a paid campaign. In those cases, create a fresh link and decide whether the old one should expire, be switched off or point at a general page.",
        ],
      },
      {
        heading: "Worked Example: A Form That Changes Tools",
        body: [
          "Illustrative example: a volunteer group collects sign-ups through PRL.gg/volunteer, pointing at a form in one tool. The group moves to a new form tool mid-year. On the day the new form opens, a coordinator updates the destination, checks the page name, and opens the link on a phone. Posters, social posts and the email footer all lead to the new form from that moment, and the old form can be closed.",
        ],
      },
      {
        heading: "Common Mistakes To Avoid",
        body: ["Destination changes go wrong in predictable ways:"],
        bullets: [
          "Saving before the new page is published, so visitors meet an error in the gap.",
          "Pasting the new address without the tags the old one carried.",
          "Changing one link in a multi-channel set and forgetting the others.",
          "Making the change without telling colleagues who answer questions about the link.",
        ],
      },
    ],
    faqs: [
      { q: "Does Changing The Destination Affect A Password On The Link?", a: "No. Protection such as a password, expiry or click limit stays in place. Visitors still meet the same rules before reaching the new page." },
      { q: "Who Can Change A Link's Destination?", a: "That depends on roles in your workspace. Owners decide who can create, edit, disable or view links, and the History shows who made each change." },
      { q: "Will People Who Already Have The Link See The New Page?", a: "Yes. Everyone opening the short link after you save goes to the new destination." },
      { q: "Do I Need To Download The QR Code Again?", a: "No. The QR code encodes the short link, so it follows the new destination." },
      { q: "Will My Click Count Reset?", a: "No. The link's analytics continue as one record." },
      { q: "What Happens To My UTM Tags?", a: "They are part of the destination. Include them in the new destination if you want visits tagged the same way." },
      { q: "Can I Undo A Destination Change?", a: "The link's History shows the previous destination, so you can set it back." },
    ],
    related: ["product/destination-management", "guides/change-a-link-destination", "platform/link-history", "destinations/fix-a-wrong-link", "analytics/custom-date-ranges"],
    status: "verified",
  },
  {
    slug: "destinations/fix-a-wrong-link",
    category: "slugs-destinations",
    template: "topic",
    title: "Fix A Wrong Link",
    seoTitle: "Fix A Short Link You Already Shared With The Wrong URL",
    description: "Sent a link to the wrong page, or one that has gone out of date? Here is how to recover calmly with PRL.gg, without sending a correction to everyone.",
    eyebrow: "Recovery",
    intro: "Everyone eventually sends a link to the wrong page: a draft instead of the final version, last year's price list, a typo in the address. If the link was a PRL.gg link, the fix does not involve another email to everyone.",
    audience: "Anyone who has just realised a shared link opens the wrong thing.",
    intent: "informational",
    capabilities: ["destination-edit", "create-link-steps", "link-history", "disable", "issues", "analytics"],
    sections: [
      {
        heading: "First, Stay Calm And Check",
        body: [
          "Open the short link yourself, ideally on a phone, and note exactly what is wrong. Is the page wrong, or is it the right page with a problem on it? Is it broken for everyone or only for some visitors? A redirect can fix the first; only the destination site can fix the second.",
        ],
      },
      {
        heading: "Fixing It In PRL.gg",
        body: ["If the destination is wrong, correct it on the link:"],
        steps: [
          { title: "Find The Link", body: "Search or filter the Links list by slug, person or date." },
          { title: "Change The Destination", body: "Paste the correct URL. Keep any UTM tags the original carried." },
          { title: "Confirm The Page", body: "Use Test destination to check the page and its name." },
          { title: "Open The Short Link Again", body: "Check it on a phone, and scan the QR code if one was printed." },
        ],
      },
      {
        heading: "If There Is No Correct Page Yet",
        body: [
          "Sometimes the right destination does not exist yet: the final document is still being written, or the event page is not live. You have two sensible options. Point the link at a holding page that explains what is coming, or switch the link off until the right page is ready. PRL.gg lets you disable any link instantly and turn it back on later.",
        ],
      },
      {
        heading: "Afterwards",
        body: [
          "Look at the link's analytics to see how many people opened it before the fix. If the numbers are small, a correction message may be unnecessary. If they are large, a short note saying 'the link now opens the right page' is often enough, with no new link required.",
          "The link's History records the change, which helps when explaining what happened. For example, a school office that sent PRL.gg/trip-form to last term's form might fix the destination within minutes, check the History, and simply let parents know the same link now works.",
        ],
      },
      {
        heading: "Deciding Whether To Tell People",
        body: ["Not every correction needs an announcement. A simple guide:"],
        bullets: [
          "Few clicks before the fix: correct it quietly; almost nobody saw the wrong page.",
          "Many clicks on a harmless wrong page: a brief note in your next message is enough.",
          "Wrong page showed incorrect prices, dates or private material: send a clear correction promptly.",
          "Wrong page was an error: usually no message is needed, since people will retry the same link.",
        ],
      },
      {
        heading: "Mistakes That Make A Fix Worse",
        body: [
          "Under pressure, people often create a brand-new link and resend it, which splits the clicks across two links and leaves the original still wrong for anyone who did not see the second message. Fix the original destination instead. Another mistake is rushing the correction and pasting a second wrong address; run Test destination before saving. A third is deleting the wrong page from the website before the link is updated, which turns a wrong page into an error page.",
        ],
      },
      {
        heading: "Preventing The Next One",
        body: [
          "Most wrong links come from copying the wrong browser tab or a draft address. Make Test destination part of every link you create, and in a team, ask a second person to open important links before a large send. Roles can limit who edits links for major campaigns, and the Logs page records actions with dates and a per-person timeline, which helps the team understand how a mistake happened without guesswork.",
        ],
      },
      {
        heading: "Worked Example: The Wrong Price List",
        body: [
          "Illustrative example: a wholesaler emails 600 trade customers PRL.gg/trade-prices, but the link points at last year's list. Within an hour a customer replies to point it out. The sales manager opens the link, pastes the current list's address, checks the page name and saves. The click timeline shows about forty opens before the fix. Because last year's prices were lower, the team sends a short correction to the list, and honours any orders already placed at the old prices.",
        ],
      },
    ],
    faqs: [
      { q: "Can I See Who Changed The Link And When?", a: "Yes. The link's History shows who changed what, when, and what it was before." },
      { q: "How Quickly Does A Fix Take Effect?", a: "From the moment you save, everyone opening the short link goes to the corrected destination." },
      { q: "Do I Need To Send Everyone A New Link?", a: "No. Change the destination of the PRL.gg link and the link already shared opens the correct page." },
      { q: "What If The Problem Is On The Destination Page Itself?", a: "PRL.gg can only change where the link goes. Problems on the page must be fixed on that website." },
      { q: "How Do I Find Out How Many People Saw The Wrong Page?", a: "Check the link's clicks and click timeline for the period before you changed it." },
      { q: "Can I Stop The Link Working While I Sort It Out?", a: "Yes. Disable it instantly and turn it back on when the right destination is ready." },
      { q: "What If The Link Was Not A PRL.gg Link?", a: "Then the address cannot be changed after sending. For future links, create them in PRL.gg so they stay correctable." },
    ],
    related: ["destinations/change-destination-url", "guides/change-a-link-destination", "security/disabling-links", "platform/links-list", "destinations/test-destination"],
    status: "verified",
  },
  {
    slug: "destinations/moved-pages-and-site-changes",
    category: "slugs-destinations",
    template: "topic",
    title: "Moved Pages And Site Changes",
    seoTitle: "Keep Shared Links Working Through Site Changes",
    description: "Website redesigns and platform moves break shared links. Plan PRL.gg destination updates around a site change so print, posts and QR codes keep working.",
    eyebrow: "Site Changes",
    intro: "Website redesigns, new shop platforms and restructured help centres all change page addresses. Every link already shared to those addresses breaks at once, unless the links are ones you can redirect.",
    audience: "Marketing, web and operations teams planning or recovering from a website change.",
    intent: "informational",
    capabilities: ["destination-edit", "link-dashboard", "issues", "bulk", "link-history", "qr"],
    sections: [
      {
        heading: "Why Site Changes Break So Much",
        body: [
          "A site change rarely breaks your own navigation, because the new site is built with new links. It breaks everything outside: links in old emails, social posts, partner sites, PDFs, printed leaflets and QR codes on packaging. Those copies cannot be edited, and you may not even know where they all are.",
          "As general web practice, site owners add server redirects from old addresses to new ones. That helps, but it is easy to miss pages, and the old redirects themselves need maintaining.",
        ],
      },
      {
        heading: "Where PRL.gg Links Help",
        body: [
          "Any address you shared as a PRL.gg link is easy to fix: change its destination to the new page and every copy follows, including printed QR codes. The more of your outward-facing links are PRL.gg links, the smaller the clean-up after a site change.",
        ],
      },
      {
        heading: "A Site-Change Plan For Your Links",
        body: ["Work through your links in the weeks around the change:"],
        steps: [
          { title: "Export Your Links", body: "From the Links list you can download your links, and more than 50 links download as a ready Bulk Upload file." },
          { title: "Map Old Pages To New", body: "Next to each destination, note its new address on the redesigned site." },
          { title: "Update On Launch Day", body: "Change destinations as the new pages go live, or edit groups of links at once from the Links list." },
          { title: "Watch Link Health", body: "PRL.gg scans links and shows them as working, broken or with warnings, which catches anything missed." },
        ],
      },
      {
        heading: "Learning From The Last Move",
        body: [
          "After a site change, look at the History of the links you updated and at their analytics. Links with steady clicks long after a campaign ended are your evergreen addresses; they deserve the most care next time.",
          "For example, an online retailer moving to a new shop platform might find that a QR code on its packaging, PRL.gg/care-guide, still receives regular scans years after printing, and make sure it is the first link updated on launch day.",
        ],
      },
      {
        heading: "Worked Example: A Help Centre Migration",
        body: [
          "Illustrative example: a software company moves its help centre to a new platform, changing every article address. Its support team has 40 PRL.gg links in saved replies and onboarding emails. Two weeks before launch, the team downloads the list and adds a 'new address' column beside each destination.",
          "On launch morning, they update destinations as each section goes live, editing related links together from the Links list. By the afternoon, the health scan shows every link as working, and old replies in customers' inboxes lead to the new articles.",
        ],
      },
      {
        heading: "Common Mistakes During A Site Change",
        body: ["These are the usual reasons links still break after a carefully planned move:"],
        bullets: [
          "Only updating links that belong to current campaigns, forgetting older ones in print.",
          "Updating destinations before the new pages exist.",
          "Dropping UTM tags while pasting new addresses.",
          "Assuming the new site's redirects cover everything, without checking.",
          "Not telling colleagues, who carry on creating links to old addresses.",
        ],
      },
      {
        heading: "Who Should Be Involved",
        body: [
          "A site change touches several teams. The web team knows which addresses are changing and when. Marketing and support know which links are in circulation. Whoever owns the PRL.gg workspace can assign roles so the right people can edit the relevant links. Agree who updates what on launch day, and use the link History afterwards to confirm every change was made and by whom.",
        ],
      },
      {
        heading: "What To Measure After The Move",
        body: [
          "In the first days after launch, watch the health scan for broken links and the 'At a glance' row for links that suddenly stop receiving clicks. Compare the weeks after the move with the weeks before on the Performance chart: a fall in a link's clicks may mean visitors are struggling with the new page rather than the link. Keep the mapping spreadsheet; it is the easiest starting point for the next site change.",
        ],
      },
    ],
    faqs: [
      { q: "Can I Download My Links To Plan The Move?", a: "Yes. You can download links from the Links list, and more than 50 links download as a ready Bulk Upload file, which makes a useful planning sheet." },
      { q: "Should I Keep The Old Site's Pages Until Links Are Updated?", a: "Ideally, yes. Keep old pages or server redirects in place until your PRL.gg links have been switched, so nobody hits an error in between." },
      { q: "Do I Still Need Server Redirects If I Use PRL.gg Links?", a: "For addresses shared directly, yes. PRL.gg can only redirect its own short links, so server redirects still matter for other copies." },
      { q: "Can I Update Many Destinations At Once?", a: "You can edit a group of links at once from the Links list, or prepare changes in a spreadsheet." },
      { q: "How Do I Spot Links I Forgot To Update?", a: "PRL.gg's link health scan marks links as working, broken or with warnings." },
      { q: "Will Printed QR Codes Survive The Site Change?", a: "Yes, if they are PRL.gg codes. Update the link's destination and the printed codes follow." },
      { q: "When Should I Update The Links?", a: "As each new page goes live. Updating too early sends people to pages that do not exist yet." },
    ],
    related: ["destinations/avoiding-dead-links", "platform/link-health", "organization/exporting-links", "resources/link-rot", "organization/bulk-editing-links"],
    status: "verified",
  },
  {
    slug: "destinations/test-destination",
    category: "slugs-destinations",
    template: "topic",
    title: "Test Destination",
    seoTitle: "Test Destination: Check The Page Before You Save",
    description: "PRL.gg's Test destination checks the page behind a link and shows its name before you save, so typos and wrong pages are caught before anyone clicks.",
    eyebrow: "Pre-Flight Check",
    intro: "Most broken links are broken from the start: a typo, a draft URL, the wrong tab copied. PRL.gg's Test destination checks the page and shows its name while you create the link, before anyone else sees it.",
    audience: "Anyone creating links, especially in a hurry or from a phone.",
    intent: "informational",
    capabilities: ["create-link-steps", "issues", "destination-edit", "shortening"],
    sections: [
      {
        heading: "What Test Destination Does",
        body: [
          "When you paste a destination on the Link step of creating a PRL.gg link, Test destination checks the page and shows its name. Seeing the name is the useful part. A URL is hard to proofread, but a page name such as 'Summer Menu' or 'Page not found' tells you immediately whether you have the right page.",
        ],
      },
      {
        heading: "Mistakes It Helps Catch",
        body: ["A quick look at the page name catches several common errors:"],
        bullets: [
          "A typo that leads to an error page.",
          "The wrong page copied from a neighbouring browser tab.",
          "A preview or draft address instead of the published one.",
          "An old version of a page that has since been replaced.",
          "A page that requires signing in, which most visitors will not be able to see.",
        ],
      },
      {
        heading: "What It Does Not Check",
        body: [
          "Test destination confirms the page and its name. It does not proofread the page, test every device, or confirm that a form on the page works. For important campaigns, also open the finished short link yourself on a phone, and ask a colleague to try it.",
          "It is also a check at one moment. Pages can change or disappear after you save. PRL.gg scans links for health and shows whether each one is working, broken or has warnings, which covers the period after launch.",
        ],
        note: "Test destination is part of creating a link. Running the check takes a moment; skipping it can cost a whole campaign.",
      },
      {
        heading: "A Habit Worth Keeping",
        body: [
          "Make the check part of every link rather than only important ones. Small links are often the ones shared most casually and corrected least.",
          "For example, a recruiter creating PRL.gg/apply-designer might see the page name come back as an internal job draft, realise the public listing has a different address, and fix it before posting the role.",
        ],
      },
      {
        heading: "Using It Step By Step",
        body: ["A reliable way to work the check into link creation:"],
        steps: [
          { title: "Copy The Address From The Published Page", body: "Open the live page in your browser first, rather than copying from a draft or an email." },
          { title: "Paste It As The Destination", body: "On the Link step, paste the full address." },
          { title: "Read The Page Name", body: "Ask whether it matches what you expected, word for word." },
          { title: "Correct Or Continue", body: "If anything looks off, fix the address before choosing the slug and adding tags." },
        ],
      },
      {
        heading: "Worked Example: Two Similar Pages",
        body: [
          "Illustrative example: a university has two pages for an open day, one for undergraduates and one for postgraduates, with addresses that differ by a few characters. A staff member creating PRL.gg/open-day-ug pastes the wrong one. Test destination returns 'Postgraduate open day', and the mistake is fixed before the link reaches a single prospective student.",
        ],
      },
      {
        heading: "How It Fits With Other Checks",
        body: [
          "Test destination is the first of several safeguards. The source check warns if the chosen UTM Source does not match the URL. The Review step shows the whole link before it is created. After launch, the health scan watches for destinations that break, and the Issues page flags links whose clicks come from unexpected sites. Together they cover the moment of creation and the months that follow.",
        ],
      },
      {
        heading: "Reading The Page Name Well",
        body: [
          "The page name is only useful if you read it critically. Look for words such as 'draft', 'preview', 'sign in' or 'not found', which point to the wrong page. Check that the name includes the product, event or document you expect rather than only your organisation's name. If the name is generic, such as the site's home page title, the address may have been shortened or redirected by the site itself; open it in a browser to confirm where it really lands.",
        ],
      },
    ],
    faqs: [
      { q: "Can Test Destination Tell Me If A Page Is Slow?", a: "It is not described as a speed check. It checks the page and shows its name; open the page yourself on a phone to judge how quickly it loads." },
      { q: "Is Test Destination Needed When I Use Bulk Upload?", a: "Test destination is part of creating a single link. For bulk files, check destinations in the spreadsheet beforehand and review the upload's results and the link health scan afterwards." },
      { q: "Where Do I Find Test Destination?", a: "On the Link step when creating a link in PRL.gg, next to the destination you paste." },
      { q: "What Does It Show?", a: "It checks the page and shows its name, so you can confirm it is the page you meant." },
      { q: "Does It Check The Page Later On?", a: "Test destination runs while you create the link. Afterwards, PRL.gg's link health scan watches for broken links." },
      { q: "What If The Page Name Looks Wrong?", a: "Copy the correct address and paste it again before saving. If you have already shared the link, change its destination." },
      { q: "Does It Work For Pages Behind A Login?", a: "It checks the page you give it. If the name suggests a sign-in screen, consider whether your visitors can actually reach the content." },
    ],
    related: ["platform/create-link", "platform/link-health", "destinations/avoiding-dead-links", "guides/create-your-first-short-link", "destinations/fix-a-wrong-link"],
    status: "verified",
  },
  {
    slug: "destinations/evergreen-links",
    category: "slugs-destinations",
    template: "topic",
    title: "Evergreen Links",
    seoTitle: "Evergreen Links That Always Point To The Latest Version",
    description: "Create one PRL.gg link that always opens the latest version of something, such as a price list, menu, timetable or catalogue, and update it as versions change.",
    eyebrow: "Always Current",
    intro: "Some things you share are never finished: the menu, the price list, the timetable, the latest catalogue. An evergreen link is a single address that always opens the current version, however many versions there have been.",
    audience: "Businesses and teams who publish material that is regularly replaced with a newer version.",
    intent: "informational",
    capabilities: ["destination-edit", "custom-slugs", "qr", "link-history", "analytics", "notifications", "team", "link-dashboard"],
    sections: [
      {
        heading: "The Idea",
        body: [
          "Instead of sharing the address of this month's document, share a PRL.gg link whose slug names the thing, not the version: PRL.gg/price-list rather than PRL.gg/price-list-may. When a new version is published, change the link's destination. Everyone who saved, printed or bookmarked the link sees the new version next time.",
        ],
      },
      {
        heading: "Good Candidates For Evergreen Links",
        body: ["Look for material that is referenced often and replaced regularly:"],
        bullets: [
          "Menus, price lists and opening hours.",
          "Timetables, rotas and fixture lists.",
          "Product catalogues and brochures.",
          "Application forms that move between tools.",
          "'Latest' content, such as the newest episode, issue or video.",
        ],
      },
      {
        heading: "Naming And Printing",
        body: [
          "Evergreen slugs should avoid dates, version numbers and seasonal words, all of which go stale. A plain noun, such as menu, timetable or catalogue, usually works best. Because every PRL.gg link comes with a QR code, an evergreen link is especially valuable on printed items that stay up for a long time, such as a sign on a counter or a sticker on equipment.",
        ],
      },
      {
        heading: "Running An Evergreen Link Well",
        body: [
          "Decide who updates the link and when. In a team, roles decide who can edit links, and the Links list shows who created and last edited each one. A short routine, such as 'when the new price list is uploaded, update PRL.gg/price-list the same day', prevents the link from lagging behind. The link's History shows each update, which doubles as a record of when each version went live.",
          "Analytics on an evergreen link build up over a long time, so they show steady demand rather than campaign spikes. PRL.gg's daily notification, which summarises clicks across your links and names the busiest, can show when an evergreen link suddenly draws more attention than usual.",
          "For example, a sports club might keep PRL.gg/fixtures on every poster and team sheet, updating it each season while the address never changes.",
        ],
      },
      {
        heading: "Setting Up An Evergreen Link",
        body: ["Evergreen links reward a little planning at the start:"],
        steps: [
          { title: "Name The Thing, Not The Version", body: "Choose a plain noun such as /catalogue or /timetable." },
          { title: "Point It At The Current Version", body: "Test the destination and confirm the page name." },
          { title: "Write The Update Routine", body: "Note who updates it and what event triggers the update." },
          { title: "Place It Everywhere", body: "Print it, pin it and add it to signatures and templates, along with its QR code." },
        ],
      },
      {
        heading: "Mistakes That Turn Evergreen Links Stale",
        body: ["An evergreen link is only as current as its last update. Common failures:"],
        bullets: [
          "Nobody is responsible, so the link quietly keeps opening last year's version.",
          "A colleague creates a separate link for the new version instead of updating the existing one.",
          "The slug includes a season or year after all, so it looks dated even when current.",
          "An expiry is set by habit, switching off a link meant to last.",
        ],
      },
      {
        heading: "Worked Example: A School's Term Dates",
        body: [
          "Illustrative example: a primary school prints PRL.gg/term-dates in its prospectus, newsletter footer and on the noticeboard. Each summer the office manager uploads the new calendar and updates the destination. Parents who saved the link years ago still reach the right dates, and the click timeline shows a predictable rise before every term, which helps the office know when questions will peak.",
        ],
      },
      {
        heading: "Deciding Whether A Link Should Be Evergreen",
        body: ["Ask a few questions before committing a link to a long life:"],
        bullets: [
          "Will people need this kind of information again and again?",
          "Will the content be replaced by newer versions rather than simply removed?",
          "Will the link be printed, pinned or saved where it cannot easily be changed?",
          "Is there a person who can own the updates?",
        ],
        note: "If most answers are yes, make the link evergreen. If the content is a one-off, a link with an expiry date is usually the better fit.",
      },
    ],
    faqs: [
      { q: "Who Should Own An Evergreen Link?", a: "Whoever owns the content behind it, such as the person who publishes the menu or timetable. Give them the role needed to edit the link." },
      { q: "Should An Evergreen Link Have A Password?", a: "Usually not, since evergreen links tend to serve public reference material. Add one only if the content is meant for a limited group." },
      { q: "Can An Evergreen Link Be Part Of A Campaign?", a: "It can, but evergreen links usually sit outside campaigns because they serve an ongoing purpose. Keep campaign-specific links separate so campaign totals stay clean." },
      { q: "How Is An Evergreen Link Different From A Normal Link?", a: "Technically it is the same. The difference is intent: it is named and managed to outlive any single version." },
      { q: "Should Evergreen Links Ever Expire?", a: "Usually not. Retire one only when the thing it names no longer exists." },
      { q: "Can I See When Each Version Went Live?", a: "Yes. The link's History records each destination change and when it happened." },
      { q: "Is An Evergreen Link Suitable For Print?", a: "Yes. It is one of the best uses, because printed items stay up long after documents change." },
      { q: "What If I Need Figures Per Version?", a: "Use custom date ranges around each update, since clicks continue on the same link." },
    ],
    related: ["destinations/seasonal-destination-swaps", "product/destination-management", "url-shortening/short-links-in-social-bios", "qr-codes/editable-qr-destinations", "qr-codes/qr-codes-for-menus"],
    status: "verified",
  },
  {
    slug: "destinations/seasonal-destination-swaps",
    category: "slugs-destinations",
    template: "topic",
    title: "Seasonal Destination Swaps",
    seoTitle: "Seasonal Destination Swaps: Rotate One Link Through Offers",
    description: "Rotate one PRL.gg link through seasonal offers by swapping its destination on schedule, while keeping each season's results readable in your analytics.",
    eyebrow: "Rotation",
    intro: "Seasonal businesses run the same rhythm every year: spring offer, summer offer, autumn, winter. Rather than creating a new link each time, one link can rotate through the seasons, with its destination swapped as each one begins.",
    audience: "Retailers, hospitality, travel and other businesses with recurring seasonal promotions.",
    intent: "informational",
    capabilities: ["destination-edit", "custom-slugs", "analytics", "link-history", "expiry", "qr"],
    sections: [
      {
        heading: "Why Rotate Rather Than Replace",
        body: [
          "Customers learn where to find your offers. If PRL.gg/offers is on your shop window, your receipts and your bio, they will keep using it. Swapping its destination each season keeps all those placements current without reprinting the window sticker or editing the bio.",
        ],
      },
      {
        heading: "Planning The Calendar",
        body: ["A simple seasonal plan keeps swaps on time:"],
        steps: [
          { title: "List The Seasons", body: "Write down each promotion and the date it should start." },
          { title: "Prepare The Pages", body: "Make sure each season's landing page is ready before its start date." },
          { title: "Assign The Swap", body: "Name the person who updates the destination on each date." },
          { title: "Check After Each Swap", body: "Open the link and scan its QR code to confirm the new season is live." },
        ],
      },
      {
        heading: "Reading Each Season's Results",
        body: [
          "A rotating link collects clicks across every season in one record. To compare seasons, use custom date ranges in analytics around each swap date, or the Performance chart's comparison with the same months last year. The link's History tells you exactly when each destination change happened, which makes the date ranges precise.",
          "If you need fully separate figures for a particular season, you can also create a season-specific slug alongside the rotating one, such as /offers-winter, for use in that season's paid advertising.",
        ],
      },
      {
        heading: "Rotating Link Or Expiring Link?",
        body: [
          "Not every seasonal link should rotate. If a promotion is a one-off, such as a single event, a link with an expiry date that disables itself afterwards may be cleaner. Rotation suits recurring placements; expiry suits links that should simply stop.",
          "For example, a garden centre might keep PRL.gg/offers on its till receipts all year, rotating between bulbs, bedding plants, barbecues and Christmas trees, while giving its one-off summer fair a separate link that expires the day after.",
        ],
      },
      {
        heading: "Mistakes In Seasonal Rotation",
        body: ["Rotation is simple, which makes it easy to neglect. Watch for:"],
        bullets: [
          "Missing a swap date, so customers see last season's offer for days.",
          "Swapping before the new season's page is ready.",
          "Losing UTM tags in the swap, which breaks season-on-season comparisons.",
          "Using a slug that names one season, such as /summer-deals, for a year-round rotation.",
        ],
      },
      {
        heading: "Worked Example: A Holiday Cottage Business",
        body: [
          "Illustrative example: a cottage letting company keeps PRL.gg/availability on its brochures and booking emails. In winter it points at the spring calendar; in late spring, at summer weeks; in autumn, at Christmas breaks. A shared calendar names who swaps each date. After a year, the team compares each period with the same months the previous year on the Performance chart, and sees which season's swap drew the most interest.",
        ],
      },
      {
        heading: "How Rotation Connects To Other Features",
        body: [
          "A rotating link works with the rest of PRL.gg rather than replacing it. Its QR code stays the same through every season. Season-specific slugs for paid adverts can sit in their own campaigns, with a default coupon code where an offer uses one. The daily notification shows which links are busiest, which is an easy way to confirm that a new season's swap is attracting clicks. And the clicks heatmap can reveal whether seasonal shoppers behave differently by time of day.",
        ],
      },
      {
        heading: "Choosing A Slug That Rotates Well",
        body: [
          "A rotating link needs words that suit every season it will carry. General nouns such as /offers, /whats-new or /availability work all year. Avoid seasonal words, dates and product names that will only be true for part of the cycle. Test it by imagining the link on a poster in each season: if it reads naturally every time, it will rotate well.",
        ],
      },
    ],
    faqs: [
      { q: "Can A Rotating Link Carry A Coupon Code?", a: "Links can be credited to a coupon code, and a campaign can carry a default one. If each season uses a different code, update the link's crediting when you swap." },
      { q: "Can I Set The Link To Expire Between Seasons?", a: "You can set an expiry, but a rotating link usually works better pointed at a general page between seasons, so it never stops working on printed material." },
      { q: "Should Each Season Have Its Own QR Code?", a: "Not for a rotating link. One QR code follows every swap. Create a separate slug, with its own code, only when you need one season measured apart." },
      { q: "Does PRL.gg Swap Destinations Automatically On A Date?", a: "Automatic scheduled destination swaps are not documented. Plan to change the destination yourself on each date." },
      { q: "How Do I Compare This Summer With Last Summer?", a: "Use the Performance chart's comparison with the same months last year, or custom date ranges." },
      { q: "Will The QR Code On My Window Keep Working?", a: "Yes. It encodes the short link, so it follows each new destination." },
      { q: "What Should The Link Show Between Seasons?", a: "Point it at a general offers or shop page so it never leads to an expired promotion." },
      { q: "Can I See When Each Season's Swap Was Made?", a: "Yes. The link's History records each change and when it was made, and by whom, which helps when several people share the calendar." },
    ],
    related: ["destinations/evergreen-links", "analytics/period-comparison", "use-cases/product-promotions", "security/expiring-links-for-promotions", "industries/retail"],
    status: "verified",
  },
  {
    slug: "destinations/avoiding-dead-links",
    category: "slugs-destinations",
    template: "topic",
    title: "Avoiding Dead Links",
    seoTitle: "Avoiding Dead Links: Keep Shared Links Leading Somewhere",
    description: "Dead links lose visitors and trust. Prevent them with tested destinations, health checks, sensible retirement and links you can redirect when pages disappear.",
    eyebrow: "Link Health",
    intro: "A dead link leads nowhere: an error page, an expired offer, a deleted file. Each one costs a visitor and a little trust. Most can be prevented, and the rest can be caught and fixed quickly.",
    audience: "Anyone responsible for links that stay in circulation for months or years.",
    intent: "informational",
    capabilities: ["issues", "create-link-steps", "destination-edit", "expiry", "disable", "link-dashboard", "link-status"],
    sections: [
      {
        heading: "How Links Die",
        body: ["Links rarely fail on the day they are shared. They fail later, for ordinary reasons:"],
        bullets: [
          "The page is moved during a site change.",
          "The page or file is deleted when a campaign ends.",
          "A third-party tool hosting a form or document is replaced.",
          "Access permissions on a shared file change.",
          "The destination was wrong from the start and nobody noticed.",
        ],
      },
      {
        heading: "Prevention At Creation",
        body: [
          "The cheapest dead link to fix is the one that never goes out. Use Test destination when creating a PRL.gg link; it checks the page and shows its name. Prefer stable addresses, such as a main product page, over temporary ones, such as a cart or a search result.",
          "Think about the end of the link's life as you create it. If it is tied to a time-limited offer, set an expiry date so PRL.gg disables it once the date passes, rather than leaving it to open a page that has gone.",
        ],
      },
      {
        heading: "Detection After Launch",
        body: [
          "PRL.gg scans links for health and shows whether each one is working, broken or has warnings. The Links list's 'At a glance' row also highlights links ending soon and links with no clicks yet, which are good prompts for review. Link status shows each link as Active, Expired, Protected or Disabled.",
        ],
      },
      {
        heading: "Repair And Retirement",
        body: [
          "When a PRL.gg link is found broken, change its destination to the right page and every copy works again. When there is no right page any more, choose deliberately: point it at a sensible general page, or switch it off.",
          "For example, a training provider whose course has been withdrawn might point PRL.gg/first-aid-course at its full course list rather than leave it on a missing page, so people holding old leaflets still find something useful.",
        ],
        note: "A deliberate retirement is better than a silent failure. Visitors forgive 'this has moved' far more readily than an error page.",
      },
      {
        heading: "A Monthly Dead-Link Routine",
        body: ["A short, regular review catches most problems before visitors do:"],
        steps: [
          { title: "Check Link Health", body: "Look for links marked broken or with warnings, and fix those first." },
          { title: "Review Links Ending Soon", body: "Decide whether each should expire, be extended or be repointed." },
          { title: "Look At Links With No Clicks Yet", body: "A silent link may be broken in its placement, or simply unused." },
          { title: "Note Upcoming Site Changes", body: "Ask the web team which pages will move in the coming weeks." },
        ],
      },
      {
        heading: "Worked Example: A Supplier's File Moves",
        body: [
          "Illustrative example: a furniture shop's product care leaflets carry PRL.gg/care-oak, pointing at a guide hosted by its supplier. The supplier reorganises its website, and the guide's address changes. The next health scan marks the link as broken. The shop finds the guide's new address, updates the destination, and every leaflet in every customer's drawer works again, without anyone having reported a problem.",
        ],
      },
      {
        heading: "Mistakes That Create Dead Links",
        body: [
          "Many dead links are created by tidying up: a team deletes old campaign pages without checking which links still point at them. Others come from linking to files whose sharing settings are later tightened, or to third-party pages you do not control. Before deleting or moving a page, search the Links list for its address. When linking to someone else's site, accept that it may change and keep an eye on that link's health.",
        ],
      },
      {
        heading: "Who Should Own Link Health",
        body: [
          "In a team, dead links persist when everyone assumes someone else is watching. Give one person responsibility for the monthly review and the right role to edit links. The Links list shows who created and last edited each link, so problems can be passed to the person who knows its purpose. Team activity includes issues handled per person, which makes the work visible rather than invisible.",
        ],
      },
    ],
    faqs: [
      { q: "Can A Link With No Clicks Be A Dead Link?", a: "It can. A link might be broken where it was placed, for example mistyped in a document. Check the placement and the destination before assuming nobody is interested." },
      { q: "Should I Delete A Dead Link?", a: "Usually it is better to repoint or switch it off. The link may still be printed or saved somewhere, and repointing it to a relevant page helps whoever finds it." },
      { q: "How Does PRL.gg Spot Dead Links?", a: "It scans links for health and shows whether each is working, broken or has warnings." },
      { q: "Is An Expired Link A Dead Link?", a: "Not in the same sense. An expired link has been deliberately disabled by its expiry date rather than failing by accident." },
      { q: "What Is The Best Destination For A Retired Link?", a: "Usually the closest relevant page that will last, such as a category page, rather than your homepage." },
      { q: "Can I Extend A Link That Expired Too Soon?", a: "Yes. You can extend or reactivate a link without reissuing it." },
      { q: "How Often Should I Check For Dead Links?", a: "Glance at link health whenever you visit the Links list, and do a fuller review after any site change." },
    ],
    related: ["resources/link-rot", "platform/link-health", "destinations/moved-pages-and-site-changes", "url-shortening/long-links-that-break", "security/link-status-explained"],
    status: "verified",
  },
];

export default pages;
