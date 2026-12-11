import type { PageEntry } from "../types";

const pages: PageEntry[] = [
  {
    slug: "industries/real-estate",
    category: "industries",
    template: "industry",
    title: "Real Estate",
    seoTitle: "Short Links And QR Codes For Real Estate Marketing",
    description: "Trackable short links and QR codes for property listings, brochures, site boards and portal ads, so agents can see which marketing brings buyers in.",
    eyebrow: "Real Estate",
    intro: "Property marketing lives in two worlds at once: printed boards and brochures outside, listings and messages online. PRL.gg gives every listing a clean short link and QR code that work in both, and shows which channel actually brought the enquiry.",
    audience: "Estate agents, letting agents, developers and property marketing teams.",
    intent: "commercial",
    capabilities: ["shortening", "custom-slugs", "qr", "destination-edit", "multi-slugs", "analytics", "bulk", "expiry", "password"],
    sections: [
      {
        heading: "One Listing, Many Places It Gets Seen",
        body: [
          "A single property might appear on a for-sale board, in a window card, in a printed brochure, in a portal advert and in a WhatsApp message to a waiting buyer. Without separate links, all of that interest arrives looking the same, and it is hard to say whether the board or the brochure did the work.",
          "With PRL.gg you can point several slugs at the same listing page, for example PRL.gg/elm-road-board, PRL.gg/elm-road-brochure and PRL.gg/elm-road-wa. Each one reports on its own, so the click timeline, devices and countries for the board can be read separately from the brochure.",
        ],
      },
      {
        heading: "Site Boards And Brochures That Stay Current",
        body: [
          "Printed material is the expensive part of property marketing, and listings change: a price is revised, a virtual tour is added, a plot sells. Because a PRL.gg QR code encodes the short link rather than the final page, you can change the destination and every printed board keeps working without a reprint.",
          "QR codes download as PNG or SVG, can be given a branded frame and colours, and are scan-tested before they are offered. SVG suits large site boards on new developments, where the code needs to stay sharp at size.",
        ],
        bullets: [
          "Example: a development board QR that first opens a register-interest page, then the show-home booking page once it opens.",
          "Example: a window card that moves to a 'similar properties' page once the listing goes under offer.",
        ],
      },
      {
        heading: "New Developments And Large Portfolios",
        body: [
          "Developers and larger agencies often need dozens or hundreds of links at once: one per plot, per unit type or per marketing channel. Bulk upload takes a CSV or Excel file and creates the slugs, UTM sets, campaigns and QR codes in one pass, with a history of who uploaded what and how many rows succeeded.",
          "Grouping those links into a campaign, such as a phase launch, lets the whole release be read as one number while each plot or channel can still be opened individually.",
        ],
      },
      {
        heading: "Sharing Documents With The Right Buyers",
        body: [
          "Some property material is not meant for everyone, such as an early price list for registered buyers or a floor-plan pack for a private viewing. A link can carry a password, an expiry date, or a click limit, and can be switched off once the window has passed.",
        ],
        note: "These protections control access to the link. They are not a substitute for your own document-handling policies.",
      },
      {
        heading: "Worked Example: Launching A Single Property",
        body: [
          "This is an illustrative example rather than a real listing. An agent takes on a three-bedroom house and wants to know, a fortnight in, whether the board, the brochure or the portal advert is pulling its weight. The setup below takes a few minutes and gives a clean answer by the first price review.",
        ],
        steps: [
          { title: "Choose One Destination", body: "Decide where interest should land, usually the listing page on your own site or the portal listing, and paste it once. Test destination confirms the page loads and shows its name." },
          { title: "Create A Slug Per Placement", body: "Make PRL.gg/oak-lane-board, PRL.gg/oak-lane-brochure, PRL.gg/oak-lane-window and PRL.gg/oak-lane-wa, all pointing at the same page." },
          { title: "Download The Print Codes", body: "Take SVG for the board and window card, PNG for the brochure artwork, and print the readable slug beneath each code for people who prefer to type." },
          { title: "Review Before The Price Conversation", body: "Open each link's analytics and compare clicks, unique visitors and the clicks heatmap. A vendor discussion goes better with evidence than with impressions." },
        ],
      },
      {
        heading: "Mistakes That Make Property Links Hard To Read",
        body: [
          "Most of the confusion in agency link reporting comes from a few habits rather than from the tools themselves. Avoiding them keeps the numbers meaningful from one instruction to the next.",
        ],
        bullets: [
          "Reusing one generic link on every board, so a busy road and a quiet cul-de-sac look identical in the figures.",
          "Pointing a QR code at a portal URL directly, which breaks once the listing is withdrawn and cannot be repointed.",
          "Leaving a sold property's board code pointing at a page that now says 'no longer available' instead of similar homes nearby.",
          "Forgetting to set an expiry on an early-access price list, so it keeps circulating after launch day.",
        ],
      },
    ],
    faqs: [
      { q: "What Should A Sold Board's QR Code Lead To?", a: "Usually a page of similar properties or a free valuation request. Change the destination on the day the sale agrees and the board keeps working for the agency until it comes down." },
      { q: "Can Lettings And Sales Teams Share One Workspace?", a: "Yes. Team roles decide who can create, edit, disable or only view links, and the Links list can be filtered by the person who created each link." },
      { q: "Can I Change Where A Site-Board QR Code Goes After It Is Installed?", a: "Yes. The QR code points at your PRL.gg short link, so updating the link's destination changes where every scan lands. The board itself does not need to change." },
      { q: "Does PRL.gg Connect To Property Portals Or A CRM?", a: "No portal or CRM integrations are documented. You paste the destination URL, whether that is a portal listing or your own site, and PRL.gg handles the short link, QR code and click reporting." },
      { q: "How Do I Tell Whether A Board Or A Brochure Brought More Interest?", a: "Give each its own slug pointing at the same listing. Analytics then shows clicks and unique visitors for each one, including scans from the QR codes." },
      { q: "Can I Prepare Links For A Whole Development At Once?", a: "Yes. Bulk upload accepts a CSV or Excel file and creates links, slugs, UTM tags, campaigns and QR codes together, which suits phase launches with many plots." },
    ],
    related: ["use-cases/qr-enabled-brochures", "qr-codes/qr-codes-for-brochures", "product/bulk-link-creation", "security/sharing-proposals-and-pricing", "use-cases/lead-generation"],
    status: "verified",
  },
  {
    slug: "industries/ecommerce",
    category: "industries",
    template: "industry",
    title: "Ecommerce",
    seoTitle: "Trackable Links For E-Commerce Promotions",
    description: "Short links for online shops: track promotions, ads, influencer traffic and coupon codes, and expire sale links automatically when the offer ends.",
    eyebrow: "E-Commerce",
    intro: "Online shops send traffic from more places than they can easily count: ads, emails, creators, messaging apps and the packaging itself. PRL.gg gives each of those a clear short link, so promotions can be read by channel, creator and coupon.",
    audience: "Online retailers, D2C brands and e-commerce marketing teams.",
    intent: "commercial",
    capabilities: ["shortening", "custom-slugs", "multi-slugs", "utm", "crediting", "campaigns", "analytics", "expiry", "click-limit", "qr"],
    sections: [
      {
        heading: "Promotions You Can Read Channel By Channel",
        body: [
          "A seasonal sale usually goes out through a newsletter, paid social, an SMS blast and a few creator posts in the same week. If they all share one URL, the shop's own analytics may only show a spike, not its cause.",
          "PRL.gg lets you create one slug per channel for the same sale page and attach UTM parameters as you build each link. The UTM builder shows every tag as it is added, and a source check warns you if, say, the source says WhatsApp but you picked Facebook.",
        ],
        bullets: [
          "Example: PRL.gg/winter-mail, PRL.gg/winter-ig and PRL.gg/winter-sms all pointing at the same collection page.",
          "Example: a campaign called 'Winter sale' that totals every one of those links into one figure.",
        ],
      },
      {
        heading: "Creators, Affiliates And Coupon Codes",
        body: [
          "When creators and affiliates promote products, the hard part is knowing whose audience actually clicked. PRL.gg can credit links to a referrer, an affiliate or a coupon code using utm_referral, utm_affiliate and utm_coupon_code, and the dashboard and reports show your top referrers, affiliates and coupons.",
          "The UTM library keeps a Referrers tab and an Affiliates tab, so you can add people once, bulk import them, and see each person's links and clicks in one place. A campaign can also carry a default coupon code.",
        ],
      },
      {
        heading: "Flash Sales That Close On Time",
        body: [
          "A link to a flash offer that keeps working after the offer ends creates awkward conversations. Set an expiry date and time when you create the link and PRL.gg disables it automatically. If the sale is extended, the same link can be reactivated rather than reissued.",
          "A click limit is useful for small allocations, such as the first set of early-access visitors to a limited drop.",
        ],
      },
      {
        heading: "Packaging Inserts And Parcels",
        body: [
          "The parcel is a marketing channel too. A QR code on an insert card can lead to a reorder page, care instructions or a review request, and because it encodes the short link you can change the destination between print runs or seasons. Scans appear in analytics alongside every other source.",
        ],
      },
      {
        heading: "A Recommended Setup For A Seasonal Sale",
        body: [
          "The steps below suit a small shop running a sale across email, social, SMS and a few creators. They take an afternoon to set up and make the post-sale review straightforward.",
        ],
        steps: [
          { title: "Create The Campaign First", body: "Make a campaign named after the sale and, if you are using one, give it a default coupon code. Every link you add later is totalled there." },
          { title: "Save Your Usual Places", body: "Add newsletter, Instagram, SMS and each creator to the UTM library as saved places, so their source and medium fill in automatically." },
          { title: "Build One Link Per Place", body: "On the UTM Tracking step, switch to a link for each place. PRL.gg generates the set at once and warns if a source does not match its URL." },
          { title: "Add An Expiry", body: "Set the end date and time of the sale on every link in the set, so nothing keeps promising a discount after it has finished." },
          { title: "Read The Result By Channel", body: "After the sale, compare each place's clicks and unique visitors, and check the top coupons and affiliates in the reports. Orders and revenue remain in your shop's own reporting." },
        ],
      },
      {
        heading: "Worked Example: A Product Recall Notice On Packaging",
        body: [
          "An illustrative scenario. A small homeware brand prints a QR code on every box, normally leading to care instructions at PRL.gg/care-mugs. When a batch issue is found, the brand repoints that link to a recall notice page for the affected period, so customers who scan existing boxes see the notice straight away. Once the matter is resolved, the link goes back to the care page.",
          "The clicks timeline shows how many scans the notice received and when, which helps the team judge whether the message reached customers. PRL.gg does not contact customers or manage the recall itself; it makes sure the printed code leads somewhere current. Link history records each change, so the team can see exactly when the destination switched.",
        ],
      },
    ],
    faqs: [
      { q: "Can I Bulk-Create Links For A Whole Catalogue?", a: "Yes. Bulk upload accepts a CSV or Excel file with one row per product and creates the links, UTM tags, campaigns and QR codes together." },
      { q: "Will PRL.gg Tell Me How Much A Channel Sold?", a: "No. PRL.gg reports clicks, unique visitors and their sources. Sales figures stay in your shop platform, where UTM tags on each link can help you match them up." },
      { q: "Does PRL.gg Plug Into My Shop Platform?", a: "No shop-platform integrations are documented. PRL.gg works with any destination URL, so you create links to your product or collection pages and track the clicks on PRL.gg's side." },
      { q: "Can I See Which Influencer Sent The Most Clicks?", a: "Yes, if each creator has their own link credited to them as a referrer or affiliate. Reports then list top referrers and affiliates by clicks." },
      { q: "Will An Expired Sale Link Keep Working?", a: "No. Once the expiry passes, PRL.gg disables the link. You can extend or reactivate it later without creating a new one." },
      { q: "Do Clicks From Link Previews Inflate My Numbers?", a: "PRL.gg counts a short link opened once as one click; browser prefetching or a restored sleeping tab does not add extra clicks." },
    ],
    related: ["use-cases/product-promotions", "use-cases/influencer-campaigns", "product/referral-and-affiliate-tracking", "security/expiring-links-for-promotions", "qr-codes/qr-codes-for-product-packaging"],
    status: "verified",
  },
  {
    slug: "industries/events",
    category: "industries",
    template: "industry",
    title: "Events",
    seoTitle: "Links And QR Codes For Event Registration And Info",
    description: "QR-enabled short links for event invitations, registrations, tickets and on-site information, with expiring registration links and per-channel tracking.",
    eyebrow: "Events",
    intro: "An event has a life cycle: invitations, registration, reminders, the day itself and the follow-up. PRL.gg gives each stage a readable link and QR code, and lets registration close itself when the deadline passes.",
    audience: "Event organisers, conference teams, venues and community groups.",
    intent: "commercial",
    capabilities: ["shortening", "custom-slugs", "qr", "expiry", "click-limit", "destination-edit", "multi-slugs", "analytics", "profiles", "sharing", "campaigns", "crediting"],
    sections: [
      {
        heading: "Before The Doors Open",
        body: [
          "Invitations go out by email, messaging apps, social posts and printed flyers. A readable slug such as PRL.gg/summit-rsvp is easy to say on a call or print on a poster, and separate slugs for each invitation channel show where registrations are actually coming from.",
          "One-tap sharing sends a link straight to WhatsApp, LinkedIn, email or SMS, which helps volunteers and speakers spread the word without retyping anything.",
        ],
      },
      {
        heading: "Registration With A Built-In Deadline",
        body: [
          "Registration links can be given an expiry date and time so they close on schedule, and a click limit can cap access for a small session or a guest-list allocation. If you decide to reopen registration, extend or reactivate the same link instead of sending a new one.",
        ],
        bullets: [
          "Example: an early-bird link that expires at midnight on a set date.",
          "Example: a workshop sign-up link limited to a fixed number of clicks.",
        ],
      },
      {
        heading: "On The Day: Signage That Can Change",
        body: [
          "Venue signage, lanyards and table cards are printed in advance, but schedules shift. A QR code that encodes a PRL.gg short link can be redirected to an updated agenda, a room change notice or a live stream after the signs are already up.",
          "For a festival or multi-day event, an Event profile page can collect the schedule, map, tickets and social links in one place, with analytics on which links visitors tap.",
        ],
      },
      {
        heading: "Afterwards: Reading The Whole Event",
        body: [
          "Grouping the event's links into a campaign gives one total alongside each channel. The timeline and heatmap show when interest rose, which helps plan send times for next year's invitations.",
        ],
      },
      {
        heading: "Speakers, Sponsors And Partner Promotion",
        body: [
          "Speakers and partners often promote an event to their own audiences. Giving each one a link credited to them as a referrer shows whose followers registered interest, which is useful when deciding who to invite back or how to thank a sponsor. The figures appear in the dashboard and reports alongside every other channel, so the organising team reads one consistent picture.",
        ],
      },
      {
        heading: "Worked Example: A One-Day Conference",
        body: [
          "This illustrative plan follows a fictional regional conference from first announcement to the thank-you email. It shows how a small organising team might arrange its links so that each stage can be read on its own.",
        ],
        steps: [
          { title: "Announcement", body: "Create PRL.gg/summit-rsvp and separate slugs for the mailing list, LinkedIn and partner newsletters, grouped in a campaign called after the event." },
          { title: "Early Bird", body: "Add PRL.gg/summit-early with an expiry at the end of the early-bird window. When it closes, the main registration link carries on." },
          { title: "Signage", body: "Print lanyard, room-door and registration-desk codes, each on its own slug, all pointing at the agenda page. Swap the destination if a session moves." },
          { title: "Follow-Up", body: "Repoint the agenda codes to slides and recordings after the event, then compare which channel brought the most registrations interest." },
        ],
      },
      {
        heading: "Where To Put Codes At A Venue",
        body: [
          "Placement matters more than size alone. People scan when they have a reason and a moment to pause, so the best spots tend to be where attendees queue or wait rather than where they walk quickly past.",
        ],
        bullets: [
          "Registration desks and cloakroom queues, for the agenda and Wi-Fi details.",
          "Room doors, for the session description and speaker biography.",
          "Coffee-station table cards, for feedback forms during breaks.",
          "The closing slide, for slides, recordings and next year's save-the-date.",
        ],
        note: "Test every printed code at the venue in the actual lighting before doors open, and print the readable slug beneath it.",
      },
    ],
    faqs: [
      { q: "Can Volunteers Create Links On The Day?", a: "If their role allows it. Roles from Owner to Viewer decide who can create, edit, disable or only view links, so organisers can let trusted volunteers make links while others only see results." },
      { q: "What Should Signage Codes Lead To After The Event?", a: "Recordings, slides or a feedback form are common choices. Change the destination and every printed code follows, so leftover signage still has a purpose." },
      { q: "How Do We Measure A Recurring Annual Event Fairly?", a: "Keep the same slugs from year to year where the channel is the same, and use the Performance chart to compare this year's registration period with the same months last year. The clicks heatmap also shows whether reminder emails landed at the right time of day." },
      { q: "Can A Speaker's Slides Link Be Private Until Their Session Starts?", a: "You can create the link with a password and share it in the room, or leave it switched off and switch it on when the session begins. Disabling and re-enabling a link is instant." },
      { q: "Does PRL.gg Sell Or Scan Tickets?", a: "No. PRL.gg is not a ticketing or check-in system. It creates the links and QR codes that lead people to your ticketing or registration page, and reports on the clicks." },
      { q: "Can A Printed Agenda QR Code Point To A New Schedule?", a: "Yes. Change the short link's destination and the printed code follows it." },
      { q: "Can I See Which Invitation Channel Filled The Room?", a: "Yes, if each channel has its own slug. Analytics shows clicks and unique visitors per link, and the campaign gives the total." },
      { q: "How Do I Stop Late Registrations?", a: "Set an expiry on the registration link, or switch it off manually at any time." },
    ],
    related: ["use-cases/event-registration", "qr-codes/qr-codes-for-event-signage", "security/expiring-registration-links", "security/click-limits", "use-cases/webinars-and-online-events"],
    status: "verified",
  },
  {
    slug: "industries/retail",
    category: "industries",
    template: "industry",
    title: "Retail",
    seoTitle: "QR Codes And Short Links For Retail Stores",
    description: "Connect shop windows, shelf cards, receipts and displays to online pages with editable QR codes, and see which in-store spots get scanned most.",
    eyebrow: "Retail",
    intro: "High-street and chain retailers have a great deal of physical space that could point online: windows, shelf-edge cards, fitting rooms, receipts and carrier bags. PRL.gg turns each spot into its own trackable link.",
    audience: "Store managers, retail marketing teams and multi-site retailers.",
    intent: "commercial",
    capabilities: ["qr", "multi-slugs", "destination-edit", "analytics", "campaigns", "bulk", "team", "link-dashboard", "notifications"],
    sections: [
      {
        heading: "Every Display Is A Different Question",
        body: [
          "A window poster, a till-point card and a shelf talker all ask a shopper to do something slightly different. Giving each placement its own slug, even when they lead to the same page, lets you see which part of the store prompts people to scan.",
          "QR scans appear in analytics like any other source, with timelines, devices and a clicks heatmap that shows the hours when shoppers engage.",
        ],
        bullets: [
          "Example: PRL.gg/spring-window and PRL.gg/spring-till leading to the same lookbook.",
          "Example: a fitting-room card that links to size guides.",
        ],
      },
      {
        heading: "Changing The Offer Without Changing The Print",
        body: [
          "Retail promotions rotate faster than point-of-sale material can be reprinted. Because the QR code encodes the short link, the destination can move from one promotion to the next while the card stays on the shelf. Colours and branded frames help the code sit comfortably in store design.",
        ],
      },
      {
        heading: "Rolling Out Across Many Stores",
        body: [
          "A chain may want a separate link per branch so regional teams can compare. Bulk upload creates those links and their QR codes from a spreadsheet in one pass, and a campaign keeps the whole rollout readable as a total.",
          "Team roles decide who can create, edit, disable or only view links, so head office can set up the campaign while store staff see the numbers. The Links list can be filtered by person, date and QR code, which helps when hundreds of branch links sit side by side.",
        ],
      },
      {
        heading: "Receipts, Bags And The Journey Home",
        body: [
          "The shopper's journey continues after the till. A code printed on a receipt or a carrier bag can lead to a loyalty sign-up page, a returns guide or a feedback form. Each of these deserves its own slug, because the question you are answering is different: did people want to join, to return something, or to tell you how it went? A daily notification summarises clicks across your links and names the busiest, so the store team notices quickly when a new placement starts working.",
        ],
      },
      {
        heading: "Worked Example: A Spring Window Change Across Branches",
        body: [
          "An illustrative case for a fictional chain of homeware shops. Head office plans a spring window scheme for every branch and wants to know which towns respond, without asking each manager to report back by hand.",
        ],
        steps: [
          { title: "Prepare One Row Per Branch", body: "List each branch in a spreadsheet with a slug such as PRL.gg/spring-york or PRL.gg/spring-bath, the lookbook destination and the campaign name." },
          { title: "Upload Once", body: "Bulk upload creates every branch link and QR code in a single pass. Recent uploads shows how many rows were created, skipped or failed, and any errors can be downloaded and fixed." },
          { title: "Send Artwork To Print", body: "Give the printer SVG files for window vinyls and PNG files for till cards, with each branch's code in its own artwork." },
          { title: "Read The Scheme As A Whole And By Town", body: "The campaign gives the chain-wide total, while each branch link shows its own clicks, unique visitors and time-of-day heatmap." },
          { title: "Move On Without Reprinting", body: "When the scheme ends, repoint the branch links to the summer page, or switch them off if the vinyls are coming down." },
        ],
      },
      {
        heading: "Common In-Store Mistakes",
        body: [
          "Retail codes are usually let down by placement and wording rather than by technology. A code that nobody notices, or one that gives no reason to scan, will not produce useful numbers however carefully it is tracked.",
        ],
        bullets: [
          "Placing codes at knee height on shelf edges where phones cannot comfortably reach them.",
          "Printing a bare code with no promise beside it, such as 'size guide' or 'see it styled'.",
          "Using one shared link for windows and tills, so neither placement can be judged.",
          "Leaving a finished promotion's code in place, sending shoppers to an offer that has ended.",
          "Printing codes too small to scan from a sensible distance; scale them to the viewing distance of the display.",
        ],
      },
    ],
    faqs: [
      { q: "How Do I Know Which Hours Shoppers Scan Most?", a: "Each link's clicks heatmap can switch to a time-wise view, which shows the hours when scans arrive. That helps decide when to staff a display or refresh an offer." },
      { q: "Can Head Office See Every Branch's Links In One Place?", a: "Yes. The Mine / Workspace switch in Links shows the whole workspace, and the list can be filtered by person, date and QR code." },
      { q: "What Should A Code On A Carrier Bag Lead To?", a: "Something useful after the visit, such as a loyalty sign-up, a returns guide or a feedback form. Give it its own slug so it is not mixed up with in-store scans." },
      { q: "Can I Compare Scans Between Two Branches?", a: "Yes, if each branch uses its own slug. Each link reports separately and the campaign shows the combined total." },
      { q: "Does PRL.gg Connect To Our Till Or POS System?", a: "No POS integration is documented. PRL.gg handles the links and QR codes that sit on your printed material." },
      { q: "What File Format Should I Give The Print Shop?", a: "SVG is a vector format that scales cleanly for large displays; PNG works well for smaller cards and digital use." },
      { q: "Can Store Staff Edit Links?", a: "That depends on the role you give them. Roles range from Owner and Admin to Manager, Member and Viewer." },
    ],
    related: ["qr-codes/qr-codes-for-retail-displays", "use-cases/print-marketing", "product/team-link-management", "qr-codes/qr-code-print-size-and-placement", "use-cases/small-businesses"],
    status: "verified",
  },
  {
    slug: "industries/restaurants-and-cafes",
    category: "industries",
    template: "industry",
    title: "Restaurants And Cafes",
    seoTitle: "Menu QR Codes And Links For Restaurants And Cafés",
    description: "Editable menu QR codes, reservation links and time-limited offers for restaurants and cafés, with scan data showing which tables and flyers get used.",
    eyebrow: "Food And Drink",
    intro: "Menus change with the seasons, specials change daily, and table cards rarely get reprinted. PRL.gg gives restaurants and cafés QR codes and short links that can follow those changes.",
    audience: "Restaurant owners, café operators and small hospitality groups.",
    intent: "commercial",
    capabilities: ["qr", "destination-edit", "expiry", "multi-slugs", "analytics", "profiles", "sharing", "campaigns", "team", "link-history"],
    sections: [
      {
        heading: "A Menu Code That Keeps Up With The Kitchen",
        body: [
          "Table-top QR codes are often printed once and laminated. If the code points straight at a PDF, every menu change means a new code. With PRL.gg, the code encodes a short link, so the breakfast menu can become the lunch menu, or last season's dishes can be replaced, without touching the tables.",
        ],
        bullets: [
          "Example: PRL.gg/cafe-menu moved to the winter menu on the first of the month.",
          "Example: a separate code on the terrace to see how outdoor seating uses it.",
        ],
      },
      {
        heading: "Reservations And Orders From Everywhere",
        body: [
          "A reservation link appears in an Instagram bio, a search listing, a flyer through letterboxes and a message to regulars. Separate slugs show which of those actually leads people to the booking page. PRL.gg does not take bookings itself; it sends people to whichever reservation page you already use.",
          "A Business profile page can bring the menu, booking link, opening details and social icons together, including a Google Maps icon for directions.",
        ],
      },
      {
        heading: "Offers With A Closing Time",
        body: [
          "Happy-hour vouchers, a tasting-night invitation or a birthday offer work better when they stop on time. An expiry date and time disables the link automatically, and the same link can be extended if the promotion runs longer.",
          "Analytics shows when people tapped, which helps decide whether to post offers in the morning or late afternoon.",
        ],
      },
      {
        heading: "Allergen Notes, Suppliers And The Story Behind The Food",
        body: [
          "Many diners want more detail than a menu card can hold: where the coffee comes from, which dishes suit particular diets, or the history of a family recipe. A small code at the foot of the menu or on a counter sign can lead to that page. Keep it separate from the main menu link so you can see how many people actually look for it.",
          "For groups with several sites, a slug per venue, such as PRL.gg/menu-northgate and PRL.gg/menu-quay, lets each manager read their own numbers while a campaign shows the group total. Team roles decide whether a venue manager can change the destination or only view the results, and each link's history records who made the last change.",
        ],
        bullets: [
          "Example: a counter sign about seasonal suppliers, linked separately from the main menu.",
        ],
      },
      {
        heading: "Worked Example: A Seasonal Menu Change",
        body: [
          "This illustrative example follows a fictional neighbourhood café moving from its summer menu to its autumn one. The aim is that no customer scans a table card and sees dishes the kitchen has stopped making.",
        ],
        steps: [
          { title: "Publish The New Menu Page First", body: "Upload the autumn menu to your website or menu host before switching anything, and open it on a phone to check it reads well at table distance." },
          { title: "Repoint The Table Link", body: "Change the destination of PRL.gg/cafe-menu to the new page. Every laminated card on every table now leads to the autumn menu." },
          { title: "Check The History", body: "Link history records the change and the previous destination, so if the old menu needs to come back for a weekend, you know exactly where it was." },
          { title: "Compare The First Weeks", body: "Use the Performance chart to compare scans with the previous period. A sharp drop can mean a card has gone missing from a table rather than a lack of interest." },
        ],
      },
      {
        heading: "Where Codes Work In A Dining Room",
        body: [
          "Diners scan when they have a moment and a reason: waiting for a table, deciding what to order or settling the bill. Codes in those moments do better than codes on the door, where people are still arriving.",
        ],
        bullets: [
          "Table tents and menu stands, for the current menu and allergen information.",
          "The waiting area, for the specials board and tonight's wine list.",
          "The bill wallet or receipt, for a review request or a loyalty sign-up.",
          "Takeaway bags and coffee cups, for the online ordering page you already use.",
        ],
        note: "Keep printed allergen information available on request as well. A QR code is a convenience, not a replacement for the information your staff are expected to provide.",
      },
    ],
    faqs: [
      { q: "Should The Takeaway Bag Use The Same Link As The Tables?", a: "It is better to give it its own slug, even if it leads to the same page. Then you can tell whether interest comes from people in the dining room or from customers at home." },
      { q: "Can I Put The Specials On A Separate Code That Changes Daily?", a: "Yes. A specials link such as PRL.gg/todays-specials can be repointed each morning while the card stays on the counter." },
      { q: "Can A Manager At One Site Change Another Site's Menu Link?", a: "Not if roles are set carefully. Roles decide who may edit or only view links, and each link's history shows who made the last change." },
      { q: "Do I Need New Table Cards When The Menu Changes?", a: "No. Update the destination of the short link and every existing code leads to the new menu." },
      { q: "Can PRL.gg Take Table Reservations?", a: "No. PRL.gg links to your existing booking page and reports on the clicks it receives." },
      { q: "Can I See How Many People Scanned The Menu Code?", a: "Yes. Scans appear in analytics with clicks, unique visitors, devices and a time-of-day heatmap." },
    ],
    related: ["qr-codes/qr-codes-for-menus", "qr-codes/editable-qr-destinations", "use-cases/small-businesses", "security/expiring-links-for-promotions", "use-cases/instagram-marketing"],
    status: "verified",
  },
  {
    slug: "industries/hospitality",
    category: "industries",
    template: "industry",
    title: "Hospitality",
    seoTitle: "Guest Information Links And QR Codes For Hotels",
    description: "Short links and QR codes for hotel guest information, room cards, booking pages and seasonal offers, editable without reprinting anything in the rooms.",
    eyebrow: "Hotels",
    intro: "Hotels hand guests a lot of information: Wi-Fi instructions, spa hours, local guides, check-out details. PRL.gg lets that information sit behind a short link or QR code that can be updated while the printed card stays in the room.",
    audience: "Hotels, guesthouses, serviced apartments and hospitality marketing teams.",
    intent: "commercial",
    capabilities: ["qr", "destination-edit", "custom-slugs", "multi-slugs", "analytics", "campaigns", "utm", "password", "expiry", "profiles"],
    sections: [
      {
        heading: "In The Room And Around The Building",
        body: [
          "Room compendiums, lift posters and reception stands date quickly. A QR code on each one, pointing at a PRL.gg short link, can be redirected to the current spa menu, a revised breakfast time or an events calendar without new print.",
          "Separate slugs for the lift, the room card and the reception desk show which spots guests actually use, so the next print budget goes to the right places.",
        ],
      },
      {
        heading: "Direct-Booking Links That Are Easy To Say",
        body: [
          "A slug such as PRL.gg/harbour-stay is easier to read out on the phone or print in a magazine than a long booking-engine address. Each marketing channel can have its own slug with UTM tags, and a campaign brings a seasonal package together as one total.",
        ],
        bullets: [
          "Example: a spring-break package with links for email, Instagram and a partner newsletter.",
          "Example: a returning-guest offer link that expires at the end of the season.",
        ],
      },
      {
        heading: "Material For Groups And Partners",
        body: [
          "Wedding planners, tour operators and corporate bookers sometimes need a rate sheet or group pack that should not be public. A password on the link means only people who have it can reach the destination, and an expiry date closes access after the event. Analytics still records the visits.",
        ],
        note: "PRL.gg controls who reaches the link. Keep sensitive guest data inside your own booking and property systems.",
      },
      {
        heading: "Local Guides And The Guest's Stay Beyond The Hotel",
        body: [
          "Concierge teams often recommend walks, restaurants and attractions nearby. A printed local guide with codes beside each recommendation can lead to maps, menus or opening times, and a Business profile page can collect the hotel's own links, social channels and a Google Maps icon in one tidy place for guests to bookmark.",
          "Because analytics shows countries, devices and the hour of each click, front-of-house teams can learn whether guests look things up before arrival or once they are in the room. That knowledge shapes what goes into pre-arrival emails and what stays on the bedside card. Click counts update as they arrive, so a new card can be judged within days rather than at the end of the season.",
        ],
      },
      {
        heading: "A Recommended Setup For In-Room Information",
        body: [
          "Hotels tend to accumulate codes one at a time until nobody is sure which card leads where. Setting the system up deliberately once saves a great deal of confusion later, especially when housekeeping replaces cards and new staff join reception.",
        ],
        steps: [
          { title: "List Every Printed Surface", body: "Room compendium, bedside card, lift poster, reception stand, restaurant table and spa leaflet. Each one becomes a slug." },
          { title: "Name Slugs By Place, Not By Content", body: "PRL.gg/room-card and PRL.gg/lift-poster stay sensible when their destinations change from the summer spa menu to the winter one." },
          { title: "Choose A Frame And Colours Once", body: "Use the same branded frame and colours on every code so guests recognise them as the hotel's own." },
          { title: "Give Reception View Access", body: "A Viewer role lets front-of-house see what guests are scanning without being able to change destinations by accident." },
        ],
      },
      {
        heading: "Worked Example: A Wedding Party's Information Pack",
        body: [
          "An illustrative scenario. A country-house hotel hosts a wedding and creates PRL.gg/hartley-wedding for the couple's guests, leading to a page with the order of the day, room information and taxi numbers. The link carries a password printed on the invitation insert and an expiry the morning after the event.",
          "Because the destination is editable, the hotel can swap in a revised timetable on the day if the photographs run long. Analytics shows how many guests opened the pack, which helps the events team decide whether to offer the same thing to future couples. When the expiry passes, the link closes itself and guests who try it later simply cannot reach the pack.",
        ],
      },
    ],
    faqs: [
      { q: "Can We Tell Whether Guests Look Things Up Before Arrival?", a: "Give the pre-arrival email its own slug and compare it with the in-room card. The timeline and heatmap show when each is used." },
      { q: "Can Housekeeping Replace A Card Without Changing The Link?", a: "Yes. As long as the reprinted card carries the same code, it leads to wherever that link currently points." },
      { q: "Should Wi-Fi Details Sit Behind A QR Code?", a: "It can be convenient to link to a page with connection instructions. Decide for yourself whether that page should be public, and add a password or keep the network key on the physical card if you prefer." },
      { q: "Can A Hotel Group Compare Its Properties?", a: "Yes. Give each property its own slugs and, if useful, its own campaign. Each link reports separately, and the Mine / Workspace switch shows the whole group's links together for head office." },
      { q: "Does PRL.gg Connect To Our Booking Engine?", a: "No booking-engine integration is documented. The short link simply leads to your booking page and records the click." },
      { q: "Can The Same QR Code Serve Different Content In Winter And Summer?", a: "Yes. Change the destination of the short link and every printed code follows it." },
      { q: "Which Room-Card Placement Works Best?", a: "Give each placement its own slug and compare their clicks in analytics. That tells you what works in your building." },
    ],
    related: ["qr-codes/editable-qr-destinations", "qr-codes/branded-qr-frames", "security/sharing-proposals-and-pricing", "product/campaign-management", "use-cases/email-campaigns"],
    status: "verified",
  },
  {
    slug: "industries/travel-and-tourism",
    category: "industries",
    template: "industry",
    title: "Travel And Tourism",
    seoTitle: "Short Links For Travel Itineraries And Brochures",
    description: "Readable links and QR codes for itineraries, tour brochures, visitor maps and seasonal travel offers, tracked by channel and by the country visitors come from.",
    eyebrow: "Travel",
    intro: "Travel marketing reaches people across borders and time zones, often through printed brochures that sit in racks for months. PRL.gg keeps those links current and shows where interest is coming from.",
    audience: "Tour operators, travel agents, destination marketers and attractions.",
    intent: "commercial",
    capabilities: ["shortening", "custom-slugs", "qr", "destination-edit", "analytics", "geo-rules", "workspaces", "sharing", "crediting", "bulk", "campaigns"],
    sections: [
      {
        heading: "Itineraries That Travel Well",
        body: [
          "Itineraries change: a ferry time moves, a hotel is swapped, a day trip is added. Sending a traveller a short link such as PRL.gg/alps-day3 instead of a long document address means you can update the destination and the traveller always opens the latest version.",
          "One-tap sharing to WhatsApp, email and SMS suits the way tour groups usually communicate on the road.",
        ],
      },
      {
        heading: "Brochure Racks And Visitor Centres",
        body: [
          "Tourism brochures can stay in racks long after a season ends. A QR code encoding a PRL.gg link can be moved from last summer's programme to the coming one, so old stock still sends people somewhere useful. SVG downloads suit large posters at stations and visitor centres.",
        ],
        bullets: [
          "Example: an attraction leaflet whose code moves from a summer timetable to winter opening hours.",
          "Example: a map board QR that leads to a walking-route page in the visitor's browser.",
        ],
      },
      {
        heading: "Reading Interest By Country",
        body: [
          "Analytics reports clicks by country, and every Analytics tab has a country filter. That helps a destination marketer see whether a campaign aimed at one market is reaching it. The workspace timezone setting keeps report days aligned with the office, even when visitors click from elsewhere.",
          "Where an offer is only valid in certain markets, link protection can allow or block visitors by country.",
        ],
      },
      {
        heading: "Agents, Partners And Commission Conversations",
        body: [
          "Travel businesses frequently rely on partners: local agents, hotel concierges, travel writers and affiliate sites. Each partner can be given a link credited to them with utm_affiliate or utm_referral, and the UTM library's Affiliates and Referrers tabs list every partner's links and clicks. That gives a calm, factual starting point when discussing which partnerships are worth renewing.",
          "Seasonal programmes can be prepared in bulk from a spreadsheet, with one row per departure or excursion, and grouped into a campaign for the season. When the season closes, archiving the campaign hides it from day-to-day view without deleting the links or their history.",
        ],
        bullets: [
          "Example: a separate link for each hotel concierge desk promoting a day tour.",
        ],
      },
      {
        heading: "Worked Example: A Guided Walking Holiday",
        body: [
          "An illustrative plan for a fictional small operator running week-long walking holidays. Travellers receive printed packs before departure and need daily route information that the guide may revise because of weather.",
        ],
        steps: [
          { title: "One Slug Per Day", body: "Create PRL.gg/coast-walk-day1 through to the final day, each leading to that day's route page, and print them in the pack beside a QR code." },
          { title: "Share The Set Before Departure", body: "Send the links by WhatsApp or email in one tap so travellers can save them on their phones as well as in print." },
          { title: "Repoint When Routes Change", body: "If a cliff path closes, the guide updates the day's destination to the inland alternative and every printed pack follows." },
          { title: "Learn For Next Season", body: "Group the departure in a campaign. The heatmap shows whether travellers check routes the night before or on the morning, which shapes how next year's packs are written." },
        ],
      },
      {
        heading: "Mistakes That Strand Travellers",
        body: [
          "Travel links are often opened in difficult conditions: a weak signal, an unfamiliar country, a tired traveller at a station. Small decisions about links make a noticeable difference to how those moments go.",
        ],
        bullets: [
          "Linking to a heavy PDF that will not open on a poor mobile connection; a light web page usually serves better.",
          "Using a country rule on a link that travellers will open while abroad, which blocks the very people it was meant for.",
          "Printing a code without the readable slug beneath it, leaving no option when a camera struggles in low light.",
          "Letting the season's brochure links point at a booking page that has closed.",
        ],
      },
    ],
    faqs: [
      { q: "Will Report Days Match Our Office Hours If Visitors Are Abroad?", a: "Yes. The workspace timezone setting decides how dashboard days, link dates and report periods are counted, wherever visitors click from." },
      { q: "Can A Destination Marketing Body Compare Markets?", a: "Give each market's campaign its own slugs and use the country filter on any Analytics tab to see where clicks came from." },
      { q: "Can Tour Guides Update Links While Travelling?", a: "If their role allows editing, they can change a destination from wherever they sign in. Link history records each change so the office can follow along." },
      { q: "Should A Tour Leaflet Link To A PDF Or A Web Page?", a: "A light web page usually works better for travellers on patchy mobile connections, and it is easier to keep current. Whichever you choose, the short link can be repointed if you change your mind later, without reprinting the leaflet." },
      { q: "Can I Restrict A Regional Offer To Certain Countries?", a: "Yes. Link protection can allow or block visitors by country, so an offer for one market can be limited to it." },
      { q: "Can Travellers Open Links While Abroad?", a: "Yes. Links are served over HTTPS and redirect wherever the visitor is, unless you have set a country rule on that particular link." },
      { q: "Does PRL.gg Book Trips?", a: "No. It links to your booking or information pages and reports on the clicks." },
      { q: "What Happens To Brochures From Last Season?", a: "If their QR codes encode a PRL.gg link, change the destination and the old brochures lead to current information." },
    ],
    related: ["security/country-restrictions", "qr-codes/qr-codes-for-brochures", "product/link-analytics", "use-cases/qr-enabled-brochures", "use-cases/whatsapp-marketing"],
    status: "verified",
  },
  {
    slug: "industries/education",
    category: "industries",
    template: "industry",
    title: "Education",
    seoTitle: "Short Links For Schools, Colleges And Admissions",
    description: "Readable links and QR codes for course pages, admissions deadlines, open days and learning resources, with expiring application links and team access roles.",
    eyebrow: "Education",
    intro: "Schools, colleges and training providers share links with students, parents and applicants constantly. PRL.gg makes those links easy to read aloud, print on a prospectus and close when a deadline passes.",
    audience: "Admissions teams, school communications staff, universities and training providers.",
    intent: "commercial",
    capabilities: ["custom-slugs", "qr", "expiry", "destination-edit", "campaigns", "team", "analytics", "bulk", "logs", "link-history", "profiles", "disable", "link-status"],
    sections: [
      {
        heading: "Links You Can Say In A Lecture Hall",
        body: [
          "A long learning-platform address written on a slide is a recipe for typos. A slug such as PRL.gg/bio101-reading is easy to copy from the back of a room, and the destination can be updated if the reading list moves.",
        ],
      },
      {
        heading: "Admissions Season",
        body: [
          "Prospectuses, open-day posters and school-fair stands all point applicants to the same few pages. Separate slugs and QR codes for each show which outreach works, and grouping them in an admissions campaign gives a single total for the season.",
          "Application links can carry an expiry date and time, so they close at the deadline without someone remembering to switch them off. They can be reactivated if a deadline is extended.",
        ],
        bullets: [
          "Example: PRL.gg/open-day-fair on a stand banner and PRL.gg/open-day-post in a letter to parents.",
          "Example: a scholarship application link that expires at 5 pm on the closing date.",
        ],
      },
      {
        heading: "Many Departments, One Tidy Workspace",
        body: [
          "Departments often create links independently. Team roles decide who can create, edit, disable or only view links, and each link has a history showing who changed what. The Logs page records sign-ins and actions, which helps when several staff share responsibility for a course page.",
          "At the start of term, bulk upload can create a link and QR code for every module from a single spreadsheet.",
        ],
      },
      {
        heading: "Parents, Alumni And The Wider Community",
        body: [
          "School communications reach parents through letters, newsletters, messaging groups and noticeboards at the gate. A readable link in each, with its own slug, shows which route parents actually use, which is valuable when deciding whether a paper letter is still worth sending.",
          "Alumni appeals, reunion sign-ups and community open evenings benefit from the same approach. A profile page can gather term dates, the prospectus, the parents' newsletter and social channels for a single link in a bio, with visit and click figures for each item. When a term ends, links that are no longer needed can be switched off instantly, and their status shows as Disabled in the Links list so nobody wonders whether they are still live.",
        ],
      },
      {
        heading: "Worked Example: An Open Day",
        body: [
          "This illustrative example follows a fictional sixth-form college preparing for its autumn open evening. The admissions team wants to know which outreach brought families through the door, and wants the booking link to close at a sensible time.",
        ],
        steps: [
          { title: "Create The Booking Link", body: "Make PRL.gg/open-evening leading to the booking form, with an expiry at midday on the day of the event." },
          { title: "Add A Slug For Each Route", body: "Separate slugs for the letter to feeder schools, the local newspaper advert, the college's social channels and the banner on the railings." },
          { title: "Prepare On-The-Night Codes", body: "Print codes for each department's stand leading to its course page, so visitors can keep the information on their phones." },
          { title: "Repoint Afterwards", body: "Once the evening is over, move the stand codes to the application page, and use the campaign total to compare against last year's open evening." },
        ],
      },
      {
        heading: "Good Habits For School And College Links",
        body: [
          "Education links are read by a wide audience, from students on a lecture-hall screen to grandparents reading a printed letter. A few habits keep them reliable through the year.",
        ],
        bullets: [
          "Use slugs that describe the purpose, such as PRL.gg/year7-uniform, so staff can find them again in search.",
          "Give every printed letter's link its own slug, so a paper mailing can be judged against email.",
          "Set expiries on application, trip and permission links that have a natural deadline.",
          "Review the 'links ending soon' count at the start of each half-term to catch deadlines that need extending.",
          "Avoid putting pupils' personal information behind any link; keep it within your school's own systems.",
        ],
      },
    ],
    faqs: [
      { q: "Can We Tell Whether Parents Read The Paper Letter Or The Email?", a: "Yes, if each carries its own slug. Analytics then shows clicks and unique visitors for each route to the same page." },
      { q: "What Happens To A Course Link When The Module Is Retired?", a: "You can switch it off, set it to expire, or repoint it to the replacement module so old handouts still lead somewhere useful." },
      { q: "Can We See Links That Are About To Expire?", a: "Yes. The 'At a glance' row in the Links list includes links ending soon, over 7, 30 or 90 days." },
      { q: "Can A Teacher Put A QR Code On A Worksheet?", a: "Yes. Create a short link to the resource, download its QR code as PNG for the worksheet, and print the readable slug too. If the resource moves next year, repoint the link and the printed worksheets still work." },
      { q: "Does PRL.gg Integrate With Our Learning Platform?", a: "No learning-platform integration is documented. You link to any page your platform exposes and PRL.gg handles the short link and reporting." },
      { q: "Can A Course Link Close Automatically After Enrolment Ends?", a: "Yes. Set an expiry date and time on the link. It can be extended or reactivated later." },
      { q: "Can We Create Links For Every Module At Once?", a: "Yes. Bulk upload creates links, slugs and QR codes for every row of a CSV or Excel file in one pass." },
      { q: "Can Teaching Staff See The Numbers Without Editing Links?", a: "Yes. The Viewer role allows people to view links without changing them." },
    ],
    related: ["security/expiring-registration-links", "security/roles-explained", "product/bulk-link-creation", "use-cases/internal-communications", "qr-codes/qr-code-best-practices"],
    status: "verified",
  },
  {
    slug: "industries/healthcare-clinics",
    category: "industries",
    template: "industry",
    title: "Healthcare Clinics",
    seoTitle: "Short Links For Clinic Appointments And Patient Info",
    description: "Short links and QR codes for clinic appointment pages, opening hours and general patient leaflets. Check PRL.gg against your own compliance needs first.",
    eyebrow: "Clinics",
    intro: "Clinics and practices point people to booking pages, opening hours, directions and general information leaflets. PRL.gg can make those public links easier to share and keep current. It is a link tool, not a clinical or patient-records system.",
    audience: "Practice managers and communications staff at clinics, dental, physiotherapy and similar practices.",
    intent: "commercial",
    capabilities: ["shortening", "custom-slugs", "qr", "destination-edit", "analytics", "multi-slugs", "support", "team"],
    sections: [
      {
        heading: "What PRL.gg Is Suited To In A Practice",
        body: [
          "The most natural fit is public, non-personal information: the appointment booking page, a new-patient registration page, opening hours, parking directions or a general leaflet about a service. A short, readable link is easier to print on a waiting-room poster or read out over the phone.",
        ],
        bullets: [
          "Example: a reception-desk QR code that leads to the online booking page.",
          "Example: PRL.gg/flu-clinic on a seasonal poster, redirected to next year's dates when they are published.",
        ],
      },
      {
        heading: "Posters And Leaflets That Stay Accurate",
        body: [
          "Waiting rooms collect printed material that goes out of date. Because each QR code encodes a short link, the destination can be updated when hours change or a service moves, and the poster on the wall stays correct. Separate slugs for posters and leaflets show which ones patients actually use.",
          "Analytics here is about the link, not the person: clicks, unique visitors, devices, browsers and countries. That is usually enough to tell whether a new booking poster is being noticed, without the practice needing to know who scanned it.",
        ],
      },
      {
        heading: "Compliance Is Your Decision To Make",
        body: [
          "PRL.gg does not publish any healthcare-specific compliance certification, data-processing terms or security standard for its service. Practices should not put patient records, results or other personal health information behind a short link on the assumption that it meets their regulatory obligations.",
          "Before using PRL.gg for anything beyond public information, check it against your own data-protection and clinical-governance requirements, and speak to the PRL.gg team through https://prl.gg/book-a-call/ to ask the questions your compliance lead needs answered.",
        ],
        note: "This page will be updated once PRL.gg confirms what, if anything, it can state about healthcare use.",
      },
      {
        heading: "Worked Example: A Seasonal Vaccination Clinic Poster",
        body: [
          "An illustrative case for a fictional community practice. Each autumn the practice runs a vaccination clinic and puts up posters in the waiting room, the pharmacy next door and the local library. The dates are not always confirmed when the posters go to print.",
        ],
        steps: [
          { title: "Create A Stable Link", body: "Make PRL.gg/vaccine-clinic pointing at the practice's public information page about the clinic, with no personal details involved." },
          { title: "Separate The Locations", body: "Give the waiting room, pharmacy and library posters their own slugs leading to the same page, so the practice can see which location is noticed." },
          { title: "Update When Dates Are Confirmed", body: "Change the page or the destination once dates are set. The posters already on the wall stay correct." },
          { title: "Retire It Calmly", body: "After the season, repoint the link to general practice information or switch it off. The status column shows it as Disabled." },
        ],
        note: "Keep the destination public and general. Appointment details, records and anything that identifies a patient belong in your clinical systems.",
      },
      {
        heading: "Questions To Put To Your Compliance Lead",
        body: [
          "Because PRL.gg's suitability for healthcare use has not been published, the practice should agree internally what it will and will not use the service for before anyone creates links. The list below is a starting point for that conversation, not an assessment of PRL.gg.",
        ],
        bullets: [
          "Which categories of information may sit behind a short link, and which must never do so.",
          "Who in the practice may create or edit links, and whether a Viewer role suits most staff.",
          "How link activity and changes should be reviewed, using link history and the Logs page.",
          "What PRL.gg would need to confirm about data handling before any wider use; ask the team directly.",
        ],
      },
      {
        heading: "What A Practice Can Sensibly Measure",
        body: [
          "Link analytics describes the link, not the patient. That is a limitation worth embracing: it lets a practice manager answer practical questions about printed material without collecting anything personal.",
          "Useful questions include whether the new booking poster in the waiting room is noticed at all, whether patients look up opening hours on phones in the evening, and whether a leaflet in the pharmacy reaches more people than the same leaflet at reception. Clicks, unique visitors, devices and the time-of-day heatmap answer each of these. Questions about individual patients, appointments kept or treatment outcomes are outside what PRL.gg reports, and should remain in your clinical and practice systems.",
        ],
      },
    ],
    faqs: [
      { q: "Is PRL.gg Certified For Healthcare Data?", a: "No healthcare compliance certification is published for PRL.gg. Check it against your own requirements and book a call with the team before using it for anything sensitive." },
      { q: "Can I Share Test Results With A Password-Protected Link?", a: "We do not recommend it on the basis of this page. Password protection controls access to a link, but PRL.gg does not publish a security standard for it. Use your clinical systems for patient information." },
      { q: "Does PRL.gg Connect To Appointment Software?", a: "No integrations with appointment or practice-management software are documented. The short link simply leads to your existing booking page." },
      { q: "Can The Practice Change A Poster's Link Without Reprinting?", a: "Yes. The printed QR code encodes the short link, so updating the destination in PRL.gg is enough." },
      { q: "Who Can Create Links For The Practice?", a: "Team roles decide who can create, edit, disable or only view links, so reception staff and managers can be given different levels of access." },
    ],
    related: ["qr-codes/editable-qr-destinations", "qr-codes/qr-code-print-size-and-placement", "security/link-status-explained", "use-cases/customer-support-teams"],
    status: "needs-client-input",
  },
  {
    slug: "industries/fitness-and-gyms",
    category: "industries",
    template: "industry",
    title: "Fitness And Gyms",
    seoTitle: "Class Schedule Links And QR Codes For Gyms",
    description: "Short links and QR codes for gym class timetables, free-trial offers, membership pages and trainer referrals, tracked by channel and by individual trainer.",
    eyebrow: "Fitness",
    intro: "Gyms and studios juggle changing timetables, trial offers and members who refer friends. PRL.gg keeps the links behind all three tidy and measurable.",
    audience: "Gym owners, boutique studios, personal trainers and fitness marketing teams.",
    intent: "commercial",
    capabilities: ["qr", "destination-edit", "expiry", "click-limit", "crediting", "multi-slugs", "analytics", "profiles"],
    sections: [
      {
        heading: "Timetables On The Wall, Updated Weekly",
        body: [
          "A printed timetable by the studio door is out of date the moment a class moves. A QR code on that poster, pointing at a PRL.gg short link, can lead to the current week's schedule. Change the destination when the timetable changes, and the poster keeps doing its job.",
        ],
      },
      {
        heading: "Trial Passes With A Natural End",
        body: [
          "Free-trial and January offers are usually time-bound. An expiry date closes the link when the offer ends, and a click limit can cap a small allocation, for example a limited number of guest passes shared in a local group.",
        ],
        bullets: [
          "Example: PRL.gg/try-spin that expires at the end of the month.",
          "Example: a one-time link sent to a prospective member for a single guest visit.",
        ],
      },
      {
        heading: "Trainers And Members Who Bring People In",
        body: [
          "Personal trainers and loyal members often recommend a gym to friends. Crediting a link to a referrer with utm_referral means the dashboard and reports can show who sent the most clicks. Each trainer can also have a Creator or Business profile page that lists their classes, booking link and social channels.",
          "Clicks are counted carefully: a link opened once is counted once, so previews in group chats do not distort the comparison between trainers.",
        ],
      },
      {
        heading: "Equipment, Form Guides And The Gym Floor",
        body: [
          "Members often hesitate in front of an unfamiliar machine. A small QR code on each piece of equipment can lead to a short how-to video or a safety note hosted wherever you already keep them. Because each code has its own slug, you can see which machines prompt the most questions, which is a useful hint for where induction sessions should focus.",
          "The clicks heatmap shows whether those scans happen in the early-morning rush or the quieter mid-afternoon, and the timeline shows whether interest fades after the first month. If a video is replaced, change the destination and the sticker on the machine stays put.",
        ],
        bullets: [
          "Example: PRL.gg/rower-guide on the rowing machines and PRL.gg/squat-rack-guide by the racks.",
          "Example: a changing-room poster leading to the current holiday opening hours.",
        ],
      },
      {
        heading: "Worked Example: A January Intake Campaign",
        body: [
          "An illustrative plan for a fictional independent gym preparing for the new-year rush. The owner wants to know which local channel brings enquiries and wants the free-week offer to stop on time without anyone remembering to take it down.",
        ],
        steps: [
          { title: "Create The Offer Link", body: "Make PRL.gg/new-year-week leading to the sign-up page you already use, with an expiry at the end of January." },
          { title: "Split By Channel", body: "Add slugs for the leaflet drop, the community Facebook group, the window poster and each personal trainer, all pointing at the same page." },
          { title: "Credit The Trainers", body: "Credit each trainer's link to them as a referrer so the reports show whose followers responded." },
          { title: "Read The Month", body: "Group everything in a campaign. The timeline shows which days the leaflets landed, and the heatmap shows whether enquiries come before work or in the evening." },
        ],
      },
      {
        heading: "Placement Ideas Around A Gym",
        body: [
          "Members pause at predictable points: at reception, between sets, in the changing room and on the way out. Those are the moments a code is most likely to be scanned, so place them deliberately rather than on every wall.",
        ],
        bullets: [
          "Reception desk, for the class timetable and the membership freeze form.",
          "Studio doors, for that room's weekly schedule and instructor profiles.",
          "Water stations, for nutrition guides or a member survey.",
          "Changing rooms, for holiday opening hours and lost-property information.",
        ],
        note: "Keep members' health questionnaires and personal details in your membership system, not behind a short link.",
      },
      {
        heading: "Reading The Numbers Without Over-Reading Them",
        body: [
          "Fitness businesses are tempted to treat every click as a new member. It is more useful to ask narrower questions: which poster gets noticed, which trainer's audience is curious, and what time of day people look for classes. Clicks and unique visitors answer those well; membership numbers live in your own system.",
          "Comparing periods is where the data earns its keep. The Performance chart can set this January against last January, or a summer timetable against the spring one, which separates a genuinely better campaign from ordinary seasonal swings.",
        ],
      },
    ],
    faqs: [
      { q: "Can Each Studio Room Have Its Own Timetable Code?", a: "Yes. Give each room a slug, such as PRL.gg/studio-1, and point it at that room's schedule. Change the destination whenever the timetable changes." },
      { q: "How Do I Tell Whether The Leaflet Drop Was Worth It?", a: "Give the leaflet its own slug and compare its clicks and unique visitors with the other channels in the campaign." },
      { q: "Can A Trainer Have A Page Of Their Own Links?", a: "Yes. A Creator or Business profile can list their classes, booking link and social icons, with analytics for visits and clicks on each item." },
      { q: "Can I See Which Trainer's Link Gets The Most Clicks?", a: "Yes. Credit each trainer's link to them as a referrer and the reports list top referrers." },
      { q: "Does PRL.gg Manage Memberships Or Bookings?", a: "No. It links to your membership or booking pages and records clicks." },
      { q: "Can Equipment Stickers Be Updated When A Video Changes?", a: "Yes. Each sticker's code encodes a short link, so you only change the destination in PRL.gg and the sticker stays on the machine." },
      { q: "Can A Trial Link Stop Working After One Use?", a: "Yes. A click limit of one turns it into a one-time link." },
    ],
    related: ["use-cases/referral-programs", "security/one-time-links", "product/referral-and-affiliate-tracking", "use-cases/small-businesses", "qr-codes/editable-qr-destinations"],
    status: "verified",
  },
  {
    slug: "industries/nonprofits",
    category: "industries",
    template: "industry",
    title: "Nonprofits",
    seoTitle: "Donation And Volunteer Links For Nonprofits",
    description: "Readable donation and volunteer links for charities and nonprofits, with QR codes for collection points and events and analytics showing which appeals work.",
    eyebrow: "Nonprofits",
    intro: "Charities ask people to give, volunteer and share, often through printed appeals and word of mouth. PRL.gg gives those requests clear links and shows which appeal moved people to act.",
    audience: "Charities, community groups, fundraising and volunteer coordinators.",
    intent: "commercial",
    capabilities: ["custom-slugs", "qr", "multi-slugs", "campaigns", "analytics", "sharing", "profiles", "crediting", "team", "destination-edit", "link-history", "logs"],
    sections: [
      {
        heading: "A Donation Link People Can Remember",
        body: [
          "PRL.gg/give-winter is easy to say at the end of a talk or print on a collection tin. The link leads to whichever donation page you already use, and the click data shows how many people followed it.",
        ],
      },
      {
        heading: "Knowing Which Appeal Worked",
        body: [
          "A winter appeal might go out by letter, email, social media and posters in local shops. One slug per channel, all leading to the same page, and a campaign that totals them, help a small team decide where next year's effort should go without guesswork.",
        ],
        bullets: [
          "Example: separate QR codes on a poster and on a supporter letter.",
          "Example: a link for each fundraiser running a sponsored event, credited to them as a referrer.",
        ],
      },
      {
        heading: "Volunteers And Community Fundraisers",
        body: [
          "Supporters who fundraise on your behalf can each have a link credited to them, so you can thank the people who brought in the most interest. A profile page can bring donation, volunteering and newsletter links into one place for a social-media bio.",
          "Team roles let staff and trusted volunteers create links while others only view results.",
        ],
      },
      {
        heading: "Printed Appeals That Outlive The Campaign",
        body: [
          "Charity leaflets have a long tail: they sit in community centres, surgeries and libraries for months. If the QR code on a leaflet encodes a PRL.gg link, the destination can move from an emergency appeal to a general donation page once the appeal closes, so supporters never land on an out-of-date page.",
          "Codes can be downloaded in PNG or SVG, given your colours and a branded frame, and are scan-tested before they are offered, which matters when the printing budget allows for one run only. A clear slug printed beneath the code, such as PRL.gg/volunteer, helps people who prefer to type rather than scan.",
        ],
      },
      {
        heading: "Small Teams, Clear Responsibility",
        body: [
          "Many nonprofits run with a handful of staff and a rota of volunteers. Link history shows who changed a destination and what it was before, and the Logs page records sign-ins and actions. When a volunteer moves on, owners and admins can see the devices they were signed in on and sign them out.",
        ],
      },
      {
        heading: "Worked Example: An Emergency Appeal",
        body: [
          "This illustrative example follows a fictional food bank responding to a cold snap. It needs to launch an appeal within hours, through channels it already has, and wind it down cleanly when the need passes.",
        ],
        steps: [
          { title: "Launch With A Memorable Slug", body: "Create PRL.gg/food-bank-appeal leading to the existing donation page, and add slugs for the email list, the local radio mention and posters in partner shops." },
          { title: "Let Volunteers Spread It", body: "Credit each volunteer fundraiser's link to them as a referrer and share it in one tap to WhatsApp and Facebook." },
          { title: "Watch The Response", body: "Click counts update on their own as clicks arrive, and the daily notification names the busiest link." },
          { title: "Close The Appeal", body: "Repoint every appeal link to the general donation or volunteering page, so posters still in shop windows remain useful." },
        ],
      },
      {
        heading: "What To Measure, And What Not To",
        body: [
          "Click data answers a narrow but useful question: did this appeal or channel lead people to the page? It does not tell you how much was given, by whom, or whether supporters came back. Being clear about that keeps trustee reports honest.",
        ],
        bullets: [
          "Measure clicks and unique visitors per channel to see which routes reach supporters.",
          "Compare an appeal with the same months last year using the Performance chart.",
          "Use countries and devices to understand where support comes from and how people read your messages.",
          "Leave donation totals, Gift Aid and supporter records to your donation platform and database.",
        ],
      },
      {
        heading: "Placement Ideas For Collection Points And Events",
        body: [
          "Supporters give when they are moved and have a moment, so codes do best where people pause: at the end of a talk, beside a collection tin, on the back of a programme. A code on a passing van is rarely scanned.",
        ],
        bullets: [
          "Collection tins and buckets, with the readable slug large enough to remember.",
          "The final slide of a community talk, left on screen during questions.",
          "Charity-shop till points, leading to volunteering opportunities rather than donations.",
          "Sponsored-event finish lines, leading to a page where participants can share their own fundraising link.",
        ],
      },
    ],
    faqs: [
      { q: "Can A Trustee See The Figures Without Editing Links?", a: "Yes. The Viewer role allows someone to see links and their results without changing them." },
      { q: "Can We Thank The Supporters Who Shared Most?", a: "If each supporter's link is credited to them as a referrer, the reports list top referrers by clicks, which is a fair basis for a thank-you." },
      { q: "Does PRL.gg Process Donations?", a: "No. PRL.gg links to your donation page; payment handling stays with whichever platform you use." },
      { q: "Is There A Charity Discount?", a: "Plan details are not published. Book a call at https://prl.gg/book-a-call/ to discuss your organisation's needs." },
      { q: "Can Old Leaflets Lead To A New Appeal?", a: "Yes. Change the destination of the leaflet's link and every printed copy follows it." },
      { q: "Can Volunteers Share Links From Their Phones?", a: "Yes. Links can be copied or shared in one tap to WhatsApp, Facebook, Instagram, LinkedIn, email and SMS." },
    ],
    related: ["use-cases/referral-programs", "product/campaign-management", "use-cases/print-marketing", "use-cases/social-media-marketing", "qr-codes/qr-code-best-practices"],
    status: "verified",
  },
  {
    slug: "industries/media-and-publishing",
    category: "industries",
    template: "industry",
    title: "Media And Publishing",
    seoTitle: "Links For Publishers: Articles, Subscriptions, Sponsors",
    description: "Short links for publishers: article sharing, subscription drives, print-to-web QR codes and sponsor links with click reports you can share with advertisers.",
    eyebrow: "Publishing",
    intro: "Publishers move readers between print, newsletters, social feeds and sponsors. PRL.gg gives each of those journeys a readable link and a clear count of who followed it.",
    audience: "Magazines, newspapers, newsletter publishers and digital media teams.",
    intent: "commercial",
    capabilities: ["shortening", "custom-slugs", "qr", "utm", "multi-slugs", "analytics", "campaigns", "team", "link-history", "extension", "destination-edit", "issues"],
    sections: [
      {
        heading: "From The Printed Page To The Website",
        body: [
          "Print editions can point readers to a full interview, a gallery or a subscription offer with a QR code or a short slug printed beside the story. Because the code encodes the link, the destination can be corrected after the issue has gone to press.",
        ],
      },
      {
        heading: "Sponsor Links You Can Report On",
        body: [
          "Sponsors want to know how many readers clicked. A dedicated slug for each sponsor placement, with UTM tags and a campaign per sponsor, gives a clear click count, unique visitors, devices and countries over any date range. Those figures can be compared with the previous period.",
        ],
        bullets: [
          "Example: PRL.gg/partner-feature in a newsletter and the same destination behind a print QR code, reported separately.",
          "Example: a sponsor campaign reviewed monthly against the same month last year.",
        ],
      },
      {
        heading: "Subscription Drives And Newsrooms",
        body: [
          "A subscription drive spreads across many channels at once. Separate links for each, grouped in a campaign, show which channel brought readers to the offer page. In a busy newsroom, team roles and link history make it clear who created or edited a link and what changed.",
        ],
      },
      {
        heading: "Podcasts, Video And Spoken Links",
        body: [
          "Audio and video formats have a particular problem: listeners cannot click. A slug that is easy to say, such as PRL.gg/episode-42, gives presenters something they can read on air and listeners can remember. Each show or episode can have its own slug, and the analytics confirm whether the mention actually led anyone to the page.",
          "Where a story is updated or a correction is published, the link mentioned on air can be redirected to the latest version. That avoids leaving listeners on a page that has since been superseded.",
        ],
        bullets: [
          "Example: a presenter reading out PRL.gg/listener-survey at the end of an episode.",
          "Example: a video description link that moves to the follow-up story once it is published.",
        ],
      },
      {
        heading: "Archive Links And Long-Lived Content",
        body: [
          "Articles get restructured and URLs change when a site is redesigned. Links printed in back issues or shared years ago can break. Because a PRL.gg link sits between the reader and the page, an editor can repoint it to the new address, and link health scanning flags links that have become broken or show warnings.",
        ],
      },
      {
        heading: "Worked Example: A Sponsored Newsletter Series",
        body: [
          "An illustrative scenario for a fictional weekly newsletter selling a four-issue sponsorship. The sponsor wants evidence that readers clicked, and the editorial team wants to keep the sponsor's figures separate from its own story links.",
        ],
        steps: [
          { title: "Create A Sponsor Campaign", body: "Name the campaign after the sponsor and the series, so every placement for them is totalled in one place." },
          { title: "One Slug Per Issue And Position", body: "Make PRL.gg/partner-issue1-top, PRL.gg/partner-issue1-footer and so on, tagged with UTM parameters for the newsletter source." },
          { title: "Add The Print Edition", body: "If the series also runs in print, add a QR code on its own slug so print and email can be compared." },
          { title: "Report At The End Of The Run", body: "Read clicks, unique visitors, devices and countries per placement and for the campaign as a whole, then pass the figures to the sponsor in whatever format you normally use." },
        ],
      },
      {
        heading: "Habits That Keep A Newsroom's Links Clean",
        body: [
          "Newsrooms create links quickly and under deadline, which is when inconsistencies creep in. Agreeing a few conventions early makes the figures far easier to trust later.",
        ],
        bullets: [
          "Agree a slug pattern by section, such as PRL.gg/sport- or PRL.gg/money-, so links are easy to search.",
          "Keep sponsor links in their own campaigns, never mixed with editorial traffic.",
          "Use saved places in the UTM library so every desk tags the newsletter, social and print sources the same way.",
          "Act on issues: when a link tagged for one source is mostly clicked from another site, create a proper link for that channel.",
        ],
      },
      {
        heading: "Print Placement For Editions And Supplements",
        body: [
          "Readers scan printed codes when the page promises something the paper cannot hold: a full gallery, a longer interview, a video or a recipe card to save. A code placed at the end of a story, where curiosity is highest, tends to work better than one in the margin.",
          "Give each placement its own slug, for example the cover line, the end of the feature and the subscription advert, and the timeline will show how long a printed issue keeps generating visits after it leaves the newsstand.",
        ],
      },
    ],
    faqs: [
      { q: "Can A Print QR Code Be Corrected After The Issue Is Printed?", a: "Yes. The code encodes the short link, so changing the destination fixes where every printed copy leads." },
      { q: "Can Several Desks Share One Workspace?", a: "Yes. Team roles control who can create, edit or only view links, and the Mine / Workspace switch separates a person's own links from the whole team's." },
      { q: "Can I Share Click Reports With A Sponsor?", a: "Analytics can be read per link and per campaign; how you pass those figures to sponsors is up to you. No dedicated client-sharing portal is documented." },
      { q: "Does PRL.gg Connect To Our Content System?", a: "No CMS integration is documented. A browser extension is available for creating links while you work in the browser." },
      { q: "Can Editors See Who Changed A Link?", a: "Yes. Every link has a history of who changed what and when." },
    ],
    related: ["use-cases/newsletter-publishers", "use-cases/print-marketing", "product/utm-tracking", "use-cases/client-campaign-reporting", "product/browser-extension"],
    status: "verified",
  },
  {
    slug: "industries/saas",
    category: "industries",
    template: "industry",
    title: "SaaS",
    seoTitle: "Short Links For SaaS Trials, Docs And Release Notes",
    description: "Readable links for SaaS trial sign-ups, help docs, release notes and partner programmes, with UTM tagging, affiliate crediting and links that survive doc moves.",
    eyebrow: "Software",
    intro: "Software companies publish constantly: trial pages, documentation, changelogs, webinars and partner offers. PRL.gg gives those links stable, readable addresses and shows which channels bring people to them.",
    audience: "Product marketers, growth teams, developer relations and customer success teams at software companies.",
    intent: "commercial",
    capabilities: ["shortening", "custom-slugs", "utm", "multi-slugs", "crediting", "campaigns", "destination-edit", "analytics", "issues", "extension", "api-future"],
    sections: [
      {
        heading: "Documentation Links That Do Not Break",
        body: [
          "Help centres get reorganised. A link to a setup guide pasted into an onboarding email, an in-app tooltip or a support macro breaks the moment the page moves. Putting a PRL.gg link in front of the page, such as PRL.gg/setup-guide, means the docs team can repoint it when the structure changes and every email already sent keeps working.",
          "Link health scanning reports whether each link is working, broken or showing warnings, which helps catch documentation moves that nobody announced.",
        ],
      },
      {
        heading: "Trials, Launches And Release Notes",
        body: [
          "A feature launch typically goes out in a changelog post, a product email, a LinkedIn update and a webinar invitation. Separate slugs for each, tagged with UTM parameters as they are built, show which channel actually drove visits to the trial or announcement page. A campaign gathers them into a single launch figure.",
          "PRL.gg also watches for mismatches: if a link tagged for one source is mostly clicked from another site, it raises an issue so the team can create a proper link for that channel or mark the traffic as expected.",
        ],
        bullets: [
          "Example: PRL.gg/v4-changelog, PRL.gg/v4-email and PRL.gg/v4-linkedin, all leading to the same launch page.",
          "Example: a webinar replay link added to the launch campaign after the event.",
        ],
      },
      {
        heading: "Partners, Resellers And Affiliates",
        body: [
          "Many software businesses grow through partners. Each partner or affiliate can be credited with utm_affiliate or utm_referral, and the UTM library lists every partner's links and clicks. Coupon codes can be attached with utm_coupon_code, and a campaign can carry a default coupon for a promotion.",
        ],
      },
      {
        heading: "A Note On Programmatic Access",
        body: [
          "Product teams often ask about creating links from their own application. PRL.gg is designed with future API integrations in mind, but no public API is documented as available today. For now, links are created in the dashboard, through bulk upload or with the browser extension.",
        ],
      },
      {
        heading: "Worked Example: Moving The Help Centre",
        body: [
          "An illustrative case for a fictional software company migrating its help centre to a new structure. Hundreds of onboarding emails, in-app tooltips and support replies already point at old article addresses.",
        ],
        steps: [
          { title: "Put Short Links In Front Of Key Articles", body: "Before the move, create slugs such as PRL.gg/setup-guide and PRL.gg/billing-help, and use them in templates, tooltips and macros from now on." },
          { title: "Export A List For The Migration", body: "When the move happens, download more than 50 links as a ready bulk-upload file, change the destinations in the spreadsheet and keep a record of the mapping." },
          { title: "Repoint And Check", body: "Update each destination to the new article. Test destination confirms the new page loads and shows its name." },
          { title: "Watch Link Health", body: "Health scanning reports any link that is now broken or shows warnings, so missed articles surface quickly." },
        ],
      },
      {
        heading: "Mistakes Growth Teams Often Make",
        body: [
          "Software teams usually have good analytics on their own product, which makes it tempting to skip discipline on the links that lead into it. The gaps tend to show up when someone asks which channel actually worked.",
        ],
        bullets: [
          "Pasting raw article URLs into onboarding emails that will be sent for years.",
          "Tagging every launch link with the same utm_source, so the changelog and LinkedIn cannot be separated.",
          "Ignoring source mismatch issues, which often reveal a channel nobody planned for.",
          "Treating click counts as sign-ups; conversions belong in your product analytics.",
          "Leaving promotional trial links live after a pricing change; set an expiry instead.",
        ],
      },
      {
        heading: "Events, Webinars And Conference Talks",
        body: [
          "Software companies spend heavily on talks and booths, and the hardest part is knowing whether a talk sent anyone to the product afterwards. A slug on the final slide, such as PRL.gg/talk-berlin, and a QR code on the booth banner give each appearance its own figure.",
          "Webinar invitations benefit from an expiry on the registration link, and the replay can later be added to the same campaign. Comparing each conference's links over the following weeks shows which events keep paying back long after the stand is packed away.",
        ],
      },
    ],
    faqs: [
      { q: "Can We Create Links Quickly While Writing Release Notes?", a: "Yes. The browser extension lets you create links while you work in the browser, and the dashboard's Create link steps show every UTM tag as you build." },
      { q: "Can Customer Success See Which Help Links Customers Open?", a: "They can see clicks, unique visitors and timelines per link. PRL.gg does not identify individual customers." },
      { q: "Can We Create PRL.gg Links From Our Own Product?", a: "Not at present. Programmatic access is described as a future direction, and no public API is documented as available. Talk to sales at https://prl.gg/book-a-call/ if it matters to your plans." },
      { q: "How Do We Keep Links In Old Onboarding Emails Working?", a: "Put a PRL.gg short link in the email and change its destination whenever the help article moves." },
      { q: "Will We Be Warned If A Docs Link Breaks?", a: "PRL.gg scans links for health and reports whether each one is working, broken or showing warnings." },
      { q: "Can We Credit Trial Sign-Ups To A Partner?", a: "PRL.gg credits clicks, not sign-ups. Give each partner a credited link and the reports show clicks and visitors per partner; conversions stay in your own systems." },
    ],
    related: ["use-cases/product-launches", "product/utm-tracking", "use-cases/affiliate-marketing", "product/destination-management", "use-cases/developers"],
    status: "verified",
  },
  {
    slug: "industries/financial-services",
    category: "industries",
    template: "industry",
    title: "Financial Services",
    seoTitle: "Link Management For Financial Services Teams",
    description: "Short links for financial firms' public guides, application pages and adviser outreach. Review PRL.gg against your own compliance needs before use.",
    eyebrow: "Financial Services",
    intro: "Advisers, brokers and financial firms share application pages, guides and meeting links every day. PRL.gg can make those links readable and measurable. Whether it suits regulated or confidential material is a decision for your own compliance function.",
    audience: "Marketing and client-services teams at advisory firms, brokers, lenders and insurers.",
    intent: "commercial",
    capabilities: ["shortening", "custom-slugs", "password", "expiry", "click-limit", "disable", "team", "logs", "link-history", "analytics", "support"],
    sections: [
      {
        heading: "Where Short Links Help In A Finance Team",
        body: [
          "Much of a financial firm's outreach is public: a market commentary, a guide to a product, a seminar registration page or an adviser's meeting-booking link. A clear slug such as PRL.gg/pension-guide is easier to include in a letter or read on a call than a long address, and analytics shows whether the outreach was opened at all.",
        ],
        bullets: [
          "Example: a printed seminar invitation with a QR code leading to the registration page.",
          "Example: separate slugs for an adviser's email signature and LinkedIn profile.",
        ],
      },
      {
        heading: "Access Controls, Described Plainly",
        body: [
          "PRL.gg links can carry a password, an expiry date and time, a click limit or a country rule, and any link can be switched off instantly. These control who can reach a link and for how long. PRL.gg does not publish a security standard for these protections, so they should not be treated as a substitute for your firm's approved document-sharing system.",
        ],
      },
      {
        heading: "Oversight Inside The Team",
        body: [
          "Roles from Owner to Viewer decide who can create, edit, disable or view links. Every link has a history of who changed what and what it was before, and the Logs page records sign-ins, actions and data changes with search, date filters and export. Owners and admins can see which devices a person is signed in on and sign them out.",
          "These features support internal good practice. Whether they meet a particular regulatory record-keeping requirement is something your compliance team must judge.",
        ],
      },
      {
        heading: "Before You Adopt It",
        body: [
          "PRL.gg does not publish any financial-services certification or regulatory attestation. Please check the service against your own compliance, data-protection and record-keeping requirements, and book a conversation with the PRL.gg team at https://prl.gg/book-a-call/ to raise the questions your compliance and information-security colleagues need answered.",
        ],
        note: "This page is awaiting confirmation from PRL.gg on what can be stated about regulated use.",
      },
      {
        heading: "Worked Example: A Public Retirement Seminar",
        body: [
          "This illustrative example concerns a fictional advisory firm promoting a free evening talk on retirement planning. Everything involved is public material, which is where PRL.gg is most straightforward to use while its regulated use remains unconfirmed.",
        ],
        steps: [
          { title: "Create The Registration Link", body: "Make PRL.gg/retirement-talk leading to the public registration page, with an expiry at noon on the day of the talk." },
          { title: "Give Each Adviser A Slug", body: "Separate slugs for each adviser's email signature and LinkedIn profile show whose network responded, without involving any client data." },
          { title: "Print The Invitation", body: "Add a QR code and the readable slug to the printed invitation sent to the local community." },
          { title: "Afterwards", body: "Repoint the link to a public summary of the talk and compare channels in the campaign. Any follow-up with attendees happens through your own approved systems." },
        ],
      },
      {
        heading: "Deciding What Stays Out Of PRL.gg",
        body: [
          "Until PRL.gg publishes more about its suitability for regulated use, the safest approach is to draw a clear line internally between public marketing material and anything confidential. The list below is a prompt for that discussion, not advice on your obligations.",
        ],
        bullets: [
          "Public guides, commentary and event pages: usually the natural fit for short links.",
          "Personalised illustrations, statements, valuations and account details: keep them in your approved client systems.",
          "Promotional material subject to sign-off: agree who may change a destination, and review link history for changes.",
          "Departing staff: owners and admins can see the devices a person is signed in on and sign them out.",
        ],
      },
      {
        heading: "What A Marketing Team Can Measure",
        body: [
          "For public material, click data answers practical questions: whether a printed seminar invitation outperforms email, which adviser's network engages with commentary, and whether a market update is read in the regions it was written for. Clicks, unique visitors, devices, countries and the Performance chart cover these.",
          "PRL.gg does not identify who clicked, and it does not record any financial outcome. Enquiries, applications and advice records stay in your own systems, where your compliance arrangements already apply.",
        ],
      },
    ],
    faqs: [
      { q: "Can We See Which Adviser's Outreach Was Opened?", a: "Yes, if each adviser uses their own slug or a link credited to them as a referrer. Analytics shows clicks and unique visitors per link, not the identity of the reader." },
      { q: "Can A Link Be Stopped Immediately If Content Is Withdrawn?", a: "Yes. Any link can be switched off instantly, and its status then shows as Disabled in the Links list." },
      { q: "Is PRL.gg Approved For Regulated Financial Communications?", a: "No such approval or certification is published. Your compliance team should assess it, and the PRL.gg team can be reached at https://prl.gg/book-a-call/." },
      { q: "Can I Send A Client A Password-Protected Link To A Document?", a: "PRL.gg can add a password to a link, but it does not publish a security standard for that protection. Use your firm's approved channel for confidential client documents." },
      { q: "Can An Expired Link Be Reopened For A Client?", a: "Yes. Links can be extended or reactivated without being reissued, so the client keeps the same address." },
      { q: "Can We Export A Record Of Who Changed Links?", a: "The Logs page supports search, date filters and export, and each link has its own change history." },
    ],
    related: ["security/secure-document-sharing", "security/team-permissions", "security/sessions-and-devices", "use-cases/sales-teams", "product/link-security"],
    status: "needs-client-input",
  },
  {
    slug: "industries/automotive",
    category: "industries",
    template: "industry",
    title: "Automotive",
    seoTitle: "Vehicle Listing And Test-Drive Links For Dealerships",
    description: "QR codes on windscreen cards, short links for vehicle listings and test-drive booking pages, and per-salesperson tracking for car dealerships and showrooms.",
    eyebrow: "Automotive",
    intro: "Dealerships sell from the forecourt and from the screen at the same time. PRL.gg connects the two, putting a scannable link on every vehicle and showing which listings and salespeople draw interest.",
    audience: "Car dealerships, used-vehicle traders, showroom managers and automotive marketers.",
    intent: "commercial",
    capabilities: ["qr", "destination-edit", "bulk", "multi-slugs", "crediting", "analytics", "expiry", "sharing", "link-dashboard"],
    sections: [
      {
        heading: "A Code On Every Windscreen",
        body: [
          "Visitors walking the forecourt out of hours cannot ask a salesperson for the specification. A windscreen card with a QR code leading to that vehicle's listing answers the question there and then. When the vehicle sells, the same card's link can be repointed to similar stock, so a sold car still helps the next sale.",
          "Bulk upload turns a stock spreadsheet into a link and QR code for every vehicle in one pass, and the Recent uploads history shows how many rows were created, skipped or failed.",
        ],
        bullets: [
          "Example: one row per registration in a CSV, producing slugs such as PRL.gg/stock-4471.",
          "Example: a sold vehicle's card redirected to the dealer's list of similar models.",
        ],
      },
      {
        heading: "Test Drives And Showroom Events",
        body: [
          "A test-drive booking link is shared in adverts, messages and on the showroom wall. Separate slugs show which source prompts bookings, and an expiry date suits launch-weekend events or a model-year sales push that should end on a set date.",
        ],
      },
      {
        heading: "Salespeople And Their Follow-Up",
        body: [
          "Each salesperson can send listing links credited to them as a referrer, so the dashboard shows whose follow-up messages are being opened. One-tap sharing to WhatsApp, SMS and email fits the way buyers prefer to be contacted, and the click count updates on its own as interest arrives.",
          "The Links list's 'At a glance' row shows links with no clicks yet, which can quietly point to vehicles whose listing needs a better photo or price.",
        ],
      },
      {
        heading: "Brochures And Service Reminders",
        body: [
          "Printed model brochures and service-department leaflets can carry codes to the latest specification or a service booking page. Because the destination can change, a brochure printed before a model update still leads to current information.",
          "Service reminders sent by SMS work the same way: a short slug such as PRL.gg/book-service is easier to trust in a text message than a long address, and its clicks show how many customers responded.",
        ],
      },
      {
        heading: "Worked Example: A Weekly Stock Refresh",
        body: [
          "An illustrative routine for a fictional used-car dealership with a forecourt that changes every week. The sales manager wants each vehicle's card to lead to its listing, and sold cars to stop sending buyers to dead ends.",
        ],
        steps: [
          { title: "Export New Arrivals", body: "Each Monday, export new stock to a spreadsheet with one row per vehicle: a slug based on the stock number, the listing URL and the campaign for that intake of stock." },
          { title: "Bulk Upload", body: "Create the links and QR codes in one pass, then download any errors and warnings to fix rows with a missing listing." },
          { title: "Print The Windscreen Cards", body: "Add each code and its readable slug to the card template, so passers-by can scan or type." },
          { title: "Tidy Sold Vehicles", body: "As cars sell, repoint their links to similar stock. The 'At a glance' row shows links with no clicks, a prompt to review listings that are not drawing interest." },
        ],
      },
      {
        heading: "Placement On The Forecourt And In The Showroom",
        body: [
          "Buyers scan when they are close enough to read and have a question in mind, usually about price, history or specification. Codes placed where those questions arise work hardest.",
        ],
        bullets: [
          "Inside the passenger-side windscreen at eye level, readable without opening the car.",
          "On showroom plinth cards, leading to the model's specification and finance pages you already host.",
          "On the service desk, leading to the service booking page.",
          "On key fobs or handover packs, leading to a welcome page with manuals and service information.",
        ],
        note: "Test codes through tinted glass and in low winter light before printing a full batch.",
      },
      {
        heading: "Mistakes That Cost Dealerships Enquiries",
        body: [
          "Most forecourt link problems appear weeks after printing, when a car has sold or a listing has moved. A little care at the start prevents them.",
        ],
        bullets: [
          "Linking cards directly to a classified-site advert that disappears when the vehicle sells.",
          "Using one showroom link for all stock, so nobody can tell which vehicles draw interest.",
          "Leaving launch-event links running after the event, promising offers that have ended.",
          "Forgetting that different branches may need their own slugs for a fair comparison.",
        ],
      },
    ],
    faqs: [
      { q: "Can After-Hours Scans Be Seen Separately?", a: "The clicks heatmap's time-wise view shows the hours scans arrive, so you can see how much forecourt interest comes after the showroom closes." },
      { q: "Should Each Vehicle Have Its Own Link?", a: "Yes. A slug per vehicle lets each listing report on its own, and a campaign for each stock intake or each site gives the overall figure." },
      { q: "Does PRL.gg Connect To Our Dealer Management System?", a: "No dealer-system integration is documented. You can export stock to a spreadsheet and use bulk upload to create links for each vehicle." },
      { q: "What Happens To A Windscreen Code After The Car Sells?", a: "Change the link's destination, for example to similar stock, or switch it off." },
      { q: "Can I See Which Salesperson's Links Get Clicked?", a: "Yes, if each salesperson's links are credited to them as a referrer." },
      { q: "Which Listings Are Attracting No Interest?", a: "The Links list's 'At a glance' row counts links with no clicks yet, and the list can be sorted and filtered by clicks and unique visitors." },
      { q: "Can A Launch-Weekend Link Stop On Time?", a: "Yes. Give it an expiry date and time and PRL.gg disables it automatically when the weekend ends." },
    ],
    related: ["product/bulk-link-creation", "use-cases/sales-teams", "qr-codes/qr-code-print-size-and-placement", "use-cases/whatsapp-marketing", "security/disabling-links"],
    status: "verified",
  },
  {
    slug: "industries/beauty-and-salons",
    category: "industries",
    template: "industry",
    title: "Beauty And Salons",
    seoTitle: "Booking And Price-List Links For Salons And Spas",
    description: "Short links and QR codes for salon booking pages, price lists, aftercare guides and stylist profiles, with referral tracking for each stylist and loyal client.",
    eyebrow: "Beauty",
    intro: "Salons, barbers and spas live on repeat bookings and recommendations. PRL.gg makes the booking link easy to find, keeps price lists current and shows which stylist or client is bringing people in.",
    audience: "Hair salons, barbers, nail and beauty studios, spas and independent stylists.",
    intent: "commercial",
    capabilities: ["custom-slugs", "qr", "destination-edit", "profiles", "crediting", "expiry", "analytics", "sharing"],
    sections: [
      {
        heading: "The Booking Link, Everywhere A Client Looks",
        body: [
          "Clients book from an Instagram bio, a business card, a mirror sticker or a reminder message. A readable slug such as PRL.gg/book-studio works in all of them and leads to whichever booking system you already use. Giving each placement its own slug shows which one clients actually tap.",
        ],
      },
      {
        heading: "Price Lists That Can Change Quietly",
        body: [
          "Prices and treatments change, but laminated menus at the reception desk tend to stay. A QR code on the desk card that encodes a PRL.gg link can always lead to the current price list. When a new treatment is introduced, update the page and the card is still correct.",
        ],
        bullets: [
          "Example: a mirror sticker that leads to an aftercare guide for colour treatments.",
          "Example: a desk card that moves from the summer price list to the autumn one.",
        ],
      },
      {
        heading: "Stylist Pages And Recommendations",
        body: [
          "Many clients follow a particular stylist. A Creator or Business profile page for each stylist can show their work, booking link and social icons, with a choice of fonts, header layouts and link thumbnails previewed on mobile and desktop. Profile analytics show visits, clicks per link and per social icon.",
          "Recommendation offers can be credited to the client who referred a friend, and a seasonal offer link can expire on the date the promotion ends.",
        ],
      },
      {
        heading: "Quiet Weeks And Well-Timed Offers",
        body: [
          "Most salons have slow afternoons and quieter months. Analytics shows when clients tap your booking link, by hour and by month, so a mid-week offer can be posted at the time people are actually looking. An offer link with an expiry date keeps the promotion honest: it simply stops when the quiet spell is over.",
          "Because a link opened once is counted once, previews in group chats and restored browser tabs do not inflate the figures, which keeps comparisons between offers fair.",
        ],
      },
      {
        heading: "Worked Example: Introducing A New Treatment",
        body: [
          "An illustrative case for a fictional independent salon adding a new hair treatment. The owner wants clients to find the details easily, wants to know whether the in-salon card or Instagram creates more interest, and wants the launch offer to end on time.",
        ],
        steps: [
          { title: "Publish The Treatment Page", body: "Add the treatment, its price and aftercare to your website or booking page." },
          { title: "Create The Launch Links", body: "Make PRL.gg/gloss-launch for Instagram, a separate slug for the mirror stickers and one for the reminder messages sent to existing clients." },
          { title: "Set The Offer Window", body: "Give the introductory offer link an expiry at the end of the launch month." },
          { title: "Update The Profile", body: "Add the treatment to the salon's profile page so it appears alongside the booking link and social icons." },
          { title: "Review", body: "Compare the slugs' clicks and use the heatmap to see when clients look, which helps time the next post." },
        ],
      },
      {
        heading: "Common Salon Link Mistakes",
        body: [
          "Small salons rarely have time to manage links, so the mistakes are understandable. Each one is easy to correct once spotted.",
        ],
        bullets: [
          "Printing the booking system's long address on business cards, then changing booking system.",
          "Using a single link on every mirror, so you cannot tell which station's clients engage.",
          "Leaving an expired offer in the Instagram bio, which disappoints clients who tap it.",
          "Sharing a stylist's personal booking link in a way that cannot be redirected when they move to another day or salon.",
        ],
      },
      {
        heading: "Placement Around The Salon",
        body: [
          "Clients have idle minutes in a salon: waiting at reception, sitting under a dryer, paying at the desk. Those are the moments a code is noticed and used, so place codes where people sit or wait rather than on the door.",
        ],
        bullets: [
          "Mirror stickers at each station, for aftercare guides and rebooking.",
          "Reception and waiting-area cards, for the current price list.",
          "Appointment cards, with the booking slug printed clearly for typing.",
          "Retail shelves, for product information or a how-to video you already host.",
          "Gift-voucher envelopes, for the booking page the recipient will need.",
        ],
      },
    ],
    faqs: [
      { q: "What Happens To A Stylist's Link When They Leave?", a: "Repoint it to the salon's main booking page or another stylist, so cards and messages already given to clients still help the business." },
      { q: "Can I See When Clients Usually Look For Appointments?", a: "Yes. The clicks heatmap switches between month-wise and time-wise views, showing the busiest months and hours." },
      { q: "Can A Mobile Stylist Use PRL.gg Without A Salon?", a: "Yes. A single readable booking link and a Creator or Personal profile page work just as well for someone who travels to clients, and the QR code can go on business cards or a van." },
      { q: "Can I Change My Price-List QR Code After Printing?", a: "Yes. Update the link's destination and the card on the desk leads to the new list." },
      { q: "Does PRL.gg Take Salon Bookings?", a: "No. It links to your existing booking page and reports on the clicks." },
      { q: "Can Each Stylist Have Their Own Page?", a: "Yes. Profiles can be created for Creator, Business, Personal or Event use, each with its own links and analytics." },
      { q: "Can I Tell Which Stylist Brings The Most New Clients?", a: "PRL.gg shows clicks per credited link. Bookings themselves are recorded in your booking system." },
      { q: "Can A Client Share My Booking Link Easily?", a: "Yes. Links can be shared in one tap to WhatsApp, Instagram, Facebook, email and SMS." },
    ],
    related: ["use-cases/creators", "use-cases/referral-programs", "qr-codes/qr-code-colours", "use-cases/instagram-marketing", "use-cases/small-businesses"],
    status: "verified",
  },
  {
    slug: "industries/consulting",
    category: "industries",
    template: "industry",
    title: "Consulting",
    seoTitle: "Proposal And Insight Links For Consulting Firms",
    description: "Password-protected proposal links, expiring pricing documents and trackable thought-leadership links for consulting firms and independent advisers.",
    eyebrow: "Consulting",
    intro: "Consultancies send two kinds of link: private ones, such as proposals and pricing, and public ones, such as reports and articles. PRL.gg handles both, with protection for the first and measurement for the second.",
    audience: "Management consultancies, boutique advisory firms and independent consultants.",
    intent: "commercial",
    capabilities: ["custom-slugs", "password", "expiry", "click-limit", "disable", "analytics", "notifications", "utm", "campaigns", "branded-links"],
    sections: [
      {
        heading: "Proposals That Open On Your Terms",
        body: [
          "A proposal sent as a link to a shared document can be forwarded indefinitely. With PRL.gg, the link can carry a password, close on a set date and time, or stop after a set number of clicks. If a prospect asks for more time, extend the link instead of sending a new one; if the engagement falls through, switch it off.",
          "Because protected links still record analytics, you can see whether the proposal was opened before the follow-up call, and the daily notification names your busiest links.",
        ],
        bullets: [
          "Example: PRL.gg/proposal-northwind with a password shared by phone and an expiry at the end of the quarter.",
          "Example: a pricing appendix limited to a handful of clicks.",
        ],
        note: "These are access controls on the link. PRL.gg does not publish a security standard for them, so follow your own policies for confidential material.",
      },
      {
        heading: "Thought Leadership That You Can Measure",
        body: [
          "Reports, articles and webinar replays are how many firms earn attention. A distinct slug for each channel, tagged with UTM parameters, and a campaign for each report show whether LinkedIn, the newsletter or a conference talk brought readers in. The Performance chart compares any period with the previous one or the same months last year.",
        ],
      },
      {
        heading: "Links That Look Like The Firm",
        body: [
          "A readable slug carries the firm's voice: recipients can see what a link is before they tap it, which matters when you are writing to senior people who are cautious about unfamiliar URLs.",
          "A slug such as PRL.gg/q3-outlook also reads well on a conference slide or in a printed report, where a long address would be ignored. Each link is served over HTTPS, and link-level rules are applied before the reader reaches the destination.",
        ],
      },
      {
        heading: "Workshops And Client Sessions",
        body: [
          "Workshop materials, pre-reading and feedback forms are shared with client teams throughout an engagement. A short link per session keeps them easy to find, and switching the links off at the end of the engagement tidies up access. Every link has a history, so colleagues taking over an account can see what was shared and when it was last changed.",
        ],
      },
      {
        heading: "Worked Example: A Competitive Pitch",
        body: [
          "An illustrative plan for a fictional boutique consultancy pitching for a strategy review. The proposal, the pricing and the case studies each need a different level of openness, and the partner wants to know whether the client engaged before the shortlisting call.",
        ],
        steps: [
          { title: "Separate The Materials", body: "Create PRL.gg/proposal-harbour for the main document, PRL.gg/pricing-harbour for the fees, and PRL.gg/cases-harbour for public case studies." },
          { title: "Protect What Needs It", body: "Add a password to the proposal and pricing, share the password by phone, and set an expiry at the decision date. Leave the case studies open." },
          { title: "Follow Engagement", body: "Analytics shows when each link was opened and from which device and country, and the daily notification names your busiest links." },
          { title: "Close Out", body: "If the pitch is won, extend the links for the engagement team. If it is lost, switch them off so the material stops circulating." },
        ],
      },
      {
        heading: "Measuring Thought Leadership Sensibly",
        body: [
          "Insight pieces are slow-burning. A report may be read in bursts over months as it is mentioned in talks and passed around. Judging it on its first week understates it, so look at the longer pattern.",
        ],
        bullets: [
          "Keep one campaign per report and add new links to it as the report is cited in talks and articles.",
          "Use the Performance chart over the whole period rather than only launch week.",
          "Check the country filter to see whether the target market is reading.",
          "Credit links to colleagues who share the report, so the firm sees whose networks carry its ideas furthest.",
        ],
      },
      {
        heading: "Common Mistakes With Client-Facing Links",
        body: [
          "Consultants send links in a hurry between meetings, and small slips can undermine an otherwise polished pitch.",
        ],
        bullets: [
          "Sending the shared-drive link to a draft proposal that keeps changing, rather than a stable short link.",
          "Forgetting to switch off pricing links after a lost pitch, so figures keep circulating.",
          "Using a slug that names the client in a way they would not want visible.",
          "Reading one click as a decision; a link opened once tells you it was seen, not what was thought.",
        ],
      },
    ],
    faqs: [
      { q: "Can A Pricing Link Stop After It Has Been Opened A Few Times?", a: "Yes. A click limit disables the link after a set number of clicks, which suits material meant for a small decision group." },
      { q: "Can Colleagues See Each Other's Proposal Links?", a: "That depends on how the workspace and roles are set up. The Mine / Workspace switch separates a person's own links from the team's." },
      { q: "Can I See Whether A Report Reached The Right Market?", a: "Analytics reports countries, and every Analytics tab has a country filter." },
      { q: "Will I Know If A Client Opened The Proposal?", a: "You will see that the link was clicked, when, and from which device and country. PRL.gg does not identify the individual." },
      { q: "Can I Revoke A Proposal Link?", a: "Yes. Switch it off, change the password, or let the expiry close it." },
      { q: "Can I Use My Own Domain For Links?", a: "Links are branded through readable slugs on PRL.gg. Other domain options are not documented." },
    ],
    related: ["security/sharing-proposals-and-pricing", "product/password-protection", "use-cases/linkedin-outreach", "security/revoking-access", "use-cases/client-campaign-reporting"],
    status: "verified",
  },
  {
    slug: "industries/legal-services",
    category: "industries",
    template: "industry",
    title: "Legal Services",
    seoTitle: "Link Management For Law Firms And Legal Teams",
    description: "Readable links for law firms' public guides, booking pages and seminar invitations. Assess PRL.gg against your own compliance needs before client use.",
    eyebrow: "Legal",
    intro: "Law firms share a mix of public material, such as guides and event invitations, and confidential client documents. PRL.gg suits the first well. For the second, your firm must decide whether it fits your obligations.",
    audience: "Marketing, business-development and practice-support teams at law firms and legal practices.",
    intent: "commercial",
    capabilities: ["custom-slugs", "password", "expiry", "click-limit", "disable", "team", "logs", "link-history", "analytics", "campaigns"],
    sections: [
      {
        heading: "Public-Facing Work First",
        body: [
          "Briefings on a change in the law, seminar invitations, consultation booking pages and recruitment pages are all public by design. A readable link makes them easier to include in a printed bulletin or a lawyer's email signature, and separate slugs per channel show which audiences engage. A campaign can gather a briefing series into one figure.",
          "Seminars and client breakfasts follow the same pattern. Registration links can expire when the date passes, and the Performance chart compares this year's series with the same months last year, which helps a business-development team judge whether the programme is growing.",
        ],
        bullets: [
          "Example: PRL.gg/employment-briefing in a client bulletin and on a seminar slide.",
          "Example: a trainee-recruitment link that expires when applications close.",
        ],
      },
      {
        heading: "What The Protections Do And Do Not Do",
        body: [
          "A PRL.gg link can require a password, expire on a set date, stop after a set number of clicks, or be switched off at once. These features limit who reaches a link. PRL.gg does not publish a security standard or certification for them, and they should not be relied on as a firm's approved method for sharing privileged or confidential client material.",
        ],
      },
      {
        heading: "Accountability Within The Practice",
        body: [
          "Roles control who may create, edit, disable or view links. Each link carries a history showing who changed what and what it was before, and the Logs page lists sign-ins, actions and data changes with search and export. These are helpful for good internal practice; whether they meet any professional or regulatory requirement is for your firm to determine.",
        ],
      },
      {
        heading: "Talk To Us Before Client Use",
        body: [
          "PRL.gg does not publish compliance attestations for legal-sector use. Please assess it against your firm's professional-conduct, data-protection and information-security requirements, and book a call at https://prl.gg/book-a-call/ to ask the questions your risk and compliance team need answered.",
        ],
        note: "This page is awaiting client confirmation on what can be stated about legal-sector use.",
      },
      {
        heading: "Worked Example: A Briefing On New Legislation",
        body: [
          "This illustrative example follows a fictional regional firm publishing a public briefing when a new employment law takes effect. The material is deliberately public, which keeps it within the use that does not depend on unpublished compliance facts.",
        ],
        steps: [
          { title: "Publish The Briefing", body: "Put the briefing on the firm's website and create PRL.gg/new-law-briefing pointing at it." },
          { title: "Give Each Channel Its Own Slug", body: "Separate slugs for the client bulletin, each partner's LinkedIn post and the printed handout at a client breakfast." },
          { title: "Correct Without Reissuing", body: "If guidance changes after publication, update the page or repoint the link to the revised briefing, so earlier bulletins lead to current information." },
          { title: "Read The Response", body: "A campaign totals the briefing series, while each slug shows which audience engaged. Use the figures to plan the next seminar topic." },
        ],
      },
      {
        heading: "Points For Your Risk And Compliance Team",
        body: [
          "Because PRL.gg's position on legal-sector use is unpublished, it helps to agree an internal note before fee earners start creating links. The points below are prompts for that note, not legal or regulatory advice.",
        ],
        bullets: [
          "Which material is public by design and can sit behind a short link.",
          "Which material is confidential or privileged and must stay in the firm's approved systems.",
          "Who may create, edit or disable links, and how changes are reviewed through link history and the Logs page.",
          "What the firm would need PRL.gg to confirm in writing before any wider use; raise it on a call with the team.",
        ],
      },
      {
        heading: "Where Readable Links Help A Firm's Marketing",
        body: [
          "Legal marketing relies heavily on print and spoken channels: seminar slides, directory entries, printed bulletins and talks at industry events. A long web address on a slide is rarely copied; a short slug such as PRL.gg/property-update can be noted down in seconds.",
          "Recruitment is another natural fit. Trainee and paralegal schemes are promoted at university fairs, on printed brochures and on social media, and a slug per channel with an expiry at the closing date shows where applicants found the scheme while closing the route on time.",
        ],
      },
    ],
    faqs: [
      { q: "Can Marketing See Which Practice Group's Briefing Performs Best?", a: "Yes, if each practice group's briefing has its own slug or campaign. Analytics shows clicks, unique visitors and countries for each." },
      { q: "Is PRL.gg Suitable For Sharing Privileged Documents?", a: "PRL.gg does not publish a security standard or compliance attestation, so that is a decision for your firm. Book a call with the team to discuss your requirements." },
      { q: "Can Partners Have Their Own Seminar Links?", a: "Yes. Each partner or practice group can have its own slug for the same registration page, and each one is reported separately." },
      { q: "Can A Seminar Invitation Stop Accepting Registrations?", a: "Yes. Set an expiry date on the registration link, or a click limit for a small round-table session." },
      { q: "Can We Stop A Link Working After A Matter Closes?", a: "Yes. Links can be switched off instantly or set to expire on a chosen date." },
      { q: "Can We See Who In The Firm Edited A Link?", a: "Yes. Link history and the Logs page record who changed what and when." },
    ],
    related: ["security/secure-document-sharing", "security/revoking-access", "security/roles-explained", "product/link-expiration", "use-cases/event-registration"],
    status: "needs-client-input",
  },
  {
    slug: "industries/recruitment-agencies",
    category: "industries",
    template: "industry",
    title: "Recruitment Agencies",
    seoTitle: "Job And Candidate Links For Recruitment Agencies",
    description: "Trackable job-advert links, expiring vacancy links and protected candidate shortlists for recruitment agencies, with per-board and per-consultant tracking.",
    eyebrow: "Recruitment",
    intro: "Recruiters post the same vacancy on several job boards, social feeds and messaging groups, then send shortlists to clients. PRL.gg shows which board works and lets vacancy and shortlist links close when the role is filled.",
    audience: "Recruitment agencies, in-house talent teams and independent recruiters.",
    intent: "commercial",
    capabilities: ["multi-slugs", "utm", "expiry", "password", "click-limit", "disable", "crediting", "analytics", "bulk", "team"],
    sections: [
      {
        heading: "Which Job Board Is Earning Its Fee",
        body: [
          "A vacancy might be advertised on two paid boards, LinkedIn, a WhatsApp community and a printed card at a careers fair. Giving each its own slug, all leading to the same application page, turns 'we got a lot of applicants' into a clear comparison by source, device and country.",
          "Saved places in the UTM library keep each board's usual source and medium, so consultants do not retype tags for every advert. Source checks warn when a tag does not match the chosen source.",
        ],
        bullets: [
          "Example: PRL.gg/site-manager-li and PRL.gg/site-manager-board for the same role.",
          "Example: a careers-fair banner QR code for a graduate scheme.",
        ],
      },
      {
        heading: "Vacancies That Close When The Role Is Filled",
        body: [
          "Old adverts linger and keep attracting applications. Setting an expiry on the vacancy link, or switching it off once an offer is accepted, stops new applications arriving through the link. If the role reopens, reactivate the same link.",
        ],
      },
      {
        heading: "Shortlists For Clients",
        body: [
          "A shortlist shared with a hiring manager is not meant to travel further. A password, an expiry date or a click limit on the shortlist link narrows who can open it and for how long. You will still see when it was opened. These are link controls, so candidate data handling should follow your agency's own policies.",
        ],
      },
      {
        heading: "Consultant-Level Reporting",
        body: [
          "Crediting each consultant's links to them as a referrer shows whose outreach is being opened, and the team-activity view summarises links made, edited and clicked per person over 7, 30 or 90 days. Bulk upload helps at the start of a large campaign, such as seasonal hiring with dozens of roles.",
        ],
      },
      {
        heading: "Careers Fairs And Campus Visits",
        body: [
          "Printed banners and flyers at careers fairs can carry a QR code for each scheme or client employer, with separate slugs showing which stand drew interest. When the fair is over, the codes can be redirected to the next intake rather than left pointing at a scheme that has closed.",
          "Graduate recruiters can also compare campuses: one slug per university fair shows where the strongest interest came from.",
        ],
      },
      {
        heading: "Worked Example: A Volume Hiring Campaign",
        body: [
          "An illustrative plan for a fictional agency filling a large number of seasonal warehouse roles for one client. The agency advertises in many places at once and needs to stop applications cleanly when the roles are filled.",
        ],
        steps: [
          { title: "Save Your Boards As Places", body: "Add each job board, social channel and community group to the UTM library with its usual source and medium." },
          { title: "Create The Set In One Go", body: "On the UTM Tracking step, choose a link for each place, so one vacancy produces a tagged slug for every board." },
          { title: "Credit The Consultants", body: "Credit each consultant's outreach links to them as a referrer, so the team can see whose messages are opened." },
          { title: "Close On Time", body: "Set an expiry at the planned closing date. If the client extends the campaign, reactivate the same links rather than reposting." },
        ],
      },
      {
        heading: "What To Measure For Each Vacancy",
        body: [
          "Recruitment metrics are easy to inflate and hard to interpret. Click data answers one question well: which source sent people to the application page. Keep it to that question and pair it with your own placement records.",
        ],
        bullets: [
          "Clicks and unique visitors per board, to judge whether a paid advert justifies its fee.",
          "Devices, to check whether candidates mostly apply from phones and whether the application page suits them.",
          "Countries, for roles that require local candidates.",
          "The timeline, to see how quickly interest fades after an advert goes live.",
        ],
      },
      {
        heading: "Mistakes That Muddy Recruitment Data",
        body: [
          "Recruitment teams move fast, and link habits tend to drift between consultants. Agreeing a few rules keeps reports comparable across the desk.",
        ],
        bullets: [
          "Posting the same untagged link on every board, which hides which board earned its fee.",
          "Leaving filled roles live, so candidates apply for jobs that no longer exist.",
          "Typing UTM tags by hand per advert instead of using saved places, which produces near-duplicate sources.",
          "Sending a client shortlist without an expiry, so it can circulate long after the hire.",
          "Treating clicks as applications; completed applications are recorded wherever candidates apply.",
        ],
      },
    ],
    faqs: [
      { q: "Can We See Which Advert Attracted Mobile Applicants?", a: "Yes. Analytics reports devices and browsers per link, so each board's mobile share can be compared." },
      { q: "Should A Shortlist Link Have A Click Limit?", a: "It can help. A small click limit, together with an expiry, narrows how far the link can travel. Follow your agency's own policies for candidate information." },
      { q: "Can Candidates Share A Vacancy Link With Friends?", a: "Yes. Links can be copied or shared in one tap to WhatsApp, LinkedIn, email and SMS, and those clicks are counted like any other." },
      { q: "Does PRL.gg Connect To Our Applicant Tracking System?", a: "No applicant-tracking integration is documented. Links lead to your existing application pages." },
      { q: "Can I Stop Applications Through A Link Once The Role Is Filled?", a: "Yes. Switch the link off or let its expiry close it." },
      { q: "Can I Compare Consultants' Outreach?", a: "Yes, through referrer crediting and the team-activity view." },
    ],
    related: ["use-cases/recruiting", "use-cases/linkedin-outreach", "security/one-time-links", "product/utm-tracking", "security/expiring-registration-links"],
    status: "verified",
  },
  {
    slug: "industries/manufacturing",
    category: "industries",
    template: "industry",
    title: "Manufacturing",
    seoTitle: "Packaging And Spec-Sheet QR Codes For Manufacturers",
    description: "QR codes on packaging, product labels and spec sheets that lead to current manuals, safety notes and spare-parts pages, editable without changing the print.",
    eyebrow: "Manufacturing",
    intro: "Manufactured products carry printed information for years, while manuals, safety notices and parts lists keep changing. PRL.gg puts a stable link between the label and the document, so the print can stay and the content can move on.",
    audience: "Manufacturers, product managers, technical documentation teams and distributors.",
    intent: "commercial",
    capabilities: ["qr", "destination-edit", "bulk", "multi-slugs", "analytics", "issues", "link-history", "team", "geo-rules"],
    sections: [
      {
        heading: "Packaging And Labels That Outlast The Manual",
        body: [
          "A QR code moulded into a casing or printed on a rating plate may be in service for a decade. If it points directly at a PDF, a website change can break it. A PRL.gg code encodes the short link instead, so the destination can follow the manual through every revision and website move.",
          "Codes can be downloaded as SVG for crisp reproduction on labels and packaging, set in colours that suit the artwork, and are scan-tested before they are offered.",
        ],
        bullets: [
          "Example: a pump's rating-plate code that leads to the latest installation manual.",
          "Example: a carton code that leads to assembly instructions in the buyer's language.",
        ],
      },
      {
        heading: "Spec Sheets For Distributors And Specifiers",
        body: [
          "Distributors and specifiers often work from downloaded spec sheets that are quietly out of date. Printing a short link such as PRL.gg/vx200-spec on every sheet gives them one address that always resolves to the current version. Link history records each change of destination, including what it pointed to before.",
        ],
      },
      {
        heading: "Whole Product Ranges At Once",
        body: [
          "A range with hundreds of SKUs needs hundreds of links. Bulk upload takes a CSV or Excel file with one row per product and produces the links and QR codes in one pass, with a downloadable list of any errors or warnings. More than 50 links can later be downloaded as a ready bulk-upload file for revisions.",
        ],
      },
      {
        heading: "Spotting Problems Early",
        body: [
          "Link health scanning reports broken links or warnings, which catches a document that has been moved or removed. Analytics by country also shows where products are being scanned, which can be informative for distribution teams; where a document only applies to certain markets, a country rule can allow or block visitors.",
        ],
      },
      {
        heading: "Trade Shows And Sales Literature",
        body: [
          "Trade-show stands, catalogues and sales brochures can carry codes that lead to product videos or the latest datasheets. Separate slugs for the stand and the catalogue show which one prompted interest, and the timeline shows whether scans continued after the show closed.",
        ],
      },
      {
        heading: "Worked Example: A Safety Notice For Products Already In The Field",
        body: [
          "An illustrative scenario for a fictional maker of garden machinery. A component issue is found in units already sold. Every unit carries a QR code on its rating plate that normally leads to the user manual.",
          "The documentation team publishes a safety notice page and temporarily repoints the affected model's link to it, so owners scanning their machine see the notice first, with a link onward to the manual. The clicks timeline and country breakdown show how widely the notice is being reached. PRL.gg does not contact owners or manage the recall process; it makes the printed code lead somewhere current. Link history records when the destination changed and what it was before.",
        ],
      },
      {
        heading: "A Recommended Setup For A Product Range",
        body: [
          "Setting the range up consistently at the start makes later revisions far easier, particularly when documentation and marketing are separate teams.",
        ],
        steps: [
          { title: "One Link Per Model, Not Per Document", body: "Use a slug such as PRL.gg/vx200 on the product itself, and decide where it leads: usually a model page linking to manuals, parts and notices." },
          { title: "Separate Print Placements", body: "Give the rating plate, the carton and the spec sheet their own slugs if you want to know which one owners and specifiers use." },
          { title: "Choose SVG For Production Artwork", body: "Vector codes stay sharp on labels, packaging and etched plates." },
          { title: "Assign Ownership", body: "Give the documentation team edit rights and other teams view rights, so destinations change only through the people responsible." },
        ],
      },
      {
        heading: "Common Mistakes With Product Codes",
        body: [
          "Codes on manufactured goods are hard to change once production starts, so mistakes are expensive to fix in print but easy to avoid at the design stage.",
        ],
        bullets: [
          "Encoding a document's direct file address instead of a short link that can be repointed.",
          "Using one link for an entire range, so a notice for one model cannot be targeted.",
          "Leaving links editable by anyone, so a destination can change without the documentation team knowing.",
          "Not reviewing link health after a website migration, when old documents are most likely to break.",
        ],
      },
    ],
    faqs: [
      { q: "How Small Can A Code On A Label Be?", a: "That depends on the printing method and scanning distance. Download SVG for production artwork and test printed samples before committing to a run." },
      { q: "Can We See Where In The World Products Are Scanned?", a: "Yes. Analytics reports countries, and every Analytics tab has a country filter." },
      { q: "Can Different Teams Manage Links For Different Product Lines?", a: "Team roles control who can create, edit or only view links, and filters by person show who created each link." },
      { q: "Will The QR Code On Old Stock Still Work After We Redesign Our Website?", a: "Yes, as long as you update the PRL.gg link's destination to the new address. The printed code does not change." },
      { q: "Can We Generate Codes For Every SKU At Once?", a: "Yes. Bulk upload creates links and QR codes from a CSV or Excel file." },
      { q: "Does PRL.gg Connect To Our ERP Or PIM?", a: "No such integration is documented. Product data can be exported to a spreadsheet and used with bulk upload." },
    ],
    related: ["qr-codes/qr-codes-for-product-packaging", "qr-codes/png-vs-svg", "product/bulk-link-creation", "qr-codes/dynamic-vs-static-qr-codes", "security/country-restrictions"],
    status: "verified",
  },
  {
    slug: "industries/fashion-and-apparel",
    category: "industries",
    template: "industry",
    title: "Fashion And Apparel",
    seoTitle: "Links For Fashion Drops, Collections And Influencers",
    description: "Short links for fashion brands: collection launches, limited drops with click limits, influencer and affiliate crediting, and swing-tag QR codes.",
    eyebrow: "Fashion",
    intro: "Fashion runs on drops, collaborations and creators. PRL.gg gives each collection, creator and swing tag its own link, so a brand can tell which voice and which moment moved people.",
    audience: "Fashion and apparel brands, boutiques and brand marketing teams.",
    intent: "commercial",
    capabilities: ["custom-slugs", "multi-slugs", "crediting", "utm", "click-limit", "expiry", "qr", "campaigns", "analytics", "profiles"],
    sections: [
      {
        heading: "Collection Launches By The Hour",
        body: [
          "A collection launch often unfolds in a single morning across email, Instagram, TikTok and a creator's stories. Separate slugs for each channel, grouped in a launch campaign, show which source drove the first wave. The clicks heatmap switches between month-wise and time-wise views, so you can see whether interest peaked at the drop time or later in the evening.",
        ],
        bullets: [
          "Example: PRL.gg/ss-drop-mail and PRL.gg/ss-drop-ig leading to the same collection.",
        ],
      },
      {
        heading: "Limited Drops And Early Access",
        body: [
          "Early access for loyal customers works best when the link itself is limited. A click limit stops the link after a set number of opens, and an expiry closes it at the time general sale begins. PRL.gg does not manage stock; it controls access to the link that leads to your shop.",
        ],
      },
      {
        heading: "Creators, Stylists And Collaborations",
        body: [
          "Each creator can have a link credited to them through utm_affiliate or utm_referral, with their own coupon code through utm_coupon_code. Reports show top affiliates, referrers and coupons, which gives a fair basis for renewing collaborations. The UTM library's Affiliates tab supports bulk import when a campaign involves many creators.",
        ],
      },
      {
        heading: "Swing Tags And Lookbooks",
        body: [
          "A QR code on a swing tag or care label can lead to styling ideas, fabric information or the rest of the collection. A branded frame and colours help it suit the label design, and because the destination is editable it can move to next season's lookbook after the garment has left the shop.",
        ],
      },
      {
        heading: "Pop-Ups And Wholesale",
        body: [
          "Pop-up shops and wholesale lookbooks extend a collection beyond the brand's own website. A QR code on a pop-up window or a printed wholesale catalogue can lead buyers to the line sheet or the collection page, with its own slug so its scans are reported separately.",
          "At the end of the season, archiving the launch campaign hides it from day-to-day view while keeping its links in place for next year's planning.",
          "Wholesale buyers in different regions can each receive their own slug, so a sales team can see which markets opened the line sheet and when.",
        ],
      },
      {
        heading: "Worked Example: A Capsule Collaboration",
        body: [
          "An illustrative plan for a fictional knitwear label releasing a small capsule with an illustrator. There are only a few hundred pieces, a loyal mailing list and a handful of creators lined up to post on the day.",
        ],
        steps: [
          { title: "Early Access For The List", body: "Create PRL.gg/capsule-early with a click limit and an expiry at the moment general sale opens, and send it only to the mailing list." },
          { title: "Creator Links With Codes", body: "Give each creator a link credited to them through utm_affiliate and their own utm_coupon_code, imported in bulk into the Affiliates tab." },
          { title: "Collaborator's Own Audience", body: "Credit a separate link to the illustrator as a referrer, so both partners can see what their audience contributed." },
          { title: "After The Drop", body: "Repoint every link to the main collection once the capsule sells through, and archive the campaign at the end of the season." },
        ],
      },
      {
        heading: "Common Mistakes On Launch Day",
        body: [
          "Launch mornings are hectic, and most link problems are set in motion the week before. A short checklist avoids the usual disappointments.",
        ],
        bullets: [
          "Sharing the same link with every creator, which makes a fair comparison impossible.",
          "Forgetting the expiry on early-access links, so the 'exclusive' link keeps working all week.",
          "Printing swing-tag codes that lead straight to a product page that will vanish when stock sells out.",
          "Ignoring source mismatch issues, such as a link tagged for Instagram that is mostly clicked from TikTok.",
        ],
      },
      {
        heading: "What To Measure Across A Season",
        body: [
          "A fashion season produces a great deal of noise: drops, restocks, creator posts and press coverage all overlapping. Reading it well means deciding beforehand which questions matter.",
          "Useful ones include which creators' audiences click and keep clicking after the first day, which coupon codes are used most, and whether swing-tag codes are scanned after purchase. The reports' top affiliates, referrers and coupons answer the first two, and the swing-tag slugs' timelines answer the third. Comparing the season with the same months last year helps separate genuine growth from the ordinary rhythm of the calendar.",
        ],
      },
    ],
    faqs: [
      { q: "Can I See Whether A Drop Peaked At Launch Time?", a: "Yes. The clicks heatmap's time-wise view and the timeline show when interest arrived, hour by hour." },
      { q: "Does PRL.gg Hold Stock Or Reserve Items?", a: "No. It controls access to the link and reports clicks. Stock, checkout and orders stay with your shop platform." },
      { q: "Can A Creator's Link Carry Their Discount Code?", a: "Yes. Links can be credited to a coupon code through utm_coupon_code, and reports show the top coupons." },
      { q: "Can I Limit An Early-Access Link To A Set Number Of People?", a: "You can limit it to a set number of clicks, which suits small allocations. It does not identify individuals." },
      { q: "How Do I Compare Two Creators Fairly?", a: "Give each a credited link and, if you wish, a coupon code. Reports list clicks per affiliate, referrer and coupon." },
      { q: "Can Swing-Tag Codes Change After Printing?", a: "Yes. Change the link's destination and every printed tag follows." },
    ],
    related: ["use-cases/influencer-campaigns", "use-cases/product-launches", "security/click-limits", "qr-codes/branded-qr-frames", "product/referral-and-affiliate-tracking"],
    status: "verified",
  },
  {
    slug: "industries/music-and-entertainment",
    category: "industries",
    template: "industry",
    title: "Music And Entertainment",
    seoTitle: "Fan Links For Releases, Tours And Ticket Sales",
    description: "Short links and profile pages for artists, labels and promoters: release links, tour and ticket links, and gig-poster QR codes with fan analytics by country.",
    eyebrow: "Music",
    intro: "Artists and promoters point fans to many places: streaming services, ticket pages, merchandise and videos. PRL.gg brings those into readable links and profile pages, and shows where the fans are.",
    audience: "Artists, managers, labels, promoters and venues.",
    intent: "commercial",
    capabilities: ["custom-slugs", "profiles", "qr", "destination-edit", "analytics", "expiry", "sharing", "crediting", "multi-slugs"],
    sections: [
      {
        heading: "One Link For A Release",
        body: [
          "A new single sits on several streaming services, a video platform and a store. A Creator profile page can gather all of them alongside social icons such as Twitch, Discord or Substack, with a cover photo, templates and a live mobile preview. Profile analytics show clicks per link and per social icon, so you can see which service your listeners prefer.",
        ],
      },
      {
        heading: "Tours, Tickets And Gig Posters",
        body: [
          "Gig posters go up weeks before a show. A QR code on each poster can lead to the ticket page and, once the show sells out, be redirected to the next date or a waiting list. A separate slug per city shows where posters are being scanned, and analytics by country helps a manager plan future tour routes.",
        ],
        bullets: [
          "Example: PRL.gg/tour-leeds and PRL.gg/tour-glasgow on city-specific posters.",
          "Example: a presale link that expires when general sale opens.",
        ],
      },
      {
        heading: "Street Teams And Promoters",
        body: [
          "Fans and promoters who share a release can each have a link credited to them as a referrer, so a manager can see who really moves listeners. One-tap sharing to WhatsApp, Instagram and SMS suits the way fan communities pass links around, and the timeline shows the effect of a radio play or a viral clip on the same day.",
        ],
      },
      {
        heading: "Venues And Festivals",
        body: [
          "Venues and festival promoters juggle line-ups that change until the last minute. An Event profile page can hold the running order, map and ticket links, and printed signage with QR codes can be redirected when set times move. Analytics shows the busiest times of day, which helps plan when to post updates.",
          "Presale and guest-list links benefit from limits: an expiry date closes a presale when general sale starts, and a click limit suits a small guest allocation.",
          "Stand-up tours, theatre runs and club nights all fit the same pattern, with a slug for each night or venue so promoters can compare them side by side.",
        ],
      },
      {
        heading: "Worked Example: An Independent Single Release",
        body: [
          "An illustrative plan for a fictional independent band releasing a single and announcing a short tour on the same day. They have a modest following, a small street team and no label marketing department.",
        ],
        steps: [
          { title: "Build The Release Profile", body: "Create a Creator profile with the streaming links, the video, the merchandise store and social icons, and use PRL.gg/band-single as the link in every bio." },
          { title: "Give The Street Team Links", body: "Credit a link to each street-team member as a referrer and let them share it in one tap to WhatsApp and Instagram." },
          { title: "City Posters", body: "Print a QR code per tour city, each on its own slug leading to that date's ticket page." },
          { title: "Presale Window", body: "Set an expiry on the presale link at the moment general sale opens." },
          { title: "Read The Week", body: "Profile analytics shows which streaming service fans prefer, and country data hints at where to add dates next time." },
        ],
      },
      {
        heading: "Where Fans Actually Scan",
        body: [
          "Fans scan in moments of attention: queuing for the door, waiting between sets, looking at the merchandise stand. Codes in those places do far more than codes on a busy street.",
        ],
        bullets: [
          "Merchandise stand signs, for the online store and the mailing-list sign-up.",
          "Screens between sets, for the new release and the next date in that city.",
          "Vinyl sleeves and CD inlays, for lyrics, credits or a behind-the-scenes video.",
          "Venue toilets and bar areas, for the venue's own upcoming listings.",
        ],
      },
      {
        heading: "Common Mistakes Around A Release",
        body: [
          "Release weeks are busy and small link slips can cost attention when it matters most. These are the ones that come up most often.",
        ],
        bullets: [
          "Changing the bio link to each new release, which breaks every older post that pointed at it.",
          "Printing ticket-page addresses on posters, leaving fans stranded when the show sells out.",
          "Giving the whole street team one link, so nobody can be thanked fairly.",
          "Forgetting to close presale links when general sale opens.",
        ],
        note: "A profile link that stays the same while its contents change avoids the first problem entirely.",
      },
    ],
    faqs: [
      { q: "Can I See Which Street-Team Member Moved The Most Listeners?", a: "PRL.gg shows clicks per credited link. Streams and sales are reported by the platforms themselves." },
      { q: "Can A Venue Have A Profile Of Its Own?", a: "Yes. Profiles can be created for Event or Business use, with listings, ticket links, a map and social icons." },
      { q: "Can Merchandise Carry A Code?", a: "Yes. A QR code on a sleeve, poster or garment tag can lead to the release or the next tour date, and can be redirected later." },
      { q: "Does PRL.gg Sell Tickets Or Stream Music?", a: "No. It links to your ticketing and streaming pages and reports on the clicks." },
      { q: "Can A Sold-Out Show's Poster Send Fans Somewhere Useful?", a: "Yes. Change the destination of the poster's link to the next date or a waiting list." },
      { q: "Can I See Which Countries My Fans Click From?", a: "Yes. Analytics and profile analytics both report countries." },
      { q: "Which Social Icons Are Available On Profiles?", a: "Options include Pinterest, Snapchat, Discord, Twitch, Behance, Dribbble, Medium, Substack, Bluesky and Google Maps, among others." },
    ],
    related: ["use-cases/creators", "use-cases/youtube-creators", "qr-codes/qr-codes-for-event-signage", "use-cases/podcast-promotion", "security/expiring-links-for-promotions"],
    status: "verified",
  },
  {
    slug: "industries/public-sector",
    category: "industries",
    template: "industry",
    title: "Public Sector",
    seoTitle: "Short Links For Public Notices And Council Services",
    description: "Readable links and QR codes for public notices, consultations and service pages. Public bodies should assess PRL.gg against their own requirements first.",
    eyebrow: "Public Sector",
    intro: "Councils and public bodies publish notices, consultations and service information that residents need to find quickly. PRL.gg can make those links short and readable. Procurement, accessibility and data-protection fit are decisions for each organisation.",
    audience: "Communications teams at councils, public agencies and community services.",
    intent: "commercial",
    capabilities: ["custom-slugs", "qr", "destination-edit", "expiry", "analytics", "team", "logs", "link-history", "support"],
    sections: [
      {
        heading: "Notices On Lamp Posts And Noticeboards",
        body: [
          "Public notices about roadworks, planning applications or bin collection changes are printed and posted where people pass. A QR code and a slug such as PRL.gg/roadworks-high-st can lead to the full notice online. If dates change, the destination can be updated and the printed notice remains correct.",
        ],
        bullets: [
          "Example: a consultation link on library posters that expires when the consultation closes.",
          "Example: a service-change leaflet whose code leads to the latest timetable.",
        ],
      },
      {
        heading: "Consultations With A Closing Date",
        body: [
          "Public consultations run for a defined period. An expiry date and time closes the link at the deadline, and analytics shows whether engagement came from posters, letters or social media, which can inform how future consultations are promoted.",
        ],
      },
      {
        heading: "Governance And Procurement Questions",
        body: [
          "Team roles, link history and the Logs page give an internal record of who created and changed each link. PRL.gg does not publish public-sector certifications, accessibility statements for its redirect pages, data-residency information or regulatory compliance attestations. Public bodies should check the service against their own procurement, data-protection and accessibility requirements before adopting it.",
          "To raise those questions directly, book a call with the PRL.gg team at https://prl.gg/book-a-call/.",
        ],
        note: "This page is awaiting client input on public-sector suitability.",
      },
      {
        heading: "Readable Links For Every Resident",
        body: [
          "Residents may type a link from a printed letter rather than scan a code. A short, meaningful slug is easier to type correctly than a long web address, which matters for people less confident online. Printing both the QR code and the slug gives residents a choice.",
          "Links that have served their purpose can be switched off instantly, and the Links list shows each link's status as Active, Expired, Protected or Disabled, so the team can see at a glance what is still live.",
          "For multilingual communities, separate slugs can lead to each language version of a notice, and the analytics show how many residents used each one. That evidence can help a team decide which translations to prioritise next time.",
        ],
      },
      {
        heading: "Worked Example: A Changed Bin Collection Schedule",
        body: [
          "An illustrative scenario for a fictional district council changing collection days across several areas. Residents need to find their new day quickly, and the details may still change after the leaflets are delivered.",
        ],
        steps: [
          { title: "Publish The Information Page", body: "Put the new schedule on the council's own website, with a search or list by street." },
          { title: "Create A Short, Typeable Link", body: "Make PRL.gg/bin-days and print it beside a QR code on the leaflet, so residents can type it if they prefer." },
          { title: "Separate The Routes", body: "Give the leaflet, the bin-lid sticker, the social posts and the library posters their own slugs leading to the same page." },
          { title: "Correct Calmly", body: "If a route changes after delivery, update the page; every leaflet and sticker still leads to the correct information." },
        ],
      },
      {
        heading: "Accessibility And Plain-Language Habits",
        body: [
          "Public information has to work for everyone, including people who do not use smartphones. A QR code should always be an addition to clear printed information, never the only route to it.",
        ],
        bullets: [
          "Always print the essential facts on the notice itself, with the link offering more detail.",
          "Print the readable slug in a clear typeface large enough to type from.",
          "Include a phone number or office address alongside the code for residents who are not online.",
          "Check the destination page meets your own accessibility standards; PRL.gg only provides the link to it.",
        ],
      },
      {
        heading: "What A Communications Team Can Learn",
        body: [
          "Councils often have little evidence about which channels residents actually use. Separate slugs for letters, posters, social media and the website can answer that cautiously: they show how many people followed each route to the information, not who they were.",
          "Over time, comparing consultations with the Performance chart can show whether a change in approach, such as posters in libraries or a translated leaflet, widened engagement. Those findings are only as good as the placement discipline behind them, so record where each slug was used when it was created.",
        ],
      },
    ],
    faqs: [
      { q: "Can We See Whether Residents Prefer The Leaflet Or Social Posts?", a: "Yes, if each route has its own slug. Analytics shows clicks and unique visitors for each, and a campaign gives the total." },
      { q: "Where Is PRL.gg's Data Held?", a: "Data-residency information is not published. Ask the PRL.gg team directly as part of your own assessment." },
      { q: "Can Different Departments Manage Their Own Links?", a: "Team roles control who can create, edit, disable or only view links, and filters by person show who created each one." },
      { q: "Can A Notice Offer Separate Links For Each Language?", a: "Yes. Create a slug for each language version of the notice and print them side by side. Analytics then shows how many residents used each version, which can inform future translation decisions." },
      { q: "Is PRL.gg Approved For Government Use?", a: "No public-sector approvals or certifications are published. Please assess it against your own requirements and talk to the PRL.gg team." },
      { q: "Can A Consultation Link Close Automatically?", a: "Yes. Set an expiry date and time and PRL.gg disables the link when it passes." },
      { q: "Can We See Which Notices Residents Used?", a: "Give each notice or channel its own slug and analytics shows clicks and unique visitors for each." },
    ],
    related: ["use-cases/internal-communications", "security/link-status-explained", "qr-codes/qr-code-print-size-and-placement", "security/branded-trust"],
    status: "needs-client-input",
  },
  {
    slug: "industries/sports-clubs",
    category: "industries",
    template: "industry",
    title: "Sports Clubs",
    seoTitle: "Fixture, Ticket And Membership Links For Sports Clubs",
    description: "Short links and QR codes for sports club fixtures, match tickets, membership renewals and sponsor promotions, managed by volunteers with sensible roles.",
    eyebrow: "Sport",
    intro: "Clubs communicate fixtures, tickets, membership and sponsor news to members, parents and supporters, often with volunteer help. PRL.gg keeps those links easy to share and easy to hand over.",
    audience: "Amateur and semi-professional sports clubs, leagues and club volunteers.",
    intent: "commercial",
    capabilities: ["custom-slugs", "qr", "destination-edit", "expiry", "team", "sharing", "analytics", "campaigns", "profiles"],
    sections: [
      {
        heading: "Fixtures That Change Every Week",
        body: [
          "A clubhouse poster or programme can carry a QR code that leads to the current fixture list. When a match is rearranged, update the page and the poster still leads to the right information. A slug like PRL.gg/club-fixtures is easy to share in a parents' messaging group.",
        ],
      },
      {
        heading: "Membership Renewals And Match Tickets",
        body: [
          "Renewal season and big matches bring a rush of links. A renewal link can expire at the end of the renewal window, and an early-bird ticket link can close when the discount ends. Separate slugs for the newsletter, the website and the clubhouse noticeboard show where members respond.",
        ],
        bullets: [
          "Example: PRL.gg/renew-juniors expiring on the last day of the renewal window.",
          "Example: a derby-day ticket link shared from the club's profile page.",
        ],
      },
      {
        heading: "Something Useful To Show Sponsors",
        body: [
          "Local sponsors appreciate knowing that the club sent supporters their way. A link to each sponsor's offer, placed on the website, programme or pitch-side board, gives a click count, unique visitors and a timeline. A campaign per sponsor keeps their figures together for the end-of-season conversation.",
        ],
      },
      {
        heading: "Handing Over Between Volunteers",
        body: [
          "Club roles change every season. Because links belong to the workspace, a new volunteer can pick up where the last one left off. Roles from Owner to Viewer limit who can edit links, and someone given a temporary password must choose their own at first sign-in.",
        ],
      },
      {
        heading: "Juniors, Parents And Match-Day Information",
        body: [
          "Junior sections communicate mostly with parents, who want kit lists, training times and weather cancellations quickly. A short link for each age group, shared in parents' messaging groups, can be redirected when arrangements change. Analytics shows whether messages are being opened, which helps coaches decide how best to reach families.",
          "On match days, a programme or a pitch-side board can carry a code leading to the team sheet, the club shop or a supporters' survey.",
          "Tournament weekends bring visiting teams who do not know the ground. A code on the car-park sign can lead to a map, the pitch allocation and the day's schedule, and the destination can be updated as results come in.",
        ],
      },
      {
        heading: "Worked Example: Pre-Season Set-Up",
        body: [
          "An illustrative routine for a fictional amateur rugby club whose new secretary is setting things up in August. The goal is a small set of links that last the whole season and can be handed on next summer.",
        ],
        steps: [
          { title: "Agree A Short List", body: "Fixtures, membership renewal, junior training, the club shop and each sponsor. Resist creating a link for every passing message." },
          { title: "Name By Purpose", body: "Use slugs such as PRL.gg/club-fixtures and PRL.gg/club-juniors that will still make sense in March." },
          { title: "Set The Roles", body: "The secretary and chair as Admins, coaches as Members who can create links, and committee members as Viewers." },
          { title: "Put Codes Where People Wait", body: "Clubhouse noticeboard, the bar, the car-park gate and the back page of the programme." },
          { title: "Hand Over At Season End", body: "Because links belong to the workspace, next year's secretary inherits them. Link history shows what was changed and by whom." },
        ],
      },
      {
        heading: "Mistakes Clubs Commonly Make",
        body: [
          "Club links are usually set up by one enthusiastic volunteer and then forgotten. A few simple habits avoid the problems that follow when that person moves on.",
        ],
        bullets: [
          "Creating links under a volunteer's personal account rather than the club's workspace.",
          "Printing a new fixtures code every month instead of repointing one link.",
          "Leaving last season's renewal link live, so members pay the old fee on an outdated page.",
          "Mixing sponsor clicks with general club traffic, which leaves nothing clear to show the sponsor.",
        ],
      },
      {
        heading: "Placement Around The Ground",
        body: [
          "Supporters and parents spend a lot of time standing around a club: on the touchline, at the bar, in the car park. Codes placed where people wait are scanned far more than codes on a fence they walk past.",
        ],
        bullets: [
          "The clubhouse bar, for fixtures and social events.",
          "Touchline and pitch-side boards, for sponsor offers, each on its own slug.",
          "Match programmes, for the team sheet, the club shop and membership renewal.",
          "Changing-room doors, for training times and kit lists.",
        ],
      },
    ],
    faqs: [
      { q: "Can We Cancel Training At Short Notice Through A Link?", a: "Point the training link at a page you can update, such as a club news post, and share it in parents' groups. When plans change, update the page or repoint the link." },
      { q: "How Do We Give A Sponsor Useful Figures?", a: "Put each sponsor's links in their own campaign. At the end of the season, the campaign shows clicks, unique visitors and a timeline you can share with them." },
      { q: "Can A Fixtures Poster Be Reused All Season?", a: "Yes. Keep the same code and update its destination whenever fixtures change." },
      { q: "Does PRL.gg Manage Memberships Or Ticket Sales?", a: "No. It links to the pages where you already handle them and reports on the clicks." },
      { q: "Can A Volunteer View Results Without Editing Links?", a: "Yes. The Viewer role allows that." },
      { q: "Can The Club Have A Single Page Of Links For Social Bios?", a: "Yes. A profile page can gather fixtures, tickets, membership and social links in one place." },
    ],
    related: ["use-cases/event-registration", "product/team-link-management", "security/roles-explained", "qr-codes/qr-codes-for-event-signage", "use-cases/social-media-marketing"],
    status: "verified",
  },
  {
    slug: "industries/construction-and-architecture",
    category: "industries",
    template: "industry",
    title: "Construction And Architecture",
    seoTitle: "Site-Board And Project Document Links For Construction",
    description: "QR codes for site hoardings and boards, project document links for clients and contractors, and protected drawing packages for architects and builders.",
    eyebrow: "Construction",
    intro: "Construction and architecture projects involve hoardings seen by the public, documents shared with clients and contractors, and drawings that change through every revision. PRL.gg keeps the links behind all of them current.",
    audience: "Contractors, architects, developers and project marketing teams.",
    intent: "commercial",
    capabilities: ["qr", "destination-edit", "password", "expiry", "click-limit", "disable", "link-history", "analytics", "multi-slugs", "team"],
    sections: [
      {
        heading: "Hoardings And Site Boards",
        body: [
          "Site hoardings are large, public and in place for months. A QR code on the hoarding can lead to a project page, a neighbour-information update or a careers page, and the destination can change as the project moves from groundworks to completion. SVG downloads keep the code sharp at hoarding scale.",
          "Separate slugs for the main gate board and the side-street panel show which one passers-by actually scan.",
        ],
        bullets: [
          "Example: a hoarding code that leads to a monthly neighbour newsletter.",
          "Example: a site-office poster leading to the current induction briefing.",
        ],
      },
      {
        heading: "Drawings And Document Packages",
        body: [
          "Architects and contractors share drawing packages, schedules and tender documents that are revised often. A stable short link such as PRL.gg/block-c-drawings can be repointed to each new revision, and link history records what it pointed to before and who changed it.",
          "For packages that should not be public, the link can carry a password, close on a set date, or stop after a set number of clicks. These control access to the link; follow your own document-control procedures for sensitive drawings.",
        ],
      },
      {
        heading: "Client And Community Engagement",
        body: [
          "Architecture practices often present schemes to residents and planning committees. A short link on an exhibition board or a consultation leaflet leads to the full proposal, and analytics shows how much interest the exhibition generated, including the countries and devices of visitors.",
        ],
      },
      {
        heading: "Site Safety And Inductions",
        body: [
          "Contractors and visitors need induction briefings, site rules and emergency information. A QR code at the site gate or in the welfare cabin can lead to the current briefing, and its destination can be updated when rules change or the site moves into a new phase.",
          "Team roles let a site manager create and edit links while subcontractors only view them, and the Logs page records actions for the project team.",
          "When the project completes, links that were only for the build phase can be switched off or set to expire, while the hoarding code is repointed to the finished scheme's page or the practice's portfolio.",
        ],
      },
      {
        heading: "Worked Example: A Residential Scheme From Hoarding To Handover",
        body: [
          "An illustrative case following a fictional contractor building a small housing scheme. The same hoarding code serves neighbours, job seekers and eventual buyers over the life of the project.",
        ],
        steps: [
          { title: "Groundworks", body: "The hoarding code at PRL.gg/meadow-site leads to a neighbour page with working hours and a contact form for concerns." },
          { title: "Construction", body: "Add a second panel with PRL.gg/meadow-jobs for local trades and apprenticeships, reported separately from the neighbour page." },
          { title: "Sales Launch", body: "Repoint the main hoarding code to the developer's sales page once marketing begins, without new signage." },
          { title: "Completion", body: "Switch off the jobs link, and repoint the main code to the finished scheme's portfolio page before the hoarding comes down." },
        ],
      },
      {
        heading: "Mistakes On Site And In The Studio",
        body: [
          "Construction links are exposed to weather, revisions and changing teams. Most problems come from treating a printed code as permanent when everything behind it is changing.",
        ],
        bullets: [
          "Pointing a gate code straight at a shared-drive file that will be renamed at the next revision.",
          "Laminating a small PNG code that blurs at hoarding scale; use SVG for large prints.",
          "Leaving tender packages open after the return date; set an expiry when you create the link.",
          "Letting subcontractors edit destinations when they only need to view them.",
          "Not checking a code after installation, when glare or mounting height can stop it scanning.",
        ],
      },
      {
        heading: "What A Project Team Can Measure",
        body: [
          "On a live project, link data can answer practical questions. Are neighbours using the information page, or calling the site office instead? Did the planning exhibition draw interest beyond the immediate street? Are subcontractors opening the induction briefing before arrival?",
          "Clicks, unique visitors, devices and the timeline answer each of these without identifying anyone. The clicks heatmap also shows when neighbours look for updates, which can guide when the site team publishes its weekly notice. Document control and drawing registers remain in your own systems.",
        ],
      },
    ],
    faqs: [
      { q: "Can A Single Hoarding Serve Several Audiences?", a: "Yes. Use separate panels with their own slugs, for example neighbours, careers and sales, so each audience's interest is reported separately." },
      { q: "Can An Architect Send Planning Exhibition Visitors To The Latest Drawings?", a: "Yes. Repoint the exhibition link whenever the scheme is revised, and link history records each previous destination." },
      { q: "Will A Hoarding Code Still Scan After Months Outdoors?", a: "PRL.gg scan-tests its QR designs before offering them, but weathering, glare and mounting height all matter on site. Use a durable print material, download SVG for large formats and check the code again after installation and periodically through the build." },
      { q: "Can We Restrict Who Opens A Tender Package?", a: "A link can carry a password, an expiry date or a click limit. Follow your own procedures for sensitive documents." },
      { q: "Can A Hoarding QR Code Change As The Project Progresses?", a: "Yes. Update the short link's destination and the printed code follows." },
      { q: "Does PRL.gg Replace Our Document-Management System?", a: "No. It provides stable, controllable links to documents held wherever you keep them." },
      { q: "Can We See Who Repointed A Drawings Link?", a: "Yes. Each link's history shows who changed what and when, and what it was before." },
    ],
    related: ["qr-codes/qr-code-print-size-and-placement", "security/secure-document-sharing", "product/destination-management", "qr-codes/png-vs-svg", "security/extending-and-reactivating-links"],
    status: "verified",
  },
];

export default pages;
