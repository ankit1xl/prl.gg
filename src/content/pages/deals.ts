import type { PageEntry } from "../types";

const BOOK = "https://prl.gg/book-a-call/";

const pages: PageEntry[] = [
  {
    slug: "deals",
    category: "deals",
    template: "hub",
    title: "Deals",
    seoTitle: "PRL.gg Deals And Offers: Seasonal Campaign Pages",
    description:
      "Where PRL.gg will publish seasonal offers, plus practical guides to running sale, holiday and launch campaign links with PRL.gg in the meantime.",
    eyebrow: "Deals",
    intro:
      "This is the home for PRL.gg's seasonal and occasion-based offers. No offer is published at the moment, so each page below explains that plainly and then shows how to run that occasion's campaign links well with PRL.gg.",
    audience: "Marketers, founders and teams planning seasonal campaigns, and anyone curious about PRL.gg offers.",
    intent: "commercial",
    capabilities: ["plans", "support", "expiry", "campaigns", "utm", "qr", "destination-edit"],
    sections: [
      {
        heading: "What Is Published Today",
        body: [
          "PRL.gg has not published any discounts, plan prices, lifetime offers or promotional codes for its own plans. Workspaces run on subscription plans that can be changed or cancelled in the app, but plan names and terms are discussed directly rather than listed here.",
          `When PRL.gg does run an offer for a particular occasion, the terms will appear on that occasion's page in this section. Until then, the most reliable route to a conversation about plans is to book a call at ${BOOK}, where you can pick a time or meet straight away.`,
        ],
      },
      {
        heading: "Why Each Page Still Earns Its Place",
        body: [
          "Seasonal moments are when short links work hardest. A sale has a start and an end, several channels and a printed element or two, and the people running it want to know quickly what is working. Each page in this section takes one occasion and walks through how the relevant PRL.gg controls fit it.",
          "The angles differ on purpose. Black Friday leans on expiry and per-channel slugs, Christmas on editable QR destinations, the secret deal page on password protection and click limits, and the lifetime deal page on a neutral checklist for judging any lifetime offer.",
        ],
        bullets: [
          "Expiring links that switch off when a promotion ends",
          "Per-channel slugs and saved UTM places for clean reporting",
          "QR codes whose destination can change after printing",
          "Campaign grouping, with an optional default coupon code",
          "Click limits, country rules and passwords where access matters",
        ],
      },
      {
        heading: "How To Use This Section",
        body: [
          "Pick the occasion closest to what you are planning and treat the page as a working brief. Every page links to the deeper feature pages it relies on, so you can move from the idea to the exact setting without guessing.",
          "Each guide follows the life of a campaign: a step-by-step setup, what to check before launch and on the day itself, what to measure afterwards and the mistakes that tend to catch teams out for that particular occasion.",
        ],
      },
      {
        heading: "Choosing A Page By The Problem You Have",
        body: [
          "The occasions differ less in their dates than in the problem each one poses. A sale with a hard stop is a question of timing, a season that returns every year is a question of reusable links, and a private offer is a question of access. Starting from the problem often leads to the most useful page.",
        ],
        bullets: [
          "Hard deadlines: Black Friday, flash sale, 11.11",
          "Printed material that outlives the day: Christmas, Boxing Day, Halloween",
          "Links reused every year: summer, spring, Easter",
          "Limited places or private access: Valentine's Day, secret deal",
          "Team and housekeeping work: back to business, New Year, year-end clearance",
        ],
      },
      {
        heading: "Before Any Seasonal Campaign",
        body: [
          "Whatever the occasion, a few habits make every campaign easier to run and to read: name the campaign before building its links, keep saved places in the UTM library up to date, test each destination before sharing it and agree who in the team may extend or disable a link while the campaign is live.",
        ],
      },
    ],
    faqs: [
      {
        q: "Does PRL.gg Currently Have A Discount Or Promotional Offer?",
        a: `No offer is published at present. If one is introduced, its terms will appear on the relevant page here. For questions about plans, book a call at ${BOOK}.`,
      },
      {
        q: "Why Are There Pages For Occasions Without An Offer?",
        a: "Each page doubles as a practical guide to running that occasion's campaign links with PRL.gg, so it is useful whether or not an offer exists.",
      },
      {
        q: "Will Offer Terms Be Explained In Full When They Exist?",
        a: "Yes. The intention is that any offer's terms sit on the page for its occasion, rather than being implied elsewhere on the site.",
      },
      {
        q: "Are These Guides Useful If I Never Buy An Offer?",
        a: "Yes. They describe how to set up, launch and measure campaign links with features PRL.gg has today, so they stand on their own.",
      },
      {
        q: "Who Should I Contact About Plans For My Team?",
        a: `Book a call at ${BOOK}. You can pick a time or meet straight away, and plans are discussed directly.`,
      },
    ],
    related: ["pricing", "product/campaign-management", "product/link-expiration", "use-cases/product-promotions"],
    status: "needs-client-input",
    indexable: false,
  },

  // ---------------------------------------------------------------- Black Friday
  {
    slug: "deals/black-friday",
    category: "deals",
    template: "company",
    title: "Black Friday",
    seoTitle: "Black Friday Campaign Links With PRL.gg",
    description:
      "No PRL.gg Black Friday offer is published yet. Learn how to run Black Friday links that expire on time, track each channel and carry a coupon code.",
    eyebrow: "Black Friday",
    intro:
      "There is no PRL.gg Black Friday offer published at the moment. What follows is a practical plan for running your own Black Friday links: on time, tracked by channel and switched off the moment the sale closes.",
    audience: "Ecommerce and retail marketers planning a Black Friday sale.",
    intent: "commercial",
    capabilities: ["plans", "support", "expiry", "multi-slugs", "utm", "crediting", "analytics", "link-status"],
    sections: [
      {
        heading: "PRL.gg's Own Black Friday Offer",
        body: [
          `PRL.gg has not announced a Black Friday promotion for its plans, and nothing on this page should be read as one. If an offer is introduced for Black Friday, its terms will be set out here. If you would like to talk about plans in the meantime, book a call at ${BOOK}.`,
        ],
      },
      {
        heading: "Make The Sale End When The Sale Ends",
        body: [
          "The most common Black Friday mistake is a link that keeps working after the discount has gone. Set an expiry date and time on each sale link as you create it, and PRL.gg disables it automatically once that moment passes. The link's status moves from Active to Expired, so the team can see at a glance which promotions are finished.",
          "If the sale is extended at the last minute, extend or reactivate the same link rather than issuing a new one. Every email, post and advert already in circulation keeps working.",
        ],
      },
      {
        heading: "One Destination, A Slug For Every Channel",
        body: [
          "Point several slugs at the same sale page, such as one for Instagram, one for email, one for WhatsApp and one for a printed flyer. Each channel then reports on its own. The UTM Tracking step lets you build a link for each saved place in one go, with the usual medium and terms already filled in from the UTM library.",
          "If your Black Friday code is shared across the campaign, set it as the campaign's default coupon code. Links are credited to that coupon, and the Coupon column and reports show how it performed.",
        ],
      },
      {
        heading: "Watching The Day As It Happens",
        body: [
          "Click counts update on their own as visits arrive, without a refresh, so you can see which channel is carrying the morning. The links list also flags links ending soon, which is a useful last check before midnight.",
        ],
        bullets: [
          "Expiry date and time on every sale link",
          "Per-channel slugs grouped in one campaign",
          "A campaign default coupon code",
          "Live click counts and a links-ending-soon count",
        ],
      },
      {
        heading: "Setting Up Black Friday Links In The Right Order",
        body: [
          "Black Friday links are best built a week or more ahead, when there is time to check them properly. The order below means the expiry and the coupon are decided before anything is shared, rather than patched on at midnight.",
        ],
        steps: [
          { title: "Create The Campaign And Its Coupon", body: "Set up a Black Friday campaign and, if the sale uses a single code, add it as the campaign's default coupon code." },
          { title: "Build A Link For Each Place", body: "On the UTM Tracking step, switch to a link for each place and choose email, social, WhatsApp and print from your saved places." },
          { title: "Set The Closing Time", body: "Give every sale link the same expiry date and time, checked against the workspace timezone." },
          { title: "Review And Test", body: "Read every tagged address on the Review step and use Test destination on the sale page." },
          { title: "Prepare The Print", body: "Download a QR code from the print link for till points and flyers." },
        ],
      },
      {
        heading: "Checklists, Measurement And Common Mistakes",
        body: [
          "Before the sale, confirm the sale page is live but not yet promoted, that every link sits in the campaign and that customer-facing staff know when the links will close. On the day itself, keep the links list open, watch the live counts by channel and agree who may extend the sale if the decision is made late.",
          "Afterwards, read the campaign's traffic sources, devices and coupon results together, and compare the sale period with the previous span. The mistakes seen most often are sale links with no expiry, a coupon code typed differently on different links, and channels that share one slug, which makes the comparison between email and social impossible.",
        ],
        bullets: [
          "Pre-launch: page ready, links in the campaign, staff briefed",
          "Launch day: live counts by channel, one person able to extend",
          "Afterwards: sources, devices, coupon results and a period comparison",
        ],
      },
    ],
    faqs: [
      {
        q: "Can Printed Black Friday Material Use The Same Campaign?",
        a: "Yes. Give the print its own link in the campaign and use its QR code. Scans then appear in analytics as their own source beside email and social.",
      },
      {
        q: "Is There A PRL.gg Black Friday Discount?",
        a: `Not at present. Any Black Friday offer would be published on this page with its terms. To discuss plans, book a call at ${BOOK}.`,
      },
      {
        q: "Can A Black Friday Link Stop Working Automatically When The Sale Closes?",
        a: "Yes. Give the link an expiry date and time and PRL.gg disables it once that time passes.",
      },
      {
        q: "What If We Extend The Sale Into The Weekend?",
        a: "Extend or reactivate the existing link. There is no need to reissue it, so anything already shared continues to work.",
      },
      {
        q: "How Do We Compare Email Against Social On The Day?",
        a: "Give each channel its own slug pointing at the same page. Each slug reports separately, and the campaign view adds them together.",
      },
    ],
    related: ["security/expiring-links-for-promotions", "organization/default-coupon-codes", "product/utm-tracking", "deals/cyber-monday"],
    status: "needs-client-input",
    indexable: false,
  },

  // ---------------------------------------------------------------- Cyber Monday
  {
    slug: "deals/cyber-monday",
    category: "deals",
    template: "company",
    title: "Cyber Monday",
    seoTitle: "Cyber Monday Links: Handover From Black Friday",
    description:
      "PRL.gg has no Cyber Monday offer published. See how to hand a weekend sale over to Cyber Monday with edited destinations, fresh UTM content and clear reports.",
    eyebrow: "Cyber Monday",
    intro:
      "PRL.gg has not published a Cyber Monday offer. This page focuses on the awkward part of the long weekend: moving from Black Friday to Cyber Monday without breaking links people have already saved.",
    audience: "Online retailers and digital marketers running a weekend-to-Monday sale.",
    intent: "commercial",
    capabilities: ["plans", "support", "destination-edit", "utm", "campaigns", "analytics", "link-dashboard"],
    sections: [
      {
        heading: "PRL.gg's Own Cyber Monday Offer",
        body: [
          `There is no Cyber Monday deal on PRL.gg plans at the moment. If one is launched, the terms will be listed on this page rather than anywhere else. Anyone interested in plans can book a call at ${BOOK}.`,
        ],
      },
      {
        heading: "Keep The Link, Change The Page",
        body: [
          "Many shoppers bookmark or screenshot a link on Friday and come back on Monday. If your evergreen sale slug simply points to a new Cyber Monday landing page on Monday morning, those people land in the right place. PRL.gg lets you change a link's destination without changing the link that has been shared.",
          "Before switching, use Test destination to check the new page loads and shows the name you expect.",
        ],
      },
      {
        heading: "Separating The Two Days In Your Reports",
        body: [
          "Cyber Monday traffic is often more email-led and more desktop-heavy than the weekend. To see that clearly, use utm_content or utm_term to distinguish the Monday versions of your links, and read the devices and traffic sources reports for the campaign.",
          "The Overview Performance chart can compare a custom date range with the previous span, so Monday can be read against the weekend in one view.",
        ],
      },
      {
        heading: "Tidying Up On Tuesday",
        body: [
          "Edit a whole group of links at once from the links list when the weekend is over, for example to point every sale slug back to the main shop. Anything that should simply stop can be disabled instantly.",
        ],
        bullets: [
          "Change destinations without reissuing links",
          "Mark Monday links with utm_content",
          "Compare date ranges in the Performance chart",
          "Group-edit or disable links once the sale ends",
        ],
      },
      {
        heading: "Planning The Monday Send",
        body: [
          "Cyber Monday is often the day of the biggest email send of the weekend. Build the Monday links on Friday, while things are calm, and review them in the Review step of Create link before saving. Every UTM tag is shown as the link is built, so the final tagged address can be checked by a second person before anything goes out.",
          "If affiliates or partners promote the Monday sale, credit their links using utm_affiliate. The Affiliates tab in the UTM library then shows each partner's links and clicks, and reports list the top affiliates for the campaign, which makes any partner conversation on Tuesday far easier. Keep the same campaign name across the whole weekend so Friday, Saturday, Sunday and Monday can be read together, with utm_content doing the work of separating the days.",
        ],
      },
      {
        heading: "The Weekend Handover, Step By Step",
        body: [
          "The handover is a small number of edits made at a known time. Writing them down on Friday makes Monday morning calm rather than rushed.",
        ],
        steps: [
          { title: "List The Links To Move", body: "Note which evergreen sale slugs should switch to the Cyber Monday page, and which weekend links should simply close." },
          { title: "Publish The Monday Page Early", body: "Have the Cyber Monday landing page live but unpromoted, and run Test destination against it." },
          { title: "Build The Monday-Only Links", body: "Create Monday links with a distinct utm_content value in the same campaign as the weekend." },
          { title: "Switch At The Agreed Hour", body: "Change the evergreen destinations first thing on Monday, so bookmarks and screenshots land on the new page." },
          { title: "Tidy On Tuesday", body: "Group-edit the sale slugs back to the main shop and disable anything that should stop." },
        ],
      },
      {
        heading: "Checks For Monday And What To Learn From It",
        body: [
          "Before Monday, confirm that the weekend links and the Monday links share a campaign name and differ only in utm_content. On the day, watch the devices report as well as the clicks, since a strong desktop share is a sign the email send is doing its job.",
          "Afterwards, compare Monday with the weekend in the Performance chart and read top affiliates for the whole period. Typical handover mistakes are creating a new campaign for Monday, which splits the weekend into pieces, and switching destinations before the Monday page is actually published.",
        ],
        bullets: [
          "Before: one campaign, utm_content separating the days",
          "Monday: devices and clicks watched together",
          "Tuesday: weekend compared, slugs returned to the shop",
        ],
      },
    ],
    faqs: [
      {
        q: "Should Cyber Monday Have Its Own Campaign?",
        a: "Usually it reads better inside the weekend's campaign, with utm_content marking the Monday links, so the whole sale can be read as one result.",
      },
      {
        q: "Does PRL.gg Offer A Cyber Monday Deal?",
        a: `Nothing is published. Should a Cyber Monday offer be introduced, it will appear here. Book a call at ${BOOK} to ask about plans.`,
      },
      {
        q: "Can I Reuse My Black Friday Short Link For Cyber Monday?",
        a: "Yes. Change the destination of the existing link and everyone who saved it reaches the new page.",
      },
      {
        q: "How Do I Tell Friday And Monday Clicks Apart?",
        a: "Use a date range in Analytics, and mark the Monday links with distinct utm_content or utm_term values so they are easy to filter.",
      },
      {
        q: "Can Affiliates Who Promote Cyber Monday Be Credited?",
        a: "Yes. Credit their links using utm_affiliate. The Affiliates tab in the UTM library shows each partner's links and clicks, and reports list the top affiliates for the campaign.",
      },
      {
        q: "How Do I Return The Sale Slugs To Normal After The Weekend?",
        a: "Select them in the links list and edit the group together, pointing them back to the main shop, or disable any that should simply stop.",
      },
    ],
    related: ["destinations/seasonal-destination-swaps", "product/utm-tracking", "product/campaign-management", "deals/black-friday"],
    status: "needs-client-input",
    indexable: false,
  },

  // ---------------------------------------------------------------- 11.11
  {
    slug: "deals/11-11-singles-day",
    category: "deals",
    template: "company",
    title: "11.11 Singles' Day",
    seoTitle: "11.11 Singles' Day Campaign Links With PRL.gg",
    description:
      "No PRL.gg 11.11 offer has been published. Here is how to time Singles' Day links around midnight, limit regional offers by country and track each market.",
    eyebrow: "11.11",
    intro:
      "No 11.11 Singles' Day offer is published for PRL.gg plans. Singles' Day is a midnight event in many markets, so this page concentrates on timing, expiry and keeping regional offers in the right regions.",
    audience: "Marketers running 11.11 promotions across one or more countries.",
    intent: "commercial",
    capabilities: ["plans", "support", "expiry", "geo-rules", "analytics", "custom-slugs", "create-link-steps"],
    sections: [
      {
        heading: "PRL.gg's Own 11.11 Offer",
        body: [
          `PRL.gg has not run or announced a Singles' Day promotion. If one is introduced, its terms will be published here. For plan questions, book a call at ${BOOK}.`,
        ],
      },
      {
        heading: "Built Around Midnight",
        body: [
          "Singles' Day sales often open at midnight and run for a single day. Create the links in advance with readable slugs, then set an expiry date and time for the close. The Scheduling step in Create link keeps that decision in the same flow as the destination and tracking, so it is not forgotten.",
          "Because the expiry is set in advance, nobody needs to be awake at the close to switch things off.",
        ],
      },
      {
        heading: "Keeping Regional Offers Regional",
        body: [
          "Many 11.11 offers are only valid in particular markets. PRL.gg link protection can allow or block visitors by country, so a link for one market's offer is not redeemed elsewhere. Where you run the same promotion in several countries, a separate slug per market keeps the reporting clean.",
          "Analytics has a country filter on every tab, which makes it straightforward to check whether each market's link is reaching the audience it was meant for.",
        ],
      },
      {
        heading: "A Short Checklist For The Night",
        body: [
          "Most of the work happens the week before. On the night itself, the main job is watching the click timeline and confirming that links ending soon are the ones you expect.",
        ],
        bullets: [
          "Readable slugs created ahead of time",
          "Expiry set for the close of the day",
          "Country rules on market-specific offers",
          "Country filter used to check reach",
        ],
      },
      {
        heading: "Speaking To Each Market In Its Own Terms",
        body: [
          "Singles' Day is enormous in some markets and barely known in others, so the same creative rarely suits every country. A practical approach is one campaign for 11.11, with a slug per market and a destination in the right language. The countries report in Analytics lets you see whether visitors from each market are arriving through the link meant for them, or through one shared more widely than planned.",
          "Remember that midnight differs by time zone. If you run 11.11 in more than one region, decide whose midnight governs each link's expiry, and set the time accordingly rather than relying on a single close for everyone. Writing these decisions down before the day, including who owns each market's links, prevents confusion when the team is spread across time zones and some colleagues are asleep while others are watching the launch.",
        ],
      },
      {
        heading: "Preparing 11.11 Links Market By Market",
        body: [
          "Because 11.11 can involve several markets and time zones, the setup works best as a short routine repeated for each market rather than one large batch built in a hurry.",
        ],
        steps: [
          { title: "Decide Each Market's Midnight", body: "Write down the opening and closing time that applies in every market you are running." },
          { title: "Create One 11.11 Campaign", body: "Keep every market's links in a single campaign so the occasion reads as one figure." },
          { title: "Give Each Market A Slug", body: "Create a readable slug per market, pointing at a destination in the right language." },
          { title: "Apply Country Rules", body: "Where an offer is valid in one market only, allow visitors from that country in the link's protection settings." },
          { title: "Set Expiry Per Market", body: "Use the Scheduling step to give each market's link the closing time that matches its own midnight." },
        ],
      },
      {
        heading: "Night-Of Checks And The Morning Review",
        body: [
          "Before the night, open each market's destination with Test destination and confirm the country rules are on the right links. As each market opens, the country filter on Analytics shows whether visitors are arriving from the market each link was built for.",
          "The morning after, read the click timeline per market and compare reach across countries. Frequent 11.11 errors include a single close time applied to every region, and a country rule set on a link that was meant to be shared internationally.",
        ],
        bullets: [
          "Before: destinations tested, country rules checked",
          "As each market opens: country filter on Analytics",
          "Morning after: timeline and reach by market",
        ],
      },
    ],
    faqs: [
      {
        q: "Can Different Markets Close At Different Times?",
        a: "Yes. Give each market its own link and set each link's expiry to the closing time that applies there.",
      },
      {
        q: "How Do I Check Each Market's Link Reached The Right Audience?",
        a: "Use the country filter available on every Analytics tab, alongside the countries report for the campaign.",
      },
      {
        q: "Is There A PRL.gg Singles' Day Offer?",
        a: `No 11.11 offer is published. If that changes, the terms will be on this page. You can book a call at ${BOOK} to discuss plans.`,
      },
      {
        q: "Can A Link Be Restricted To Visitors In One Country?",
        a: "Yes. PRL.gg can allow or block visitors by country as part of a link's protection settings.",
      },
      {
        q: "Do I Have To Disable 11.11 Links By Hand At The End Of The Day?",
        a: "No. Set an expiry date and time when you create the link and PRL.gg disables it automatically.",
      },
    ],
    related: ["security/country-restrictions", "product/link-expiration", "analytics/country-analytics", "use-cases/product-promotions"],
    status: "needs-client-input",
    indexable: false,
  },

  // ---------------------------------------------------------------- Christmas
  {
    slug: "deals/christmas",
    category: "deals",
    template: "company",
    title: "Christmas",
    seoTitle: "Christmas Campaign Links And Printed QR Codes",
    description:
      "PRL.gg has no Christmas offer published. Learn how printed Christmas QR codes on gift cards and displays can point to a new page once the season is over.",
    eyebrow: "Christmas",
    intro:
      "No Christmas offer is currently published for PRL.gg plans. Christmas campaigns lean heavily on print, so this page is about QR codes on gift cards, packaging and in-store displays that stay useful after 25 December.",
    audience: "Retailers, brands and venues using printed material over the festive season.",
    intent: "commercial",
    capabilities: ["plans", "support", "qr", "destination-edit", "analytics"],
    sections: [
      {
        heading: "PRL.gg's Own Christmas Offer",
        body: [
          `PRL.gg has not published a Christmas deal. If a festive offer is introduced, its terms will be shown on this page. To ask about plans, book a call at ${BOOK}.`,
        ],
      },
      {
        heading: "Print Once, Redirect Later",
        body: [
          "Every PRL.gg short link comes with a download-ready QR code in PNG or SVG, or with a branded frame. The code encodes the short link rather than the final page, so when you change the link's destination, every printed code follows it. There is no reprint.",
          "That matters at Christmas, when a gift card or shelf display printed in November is still in someone's hand in January. The same code can point to a gift guide in December and to a thank-you or returns page afterwards.",
        ],
      },
      {
        heading: "Designing Codes For Festive Material",
        body: [
          "QR colours can be set to suit the design, and PRL.gg scan-tests its QR designs before offering them. Keep enough contrast for low light in shops and on dark wrapping, and test a printed proof on a phone before the full run.",
        ],
      },
      {
        heading: "Seeing Which Print Worked",
        body: [
          "QR scans appear in analytics like any other source. If gift cards, window displays and packaging each have their own short link and code, you can see which placement actually drew scans over the season.",
        ],
        bullets: [
          "One short link and QR code per placement",
          "PNG, SVG or a branded frame",
          "Destination changed after Christmas, no reprint",
          "Scans reported per link",
        ],
      },
      {
        heading: "Planning The Festive Calendar",
        body: [
          "Christmas campaigns tend to run in phases: early gift guides, last posting dates, Christmas Eve opening hours and then the post-Christmas period. Rather than printing a new code for each phase, plan which short links sit behind your printed material and write down the destination each one should have in each phase. Then the season becomes a series of destination changes on a known schedule.",
          "Group the season's links into a single Christmas campaign so the whole period can be read as one number, while each placement keeps its own detail. If you work with gift card partners or local businesses that display your material, give each partner its own link and credit it to them as a referrer. Reports then show which partners helped, which is useful when deciding who to work with again next year.",
        ],
      },
      {
        heading: "Preparing Festive Print, Step By Step",
        body: [
          "Christmas print deadlines arrive early, often in October, so the decisions about links have to be made long before the season begins.",
        ],
        steps: [
          { title: "Map Every Printed Placement", body: "List gift cards, packaging, shelf displays and window posters, and give each its own short link." },
          { title: "Plan Each Phase's Destination", body: "Write down where each link should point during gift guides, last posting dates and after Christmas." },
          { title: "Design And Proof The Codes", body: "Set QR colours to suit the design, choose PNG, SVG or a branded frame, and scan a printed proof." },
          { title: "Send Artwork To Print", body: "Supply SVG for print where possible, so codes stay sharp at every size." },
          { title: "Diary The Destination Changes", body: "Put each planned switch in the team calendar with a named owner." },
        ],
      },
      {
        heading: "Festive Checklists And Seasonal Mistakes",
        body: [
          "Before the season, scan every printed code under shop lighting and confirm each link's first destination. Through December, check on each switch date that the change was made, and use Link history to see who made it.",
          "In January, compare placements by scans and read the whole season in the campaign view. The most common festive mistakes are printing a code that points straight at a final web page rather than a short link, which cannot be redirected afterwards, and leaving gift card codes on a Christmas page long after the season has ended.",
        ],
        bullets: [
          "Before: codes proofed under shop lighting",
          "December: switch dates checked against Link history",
          "January: placements compared, codes moved to a useful page",
        ],
      },
    ],
    faqs: [
      {
        q: "Can I See Who Changed A Christmas Link's Destination?",
        a: "Yes. Every link has a History showing who changed what, when, and what it was before.",
      },
      {
        q: "Can Partners Who Display Our Christmas Material Be Credited?",
        a: "Yes. Give each partner its own link and credit it to them as a referrer; reports then show top referrers for the campaign.",
      },
      {
        q: "Is PRL.gg Running A Christmas Offer?",
        a: `Not at present. A Christmas offer would be published here with its terms. Book a call at ${BOOK} for plan questions.`,
      },
      {
        q: "Can A QR Code On A Christmas Gift Card Point Somewhere Else In January?",
        a: "Yes. The code encodes the short link, so changing the link's destination changes where the printed code sends people.",
      },
      {
        q: "Which File Format Should We Send To The Printer?",
        a: "SVG scales cleanly for print. PNG is also available, as is a branded frame.",
      },
      {
        q: "Will Festive QR Colours Still Scan In A Dim Shop?",
        a: "PRL.gg scan-tests its QR designs before offering them, but keep strong contrast and always scan a printed proof under the lighting where it will be displayed.",
      },
      {
        q: "Do Christmas QR Scans Show Up In Reports?",
        a: "Yes. QR scans appear in analytics like any other source, so each printed placement can be compared over the season.",
      },
    ],
    related: ["product/qr-code-generator", "destinations/seasonal-destination-swaps", "deals/boxing-day", "deals/new-year"],
    status: "needs-client-input",
    indexable: false,
  },

  // ---------------------------------------------------------------- New Year
  {
    slug: "deals/new-year",
    category: "deals",
    template: "company",
    title: "New Year",
    seoTitle: "New Year Link Planning: Review, Reset And Launch",
    description:
      "PRL.gg has no New Year offer published. Use the turn of the year to review last year's link performance and set up January campaigns from a clean base.",
    eyebrow: "New Year",
    intro:
      "There is no PRL.gg New Year offer published. The turn of the year is a natural point to look back at what your links did and to set up the first campaigns of January properly, and that is what this page covers.",
    audience: "Marketing leads planning the year ahead.",
    intent: "commercial",
    capabilities: ["plans", "support", "analytics", "campaigns", "utm", "link-dashboard"],
    sections: [
      {
        heading: "PRL.gg's Own New Year Offer",
        body: [
          `No New Year promotion for PRL.gg plans has been announced. If one is, the terms will be on this page. In the meantime, book a call at ${BOOK} to discuss plans.`,
        ],
      },
      {
        heading: "Read The Year As A Whole",
        body: [
          "The Overview Performance chart shows yearly trends as well as daily, weekly and monthly ones, and can compare a period with the same months last year. That makes it a sensible place to start a year-end review: which months carried the traffic, and which campaigns explain the peaks.",
          "Top referrers, affiliates and coupons are reported alongside, so partner contributions can be reviewed in the same sitting.",
        ],
      },
      {
        heading: "Start January With A Tidy UTM Library",
        body: [
          "Saved places in the UTM library hold each source's usual medium, spots and terms. Review them before the first January campaign, remove places you no longer use and import any new ones from Excel or CSV. Every link built afterwards inherits consistent tagging.",
        ],
      },
      {
        heading: "Name The Year's First Campaigns Well",
        body: [
          "Group January links into campaigns from day one so each initiative can be read as a single number. Clear, dated campaign names make next year's review far quicker than this one.",
        ],
        bullets: [
          "Yearly view and year-on-year comparison",
          "Partner and coupon results in one place",
          "A refreshed UTM library before launch",
          "Campaigns created at the start, not retrofitted",
        ],
      },
      {
        heading: "Retiring Last Year's Links With Care",
        body: [
          "Not every old link should be switched off. Evergreen links that sit on printed material, profiles or long-lived pages may still be bringing visitors months later. Before disabling anything, check its recent clicks and who created it, and agree with that person what should happen to it. Links that should keep working but point at an out-of-date page can simply have their destination updated.",
          "For promotional links from last year that should not be reachable, disabling is instant and leaves the link visible in the list with its status. Expiry can be extended or reactivated if something was switched off too early. A short written note of what was retired and why helps anyone who joins the team during the year and wonders where an old link went. It also turns next January's review into a quick check rather than an investigation.",
        ],
      },
      {
        heading: "A New Year Reset, Step By Step",
        body: [
          "The first working days of January are usually quiet enough for a proper reset. Doing it in this order means the review informs the new setup rather than following it.",
        ],
        steps: [
          { title: "Review The Year", body: "Open the yearly view of the Performance chart and note the months and campaigns behind each peak." },
          { title: "Review Partners And Coupons", body: "Read the top referrers, affiliates and coupons for the year in the same sitting." },
          { title: "Refresh The UTM Library", body: "Remove unused places and import new ones from Excel or CSV." },
          { title: "Retire With Care", body: "Disable last year's promotional links and repoint evergreen ones that still draw visitors." },
          { title: "Create January's Campaigns", body: "Name the first campaigns of the year before any of their links are built." },
        ],
      },
      {
        heading: "Resolutions Worth Keeping, And Slips To Avoid",
        body: [
          "Before the first January send, check the workspace timezone, which governs dashboard days, link dates and report periods, and confirm that every January link belongs to a campaign. In the first week, the At a glance row over 7 days gives an early read of how the new year has started.",
          "By the end of the month, compare January with the same month last year. Common New Year slips are reviewing the year after the new campaigns have already launched, so lessons arrive too late, and disabling an old evergreen link that still sits on printed material simply because it looks dated.",
        ],
        bullets: [
          "Before: timezone checked, January links in campaigns",
          "First week: At a glance over 7 days",
          "End of month: January compared with last January",
        ],
      },
    ],
    faqs: [
      {
        q: "Does The Workspace Timezone Affect New Year Reporting?",
        a: "Yes. The workspace timezone setting affects dashboard days, link dates and report periods, so check it before reading the turn of the year.",
      },
      {
        q: "Should I Disable Every Link From Last Year?",
        a: "No. Check recent clicks first; evergreen links on print or profiles may still bring visitors and are better repointed than switched off.",
      },
      {
        q: "Does PRL.gg Have A New Year Deal?",
        a: `No offer is published. If one is introduced it will appear here. Book a call at ${BOOK} to ask about plans.`,
      },
      {
        q: "Can I Compare This January With Last January?",
        a: "Yes. The Performance chart can compare a period with the same months last year.",
      },
      {
        q: "Can I Import Saved Places From A Spreadsheet?",
        a: "Yes. The UTM library can be edited in a table and imported from Excel or CSV.",
      },
    ],
    related: ["product/campaign-management", "product/utm-tracking", "resources/link-hygiene-for-teams", "deals/year-end-clearance"],
    status: "needs-client-input",
    indexable: false,
  },

  // ---------------------------------------------------------------- Boxing Day
  {
    slug: "deals/boxing-day",
    category: "deals",
    template: "company",
    title: "Boxing Day",
    seoTitle: "Boxing Day Sale Links: Switch Over Overnight",
    description:
      "No PRL.gg Boxing Day offer is published. See how one in-store QR code and one short link can move from Christmas messaging to a Boxing Day sale overnight.",
    eyebrow: "Boxing Day",
    intro:
      "PRL.gg has not published a Boxing Day offer. Boxing Day sales usually start while Christmas material is still on display, so this page looks at switching links and in-store codes over without anyone touching the printed signs.",
    audience: "Retailers in the UK and other markets that hold Boxing Day sales.",
    intent: "commercial",
    capabilities: ["plans", "support", "qr", "destination-edit", "expiry", "link-status"],
    sections: [
      {
        heading: "PRL.gg's Own Boxing Day Offer",
        body: [
          `There is no Boxing Day promotion for PRL.gg plans at present. If one is introduced, its terms will be published on this page. Book a call at ${BOOK} to talk about plans.`,
        ],
      },
      {
        heading: "The Overnight Switch",
        body: [
          "If the QR codes on your till points and window displays were printed against a short link, the link can be pointed at the Boxing Day sale page on the evening of 25 December. The same code that led to a gift guide now leads to the sale, and nobody has to replace a sign on a bank holiday.",
          "Schedule a reminder for the switch, use Test destination to check the sale page, then make the change.",
        ],
      },
      {
        heading: "When The Sale Period Finishes",
        body: [
          "Boxing Day sales often run into the following week. A separate sale-only link can carry an expiry date so it closes on schedule, while the evergreen in-store link is simply pointed back to the main shop.",
          "Link status shows which links are Active, Expired or Disabled, which helps when several people have been involved over the holiday.",
        ],
      },
      {
        heading: "What To Prepare Before Christmas Eve",
        body: [
          "Most teams are thin on the ground between Christmas and New Year, so the preparation is the important part.",
        ],
        bullets: [
          "Confirm the Boxing Day landing page is live but unlinked",
          "Note which short links sit behind in-store QR codes",
          "Set expiry on any sale-only links",
          "Agree who makes the overnight destination change",
        ],
      },
      {
        heading: "Measuring The Sale Fairly",
        body: [
          "Boxing Day traffic mixes in-store scans, emails and social posts, and it is easy to credit the whole result to whichever channel was loudest. Give each channel its own slug pointing at the sale page and keep them in one Boxing Day campaign. QR scans then appear in analytics as their own source next to email and social, and the campaign view adds everything up.",
          "Because the in-store link was reused from Christmas, read it with a date range that starts on 26 December so festive scans are not counted as sale traffic. The Overview Performance chart can show a custom date range and compare it with the previous span, so you can see whether the sale period outperformed the run-up to Christmas. Countries and devices reports also help if the sale runs across several markets.",
        ],
      },
      {
        heading: "The Boxing Day Switch, Step By Step",
        body: [
          "The switch itself takes minutes, but it happens on a bank holiday evening, so it should be written down in advance in a way anyone on the team could follow.",
        ],
        steps: [
          { title: "Identify The In-Store Links", body: "Use the QR filter on the links list to find the links whose codes are on tills and windows." },
          { title: "Build The Sale-Only Links", body: "Create email and social links for the sale with an expiry date and time on its final day." },
          { title: "Check The Sale Page", body: "Run Test destination on the Boxing Day page before Christmas Eve." },
          { title: "Make The Overnight Change", body: "On the evening of 25 December, point the in-store links at the sale page." },
          { title: "Return To Normal", body: "When the sale ends, point the in-store links back to the main shop." },
        ],
      },
      {
        heading: "Holiday Checks And What To Learn",
        body: [
          "Before Christmas Eve, confirm that whoever makes the switch has the right role and can sign in from where they will be. On Boxing Day morning, scan a till code on a phone to confirm it reaches the sale.",
          "In the new year, compare in-store scans with email and social for the sale period. Typical Boxing Day mistakes are relying on someone to make the switch who has no access over the holiday, and setting expiry on the evergreen in-store link, which leaves printed codes leading nowhere once the sale closes.",
        ],
        bullets: [
          "Before: switch owner confirmed, sale page tested",
          "Boxing Day morning: a till code scanned on a phone",
          "New year: in-store scans compared with digital channels",
        ],
      },
    ],
    faqs: [
      {
        q: "How Do I Find Which Links Sit Behind In-Store QR Codes?",
        a: "The links list can be filtered by QR code and shows whether each link's code has been made.",
      },
      {
        q: "Should The In-Store Link Have An Expiry Date?",
        a: "Generally not. Put expiry on sale-only links and simply repoint the in-store link, so printed codes keep working.",
      },
      {
        q: "Is There A PRL.gg Boxing Day Offer?",
        a: `None is published. Should one be introduced, its terms will appear here. To discuss plans, book a call at ${BOOK}.`,
      },
      {
        q: "Do In-Store QR Codes Need Reprinting For The Sale?",
        a: "Not if they encode a PRL.gg short link. Change the link's destination and the printed codes follow.",
      },
      {
        q: "Can A Sale Link Close Itself At The End Of The Sale?",
        a: "Yes. Set an expiry date and time and PRL.gg disables the link once it passes.",
      },
    ],
    related: ["product/qr-code-generator", "product/link-expiration", "destinations/seasonal-destination-swaps", "deals/christmas"],
    status: "needs-client-input",
    indexable: false,
  },

  // ---------------------------------------------------------------- Year-end clearance
  {
    slug: "deals/year-end-clearance",
    category: "deals",
    template: "company",
    title: "Year End Clearance",
    seoTitle: "Year-End Link Clean-Up And Clearance Campaigns",
    description:
      "No PRL.gg year-end offer is published. Use the close of the year to clear out old promotion links, disable expired ones and run a tidy clearance campaign.",
    eyebrow: "Year End",
    intro:
      "No year-end clearance offer is published for PRL.gg plans. A clearance sale is also a good moment to clear out your own link list, so this page covers both the campaign and the clean-up.",
    audience: "Teams with a year's worth of promotional links to review.",
    intent: "commercial",
    capabilities: ["plans", "support", "link-dashboard", "link-status", "disable", "expiry", "bulk"],
    sections: [
      {
        heading: "PRL.gg's Own Year-End Offer",
        body: [
          `PRL.gg has not announced a year-end clearance promotion. If an offer is introduced, the terms will be set out here. For plan questions, book a call at ${BOOK}.`,
        ],
      },
      {
        heading: "Find What Is Still Live And Should Not Be",
        body: [
          "The At a glance row on the links list shows links with no clicks yet and links ending soon over 7, 30 or 90 days. Filter by person and date to find promotions created earlier in the year, and check each one's status: Active, Expired, Protected or Disabled.",
          "Any promotion that should no longer be reachable can be switched off instantly. Disabling keeps the link and its history, which is useful if you need to explain later what ran and when.",
        ],
      },
      {
        heading: "Run The Clearance Itself Cleanly",
        body: [
          "A clearance sale usually has a hard stop. Give its links an expiry date so they close on the final day, and group them in a single campaign so the result reads as one number.",
        ],
      },
      {
        heading: "Keep A Record Before You Clear",
        body: [
          "If you have more than 50 links, the list can be downloaded as a ready Bulk Upload file. That gives you a snapshot of the year's links, and a starting point if any of them need recreating next season.",
        ],
        bullets: [
          "Review links with no clicks",
          "Disable expired promotions",
          "Set expiry on clearance links",
          "Export a snapshot before tidying",
        ],
      },
      {
        heading: "Agreeing The House Rules For Next Year",
        body: [
          "A clean-up is more valuable if it does not need repeating in a year's time. Use the end of the year to agree a few simple rules with the team: every promotional link gets an expiry date, every campaign has a name before its links are created, and slugs follow an agreed pattern. Roles can reflect this too, with the ability to disable links limited to the people responsible for tidying.",
          "Link history and logs show who changed what, which helps when a link's purpose is unclear. Where a link has no obvious owner, the created-by and last-edited-by details on the links list usually point to the right person. With those rules in place, next December's clearance becomes a short review of links ending soon rather than a search through a year of forgotten promotions.",
        ],
      },
      {
        heading: "Setting Up The Clearance Campaign Step By Step",
        body: [
          "A clearance runs alongside the clean-up, so it helps to build its links only after the old ones have been reviewed. That way the new campaign is not lost among last spring's leftovers.",
        ],
        steps: [
          { title: "Name The Campaign First", body: "Create a clearance campaign before any links exist, so every new link joins it from the start and the result reads as one figure." },
          { title: "Choose Plain Slugs", body: "Use words such as clearance or last-chance rather than a year, so a slug can be reused next December by pointing it somewhere new." },
          { title: "Build One Link Per Place", body: "On the UTM Tracking step, switch to a link for each place and pick email, social and in-store print from your saved places." },
          { title: "Set The Closing Moment", body: "Give each clearance link an expiry date and time that matches the final day of stock, so it switches off without anyone remembering to do it." },
          { title: "Review Before Saving", body: "Read the full tagged address on the Review step and use Test destination to confirm the clearance page is published." },
        ],
      },
      {
        heading: "Checklists, Measurement And Mistakes To Avoid",
        body: [
          "Before launch, confirm the clearance page is live, the campaign name is agreed and the old promotions found during the review are disabled. On launch day, watch the clicks counter and the links ending soon count, and keep one person responsible for answering questions about links that have closed.",
          "Afterwards, read the campaign's traffic sources and devices reports to see where clearance shoppers came from, and compare the period with the previous span in the Performance chart. The most common mistake is clearing the list before taking the Bulk Upload snapshot; the second is disabling a link that still sits on printed material, when pointing it at the main shop would have served those readers better.",
        ],
        bullets: [
          "Pre-launch: page live, campaign named, stale links disabled",
          "Launch day: live clicks, links ending soon, one named owner",
          "Afterwards: sources, devices and a period comparison",
        ],
      },
    ],
    faqs: [
      {
        q: "Should I Disable Or Redirect A Link That Appears On Old Print?",
        a: "If the printed piece may still be read, changing the destination to a current page is usually kinder than disabling it, because the printed link keeps working.",
      },
      {
        q: "Can I Reuse This Year's Clearance Slug Next Year?",
        a: "Yes, if the slug names the occasion rather than a year. Extend or reactivate it and point it at the new clearance page when the time comes.",
      },
      {
        q: "Is PRL.gg Running A Year-End Sale?",
        a: `No year-end offer is published. Any future offer would be listed on this page. Book a call at ${BOOK} to ask about plans.`,
      },
      {
        q: "Does Disabling A Link Delete Its Analytics?",
        a: "Disabling switches the link off so it no longer redirects. The link remains in your list with its status shown as Disabled.",
      },
      {
        q: "How Do I Find Links Nobody Has Used?",
        a: "The At a glance row on the links list counts links with no clicks yet, and the list can be filtered by person and date.",
      },
    ],
    related: ["resources/link-hygiene-for-teams", "security/expiring-links-for-promotions", "product/bulk-link-creation", "deals/new-year"],
    status: "needs-client-input",
    indexable: false,
  },

  // ---------------------------------------------------------------- Easter
  {
    slug: "deals/easter",
    category: "deals",
    template: "company",
    title: "Easter",
    seoTitle: "Easter Campaign Links Across A Long Weekend",
    description:
      "PRL.gg has no Easter offer published. See how to plan Easter weekend links for a holiday that moves each year, with scheduled expiry and per-day tracking.",
    eyebrow: "Easter",
    intro:
      "There is no PRL.gg Easter offer published. Easter falls on a different date each year and spans a long weekend, so this page focuses on planning links around a moving holiday and reading the weekend day by day.",
    audience: "Retailers, hospitality businesses and event organisers with Easter campaigns.",
    intent: "commercial",
    capabilities: ["plans", "support", "expiry", "analytics", "custom-slugs", "utm"],
    sections: [
      {
        heading: "PRL.gg's Own Easter Offer",
        body: [
          `No Easter promotion for PRL.gg plans is published. If one is introduced, its terms will appear on this page. Anyone interested in plans can book a call at ${BOOK}.`,
        ],
      },
      {
        heading: "A Holiday That Moves",
        body: [
          "Because Easter shifts between March and April, it is easy to reuse last year's dates by mistake. Check the year's dates before setting expiry on any Easter link, and use slugs that name the occasion rather than a date so the link reads well wherever it appears.",
          "Expiry can be extended if an offer is kept running into the following week, without reissuing the link.",
        ],
      },
      {
        heading: "Reading The Long Weekend",
        body: [
          "The clicks heatmap on link details switches between month-wise and time-wise views. For Easter, the time-wise view shows whether people engaged on Good Friday, over the weekend or on Easter Monday, which helps when planning send times next year.",
        ],
      },
      {
        heading: "Family And Event Audiences",
        body: [
          "Easter campaigns often reach families through schools, community groups and venues. A utm_source per partner makes it clear which community channel brought visitors, and the campaign view puts them together.",
        ],
        bullets: [
          "Check this year's dates before setting expiry",
          "Occasion-named slugs rather than dated ones",
          "Time-wise heatmap for the weekend",
          "A source per community partner",
        ],
      },
      {
        heading: "Seasonal Links That Come Back Each Year",
        body: [
          "Easter returns every spring, so an evergreen Easter slug can save effort. Point it at this year's Easter page while the campaign runs, then at a general seasonal page or the main shop once it ends. Next year, point it at the new Easter page and everything that already carries the link, including printed material, works again without changes.",
          "If your Easter campaign includes printed material such as egg hunt maps, menus or in-store posters, give it a QR code from the same short link. The code encodes the short link rather than the final page, so it follows whatever destination you choose. QR scans appear in analytics like any other source, so you can compare printed and digital interest over the weekend and plan next year's print run with real numbers behind it.",
        ],
      },
      {
        heading: "Building The Easter Weekend Links",
        body: [
          "Easter planning usually starts weeks ahead, which is helpful: the links can be ready and checked long before Good Friday, then left to run on their own across the bank holiday.",
        ],
        steps: [
          { title: "Confirm The Year's Dates", body: "Write down Good Friday and Easter Monday for this year before touching any expiry setting." },
          { title: "Create The Easter Campaign", body: "Group every Easter link in one campaign so the long weekend reads as a single result." },
          { title: "Add A Source Per Partner", body: "Build a link for each school, venue or community group, so each partner's visitors are counted separately." },
          { title: "Attach QR Codes To Print", body: "Download a QR code for egg hunt maps, menus and posters from the matching short link." },
          { title: "Set Expiry For Easter Monday Evening", body: "Close offer links once the weekend ends, and leave the evergreen Easter slug without expiry so it can be repointed." },
        ],
      },
      {
        heading: "Before, During And After The Long Weekend",
        body: [
          "Before the weekend, test every destination, scan each printed code on a phone and check that no link still carries last year's expiry. Over the weekend itself, offices are often closed, so agree who can extend an offer or disable a link if something goes wrong on Saturday.",
          "On the Tuesday after, read the time-wise heatmap to see which day carried the weekend, and the traffic sources report to compare partners. A frequent Easter error is building the campaign around last year's dates; another is a printed hunt map whose code points at a page that is taken down on Monday night. Repointing that slug to a spring page keeps the map useful.",
        ],
        bullets: [
          "Pre-launch: dates checked, destinations tested, codes scanned",
          "Weekend: a named person able to extend or disable",
          "Afterwards: heatmap by day and partner sources",
        ],
      },
    ],
    faqs: [
      {
        q: "Should An Easter QR Code Be Given An Expiry Date?",
        a: "Usually not. Printed codes tend to outlive the weekend, so it is often better to change the destination afterwards than to let the code stop working.",
      },
      {
        q: "How Do I Credit Community Partners Who Share Our Easter Event?",
        a: "Give each partner a link with its own utm_source, or credit their links as referrers, and the campaign view shows each contribution.",
      },
      {
        q: "Does PRL.gg Have An Easter Discount?",
        a: `Not at present. An Easter offer would be published here with its terms. Book a call at ${BOOK} for plan questions.`,
      },
      {
        q: "Can I See Which Day Of The Easter Weekend Drew The Most Clicks?",
        a: "Yes. The click timeline and the time-wise heatmap on link details show when clicks arrived.",
      },
      {
        q: "Can I Extend An Easter Link That Has Already Expired?",
        a: "Yes. Expired links can be extended or reactivated without being reissued.",
      },
    ],
    related: ["product/link-expiration", "product/utm-tracking", "use-cases/product-promotions", "deals/spring-sale"],
    status: "needs-client-input",
    indexable: false,
  },

  // ---------------------------------------------------------------- Valentine's
  {
    slug: "deals/valentines-day",
    category: "deals",
    template: "company",
    title: "Valentine's Day",
    seoTitle: "Valentine's Day Links For Limited Stock",
    description:
      "No PRL.gg Valentine's Day offer is published. Learn how click limits and one-time links help when Valentine's stock, tables or bookings are limited.",
    eyebrow: "Valentine's Day",
    intro:
      "PRL.gg has not published a Valentine's Day offer. Valentine's promotions are often about scarcity, such as a set number of tables or gift boxes, so this page looks at using click limits to match a link to what is actually available.",
    audience: "Restaurants, florists, gift retailers and venues with limited Valentine's capacity.",
    intent: "commercial",
    capabilities: ["plans", "support", "click-limit", "expiry", "link-status", "notifications"],
    sections: [
      {
        heading: "PRL.gg's Own Valentine's Offer",
        body: [
          `There is no Valentine's Day deal on PRL.gg plans at the moment. If one is introduced, its terms will be listed on this page. To discuss plans, book a call at ${BOOK}.`,
        ],
      },
      {
        heading: "Matching A Link To Limited Stock",
        body: [
          "A click limit disables a link after a set number of clicks. If you have a small number of reservation slots or a limited gift edition, a link capped near that number stops sending people to a page they can no longer use. Set the limit with some headroom, because not every click becomes a purchase.",
          "For a single invitation, such as a private tasting, a one-time link works once and then switches off.",
        ],
      },
      {
        heading: "Pairing Limits With A Date",
        body: [
          "Valentine's offers rarely make sense after 14 February. Treat the two controls as separate tools for separate jobs: a click limit suits a link whose purpose is tied to a quantity, while an expiry date suits a link whose purpose is tied to the day. Many teams use a capped link for the reservation page and a dated link for the general Valentine's menu.",
        ],
      },
      {
        heading: "Knowing When A Link Has Closed",
        body: [
          "Link status shows when a link is no longer active, so staff answering messages can tell customers quickly that an offer has sold out rather than leaving them at a dead end.",
        ],
        bullets: [
          "Click limits sized to available stock",
          "One-time links for personal invitations",
          "Expiry on 14 February as a backstop",
          "Status visible to the whole team",
        ],
      },
      {
        heading: "Messages For Couples And For Gifting",
        body: [
          "Valentine's campaigns usually speak to two audiences at once: people booking an experience together and people buying a gift. Give each its own link and slug, pointing at the right page, so the reports show which message worked. Both can sit in a single Valentine's campaign so the occasion reads as one number while keeping the detail for each audience.",
          "Where a partner such as a florist or local venue promotes your offer, credit their link as a referrer so their contribution is visible. If the offer comes with a code, set it as the campaign's default coupon code, and the Coupon column and reports will show how it was used. After 14 February, review which links closed because of the click limit and which because of the date, as that tells you whether stock or timing was the real constraint.",
        ],
      },
      {
        heading: "Setting Up Valentine's Links In Order",
        body: [
          "Scarcity campaigns reward preparation. Count what you can actually offer first, then build the links around that number rather than the other way round.",
        ],
        steps: [
          { title: "Count The Real Capacity", body: "Agree the number of tables, boxes or slots with whoever manages stock before creating any link." },
          { title: "Separate The Two Audiences", body: "Create one link for couples booking an experience and another for gift buyers, each with a readable slug." },
          { title: "Cap The Reservation Link", body: "Set a click limit on the booking link with headroom above capacity, as visits rarely all become bookings." },
          { title: "Date The General Offer", body: "Give the gift or menu link an expiry date and time on the evening of 14 February." },
          { title: "Brief The People Answering Messages", body: "Show staff where link status appears, so they can tell customers quickly when something has closed." },
        ],
      },
      {
        heading: "Launch Day And The Review That Follows",
        body: [
          "Before launch, check that the click limit is set on the right link and not on the general page, and that every destination has been tested. On the day, the daily click notification names the busiest link, which is a quick read of whether gifting or booking is drawing more interest.",
          "Afterwards, compare the two audiences' links and see which closed early. A common mistake is setting the cap exactly at capacity, which can close the link while real bookings are still possible; another is a single link for both audiences, which hides which message worked. Note your findings while they are fresh, ready for next February.",
        ],
        bullets: [
          "Pre-launch: capacity agreed, cap on the booking link only",
          "On the day: daily notification and link status",
          "Afterwards: which audience link closed, and why",
        ],
      },
    ],
    faqs: [
      {
        q: "How Much Headroom Should A Valentine's Click Limit Have?",
        a: "There is no fixed rule. Base it on how many of your past visits turned into bookings, and remember the limit counts visits, not reservations.",
      },
      {
        q: "Can I Reopen A Valentine's Link That Closed Too Early?",
        a: "Links can be extended or reactivated without being reissued, so anyone who already has the link can use it again.",
      },
      {
        q: "Is There A PRL.gg Valentine's Day Offer?",
        a: `No offer is published. If one is introduced it will appear on this page. Book a call at ${BOOK} to ask about plans.`,
      },
      {
        q: "Can A Link Stop Working After A Certain Number Of Clicks?",
        a: "Yes. Set a click limit and PRL.gg disables the link once the limit is reached. A limit of one creates a one-time link.",
      },
      {
        q: "Does A Click Limit Guarantee A Fixed Number Of Sales?",
        a: "No. It limits visits to the page, not purchases. Treat it as a sensible cap and manage actual stock on your own site.",
      },
    ],
    related: ["security/click-limits", "product/link-expiration", "use-cases/product-promotions", "deals/flash-sale"],
    status: "needs-client-input",
    indexable: false,
  },

  // ---------------------------------------------------------------- Summer sale
  {
    slug: "deals/summer-sale",
    category: "deals",
    template: "company",
    title: "Summer Sale",
    seoTitle: "Summer Sale Links: One Evergreen Slug",
    description:
      "PRL.gg has no summer sale published. See how a single evergreen link such as PRL.gg/summer can be pointed at a new destination each season, year after year.",
    eyebrow: "Summer",
    intro:
      "No summer sale is currently published for PRL.gg plans. Summer is the classic case for an evergreen seasonal link, one slug that is reused every year and simply pointed at this season's page.",
    audience: "Brands that run a summer sale or summer collection every year.",
    intent: "commercial",
    capabilities: ["plans", "support", "custom-slugs", "destination-edit", "multi-slugs", "analytics"],
    sections: [
      {
        heading: "PRL.gg's Own Summer Offer",
        body: [
          `PRL.gg has not announced a summer sale. If one is introduced, its terms will be on this page. To talk about plans in the meantime, book a call at ${BOOK}.`,
        ],
      },
      {
        heading: "One Slug, Every Summer",
        body: [
          "A readable slug such as PRL.gg/summer can live on your bio, your printed catalogue and your email footer all year. When the summer sale opens, change the destination to the sale page. When it closes, point it at the new collection or an autumn preview. The link people know never changes.",
        ],
      },
      {
        heading: "Channels Underneath The Evergreen Link",
        body: [
          "The evergreen link is the public face. For measurement, add channel slugs that point to the same destination, such as one for Instagram, one for email, one for WhatsApp and one for QR. Each channel reports separately, which is the reference site's own example of how PRL.gg is meant to be used.",
        ],
      },
      {
        heading: "Comparing Summers",
        body: [
          "Because the slug stays the same, its history runs across years. The Performance chart can compare this summer with the same months last year, giving an honest read on whether the season grew.",
        ],
        bullets: [
          "A single, memorable seasonal slug",
          "Destination changed at the start and end of the season",
          "Channel slugs for measurement",
          "Year-on-year comparison",
        ],
      },
      {
        heading: "Summer Print And Summer Travel",
        body: [
          "Summer campaigns often reach people away from their desks, at festivals, on holiday or in shops. A QR code on the same evergreen link carries the seasonal swap into print: posters, packaging and flyers all follow the destination you choose. QR scans appear in analytics as their own source, so you can compare printed and digital summer interest.",
          "If the summer sale has a hard end date, use a separate sale link with an expiry date alongside the evergreen one. The evergreen link stays live all year, while the sale link closes on schedule. The countries report and country filter are useful if your summer audience includes visitors from abroad, and the devices report shows how much of the season's traffic came from phones, which is usually a strong case for keeping mobile landing pages light and fast.",
        ],
      },
      {
        heading: "Opening The Summer Season Step By Step",
        body: [
          "The work for a summer sale is mostly done in late spring. With the evergreen link already in place, the launch becomes a matter of switching destinations and adding the channel links around it.",
        ],
        steps: [
          { title: "Check The Evergreen Slug", body: "Confirm PRL.gg/summer or your equivalent still exists and note where it currently points." },
          { title: "Prepare The Sale Page", body: "Publish the summer sale page and run Test destination against it before changing anything." },
          { title: "Switch The Destination", body: "Point the evergreen link at the sale page on opening morning, so bios, catalogues and footers update together." },
          { title: "Add Dated Sale Links", body: "Create channel links for the sale itself with an expiry date and time on its final day." },
          { title: "Group The Season", body: "Place the evergreen link and the sale links in one summer campaign so the season reads as one figure." },
        ],
      },
      {
        heading: "Checklists And Lessons For The Season",
        body: [
          "Before launch, make sure printed summer material uses the evergreen link rather than a dated sale link, and that each channel link carries the right saved place. On opening day, watch which channel is carrying the first hours and check that nobody is still being sent to last season's page.",
          "When the sale closes, read the year-on-year comparison and the devices report. The usual summer mistakes are printing a dated sale link on posters that stay up until September, and forgetting to move the evergreen link on to an autumn page once the sale ends, which leaves holidaymakers on a page that no longer has an offer.",
        ],
        bullets: [
          "Pre-launch: evergreen link on print, sale page tested",
          "Opening day: destination switched, channels watched",
          "Close: evergreen link repointed, results compared year on year",
        ],
      },
    ],
    faqs: [
      {
        q: "Should The Evergreen Summer Link Have An Expiry Date?",
        a: "Generally not. It is meant to live all year and simply change destination; put expiry on the separate sale links instead.",
      },
      {
        q: "Can I Compare This Summer With Last Summer?",
        a: "Yes. The Performance chart can compare a period with the same months last year, which works especially well when the slug stays the same.",
      },
      {
        q: "Does PRL.gg Have A Summer Sale?",
        a: `No summer offer is published. If one is introduced, it will be listed here. Book a call at ${BOOK} to ask about plans.`,
      },
      {
        q: "Can I Keep The Same Summer Link Every Year?",
        a: "Yes. Change its destination each season and the link already shared keeps working.",
      },
      {
        q: "How Do I See Which Channel Drove Summer Traffic?",
        a: "Create a slug per channel pointing at the same page. Each one reports on its own.",
      },
      {
        q: "Can A Summer QR Code On Packaging Follow The Season?",
        a: "Yes. Because the code encodes the evergreen short link, changing that link's destination changes where every printed code leads, from the sale to the autumn collection, with no reprint.",
      },
      {
        q: "What If The Summer Sale Page Is Not Ready On Opening Morning?",
        a: "Keep the evergreen link on its current page until Test destination confirms the sale page responds, then switch. Nothing already shared needs to change.",
      },
    ],
    related: ["destinations/seasonal-destination-swaps", "product/utm-tracking", "use-cases/product-promotions", "deals/spring-sale"],
    status: "needs-client-input",
    indexable: false,
  },

  // ---------------------------------------------------------------- Back to business
  {
    slug: "deals/back-to-business",
    category: "deals",
    template: "company",
    title: "Back To Business",
    seoTitle: "Back-To-Business: Team Roles And Bulk Links",
    description:
      "No PRL.gg back-to-business offer is published. Learn how to set up team roles and create many campaign links at once as the working year picks up again.",
    eyebrow: "Back To Business",
    intro:
      "There is no back-to-business offer published for PRL.gg plans. When teams return after a holiday period, link work tends to arrive all at once, so this page covers getting people set up with the right access and creating links in bulk.",
    audience: "Marketing and operations teams restarting campaigns after a quiet period.",
    intent: "commercial",
    capabilities: ["plans", "support", "team", "bulk", "workspaces", "link-dashboard"],
    sections: [
      {
        heading: "PRL.gg's Own Back-To-Business Offer",
        body: [
          `PRL.gg has not published a back-to-business promotion. If one is introduced, the terms will appear on this page. For questions about plans for a team, book a call at ${BOOK}.`,
        ],
      },
      {
        heading: "Give Each Person The Right Role",
        body: [
          "PRL.gg lets you decide who can create, edit, disable or view links. The roles are Owner, Admin, Manager, Member and Viewer, configured in Roles & access. New starters and returning colleagues can be given only what they need, for example Viewer for someone who reads reports and Member for someone who builds links.",
        ],
      },
      {
        heading: "Create The Quarter's Links In One Pass",
        body: [
          "Upload a CSV or Excel file to generate many short links, slugs, campaigns, UTM sets and QR codes together. A sample file can be downloaded, and the column guide gives an example for each column, which keeps a shared spreadsheet consistent across the team.",
        ],
      },
      {
        heading: "Seeing The Team's Work",
        body: [
          "The Mine / Workspace switch on the links list moves between your own links and the whole team's. Each link shows who created and last edited it, which makes handovers after a break much simpler.",
        ],
        bullets: [
          "Roles from Owner to Viewer",
          "Bulk upload from CSV or Excel",
          "Mine / Workspace view of links",
          "Created-by and edited-by details",
        ],
      },
      {
        heading: "Restarting Paused Campaigns",
        body: [
          "After a break, some campaigns should resume exactly as they were, and others need fresh links. For the first group, check each link's status: anything that expired over the holiday can be extended or reactivated without reissuing it. For the second, build a bulk upload file with the new destinations and slugs, and let PRL.gg create the links, campaigns and QR codes together.",
          "Notifications and the links-ending-soon count help the team see what needs attention in the first week back. If a colleague has left during the break, the created-by detail on each link makes it simple to find their work and reassign responsibility. Owners and Admins can review Roles & access at the same time, so access reflects the team as it is now rather than as it was before the holiday.",
        ],
      },
      {
        heading: "The First Week Back, In Order",
        body: [
          "Returning teams often try to do everything on the first morning. A short sequence spreads the work sensibly and stops new links being built on top of problems left over from before the break.",
        ],
        steps: [
          { title: "Review Who Has Access", body: "Owners and Admins check Roles & access and the signed-in devices list, and sign out anything that should no longer be there." },
          { title: "Triage The Existing List", body: "Use the links ending soon and no clicks counts to see what expired or stalled over the break." },
          { title: "Decide Resume Or Replace", body: "Extend or reactivate links for campaigns that carry on, and mark the rest for a fresh start." },
          { title: "Prepare One Shared Spreadsheet", body: "Collect the quarter's new links in the sample file, following the column guide." },
          { title: "Upload And Check The Results", body: "Run the bulk upload, then open it in Recent uploads to see which rows were created, skipped or failed." },
        ],
      },
      {
        heading: "What To Check And What To Avoid",
        body: [
          "Before the first campaigns go out, confirm that each person's role matches their work, that the workspace timezone is right for the coming quarter and that rows flagged in Download Errors & Warnings have been fixed rather than ignored. On the day the new links launch, use the Mine / Workspace switch to check that everyone's links are present.",
          "A few weeks in, Team activity shows each person's days active, links made and edited, and clicks on their links over 7, 30 or 90 days, which is a fair way to see how the restart is going. Common mistakes include sharing one login across returning staff, and uploading a spreadsheet with mismatched sources, then cleaning up the reports by hand later.",
        ],
        bullets: [
          "Before: roles, devices, timezone and upload warnings",
          "Launch: Mine / Workspace check of the new links",
          "Later: Team activity over 7, 30 or 90 days",
        ],
      },
    ],
    faqs: [
      {
        q: "Can I See What Happened To Each Row Of A Bulk Upload?",
        a: "Yes. Recent uploads records who uploaded each file and how many links were created, skipped or failed, and you can open an upload to see each row's result.",
      },
      {
        q: "Can An Owner Sign A Former Colleague Out Of Their Devices?",
        a: "Owners and Admins can see the devices a person is signed in on and sign them out.",
      },
      {
        q: "Is There A PRL.gg Back-To-Business Offer?",
        a: `None is published. If one is introduced it will appear here. Book a call at ${BOOK} to discuss team plans.`,
      },
      {
        q: "Can A Colleague View Reports Without Editing Links?",
        a: "Yes. The Viewer role is intended for read access.",
      },
      {
        q: "Can I Create Links, Campaigns And QR Codes From One Spreadsheet?",
        a: "Yes. Bulk upload creates short links, slugs, campaigns, UTM sets and QR codes in one pass.",
      },
    ],
    related: ["product/bulk-link-creation", "security/team-permissions", "guides/invite-your-team", "organization/team-link-workflows"],
    status: "needs-client-input",
    indexable: false,
  },

  // ---------------------------------------------------------------- Spring sale
  {
    slug: "deals/spring-sale",
    category: "deals",
    template: "company",
    title: "Spring Sale",
    seoTitle: "Spring Sale Links And A Spring Clean Of Tags",
    description:
      "PRL.gg has no spring sale published. Use spring to refresh a seasonal link's destination, tidy saved UTM places and check tagging before the season's campaigns.",
    eyebrow: "Spring",
    intro:
      "No spring sale is published for PRL.gg plans. Spring campaigns tend to follow a quiet winter, which makes them a good time to refresh seasonal links and check that tracking is still accurate before spending begins.",
    audience: "Marketers relaunching campaigns in spring.",
    intent: "commercial",
    capabilities: ["plans", "support", "destination-edit", "utm", "create-link-steps"],
    sections: [
      {
        heading: "PRL.gg's Own Spring Offer",
        body: [
          `There is no spring promotion for PRL.gg plans at present. If one is introduced, its terms will be published on this page. Book a call at ${BOOK} to discuss plans.`,
        ],
      },
      {
        heading: "Wake Up The Winter Links",
        body: [
          "Seasonal links that pointed at a winter page can be moved to spring in a few minutes by changing their destinations. Before each change, Test destination confirms the new page responds and shows its name, which catches a spring page that has not been published yet.",
        ],
      },
      {
        heading: "Check The Tags Before Spending",
        body: [
          "PRL.gg compares the chosen Source with the URL and warns if they disagree, for example utm_source=whatsapp with Facebook selected. It offers one-click fixes, or you can keep it as it is. A spring relaunch is a good moment to look again at any links saved with that warning ignored.",
          "Every UTM tag is shown as the link is built, so the final tagged address can be read before saving.",
        ],
      },
      {
        heading: "A Short Spring Checklist",
        body: [
          "The aim is simple: links that go to the right page and data that can be trusted when the season's results come in.",
        ],
        bullets: [
          "Move winter destinations to spring pages",
          "Test each new destination",
          "Revisit source warnings",
          "Confirm campaign names before launch",
        ],
      },
      {
        heading: "Spring Sale Timing And Evergreen Links",
        body: [
          "A spring sale often runs over several weeks, sometimes with a second push near the end. Use an evergreen seasonal slug for the season as a whole and a separate sale link with an expiry date for each push. The evergreen link stays valid on printed material and profiles, while each sale link closes on schedule and its status moves to Expired.",
          "Group all spring links into a single campaign so the season reads as one number, and use the Performance chart to compare the spring period with the same months last year. If the spring campaign includes printed garden centre signage, menus or in-store posters, QR codes on the evergreen link follow the destination you choose, so the same print can carry the sale and then the summer preview without reprinting anything.",
        ],
      },
      {
        heading: "A Spring Relaunch, Step By Step",
        body: [
          "Spring is less about building from nothing and more about waking up what already exists. The order below puts the tidy-up before the spending, so the season's data starts clean.",
        ],
        steps: [
          { title: "Audit The Saved Places", body: "Open the UTM library table and check each source's usual medium, spots and terms still reflect how you work." },
          { title: "Import Any New Channels", body: "Add places you started using over winter, one by one or from an Excel or CSV file." },
          { title: "Clear Old Source Warnings", body: "Find links saved with a source mismatch kept as it is, and decide whether each was genuinely intended." },
          { title: "Move Seasonal Destinations", body: "Point winter links at spring pages, testing each new destination first." },
          { title: "Create The Sale Pushes", body: "Build a dated link for each sale push and add it to the spring campaign alongside the evergreen slug." },
        ],
      },
      {
        heading: "Spring Checks And The Usual Slips",
        body: [
          "Before launch, look at the Issues page for any link whose clicks mostly arrive from a different site than its Source, and either create the right link or mark the difference as expected. On launch day, keep an eye on whether the first visits arrive from the channels you tagged.",
          "When the season ends, compare each push within the campaign and read the spring period against last year. Typical spring slips include relaunching with a medium that changed over winter but was never updated in the library, and moving a winter destination to a spring page that is still a draft, which is exactly what Test destination is there to catch.",
        ],
        bullets: [
          "Before: saved places audited, Issues page reviewed",
          "Launch: first visits arriving from the tagged channels",
          "After: each push compared, season read against last year",
        ],
      },
    ],
    faqs: [
      {
        q: "What Does The Issues Page Tell Me Before A Spring Launch?",
        a: "It lists links whose clicks mostly come from a different site than their Source, with options to create a matching link or mark it as expected.",
      },
      {
        q: "Can I Import New Saved Places For Spring From A Spreadsheet?",
        a: "Yes. Saved places can be edited in a table and imported from Excel or CSV.",
      },
      {
        q: "Does PRL.gg Have A Spring Sale?",
        a: `No spring offer is published. Any future offer would appear here. Book a call at ${BOOK} for plan questions.`,
      },
      {
        q: "What Happens If My utm_source Does Not Match The Source I Selected?",
        a: "PRL.gg warns before saving and offers one-click fixes, or the option to keep it as it is.",
      },
      {
        q: "Can I Check A Destination Page Before Switching To It?",
        a: "Yes. Test destination checks the page and shows its name.",
      },
      {
        q: "How Should Spring Sale Pushes Be Tracked Separately?",
        a: "Create a dated link for each push and keep them all in the spring campaign. Each push reports on its own, and the campaign adds them together for the season.",
      },
      {
        q: "Is Spring A Good Time To Retire Unused Saved Places?",
        a: "Yes. Removing places you no longer use before the season keeps the UTM Tracking step short and stops colleagues building links for channels you have dropped.",
      },
    ],
    related: ["destinations/seasonal-destination-swaps", "product/utm-tracking", "deals/summer-sale", "deals/easter"],
    status: "needs-client-input",
    indexable: false,
  },

  // ---------------------------------------------------------------- Anniversary
  {
    slug: "deals/anniversary",
    category: "deals",
    template: "company",
    title: "Anniversary",
    seoTitle: "Anniversary Campaigns: Storytelling Links",
    description:
      "No PRL.gg anniversary offer is published. See how a brand anniversary can be told through a series of links grouped in one campaign and read as one result.",
    eyebrow: "Anniversary",
    intro:
      "PRL.gg has not published an anniversary offer. A brand anniversary is usually a story told over several weeks, so this page looks at using a series of links, grouped as one campaign, to tell it and measure it.",
    audience: "Brands marking a company or product anniversary.",
    intent: "commercial",
    capabilities: ["plans", "support", "campaigns", "custom-slugs", "profiles", "analytics"],
    sections: [
      {
        heading: "PRL.gg's Own Anniversary Offer",
        body: [
          `No anniversary promotion for PRL.gg plans is published. If one is introduced, the terms will appear on this page. Anyone interested in plans can book a call at ${BOOK}.`,
        ],
      },
      {
        heading: "A Story In Several Links",
        body: [
          "Anniversary campaigns often release chapters: the founding story, an archive of early products, a thank-you to customers and a closing celebration. Give each chapter its own readable slug so it can be shared on its own, and add them all to one campaign.",
          "Existing links can be added to a campaign without leaving it, with a review step, so chapters published earlier in the year can join later.",
        ],
      },
      {
        heading: "A Home For The Whole Story",
        body: [
          "A PRL.gg Profile can act as the index for the anniversary, with each chapter as a link, a cover photo and the brand's social icons. Templates and a live mobile and desktop preview make it quick to set up.",
        ],
      },
      {
        heading: "Reading The Campaign As One Number",
        body: [
          "Campaign grouping lets the anniversary be read as a single result, while each chapter keeps its own detail. That shows which part of the story people cared about most.",
        ],
        bullets: [
          "A slug per chapter",
          "All chapters in one campaign",
          "A Profile page as the index",
          "Per-chapter and whole-campaign results",
        ],
      },
      {
        heading: "Thanking The People Who Helped",
        body: [
          "Anniversaries are a natural moment to thank customers, partners and early supporters. If partners share your anniversary story, credit their links as referrers or affiliates, so reports show who carried the message. If the celebration includes a thank-you code for customers, a campaign default coupon code ties it to every anniversary link and the Coupon column shows how it was used.",
          "Printed material often plays a part, from packaging inserts to event signage. QR codes from the chapter links can go on that material, and because each code encodes the short link, the destination can be changed after the anniversary to an archive page or the next chapter of the brand's story. That keeps the printed pieces useful well beyond the celebration itself, and their scans show up in the anniversary campaign alongside everything else.",
        ],
      },
      {
        heading: "Planning The Anniversary Series",
        body: [
          "An anniversary unfolds over weeks, so the setup is closer to editorial planning than to a one-day sale. Decide the chapters and their order first; the links follow naturally.",
        ],
        steps: [
          { title: "Outline The Chapters", body: "List each part of the story, from founding to thank-you, and the week each will be released." },
          { title: "Create The Campaign", body: "Set up one anniversary campaign so every chapter's link lands in the same place." },
          { title: "Give Each Chapter A Slug", body: "Choose short words that describe the chapter, so each link can be shared on its own." },
          { title: "Build The Profile Index", body: "Pick a template, add a cover photo and list the chapters as they are released, checking the mobile preview." },
          { title: "Bring In Earlier Links", body: "Add any links published before the series began to the campaign, using the review step." },
        ],
      },
      {
        heading: "Release Checklists And Reading The Story",
        body: [
          "Before each chapter goes out, test its destination and add it to the Profile. On release day, the Profile analytics show visits and clicks per link, so you can tell whether people are arriving at the index or going straight to the chapter.",
          "Once the series closes, compare chapters within the campaign and look at which social icons on the Profile drew clicks. The most common anniversary mistake is releasing chapters without a campaign and trying to piece the story together afterwards; another is leaving the Profile unchanged once the celebration ends, rather than turning it into a lasting archive.",
        ],
        bullets: [
          "Before each chapter: destination tested, Profile updated",
          "On release: Profile visits against chapter clicks",
          "At the close: chapters compared, Profile kept as an archive",
        ],
      },
    ],
    faqs: [
      {
        q: "Can A Profile Show Which Anniversary Chapter Was Most Popular?",
        a: "Profile analytics include visits, unique visitors and clicks per link, so each chapter's share of attention is visible.",
      },
      {
        q: "What Should Happen To Anniversary Links After The Celebration?",
        a: "They can stay live and be pointed at an archive page, so anything already shared or printed continues to lead somewhere useful.",
      },
      {
        q: "Is PRL.gg Running An Anniversary Offer?",
        a: `No offer is published. If one is introduced it will be shown here. Book a call at ${BOOK} to ask about plans.`,
      },
      {
        q: "Can I Add Older Links To An Anniversary Campaign?",
        a: "Yes. Existing links can be added to a campaign, with a review step.",
      },
      {
        q: "Can One Page List All The Anniversary Links?",
        a: "Yes. A PRL.gg Profile can hold links, blocks, a cover photo and social icons.",
      },
      {
        q: "How Can Partners Who Share The Anniversary Story Be Credited?",
        a: "Credit their links as referrers or affiliates. Reports then list the top referrers and affiliates for the campaign, so each partner's part in the celebration is visible.",
      },
      {
        q: "Can Printed Anniversary Material Keep Working After The Celebration?",
        a: "Yes. QR codes encode the short link, so you can change the destination to an archive page or the brand's next story and the printed pieces stay useful.",
      },
    ],
    related: ["product/campaign-management", "deals/founders-day", "use-cases/product-promotions", "product/utm-tracking"],
    status: "needs-client-input",
    indexable: false,
  },

  // ---------------------------------------------------------------- Founders' Day
  {
    slug: "deals/founders-day",
    category: "deals",
    template: "company",
    title: "Founders' Day",
    seoTitle: "Founders' Day Links: Personal Notes, Clear Credit",
    description:
      "PRL.gg has no Founders' Day offer published. Learn how founder-led messages can use personal slugs and referrer crediting so each voice is measured fairly.",
    eyebrow: "Founders' Day",
    intro:
      "There is no Founders' Day offer published for PRL.gg plans. Founders' Day messages tend to come from people rather than the brand, so this page covers personal slugs and crediting each founder's or team member's links properly.",
    audience: "Founders and small leadership teams sharing a personal message with customers.",
    intent: "commercial",
    capabilities: ["plans", "support", "custom-slugs", "crediting", "campaigns", "analytics"],
    sections: [
      {
        heading: "PRL.gg's Own Founders' Day Offer",
        body: [
          `PRL.gg has not announced a Founders' Day promotion. If one is introduced, its terms will be published on this page. For plan questions, book a call at ${BOOK}.`,
        ],
      },
      {
        heading: "Links That Sound Like A Person",
        body: [
          "A founder's letter shared on LinkedIn reads better with a slug that sounds like it was chosen by a human. Custom slugs let you pick the words, so each founder can share a link that matches their note.",
        ],
      },
      {
        heading: "Crediting Each Voice",
        body: [
          "When several founders or early team members share the story, credit each person's links to them as a referrer using utm_referral. The Referrers tab in the UTM library lists each person's links and clicks, and reports show top referrers, so it is clear whose message travelled furthest without anyone keeping a spreadsheet.",
        ],
      },
      {
        heading: "Bringing It Together",
        body: [
          "Put every Founders' Day link in a single campaign. The whole day reads as one number, and the referrer view shows the contribution behind it.",
        ],
        bullets: [
          "Personal, readable slugs",
          "Referrer crediting per founder",
          "Referrers tab with links and clicks",
          "One campaign for the day",
        ],
      },
      {
        heading: "Keeping The Message Honest And The Links Tidy",
        body: [
          "Founder-led messages work because they feel personal, so keep the destination worthy of the note: a page written in the same voice, not a generic sales page. Test destination checks the page and shows its name before the link is saved, which avoids a founder sharing a link to the wrong draft. If the message should only be live for the day, an expiry date closes it afterwards.",
          "When the day is over, review the campaign together. The referrer view shows each person's links and clicks, and the countries and devices reports show who the message reached. Those findings are often more useful than the raw total: they show which founder's network responds, which platforms suit the brand's story and when people were most receptive, which shapes the next personal message the team sends.",
        ],
      },
      {
        heading: "Preparing Each Founder's Link",
        body: [
          "Founder messages are personal, but the setup behind them should be consistent, otherwise the referrer view becomes hard to read. A brief shared plan keeps every voice distinct and every link comparable.",
        ],
        steps: [
          { title: "Add Each Founder As A Referrer", body: "Enter every person in the Referrers tab, individually or by bulk import, before any link is made." },
          { title: "Agree The Slug Style", body: "Let each founder choose words that suit their note, within a pattern the team can recognise." },
          { title: "Create Links With Crediting", body: "Build each link with utm_referral set to its founder, and add it to the Founders' Day campaign." },
          { title: "Check The Destination Together", body: "Use Test destination so nobody shares a link to an unfinished draft." },
          { title: "Decide Whether It Should Close", body: "If the message belongs only to the day, set an expiry date and time for the evening." },
        ],
      },
      {
        heading: "On The Day And Afterwards",
        body: [
          "Before posting, each founder should open their own link once on a phone and read the page as a customer would. During the day, the copy and share options make it simple to post the same link to LinkedIn, email and WhatsApp without retyping it.",
          "Afterwards, read the top referrers alongside countries and devices. A frequent mistake is one founder borrowing another's link, which credits the wrong person; another is sending everyone to a generic sales page that undercuts the personal tone of the note.",
        ],
        bullets: [
          "Before: referrers added, each link opened on a phone",
          "On the day: share from PRL.gg rather than retyping",
          "After: top referrers, countries and devices",
        ],
      },
    ],
    faqs: [
      {
        q: "What If Two Founders Share The Same Link By Mistake?",
        a: "Clicks are credited to whoever the link is credited to, so give each founder their own link and check before posting.",
      },
      {
        q: "Does PRL.gg Have A Founders' Day Deal?",
        a: `None is published. If one is introduced it will appear on this page. Book a call at ${BOOK} to discuss plans.`,
      },
      {
        q: "Can I See Which Founder's Post Drove The Most Clicks?",
        a: "Yes. Credit each person's links as a referrer and reports show top referrers with their links and clicks.",
      },
      {
        q: "Can Referrers Be Imported In Bulk?",
        a: "Yes. The Referrers tab in the UTM library supports adding referrers individually or by bulk import.",
      },
      {
        q: "Can A Founders' Day Link Close At The End Of The Day?",
        a: "Yes. Set an expiry date and time when creating the link, and PRL.gg disables it automatically once that moment passes.",
      },
      {
        q: "Can Each Founder See How Their Own Message Performed?",
        a: "The Referrers tab in the UTM library lists each person's links and clicks, so a founder can see the reach of their note without asking anyone to build a report.",
      },
      {
        q: "Should Founders' Day Links Point At A Sales Page?",
        a: "Usually a page written in the same personal voice works better. A founder's note that leads to a generic sales page tends to feel at odds with the message.",
      },
      {
        q: "Can The Same Founder Link Be Shared On Several Platforms?",
        a: "Yes. Copy or share it to LinkedIn, email, WhatsApp and other channels in one tap. If you want each platform counted separately, create a slug per platform instead.",
      },
    ],
    related: ["product/campaign-management", "product/utm-tracking", "deals/anniversary", "use-cases/sales-teams"],
    status: "needs-client-input",
    indexable: false,
  },

  // ---------------------------------------------------------------- Flash sale
  {
    slug: "deals/flash-sale",
    category: "deals",
    template: "company",
    title: "Flash Sale",
    seoTitle: "Flash Sale Links: Short Windows, Hard Limits",
    description:
      "No PRL.gg flash sale is published. See how short expiry windows and click limits keep a flash offer genuinely brief, with live click counts while it runs.",
    eyebrow: "Flash Sale",
    intro:
      "PRL.gg has not published a flash sale. A flash offer only works if it really is brief, so this page shows how to give a link a window measured in hours and a ceiling on clicks.",
    audience: "Ecommerce teams and creators running short, time-boxed offers.",
    intent: "commercial",
    capabilities: ["plans", "support", "expiry", "click-limit", "analytics", "custom-slugs"],
    sections: [
      {
        heading: "PRL.gg's Own Flash Offer",
        body: [
          `There is no flash sale on PRL.gg plans at present. If one is run, its terms will be listed on this page. To ask about plans, book a call at ${BOOK}.`,
        ],
      },
      {
        heading: "A Window Measured In Hours",
        body: [
          "Expiry in PRL.gg takes a date and a time, so a flash link can open at noon and close at four. Once the time passes the link is disabled automatically, which removes the temptation to leave it running and keeps the promise of a short offer honest.",
          "A slug such as PRL.gg/flash is easy to say on a live stream or in a story caption.",
        ],
      },
      {
        heading: "A Ceiling As Well As A Clock",
        body: [
          "Where the offer is limited to a set quantity rather than a time, a click limit is the more natural control: it disables a link after a set number of clicks. Leave headroom above the stock figure, since not every visit converts. Choose the control that matches what actually limits the sale, quantity or time.",
        ],
      },
      {
        heading: "Watching It Live",
        body: [
          "Click counts update as visits arrive without a refresh, so the person running the sale can see in real time whether the announcement landed. Afterwards, the time-wise heatmap shows exactly when interest peaked within the window.",
        ],
        bullets: [
          "Expiry set to the hour",
          "Click limit for limited quantities",
          "A short, speakable slug",
          "Live counts during the window",
        ],
      },
      {
        heading: "Announcing The Sale Across Channels",
        body: [
          "A flash sale is often announced in several places at once, such as a story, an email and a message to a WhatsApp group. Give each channel its own slug pointing at the same page and use the UTM Tracking step to create a link for each saved place together. All of them can carry the same expiry so the sale closes everywhere at the same moment.",
          "If the flash offer comes with a code, set it as the campaign's default coupon code so every link is credited to it. After the window closes, the campaign view shows the whole sale as one number and each channel's share of it. Link status will show the links as Expired or Disabled, which is a quick confirmation for the team that the offer has properly ended and that nobody can still reach the sale page through an old message.",
        ],
      },
      {
        heading: "Running A Flash Window, Step By Step",
        body: [
          "A flash sale leaves no time to fix things once it starts, so everything is decided in advance and the window itself is spent watching rather than building.",
        ],
        steps: [
          { title: "Fix The Window", body: "Agree the opening and closing times in the workspace timezone, which governs link dates and report periods." },
          { title: "Build The Channel Links Early", body: "Create a link per channel in one pass on the UTM Tracking step, all pointing at the flash page." },
          { title: "Set The Closing Time On Each", body: "Give every channel link the same expiry date and time so the sale ends everywhere at once." },
          { title: "Share The Short Slug", body: "Use the speakable link on the live stream or story, and the tagged channel links elsewhere." },
          { title: "Confirm The Close", body: "After the window, check the links list shows each link as Expired." },
        ],
      },
      {
        heading: "Flash Checklists And Common Errors",
        body: [
          "Before the window, confirm the workspace timezone, test the page and read every tagged address on the Review step. During the window, keep the links list open with live counts and have one person ready to disable a link instantly if the page breaks.",
          "Afterwards, the heatmap and channel split show which announcement moved people fastest. Common errors include setting the closing time in the wrong timezone, giving one channel a different expiry from the rest, and running a capped link without telling customer-facing staff it may close early.",
        ],
        bullets: [
          "Before: timezone, tested page, reviewed tags",
          "During: live counts, one person ready to disable",
          "After: heatmap and channel split",
        ],
      },
    ],
    faqs: [
      {
        q: "Is PRL.gg Running A Flash Sale?",
        a: `No flash offer is published. Should one be run, its terms will appear here. Book a call at ${BOOK} for plan questions.`,
      },
      {
        q: "Can A Link Expire At A Specific Time Of Day?",
        a: "Yes. Expiry takes a date and a time.",
      },
      {
        q: "What Happens When A Flash Link Reaches Its Click Limit?",
        a: "PRL.gg disables the link once the set number of clicks is reached.",
      },
      {
        q: "Can I Run The Same Flash Sale Again Next Week?",
        a: "Yes. An expired link can be extended or reactivated without being reissued, so the same slug can announce the next window.",
      },
      {
        q: "How Do I Know The Announcement Worked?",
        a: "Click counts update on their own as visits arrive, and the click timeline and time-wise heatmap show when interest rose during the window.",
      },
      {
        q: "Which Timezone Does A Flash Link's Expiry Use?",
        a: "The workspace timezone setting affects link dates, dashboard days and report periods, so check it before setting the closing time of a short window.",
      },
    ],
    related: ["security/click-limits", "security/expiring-links-for-promotions", "product/link-expiration", "deals/valentines-day"],
    status: "needs-client-input",
    indexable: false,
  },

  // ---------------------------------------------------------------- Lifetime deal
  {
    slug: "deals/lifetime-deal",
    category: "deals",
    template: "company",
    title: "Lifetime Deal",
    seoTitle: "PRL.gg Lifetime Deal: Status And A Buyer's Checklist",
    description:
      "PRL.gg does not offer a lifetime deal. This page says so plainly and gives a neutral checklist for judging any lifetime software offer before you buy one.",
    eyebrow: "Lifetime Deal",
    intro:
      "PRL.gg does not currently offer a lifetime deal. Workspaces run on subscription plans. Because lifetime offers are common in software, this page also gives a neutral checklist for judging one from any provider.",
    audience: "Buyers weighing lifetime software offers, and anyone searching for a PRL.gg lifetime deal.",
    intent: "commercial",
    capabilities: ["plans", "support"],
    sections: [
      {
        heading: "PRL.gg And Lifetime Access",
        body: [
          `No lifetime offer for PRL.gg exists, and no plan names, prices or limits are published. Workspaces are on subscription plans that can be changed or cancelled in the app. If a lifetime offer is ever introduced, its full terms will be set out on this page. For anything about plans today, book a call at ${BOOK}.`,
        ],
      },
      {
        heading: "What A Lifetime Offer Should Make Clear",
        body: [
          "A lifetime deal is only as good as its definition of lifetime and of access. Before buying any such offer, look for clear written answers on the following points rather than assumptions.",
        ],
        bullets: [
          "Whose lifetime: the product's, the company's or the buyer's account",
          "Which features are included now, and whether future features are",
          "Usage limits, and whether they can change later",
          "How many people and workspaces the licence covers",
          "Whether the offer can be transferred or upgraded",
        ],
      },
      {
        heading: "Support And Continuity",
        body: [
          "Ongoing support costs a provider money, so lifetime terms sometimes limit it. Check which support channels are included and whether response expectations differ from subscribers. Ask what happens to your data and links if the product is discontinued or sold, and whether you can export your data.",
          "For link management in particular, consider what happens to short links already printed or shared if the service stops. That risk exists whatever the pricing model, and it is worth asking any provider about directly.",
        ],
      },
      {
        heading: "Weighing It Against A Subscription",
        body: [
          "A subscription can usually be changed or cancelled as needs change. A lifetime purchase trades that flexibility for a single decision. Neither is right for everyone; the useful question is which risks you are comfortable carrying.",
        ],
      },
      {
        heading: "Questions Worth Asking In Writing",
        body: [
          "Whatever the product, it helps to put a few questions to the seller before committing, and to keep the answers. Ask how the licence is tied to an account and what happens if the account owner leaves the business. Ask whether the offer includes the same updates subscribers receive, and how you would be told if terms changed.",
        ],
      },
      {
        heading: "Evaluating A Lifetime Offer, Step By Step",
        body: [
          "Lifetime offers are usually time-limited, which creates pressure to decide quickly. A fixed routine keeps the decision calm, whichever provider is making the offer.",
        ],
        steps: [
          { title: "Write Down What You Need", body: "List the features your team relies on today, before reading the offer, so the offer is judged against your needs rather than its own headline." },
          { title: "Collect The Terms In Writing", body: "Save the full terms, including limits, seats and support, rather than relying on a sales page that may change." },
          { title: "Check Data Export", body: "Find out whether links, analytics and settings can be exported, and in what format." },
          { title: "Ask About Continuity", body: "Ask what would happen to live redirects and printed codes if the product were sold or closed." },
          { title: "Compare With Flexibility", body: "Set the offer beside a subscription you could change or cancel, and decide which risks you prefer to carry." },
        ],
      },
      {
        heading: "Warning Signs And Sensible Habits",
        body: [
          "Some patterns deserve a second look in any lifetime offer: vague wording about future features, limits that can be changed by the seller without notice, and support described only in general terms. None of these proves a bad deal, but each is worth a direct written question.",
          "Whatever you choose, keep good habits that reduce dependence on any one decision. Keep a record of your important links and their destinations, avoid printing links you cannot redirect, and review access when people leave the business. These habits make a link setup resilient regardless of how it is paid for.",
        ],
        bullets: [
          "Vague promises about future features",
          "Limits the seller can change without notice",
          "Support described only in general terms",
          "No clear route to export your data",
        ],
      },
    ],
    faqs: [
      {
        q: "Is A Lifetime Offer Always Better Value Than A Subscription?",
        a: "Not necessarily. It depends on the written terms, how long you expect to use the product and how much flexibility you are giving up.",
      },
      {
        q: "Does PRL.gg Have A Lifetime Deal?",
        a: `No. PRL.gg workspaces run on subscription plans. Any future lifetime offer would be published on this page with its terms. Book a call at ${BOOK} to ask about plans.`,
      },
      {
        q: "Can A PRL.gg Plan Be Changed Or Cancelled?",
        a: "Yes. Plans can be changed or cancelled in the app, and invoice details can be added.",
      },
      {
        q: "What Is The Most Important Question To Ask About Any Lifetime Offer?",
        a: "Ask exactly what lifetime and access mean in writing, including limits, future features and support.",
      },
      {
        q: "Why Should Link Owners Think About Continuity?",
        a: "Printed QR codes and shared short links depend on the service that redirects them, so the provider's long-term plans matter whatever you pay.",
      },
      {
        q: "Where Can I Find PRL.gg Plan Names And Prices?",
        a: `They are not published on this site. Plans are discussed directly, so the clearest route is to book a call at ${BOOK}, where you can pick a time or meet straight away.`,
      },
      {
        q: "What Habits Protect My Links Whatever I Pay?",
        a: "Keep a record of important links and their destinations, avoid printing links you cannot redirect, and review who has access when people leave.",
      },
    ],
    related: ["pricing", "product/link-expiration", "product/qr-code-generator", "deals/startup-small-business"],
    status: "needs-client-input",
    indexable: false,
  },

  // ---------------------------------------------------------------- Startup & SMB
  {
    slug: "deals/startup-small-business",
    category: "deals",
    template: "company",
    title: "Startup Small Business",
    seoTitle: "PRL.gg For Startups And Small Businesses",
    description:
      "No PRL.gg startup or small business offer is published. Here is a lean link setup for small teams: a few saved places, clear slugs and one shared workspace.",
    eyebrow: "Startups",
    intro:
      "PRL.gg has not published a startup or small business programme. Small teams do not need an elaborate setup to get good results from short links, and this page describes a lean one.",
    audience: "Founders and small teams with limited time for marketing operations.",
    intent: "commercial",
    capabilities: ["plans", "support", "custom-slugs", "utm", "qr", "team", "extension"],
    sections: [
      {
        heading: "PRL.gg's Own Startup Offer",
        body: [
          `No startup or small business offer is published for PRL.gg plans. If such a programme is introduced, its terms and eligibility will be on this page. To talk about what would suit a small team, book a call at ${BOOK}.`,
        ],
      },
      {
        heading: "A Setup You Can Finish In An Afternoon",
        body: [
          "Start with three or four saved places in the UTM library for the channels you actually use, perhaps email, Instagram, WhatsApp and print. Every link built after that is tagged consistently with no extra thought. Pick a simple slug convention, such as product name then channel, and stick to it.",
        ],
        bullets: [
          "Three or four saved places",
          "A single slug convention",
          "QR codes for anything printed",
          "One shared workspace",
        ],
      },
      {
        heading: "Small Team, Clear Access",
        body: [
          "Even with two or three people, roles help. An Owner and one or two Members is often enough, with Viewer access for an adviser or investor who wants to see results without editing anything.",
        ],
      },
      {
        heading: "Making Links Where You Work",
        body: [
          "The PRL.gg browser extension is available from the extension download page, which suits small teams who create links while writing posts or emails rather than in a dedicated session.",
        ],
      },
      {
        heading: "Growing Without Starting Again",
        body: [
          "The value of a lean setup is that it scales without rework. When the team grows, add people with the role they need rather than sharing logins. When campaigns multiply, group links into campaigns so each initiative reads as one number. When link volume rises, bulk upload from a spreadsheet creates many links, slugs, campaigns, UTM sets and QR codes in one pass.",
          "A PRL.gg Profile can also give a small business a simple link-in-bio page, with links, social icons and a cover photo, without building a separate site. The support page in the app is there to request help and follow request status, and a call can be booked if you want to talk through how a small team might use PRL.gg before deciding on a plan. Starting small and adding structure only when it is needed keeps the tool working for you rather than the other way round.",
        ],
      },
      {
        heading: "Launching Your First Campaign As A Small Team",
        body: [
          "A small team's first campaign is often a product launch or an opening announcement. The steps below keep it light while still producing numbers you can trust.",
        ],
        steps: [
          { title: "Name The Campaign", body: "Create one campaign for the launch so every link adds up to a single result." },
          { title: "Pick Your Places", body: "Use the three or four saved places you set up, and switch to a link for each place on the UTM Tracking step." },
          { title: "Add A QR Code For Print", body: "Download the code for flyers, packaging or a shop counter from the matching short link." },
          { title: "Share Straight From PRL.gg", body: "Copy or share each link to WhatsApp, Instagram, LinkedIn, email or SMS without retyping." },
          { title: "Read The Daily Notification", body: "Let the daily summary tell you which link is busiest, rather than checking reports every hour." },
        ],
      },
      {
        heading: "Small-Team Checklists And Pitfalls",
        body: [
          "Before launch, make sure everyone is signed in with their own account and the right role, and that each destination has been tested. On launch day, one person can watch the live counts while the others get on with the launch itself.",
          "A week later, look at traffic sources and devices for the campaign, and at which places earned their keep. Small teams most often trip over two things: building links ad hoc with no slug convention, which makes the list hard to search later, and adding every channel at once rather than measuring the few that matter.",
        ],
        bullets: [
          "Before: own accounts, right roles, tested pages",
          "Launch day: one person on live counts",
          "A week later: sources, devices and which places worked",
        ],
      },
    ],
    faqs: [
      {
        q: "Do Small Teams Need Bulk Upload Straight Away?",
        a: "Usually not. Creating a link for each saved place covers most early campaigns; bulk upload becomes useful as link volume grows.",
      },
      {
        q: "How Can A Small Team Keep Up With Results Without Daily Reporting?",
        a: "One daily notification summarises clicks across your links and names the busiest one.",
      },
      {
        q: "Does PRL.gg Have A Startup Programme Or Discount?",
        a: `Not at present. If one is introduced, its terms and eligibility will be published here. Book a call at ${BOOK} to discuss plans.`,
      },
      {
        q: "What Is The Minimum Useful Setup For A Small Team?",
        a: "A few saved UTM places, a consistent slug convention and QR codes for printed material cover most needs.",
      },
      {
        q: "Can An Adviser See Results Without Editing Links?",
        a: "Yes. The Viewer role gives read access.",
      },
      {
        q: "Can A Small Business Use PRL.gg For A Link-In-Bio Page?",
        a: "Yes. A PRL.gg Profile can hold links, social icons, blocks and a cover photo, with templates and a live mobile and desktop preview.",
      },
      {
        q: "Where Do Small Teams Get Help If They Are Stuck?",
        a: `The in-app Support page lets you request help and follow its status. To talk through plans for a small team, book a call at ${BOOK}.`,
      },
    ],
    related: ["product/utm-tracking", "product/qr-code-generator", "security/roles-explained", "deals/lifetime-deal"],
    status: "needs-client-input",
    indexable: false,
  },

  // ---------------------------------------------------------------- World Productivity Day
  {
    slug: "deals/world-productivity-day",
    category: "deals",
    template: "company",
    title: "World Productivity Day",
    seoTitle: "World Productivity Day: Save Time On Link Work",
    description:
      "PRL.gg has no World Productivity Day offer published. Learn which bulk tools, saved UTM places and group edits take the repetition out of link management.",
    eyebrow: "Productivity",
    intro:
      "There is no World Productivity Day offer published for PRL.gg plans. In keeping with the day, this page is about the PRL.gg features that remove repetitive link work.",
    audience: "Marketing operations staff and anyone who creates links in volume.",
    intent: "commercial",
    capabilities: ["plans", "support", "bulk", "utm", "link-dashboard", "create-link-steps"],
    sections: [
      {
        heading: "PRL.gg's Own Productivity Offer",
        body: [
          `PRL.gg has not announced a World Productivity Day promotion. If one is introduced, its terms will be listed on this page. For plan questions, book a call at ${BOOK}.`,
        ],
      },
      {
        heading: "Stop Retyping UTM Values",
        body: [
          "Saved places keep each source's usual medium, spots and terms. On the UTM Tracking step you can switch from one link to a link for each place, so a newsletter, three social channels and a QR code are created together with the right tags.",
          "Saved places can be edited in a table and imported from Excel or CSV, so an existing tagging sheet does not have to be rebuilt.",
        ],
      },
      {
        heading: "Create And Edit In Bulk",
        body: [
          "Bulk upload generates many links, slugs, campaigns, UTM sets and QR codes from one file. Once links exist, a whole group can be edited from the links list: change shared details, add places, or untick ones to remove.",
        ],
        steps: [
          { title: "Download The Sample", body: "Take the Excel or CSV sample and read the column guide." },
          { title: "Fill In Your Rows", body: "One row per link, with destination, slug and tracking." },
          { title: "Upload And Review", body: "Generate the links, then group-edit anything that needs adjusting." },
        ],
      },
      {
        heading: "Fewer Status Meetings",
        body: [
          "The At a glance row answers routine questions, such as how many clicks this week and which links end soon, without anyone building a report.",
        ],
      },
      {
        heading: "Finding The Time That Is Being Lost",
        body: [
          "Before adding any new process, look at where link work currently stalls. Common culprits are rebuilding the same UTM tags by hand, recreating links that already exist under a different slug, and chasing colleagues to find out who made a link. Saved places address the first, the links list search and filters address the second, and the created-by and last-edited-by details address the third.",
          "The source check also saves time indirectly. If utm_source does not match the chosen Source, PRL.gg warns before saving and offers one-click fixes, which prevents the slower work of cleaning up mis-tagged reports weeks later. Small fixes like these add up across a team, and they are worth reviewing once a year, which is as good a use of World Productivity Day as any.",
        ],
      },
      {
        heading: "A One-Day Link Efficiency Review",
        body: [
          "World Productivity Day is a fitting excuse to spend a few hours removing friction that the team has learned to live with. Treat it as a short, focused review rather than a rebuild.",
        ],
        steps: [
          { title: "Note The Repeated Tasks", body: "Ask each person which link task they repeat most often in a typical week." },
          { title: "Fill The UTM Library", body: "Turn any tagging sheet into saved places by importing it from Excel or CSV." },
          { title: "Try One Bulk Upload", body: "Recreate an upcoming campaign from the sample file and compare the time it takes with building links one by one." },
          { title: "Clean Up With Group Edits", body: "Select a set of similar links in the list and update their shared details together." },
          { title: "Set Up The Daily Summary", body: "Rely on the daily click notification and the At a glance row in place of a routine status report." },
        ],
      },
      {
        heading: "Measuring The Effect, And Traps To Avoid",
        body: [
          "Before the review, agree what better looks like: fewer source warnings, fewer duplicate links or less time spent on reports. On the day, Team activity shows links made and edited per person, which gives a baseline to come back to.",
          "A month later, look again at the same measures. The usual productivity trap is automating a muddled process, for instance bulk uploading a spreadsheet whose sources and mediums were never agreed. Another is adding steps for their own sake; the aim is fewer clicks for the team, not more process.",
        ],
        bullets: [
          "Before: agree what better means",
          "On the day: a Team activity baseline",
          "A month on: the same measures compared",
        ],
      },
    ],
    faqs: [
      {
        q: "Can I Import An Existing Tagging Spreadsheet?",
        a: "Yes. Saved places in the UTM library can be imported from Excel or CSV and then edited in a table.",
      },
      {
        q: "Is There A Way To See How Much Link Work Each Person Does?",
        a: "Team activity shows each person's days active, links made and edited, QR codes, campaigns and clicks on their links over 7, 30 or 90 days.",
      },
      {
        q: "Is There A PRL.gg World Productivity Day Offer?",
        a: `No offer is published. If one is introduced it will appear here. Book a call at ${BOOK} to ask about plans.`,
      },
      {
        q: "Can I Create A Link For Each Channel In One Step?",
        a: "Yes. On the UTM Tracking step, switch to a link for each place and choose the places you need.",
      },
      {
        q: "Can I Edit Many Existing Links At Once?",
        a: "Yes. A group of links can be edited together from the links list.",
      },
      {
        q: "How Does The Source Check Save Time Later?",
        a: "If utm_source does not match the chosen Source, PRL.gg warns before saving and offers one-click fixes, which avoids cleaning up mis-tagged reports weeks afterwards.",
      },
      {
        q: "Can I Download My Links To Work On Them In A Spreadsheet?",
        a: "When there are more than 50 links, the list can be downloaded as a ready Bulk Upload file.",
      },
    ],
    related: ["product/bulk-link-creation", "product/utm-tracking", "organization/team-link-workflows", "deals/back-to-business"],
    status: "needs-client-input",
    indexable: false,
  },

  // ---------------------------------------------------------------- Halloween
  {
    slug: "deals/halloween",
    category: "deals",
    template: "company",
    title: "Halloween",
    seoTitle: "Halloween QR Codes On Printed Material",
    description:
      "No PRL.gg Halloween offer is published. See how themed QR codes on posters, packaging and event flyers can be coloured to match and still scan reliably.",
    eyebrow: "Halloween",
    intro:
      "PRL.gg has not published a Halloween offer. Halloween is a visual occasion, with posters, packaging and event flyers in dark colours, so this page covers QR codes that fit the theme and still scan.",
    audience: "Venues, event organisers, retailers and brands with Halloween print.",
    intent: "commercial",
    capabilities: ["plans", "support", "qr", "expiry", "destination-edit", "analytics"],
    sections: [
      {
        heading: "PRL.gg's Own Halloween Offer",
        body: [
          `There is no Halloween promotion for PRL.gg plans at the moment. If one is introduced, its terms will be shown on this page. To discuss plans, book a call at ${BOOK}.`,
        ],
      },
      {
        heading: "Themed, But Scannable",
        body: [
          "QR colours can be set in PRL.gg, and its QR designs are scan-tested before they are offered. Orange on black looks right for Halloween, but keep strong contrast between the code and its background, and test a printed proof under the dim lighting many Halloween events use.",
          "A branded frame can carry a short call to action, such as the event name, so people know what they are scanning.",
        ],
      },
      {
        heading: "After 31 October",
        body: [
          "Halloween posters often stay up for days. Point the link at a thank-you page, photo gallery or next event once the night is over. Because the QR code encodes the short link, the printed code follows the new destination.",
          "If a ticket or offer link should stop entirely, give it an expiry date instead.",
        ],
      },
      {
        heading: "Which Poster Worked",
        body: [
          "Give each placement, such as shop window, flyers and packaging, its own short link and code. Scans appear in analytics like any other source, so you can see which print earned its place.",
        ],
        bullets: [
          "Theme colours with strong contrast",
          "A branded frame with a short prompt",
          "A new destination after the night",
          "A code per placement",
        ],
      },
      {
        heading: "Halloween Events And Limited Tickets",
        body: [
          "Many Halloween campaigns are events with limited capacity, such as a party, a themed menu or a family trail. If places are limited, a click limit on the booking link closes it after a set number of visits, with some headroom above capacity since not every visit becomes a booking. Where the deadline matters more than the headcount, an expiry date set for the start of the event is the better fit.",
          "For trick-or-treat style promotions in shops, where each visitor scans a code on the way in, the same short link can sit behind the code on every door sticker while the destination changes each evening if the offer rotates. Use a single Halloween campaign so the whole occasion reads as one number. The time-wise heatmap on link details then shows when people actually scanned, which helps with staffing and timing next October.",
        ],
      },
      {
        heading: "From Design To Print, Step By Step",
        body: [
          "Halloween print usually goes to the printer early in October, so the links behind it need to be settled before the artwork is signed off.",
        ],
        steps: [
          { title: "Create A Link Per Placement", body: "Make separate short links for the window poster, flyers and packaging, all in one Halloween campaign." },
          { title: "Choose Colours For Contrast", body: "Set the QR colours to suit the artwork while keeping a dark code on a light area, or a clear equivalent." },
          { title: "Add A Branded Frame", body: "Use the frame for a short prompt such as the event name, so people know why to scan." },
          { title: "Download The Right Format", body: "Take SVG for large print and PNG for digital artwork." },
          { title: "Proof Under Event Lighting", body: "Scan a printed proof in the dim light of the venue before approving the full run." },
        ],
      },
      {
        heading: "The Night Itself And The Morning After",
        body: [
          "Before the night, scan every printed code on more than one phone and confirm each destination works. During the event, live click counts show whether scanning is actually happening, which is useful if a poster needs moving to a better-lit spot.",
          "The next morning, change destinations to the gallery or next event and review scans by placement. Common Halloween mistakes are low-contrast codes that look striking but scan poorly, and a single code for every placement, which leaves no way of knowing which piece of print earned its cost.",
        ],
        bullets: [
          "Before: every code scanned, destinations working",
          "During: live counts and poster placement",
          "After: destinations changed, scans compared by placement",
        ],
      },
    ],
    faqs: [
      {
        q: "Which QR Format Suits Large Halloween Posters?",
        a: "SVG scales cleanly for large print, while PNG suits digital artwork. A branded frame is also available.",
      },
      {
        q: "Can I Tell Whether People Scanned The Poster Or The Flyer?",
        a: "Yes, if each placement has its own short link and code. Scans appear in analytics like any other source.",
      },
      {
        q: "Does PRL.gg Have A Halloween Deal?",
        a: `None is published. Should one be introduced, it will be listed here. Book a call at ${BOOK} for plan questions.`,
      },
      {
        q: "Can I Change The Colours Of A PRL.gg QR Code?",
        a: "Yes. QR colours can be set, and designs are scan-tested before being offered.",
      },
      {
        q: "Will A Halloween Poster's QR Code Still Work In November?",
        a: "Yes, unless you set it to expire. You can also change its destination to something more useful after the event.",
      },
      {
        q: "How Can A Halloween Booking Link Close When Places Run Out?",
        a: "Set a click limit on the booking link. PRL.gg disables it after the set number of clicks, so leave headroom above capacity because not every visit becomes a booking.",
      },
      {
        q: "Should Every Halloween Placement Share One QR Code?",
        a: "It is better to give each placement its own link and code, otherwise there is no way to tell which piece of print drew the scans.",
      },
    ],
    related: ["product/qr-code-generator", "destinations/seasonal-destination-swaps", "product/link-expiration", "deals/christmas"],
    status: "needs-client-input",
    indexable: false,
  },

  // ---------------------------------------------------------------- Secret deal
  {
    slug: "deals/secret-deal",
    category: "deals",
    template: "company",
    title: "Secret Deal",
    seoTitle: "PRL.gg Secret Deal And Invitation-Only Links",
    description:
      "PRL.gg has no invitation programme published. Learn how invitation-only offers are typically protected with passwords, click limits and expiry dates.",
    eyebrow: "Invitation Only",
    intro:
      "No invitation-only or secret offer is published for PRL.gg plans. Invitation-only offers are a common tactic, though, and PRL.gg's own link controls are well suited to keeping such a link in the right hands.",
    audience: "Brands running private offers for subscribers, members or VIP customers.",
    intent: "commercial",
    capabilities: ["plans", "support", "password", "click-limit", "expiry", "geo-rules", "analytics"],
    sections: [
      {
        heading: "PRL.gg's Own Secret Deal",
        body: [
          `PRL.gg does not have a published invitation programme, and this page does not describe a hidden offer. If an invitation-only offer is ever introduced, its terms will be stated here. For questions about plans, book a call at ${BOOK}.`,
        ],
      },
      {
        heading: "How Invitation-Only Links Are Protected",
        body: [
          "A private offer leaks when its link is forwarded. Three PRL.gg controls make that harder. A password means visitors must enter it before the redirect resolves. A click limit closes the link after a set number of visits, or after one for a personal invitation. An expiry date ends the offer on schedule.",
          "Where the offer is limited to one market, country rules can allow only visitors from that country.",
        ],
        bullets: [
          "Password before the redirect",
          "Click limit or one-time link",
          "Expiry date and time",
          "Country rules for regional offers",
        ],
      },
      {
        heading: "Changing The Password If It Spreads",
        body: [
          "If a password is shared more widely than intended, change or remove it at any time without reissuing the link. Protected links still record analytics, so an unexpected spike in clicks is visible.",
        ],
      },
      {
        heading: "Telling Members Apart",
        body: [
          "For a members' offer sent through several groups, give each group its own slug. The reports then show which group used the invitation, and a single group's link can be disabled without affecting the others.",
        ],
      },
      {
        heading: "Keeping A Private Offer Private",
        body: [
          "The strongest protection is often the simplest: send each group its own link, protect it with a password shared through a separate channel, and close it with an expiry date. If the link reaches the wrong audience, disable it instantly and send a new one to the intended group, leaving everyone else's invitation untouched.",
          "Analytics help you notice leaks early. The referrers and countries reports show where visits are coming from, and a sudden spread of countries or unfamiliar referring sites suggests the link has been posted somewhere public. Because protected links still record analytics, you can see this without removing the protection. Taken together, these controls let a brand run a private offer with a reasonable level of confidence, while being honest that no link protection can stop a determined person from sharing a password.",
        ],
      },
      {
        heading: "Sending An Invitation-Only Offer, Step By Step",
        body: [
          "A private offer is only as private as the way it is sent. Work out who should receive it and how they will be told the password before creating anything.",
        ],
        steps: [
          { title: "Define The Groups", body: "List each audience, such as subscribers, members or long-standing customers, that should receive its own link." },
          { title: "Create A Link Per Group", body: "Give each group a slug of its own, all pointing at the private offer page." },
          { title: "Choose The Protection", body: "Add a password, a click limit or an expiry date to each link, depending on what limits the offer." },
          { title: "Plan The Password Channel", body: "Send the password separately from the link, for example the link by email and the password by SMS." },
          { title: "Brief Whoever Answers Questions", body: "Make sure support knows how to tell a genuine member from someone who found a forwarded link." },
        ],
      },
      {
        heading: "Launch Checks And The Review Afterwards",
        body: [
          "Before sending, open each protected link in a private browser window and enter the password as a member would. On the day of sending, watch each group's clicks and the countries report; an unexpected market or referring site is often the first sign of a leak.",
          "Once the offer closes, compare groups to see who responded, and review Link history for any password changes made along the way. Typical mistakes are putting the password in the same message as the link, and sending one link to every group, which means a single leak forces the whole offer to close.",
        ],
        bullets: [
          "Before: each link tested with its password",
          "Sending day: clicks, countries and referrers per group",
          "After: groups compared, Link history reviewed",
        ],
      },
    ],
    faqs: [
      {
        q: "Is There A Secret PRL.gg Deal?",
        a: `No invitation-only offer is published. If one is introduced its terms will be on this page. Book a call at ${BOOK} to discuss plans.`,
      },
      {
        q: "Do Password-Protected Links Still Show Analytics?",
        a: "Yes. Protected links continue to record analytics.",
      },
      {
        q: "Which Control Should I Choose For A Private Offer?",
        a: "Each control does its own job: a password asks visitors for a word before the redirect, a click limit disables a link after a set number of clicks, and an expiry date disables it at a set time. Choose the one that matches how your offer is limited.",
      },
      {
        q: "Can I Restrict A Members' Offer To One Country?",
        a: "Yes. Link protection can allow or block visitors by country.",
      },
      {
        q: "What Should I Do If An Invitation Link Appears Publicly?",
        a: "Change the password, or disable that group's link instantly and send a new one to the intended members.",
      },
    ],
    related: ["product/password-protection", "security/click-limits", "security/country-restrictions", "security/expiring-links-for-promotions"],
    status: "needs-client-input",
    indexable: false,
  },
];

export default pages;
