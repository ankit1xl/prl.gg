import type { PageEntry } from "../types";

const pages: PageEntry[] = [
  {
    slug: "product/link-analytics",
    category: "analytics",
    template: "feature",
    title: "Link Analytics",
    seoTitle: "Link Analytics: What Happens After Every Click",
    description: "PRL.gg link analytics report clicks, unique visitors, timelines, sources, referrers, devices, browsers and countries for every link and campaign.",
    eyebrow: "Analytics",
    intro: "A short link is only half the story. PRL.gg records the other half: how many people clicked, where they came from, what they used and how that changed over time.",
    audience: "Marketers, business owners and teams who share links and need to know which ones are working.",
    intent: "commercial",
    capabilities: ["analytics", "campaigns", "qr", "crediting", "link-dashboard"],
    sections: [
      {
        heading: "What PRL.gg Measures",
        body: [
          "Every time someone opens a PRL.gg short link, the visitor is redirected to the destination and the click details are recorded. Those details roll up into reports for each individual link and for each campaign the link belongs to.",
        ],
        bullets: [
          "Total clicks and unique visitors, side by side",
          "A click timeline showing activity over time",
          "Traffic sources and referring sites",
          "Devices, browsers and countries",
          "Top referrers, affiliates and coupons for credited links",
        ],
      },
      {
        heading: "Views That Answer Different Questions",
        body: [
          "The Overview Performance chart shows daily, weekly, monthly and yearly trends, or any custom date range you choose. You can compare a period with the span before it, or with the same months last year, to see whether a change is genuine or seasonal.",
          "Each link's details include a clicks heatmap that switches between month-wise and time-wise views, which helps when you are deciding when to post or send. A country filter sits on every Analytics tab, so you can narrow any report to one market.",
        ],
      },
      {
        heading: "Numbers You Can Rely On",
        body: [
          "Click counts update on their own as clicks arrive, so there is no need to keep refreshing during a launch. PRL.gg also counts a short link opened once as one click: a browser loading the link ahead of time, or restoring a tab it had put to sleep, does not add extra clicks.",
        ],
        note: "Analytics describe link activity, not what visitors do after they land. Pair them with your own website reporting for anything beyond the click.",
      },
      {
        heading: "Analytics For Every Kind Of Link",
        body: [
          "QR codes encode the short link, so scans appear in analytics like any other source. Password-protected links still record their clicks and sources. Campaigns group links so the whole effort can be read as one number, while each channel keeps its own line when it has its own slug.",
        ],
      },
      {
        heading: "Where Analytics Fit In Your Week",
        body: [
          "Most people use link analytics in three moments: on launch day to confirm a link is working, at a weekly check-in to see which channels are pulling their weight, and at planning time to decide what to repeat. PRL.gg supports each of these without extra set-up, because the data is collected from the first click.",
        ],
      },
    ],
    faqs: [
      { q: "Do I Need To Install Anything On My Website?", a: "No. Click data is recorded when the short link redirects, so the reports work for any destination you link to." },
      { q: "Can I See Analytics For A Single Link And For A Whole Campaign?", a: "Yes. Reports are available per link and per campaign, and the campaign view adds its links together." },
      { q: "Does PRL.gg Report Sales Or Conversions?", a: "No. PRL.gg reports on clicks and visitors. Outcomes on your site, such as purchases, belong in your own website or shop reporting." },
      { q: "Where Can I Try It?", a: "You can create an account at https://prl.gg/signup and open the Analytics area once your first link has been clicked." },
    ],
    related: ["analytics/total-clicks", "analytics/unique-visitors", "analytics/campaign-analytics", "guides/read-your-link-analytics", "product/utm-tracking"],
    demo: "analytics",
    status: "verified",
  },
  {
    slug: "analytics/total-clicks",
    category: "analytics",
    template: "topic",
    title: "Total Clicks",
    seoTitle: "Total Clicks: What A Link Click Count Includes",
    description: "Understand what the total clicks figure in PRL.gg includes, how prefetching is handled, and how to read the number alongside unique visitors.",
    eyebrow: "Clicks",
    intro: "Total clicks is the simplest number in link analytics and the one most often misread. This page explains what PRL.gg counts as a click and how to put the figure to work.",
    audience: "Anyone reporting on link performance who wants to quote click numbers with confidence.",
    intent: "informational",
    capabilities: ["analytics", "link-dashboard"],
    sections: [
      {
        heading: "What A Click Is",
        body: [
          "In PRL.gg, a click is recorded when someone opens a short link and is sent on to its destination. Every open counts, so a person who taps the same link three times on different days contributes three clicks.",
          "That makes total clicks a measure of activity rather than of people. It tells you how often the link was used, which is useful for judging load, interest over time and the pull of a particular placement.",
        ],
      },
      {
        heading: "What Is Deliberately Left Out",
        body: [
          "Modern browsers sometimes load a link in the background before anyone taps it, and phones restore tabs that were put to sleep. Neither of those should look like a new visit. PRL.gg counts a short link opened once as one click, so prefetching and restored tabs do not inflate the total.",
        ],
        note: "If you compare PRL.gg figures with another tool, small differences are normal. Each tool defines and filters visits in its own way.",
      },
      {
        heading: "Where You Will See The Number",
        body: [
          "Total clicks appears throughout the product, so you rarely have to go looking for it.",
        ],
        bullets: [
          "The At a glance row on the Links list, over 7, 30 or 90 days",
          "A Clicks column on the Links list, next to Unique visitors",
          "Each link's details page and its click timeline",
          "Campaign totals, which add up the clicks of every link in the campaign",
        ],
      },
      {
        heading: "Reading It Well",
        body: [
          "A high click count with a much lower unique visitor count suggests the same people are returning, which is common for links pinned in a bio or kept in a support reply. A count close to the visitor figure suggests broad, one-off reach, typical of a newsletter send. Read the two together before drawing conclusions.",
        ],
      },
      {
        heading: "Using Clicks To Spot Problems",
        body: [
          "Total clicks is also a practical early warning. If a link that was sent to a large list shows almost nothing after a few hours, the link may have been placed incorrectly or the message may not have been delivered. Equally, a sudden jump on an old link usually means someone has shared it somewhere new, which is worth investigating through its sources and referrers.",
        ],
      },
    ],
    faqs: [
      { q: "Does Clicking My Own Link Count?", a: "Yes, every open is recorded as a click. If you test a link heavily before launch, bear that in mind when reading the early numbers." },
      { q: "Do QR Code Scans Count As Clicks?", a: "Yes. The QR code opens the short link, so a scan is recorded in the same way and appears as its own source." },
      { q: "Why Might My Total Be Lower Than I Expected?", a: "PRL.gg does not add clicks for browser prefetching or for tabs being restored, so the total reflects real opens rather than background loading." },
    ],
    related: ["analytics/unique-visitors", "analytics/accurate-click-counting", "analytics/reading-link-reports", "platform/links-list"],
    status: "verified",
  },
  {
    slug: "analytics/unique-visitors",
    category: "analytics",
    template: "topic",
    title: "Unique Visitors",
    seoTitle: "Unique Visitors: Separating Reach From Repeat Taps",
    description: "Unique visitors in PRL.gg show how many people a link reached, not how many times it was opened. Learn where to find the figure and how to use it.",
    eyebrow: "Reach",
    intro: "Clicks tell you how busy a link was. Unique visitors tell you how many people that activity came from. Both matter, and they answer different questions.",
    audience: "Marketers and creators who want to know how far a link actually travelled.",
    intent: "informational",
    capabilities: ["analytics", "link-dashboard"],
    sections: [
      {
        heading: "Reach Versus Activity",
        body: [
          "Unique visitors counts each person once for the period you are looking at, however many times they open the link. If one customer taps your link five times, that is five clicks but one visitor.",
          "This is the figure to use when someone asks how many people saw an offer, read a proposal or opened a menu. Clicks are better for questions about frequency and engagement.",
        ],
      },
      {
        heading: "Where PRL.gg Shows It",
        body: [
          "PRL.gg reports unique visitors alongside total clicks rather than replacing one with the other.",
        ],
        bullets: [
          "A Unique visitors column next to Clicks on the Links list, which you can sort and filter",
          "Visitors in the At a glance row, over 7, 30 or 90 days",
          "The click timeline, where clicks and visitors are plotted together",
          "Per-link and per-campaign analytics reports",
        ],
      },
      {
        heading: "Patterns Worth Noticing",
        body: [
          "The gap between clicks and visitors is often more informative than either number alone. Consider these illustrative patterns:",
        ],
        bullets: [
          "Clicks roughly equal to visitors: wide reach, little return traffic, typical of a one-off announcement",
          "Clicks well above visitors: a smaller group coming back, typical of a link people bookmark or revisit",
          "Visitors climbing while clicks per visitor fall: the link is spreading to new people",
        ],
        note: "These are examples of how to interpret the figures, not benchmarks. What counts as healthy depends on the link's purpose.",
      },
      {
        heading: "Using It To Compare Links",
        body: [
          "Sorting the Links list by unique visitors is a quick way to find which links reached the most people, which may not be the same links that collected the most clicks. That distinction helps when deciding which channel deserves more attention.",
        ],
      },
      {
        heading: "Reporting Reach Honestly",
        body: [
          "When you share results with a manager or client, quote unique visitors for reach and clicks for engagement, and say which is which. Mixing the two is the most common way link reports overstate their audience. A clear line such as \"reached an estimated number of people, who opened the link a larger number of times\" keeps expectations realistic.",
          "Remember too that unique visitors are counted for the period you are viewing. Changing the date range changes the figure, so always state the range alongside the number.",
        ],
      },
    ],
    faqs: [
      { q: "Is A Unique Visitor The Same As A Customer?", a: "No. It is a count of distinct people opening the link. Whether they go on to buy or sign up is outside what link analytics record." },
      { q: "Can I Sort My Links By Unique Visitors?", a: "Yes. The Unique visitors column on the Links list can be sorted and filtered." },
      { q: "Do Profile Pages Report Unique Visitors Too?", a: "Yes. Profile analytics include visits and unique visitors, alongside clicks for each link on the page." },
    ],
    related: ["analytics/total-clicks", "analytics/click-timeline", "analytics/link-performance-comparison", "profiles/profile-analytics"],
    status: "verified",
  },
  {
    slug: "analytics/accurate-click-counting",
    category: "analytics",
    template: "topic",
    title: "Accurate Click Counting",
    seoTitle: "Accurate Click Counting Without Prefetch Noise",
    description: "Why browser prefetching and restored tabs do not add extra clicks in PRL.gg, and what that means when you compare figures between tools.",
    eyebrow: "Data Quality",
    intro: "Browsers have become eager. They load pages before you tap and quietly bring back old tabs. PRL.gg counts a short link opened once as one click, so that background behaviour does not distort your reports.",
    audience: "Analysts and marketers who need click numbers they can defend in a report.",
    intent: "informational",
    capabilities: ["analytics"],
    sections: [
      {
        heading: "The Problem With Eager Browsers",
        body: [
          "Some browsers and apps fetch a link ahead of time to make it feel faster when you do tap it. Phones also suspend tabs to save memory and reload them when you return. To a simple redirect service, both can look like someone opening the link again.",
          "Left unchecked, that behaviour inflates click counts unevenly. A link shared where prefetching is common would appear to outperform an identical link shared elsewhere, which is exactly the kind of false signal that leads to poor decisions.",
        ],
      },
      {
        heading: "How PRL.gg Treats It",
        body: [
          "PRL.gg counts a short link opened once as one click. The browser loading the link in advance, or bringing back a tab it had put to sleep, no longer adds extra clicks. The visitor's genuine open is still recorded in full, with its source, device, browser and country.",
        ],
        note: "PRL.gg does not publish the detailed method it uses to recognise these cases, so this page describes the outcome rather than the mechanism.",
      },
      {
        heading: "What This Means For Your Reports",
        body: [
          "The practical effect is that channels are compared on a fairer footing. When you set the Instagram slug against the email slug for the same campaign, the difference reflects people rather than browser habits.",
        ],
        bullets: [
          "Expect figures to differ slightly from tools that count every request",
          "Treat sudden spikes as real activity worth investigating, not background noise",
          "Use unique visitors alongside clicks for an even clearer picture of reach",
        ],
      },
      {
        heading: "When To Look More Closely",
        body: [
          "Accurate counting does not remove every unexpected number. If clicks are arriving mostly from a different site than the link's tagged source, PRL.gg raises an issue so you can create a dedicated link for that channel or mark the traffic as expected.",
        ],
      },
      {
        heading: "Why It Matters For Budgets",
        body: [
          "Inflated clicks do more than flatter a report. They can push budget towards a channel that only looked busy because of browser behaviour. Counting each genuine open once keeps channel comparisons grounded in what people actually did.",
        ],
      },
    ],
    faqs: [
      { q: "Does PRL.gg Filter Bots?", a: "PRL.gg documents that prefetching and restored tabs do not add clicks. It does not publish a wider bot-filtering method, so we do not make claims beyond that." },
      { q: "Will My Older Numbers Change?", a: "This page describes how clicks are counted now. If you need detail about historical data, ask the PRL.gg team through the in-app Support page." },
      { q: "Why Do My Figures Differ From My Website Analytics?", a: "Each tool counts at a different point. PRL.gg records the redirect; your site records page loads. Small differences between the two are expected." },
    ],
    related: ["analytics/total-clicks", "analytics/what-link-analytics-cannot-tell-you", "analytics/real-time-click-counts", "platform/issues"],
    status: "verified",
  },
  {
    slug: "analytics/click-timeline",
    category: "analytics",
    template: "topic",
    title: "Click Timeline",
    seoTitle: "The Click Timeline: Link Clicks Over Time",
    description: "The PRL.gg click timeline plots clicks and unique visitors over time, so you can see when a link took off, when it faded and what changed in between.",
    eyebrow: "Timeline",
    intro: "A total tells you how much happened. The click timeline tells you when. It plots clicks and unique visitors over the period you choose, so the shape of a link's life becomes visible.",
    audience: "Marketers and creators who time their sends and posts and want to see the effect.",
    intent: "informational",
    capabilities: ["analytics"],
    sections: [
      {
        heading: "What The Timeline Shows",
        body: [
          "The timeline is a chart of clicks over time, with unique visitors tracking alongside. It is available for individual links and for campaigns, and it responds to the date range and country filter you have set.",
          "Because both lines sit on the same chart, you can see at once whether a rise came from new people or from the same audience returning.",
        ],
      },
      {
        heading: "Shapes To Recognise",
        body: [
          "Most links follow one of a few recognisable patterns. The examples below are illustrative:",
        ],
        bullets: [
          "A sharp peak that falls away within a day or two: an email send or a single social post",
          "A steady plateau: an evergreen link in a bio, signature or support article",
          "Repeated small peaks: a link reused in a weekly newsletter or recurring post",
          "A slow climb: word of mouth or a link being shared onwards",
        ],
      },
      {
        heading: "Using It To Make Decisions",
        steps: [
          { title: "Mark Your Activity", body: "Note when you posted, sent or printed. Lining those moments up with the chart shows which actions moved the numbers." },
          { title: "Check The Decay", body: "How quickly a peak fades tells you how long a channel keeps working, which helps you plan follow-ups." },
          { title: "Compare With A Previous Period", body: "Use the period comparison on the Overview Performance chart to see whether this launch outperformed the last one." },
        ],
        body: [],
      },
      {
        heading: "Pairing It With The Heatmap",
        body: [
          "The timeline answers the question of when across a run of days. For recurring patterns, such as which hours or months tend to be busiest, the clicks heatmap on a link's details page is the better tool.",
        ],
      },
      {
        heading: "When The Line Does Something Unexpected",
        body: [
          "A spike you did not cause is one of the most useful things a timeline can show. It usually means someone shared your link somewhere new: a forum, a group chat, a partner newsletter. Narrow the date range to the spike and check its sources and referrers to find out where it came from.",
          "A sudden drop to zero on a busy link deserves equal attention. Check whether the link has expired, reached a click limit, been disabled, or been removed from the page where it was placed. The link's status on the Links list will show whether it is still Active.",
        ],
      },
    ],
    faqs: [
      { q: "Can I Change The Period The Timeline Covers?", a: "Yes. You can view daily, weekly, monthly or yearly trends, or set a custom date range." },
      { q: "Does The Timeline Update During A Launch?", a: "Click counts update on their own as clicks arrive, so you can watch activity without refreshing the page." },
      { q: "Which Timezone Does The Timeline Use?", a: "Your workspace timezone setting decides how days are drawn on dashboards and in report periods." },
    ],
    related: ["analytics/click-heatmap", "analytics/performance-trends", "analytics/period-comparison", "analytics/unique-visitors"],
    status: "verified",
  },
  {
    slug: "analytics/traffic-sources",
    category: "analytics",
    template: "topic",
    title: "Traffic Sources",
    seoTitle: "Traffic Sources: Which Channel Sent Each Click",
    description: "See which channel sent each click to your PRL.gg links, from social and email to QR scans, and how per-channel slugs make the picture clearer.",
    eyebrow: "Sources",
    intro: "Knowing that a link was clicked is useful. Knowing which channel sent the click is what lets you decide where to spend your next hour. PRL.gg reports traffic sources for every link and campaign.",
    audience: "Marketers running the same message across several channels.",
    intent: "informational",
    capabilities: ["analytics", "multi-slugs", "utm", "qr", "issues"],
    sections: [
      {
        heading: "What A Source Is",
        body: [
          "A source is the channel a click is attributed to, such as Instagram, email, WhatsApp or a printed QR code. In PRL.gg the source is usually set when you create the link, through the UTM Tracking step and its utm_source value.",
          "Sources sit alongside referrers, which record the site a click actually arrived from. The two often agree, and when they do not, the difference is itself useful information.",
        ],
      },
      {
        heading: "Give Every Channel Its Own Link",
        body: [
          "The clearest source reporting comes from giving each channel its own slug pointing at the same destination. In this example, one summer offer is shared four ways:",
        ],
        bullets: [
          "PRL.gg/summer-ig for Instagram",
          "PRL.gg/summer-mail for the newsletter",
          "PRL.gg/summer-wa for WhatsApp",
          "PRL.gg/summer-qr for the printed poster",
        ],
        note: "Each slug reports separately, and a campaign can add them together. When creating a link you can switch to making a link for each place in one go.",
      },
      {
        heading: "When The Source And The Traffic Disagree",
        body: [
          "If a link tagged for Instagram is mostly clicked from LinkedIn, PRL.gg raises an issue on the Issues page and in the Links list. You can create a dedicated link for the new channel or confirm that the traffic is expected. This keeps source reports honest even after links are shared onwards.",
        ],
      },
      {
        heading: "Reading Sources Across Links",
        body: [
          "For a view that spans many links, the Sources list groups clicks by source across your workspace. It is the quickest way to see whether a channel is pulling its weight overall rather than in one campaign.",
        ],
      },
      {
        heading: "Choosing Source Names That Last",
        body: [
          "Source reports are only as clear as the names behind them. Decide on one name for each channel and keep it, so instagram never becomes insta or IG halfway through the year. Saved places in the UTM library store each source with its usual medium, spots and terms, which makes consistency the easy option rather than an act of discipline.",
          "Review your list of sources occasionally. Channels you no longer use can be left alone, but near-duplicates should be merged in your conventions so that future links report in one place.",
        ],
      },
    ],
    faqs: [
      { q: "Do QR Scans Have Their Own Source?", a: "Yes. QR scans show up in analytics like any other source, so printed material can be compared with digital channels." },
      { q: "What If I Forget To Set A Source?", a: "The link still records clicks and referrers. Adding a source makes channel reporting cleaner, so it is worth setting one at creation." },
      { q: "Can I Reuse My Usual Sources?", a: "Yes. Saved places in the UTM library keep each source with its usual medium, spots and terms." },
    ],
    related: ["analytics/referrers", "analytics/sources-report", "slugs/channel-specific-slugs", "utm/utm-source", "utm/source-check"],
    status: "verified",
  },
  {
    slug: "analytics/referrers",
    category: "analytics",
    template: "topic",
    title: "Referrers",
    seoTitle: "Referrer Analytics: Which Site A Click Came From",
    description: "Referrer data in PRL.gg shows which site a click arrived from. Learn how it differs from your tagged source and why referrers are sometimes missing.",
    eyebrow: "Referrers",
    intro: "A referrer is the site or app a visitor was on when they opened your link. PRL.gg records it for each click and reports the top referrers for every link and campaign.",
    audience: "Marketers checking where links are really being clicked, beyond where they were first posted.",
    intent: "informational",
    capabilities: ["analytics", "issues"],
    sections: [
      {
        heading: "Referrer Versus Source",
        body: [
          "Your source is what you intended: the channel you tagged the link for. The referrer is what happened: the site the click actually came from. A newsletter link forwarded to a colleague and opened in a web app will show the source you chose and the referrer where it was opened.",
          "Reading both side by side reveals onward sharing, unexpected placements and links that have escaped their original channel.",
        ],
      },
      {
        heading: "Why Some Clicks Have No Referrer",
        body: [
          "Not every click carries referrer information. This is a property of how browsers and apps behave, not something specific to PRL.gg.",
        ],
        bullets: [
          "Links typed or pasted directly into the address bar",
          "Many messaging and email apps, which do not pass a referring site",
          "QR code scans, which open the link straight from the camera",
          "Sites and browsers set to withhold referrer information",
        ],
        note: "This is why a dedicated slug or UTM source for each channel is more dependable than relying on referrers alone.",
      },
      {
        heading: "Mismatches PRL.gg Flags For You",
        body: [
          "When clicks mostly come from a different site than the link's source, for example tagged Instagram but clicked from LinkedIn, PRL.gg raises an issue. You can respond with a dedicated link for the new channel, or mark the pattern as expected so it stops appearing.",
        ],
      },
      {
        heading: "Putting Referrers To Use",
        body: [
          "Referrer lists are a good way to discover where people are discussing your links. If a forum, partner site or publication appears repeatedly, that is a signal to look at the conversation and perhaps give that partner a link of their own.",
        ],
      },
      {
        heading: "Reading The Referrer List",
        body: [
          "Start with the top few referrers rather than the long tail. Ask whether each one is expected: the social network you posted on, the partner who agreed to feature you, the search engine sending visitors to a page that contains your link. Then look for the surprises.",
          "An unfamiliar site near the top is worth a visit to see how your link is being described. A referrer that appears for many different links may be a place where your audience gathers, and therefore a channel worth planning for deliberately rather than leaving to chance.",
        ],
      },
    ],
    faqs: [
      { q: "Is A Referrer The Same As A Referral Partner?", a: "No. A referrer is the site a click came from. Referral partners are people you credit with utm_referral, which PRL.gg reports separately." },
      { q: "Why Is A Large Share Of My Traffic Shown Without A Referrer?", a: "Messaging apps, email clients and QR scans often pass no referring site. That is normal for those channels." },
      { q: "Can I Filter Referrers By Country?", a: "Yes. A country filter is available on every Analytics tab." },
    ],
    related: ["analytics/traffic-sources", "analytics/referrer-affiliate-reporting", "resources/dark-social", "platform/issues"],
    status: "verified",
  },
  {
    slug: "analytics/device-analytics",
    category: "analytics",
    template: "topic",
    title: "Device Analytics",
    seoTitle: "Device Analytics For Short Links",
    description: "PRL.gg reports the devices people use to open your links. See how a device breakdown helps you choose destinations, formats and placements.",
    eyebrow: "Devices",
    intro: "The same link can be opened on a phone in a queue or on a desktop at work. PRL.gg reports which devices your clicks come from, so you can make sure the destination suits the people arriving.",
    audience: "Marketers and site owners deciding where to send people and how the landing experience should look.",
    intent: "informational",
    capabilities: ["analytics", "qr"],
    sections: [
      {
        heading: "What The Device Report Covers",
        body: [
          "For each link and campaign, PRL.gg breaks clicks down by the kind of device used to open them. The report sits alongside browsers and countries, and responds to the same date range and country filter.",
          "The breakdown is a share of clicks, which makes it easy to compare a link shared on social media with one sent by email or printed on a poster.",
        ],
      },
      {
        heading: "Decisions It Supports",
        body: [
          "Device data is most valuable when it changes what you do next. A few examples:",
        ],
        bullets: [
          "If most clicks arrive from phones, check that the destination loads quickly and that forms are easy to complete on a small screen",
          "If a business audience opens links on desktop, a detailed page or document may serve them better",
          "If a QR campaign is driving mobile traffic, keep the landing page short and focused",
        ],
        note: "The homepage example of a link where most clicks arrive from a phone is illustrative. Your own mix will depend on audience and channel.",
      },
      {
        heading: "Reading Devices By Channel",
        body: [
          "Device mix is strongly tied to channel, so it is most informative when each channel has its own slug. Comparing the device breakdown of an email link with that of a social link usually tells you more than the combined figure for a campaign.",
        ],
      },
      {
        heading: "Changing The Destination If Needed",
        body: [
          "If the device report suggests the wrong page, you can change where a PRL.gg link goes without changing the link you have already shared. Printed codes, posts and messages keep working and send people to the improved page.",
        ],
      },
      {
        heading: "Watching The Mix Change",
        body: [
          "Device mix is not fixed. A link that starts on desktop, because it was sent in a work email, can shift towards phones as it is forwarded into messaging apps. Checking the device breakdown for different date ranges shows whether your audience is changing over the life of a link.",
          "Over months, the same comparison across campaigns tells you how your audience as a whole is behaving, which is useful context when planning new pages, documents or forms.",
        ],
      },
    ],
    faqs: [
      { q: "Can I See Devices For A Single Link?", a: "Yes. Device data is reported per link and per campaign." },
      { q: "Does PRL.gg Send Phones And Desktops To Different Pages?", a: "Device-based redirects are not a documented feature. The device report is for analysis; each link has one destination." },
      { q: "Do Profile Pages Show Device Data?", a: "Yes. Profile analytics include devices and browsers alongside visits and clicks." },
      { q: "Can I Filter Devices By Country?", a: "Yes. The country filter on every Analytics tab narrows the device breakdown to the country you choose." },
    ],
    related: ["analytics/browser-analytics", "analytics/country-analytics", "product/destination-management", "analytics/reading-link-reports"],
    status: "verified",
  },
  {
    slug: "analytics/browser-analytics",
    category: "analytics",
    template: "topic",
    title: "Browser Analytics",
    seoTitle: "Browser Analytics: Which Browsers Open Your Links",
    description: "PRL.gg shows which browsers open your short links. Use the breakdown to prioritise testing and spot in-app browsers that behave differently.",
    eyebrow: "Browsers",
    intro: "Browser analytics show which browsers your visitors use to open a link. It sounds technical, but it often explains why a page performs well for one channel and poorly for another.",
    audience: "Marketers and web teams who want landing pages to work for the people actually arriving.",
    intent: "informational",
    capabilities: ["analytics", "destination-edit"],
    sections: [
      {
        heading: "What Is Reported",
        body: [
          "For each link and campaign, PRL.gg reports the browsers that opened it as a share of clicks. The report sits with devices and countries and follows the date range and country filter you have chosen.",
          "Profile pages have the same breakdown in profile analytics, so a link-in-bio page can be checked in the same way.",
        ],
      },
      {
        heading: "Why The Browser Matters",
        body: [
          "Links opened inside social and messaging apps frequently load in the app's own built-in browser rather than the one the visitor normally uses. These in-app browsers can handle sign-ins, saved details, downloads and pop-ups differently.",
          "If a form works well for visitors from email but poorly for visitors from social, the browser breakdown is one of the first places to look.",
        ],
      },
      {
        heading: "Turning The Data Into A Testing List",
        steps: [
          { title: "Open The Browser Report", body: "Pick the link or campaign and set the date range to a representative period." },
          { title: "Note The Top Entries", body: "The browsers that account for most clicks are the ones your destination must work flawlessly in." },
          { title: "Test The Journey", body: "Open the destination in each of those browsers and complete the key action, such as a sign-up or download." },
          { title: "Fix Or Redirect", body: "If a page struggles, improve it or change the link's destination without reissuing the link." },
        ],
        body: [],
      },
      {
        heading: "Keeping It In Proportion",
        body: [
          "Browser data describes the click, not what happens afterwards. Treat it as a guide to where problems might lie, then confirm them by testing rather than assuming from the numbers alone.",
        ],
        note: "Browser and device reports are best read per channel. A combined campaign view can hide a problem that affects only one placement.",
      },
      {
        heading: "Browsers By Channel",
        body: [
          "The browser mix tends to follow the channel. Links shared on social platforms often show a large share of in-app browsers, while links in work emails tend to open in the visitor's usual desktop browser. Comparing the browser report for two channel-specific slugs in the same campaign shows this clearly.",
          "If one channel shows a browser you have never tested, that is a cue to test it before the next send rather than after a disappointing result.",
        ],
      },
    ],
    faqs: [
      { q: "Does PRL.gg List Every Browser Version?", a: "PRL.gg reports the browsers that open your links. It does not document version-level detail, so plan testing around the browser names shown." },
      { q: "Can I See Browsers For A Profile Page?", a: "Yes. Profile analytics include browsers along with devices, countries, visits and clicks." },
      { q: "Can I Restrict A Link To Certain Browsers?", a: "No. Browser restrictions are not a documented feature. Available link protections include passwords, expiry, click limits and country rules." },
    ],
    related: ["analytics/device-analytics", "analytics/country-analytics", "destinations/test-destination", "analytics/what-link-analytics-cannot-tell-you"],
    status: "verified",
  },
  {
    slug: "analytics/country-analytics",
    category: "analytics",
    template: "topic",
    title: "Country Analytics",
    seoTitle: "Country Analytics: Where Your Clicks Come From",
    description: "See which countries your PRL.gg links are clicked from, filter any Analytics tab by country, and combine the data with country-based link rules.",
    eyebrow: "Geography",
    intro: "Country analytics show where in the world your links are being opened. In PRL.gg the country appears both as a report and as a filter you can apply across every Analytics tab.",
    audience: "Businesses selling or communicating across more than one market.",
    intent: "informational",
    capabilities: ["analytics", "geo-rules"],
    sections: [
      {
        heading: "Countries As A Report",
        body: [
          "Each link and campaign shows the countries its clicks came from as a share of the total. This is the quickest way to confirm that a regional campaign reached the region you intended, or to notice interest from somewhere unexpected.",
        ],
      },
      {
        heading: "Countries As A Filter",
        body: [
          "A country filter sits on every Analytics tab. Choosing a country narrows the other reports to it, so you can ask more specific questions:",
        ],
        bullets: [
          "Which sources work best in one market",
          "Which devices and browsers visitors in that country use",
          "When clicks from that country peak on the timeline",
          "Which referrers send traffic from that country",
        ],
      },
      {
        heading: "Acting On What You Find",
        body: [
          "Country data is often the prompt for a practical change. A few illustrative examples:",
        ],
        bullets: [
          "A promotion valid in one country attracts clicks from elsewhere: consider allowing only the eligible country on that link",
          "A second market shows steady interest: give it its own slug and destination so it can be measured and served properly",
          "Clicks peak at night in your timezone: schedule sends for the audience's daytime",
        ],
        note: "Country rules on a link allow or block visitors by country. They are a link protection, separate from the analytics report.",
      },
      {
        heading: "A Note On Accuracy",
        body: [
          "Country information for web traffic is generally estimated from network information and is not always exact. Visitors using services that route traffic through another country may appear under that country. Treat the report as a strong guide rather than a precise census.",
        ],
      },
      {
        heading: "Planning For More Than One Market",
        body: [
          "If you serve several countries, plan your links with that in mind from the start. One approach is a slug per market pointing at a localised page, grouped into one campaign. Each market then reports on its own, the campaign adds them together, and the country report confirms that visitors are reaching the version intended for them.",
          "Where a single page serves everyone, the country filter does the same job after the fact. Apply it to the timeline and you can see whether a send reached each market at a sensible local hour, remembering that report periods follow the workspace timezone.",
        ],
      },
    ],
    faqs: [
      { q: "Can I Filter The Whole Analytics Area By One Country?", a: "Yes. The country filter is available on every Analytics tab." },
      { q: "Can I Stop A Link Working In Certain Countries?", a: "Yes. Link protection can allow or block visitors by country." },
      { q: "Does PRL.gg Report Cities Or Regions?", a: "PRL.gg documents country-level reporting. City or regional breakdowns are not documented, so we do not claim them." },
      { q: "Do Profile Pages Report Countries?", a: "Yes. Profile analytics include countries along with visits, clicks, devices and browsers." },
    ],
    related: ["security/country-restrictions", "guides/restrict-a-link-by-country", "analytics/device-analytics", "analytics/traffic-sources"],
    status: "verified",
  },
  {
    slug: "analytics/click-heatmap",
    category: "analytics",
    template: "topic",
    title: "Click Heatmap",
    seoTitle: "The Click Heatmap: Month-Wise And Time-Wise",
    description: "The clicks heatmap on a PRL.gg link switches between month-wise and time-wise views, revealing the hours and months when your audience clicks most.",
    eyebrow: "Heatmap",
    intro: "Some patterns only appear when time is folded into a grid. The clicks heatmap on each link's details page does exactly that, and a switch flips it between month-wise and time-wise views.",
    audience: "Anyone who schedules posts, sends or campaigns and wants evidence for the timing.",
    intent: "informational",
    capabilities: ["analytics", "workspaces", "expiry"],
    sections: [
      {
        heading: "Two Views Of The Same Clicks",
        body: [
          "A heatmap shades each cell by how many clicks fell into it. Darker cells mean busier periods. PRL.gg offers two arrangements of the same data on a link's details page.",
        ],
        bullets: [
          "Time-wise: shows how clicks are spread across times, useful for spotting the hours your audience is active",
          "Month-wise: shows how clicks are spread across months, useful for seasonal patterns",
        ],
      },
      {
        heading: "Questions The Heatmap Answers",
        body: [
          "The timeline is good at showing a single run of events. The heatmap is better at showing habits that repeat. Typical questions include when to send the next newsletter, which part of the day a QR poster is scanned most, and whether interest in an evergreen link rises at particular points in the year.",
        ],
      },
      {
        heading: "Reading It Carefully",
        steps: [
          { title: "Use Enough Data", body: "A heatmap built on a handful of clicks will show noise. Wait until a link has a meaningful history before drawing conclusions." },
          { title: "Check Your Timezone", body: "Days and periods follow the workspace timezone setting. Make sure it matches how you think about your audience." },
          { title: "Separate Channels", body: "A link shared everywhere blends several audiences. A channel-specific slug gives a cleaner heatmap." },
        ],
        body: [],
        note: "A busy cell reflects when people clicked, which is partly driven by when you posted. Vary your timing occasionally to avoid reinforcing your own schedule.",
      },
      {
        heading: "Turning Patterns Into Plans",
        body: [
          "Once a pattern holds over several weeks, use it. Schedule sends for the busiest hours, prepare seasonal destinations ahead of the busy months, and set expiry dates on promotions so they end cleanly before interest drops.",
        ],
      },
      {
        heading: "An Illustrative Reading",
        body: [
          "Imagine a café's QR menu link. The time-wise view shows dark cells around midday and early evening, with almost nothing mid-afternoon. The month-wise view shows a steady rise into the summer months. Together they suggest the menu should be current before lunch, that a mid-afternoon offer might be worth trying, and that seasonal dishes should be ready before the busy months begin.",
          "Your own heatmap will look different. The point is to read it as a description of habits, then test any change you make rather than assuming the pattern will hold.",
        ],
      },
    ],
    faqs: [
      { q: "Where Do I Find The Heatmap?", a: "It is on each link's details page, with a switch between month-wise and time-wise views." },
      { q: "Which Timezone Does It Use?", a: "The workspace timezone setting decides how days and periods are drawn across dashboards and reports." },
      { q: "Is There A Heatmap For Whole Campaigns?", a: "The heatmap is documented on link details. For campaigns, use the campaign totals and the Overview Performance chart." },
      { q: "How Much Data Does A Heatmap Need?", a: "There is no fixed minimum, but patterns become trustworthy only after a link has collected clicks over several weeks." },
    ],
    related: ["analytics/click-timeline", "analytics/performance-trends", "platform/link-details", "platform/workspaces"],
    status: "verified",
  },
  {
    slug: "analytics/performance-trends",
    category: "analytics",
    template: "topic",
    title: "Performance Trends",
    seoTitle: "Daily, Weekly, Monthly And Yearly Link Trends",
    description: "Read PRL.gg link performance by day, week, month or year on the Overview Performance chart, and learn which granularity suits which question.",
    eyebrow: "Trends",
    intro: "The same clicks look different depending on how you group them. The Overview Performance chart in PRL.gg lets you switch between daily, weekly, monthly and yearly trends, so you can match the view to the question.",
    audience: "Marketers and managers who report on link performance at different rhythms.",
    intent: "informational",
    capabilities: ["analytics", "workspaces"],
    sections: [
      {
        heading: "Choosing A Granularity",
        body: [
          "Each level of grouping is good at something different, and poor at something else.",
        ],
        bullets: [
          "Daily: the effect of a single send, post or launch, and day-of-week rhythms",
          "Weekly: smooths day-to-day noise and suits regular team check-ins",
          "Monthly: shows the direction of travel for ongoing programmes",
          "Yearly: long-run growth and seasonality across a full calendar",
        ],
      },
      {
        heading: "Common Misreadings To Avoid",
        body: [
          "Daily charts exaggerate noise. A quiet Tuesday rarely means anything. Monthly charts can hide a launch spike inside an otherwise average month. If a conclusion depends on one view, check it in a neighbouring one before acting.",
          "Partial periods also mislead. The current week or month is incomplete until it ends, so a dip at the right edge of the chart is usually just unfinished time.",
        ],
      },
      {
        heading: "Combining Trends With Comparison",
        body: [
          "Trends become more useful when set against a reference. The Overview Performance chart can compare the current view with the previous span, or with the same months last year. A monthly view compared with last year is a quick test of whether growth is genuine or seasonal.",
        ],
        note: "Days, weeks and months follow your workspace timezone. If your team spans regions, agree on the timezone before comparing figures.",
      },
      {
        heading: "A Simple Reporting Rhythm",
        body: [
          "As an example, a small marketing team might check daily trends during a launch week, review weekly trends at its regular meeting, and look at monthly and yearly trends when planning the next quarter. Each view then serves a clear purpose rather than competing for attention.",
        ],
      },
      {
        heading: "Trends For Single Links And Whole Workspaces",
        body: [
          "The Overview Performance chart summarises activity across your links, which is the right starting point for a general health check. When a trend looks interesting, move down a level: open the campaign, then the individual links, to see which ones drove the change.",
          "Working from the general to the specific avoids a common trap, where one very busy link hides the fact that most others are flat. A rising total is good news, but it is better news when you know where it came from.",
        ],
      },
    ],
    faqs: [
      { q: "Can I Choose Dates Outside These Groupings?", a: "Yes. Besides daily, weekly, monthly and yearly trends, you can set any custom date range." },
      { q: "Why Does The Latest Bar Look Low?", a: "It usually covers a period that has not finished yet. Compare it once the day, week or month is complete." },
      { q: "Do Trends Include Unique Visitors?", a: "Clicks and unique visitors are both reported, and the click timeline plots them together." },
      { q: "Which Granularity Should I Use For A Monthly Report?", a: "A weekly or monthly view usually suits a monthly report, with a daily view kept for explaining any notable spikes." },
    ],
    related: ["analytics/period-comparison", "analytics/custom-date-ranges", "analytics/click-timeline", "platform/overview-dashboard"],
    status: "verified",
  },
  {
    slug: "analytics/period-comparison",
    category: "analytics",
    template: "topic",
    title: "Period Comparison",
    seoTitle: "Comparing Link Performance Across Periods",
    description: "Compare PRL.gg link performance with the previous span or the same months last year, and learn which comparison suits launches, trends and seasons.",
    eyebrow: "Comparison",
    intro: "A number on its own rarely tells you whether things are going well. The Overview Performance chart in PRL.gg can compare any period with the span before it or with the same months last year.",
    audience: "Managers and marketers who need to say whether performance has improved, and by how much.",
    intent: "informational",
    capabilities: ["analytics"],
    sections: [
      {
        heading: "Two Kinds Of Comparison",
        body: [
          "PRL.gg offers two reference points, and they answer different questions.",
        ],
        bullets: [
          "Previous span: the period immediately before the one you are viewing. Good for asking whether things are improving right now.",
          "Same months last year: the matching period a year earlier. Good for separating real change from seasonal patterns.",
        ],
      },
      {
        heading: "Which One To Use",
        body: [
          "Use the previous span when nothing seasonal is going on and you want a quick read on momentum, such as the fortnight after a website change compared with the fortnight before.",
          "Use the same months last year for anything tied to the calendar. A retailer comparing December with November will usually see growth; comparing December with last December is the fairer test.",
        ],
        note: "When a period has no history, for example a brand-new link, comparisons have nothing to measure against. Give new links time before reading them this way.",
      },
      {
        heading: "Making Comparisons Fair",
        steps: [
          { title: "Match The Length", body: "Compare like with like. A custom range of ten days should be set against ten days." },
          { title: "Account For One-Off Events", body: "A large send or press mention in either period will dominate the comparison. Note it in your report." },
          { title: "Check The Mix", body: "If more links were active in one period, totals will differ for that reason alone. Compare individual links as well as totals." },
        ],
        body: [],
      },
      {
        heading: "Reporting The Result",
        body: [
          "When you share a comparison, include the periods, the reference used and any known events. A sentence such as \"Clicks rose compared with the same weeks last year, helped by an extra newsletter send\" is more useful to colleagues than a bare percentage.",
        ],
      },
      {
        heading: "Comparisons For New And Seasonal Businesses",
        body: [
          "If your workspace is less than a year old, the same months last year will be empty, so rely on the previous span until you have a full year of history. If your business is highly seasonal, the reverse applies: the previous span will mislead you for most of the year, and the year-on-year view is the one to trust.",
          "In both cases, write down which reference you used. Colleagues reading the figures later need to know whether a rise is against last month or last year.",
        ],
      },
    ],
    faqs: [
      { q: "Where Is The Comparison Available?", a: "On the Overview Performance chart, which can compare with the previous span or the same months last year." },
      { q: "Can I Compare A Custom Date Range?", a: "Yes. The chart works with daily, weekly, monthly and yearly views and with custom date ranges." },
      { q: "Is There A Step-By-Step Guide?", a: "Yes. The guide to comparing performance periods walks through the process in the product." },
    ],
    related: ["guides/compare-performance-periods", "analytics/performance-trends", "analytics/custom-date-ranges", "analytics/reading-link-reports"],
    status: "verified",
  },
  {
    slug: "analytics/custom-date-ranges",
    category: "analytics",
    template: "topic",
    title: "Custom Date Ranges",
    seoTitle: "Link Analytics By Custom Date Range",
    description: "Report on exactly the window you need in PRL.gg, from a single launch day to a full campaign, with custom date ranges on link analytics.",
    eyebrow: "Date Ranges",
    intro: "Campaigns rarely start on the first of the month. Custom date ranges in PRL.gg let you report on exactly the window that matters, rather than the nearest preset.",
    audience: "Marketers and agencies reporting on campaigns with their own start and end dates.",
    intent: "informational",
    capabilities: ["analytics", "workspaces", "link-dashboard"],
    sections: [
      {
        heading: "Why Presets Are Not Always Enough",
        body: [
          "Presets such as the last 7, 30 or 90 days are ideal for routine checks, and PRL.gg uses them in places like the At a glance row on the Links list. But a campaign that ran from a Thursday to the following Sunday will be blurred by any preset that includes quiet days either side.",
          "A custom date range isolates the activity you care about, which makes totals, averages and comparisons more meaningful.",
        ],
      },
      {
        heading: "Good Uses For A Custom Range",
        bullets: [
          "The exact run of a promotion, from launch to expiry",
          "An event and the days immediately around it",
          "A reporting period agreed with a client",
          "The weeks before and after a change to a destination page",
        ],
        body: [],
      },
      {
        heading: "Setting A Range Well",
        steps: [
          { title: "Start At The First Share", body: "Begin the range when the link was first posted or sent, not when it was created, so idle days do not dilute the result." },
          { title: "Include The Tail", body: "Links keep collecting clicks after the main push. Extend the range a few days to capture the tail if it matters to you." },
          { title: "Mind The Timezone", body: "Range boundaries follow the workspace timezone. Check it before agreeing dates with colleagues in other regions." },
        ],
        body: [],
      },
      {
        heading: "Comparing Custom Ranges",
        body: [
          "A custom range can be compared with the previous span or with the same months last year. For instance, an illustrative ten-day spring promotion could be set against the ten days before it to estimate the lift the promotion created.",
        ],
        note: "Exporting analytics data is not a documented feature, so plan to report from the Analytics views directly.",
      },
      {
        heading: "Agreeing Ranges With Clients And Colleagues",
        body: [
          "Disagreements about numbers are often disagreements about dates. Before a report is due, agree the exact start and end of the period and the timezone it is measured in. Then use the same custom range every time the report is produced, so figures from one month can be set beside the next without footnotes.",
          "For agencies, it helps to record the agreed range alongside each campaign name in your own notes, so anyone on the team can reproduce a report precisely.",
        ],
      },
    ],
    faqs: [
      { q: "Can I Combine A Custom Range With A Country Filter?", a: "Yes. The country filter is available on every Analytics tab and works with the range you set." },
      { q: "What Do The 7, 30 And 90 Day Options Cover?", a: "They are presets used in summaries such as the At a glance row and team activity." },
      { q: "Does The Range Use My Local Time?", a: "It uses the workspace timezone, which also governs dashboard days and link dates." },
      { q: "Can A Custom Range Cover A Full Year?", a: "Yes. Set any start and end dates you need; for long ranges, a monthly view is usually easiest to read." },
    ],
    related: ["analytics/period-comparison", "analytics/performance-trends", "analytics/campaign-analytics", "platform/workspaces"],
    status: "verified",
  },
  {
    slug: "analytics/campaign-analytics",
    category: "analytics",
    template: "topic",
    title: "Campaign Analytics",
    seoTitle: "Campaign Analytics: One Number Across Many Links",
    description: "Group PRL.gg links into a campaign and read its clicks, visitors, sources and countries as one total, while each channel keeps its own report.",
    eyebrow: "Campaigns",
    intro: "A campaign rarely lives on a single link. PRL.gg groups links by campaign so you can read performance as one number instead of twenty, then open any channel to see its share.",
    audience: "Marketers and agencies running multi-channel campaigns.",
    intent: "informational",
    capabilities: ["analytics", "campaigns", "multi-slugs", "crediting", "utm"],
    sections: [
      {
        heading: "The Campaign Total",
        body: [
          "When links belong to a campaign, PRL.gg adds them together. Analytics are reported per campaign as well as per link, covering clicks, unique visitors, the timeline, and breakdowns by source, referrer, device, browser and country.",
          "This is the number to report upwards: how the summer sale or the product launch performed overall.",
        ],
      },
      {
        heading: "Every Channel Still Counts Separately",
        body: [
          "The campaign total does not hide the detail. If each channel has its own slug, each one reports on its own, and you can see which placement did the work. In an illustrative example, a campaign might show its newsletter link leading on clicks while its QR poster leads on unique visitors.",
        ],
      },
      {
        heading: "Keeping Campaigns Tidy",
        body: [
          "Campaign analytics are only as good as the grouping behind them. PRL.gg provides several ways to keep the right links together:",
        ],
        bullets: [
          "Add existing links to a campaign without leaving it, with a review step",
          "Move links between campaigns and choose whether to keep, set or remove their utm_campaign label",
          "Give a campaign a default coupon code so credited links report consistently",
          "Archive a finished campaign to hide it, or delete it; its links remain as No campaign",
        ],
      },
      {
        heading: "Reading A Campaign Well",
        body: [
          "Start with the total and the timeline, then move to sources to see which channels contributed. Check countries if the campaign targeted a region, and the referrer, affiliate and coupon reports if partners were involved. Finally, compare with a previous campaign over a period of similar length.",
        ],
        note: "Campaign analytics report clicks and visitors. Sales or sign-ups from the campaign belong in your own website or shop reporting.",
      },
      {
        heading: "When To Start A New Campaign",
        body: [
          "A campaign is most useful when it matches something you will want to report on as a unit: a launch, a sale, a season or a client engagement. If you find yourself adding links that do not belong to the same story, start a new campaign instead, so the totals stay meaningful.",
        ],
      },
    ],
    faqs: [
      { q: "How Do I Put A Link Into A Campaign?", a: "Choose the campaign with the campaign picker when creating the link, or add existing links from inside the campaign." },
      { q: "What Happens To Links If I Delete A Campaign?", a: "The campaign is removed permanently, and its links stay in place as No campaign." },
      { q: "Is utm_campaign The Same As A PRL.gg Campaign?", a: "They are related but separate. The campaign groups links in PRL.gg; utm_campaign is the tag passed to the destination. Moving links lets you keep, set or remove that tag." },
      { q: "Can I Hide A Finished Campaign Without Losing It?", a: "Yes. Archive the campaign to hide it from view. Deleting is permanent, although its links remain as No campaign." },
    ],
    related: ["product/campaign-management", "utm/multi-channel-campaign-tracking", "guides/build-a-campaign", "analytics/sources-report"],
    status: "verified",
  },
  {
    slug: "analytics/qr-scan-tracking",
    category: "analytics",
    template: "topic",
    title: "QR Scan Tracking",
    seoTitle: "QR Scan Tracking For Printed Codes",
    description: "Every PRL.gg QR code opens a short link, so scans from posters, packaging and menus appear in analytics like any other source.",
    eyebrow: "QR Analytics",
    intro: "Print used to be hard to measure. Because every PRL.gg QR code encodes a short link, each scan is recorded in analytics and shows up as a source alongside your digital channels.",
    audience: "Businesses using QR codes on print, packaging, signage and in-store displays.",
    intent: "informational",
    capabilities: ["qr", "analytics", "destination-edit", "multi-slugs", "expiry"],
    sections: [
      {
        heading: "How Scans Are Measured",
        body: [
          "A PRL.gg QR code contains the short link rather than the final destination. When someone scans it, their phone opens the short link, PRL.gg records the visit, and the visitor is redirected. The scan therefore appears in the same reports as any other click: totals, visitors, timeline, devices, browsers and countries.",
        ],
      },
      {
        heading: "One Code Per Placement",
        body: [
          "If the same QR code appears on a poster, a flyer and a table card, their scans blend together. Giving each placement its own slug, and therefore its own code, lets each one report separately.",
        ],
        bullets: [
          "PRL.gg/menu-window for the shop window",
          "PRL.gg/menu-table for table cards",
          "PRL.gg/menu-flyer for leaflets",
        ],
        note: "These slugs are examples. All three can point to the same destination and be grouped into one campaign for a combined total.",
      },
      {
        heading: "What Scan Data Can Tell You",
        body: [
          "Once each placement has its own code, the usual analytics answer practical questions about print:",
        ],
        bullets: [
          "Which placement attracts the most scans",
          "What times of day people scan, using the time-wise heatmap",
          "Whether printed material keeps working weeks after distribution",
          "How print compares with social and email in the same campaign",
        ],
      },
      {
        heading: "Change The Destination, Keep The Print",
        body: [
          "Because the code encodes the short link, you can change the link's destination later and every printed code follows. If a menu changes or an offer ends, update the link rather than reprinting. The scan history stays with the link throughout.",
        ],
      },
      {
        heading: "Before You Print",
        body: [
          "A little preparation makes scan data far more useful. Create each placement's link before artwork is finalised, give it a slug that tells you where it was printed, and scan the downloaded code yourself from a sensible distance. Record when each batch of material went out, so you can line distribution dates up with the click timeline later.",
          "Once codes are in circulation, check their analytics a few days in. A placement with no scans may be poorly positioned or hard to notice, which is easier to fix early than at the end of a campaign.",
        ],
      },
    ],
    faqs: [
      { q: "Do I Need A Separate QR Tool To Track Scans?", a: "No. Every PRL.gg short link comes with a QR code, and scans are recorded in the link's analytics." },
      { q: "Can I Tell Scans Apart From Clicks On The Same Link?", a: "QR scans show up as their own source in analytics. For the cleanest separation, give printed material its own slug." },
      { q: "What If The Code Is Scanned After The Campaign Ends?", a: "You can set an expiry date or disable the link, or change its destination to a current page so late scans still land somewhere useful." },
    ],
    related: ["product/qr-code-generator", "qr-codes/editable-qr-destinations", "resources/offline-to-online-tracking", "analytics/traffic-sources"],
    status: "verified",
  },
  {
    slug: "analytics/real-time-click-counts",
    category: "analytics",
    template: "topic",
    title: "Real Time Click Counts",
    seoTitle: "Live Click Counts That Update Without Refreshing",
    description: "PRL.gg click counts update on their own as clicks arrive across Overview, Links, Campaigns, Sources and Analytics, so you can watch a launch unfold.",
    eyebrow: "Live Counts",
    intro: "During a launch, the last thing you want is to keep pressing refresh. In PRL.gg, click counts update on their own as clicks arrive, across the places you are most likely to be looking.",
    audience: "Teams watching a send, post, event or launch as it happens.",
    intent: "informational",
    capabilities: ["analytics", "notifications"],
    sections: [
      {
        heading: "Where Counts Update Live",
        body: [
          "Live updating is not limited to one screen. Click counts refresh themselves on:",
        ],
        bullets: [
          "The Overview",
          "The Links, Campaigns and Sources lists",
          "Each link's details",
          "The Analytics area",
          "Profile analytics",
        ],
      },
      {
        heading: "When Live Counts Are Most Useful",
        body: [
          "Live counts earn their keep in the first hours of anything time-sensitive. A newsletter has just gone out, a post has been published, or a speaker has put a QR code on screen. Watching the counts climb confirms the link works and the audience is responding.",
          "They are also a quick health check. If a link that should be busy stays at zero shortly after a send, it is worth checking the link was placed correctly before more people see a broken message.",
        ],
      },
      {
        heading: "A Launch-Day Routine",
        steps: [
          { title: "Test Before Sending", body: "Open the link yourself to confirm it lands on the right page. Remember this counts as a click." },
          { title: "Keep The Campaign Open", body: "Watch the campaign view so every channel's link is visible at once." },
          { title: "Look For Silent Channels", body: "If one channel's slug shows nothing while others climb, check that placement first." },
          { title: "Step Back After The Peak", body: "Once the first rush settles, switch to the timeline and heatmap for a calmer reading." },
        ],
        body: [],
      },
      {
        heading: "Live Is Not The Same As Final",
        body: [
          "Early numbers are a signal, not a verdict. Clicks continue to arrive for days after most sends, and the shape of the first hour rarely predicts the total precisely. Use live counts to catch problems, and the full reports to judge results.",
        ],
        note: "If you prefer a summary to watching, the daily click notification names your busiest links each day.",
      },
      {
        heading: "Live Counts For Events",
        body: [
          "Events are where live counts feel most immediate. When a speaker shows a QR code on screen or a host reads out a short link, the counts begin to move within moments. That gives organisers a simple, real-time indication of how many people in the room are engaging, and whether the code is visible and readable from the back.",
          "If nothing moves, the fix is usually physical: a larger code, more time on screen, or a slug that is easier to say aloud. Live counts tell you while there is still time to act.",
        ],
      },
    ],
    faqs: [
      { q: "Do I Need To Reload The Page To See New Clicks?", a: "No. Counts update on their own as clicks arrive." },
      { q: "Do Live Counts Include Prefetches?", a: "No. A short link opened once is counted once, so browser prefetching and restored tabs do not add clicks." },
      { q: "Can I Get Notified Instead Of Watching?", a: "PRL.gg sends one daily notification summarising clicks across your links and naming the busiest." },
    ],
    related: ["platform/notifications", "analytics/accurate-click-counting", "analytics/click-timeline", "platform/overview-dashboard"],
    status: "verified",
  },
  {
    slug: "analytics/protected-link-analytics",
    category: "analytics",
    template: "topic",
    title: "Protected Link Analytics",
    seoTitle: "Analytics For Password-Protected Links",
    description: "Password-protected PRL.gg links still record clicks and sources, so you can share sensitive material and still see who engaged and from where.",
    eyebrow: "Protection",
    intro: "Protecting a link should not mean losing sight of it. PRL.gg password-protected links keep reporting clicks and sources, so private material can be measured like anything else.",
    audience: "Sales teams, consultants and anyone sharing proposals, pricing or private documents.",
    intent: "informational",
    capabilities: ["password", "analytics", "expiry", "click-limit", "geo-rules", "link-status"],
    sections: [
      {
        heading: "What Still Gets Measured",
        body: [
          "When a visitor opens a password-protected link, they must enter the password before the redirect completes. Throughout, the link remains a normal PRL.gg link in your reports: it records clicks and sources, and you can read its activity in the same Analytics views as any other link.",
        ],
      },
      {
        heading: "Why It Matters For Private Material",
        body: [
          "Sensitive links are often the ones where engagement matters most. Knowing that a proposal link was opened, roughly when, and from which country helps you time a follow-up without having to ask.",
        ],
        bullets: [
          "Proposals and quotations sent to a prospect",
          "Pricing documents for a specific client",
          "Internal resources shared with a small group",
          "Event materials meant only for registered attendees",
        ],
        note: "These are example uses. Link analytics show activity on the link, not who individually entered the password.",
      },
      {
        heading: "Combining Protections",
        body: [
          "Password protection can be combined with other link controls, and each affects what the reports will show over time:",
        ],
        bullets: [
          "An expiry date disables the link once it passes, so clicks stop at that point",
          "A click limit disables the link after a set number of clicks, including one-time links",
          "Country rules allow or block visitors by country",
        ],
      },
      {
        heading: "Managing The Link Afterwards",
        body: [
          "You can change or remove the password at any time without changing the link. The link's status shows as Protected on the Links list, and its analytics history carries on uninterrupted.",
        ],
      },
      {
        heading: "Reading Activity On A Private Link",
        body: [
          "Private links usually have small numbers, which changes how you read them. A proposal sent to three people that shows a handful of clicks across two days tells a clear story: it has been opened and probably revisited. The timeline and the country report are often more revealing than the totals.",
          "Avoid drawing firm conclusions from a single click. A colleague of the recipient may have opened it, or the recipient may have checked it on two devices. Treat activity on private links as a prompt for a well-timed, courteous follow-up rather than as proof of interest.",
        ],
        note: "When a protected link has served its purpose, set an expiry date or disable it. Check in your workspace how its past clicks appear in reports.",
      },
    ],
    faqs: [
      { q: "Do Failed Password Attempts Count As Clicks?", a: "PRL.gg documents that protected links record clicks and sources. It does not publish how password attempts are counted, so ask the team if this detail matters to you." },
      { q: "Can I See Who Entered The Password?", a: "No. Analytics report clicks, visitors, sources and other aggregate details, not the identity of individual visitors." },
      { q: "Will Changing The Password Reset Analytics?", a: "No. The link stays the same, so its history continues." },
    ],
    related: ["product/password-protection", "security/sharing-proposals-and-pricing", "security/how-password-protected-links-work", "security/link-status-explained"],
    status: "verified",
  },
  {
    slug: "analytics/referrer-affiliate-reporting",
    category: "analytics",
    template: "topic",
    title: "Referrer Affiliate Reporting",
    seoTitle: "Referrer, Affiliate And Coupon Link Reporting",
    description: "Credit PRL.gg links to referrers, affiliates and coupon codes, then see the top performers in the dashboard, Analytics and reports.",
    eyebrow: "Crediting",
    intro: "When people promote your links for you, you need to know whose links are working. PRL.gg lets you credit links to referrers, affiliates and coupons, and reports the leaders in each.",
    audience: "Businesses running referral schemes, affiliate programmes or coupon-led promotions.",
    intent: "informational",
    capabilities: ["crediting", "analytics", "campaigns", "link-dashboard"],
    sections: [
      {
        heading: "How Crediting Works",
        body: [
          "When you create a link, you can credit it to a referrer, an affiliate or a coupon code. These are carried as utm_referral, utm_affiliate and utm_coupon_code, alongside the standard UTM tags. When creating several links at once, PRL.gg can make one set for each person you tick.",
          "Referrers and affiliates are kept in their own tabs in the UTM library, where you can add people, bulk import them, and see each person's links and clicks.",
        ],
      },
      {
        heading: "Where The Reporting Appears",
        bullets: [
          "Credited to and Coupon columns on the Links list",
          "Top referrers, affiliates and coupons on the dashboard",
          "The same rankings in Analytics and in reports",
          "Each person's links and clicks in the UTM library tabs",
        ],
        body: [
          "Credited links feed several views, so you can check performance from whichever angle suits you:",
        ],
      },
      {
        heading: "Coupons And Campaigns",
        body: [
          "A campaign can carry a default coupon code. Links in that campaign then report against the same code without anyone having to remember to add it, which keeps coupon reporting consistent across channels.",
        ],
        note: "PRL.gg reports clicks credited to each coupon. Whether a coupon was redeemed at checkout is recorded by your shop, not by link analytics.",
      },
      {
        heading: "Using The Rankings Fairly",
        body: [
          "Top lists are a starting point for conversations, not a payout calculation. Compare partners over the same period, check unique visitors as well as clicks, and look at countries if your programme has regional rules. For commissions, use your shop or programme records as the authority.",
        ],
      },
      {
        heading: "Setting Up A Programme For Clean Reporting",
        steps: [
          { title: "Load Your Partners", body: "Add referrers and affiliates in the UTM library, or bulk import them from a file." },
          { title: "Create Links In One Pass", body: "When creating several links, tick each person so PRL.gg makes one set per person." },
          { title: "Attach Coupons Where Relevant", body: "Use a campaign's default coupon code, or set a coupon on individual links." },
          { title: "Review Regularly", body: "Check top referrers, affiliates and coupons on the dashboard at a set interval, and share each partner's figures with them." },
        ],
        body: [
          "A programme is far easier to report on when it is set up consistently from the start.",
        ],
      },
    ],
    faqs: [
      { q: "Can I Import A List Of Affiliates?", a: "Yes. The Referrers and Affiliates tabs in the UTM library support bulk import." },
      { q: "Does PRL.gg Calculate Commissions?", a: "No. PRL.gg reports clicks credited to each person. Commission and payout calculations are outside what it documents." },
      { q: "Can A Campaign Apply A Coupon Automatically?", a: "A campaign can have a default coupon code that its links use." },
      { q: "Can I See One Partner's Links In One Place?", a: "Yes. The Referrers and Affiliates tabs in the UTM library show each person's links and clicks." },
    ],
    related: ["utm/coupon-and-referral-parameters", "product/referral-and-affiliate-tracking", "guides/credit-a-link-to-an-affiliate", "use-cases/affiliate-marketing"],
    status: "verified",
  },
  {
    slug: "analytics/traffic-attribution",
    category: "analytics",
    template: "resource",
    title: "Traffic Attribution",
    seoTitle: "Traffic Attribution With Short Links",
    description: "A practical guide to attributing traffic to channels with short links: one link per placement, consistent UTM tags, and honest limits.",
    eyebrow: "Attribution",
    intro: "Attribution means deciding which channel deserves credit for a visit. Short links make that far easier, because each one can stand for exactly one placement. This resource explains the approach and its limits.",
    audience: "Marketers who want to know which channels actually send people, without complex tooling.",
    intent: "informational",
    capabilities: ["multi-slugs", "utm", "analytics", "campaigns", "issues"],
    sections: [
      {
        heading: "The Principle: One Placement, One Link",
        body: [
          "The most dependable attribution comes from design rather than guesswork. If every placement has its own link, any click on that link belongs to that placement. With PRL.gg you can point many slugs at the same destination, so the visitor's experience is identical while each channel reports separately.",
        ],
      },
      {
        heading: "Two Layers Of Attribution",
        body: [
          "Short links let you attribute traffic twice, for two audiences.",
        ],
        bullets: [
          "In PRL.gg: the link itself, its source and its campaign tell you which placement produced the click",
          "In your website analytics: UTM tags on the destination carry the same story onward, so visits arrive already labelled",
        ],
        note: "Keep the two consistent. If the slug says Instagram and the utm_source says Facebook, both reports become harder to trust. PRL.gg's source check warns about this before saving.",
      },
      {
        heading: "A Worked Example",
        steps: [
          { title: "Plan The Placements", body: "For an illustrative webinar, list the newsletter, LinkedIn post, partner email and slide QR code." },
          { title: "Create A Link For Each", body: "Use one destination with a slug and UTM set per placement, grouped into one campaign." },
          { title: "Share Each Link Only In Its Place", body: "Resist reusing the LinkedIn link in the newsletter. Mixing placements muddies the result." },
          { title: "Read The Campaign", body: "The campaign total shows the overall result; the sources show which placement did the work." },
        ],
        body: [],
      },
      {
        heading: "Where Attribution Gets Fuzzy",
        body: [
          "Links travel. People forward emails, screenshot posts and paste links into group chats. When clicks for a link mostly come from somewhere other than its tagged source, PRL.gg raises an issue so you can create a dedicated link or accept the pattern as expected. Some onward sharing will always remain invisible; that is a property of the web, not a flaw in your set-up.",
        ],
      },
      {
        heading: "Keeping Attribution Manageable",
        body: [
          "There is a balance between detail and effort. A link for every post, story and email variation produces precise data but a crowded Links list. For most teams, one link per channel per campaign is the sensible default, with extra links only where a specific comparison is planned.",
        ],
      },
    ],
    faqs: [
      { q: "Is This Last-Click Attribution?", a: "Link-based attribution credits the link that was clicked. PRL.gg does not offer multi-touch attribution models." },
      { q: "Do I Need UTM Tags If Each Channel Has Its Own Slug?", a: "PRL.gg can report by slug alone, but UTM tags carry the attribution into your website analytics too, so most teams use both." },
      { q: "How Many Links Should A Campaign Have?", a: "One per placement you want to measure separately. Fewer links mean simpler reports but less detail." },
      { q: "What Happens When A Link Is Shared Beyond Its Channel?", a: "Its clicks still count for that link. If most clicks come from a different site than its source, PRL.gg raises an issue so you can respond." },
    ],
    related: ["slugs/multiple-slugs-one-destination", "utm/multi-channel-campaign-tracking", "resources/dark-social", "analytics/what-link-analytics-cannot-tell-you"],
    status: "verified",
  },
  {
    slug: "analytics/reading-link-reports",
    category: "analytics",
    template: "resource",
    title: "Reading Link Reports",
    seoTitle: "How To Read A Link Report Without Over-Reading It",
    description: "A calm method for reading a link report: start with volume and reach, check timing and sources, then context, before drawing conclusions.",
    eyebrow: "Reporting",
    intro: "A link report can hold a dozen numbers. Read in the wrong order, they can tell a misleading story. This resource offers a simple sequence for interpreting a PRL.gg report without over-reading it.",
    audience: "Anyone presenting link results to a manager, client or team.",
    intent: "informational",
    capabilities: ["analytics", "issues"],
    sections: [
      {
        heading: "Read In This Order",
        steps: [
          { title: "Volume", body: "Total clicks: how much activity was there in the period?" },
          { title: "Reach", body: "Unique visitors: how many people did that activity come from?" },
          { title: "Timing", body: "The timeline: when did it happen, and does it line up with what you did?" },
          { title: "Origin", body: "Sources and referrers: which channels and sites sent the visits?" },
          { title: "Context", body: "Devices, browsers and countries: who were the visitors, broadly?" },
        ],
        body: [
          "Each step builds on the last, so a surprise at one stage can be explained by the next rather than guessed at.",
        ],
      },
      {
        heading: "Questions To Ask Before Concluding",
        bullets: [
          "Is the period complete, or does it include an unfinished day or week?",
          "Was there a one-off event, such as a large send, that dominates the numbers?",
          "Are you comparing links that had similar exposure?",
          "Is the sample large enough? A handful of clicks can swing any percentage.",
        ],
        body: [],
      },
      {
        heading: "Common Over-Readings",
        body: [
          "Percentages invite confident conclusions from small numbers. If a link had 20 clicks, an illustrative 60 per cent from one country is 12 people, which may be one team forwarding a message. Always glance at the absolute figure behind a share.",
          "Another trap is treating clicks as outcomes. A link with fewer clicks may still have done more for the business if it reached the right people. Link reports tell you about attention, not results.",
        ],
      },
      {
        heading: "Writing It Up",
        body: [
          "A useful summary states the period, the headline numbers, the main source and one or two observations with their likely cause. If PRL.gg has raised an issue on the link, such as a source mismatch, mention it so readers know the source figures need care.",
        ],
        note: "For a click-by-click walkthrough of the product screens, see the guide to reading your link analytics.",
      },
      {
        heading: "One Report, Several Audiences",
        body: [
          "A senior reader usually wants the headline and a recommendation. A colleague running the channel wants the detail behind it. Write the summary first, keep supporting figures underneath, and resist presenting every breakdown just because it exists.",
        ],
      },
    ],
    faqs: [
      { q: "Which Number Matters Most?", a: "It depends on the question. Use unique visitors for reach, clicks for activity and sources for channel decisions." },
      { q: "How Long Should I Wait Before Reading A Report?", a: "Long enough for the main activity to finish. For a one-off send, that is often several days; for an evergreen link, compare full weeks or months." },
      { q: "Can I Share A Report From PRL.gg?", a: "You can share what you see in the Analytics views. Analytics data export is not documented, so summaries are usually written up by hand." },
      { q: "Should I Report Percentages Or Counts?", a: "Both. Percentages make comparisons easy, and the underlying counts show whether a percentage rests on enough clicks to matter." },
    ],
    related: ["guides/read-your-link-analytics", "analytics/what-link-analytics-cannot-tell-you", "analytics/total-clicks", "analytics/unique-visitors"],
    status: "verified",
  },
  {
    slug: "analytics/link-performance-comparison",
    category: "analytics",
    template: "topic",
    title: "Link Performance Comparison",
    seoTitle: "Comparing Link Performance Across Your Links",
    description: "Find your top link, sort by clicks or unique visitors and compare links fairly in PRL.gg using the Links list, At a glance row and filters.",
    eyebrow: "Comparison",
    intro: "Which link is doing best is a simple question with a surprisingly slippery answer. PRL.gg gives you the tools to compare links quickly; this page covers how to compare them fairly.",
    audience: "Marketers and teams managing many links who need to decide where to focus.",
    intent: "informational",
    capabilities: ["link-dashboard", "analytics", "workspaces"],
    sections: [
      {
        heading: "Tools For Comparing",
        bullets: [
          "The At a glance row names your top link over 7, 30 or 90 days",
          "Sortable Clicks and Unique visitors columns on the Links list",
          "Filters by person, date and QR code to narrow the list",
          "The Mine / Workspace switch to compare your links or the whole team's",
          "Search to pull up the links you want side by side",
        ],
        body: [
          "The Links list is the natural place to compare links, and it has several aids built in:",
        ],
      },
      {
        heading: "Making The Comparison Fair",
        body: [
          "Raw totals favour older links and links that were shared more widely. Before declaring a winner, check that the links had comparable chances.",
        ],
        steps: [
          { title: "Align The Period", body: "Compare over the same window, or from each link's first share rather than its creation date." },
          { title: "Match The Exposure", body: "A link sent to a large list will out-click one posted once. Compare like placements with like." },
          { title: "Check Reach Rather Than Only Clicks", body: "Sort by unique visitors as well. The order often changes." },
        ],
      },
      {
        heading: "Comparisons Worth Making",
        body: [
          "Some comparisons lead directly to decisions. For example: two slugs for the same offer on different channels; two versions of a call to action in the same email; or a QR code on packaging against one on a shelf display. In each case, the destination is constant and only one thing varies, which makes the result meaningful.",
        ],
        note: "These are illustrative set-ups. PRL.gg does not run automatic split tests; you create the links and compare their reports.",
      },
      {
        heading: "Acting On The Result",
        body: [
          "When one link clearly leads, put more effort behind its channel or wording. When results are close, treat them as a tie rather than over-interpreting a small difference.",
        ],
      },
      {
        heading: "Comparing Across People And Teams",
        body: [
          "In a shared workspace, comparisons between colleagues need extra care. Different people manage different channels, audiences and budgets, so a raw ranking of whose links got the most clicks says little about skill. Use the person filter to understand each person's portfolio, and compare links that served similar purposes.",
          "Team activity offers a separate, per-person view over 7, 30 or 90 days, including clicks on each person's links, which is better suited to workload conversations than a single link ranking.",
        ],
      },
    ],
    faqs: [
      { q: "How Is The Top Link Chosen?", a: "The At a glance row names the top link for the period you select: 7, 30 or 90 days." },
      { q: "Can I Compare My Links With A Colleague's?", a: "Use the Mine / Workspace switch and the person filter on the Links list." },
      { q: "Does PRL.gg Support A/B Testing?", a: "There is no documented split-testing feature. You can create separate links for each variant and compare their analytics." },
    ],
    related: ["platform/links-list", "analytics/links-with-no-clicks", "organization/search-and-filter-links", "organization/mine-vs-workspace"],
    status: "verified",
  },
  {
    slug: "analytics/links-with-no-clicks",
    category: "analytics",
    template: "topic",
    title: "Links With No Clicks",
    seoTitle: "Finding Links With No Clicks Yet",
    description: "PRL.gg counts links with no clicks yet in the At a glance row. Here is how to diagnose them and decide whether to fix, reuse or retire each one.",
    eyebrow: "Link Health",
    intro: "Every busy workspace collects links that never took off. PRL.gg shows how many links have no clicks yet in the At a glance row, which makes them easy to find and deal with.",
    audience: "Teams tidying a growing list of links and checking that nothing important is broken.",
    intent: "informational",
    capabilities: ["link-dashboard", "issues", "destination-edit", "disable", "campaigns"],
    sections: [
      {
        heading: "Where To See Them",
        body: [
          "The At a glance row on the Links list includes a count of links with no clicks yet, over 7, 30 or 90 days. Sorting the Clicks column from lowest also brings them to the top, and the date and person filters help narrow the list to a particular launch or colleague.",
        ],
      },
      {
        heading: "Why A Link Gets No Clicks",
        bullets: [
          "It was created but never shared",
          "It was shared somewhere with very little audience",
          "It was placed incorrectly, for example the wrong link pasted into an email",
          "It was created recently and has not had time",
          "It was a backup or test link that was never meant to be used",
        ],
        body: [
          "A zero rarely has a mysterious cause. The usual explanations are:",
        ],
      },
      {
        heading: "A Quick Diagnosis",
        steps: [
          { title: "Check Where It Was Meant To Go", body: "Confirm the link actually appears in the post, email or print it was made for." },
          { title: "Check The Destination", body: "PRL.gg scans links for health. A broken destination is worth fixing even if nobody has clicked yet." },
          { title: "Check For A Duplicate", body: "Someone may have shared a different link for the same purpose, which collected the clicks instead." },
        ],
        body: [],
      },
      {
        heading: "Fix, Reuse Or Retire",
        body: [
          "Once you know why, decide. Fix the placement if it was wrong. Reuse the link by changing its destination if the slug is still good. Retire it by disabling it if it is no longer needed, so it cannot be clicked by mistake later.",
        ],
        note: "Unused links are not harmful in themselves, but a regular review keeps your reports and your Links list easier to read.",
      },
      {
        heading: "Preventing The Next Batch",
        body: [
          "Many unused links are created in good faith during planning and then forgotten when plans change. A simple habit helps: create links close to when they will be shared, and give each a slug that makes its purpose obvious. When a plan is cancelled, disable or repurpose its links straight away.",
          "If your team uses bulk upload for large campaigns, the upload history shows who created each batch and when, which makes it easier to trace a cluster of unclicked links back to its origin.",
        ],
      },
    ],
    faqs: [
      { q: "Does A Link With No Clicks Mean It Is Broken?", a: "Not necessarily. It often means it was not shared. PRL.gg's link health scan is the better guide to whether the destination works." },
      { q: "Can I Delete Links I Never Used?", a: "You can disable any link instantly, which stops it working. If a campaign is deleted, its links stay as No campaign." },
      { q: "What About Links Ending Soon?", a: "The At a glance row also counts links ending soon, so you can extend or replace them in time." },
    ],
    related: ["platform/link-health", "organization/cleaning-up-old-links", "security/disabling-links", "analytics/link-performance-comparison"],
    status: "verified",
  },
  {
    slug: "analytics/sources-report",
    category: "analytics",
    template: "topic",
    title: "Sources Report",
    seoTitle: "The Sources Report: Clicks Grouped By Source",
    description: "The Sources list in PRL.gg groups clicks by source across all your links, showing which channels perform best overall rather than only in one campaign.",
    eyebrow: "Sources",
    intro: "Campaign reports show how channels did within one effort. The Sources list steps back and groups clicks by source across all your links, so you can see which channels carry their weight overall.",
    audience: "Marketing leads deciding where to invest effort across channels.",
    intent: "informational",
    capabilities: ["analytics", "utm", "issues"],
    sections: [
      {
        heading: "What The Sources List Shows",
        body: [
          "Sources are the channels your links are tagged for, such as Instagram, email, WhatsApp or print. The Sources list gathers the clicks from every link with the same source, and its counts update on their own as clicks arrive.",
          "Because it spans campaigns, it answers questions that no single campaign can, such as whether email has been a stronger channel than social over the past quarter.",
        ],
      },
      {
        heading: "Keeping Sources Clean",
        body: [
          "A sources report is only as tidy as the source names behind it. If one colleague uses Instagram and another uses insta, the clicks split across two rows. PRL.gg helps in a few ways:",
        ],
        bullets: [
          "Saved places in the UTM library keep each source with its usual medium, spots and terms",
          "The source check warns when a chosen source does not match the URL, before saving",
          "Issues flag links whose clicks mostly come from a different site than their source",
        ],
      },
      {
        heading: "Reading It For Decisions",
        steps: [
          { title: "Look At Totals And Visitors", body: "A source with many clicks from few visitors suggests repeat use rather than reach." },
          { title: "Adjust For Effort", body: "A channel with ten links will naturally out-click one with two. Consider how many links each source had." },
          { title: "Narrow By Country", body: "Apply the country filter to see whether a channel's strength is general or regional." },
        ],
        body: [],
      },
      {
        heading: "From Report To Plan",
        body: [
          "Use the Sources list at planning time. Channels that consistently deliver deserve priority in the next campaign; channels that rarely do may need a different approach or less effort. Pair the report with campaign analytics to understand why a channel performed as it did.",
        ],
      },
      {
        heading: "Sources And Campaigns Together",
        body: [
          "The Sources list and campaign analytics answer complementary questions. A campaign tells you how one effort performed across channels; the Sources list tells you how one channel performed across efforts. A channel that does well in most campaigns but poorly in one points to something specific about that campaign, such as its message or timing, rather than the channel itself.",
          "Reading the two side by side is one of the most reliable ways to separate a weak channel from a weak idea.",
        ],
      },
    ],
    faqs: [
      { q: "Where Do Sources Come From?", a: "Mostly from the source you set on the UTM Tracking step when creating a link, often chosen from your saved places." },
      { q: "Do QR Codes Appear As A Source?", a: "Yes. QR scans show up in analytics like any other source." },
      { q: "What If A Source Name Is Misspelt?", a: "Clicks will appear under the misspelt name. Using saved places reduces this, and naming conventions help the whole team stay consistent." },
    ],
    related: ["analytics/traffic-sources", "utm/utm-library", "utm/utm-naming-conventions", "organization/organizing-by-source"],
    status: "verified",
  },
  {
    slug: "analytics/what-link-analytics-cannot-tell-you",
    category: "analytics",
    template: "resource",
    title: "What Link Analytics Cannot Tell You",
    seoTitle: "The Honest Limits Of Link Click Data",
    description: "Link analytics are powerful but limited. Learn what click data cannot reveal, from intent to purchases, and how to fill the gaps responsibly.",
    eyebrow: "Limits",
    intro: "Good analytics include knowing where the data stops. Link analytics record the moment of the click with real precision, but they cannot see before or after it. This resource sets out those limits plainly.",
    audience: "Anyone presenting link data who wants their conclusions to hold up.",
    intent: "informational",
    capabilities: ["analytics"],
    sections: [
      {
        heading: "What The Click Does Tell You",
        body: [
          "PRL.gg records that a link was opened, when, through which source and referrer, on what kind of device and browser, and from which country. It separates total clicks from unique visitors and avoids counting browser prefetches. That is a reliable account of attention.",
        ],
      },
      {
        heading: "What It Cannot See",
        bullets: [
          "What happened after the redirect: purchases, sign-ups or time on page",
          "Why someone clicked, or whether they liked what they found",
          "People who saw the link but did not click",
          "Who an individual visitor is",
          "Where a link went after being copied into a private chat, when no referrer is passed",
        ],
        body: [
          "Some questions sit outside any link analytics tool, PRL.gg included:",
        ],
      },
      {
        heading: "Filling The Gaps Responsibly",
        body: [
          "Each gap has a better source of truth. Your website or shop analytics record what visitors do after arriving; UTM tags on your PRL.gg links help those tools attribute visits correctly. Surveys and conversations explain motivation. Platform statistics from email or social tools report how many people saw a message.",
          "The aim is not to make link data answer everything, but to use it for what it does well and to connect it with the tools that cover the rest.",
        ],
        note: "Be wary of any report that turns clicks directly into revenue or intent. The connection usually involves assumptions that should be stated.",
      },
      {
        heading: "Honest Reporting Habits",
        bullets: [
          "Say clicks or visitors, not customers, unless you have outcome data",
          "Present illustrative percentages with their underlying counts",
          "Note known gaps, such as messaging apps that pass no referrer",
          "Separate what the data shows from what you infer",
        ],
        body: [],
      },
      {
        heading: "Why The Limits Are A Strength",
        body: [
          "Knowing exactly what a number measures makes it more useful, not less. A click count that is clear about its scope can be combined confidently with sales figures, survey answers and platform statistics. A number that claims to measure everything usually ends up convincing no one.",
          "Treat link analytics as one dependable instrument among several, and your reports will hold up when someone asks how a figure was reached.",
        ],
      },
    ],
    faqs: [
      { q: "Can PRL.gg Tell Me Which Clicks Became Sales?", a: "No. PRL.gg reports clicks and visitors. Sales and sign-ups are recorded by your website or shop." },
      { q: "Does PRL.gg Identify Individual Visitors?", a: "No. Analytics are aggregate: counts and breakdowns by source, referrer, device, browser and country." },
      { q: "Why Do Link Data And Website Data Disagree?", a: "They measure different moments. Some visitors leave before the page loads, and each tool filters traffic differently." },
      { q: "What Should I Pair Link Analytics With?", a: "Your website or shop analytics for what happens after arrival, and the statistics from your email or social tools for how many people saw a message." },
    ],
    related: ["analytics/reading-link-reports", "analytics/traffic-attribution", "resources/dark-social", "analytics/accurate-click-counting"],
    status: "verified",
  },
  {
    slug: "product/utm-tracking",
    category: "utm-campaigns",
    template: "feature",
    title: "UTM Tracking",
    seoTitle: "UTM Tracking On Every Short Link",
    description: "Add utm_source, utm_medium, utm_campaign, utm_term and utm_content to any PRL.gg link, reuse saved places, and catch source mistakes before saving.",
    eyebrow: "UTM Tracking",
    intro: "UTM parameters tell your website analytics where each visit came from. PRL.gg builds them into link creation, keeps your usual values to hand, and hides the long tagged URL behind a clean short link.",
    audience: "Marketers and teams who tag campaign links and want consistent, trustworthy reports.",
    intent: "commercial",
    capabilities: ["utm", "create-link-steps", "crediting", "bulk", "shortening", "analytics"],
    sections: [
      {
        heading: "All Five Tags, On Any Link",
        body: [
          "PRL.gg lets you build and manage utm_source, utm_medium, utm_campaign, utm_term and utm_content on any link. Creating a link runs in clear steps: Link, UTM Tracking, Security, Scheduling and Review. Every UTM tag is shown as the link is built, so there are no surprises in the final URL.",
        ],
      },
      {
        heading: "Your Usual Values, Saved",
        body: [
          "Retyping the same sources and mediums invites inconsistency. Saved places, also called the UTM library, keep each source with its usual medium, spots and terms. You can edit them in a table and import them from an Excel or CSV file.",
        ],
        bullets: [
          "Pick a saved place and its usual values fill in",
          "Switch between one link and a link for each place on the UTM Tracking step",
          "Add custom places one by one or in bulk, or import them from a file",
        ],
      },
      {
        heading: "Mistakes Caught Before They Spread",
        body: [
          "If the source you choose does not match the URL, for example the destination already says utm_source=whatsapp but you chose Facebook, PRL.gg warns before saving. You can apply a one-click fix or keep it as it is. The same check applies to each row when making one link per source, and to bulk uploads.",
        ],
      },
      {
        heading: "Beyond The Standard Five",
        body: [
          "For partner programmes, PRL.gg can also credit links to referrers, affiliates and coupons using utm_referral, utm_affiliate and utm_coupon_code. Top performers then appear in the dashboard, Analytics and reports.",
        ],
        note: "The builder on this page shows how a tagged URL is assembled. Sign in at https://prl.gg/login or create an account at https://prl.gg/signup to save tagged links.",
      },
      {
        heading: "Tagging At Scale",
        body: [
          "For larger campaigns, typing tags link by link is not practical. Bulk upload creates many links, slugs, campaigns, UTM sets and QR codes from one CSV or Excel file. A sample file and column guide show what each column expects, and rows whose source does not match their URL are created as warnings, so you can review them rather than discover them in a report weeks later.",
        ],
      },
    ],
    faqs: [
      { q: "Do UTM Tags Affect PRL.gg's Own Analytics?", a: "PRL.gg reports clicks per link, source and campaign. UTM tags mainly carry that information through to your website analytics." },
      { q: "Can I Tag Many Links At Once?", a: "Yes. You can create a link for each place in one go, or use bulk upload to create links with UTM sets from a spreadsheet." },
      { q: "Will Visitors See The Long Tagged URL?", a: "They see the short link you share. The full tagged URL is the destination it redirects to." },
      { q: "Can I Change A Link's Tags After It Has Been Shared?", a: "Yes. You can change the destination, including its tags, without changing the short link people already have." },
    ],
    related: ["tools/utm-builder", "utm/what-are-utm-parameters", "utm/utm-library", "utm/source-check", "guides/add-utm-parameters"],
    demo: "utm",
    status: "verified",
  },
  {
    slug: "tools/utm-builder",
    category: "utm-campaigns",
    template: "feature",
    title: "UTM Builder",
    seoTitle: "Free UTM Builder: Build Tagged Campaign URLs",
    description: "Use the free PRL.gg UTM builder to add source, medium, campaign, term and content to any URL and watch the tagged link build as you type.",
    eyebrow: "Free Tool",
    intro: "Fill in the campaign fields and watch the tagged URL build itself. The builder on this page needs no account, and when you are ready you can turn the result into a short PRL.gg link.",
    audience: "Anyone who needs a correctly tagged campaign URL quickly.",
    intent: "transactional",
    capabilities: ["utm", "shortening", "custom-slugs"],
    sections: [
      {
        heading: "How To Use The Builder",
        steps: [
          { title: "Enter Your Destination", body: "Paste the full address of the page you want people to land on." },
          { title: "Fill In The Campaign Fields", body: "Add Campaign Source, Campaign Medium and Campaign Name. Term and Content are optional." },
          { title: "Check The Output", body: "The tagged URL updates as you type. Read it through once before copying." },
          { title: "Copy Or Shorten", body: "Copy the tagged URL, or choose a preferred slug to see how it would look as a short link." },
        ],
        body: [
          "The builder on this page works in your browser. There is nothing to install.",
        ],
      },
      {
        heading: "What Each Field Does",
        bullets: [
          "Source (utm_source): where the visit comes from, such as newsletter or instagram",
          "Medium (utm_medium): the type of channel, such as email or social",
          "Name (utm_campaign): the campaign the link belongs to, such as summer-sale",
          "Term (utm_term): optional, often used for paid search keywords",
          "Content (utm_content): optional, used to tell apart links in the same placement",
        ],
        body: [],
      },
      {
        heading: "Tips For Clean Tags",
        bullets: [
          "Use lower case throughout, as many analytics tools treat Email and email as different values",
          "Use hyphens instead of spaces",
          "Agree a short list of sources and mediums with your team and stick to it",
          "Avoid putting personal information in any tag",
        ],
        body: [],
      },
      {
        heading: "From Builder To Managed Link",
        body: [
          "The builder is ideal for one-off links. For ongoing work, a PRL.gg account adds what a standalone builder cannot: saved places that remember your usual values, a source check that warns about mismatches, links for several sources at once, and analytics for every short link you create.",
        ],
        note: "Create an account at https://prl.gg/signup to save tagged links and track their clicks.",
      },
      {
        heading: "Checking The Result",
        body: [
          "Before you use a tagged URL, paste it into a browser and confirm it opens the right page. Some websites redirect visitors and drop anything after the question mark, which would remove your tags. If the tags are still visible in the address bar after the page loads, they have arrived.",
          "Take particular care if your destination address already contains a question mark and its own parameters. In a correctly formed URL, the first parameter follows a question mark and every later one follows an ampersand. A doubled or missing separator is the most common reason a tagged link misbehaves, so read the output through before sharing it.",
        ],
      },
    ],
    faqs: [
      { q: "Is The Builder Free?", a: "Yes. The builder on this page can be used without an account." },
      { q: "Do I Have To Fill In Every Field?", a: "No. Source, medium and campaign name are the usual minimum; term and content are optional." },
      { q: "Will The Builder Save My Links?", a: "The builder on this page does not keep a history. To save tagged links and their analytics, create a PRL.gg account." },
    ],
    related: ["product/utm-tracking", "utm/utm-naming-conventions", "utm/what-are-utm-parameters", "utm/hide-long-utm-urls"],
    demo: "utm",
    status: "verified",
  },
  {
    slug: "utm/what-are-utm-parameters",
    category: "utm-campaigns",
    template: "resource",
    title: "What Are UTM Parameters?",
    seoTitle: "What Are UTM Parameters? The Five Tags Explained",
    description: "UTM parameters are tags added to a URL so analytics tools can tell where a visit came from. Learn the five standard tags and how they fit together.",
    eyebrow: "UTM Basics",
    intro: "UTM parameters are short labels added to the end of a web address. They tell analytics tools where a visit came from, so you can see which campaigns and channels are sending people to your site.",
    audience: "Newcomers to campaign tracking and anyone who wants a clear refresher.",
    intent: "informational",
    capabilities: ["utm"],
    sections: [
      {
        heading: "A Plain Definition",
        body: [
          "A UTM parameter is a name and value added after a question mark in a URL, such as utm_source=newsletter. When a visitor arrives, your website analytics read these values and file the visit accordingly. The page itself looks the same; the tags are only labels.",
          "The name UTM comes from an early web analytics product, and the convention has since become a widely used standard across analytics tools.",
        ],
      },
      {
        heading: "The Five Standard Tags",
        bullets: [
          "utm_source: the specific origin, such as instagram or newsletter",
          "utm_medium: the type of channel, such as social, email or print",
          "utm_campaign: the campaign or promotion name",
          "utm_term: optional, commonly paid search keywords",
          "utm_content: optional, distinguishes links within the same placement",
        ],
        body: [],
      },
      {
        heading: "An Example",
        body: [
          "Here is an illustrative tagged URL for a summer offer sent in a newsletter:",
          "example.com/offer?utm_source=newsletter&utm_medium=email&utm_campaign=summer-sale&utm_content=header-button",
          "In your analytics, a visit from this link would be filed under the newsletter source, the email medium and the summer-sale campaign, and you could tell it came from the header button rather than a link lower down.",
        ],
      },
      {
        heading: "Why People Pair UTMs With Short Links",
        body: [
          "Tagged URLs are long and look technical, which makes them awkward to share and easy to break when copied. With PRL.gg you can add all five tags when creating a link and share a clean short link instead. The full tagged URL becomes the destination behind it.",
        ],
        note: "UTM tags label visits for your website analytics. They do not, on their own, record anything; your analytics tool does that when the visitor arrives.",
      },
      {
        heading: "Where UTM Tags Are Useful, And Where They Are Not",
        body: [
          "Tags are designed for links you place outside your own website: emails, social posts, adverts, partner sites, messages and print. They label the visit at the moment it arrives, which is exactly when your analytics need to know where it came from.",
          "They are not meant for links between pages on your own site. Tagging those can overwrite the original source of a visit, so a visitor who arrived from a newsletter might later appear to have come from your own navigation. Keep tags for the way in, not for moving around once inside.",
        ],
      },
    ],
    faqs: [
      { q: "Do UTM Parameters Affect Search Rankings?", a: "UTM tags are meant for campaign links, not for internal site links. Use them on links you share externally." },
      { q: "Are UTM Tags Case-Sensitive?", a: "In many analytics tools, yes. Using lower case consistently avoids splitting one source into several." },
      { q: "Which Tags Are Required?", a: "None are technically required, but source, medium and campaign are the usual minimum for useful reporting." },
    ],
    related: ["utm/utm-source", "utm/utm-medium", "utm/utm-campaign", "tools/utm-builder"],
    status: "verified",
  },
  {
    slug: "utm/utm-source",
    category: "utm-campaigns",
    template: "resource",
    title: "UTM Source",
    seoTitle: "utm_source Explained: Naming The Origin Of A Visit",
    description: "utm_source names where a visit came from, such as a newsletter, a social network or a partner. Learn how to choose and keep source values consistent.",
    eyebrow: "UTM Tags",
    intro: "utm_source answers the most basic campaign question: where did this visitor come from? It is the tag most teams rely on, and the one most often recorded inconsistently.",
    audience: "Marketers setting up tagging rules for a team.",
    intent: "informational",
    capabilities: ["utm", "analytics"],
    sections: [
      {
        heading: "What utm_source Records",
        body: [
          "The source is the specific origin of the visit: the platform, publication or partner that carried your link. Typical values include instagram, linkedin, newsletter, whatsapp or the name of a partner site.",
          "It sits one level below medium. Medium says the kind of channel, such as social; source says which one, such as instagram.",
        ],
      },
      {
        heading: "Choosing Good Source Values",
        bullets: [
          "Name the platform or publication, not the format: newsletter, not email-blast",
          "Keep values short, lower case and hyphenated",
          "Use one name per platform and never vary it",
          "Keep a written list the whole team can refer to",
        ],
        body: [],
      },
      {
        heading: "How PRL.gg Handles Sources",
        body: [
          "In PRL.gg, the source is chosen on the UTM Tracking step when you create a link. Saved places in the UTM library store each source with its usual medium, spots and terms, so choosing instagram fills in the rest. Sources then drive the Sources list in analytics.",
          "If the source you choose does not match the URL, for instance utm_source=whatsapp is already present but you chose Facebook, PRL.gg warns before saving and offers one-click fixes or Keep as it is.",
        ],
      },
      {
        heading: "A Common Confusion",
        body: [
          "The source is what you intend; the referrer is where the click actually came from. They usually agree. When a link tagged for one platform is mostly clicked from another, PRL.gg raises an issue so you can create a dedicated link or confirm the traffic is expected.",
        ],
        note: "Never put personal data, such as an email address, into utm_source. Tags are visible in the URL and stored by analytics tools.",
      },
      {
        heading: "Sources For Partners And People",
        body: [
          "When a partner publication or another business features your link, using their name as the source makes their contribution visible in your analytics. Keep these names as stable as your platform names, and add them to your saved places once a partnership becomes regular.",
          "For individuals, such as affiliates or customers referring friends, PRL.gg offers separate crediting parameters rather than overloading utm_source. That keeps the source column focused on channels while still showing who promoted each link.",
        ],
      },
    ],
    faqs: [
      { q: "Should QR Codes Have Their Own Source?", a: "Many teams use a value such as qr or poster. QR scans in PRL.gg also appear as a source in its own analytics." },
      { q: "Is utm_source Enough On Its Own?", a: "It is the most important tag, but pairing it with medium and campaign makes reports far more useful." },
      { q: "Can PRL.gg Fix A Wrong Source Automatically?", a: "The source check warns before saving and offers one-click fixes; you decide whether to apply them." },
      { q: "Should Paid And Unpaid Posts Share A Source?", a: "Usually yes, with the difference shown in the medium, for example instagram with social or with paid-social." },
    ],
    related: ["utm/utm-medium", "utm/source-check", "analytics/traffic-sources", "utm/utm-library"],
    status: "verified",
  },
  {
    slug: "utm/utm-medium",
    category: "utm-campaigns",
    template: "resource",
    title: "UTM Medium",
    seoTitle: "utm_medium Explained: Grouping Visits By Channel",
    description: "utm_medium describes the type of channel behind a visit, such as email, social or print. Learn how to keep a short, stable list of mediums.",
    eyebrow: "UTM Tags",
    intro: "Where utm_source names the exact origin, utm_medium groups visits by the kind of channel. It is what lets you compare email with social, or print with paid advertising, at a glance.",
    audience: "Marketers designing a tagging scheme or tidying an existing one.",
    intent: "informational",
    capabilities: ["utm"],
    sections: [
      {
        heading: "What utm_medium Records",
        body: [
          "The medium is the category of channel: email, social, paid-social, cpc, print, sms, referral and so on. Several sources usually share one medium. Instagram and LinkedIn are different sources, but both are social.",
          "Because medium is a grouping, it should change rarely. A short, stable list is far more valuable than a long, inventive one.",
        ],
      },
      {
        heading: "A Sensible Starting List",
        bullets: [
          "email: newsletters and one-to-one emails",
          "social: unpaid posts and bios",
          "paid-social: promoted posts and social adverts",
          "cpc: paid search",
          "print: posters, flyers, packaging and other printed QR codes",
          "sms: text messages",
        ],
        body: [
          "The values below are an example to adapt. Many analytics tools recognise some common values, so check your own tool's guidance as well.",
        ],
      },
      {
        heading: "Keeping Mediums Consistent In PRL.gg",
        body: [
          "Saved places in the PRL.gg UTM library store each source together with its usual medium. Choosing newsletter as a source fills in email automatically, which removes the most common inconsistency: the same channel tagged with two different mediums by two different people.",
          "You can edit saved places in a table and import them from an Excel or CSV file, which makes it easy to apply an agreed scheme across a team.",
        ],
      },
      {
        heading: "Mistakes To Avoid",
        bullets: [
          "Using medium for the campaign name, such as utm_medium=summer",
          "Mixing singular and plural, such as social and socials",
          "Inventing a new medium for every placement instead of using utm_content",
        ],
        body: [],
        note: "If two links need to be told apart within the same channel, that is a job for utm_content, not a new medium.",
      },
      {
        heading: "Why Medium Deserves Its Own Decision",
        body: [
          "It is tempting to treat medium as an afterthought once the source is chosen. In practice it is the tag most reports are first grouped by, because it answers the question leaders ask most often: how much of our traffic comes from email, social or paid channels?",
          "If mediums are inconsistent, that headline answer is wrong, even when every source is correct. A few minutes agreeing the list at the start of a year saves hours of cleaning reports later. Write the list down, share it with anyone who creates links, and change it only deliberately.",
        ],
      },
    ],
    faqs: [
      { q: "How Many Mediums Should I Have?", a: "As few as your reporting needs. Many teams manage with fewer than ten." },
      { q: "Is Print A Valid Medium?", a: "Yes. Any consistent value works; print or qr are common choices for printed material." },
      { q: "Can PRL.gg Fill In The Medium For Me?", a: "Yes. Saved places keep each source's usual medium and apply it when you choose that source." },
      { q: "What Medium Should WhatsApp Or SMS Links Use?", a: "Pick one value, such as messaging or sms, add it to your agreed list and use it every time for those channels." },
    ],
    related: ["utm/utm-source", "utm/utm-campaign", "utm/utm-naming-conventions", "utm/utm-library"],
    status: "verified",
  },
  {
    slug: "utm/utm-campaign",
    category: "utm-campaigns",
    template: "resource",
    title: "UTM Campaign",
    seoTitle: "utm_campaign Explained: Naming Your Campaigns",
    description: "utm_campaign names the promotion or initiative a link belongs to. Learn how to name campaigns well and how it relates to PRL.gg campaigns.",
    eyebrow: "UTM Tags",
    intro: "utm_campaign ties visits to a specific promotion, launch or initiative. It is how your analytics can show the whole summer sale, regardless of which channel each visitor came from.",
    audience: "Marketers organising links and reports around campaigns.",
    intent: "informational",
    capabilities: ["utm", "campaigns"],
    sections: [
      {
        heading: "What utm_campaign Records",
        body: [
          "The campaign value names the effort a link belongs to: summer-sale, spring-webinar or product-launch. Unlike source and medium, which describe channels, campaign describes purpose. Every link in the same effort should carry the same campaign value.",
        ],
      },
      {
        heading: "Naming Campaigns Well",
        bullets: [
          "Be specific enough to be unique: summer-sale-2026 rather than sale",
          "Use lower case and hyphens",
          "Put the most important word first so lists sort sensibly",
          "Avoid dates in several formats; pick one and keep it",
        ],
        body: [
          "Good campaign names are understandable months later by someone who was not involved. Some practical rules:",
        ],
      },
      {
        heading: "utm_campaign And PRL.gg Campaigns",
        body: [
          "PRL.gg has its own campaigns, which group links so you can read the whole effort as one number. The utm_campaign tag is the label passed on to your website analytics. The two usually match, but they are separate things.",
          "When you move links between PRL.gg campaigns, you can choose to keep, set or remove their utm_campaign label. That keeps your website analytics aligned with how links are grouped in PRL.gg.",
        ],
        note: "If you rename a campaign midway, older visits keep the old label in your website analytics. Decide on names before launch where you can.",
      },
      {
        heading: "An Example Set-Up",
        body: [
          "For an illustrative autumn launch, you might create a PRL.gg campaign called Autumn Launch, then give every link in it utm_campaign=autumn-launch, with a different source for each channel. PRL.gg shows the campaign total and each channel's share; your website analytics show the same campaign arriving through each source.",
        ],
      },
      {
        heading: "Campaign Values Over Time",
        body: [
          "Campaign names accumulate. After a year, a busy team may have dozens, and reports become hard to scan if names follow no pattern. Choosing a consistent structure, such as topic followed by year, means related campaigns sit together in alphabetical lists and repeat campaigns are easy to compare.",
          "When a campaign recurs, such as an annual sale, keep the same base name and change only the year. That makes year-on-year comparison straightforward in your website analytics, and it pairs naturally with the same-months-last-year comparison on PRL.gg's Overview Performance chart.",
        ],
      },
    ],
    faqs: [
      { q: "Should Every Link Have A Campaign Value?", a: "Links that are part of a promotion should. Evergreen links, such as a bio link, can use a stable value like always-on." },
      { q: "Does Deleting A PRL.gg Campaign Remove utm_campaign Tags?", a: "Deleting a campaign leaves its links in place as No campaign. Their tags are managed separately." },
      { q: "Can I Give A Campaign A Coupon Code Too?", a: "Yes. PRL.gg campaigns can carry a default coupon code." },
      { q: "Can Several Channels Share One Campaign Value?", a: "Yes, and they should. The campaign value stays the same across channels while source and medium change for each one." },
    ],
    related: ["analytics/campaign-analytics", "organization/naming-campaigns", "organization/moving-links-between-campaigns", "utm/utm-naming-conventions"],
    status: "verified",
  },
  {
    slug: "utm/utm-term",
    category: "utm-campaigns",
    template: "resource",
    title: "UTM Term",
    seoTitle: "utm_term Explained: Keywords And Beyond",
    description: "utm_term is an optional UTM tag traditionally used for paid search keywords. Learn when to use it, when to leave it out and how to keep it tidy.",
    eyebrow: "UTM Tags",
    intro: "utm_term is one of the two optional UTM tags. It was designed for paid search keywords, and many teams also use it for a further layer of detail. Used carelessly, it clutters reports; used deliberately, it adds precision.",
    audience: "Marketers running paid search or needing an extra level of detail in their tags.",
    intent: "informational",
    capabilities: ["utm"],
    sections: [
      {
        heading: "The Original Purpose",
        body: [
          "utm_term was created to record the keyword that triggered a paid search advert. If you bid on running shoes and someone clicks the advert, utm_term=running-shoes tells your analytics which keyword brought them.",
          "Many advertising platforms can add keyword information automatically, so check your platform's own tracking before tagging keywords by hand.",
        ],
      },
      {
        heading: "Other Common Uses",
        bullets: [
          "The audience or segment targeted, such as returning-customers",
          "The sponsorship tier or slot in a partner placement",
          "The theme of a social post within a wider campaign",
        ],
        body: [
          "Outside search, teams often repurpose utm_term for a dimension that does not fit elsewhere. Illustrative examples:",
        ],
        note: "Whatever you use it for, document the meaning. A tag whose purpose varies from link to link cannot be reported on reliably.",
      },
      {
        heading: "When To Leave It Out",
        body: [
          "If you have no clear question that utm_term answers, leave it blank. Empty optional tags cost nothing; inconsistent ones create rows in reports that nobody can interpret. Source, medium and campaign remain the core of good tagging.",
        ],
      },
      {
        heading: "Managing Terms In PRL.gg",
        body: [
          "PRL.gg supports utm_term on any link. Saved places in the UTM library can store each source's usual terms, so a team that uses utm_term consistently for a given channel does not have to retype it. You can see every tag, including term, as the link is built on the UTM Tracking step.",
        ],
      },
      {
        heading: "Deciding Your Team's Rule",
        body: [
          "Because utm_term is flexible, teams benefit from deciding once what it means for them. A short written rule is enough, for example: utm_term holds the paid search keyword for search adverts and the audience segment for paid social, and is left empty everywhere else.",
          "Whatever the rule, apply it to every link it covers, including links created in bulk. A tag that is filled in for half of a campaign's links produces a report in which half of the visits have no value, which is hard to interpret. Consistency matters more than which convention you choose.",
        ],
      },
    ],
    faqs: [
      { q: "Is utm_term Required?", a: "No. It is optional and only useful when it answers a question you actually ask of your reports." },
      { q: "Should I Use utm_term Or utm_content?", a: "Use utm_term for keywords or audience detail, and utm_content to tell apart different links in the same placement. Pick a rule and keep to it." },
      { q: "Can PRL.gg Remember My Usual Terms?", a: "Yes. Saved places keep each source's usual medium, spots and terms." },
      { q: "Can My Advertising Platform Fill In utm_term For Me?", a: "Many advertising platforms offer automatic tagging or keyword placeholders. Check your platform's documentation, and avoid adding a manual value that conflicts with what it inserts." },
    ],
    related: ["utm/utm-content", "utm/what-are-utm-parameters", "utm/utm-library", "utm/utm-mistakes-to-avoid"],
    status: "verified",
  },
  {
    slug: "utm/utm-content",
    category: "utm-campaigns",
    template: "resource",
    title: "UTM Content",
    seoTitle: "utm_content Explained: Telling Similar Links Apart",
    description: "utm_content distinguishes links that share the same source, medium and campaign, such as two buttons in one email. Learn how and when to use it.",
    eyebrow: "UTM Tags",
    intro: "Sometimes one placement holds several links to the same page: a button and a text link in an email, or two adverts in one campaign. utm_content is the tag that tells them apart.",
    audience: "Marketers testing wording, layouts or creative within a single channel.",
    intent: "informational",
    capabilities: ["utm", "multi-slugs", "analytics"],
    sections: [
      {
        heading: "What utm_content Records",
        body: [
          "utm_content labels the specific link or creative a visitor used, when everything else is the same. Typical values describe position or variant: header-button, footer-link, video-ad, carousel-2.",
        ],
      },
      {
        heading: "Good Uses",
        bullets: [
          "Two calls to action in one email, to see which position works better",
          "Different creatives in the same social campaign",
          "Several links in one long article or document",
          "Variants of a message sent to the same audience",
        ],
        body: [],
      },
      {
        heading: "Pairing utm_content With Separate Short Links",
        body: [
          "In PRL.gg you can point several slugs at the same destination, each with its own utm_content value. That gives you two views of the same comparison: PRL.gg reports clicks and unique visitors for each short link, and your website analytics show what visitors did after arriving from each variant.",
          "For example, an illustrative newsletter might use PRL.gg/autumn-top for the header button and PRL.gg/autumn-end for the closing link, tagged header-button and footer-link respectively.",
        ],
        note: "Keep one variable per comparison. If the two links also differ in wording and timing, you will not know which change made the difference.",
      },
      {
        heading: "Naming Content Values",
        body: [
          "Describe what is different, not what it is for: header-button is clearer than main-cta when someone reads the report later. Keep values short, lower case and hyphenated, and record them in your team's naming conventions.",
        ],
      },
      {
        heading: "Reading The Comparison",
        body: [
          "When the results come in, compare unique visitors as well as clicks, and check that both variants were exposed for the same period. If one link sat at the top of an email and the other at the bottom, position alone may explain much of the difference, which is itself a useful finding.",
          "Small differences between variants are rarely meaningful, especially with modest numbers. Look for a consistent gap across several sends before changing your approach, and keep a simple record of what you tested and what you found so that later campaigns can build on it.",
        ],
      },
    ],
    faqs: [
      { q: "Is utm_content The Same As A/B Testing?", a: "It labels variants so you can compare them. It does not split traffic automatically; you create and place each variant yourself." },
      { q: "Do I Need utm_content If Each Variant Has Its Own Short Link?", a: "PRL.gg can compare the short links directly. The tag is still useful for carrying the distinction into your website analytics." },
      { q: "Can I Add utm_content To Many Links At Once?", a: "Yes. Bulk upload can create links with full UTM sets from a spreadsheet." },
      { q: "How Many Variants Should I Compare At Once?", a: "Two is usually best. Each extra variant splits your audience further, so every link gets fewer clicks and the comparison takes longer to become clear." },
    ],
    related: ["utm/utm-term", "analytics/link-performance-comparison", "slugs/multiple-slugs-one-destination", "utm/utm-naming-conventions"],
    status: "verified",
  },
  {
    slug: "utm/utm-naming-conventions",
    category: "utm-campaigns",
    template: "resource",
    title: "UTM Naming Conventions",
    seoTitle: "UTM Naming Conventions That Keep Reports Clean",
    description: "Practical UTM naming conventions for teams: case, separators, approved lists and ownership, so every report groups visits the way you expect.",
    eyebrow: "Conventions",
    intro: "Most messy campaign reports have the same cause: the same thing named in several ways. A short, written naming convention prevents it. This resource sets out one you can adapt.",
    audience: "Teams and agencies where more than one person creates tagged links.",
    intent: "informational",
    capabilities: ["utm", "bulk"],
    sections: [
      {
        heading: "Five Rules Worth Adopting",
        steps: [
          { title: "Lower Case Only", body: "Many analytics tools treat Email, EMAIL and email as different values." },
          { title: "One Separator", body: "Use hyphens between words and never spaces. Spaces become encoded characters that are hard to read." },
          { title: "Approved Lists For Source And Medium", body: "Keep a fixed list of sources and mediums. New values need agreement, not improvisation." },
          { title: "A Pattern For Campaigns", body: "For example, topic-year or product-season, so campaign names sort and read consistently." },
          { title: "Content Describes The Difference", body: "Use utm_content for position or variant, such as header-button." },
        ],
        body: [],
      },
      {
        heading: "An Example Scheme",
        bullets: [
          "Sources: instagram, linkedin, newsletter, whatsapp, poster",
          "Mediums: social, email, messaging, print",
          "Campaigns: summer-sale-2026, spring-webinar-2026",
          "Content: header-button, footer-link, story-1",
        ],
        body: [
          "The following values are illustrative. Replace them with your own channels.",
        ],
      },
      {
        heading: "Making The Convention Stick",
        body: [
          "A convention written in a document is easily forgotten. It works best when it is built into the tools people use. In PRL.gg, saved places hold each approved source with its usual medium, spots and terms, so choosing a source applies the agreed values. You can import the list from an Excel or CSV file and edit it in a table as it evolves.",
          "The source check adds a safety net, warning when a chosen source does not match what the URL already says.",
        ],
      },
      {
        heading: "Ownership And Review",
        body: [
          "Give one person responsibility for the list. Review it each quarter, merge near-duplicates and retire unused values. When agencies work with several clients, a separate list per client avoids one client's naming leaking into another's reports.",
        ],
        note: "Changing a naming convention does not rewrite historical data in your analytics. Note the change date so future readers understand the switch.",
      },
      {
        heading: "Cleaning Up An Existing Mess",
        body: [
          "If your reports already show split values, start by listing every source and medium that appears, then map each variant to its agreed form. Apply the agreed values to all new links from a fixed date, and update the saved places in PRL.gg so the old variants stop being created.",
          "Historic data in your website analytics will keep its old labels. Many tools let you group or relabel values in reports, which is usually enough to make past and present comparable without rewriting anything.",
        ],
      },
    ],
    faqs: [
      { q: "Underscores Or Hyphens?", a: "Either works if used consistently. Hyphens are common and easy to read; the important thing is to pick one." },
      { q: "Should I Include Dates In Campaign Names?", a: "A year or season helps distinguish repeat campaigns. Use one format everywhere." },
      { q: "Is There A Template To Start From?", a: "Yes. The UTM naming template in our resources gives a ready structure to adapt." },
      { q: "Who Should Approve New Values?", a: "One named owner, so that additions are deliberate and the list stays short." },
    ],
    related: ["resources/utm-naming-template", "utm/utm-library", "utm/utm-mistakes-to-avoid", "compare/utm-spreadsheets-vs-utm-library"],
    status: "verified",
  },
  {
    slug: "utm/utm-library",
    category: "utm-campaigns",
    template: "topic",
    title: "UTM Library",
    seoTitle: "The UTM Library: Saved Places For Consistent Tags",
    description: "Saved places in the PRL.gg UTM library keep each source with its usual medium, spots and terms, editable in a table and importable from Excel or CSV.",
    eyebrow: "UTM Library",
    intro: "The UTM library, also called saved places, is where PRL.gg keeps the sources you use and the values that go with them. Choose a place, and its usual tags fill themselves in.",
    audience: "Teams who tag links often and want everyone to tag them the same way.",
    intent: "commercial",
    capabilities: ["utm", "crediting", "create-link-steps", "bulk"],
    sections: [
      {
        heading: "What A Saved Place Holds",
        body: [
          "Each place is a source, such as instagram or newsletter, stored with its usual medium, spots and terms. When you pick that place while creating a link, those values are applied, so the same channel is always tagged the same way.",
        ],
      },
      {
        heading: "Managing The Library",
        bullets: [
          "Edit places directly in a table",
          "Import places from an Excel or CSV template",
          "Add custom places one by one or in bulk when creating several links",
          "Keep referrers and affiliates in their own tabs, with each person's links and clicks",
        ],
        body: [],
      },
      {
        heading: "How It Speeds Up Link Creation",
        steps: [
          { title: "Start A New Link", body: "Enter the destination on the Link step." },
          { title: "Choose Places", body: "On the UTM Tracking step, pick one place for a single link, or switch to a link for each place." },
          { title: "Review The Tags", body: "Every UTM tag is shown as the link is built, so you can check them before saving." },
        ],
        body: [
          "In practice, the library turns tagging into a selection rather than a typing exercise:",
        ],
      },
      {
        heading: "Why A Library Beats A Spreadsheet",
        body: [
          "Many teams keep their approved UTM values in a shared spreadsheet. It works until someone forgets to check it. Because saved places live inside link creation, the agreed values are applied at the moment they matter, rather than relying on memory.",
        ],
        note: "If you already have a spreadsheet, import it from Excel or CSV to populate the library. Note that a header row such as utm_source is not treated as a place.",
      },
      {
        heading: "Who Should Own The Library",
        body: [
          "A library works best with a named owner. That person agrees new places with the team, edits existing ones when channels change, and checks occasionally for near-duplicates. Everyone else simply picks from the list when creating links.",
          "For agencies and teams that work across several brands, it is worth agreeing how places will be named for each, so a client's sources are easy to recognise in reports. The aim is that anyone creating a link can choose the right place without having to ask, and that every report groups visits the same way regardless of who made the link.",
        ],
      },
    ],
    faqs: [
      { q: "Can I Bulk Import Places?", a: "Yes. Saved places can be imported from an Excel or CSV template." },
      { q: "Are Referrers And Affiliates Stored Here Too?", a: "Yes. The UTM library has Referrers and Affiliates tabs where you can add people, bulk import them and see their links and clicks." },
      { q: "Can I Change A Place Later?", a: "Yes. Places can be edited in the table at any time; this affects links created afterwards." },
      { q: "Does The Library Work With Bulk Upload?", a: "Saved places are used when creating links in PRL.gg, and places themselves can be imported from a file." },
    ],
    related: ["compare/utm-spreadsheets-vs-utm-library", "bulk/importing-utm-places", "utm/utm-naming-conventions", "guides/create-links-for-several-sources"],
    status: "verified",
  },
  {
    slug: "utm/source-check",
    category: "utm-campaigns",
    template: "topic",
    title: "Source Check",
    seoTitle: "The Source Check: Catch UTM Source Mismatches",
    description: "PRL.gg warns before saving when the source you choose doesn't match the URL, with one-click fixes or Keep as it is, for single links and bulk uploads.",
    eyebrow: "Source Check",
    intro: "A link tagged for the wrong source quietly corrupts every report it touches. The PRL.gg source check catches the mismatch before the link is saved, while it is still easy to fix.",
    audience: "Anyone creating tagged links, especially from URLs that already carry UTM tags.",
    intent: "informational",
    capabilities: ["utm", "bulk", "issues"],
    sections: [
      {
        heading: "The Problem It Solves",
        body: [
          "Destination URLs often arrive already tagged, copied from an old campaign or supplied by a colleague. If the URL says utm_source=whatsapp but you choose Facebook as the source in PRL.gg, the link carries two contradictory stories. One of your reports will be wrong.",
        ],
      },
      {
        heading: "What Happens When There Is A Mismatch",
        body: [
          "PRL.gg compares the source you chose with the URL and warns you before saving. You then choose how to resolve it:",
        ],
        bullets: [
          "Apply a one-click fix so the two agree",
          "Choose Keep as it is if the difference is intentional",
        ],
      },
      {
        heading: "Where The Check Runs",
        bullets: [
          "Creating a single link",
          "Each row when creating one link per source",
          "Bulk uploads, where mismatched rows are still created but flagged as warnings, listed in Download Errors & Warnings",
        ],
        body: [],
      },
      {
        heading: "After The Link Is Live",
        body: [
          "The source check looks at what you intend. A related safeguard looks at what actually happens: if clicks mostly come from a different site than the link's source, for example tagged Instagram but clicked from LinkedIn, PRL.gg raises an issue. You can create a dedicated link for that channel or mark the pattern as expected.",
        ],
        note: "Together, the two checks cover both ends of the problem: mistakes in tagging before saving, and links that wander into other channels after sharing.",
      },
      {
        heading: "When Keep As It Is Is The Right Answer",
        body: [
          "Not every mismatch is a mistake. Some deliberate set-ups produce one, and the check exists to make you decide rather than to overrule you.",
        ],
        bullets: [
          "A partner supplied a tagged URL with their own naming, and you want to keep their value for their reports",
          "You are reusing a destination whose tags are required by another system",
          "You are knowingly testing how a channel behaves under a different label",
        ],
      },
      {
        heading: "An Example Of The Check In Action",
        body: [
          "Suppose a colleague passes you a destination copied from last month's WhatsApp campaign, still carrying utm_source=whatsapp. You are creating a link for Facebook and choose Facebook as the source. Before the link is saved, PRL.gg points out the conflict. One click updates the URL so both say Facebook, and the new link reports correctly in PRL.gg and in your website analytics from its very first click.",
          "Without the check, those Facebook visits would have been filed under WhatsApp in your website analytics, flattering one channel and hiding the other for the life of the campaign.",
        ],
      },
    ],
    faqs: [
      { q: "Will The Source Check Block Me From Saving?", a: "No. It warns and offers fixes, but you can choose Keep as it is." },
      { q: "Does It Work For Bulk Uploads?", a: "Yes. Mismatched rows are created as warnings, and Download Errors & Warnings lists them." },
      { q: "Is There A Guide To Fixing Mismatches?", a: "Yes. The guide to fixing a source mismatch walks through the options." },
    ],
    related: ["guides/fix-a-source-mismatch", "bulk/errors-and-warnings", "platform/issues", "utm/utm-source"],
    status: "verified",
  },
  {
    slug: "utm/coupon-and-referral-parameters",
    category: "utm-campaigns",
    template: "topic",
    title: "Coupon And Referral Parameters",
    seoTitle: "Coupon, Referral And Affiliate UTM Parameters",
    description: "PRL.gg adds utm_referral, utm_affiliate and utm_coupon_code to credit links to people and coupons. Learn how each parameter is set and reported.",
    eyebrow: "Crediting",
    intro: "The five standard UTM tags describe channels and campaigns. When people promote your links, you also need to know who. PRL.gg adds three parameters for that: utm_referral, utm_affiliate and utm_coupon_code.",
    audience: "Businesses running referral schemes, affiliate programmes or coupon promotions.",
    intent: "informational",
    capabilities: ["crediting", "utm", "campaigns", "create-link-steps"],
    sections: [
      {
        heading: "The Three Parameters",
        bullets: [
          "utm_referral: credits a link to a referrer, such as a customer or friend recommending you",
          "utm_affiliate: credits a link to an affiliate partner",
          "utm_coupon_code: attaches a coupon code to the link",
        ],
        body: [],
      },
      {
        heading: "Setting Them",
        body: [
          "When creating a link, choose who it is credited to and, if relevant, a coupon. When creating several links at once, PRL.gg makes one set for each person you tick, which is useful when equipping many partners for the same promotion.",
          "Referrers and affiliates are kept in their own tabs in the UTM library. You can add them individually or bulk import a list, and see each person's links and clicks.",
        ],
        note: "Campaigns can carry a default coupon code, so every link in the campaign shares it without being set by hand.",
      },
      {
        heading: "Seeing The Results",
        body: [
          "Credited links show in Credited to and Coupon columns on the Links list. The dashboard, Analytics and reports show top referrers, affiliates and coupons, so you can see at a glance whose links are attracting clicks.",
        ],
      },
      {
        heading: "Using Them Alongside Your Shop",
        body: [
          "The parameters travel with the visitor to your destination, so your website or shop can read them too. That is where redemptions and sales are recorded. Link analytics tell you who sent the clicks; your shop records what happened next.",
          "As an example, a café might give each regular a referral link and print a coupon code on a flyer, then compare clicks per person in PRL.gg with redemptions at the till.",
        ],
      },
      {
        heading: "Choosing The Right Parameter",
        body: [
          "The three parameters serve different relationships, and keeping them distinct makes reports easier to read.",
        ],
        bullets: [
          "Use utm_referral for people who recommend you informally, such as customers or friends in a referral scheme",
          "Use utm_affiliate for partners in a formal programme, typically with agreed terms",
          "Use utm_coupon_code when a code is part of the offer, whether or not a person is credited",
        ],
        note: "A link can carry a person and a coupon together, which is useful when each partner has their own code.",
      },
    ],
    faqs: [
      { q: "Are These Standard UTM Tags?", a: "They are additional parameters alongside the standard five. Check that your website analytics or shop is set up to read them if you want to use them there." },
      { q: "Can One Link Have Both A Referrer And A Coupon?", a: "Yes. A link can be credited to a person and carry a coupon code." },
      { q: "Does PRL.gg Pay Affiliates?", a: "No. PRL.gg credits and reports clicks. Payouts are handled by your own programme." },
      { q: "Where Do I Add Referrers And Affiliates?", a: "In the Referrers and Affiliates tabs of the UTM library, one at a time or by bulk import." },
    ],
    related: ["analytics/referrer-affiliate-reporting", "product/referral-and-affiliate-tracking", "organization/default-coupon-codes", "use-cases/referral-programs"],
    status: "verified",
  },
  {
    slug: "utm/multi-channel-campaign-tracking",
    category: "utm-campaigns",
    template: "topic",
    title: "Multi-Channel Campaign Tracking",
    seoTitle: "Multi-Channel Campaign Tracking With Short Links",
    description: "Run one campaign across email, social, messaging and print with a PRL.gg link per channel, then read the result as one total and per-channel shares.",
    eyebrow: "Campaigns",
    intro: "One campaign, many channels, one report. PRL.gg lets you give every channel its own slug and UTM set, then read the whole campaign as one number without stitching spreadsheets together.",
    audience: "Marketers launching the same message across several channels at once.",
    intent: "informational",
    capabilities: ["multi-slugs", "utm", "campaigns", "analytics", "create-link-steps", "qr"],
    sections: [
      {
        heading: "The Structure",
        body: [
          "A multi-channel campaign in PRL.gg has three layers: one destination, one link per channel, and one campaign that groups them. Visitors all land in the same place, but each channel reports separately and the campaign adds them up.",
        ],
        bullets: [
          "PRL.gg/launch-mail with utm_source=newsletter",
          "PRL.gg/launch-ig with utm_source=instagram",
          "PRL.gg/launch-wa with utm_source=whatsapp",
          "PRL.gg/launch-qr with utm_source=poster",
        ],
        note: "These slugs are illustrative. Choose names your audience will recognise and trust.",
      },
      {
        heading: "Setting It Up",
        steps: [
          { title: "Create The Campaign", body: "Give it a clear name that matches your utm_campaign value." },
          { title: "Make A Link For Each Place", body: "On the UTM Tracking step, switch to a link for each place and tick the channels you need." },
          { title: "Check The Tags", body: "Every tag is shown as the links are built, and the source check flags mismatches." },
          { title: "Distribute Carefully", body: "Use each link only in its own channel, including a QR code for print." },
        ],
        body: [],
      },
      {
        heading: "Reading The Results",
        body: [
          "The campaign view shows total clicks and unique visitors across all channels, along with the timeline and breakdowns. Each channel's link shows its own share. Comparing the campaign with the same months last year, or with the previous span, shows whether this launch outperformed the last.",
        ],
      },
      {
        heading: "Adding Channels Later",
        body: [
          "Campaigns grow. You can add existing links to a campaign without leaving it, with a review step, and move links between campaigns while choosing to keep, set or remove their utm_campaign label.",
        ],
      },
      {
        heading: "Common Pitfalls",
        bullets: [
          "Posting the newsletter link on social because it was to hand, which blends two channels",
          "Using a different utm_campaign spelling on one channel's link",
          "Forgetting print, so poster scans arrive through a digital link",
          "Creating channel links after launch, so early clicks are lost to a generic link",
        ],
        body: [
          "Multi-channel tracking depends on discipline at the moment of sharing. These are the slips that most often undermine it:",
        ],
        note: "A simple checklist of channel, slug and source, shared with everyone posting for the campaign, prevents most of these.",
      },
    ],
    faqs: [
      { q: "Do I Need A Different Destination For Each Channel?", a: "No. Many slugs can point to the same destination, which keeps the visitor experience identical." },
      { q: "Can I Create All The Channel Links At Once?", a: "Yes. Switch to a link for each place on the UTM Tracking step, or use bulk upload for larger sets." },
      { q: "How Do Printed Materials Fit In?", a: "Give print its own link. Its QR code encodes that link, so scans report as their own channel." },
      { q: "Can I Compare This Campaign With An Earlier One?", a: "Yes. Use the Overview Performance chart to compare with the previous span or the same months last year, and open each campaign to compare totals and channel shares over periods of similar length." },
    ],
    related: ["analytics/campaign-analytics", "guides/create-links-for-several-sources", "slugs/channel-specific-slugs", "organization/running-multiple-campaigns"],
    status: "verified",
  },
  {
    slug: "utm/utm-mistakes-to-avoid",
    category: "utm-campaigns",
    template: "resource",
    title: "UTM Mistakes To Avoid",
    seoTitle: "UTM Mistakes To Avoid And How To Prevent Them",
    description: "The most common UTM tagging errors, from inconsistent case to tagging internal links, and practical ways to prevent each one before it spoils reports.",
    eyebrow: "Best Practice",
    intro: "UTM tags are simple, which is exactly why small mistakes slip through. Each one splits or mislabels visits in your reports. Here are the most common errors and how to prevent them.",
    audience: "Anyone responsible for campaign reporting accuracy.",
    intent: "informational",
    capabilities: ["utm", "bulk", "issues"],
    sections: [
      {
        heading: "Mistakes In The Values",
        bullets: [
          "Inconsistent case: Facebook and facebook appear as two sources in many tools",
          "Spelling variations: newsletter, news-letter and newsleter",
          "Mixing up source and medium: utm_source=email, utm_medium=newsletter",
          "Spaces in values, which turn into encoded characters",
          "Personal data, such as email addresses, placed in a tag",
        ],
        body: [],
      },
      {
        heading: "Mistakes In How Tags Are Used",
        bullets: [
          "Tagging links between pages on your own site, which can overwrite the original source of a visit",
          "Reusing one tagged link in several channels, so all visits look like they came from the first",
          "Changing campaign names midway through a campaign",
          "Copying a tagged URL from an old campaign and forgetting to update it",
        ],
        body: [],
        note: "The last mistake is especially common. A URL carrying an old utm_source can be shared under a new source, splitting the truth between two tags.",
      },
      {
        heading: "How PRL.gg Helps Prevent Them",
        body: [
          "Several features exist precisely to stop these errors at source:",
        ],
        bullets: [
          "Saved places apply your agreed source, medium, spots and terms",
          "The source check warns before saving when the chosen source does not match the URL",
          "Bulk upload flags mismatched rows as warnings and lists them for review",
          "Issues highlight links mostly clicked from a different site than their source",
          "Every tag is shown as a link is built, so errors are visible before saving",
        ],
      },
      {
        heading: "A Quick Pre-Launch Check",
        steps: [
          { title: "Read Each Tagged URL Once", body: "Check case, spelling and that each tag holds the right kind of value." },
          { title: "Click Every Link", body: "Make sure it lands where intended and the tags survive the redirect." },
          { title: "Confirm One Link Per Channel", body: "No link should appear in two places you want to measure separately." },
        ],
        body: [],
      },
      {
        heading: "The Cost Of Getting It Wrong",
        body: [
          "Tagging errors are rarely dramatic. They simply move visits into the wrong row. Over a campaign, that can make a strong channel look weak, or credit a partner with traffic they did not send. Because the errors are quiet, they often go unnoticed until a decision has already been made on the basis of them.",
        ],
      },
    ],
    faqs: [
      { q: "Can I Fix Tags After A Link Is Shared?", a: "You can change the destination of a PRL.gg link, including its tags, without changing the short link. Visits already recorded by your website analytics keep their old labels." },
      { q: "Should I Tag Links In My Own Website Navigation?", a: "Generally no. UTM tags are for links arriving from outside, and internal tagging can overwrite a visit's original source." },
      { q: "How Often Should We Review Our Tagging?", a: "A quarterly review of sources and mediums keeps lists tidy without becoming a burden." },
      { q: "Is It A Mistake To Leave utm_term Empty?", a: "No. Optional tags can stay empty. The mistake is filling them inconsistently." },
    ],
    related: ["utm/utm-naming-conventions", "utm/source-check", "resources/campaign-launch-checklist", "guides/fix-a-source-mismatch"],
    status: "verified",
  },
  {
    slug: "utm/hide-long-utm-urls",
    category: "utm-campaigns",
    template: "topic",
    title: "Hide Long UTM URLs",
    seoTitle: "Hide Long UTM URLs Behind A Clean Short Link",
    description: "Keep full UTM tracking while sharing a clean link. A PRL.gg short link redirects to your tagged URL, so the tags arrive intact and the link stays tidy.",
    eyebrow: "Clean Links",
    intro: "A fully tagged URL can run to well over a hundred characters. It looks technical, breaks when copied badly and puts people off. A PRL.gg short link carries the same tracking behind a clean address.",
    audience: "Marketers sharing tagged links in places where length and appearance matter.",
    intent: "informational",
    capabilities: ["shortening", "utm", "custom-slugs", "destination-edit", "qr", "branded-links"],
    sections: [
      {
        heading: "Before And After",
        body: [
          "Here is an illustrative tagged destination:",
          "example.com/collections/summer?utm_source=instagram&utm_medium=social&utm_campaign=summer-sale-2026&utm_content=story-1",
          "Behind a short link, the visitor sees PRL.gg/summer-ig instead. When they open it, PRL.gg redirects them to the full tagged URL, so your website analytics receive every tag exactly as you set it.",
        ],
      },
      {
        heading: "Where Clean Links Matter Most",
        bullets: [
          "Social bios and captions, where long links are truncated or untappable",
          "Text messages and WhatsApp, where length is visible and trust matters",
          "Print, where people may have to type the address",
          "Presentations and videos, where a link must be read and remembered",
          "QR codes, which are simpler and easier to scan when they encode a short link",
        ],
        body: [],
      },
      {
        heading: "Tracking You Gain, Not Lose",
        body: [
          "Shortening does not replace UTM tags; it adds a second layer. Your website analytics still see the tags. PRL.gg additionally records each click on the short link, with sources, referrers, devices, browsers and countries, even for visitors who leave before your page finishes loading.",
        ],
      },
      {
        heading: "Fixing Tags Without Reissuing The Link",
        body: [
          "If you spot a typo in a tag after sharing, you can change the link's destination, including its tags, without changing the short link. Posts, messages and printed QR codes keep working and send people to the corrected URL.",
        ],
        note: "Recognisable slugs help people decide to click. A readable PRL.gg link shows where it leads before anyone taps it.",
      },
      {
        heading: "Choosing The Slug",
        body: [
          "The short link is what people actually see, so its slug deserves as much thought as the tags behind it. A good slug is short, readable aloud and hints at what the visitor will find: PRL.gg/summer-ig says more than a string of random characters. Adding a channel suffix keeps each placement's link distinct while sharing a recognisable base.",
          "Avoid slugs that reveal internal detail you would not want customers to see, such as test names or partner terms. The tags can carry that information quietly in the destination, where it serves your analytics without appearing in the message.",
        ],
      },
    ],
    faqs: [
      { q: "Do The UTM Tags Survive The Redirect?", a: "Yes. The tagged URL is the destination, so visitors arrive with the tags in place." },
      { q: "Can I Build The Tagged URL And Shorten It In One Step?", a: "Yes. When creating a PRL.gg link, you add UTM tags on the UTM Tracking step and the short link is created at the end." },
      { q: "Can I Use My Own Domain For The Short Link?", a: "Links are created on the PRL.gg domain with a slug you choose, such as PRL.gg/summer." },
      { q: "Does The Short Link Come With A QR Code?", a: "Yes. Every PRL.gg short link comes with a download-ready QR code that encodes the short link." },
    ],
    related: ["url-shortening/shorten-long-campaign-urls", "tools/utm-builder", "product/url-shortening", "slugs/how-to-choose-a-good-slug"],
    status: "verified",
  },
];

type Extra = { sections: PageEntry["sections"]; faqs: PageEntry["faqs"] };

/** Additional depth for each page, merged into the entries above. */
const extras: Record<string, Extra> = {
  "product/link-analytics": {
    sections: [
      {
        heading: "A Worked Example: Reading One Launch",
        body: [
          "For example, a café running a weekend offer could create one destination page and give it four slugs: PRL.gg/weekend-ig for Instagram, /weekend-mail for the newsletter, /weekend-wa for a WhatsApp broadcast and /weekend-qr for a table card. Grouping all four in a campaign called Weekend Offer means the owner can read the total on Monday morning and then open each link to see which channel carried the most visitors.",
          "If the table card shows steady scans across Saturday afternoon while the newsletter link peaks within an hour of sending, that is a useful lesson for next time: printed material works through the day, while email works in a burst. Neither conclusion needs any tracking code on the café's website.",
        ],
        steps: [
          { title: "Create One Link Per Channel", body: "Point several slugs at the same destination so each channel reports on its own line." },
          { title: "Group Them In A Campaign", body: "Add the links to one campaign so the combined total is available in a single view." },
          { title: "Check On Launch Day", body: "Open the link details once the first clicks arrive to confirm the link resolves and is being counted." },
          { title: "Review At A Set Time", body: "Pick a fixed review point, such as the following Monday, and compare channels over the same period." },
        ],
      },
      {
        heading: "Common Mistakes To Avoid",
        body: [
          "The most frequent mistake is sharing one link everywhere and then trying to work out afterwards which channel performed. Analytics can only separate what you separated at the start, so give each placement its own slug. The second is comparing periods of different lengths; use the period comparison so like is measured against like.",
        ],
        bullets: [
          "Reusing a single link across every channel",
          "Comparing a three-day launch with a full month",
          "Treating total clicks as a count of people",
          "Reading results before a campaign has had time to run",
        ],
      },
    ],
    faqs: [
      { q: "How Soon After A Click Does It Appear?", a: "Click counts update on their own as clicks arrive, so you can watch a link during a launch without refreshing the page." },
      { q: "Can I Narrow Every Report To One Country?", a: "Yes. A country filter sits on every Analytics tab, which is useful when a campaign runs in more than one market." },
    ],
  },
  "analytics/total-clicks": {
    sections: [
      {
        heading: "When To Quote Clicks And When To Quote Visitors",
        body: [
          "Total clicks and unique visitors answer different questions, so the right figure depends on who is asking. If a sales team wants to know how much attention a link attracted, clicks are the honest measure of activity. If a manager wants to know how many people a campaign reached, unique visitors are closer to the truth, because repeat opens by the same person are not counted again.",
          "For example, a link shared in a staff group chat could show 120 clicks but only 40 unique visitors (illustrative numbers). That gap suggests people returned to the link several times, perhaps to check details, rather than that the message reached three times as many people.",
        ],
        bullets: [
          "Quote clicks for engagement, load and repeat interest",
          "Quote unique visitors for reach",
          "Quote both, side by side, when the gap between them is part of the story",
        ],
      },
      {
        heading: "Checking The Figure Before You Report It",
        body: [
          "Before sending a click count to anyone else, confirm three things: the date range is the one you mean, the Mine / Workspace switch shows the links you intend, and the workspace timezone matches the reporting period your team uses. A report that covers a slightly different window from the one discussed in a meeting is the usual cause of figures that seem not to match.",
        ],
        steps: [
          { title: "Set The Date Range", body: "Choose 7, 30 or 90 days, or a custom range that matches your reporting period." },
          { title: "Confirm The Scope", body: "Use the Mine / Workspace switch so the totals include the right set of links." },
          { title: "Check The Timezone", body: "Workspace timezone affects dashboard days and report periods, so confirm it before comparing." },
        ],
      },
    ],
    faqs: [
      { q: "Why Might My Total Clicks Differ From My Website's Visit Count?", a: "They measure different events. PRL.gg counts opens of the short link, while your website counts page loads after arrival. Visitors who leave before the page loads, or who block your site's analytics, can make the two figures differ." },
      { q: "Where Can I See Clicks Across All My Links At Once?", a: "The At a glance row on the Links list shows links, clicks, visitors and the top link over 7, 30 or 90 days." },
    ],
  },
  "analytics/unique-visitors": {
    sections: [
      {
        heading: "A Worked Example Of Reach",
        body: [
          "For example, an events organiser could send a ticket link to a mailing list on Monday and again as a reminder on Thursday. The total clicks rise after both sends, but the unique visitors column shows whether the reminder reached new people or mostly brought back those who had already looked. If unique visitors barely move after the reminder, the second send was a nudge to the same audience rather than an expansion of reach.",
          "That distinction helps with planning. A reminder that mainly re-engages existing readers is still worthwhile, but if the goal was new reach, a different channel such as a partner newsletter with its own slug would be the better next step.",
        ],
      },
      {
        heading: "Using Unique Visitors In The Links List",
        body: [
          "The Links list shows a Unique visitors column next to Clicks, and it can be sorted and filtered. Sorting by unique visitors rather than clicks is a quick way to find the links that reached the most people, which is not always the same as the links that were opened most often.",
        ],
        steps: [
          { title: "Open The Links List", body: "Choose the time window you want to review." },
          { title: "Sort By Unique Visitors", body: "Bring the links with the broadest reach to the top." },
          { title: "Compare With Clicks", body: "Look for links where clicks are far higher than visitors, which signals repeat use." },
          { title: "Decide What To Reuse", body: "Placements with high reach are good candidates for your next announcement." },
        ],
        note: "Unique visitor counts are an estimate of people based on link activity. One person using two devices may appear as two visitors.",
      },
    ],
    faqs: [
      { q: "Is A Unique Visitor The Same As A Customer?", a: "No. A unique visitor is someone who opened the link. Whether they went on to buy or sign up is measured by your own website or shop reporting." },
      { q: "Do Profile Pages Report Unique Visitors Too?", a: "Yes. Profile analytics include visits and unique visitors, along with clicks per link and per social icon." },
      { q: "Should I Set Targets In Clicks Or In Unique Visitors?", a: "For reach goals, such as introducing an offer to new people, unique visitors are the better target. For engagement goals, such as how often a resource page is reopened, clicks tell you more. Many teams track both and write down which one a campaign is judged on before it starts." },
    ],
  },
  "analytics/accurate-click-counting": {
    sections: [
      {
        heading: "Why Inflated Counts Cause Real Problems",
        body: [
          "Inflated click counts are more than a reporting nuisance. They can lead a team to keep spending on a channel that is not working, or to credit the wrong partner. Messaging apps and modern browsers often load links in the background to show a preview or to speed up the next page, and phones restore tabs that were asleep. If each of those events counted as a click, a link shared in a busy group chat could look far more popular than it really was.",
          "PRL.gg treats a short link opened once as one click, so background prefetching and restored tabs do not add to the total. The figure you see is closer to genuine human opens, which is the number decisions should rest on.",
        ],
        bullets: [
          "Budget goes to channels that genuinely produce opens",
          "Referrer and affiliate credit reflects real activity",
          "Period comparisons are not skewed by changes in browser behaviour",
        ],
      },
      {
        heading: "How To Sense-Check Any Click Report",
        body: [
          "Even with careful counting, it is good practice to look for patterns that do not fit. A sudden burst of clicks at an unusual hour, or a link with many clicks but very few unique visitors, deserves a closer look before you report it.",
        ],
        steps: [
          { title: "Compare Clicks With Unique Visitors", body: "A very large gap suggests repeated opens by the same people." },
          { title: "Check The Timeline", body: "Look at when clicks happened and whether that matches when the link was shared." },
          { title: "Review Sources And Referrers", body: "Confirm that clicks came from the places you expected." },
          { title: "Look At The Issues Page", body: "PRL.gg raises an issue when clicks mostly come from a different site than the link's Source." },
        ],
      },
    ],
    faqs: [
      { q: "Will A Link Preview In A Messaging App Count As A Click?", a: "PRL.gg is designed so that a link opened once is counted once, and background loading by a browser does not add extra clicks. Genuine taps by people are what the count reflects." },
      { q: "Can I Compare Old And New Periods Fairly?", a: "Yes. Use the period comparison on the Overview Performance chart, which compares a span with the one before it or with the same months last year." },
    ],
  },
  "analytics/click-timeline": {
    sections: [
      {
        heading: "Reading The Shape Of A Timeline",
        body: [
          "A click timeline is more useful for its shape than for any single point. A sharp spike followed by a fast fall usually means a one-off send, such as an email or a post that was quickly buried. A slow, steady line suggests something that keeps being found, such as a QR code on a shop counter or a link in a profile. A rising line can mean word of mouth is building.",
          "For example, a yoga studio could see a spike on the morning its newsletter goes out, then a smaller second bump that evening when people read it after work. That pattern is a hint that a short evening reminder on social media might catch the people who missed the morning send.",
        ],
        bullets: [
          "Spike and fall: a single moment of attention",
          "Flat and steady: an always-on placement",
          "Gradual rise: growing interest or sharing",
          "Sudden drop: a link removed, expired or disabled",
        ],
      },
      {
        heading: "Setting Up A Timeline You Can Learn From",
        body: [
          "The timeline is most informative when you know what happened on each day. Keep a simple note of when each link was posted, sent or printed, so you can match peaks to actions. Pairing that habit with the clicks heatmap on the link details helps you choose better times to share in future.",
        ],
        steps: [
          { title: "Note Your Send Times", body: "Record when each post, email or print run went out." },
          { title: "Choose The Right Granularity", body: "Use daily for launches, weekly or monthly for always-on links." },
          { title: "Match Peaks To Actions", body: "Line up each rise with the activity that caused it." },
        ],
      },
    ],
    faqs: [
      { q: "Can I See The Timeline For A Whole Campaign?", a: "Yes. Analytics are reported per link and per campaign, so a campaign timeline combines the activity of all its links." },
      { q: "Does The Timeline Follow My Local Time?", a: "The workspace timezone setting affects dashboard days and report periods, so set it to match where your team works." },
      { q: "Why Did My Timeline Drop To Zero Suddenly?", a: "Check the link's status first. A link that has passed its expiry date, reached a click limit or been switched off will stop receiving clicks. If the link is Active, the placement may have been removed or buried, so check where it was shared. Link History shows any recent changes and who made them." },
    ],
  },
  "analytics/traffic-sources": {
    sections: [
      {
        heading: "A Worked Example: Four Sources, One Offer",
        body: [
          "For example, a bakery promoting a new seasonal menu could share it on Instagram, in an email to regulars, on a printed window poster with a QR code and through a WhatsApp broadcast. If every channel uses the same link, the traffic sources report can still show broad categories, but it cannot always tell an Instagram story tap from a link copied into a message. Giving each channel its own slug, such as PRL.gg/menu-ig and PRL.gg/menu-qr, removes the guesswork.",
          "After a week, the bakery can compare the four links within one campaign. A poster that produces steady scans all week may justify printing a second one for the counter, while a broadcast that produced a short burst might be best saved for the last day of an offer.",
        ],
        steps: [
          { title: "List Every Place The Link Will Appear", body: "Write down each channel before you create anything." },
          { title: "Create A Slug For Each Place", body: "Use the option to create a link for each place on the UTM Tracking step." },
          { title: "Keep Sources Consistent", body: "Use the same source names every time, ideally from your saved places in the UTM library." },
          { title: "Read The Campaign, Then Each Link", body: "Start with the combined total and then open each channel's line." },
        ],
      },
      {
        heading: "Decision Guidance: Which Sources Deserve More Effort",
        body: [
          "A source that sends many clicks is not automatically the best one. Compare clicks with unique visitors, look at whether the activity is sustained or a single burst, and consider the effort each channel took. A modest but steady source that costs nothing to maintain, such as a QR code on packaging, can be more valuable over a season than a paid post with a large one-day spike.",
        ],
        bullets: [
          "High clicks and high unique visitors: broad reach worth repeating",
          "High clicks but low unique visitors: a loyal audience returning",
          "Low but steady: an always-on placement worth keeping",
          "Clicks from an unexpected site: check the Issues page",
        ],
      },
    ],
    faqs: [
      { q: "What Happens If Clicks Come From A Different Site Than I Tagged?", a: "When clicks mostly come from a different site than the link's Source, for example a link tagged for Instagram that is mostly clicked from LinkedIn, PRL.gg raises an issue with options to create a link for that site or mark it as expected." },
      { q: "Do QR Scans Count As A Traffic Source?", a: "Yes. QR scans appear in analytics like any other source, so printed material can be compared with digital channels." },
      { q: "Can I Add Sources I Use Often To A List?", a: "Yes. Saved places in the UTM library keep each source's usual medium, spots and terms, and can be edited in a table or imported from Excel or CSV." },
    ],
  },
  "analytics/referrers": {
    sections: [
      {
        heading: "Referrers Versus The Source You Chose",
        body: [
          "The referrer is the site a visitor was on when they opened your link, as reported by their browser. The source is the label you chose when building the link, usually through utm_source. Most of the time the two agree. When they do not, it is a useful signal: a link you prepared for a newsletter may have been forwarded to a forum, or a link you posted on one network may have been reshared on another.",
          "For example, a consultant could post PRL.gg/guide-li on LinkedIn and later find that a significant share of its referrers are an industry forum. That suggests the guide was picked up and discussed elsewhere, which might be worth joining or thanking.",
        ],
        note: "Some apps and browsers send no referrer at all. Clicks without a referring site are normal and do not indicate a fault.",
      },
      {
        heading: "Acting On Referrer Data",
        body: [
          "Referrer reports are most useful when they prompt a specific action. Review them a few days after sharing, once the first wave of activity has settled.",
        ],
        steps: [
          { title: "Open The Link's Referrers", body: "See which sites visitors came from over your chosen date range." },
          { title: "Compare With The Intended Source", body: "Note any site that sends more than expected." },
          { title: "Respond To Issues", body: "If PRL.gg has raised an issue about a mismatch, create a dedicated link for that site or mark it as expected." },
          { title: "Plan The Next Share", body: "Consider posting directly on a site that is already sending you visitors." },
        ],
        bullets: [
          "Unexpected referrers can reveal communities talking about you",
          "Missing referrers are common from apps and should not cause concern",
          "Dedicated links for recurring referrers make future reports cleaner",
        ],
      },
    ],
    faqs: [
      { q: "Why Do Some Clicks Show No Referrer?", a: "Many messaging apps, email clients and privacy settings do not pass a referring site. Those clicks are still counted; they simply cannot be attributed to a site by referrer alone. A dedicated slug per channel is the reliable way to separate them." },
      { q: "Is A Referrer The Same As A Referral Partner?", a: "No. A referrer in analytics is a website. Referral partners, affiliates and coupons are credited separately through utm_referral, utm_affiliate and utm_coupon_code." },
      { q: "Can I Filter Referrers By Country?", a: "Yes. A country filter is available on every Analytics tab." },
    ],
  },
  "analytics/device-analytics": {
    sections: [
      {
        heading: "Why The Device Split Changes Your Decisions",
        body: [
          "The device report shows whether visitors opened your link on a phone, a tablet or a computer. That matters because the destination needs to work well on the devices people actually use. If nine in ten visitors to a booking link arrive on a phone (an illustrative proportion), a booking form that is awkward on a small screen is costing you more than any channel choice.",
          "For example, a hair salon could find that its Instagram link is opened almost entirely on phones, while the link in its email newsletter has a larger share of computer visits during working hours. That might lead the salon to keep the mobile booking flow short and to include fuller service details in the email version of the page.",
        ],
        bullets: [
          "Check the destination on the most common device before launch",
          "Keep forms short where phone visits dominate",
          "Use QR codes where people are likely to have a phone in hand",
        ],
      },
      {
        heading: "Common Mistakes When Reading Device Data",
        body: [
          "The most common mistake is reading the device split for all links together and applying it to every channel. Each placement attracts a different mix, so look at device data per link. Another is forgetting that QR scans are, by nature, almost always from phones; including them in a comparison with desktop-heavy channels will tilt the overall picture.",
        ],
        steps: [
          { title: "Open The Link Details", body: "Look at the device split for that specific link." },
          { title: "Compare With A Similar Link", body: "Check whether the pattern is typical of the channel or unusual." },
          { title: "Test The Destination", body: "Open the page on the most common device type and complete the main task yourself." },
        ],
      },
    ],
    faqs: [
      { q: "Can I See Devices For A Profile Page?", a: "Yes. Profile analytics include devices and browsers, alongside visits, unique visitors and clicks per link." },
      { q: "Does Device Data Tell Me The Exact Phone Model?", a: "PRL.gg reports devices as part of its link analytics. For detailed behaviour on your site, such as screen sizes on specific pages, use your own website reporting." },
      { q: "Should I Create Separate Links For Mobile And Desktop?", a: "Usually not. Separate links per channel tell you more than separate links per device, because the device report already shows the split for each link." },
    ],
  },
  "analytics/browser-analytics": {
    sections: [
      {
        heading: "When Browser Data Matters",
        body: [
          "Browser analytics are often skimmed, but they become important when something is not working. If a destination page uses a feature that behaves differently in one browser, the browser report helps you judge how many visitors could be affected. It also shows whether visitors are arriving through in-app browsers, which many social apps use when someone taps a link inside the app.",
          "For example, an online course provider could notice that a large share of clicks on its social link arrive through an in-app browser. If students report trouble signing in from that link, the provider can test sign-in inside that app specifically, rather than only on a standard desktop browser.",
        ],
        bullets: [
          "Prioritise testing on the browsers your visitors use most",
          "Watch for in-app browsers from social platforms",
          "Revisit the split after a redesign of the destination page",
        ],
      },
      {
        heading: "A Simple Browser Check Before A Launch",
        body: [
          "A short routine before an important campaign can prevent a lost day of traffic. Use the browser split from a previous, similar link as your guide, because the audience for a new link is likely to behave the same way.",
        ],
        steps: [
          { title: "Find A Comparable Past Link", body: "Choose one shared in the same channel to a similar audience." },
          { title: "Note Its Top Browsers", body: "Write down the two or three browsers that account for most clicks." },
          { title: "Test The New Destination In Each", body: "Open the page, complete the main action and check that forms and buttons work." },
          { title: "Use Test Destination", body: "When creating the link, Test destination checks the page and shows its name, which confirms you have the right URL." },
        ],
      },
    ],
    faqs: [
      { q: "Can I Filter Browser Data To One Market?", a: "Yes. Every Analytics tab has a country filter, so you can see the browser mix for a single country." },
      { q: "Does PRL.gg Change How A Link Behaves In Different Browsers?", a: "The redirect is served over HTTPS for every visitor. What happens on the destination page depends on that page, which is why testing it in your visitors' main browsers is worthwhile." },
      { q: "Is The Browser Report Available For Each Link?", a: "Yes. Browsers are reported per link and per campaign, along with devices and countries." },
    ],
  },
  "analytics/country-analytics": {
    sections: [
      {
        heading: "Worked Example: One Product, Several Markets",
        body: [
          "For example, a small fashion label selling in the UK and Ireland could share a single launch link across both markets and use the country report to see where interest came from. If most visitors arrive from one country, the label can tailor its next post to that audience, perhaps with delivery details that apply there.",
          "Because a country filter sits on every Analytics tab, the label can go further: filter to one country and then check sources, devices and the click timeline for that market alone. That often reveals that the best posting time differs between audiences.",
        ],
        steps: [
          { title: "Open Analytics For The Link Or Campaign", body: "Start with the overall country split." },
          { title: "Apply The Country Filter", body: "Narrow to one market." },
          { title: "Check Sources And Timing", body: "See which channels and hours work in that market." },
          { title: "Repeat For The Next Market", body: "Compare the patterns before planning the next campaign." },
        ],
      },
      {
        heading: "Connecting Country Data With Link Protection",
        body: [
          "Country analytics also connect with PRL.gg link protection, which can allow or block visitors by country. If an offer is only valid in certain countries, a rule can keep visitors from elsewhere away from the destination. The country report then shows how much demand came from each market, which can inform whether to extend the offer.",
        ],
        bullets: [
          "Use the country report to spot unexpected demand",
          "Use allow or block rules when an offer is limited to certain countries",
          "Revisit the rules if the report shows strong interest from excluded markets",
        ],
        note: "Country is determined from the visitor's connection. People travelling or using services that route traffic elsewhere may appear under a different country.",
      },
    ],
    faqs: [
      { q: "Can I See Countries For A Whole Campaign?", a: "Yes. Countries are reported per link and per campaign." },
      { q: "Do Profile Pages Show Countries?", a: "Yes. Profile analytics include countries, devices and browsers along with visits and clicks." },
      { q: "Does The Workspace Timezone Affect Country Data?", a: "The timezone affects how days and report periods are grouped, not which country a click is attributed to. Set it to match where your team reviews reports." },
    ],
  },
  "analytics/click-heatmap": {
    sections: [
      {
        heading: "Month-Wise Or Time-Wise: Which View To Use",
        body: [
          "The clicks heatmap on each link's details switches between a month-wise view and a time-wise view, and each answers a different planning question. The month-wise view shows which parts of the year a link was busiest, which helps with seasonal planning: when to bring back an offer, or when to refresh a profile link before demand rises. The time-wise view shows the hours when clicks cluster, which helps with the more immediate question of when to post, send or announce.",
          "Use the month-wise view when the link has been live for long enough to cover several months, such as a link printed on packaging or placed in an email signature. Use the time-wise view for anything you share repeatedly, such as weekly social posts, because the pattern of hours becomes clearer with each share.",
        ],
        bullets: [
          "Month-wise: seasonal demand, renewal timing, annual planning",
          "Time-wise: posting times, send times, staffing for enquiries",
          "Either view: spotting gaps where a reminder might help",
        ],
      },
      {
        heading: "Worked Example: Choosing A Send Time",
        body: [
          "For example, a local theatre could share a ticket link every Thursday for a month. Looking at the time-wise heatmap afterwards, it might see that clicks gather in the early evening rather than in the morning when the posts went out. The next month, it could move the posts to late afternoon and compare the heatmap again to see whether the shift helped.",
          "The key is to change one thing at a time. If the theatre changed both the posting time and the wording in the same week, it would be hard to say which change made the difference.",
        ],
        steps: [
          { title: "Share At Your Usual Time For A Few Weeks", body: "Build up enough activity for the pattern to be visible." },
          { title: "Read The Time-Wise Heatmap", body: "Note the hours with the most clicks." },
          { title: "Move One Variable", body: "Change only the time of posting for the next period." },
          { title: "Compare Like With Like", body: "Use period comparison to check the result over spans of equal length." },
        ],
      },
    ],
    faqs: [
      { q: "Which Timezone Does The Heatmap Use?", a: "Dates and report periods follow the workspace timezone setting, so set it to the timezone your team plans in before reading hourly patterns." },
      { q: "How Much Data Does A Heatmap Need To Be Useful?", a: "There is no fixed rule, but a pattern built from several separate shares or weeks of activity is far more reliable than one built from a single burst. Treat early heatmaps as a hint rather than a conclusion." },
      { q: "Can I Use The Heatmap For A QR Code?", a: "Yes. QR scans are recorded as clicks on the short link, so the heatmap shows when people scan, which is useful for printed material in shops or at events." },
    ],
  },
  "analytics/performance-trends": {
    sections: [
      {
        heading: "Choosing The Right Trend Granularity",
        body: [
          "The Overview Performance chart can show daily, weekly, monthly and yearly trends, and choosing the right one prevents misreadings. Daily views are best during launches and short campaigns, when each day carries meaning. Weekly views smooth out the natural difference between weekdays and weekends, which makes them the best default for ongoing activity. Monthly and yearly views are for planning and for answering whether your links overall are attracting more attention than before.",
          "A common mistake is reading a daily chart for a long-running link and worrying about every dip. Weekend lows and quiet bank holidays are normal for many audiences. Switching to the weekly view usually shows whether the underlying trend is rising, steady or falling.",
        ],
        bullets: [
          "Daily: launches, events and time-limited offers",
          "Weekly: routine monitoring of always-on links",
          "Monthly: quarterly reviews and channel planning",
          "Yearly: long-term growth and seasonality",
        ],
      },
      {
        heading: "Turning A Trend Into An Action",
        body: [
          "For example, a property agent could notice in the monthly view that clicks on its listings link rise each spring and fall in late summer. That is a cue to refresh the link's destination with new listings before the spring rise, and to plan fewer paid promotions in the quieter months. Because the destination can be changed without changing the shared link, any printed boards and QR codes keep working throughout.",
        ],
        steps: [
          { title: "Pick The View That Matches Your Question", body: "Short-term questions need daily data; planning needs monthly or yearly." },
          { title: "Compare With A Previous Span", body: "Use the comparison with the previous period or the same months last year." },
          { title: "Write Down One Action", body: "Turn each clear trend into a single change you can make." },
          { title: "Check Again Next Period", body: "See whether the change moved the trend." },
        ],
      },
    ],
    faqs: [
      { q: "Can I See Trends For One Campaign Rather Than Everything?", a: "Analytics are available per link and per campaign, so you can read trends for a single campaign as well as across your links." },
      { q: "Why Does My Weekly Trend Look Different From My Daily One?", a: "Weekly totals add each day together, so short spikes and dips are smoothed out. Both are correct; they simply answer different questions." },
      { q: "Will Changing A Destination Break My Trend Line?", a: "No. The short link stays the same when you change its destination, so its clicks continue on the same line. Note the date of the change so you can read the trend in context." },
    ],
  },
  "analytics/period-comparison": {
    sections: [
      {
        heading: "Previous Span Or Same Months Last Year",
        body: [
          "PRL.gg lets you compare a period with the span before it or with the same months last year, and the choice changes what the comparison means. Comparing with the previous span tells you about momentum: is this month busier than last month? Comparing with the same months last year tells you about genuine growth once seasonal effects are removed: is this December busier than last December?",
          "For example, a garden centre comparing April with March would almost certainly see a rise, because spring is its busy season. That rise says little about whether the business is doing better. Comparing April with the previous April gives a fairer answer, because both months share the same seasonal pull.",
        ],
        bullets: [
          "Use the previous span to judge the effect of a recent change",
          "Use the same months last year for seasonal businesses",
          "Keep both periods the same length so the comparison is fair",
        ],
      },
      {
        heading: "Mistakes That Make Comparisons Misleading",
        body: [
          "Comparisons are only as fair as the periods chosen. Several mistakes are easy to make and worth checking for before sharing results with colleagues.",
        ],
        steps: [
          { title: "Check The Set Of Links", body: "If many new links were created in the second period, a rise may simply reflect more links rather than better performance." },
          { title: "Check The Scope Switch", body: "Make sure Mine / Workspace is set the same way for both readings." },
          { title: "Account For One-Off Events", body: "A press mention or a holiday can distort one period; note it alongside the figures." },
          { title: "Check Link Status", body: "Links that expired or were disabled during a period will naturally lower its total." },
        ],
      },
    ],
    faqs: [
      { q: "Can I Compare Custom Date Ranges?", a: "Yes. The Overview Performance chart supports any custom date range, compared with the previous span or with the same months last year." },
      { q: "What If I Have Less Than A Year Of Data?", a: "Compare with the previous span instead. The same months last year comparison becomes useful once your links have been active for a full year." },
      { q: "Is A Percentage Change Or The Raw Number More Useful?", a: "Both together. A large percentage rise from a very small number can look impressive while meaning little, so quote the underlying figures alongside any percentage." },
      { q: "Does The Workspace Timezone Affect Comparisons?", a: "Yes. The workspace timezone decides where each day begins and ends, so keep it consistent when comparing periods." },
    ],
  },
  "analytics/custom-date-ranges": {
    sections: [
      {
        heading: "When A Custom Range Is The Right Choice",
        body: [
          "Preset windows of 7, 30 or 90 days are convenient for routine checks, but many real questions do not fit neatly into them. A campaign that ran for eleven days, a school term, a financial quarter or the fortnight around a trade show all deserve their own range. Matching the date range exactly to the activity you are reviewing removes quiet days that would otherwise dilute the result, and stops unrelated activity from being counted.",
          "For example, a charity running a two-week appeal could set a custom range from the first email to the closing date. The report then reflects the appeal alone, and comparing it with the previous span shows how much additional attention the appeal brought compared with an ordinary fortnight.",
        ],
        bullets: [
          "Campaign start and end dates",
          "Event weeks, terms or seasons",
          "Financial months or quarters used in your own reporting",
          "The days either side of a press mention or announcement",
        ],
      },
      {
        heading: "Setting Up A Range Your Team Can Repeat",
        body: [
          "Ranges are most valuable when they are consistent. If each person on a team picks slightly different dates for the same campaign, the numbers will not match in meetings. Agree the boundaries in advance and write them in the campaign notes.",
        ],
        steps: [
          { title: "Confirm The Workspace Timezone", body: "Days start and end according to the workspace timezone, so check it before choosing dates." },
          { title: "Use The Campaign's Real Dates", body: "Start on the day the first link was shared and end when the offer closed." },
          { title: "Record The Range", body: "Write it down so colleagues can reproduce the same view." },
          { title: "Compare Fairly", body: "Choose the previous span or the same months last year for context." },
        ],
      },
    ],
    faqs: [
      { q: "Can A Custom Range Include Today?", a: "Yes. Because click counts update on their own as clicks arrive, a range that ends today reflects the latest activity." },
      { q: "Do Expiry Dates Interact With Date Ranges?", a: "They are separate. An expiry date disables a link after it passes, while a date range only changes what you are viewing. A range that extends beyond an expiry date will simply show no further clicks after it." },
      { q: "Should I Use A Custom Range For Routine Weekly Checks?", a: "Usually not. The 7-day window is quicker and consistent. Keep custom ranges for questions tied to specific events or reporting periods." },
    ],
  },
  "analytics/campaign-analytics": {
    sections: [
      {
        heading: "Worked Example: One Campaign, Many Channels",
        body: [
          "For example, a fitness studio launching a January membership offer could create a campaign called January Offer with links for Instagram, Facebook, the email list, a WhatsApp group and a window poster with a QR code. The campaign view shows one combined number for the whole offer, which is what the owner wants to know first. Opening the campaign then shows each link's own clicks, so the owner can see which channel did the most work.",
          "If the studio later realises a link created separately also belongs to the offer, it can add existing links to the campaign without leaving it, with a review step before anything changes. Moving links between campaigns lets the studio keep, set or remove the utm_campaign label, so tagged URLs can stay consistent with the grouping.",
        ],
        steps: [
          { title: "Create The Campaign First", body: "Give it a clear name that colleagues will recognise." },
          { title: "Create A Link For Each Channel", body: "Use a separate slug for every place the offer appears." },
          { title: "Set A Default Coupon If Relevant", body: "Campaigns can carry a default coupon code for crediting." },
          { title: "Review The Total And Each Line", body: "Read the combined figure first, then compare channels." },
        ],
      },
      {
        heading: "Tidying Up After A Campaign Ends",
        body: [
          "Once a campaign is over, archive it to hide it from everyday views while keeping its history. If you delete a campaign permanently, its links remain and become No campaign, so nothing that was shared stops working. Before archiving, take a moment to record what you learned: the strongest channel, the busiest days and anything you would change next time.",
        ],
        bullets: [
          "Archive rather than delete if you may want to compare next year",
          "Set expiry dates on time-limited links so they stop on schedule",
          "Note the campaign's date range for future comparisons",
        ],
      },
    ],
    faqs: [
      { q: "Does Deleting A Campaign Delete Its Links?", a: "No. When a campaign is deleted permanently, its links stay and become No campaign." },
      { q: "Can I See Top Referrers And Coupons For A Campaign?", a: "Dashboard, Analytics and reports show top referrers, affiliates and coupons for credited links, which includes links in your campaigns." },
      { q: "Can One Link Belong To Two Campaigns?", a: "Campaigns are designed to group links so each effort reads as one number. If the same destination serves two campaigns, give each campaign its own slug so both report cleanly." },
    ],
  },
  "analytics/qr-scan-tracking": {
    sections: [
      {
        heading: "Worked Example: Comparing Printed Placements",
        body: [
          "For example, a farm shop could print QR codes on a roadside sign, on its paper bags and on a leaflet left at the local library. If all three use the same short link, the shop knows how many scans happened in total but not which placement earned them. Giving each placement its own slug, such as PRL.gg/farm-sign, PRL.gg/farm-bag and PRL.gg/farm-leaflet, each with its own QR code, turns three anonymous scans into three comparable lines.",
          "A month later, the shop might find that bag scans arrive steadily on weekends while leaflet scans are rare. That is a reason to keep printing the bag code and to reconsider the leaflet, rather than reprinting everything in the same way.",
        ],
        steps: [
          { title: "Create One Link Per Printed Placement", body: "Each placement gets its own slug and its own QR code." },
          { title: "Download The Format You Need", body: "PNG, SVG and a branded frame are offered; QR colours can be set." },
          { title: "Test A Printed Proof", body: "Scan the printed code with a phone before the full run." },
          { title: "Group The Links In A Campaign", body: "Read the total for all print, then compare each placement." },
        ],
      },
      {
        heading: "Keeping Printed Codes Useful For Longer",
        body: [
          "Because a PRL.gg QR code encodes the short link rather than the final destination, you can change where the link goes without reprinting. That makes printed material far more durable: a menu code can point to the spring menu and later to the summer menu, and the scans continue on the same analytics line. Note the date of each destination change so the timeline is easy to interpret.",
        ],
        bullets: [
          "Change the destination instead of reprinting",
          "Avoid setting an expiry on codes printed for long-term use",
          "Use an expiry or click limit only where the printed offer genuinely ends",
          "Check the Links list filter for QR codes to see which links have one made",
        ],
      },
    ],
    faqs: [
      { q: "Do QR Scans Look Different From Clicks In Reports?", a: "QR scans open the short link, so they appear in analytics like any other source and are counted in the same way as clicks." },
      { q: "Can I Filter My Links To Those With QR Codes?", a: "Yes. The Links list can be filtered by QR code and shows whether each link's QR code has been made." },
      { q: "Will Changing The Destination Break A Printed QR Code?", a: "No. The code encodes the short link, so changing the destination updates where every printed code goes, with no reprint." },
      { q: "Are The QR Designs Checked Before I Download Them?", a: "Yes. QR designs are scan-tested before being offered. It is still sensible to scan a printed proof, because paper, size and lighting all affect real-world scanning." },
    ],
  },
  "analytics/real-time-click-counts": {
    sections: [
      {
        heading: "When Live Counts Help Most",
        body: [
          "Click counts in PRL.gg update on their own as clicks arrive, without refreshing. That is most useful in the first minutes and hours after a link goes out, when you want reassurance that it works and a sense of how it is landing. It also helps during live moments such as a webinar, a store opening or a talk where a QR code is shown on a slide.",
          "For example, a speaker at a conference could display PRL.gg/talk-slides on the final slide and glance at the count during questions. A steady rise confirms the code is scannable from the back of the room; no movement at all suggests checking the projected size or lighting.",
        ],
        bullets: [
          "Launch moments: confirm the link resolves and is being used",
          "Live events: check that a projected or printed QR code scans",
          "Email sends: see the first wave of opens arrive",
          "Social posts: gauge early interest before deciding whether to boost",
        ],
      },
      {
        heading: "A Short Launch-Day Routine",
        body: [
          "Live counts are reassuring, but early numbers are rarely the final word. Use them to catch problems quickly, and leave judgements about performance for your planned review.",
        ],
        steps: [
          { title: "Open The Link Yourself First", body: "Confirm the destination loads and the link is Active." },
          { title: "Share The Link", body: "Post, send or display it as planned." },
          { title: "Watch The First Clicks Arrive", body: "If nothing appears after a reasonable time, check the link in each channel." },
          { title: "Step Away", body: "Return at your scheduled review to read the full picture." },
        ],
        note: "Early activity is often dominated by your most engaged followers. Judge performance once the link has had time to reach its wider audience.",
      },
    ],
    faqs: [
      { q: "Do I Need To Refresh The Page To See New Clicks?", a: "No. Click counts update on their own as clicks arrive." },
      { q: "Is There A Daily Summary If I Do Not Want To Watch Live?", a: "Yes. One daily notification summarises clicks across your links and names the busiest, and the Notifications page lists each link's people and clicks." },
      { q: "Will My Own Test Clicks Be Counted?", a: "Opening the link yourself is a genuine open, so it may be counted. For an important campaign, test once and keep it in mind when reading very small early totals." },
    ],
  },
  "analytics/protected-link-analytics": {
    sections: [
      {
        heading: "What Protection Changes, And What It Does Not",
        body: [
          "Password-protected links still record analytics, so adding protection does not mean giving up visibility. That matters for links you share with a specific group, such as clients, members or staff, where you want to know whether the material was opened without making it public. The same reports apply: clicks, unique visitors, timeline, sources, referrers, devices, browsers and countries.",
          "For example, an architect could send a password-protected link to a client proposal. The analytics show whether the proposal was opened, when and on what kind of device, which helps decide when to follow up. If the password needs to change, it can be changed or removed at any time without changing the link that was shared.",
        ],
        bullets: [
          "Password protection: visitors enter a password before the redirect resolves",
          "Country rules: allow or block visitors by country",
          "Click limits: disable a link after a set number of clicks, including one-time links",
          "Expiry: disable a link automatically after a date and time",
        ],
      },
      {
        heading: "Reading Protected Link Reports Carefully",
        body: [
          "With protected links, small numbers are normal and each click can carry meaning. A handful of clicks from the expected country and device type is usually the intended audience. Unexpected countries or a sudden rise may suggest the link and password were passed on, which is worth reviewing.",
        ],
        steps: [
          { title: "Check The Expected Audience Size", body: "Compare unique visitors with the number of people you shared it with." },
          { title: "Review Countries And Devices", body: "Confirm they fit the people you expected." },
          { title: "Act If Something Looks Wrong", body: "Change the password, add a country rule or disable the link instantly." },
          { title: "Check Link History", body: "See who changed the link's settings and when." },
        ],
      },
    ],
    faqs: [
      { q: "How Strong Is A Link Password?", a: "PRL.gg does not publish technical details about how link passwords are stored, so we do not make claims about them. Treat a link password as a way to limit casual access, and rely on your destination's own sign-in for highly sensitive material." },
      { q: "Can I See Whether A One-Time Link Was Used?", a: "Yes. A link with a click limit records its clicks like any other, and its status changes once the limit disables it." },
      { q: "Do Protected Links Appear In Campaign Totals?", a: "Yes. They are ordinary PRL.gg links with protection added, so they report per link and per campaign." },
    ],
  },
  "analytics/referrer-affiliate-reporting": {
    sections: [
      {
        heading: "Worked Example: Crediting Partners Fairly",
        body: [
          "For example, a skincare brand working with five local beauty salons could credit each salon as a referrer. Each salon gets its own link, tagged with utm_referral, and the brand can see each person's links and clicks in the Referrers tab of the UTM library. If the brand also runs an affiliate scheme with a few online reviewers, those links can be tagged with utm_affiliate and appear under Affiliates.",
          "When the month ends, the dashboard, Analytics and reports show top referrers, affiliates and coupons, so the brand can thank its most active partners and see which relationships might benefit from more support. Agreements about commission or rewards remain the brand's own business; PRL.gg provides the click evidence.",
        ],
        steps: [
          { title: "Add Your Partners", body: "Add referrers and affiliates in the UTM library, one by one or by bulk import." },
          { title: "Create A Credited Link For Each", body: "Tag each link with the right partner so it reports separately." },
          { title: "Add Coupon Codes Where Used", body: "Tag links with utm_coupon_code, or set a default coupon on a campaign." },
          { title: "Review Top Partners Regularly", body: "Use the dashboard and reports to see who is sending the most visitors." },
        ],
      },
      {
        heading: "Avoiding Disputes Over Credit",
        body: [
          "Most disagreements with partners come from unclear rules rather than wrong numbers. Agree in advance what counts, which date range applies and where the figures will come from. Sharing the same view each time builds trust.",
        ],
        bullets: [
          "Give every partner their own link rather than a shared one",
          "Agree the reporting period before the scheme starts",
          "Explain that clicks are not the same as purchases",
          "Use the Credited to and Coupon columns in the Links list to check each link's tagging",
        ],
      },
    ],
    faqs: [
      { q: "Does PRL.gg Calculate Commission?", a: "No. PRL.gg reports clicks and visitors for credited links. Commission, rewards and payments are handled in your own systems." },
      { q: "Can I Import A List Of Referrers?", a: "Yes. The UTM library has Referrers and Affiliates tabs where you can add people individually or bulk import them." },
      { q: "Can A Campaign Have A Coupon Code By Default?", a: "Yes. Campaigns can carry a default coupon code." },
    ],
  },
  "analytics/traffic-attribution": {
    sections: [
      {
        heading: "Three Layers Of Attribution",
        body: [
          "Attribution with short links works best when you combine three layers. The first is the slug: a separate link for each channel gives you a clean line in PRL.gg's reports, regardless of what the visitor's browser reports. The second is UTM tagging: utm_source, utm_medium and utm_campaign travel with the visitor to your site, so your own website reporting can attribute the visit too. The third is crediting: utm_referral, utm_affiliate and utm_coupon_code connect clicks to the people or codes responsible.",
          "Each layer covers a weakness of the others. Referrer data can be missing from apps; UTM tags can be stripped if someone copies only part of a URL; slugs alone do not tell your website anything. Together they give a dependable picture.",
        ],
        bullets: [
          "Slug per channel: dependable separation inside PRL.gg",
          "UTM tags: attribution carried into your website reporting",
          "Crediting tags: connection to partners and coupons",
          "Referrer data: a check on where clicks really came from",
        ],
      },
      {
        heading: "Worked Example: A Newsletter That Travelled",
        body: [
          "For example, a software trainer could send PRL.gg/course-mail to subscribers, tagged with utm_source=newsletter. A few days later, PRL.gg raises an issue because clicks are mostly coming from a professional network rather than the newsletter: a subscriber has shared the link publicly. The trainer can choose Create a link for that network to get a dedicated link for future posts there, or mark the mismatch as expected.",
        ],
        steps: [
          { title: "Plan The Channels", body: "List every place the link will be shared." },
          { title: "Create Tagged Links Per Channel", body: "Use the UTM Tracking step and Source check to keep tags consistent." },
          { title: "Monitor The Issues Page", body: "Watch for clicks arriving mostly from an unexpected site." },
          { title: "Reconcile With Your Website Reporting", body: "Use UTM tags to follow visits beyond the click." },
        ],
      },
    ],
    faqs: [
      { q: "Does PRL.gg Attribute Purchases To Channels?", a: "No. PRL.gg attributes clicks and visitors. Because UTM tags reach your site, your own website or shop reporting can attribute purchases to the same channels." },
      { q: "What Is Source Check?", a: "If the chosen Source does not match the URL, for example utm_source=whatsapp with Facebook chosen, PRL.gg warns before saving and offers one-click fixes or Keep as it is." },
      { q: "Is First-Click Or Last-Click Attribution Used?", a: "Those models belong to website and advertising analytics. PRL.gg reports each click on the link that was opened, so attribution models should be applied in your own reporting tools." },
    ],
  },
  "analytics/reading-link-reports": {
    sections: [
      {
        heading: "A Fifteen-Minute Weekly Review",
        body: [
          "A link report is easiest to read with a fixed routine. Instead of opening every chart, work from the general to the specific and stop when you have answered the question you started with. Most small teams can complete this review in about fifteen minutes, and the habit matters more than any single reading.",
        ],
        steps: [
          { title: "Start With At A Glance", body: "On the Links list, note links, clicks, visitors, the top link, links with no clicks yet and links ending soon for the last 7 days." },
          { title: "Check The Trend", body: "Open the Overview Performance chart and compare with the previous span." },
          { title: "Open The Top Link", body: "Look at its sources, referrers and countries to see why it led." },
          { title: "Look At The Quiet Links", body: "Decide whether each link with no clicks needs promoting, fixing or retiring." },
          { title: "Clear The Issues Page", body: "Respond to any source mismatches or health warnings." },
          { title: "Write One Sentence", body: "Summarise what you learned and one action for the coming week." },
        ],
      },
      {
        heading: "Worked Example: Explaining A Quiet Week",
        body: [
          "For example, a bookshop owner could see that clicks fell compared with the previous week. Rather than assuming interest has dropped, the review would check the obvious causes first. Perhaps an event link expired as planned, or the newsletter was not sent that week. The timeline confirms when the drop began, the links list shows which links stopped receiving clicks, and Link History reveals whether anything was changed.",
          "Only after those checks would the owner conclude that interest has genuinely fallen, and even then, comparing with the same weeks last year might show the dip is seasonal.",
        ],
        bullets: [
          "Expired or disabled links lower totals by design",
          "A missed send or post explains many quiet weeks",
          "Seasonal dips are best checked against the same months last year",
        ],
      },
    ],
    faqs: [
      { q: "Should I Review My Own Links Or The Whole Workspace?", a: "Use the Mine / Workspace switch to match your role. Individuals usually review their own links; managers and owners often review the workspace." },
      { q: "Can I Export What I See?", a: "More than 50 links can be downloaded as a ready Bulk Upload file from the Links list, and the Logs page supports export. For sharing figures, many teams note the key numbers in their own weekly update." },
      { q: "How Do I Know If A Link Has A Problem Rather Than Low Interest?", a: "Check its status, the Issues page and link health, which PRL.gg scans as working, broken or with warnings. A broken destination needs fixing before any promotion." },
    ],
  },
  "analytics/link-performance-comparison": {
    sections: [
      {
        heading: "Making Comparisons Fair",
        body: [
          "Comparing two links is only meaningful when they had a similar chance to perform. A link that has been live for three months will almost always have more clicks than one created last week. A link shared to a large audience will beat one shared to a small group. Before declaring a winner, make sure the comparison accounts for time, audience and effort.",
          "For example, a recruitment agency could test two versions of a job post on the same day, each with its own slug, PRL.gg/role-a and PRL.gg/role-b, posted to similar audiences. Because both links started together and reached comparable groups, the difference in unique visitors says something real about the wording.",
        ],
        bullets: [
          "Same date range for both links",
          "Similar audiences and channels",
          "Unique visitors as well as clicks",
          "One difference between the two links at a time",
        ],
      },
      {
        heading: "Using The Links List To Compare Quickly",
        body: [
          "The Links list is the quickest place to compare. The Unique visitors column sits next to Clicks and can be sorted and filtered, and filters by person, date and QR code narrow the list to a comparable set.",
        ],
        steps: [
          { title: "Filter To Comparable Links", body: "Use date, person or QR code filters to narrow the set." },
          { title: "Sort By Unique Visitors", body: "See which links reached the most people." },
          { title: "Check Clicks Alongside", body: "Note where repeat opens push clicks far above visitors." },
          { title: "Open The Leaders And Laggards", body: "Look at sources and timing to understand the difference." },
        ],
        note: "A difference of a few clicks between small links is usually noise. Look for consistent gaps across repeated tests before changing your approach.",
      },
    ],
    faqs: [
      { q: "Can I Compare Links Created By Different Team Members?", a: "Yes. The Links list can be filtered by person and shows who created and last edited each link. Team activity also shows clicks on each person's links." },
      { q: "Should I Compare A QR Link With A Social Link?", a: "You can, but remember they reach people in different situations. Comparisons are most useful between links in similar channels." },
      { q: "What If Two Links Point To The Same Destination?", a: "That is a strength. Many slugs can point to the same destination, so each channel reports separately and the comparison is direct." },
    ],
  },
  "analytics/links-with-no-clicks": {
    sections: [
      {
        heading: "Four Reasons A Link Has No Clicks",
        body: [
          "The At a glance row on the Links list shows links with no clicks yet, which is a helpful prompt rather than a judgement. A link without clicks usually falls into one of four groups, and each calls for a different response. Working through them in order saves time.",
        ],
        bullets: [
          "Not shared yet: the link was created in advance and is waiting for its moment",
          "Shared somewhere unseen: the placement was buried, removed or not published",
          "Not working: the link is disabled, expired, protected without the password being shared, or the destination is broken",
          "No longer needed: a test or duplicate that can be tidied away",
        ],
      },
      {
        heading: "Worked Example: A Monthly Tidy",
        body: [
          "For example, a marketing assistant at a cookery school could set aside time each month to review links with no clicks over the last 30 days. Two turn out to be links prepared for a course that starts next month, so they stay. One was placed in a website footer that was later redesigned and no longer includes it, so the assistant asks for it to be restored. Another is a duplicate created by mistake, which is disabled to keep the list tidy.",
          "The review takes a few minutes but prevents a common problem: important links quietly failing while everyone assumes they are working.",
        ],
        steps: [
          { title: "Open At A Glance", body: "Choose 30 days and open the links with no clicks yet." },
          { title: "Check Each Link's Status", body: "Active, Expired, Protected or Disabled explains many quiet links." },
          { title: "Confirm Where It Was Shared", body: "Visit the placement and check the link is still there." },
          { title: "Decide And Act", body: "Promote, fix, schedule or disable each link." },
        ],
      },
    ],
    faqs: [
      { q: "Does PRL.gg Check Whether A Destination Is Broken?", a: "Yes. PRL.gg scans links for health and marks them as working, broken or with warnings." },
      { q: "Should I Delete Links With No Clicks?", a: "Not automatically. Some are prepared in advance. Disabling a link switches it off instantly while keeping its history, which is usually safer than removing it." },
      { q: "What About Links Ending Soon?", a: "The At a glance row also shows links ending soon, so you can extend or reactivate any that are still needed without reissuing them." },
    ],
  },
  "analytics/sources-report": {
    sections: [
      {
        heading: "How The Sources Report Is Built",
        body: [
          "The sources report brings together the places your clicks came from, and it is only as tidy as the labels you use. If one person tags links with Instagram, another with instagram and a third with IG, the report will show three sources for what is really one channel. Saved places in the UTM library solve most of this by giving everyone the same list of sources, each with its usual medium, spots and terms.",
          "For example, a regional tourism board with several staff creating links could import its approved list of sources from a spreadsheet into the UTM library. From then on, choosing a place applies consistent tags, and the sources report groups clicks cleanly by channel.",
        ],
        steps: [
          { title: "Agree A Source List", body: "Decide the names you will use for each channel." },
          { title: "Save Them As Places", body: "Add them to the UTM library, or import from Excel or CSV." },
          { title: "Create Links From Places", body: "Pick places when creating links so tags stay consistent." },
          { title: "Let Source Check Catch Mistakes", body: "PRL.gg warns when a chosen Source does not match the URL." },
        ],
      },
      {
        heading: "Questions The Sources Report Answers",
        body: [
          "Read the report with a specific question in mind. It is excellent for comparing channels within the same period, and for checking whether a new channel is earning its place. It is less suitable for judging what visitors did after arriving, which belongs to your website reporting.",
        ],
        bullets: [
          "Which channel brought the most visitors this month",
          "Whether a newly tried channel is contributing",
          "How print and QR compare with digital channels",
          "Whether clicks come from where links were tagged to go",
        ],
      },
    ],
    faqs: [
      { q: "How Do I Merge Sources That Were Labelled Differently?", a: "Prevent it going forward by using saved places from the UTM library. For past links, editing a whole group of links at once from the Links list can bring shared details into line." },
      { q: "Can Bulk Uploads Use My Saved Sources?", a: "Bulk uploads can generate links with UTM sets in one pass. Rows whose Source does not match their URL are created as warnings and listed in Download Errors and Warnings." },
      { q: "Is The Sources Report Available Per Campaign?", a: "Yes. Traffic sources are reported per link and per campaign." },
    ],
  },
  "analytics/what-link-analytics-cannot-tell-you": {
    sections: [
      {
        heading: "Filling The Gaps With Other Tools",
        body: [
          "Knowing the limits of link analytics is what makes them trustworthy. PRL.gg records what happens at the link: the click, the visitor, the source, the device, the browser, the country and the time. Everything after the visitor arrives at your destination belongs to other tools. That includes how long they stayed, which pages they read, whether they bought something and whether they came back later without the link.",
          "For example, an online shop could see that its email link produced many unique visitors while its social link produced fewer. Only the shop's own reporting can say whether the email visitors bought more. Because UTM tags travel with the visitor, that reporting can attribute purchases to the same channels PRL.gg reports on, joining the two views together.",
        ],
        bullets: [
          "Time on page and pages viewed: your website analytics",
          "Purchases and revenue: your shop or payment reports",
          "Sign-ups and leads: your form or customer database",
          "Individual identities: not provided by link analytics",
        ],
      },
      {
        heading: "Writing Honest Reports",
        body: [
          "When sharing link analytics with colleagues or clients, it helps to state the limits plainly. A sentence such as \"these figures show clicks and visitors from our short links; sales are reported separately\" prevents numbers from being stretched beyond what they mean.",
        ],
        steps: [
          { title: "Name The Measure", body: "Say whether you mean clicks or unique visitors." },
          { title: "State The Period", body: "Give the date range and timezone used." },
          { title: "Separate Outcomes", body: "Report sales or sign-ups from the tool that measures them." },
          { title: "Note Known Gaps", body: "Mention missing referrers or channels that share a link." },
        ],
      },
    ],
    faqs: [
      { q: "Can PRL.gg Tell Me Who Clicked My Link?", a: "Link analytics report activity such as clicks, unique visitors, devices, browsers and countries. They are not a list of named individuals." },
      { q: "Does PRL.gg Connect To My Website Analytics Automatically?", a: "No direct integration is documented. The link is that UTM tags carry campaign information to your site, where your own analytics can read them." },
      { q: "Will An API Let Me Pull Link Data Into Other Tools?", a: "PRL.gg is designed with future API integrations in mind, but no public API is available today. Reports are read within PRL.gg." },
    ],
  },
  "product/utm-tracking": {
    sections: [
      {
        heading: "Setting Up UTM Tracking Step By Step",
        body: [
          "UTM tracking in PRL.gg is part of link creation rather than a separate task. Create link runs in steps: Link, UTM Tracking, Security, Scheduling and Review, and every UTM tag is shown as the link is built. That means the tagged URL is visible and checkable before anything is shared.",
        ],
        steps: [
          { title: "Link", body: "Paste the destination and choose a slug. Test destination checks the page and shows its name." },
          { title: "UTM Tracking", body: "Choose one link, or a link for each place, and fill in source, medium, campaign, term and content as needed." },
          { title: "Security", body: "Add a password, country rules or a click limit if the link needs protecting." },
          { title: "Scheduling", body: "Set an expiry date and time if the offer ends." },
          { title: "Review", body: "Check every tag and setting before creating the link." },
        ],
      },
      {
        heading: "Worked Example: One Event, Five Places",
        body: [
          "For example, a community arts festival could promote its programme on Instagram, Facebook, an email newsletter, a partner venue's website and a printed poster. On the UTM Tracking step, the organiser switches to a link for each place and picks the five places from the UTM library. PRL.gg creates five tagged links, each with its own slug and QR code, all leading to the same programme page.",
          "The festival's own website analytics can now attribute visits by utm_source and utm_campaign, while PRL.gg's reports show clicks and visitors for each place. If someone tags the poster link with the wrong source, Source check warns before saving.",
        ],
        bullets: [
          "Consistent sources from saved places",
          "A separate slug for every place",
          "Tags visible at every step",
          "Mistakes flagged before saving",
        ],
      },
    ],
    faqs: [
      { q: "Can I Add UTM Tags To Many Links At Once?", a: "Yes. You can pick places, add custom places one by one or in bulk, or import from a file. Bulk uploads from CSV or Excel can also generate UTM sets in one pass." },
      { q: "Can I Credit Referrers And Coupons With UTM Tags?", a: "Yes. PRL.gg supports utm_referral, utm_affiliate and utm_coupon_code for crediting referrers, affiliates and coupons." },
      { q: "Do I Need UTM Tags If I Already Use A Slug Per Channel?", a: "Slugs separate channels inside PRL.gg. UTM tags carry that information to your website's own analytics. Using both gives you consistent figures in each place." },
    ],
  },
  "tools/utm-builder": {
    sections: [
      {
        heading: "How To Use The Builder Well",
        body: [
          "The UTM builder on the website shows the tagged URL building live as you type, which makes it a good way to learn how parameters fit together and to check a URL before sharing it. The output is a long URL; to share it cleanly, shorten it in PRL.gg, where the same tags can be added on the UTM Tracking step and stored with the link.",
        ],
        steps: [
          { title: "Start With The Destination", body: "Paste the exact page you want visitors to reach." },
          { title: "Add Source, Medium And Campaign", body: "These three cover most reporting needs." },
          { title: "Add Term Or Content Only When Useful", body: "Use them to separate keywords or creative versions." },
          { title: "Check The Result", body: "Read the full URL and open it once to confirm the page loads." },
          { title: "Shorten And Share", body: "Create a PRL.gg link so the tagged URL is hidden behind a readable slug." },
        ],
      },
      {
        heading: "Common Mistakes The Builder Helps Avoid",
        body: [
          "For example, a marketing assistant building links by hand might type utm_source=Facebook on one link and utm_source=facebook on another, or leave a space in a campaign name. Seeing the URL build live makes those differences visible. Within PRL.gg, Source check adds another layer by warning when the chosen Source does not match the URL.",
        ],
        bullets: [
          "Mixed capitals that split one source into two",
          "Spaces and special characters in values",
          "Using medium for the platform name instead of the channel type",
          "Forgetting the campaign value, which makes grouping difficult later",
          "Sharing the long tagged URL where a short link would be clearer",
        ],
      },
    ],
    faqs: [
      { q: "Does The Builder Save My Links?", a: "The website builder shows the tagged URL. To keep tags with a link, track clicks and reuse places, create the link in PRL.gg, where saved places in the UTM library store each source's usual settings." },
      { q: "Can I Build Tags For Several Channels At Once?", a: "Within PRL.gg, yes. On the UTM Tracking step you can switch to a link for each place and create tagged links for several sources together." },
      { q: "Which Parameters Are Required?", a: "None are enforced by the standard, but source, medium and campaign are the usual minimum for meaningful reports. Term and content are optional." },
    ],
  },
  "utm/what-are-utm-parameters": {
    sections: [
      {
        heading: "A Worked Example In Plain Terms",
        body: [
          "For example, imagine a dental practice sending a reminder about check-ups in its monthly email. The link might lead to the booking page with utm_source=newsletter, utm_medium=email and utm_campaign=checkup-reminder added. When a patient clicks, the practice's website analytics read those tags and record the visit as coming from the newsletter, by email, for the check-up reminder.",
          "Without the tags, that visit might appear as direct traffic, because many email clients do not tell the website where the visitor came from. The tags supply the context that would otherwise be lost.",
        ],
        bullets: [
          "utm_source: where the visitor came from, such as newsletter or instagram",
          "utm_medium: the type of channel, such as email, social or print",
          "utm_campaign: the effort the link belongs to",
          "utm_term: often a keyword or audience detail",
          "utm_content: which version or placement was clicked",
        ],
      },
      {
        heading: "How UTM Parameters Work With PRL.gg",
        body: [
          "UTM tags make URLs long and awkward. PRL.gg lets you build and manage all five parameters on any link and then share a short, readable slug in their place. The tags travel with the visitor to the destination, while PRL.gg's own analytics report clicks, visitors and sources for the short link.",
        ],
        steps: [
          { title: "Choose A Destination", body: "Start link creation and paste the page address." },
          { title: "Add Tags On The UTM Tracking Step", body: "Every tag is shown as the link is built." },
          { title: "Share The Short Link", body: "Visitors arrive at the tagged URL without seeing it in your post." },
          { title: "Read Both Reports", body: "Use PRL.gg for click data and your website analytics for what happens next." },
        ],
      },
    ],
    faqs: [
      { q: "Are UTM Parameters Visible To Visitors?", a: "They appear in the address bar after arrival. Sharing a short link keeps them out of your posts and messages." },
      { q: "Do UTM Parameters Affect How My Page Works?", a: "Generally no. They are read by analytics tools and ignored by most pages. It is still sensible to open a tagged link once to check." },
      { q: "Are There Tags Beyond The Standard Five?", a: "PRL.gg also supports utm_referral, utm_affiliate and utm_coupon_code for crediting referrers, affiliates and coupons." },
    ],
  },
  "utm/utm-source": {
    sections: [
      {
        heading: "Choosing Source Names That Stay Useful",
        body: [
          "utm_source should name the specific place a visitor came from: a platform, a newsletter, a partner site or a printed item. The most useful source names are short, lower case and agreed in advance. A source list that grows organically, with each person inventing their own spelling, quickly turns reports into a puzzle.",
          "For example, a florist could settle on instagram, facebook, newsletter, google-business and shop-window as its sources. Saving those as places in the UTM library means anyone in the team picks from the same list, and each place can keep its usual medium alongside it.",
        ],
        bullets: [
          "Use lower case consistently",
          "Prefer hyphens to spaces",
          "Name the place, not the format: newsletter rather than email",
          "Keep a single agreed list in the UTM library",
        ],
      },
      {
        heading: "How Source Check Protects Your Data",
        body: [
          "Even with a good list, mistakes happen when tagged URLs are copied and edited. Source check compares the chosen Source with the URL. If they disagree, for example utm_source=whatsapp in the URL but Facebook chosen, PRL.gg warns before saving and offers one-click fixes or Keep as it is. After sharing, PRL.gg can also raise an issue when clicks mostly come from a different site than the link's Source.",
        ],
        steps: [
          { title: "Pick The Source From Saved Places", body: "Avoid typing it fresh each time." },
          { title: "Read Any Source Check Warning", body: "Fix the mismatch or keep it deliberately." },
          { title: "Watch The Issues Page", body: "Respond if clicks arrive from somewhere else." },
        ],
      },
    ],
    faqs: [
      { q: "Should utm_source Be The Platform Or The Account?", a: "Usually the platform or place, such as instagram. If you run several accounts on one platform, use utm_content or a separate campaign to tell them apart, so the source list stays short." },
      { q: "Can I Import My Existing Source List?", a: "Yes. Saved places can be edited in a table and imported from Excel or CSV." },
      { q: "Does The Source Affect PRL.gg's Own Reports?", a: "PRL.gg reports traffic sources and referrers per link. A clear utm_source keeps your tags, your link names and your website reports aligned." },
    ],
  },
  "utm/utm-medium": {
    sections: [
      {
        heading: "Medium Versus Source: A Quick Decision Guide",
        body: [
          "utm_medium describes the type of channel, while utm_source names the specific place. A simple test helps: if you could swap the value for a competitor in the same category, it is a medium. Email, social, print and paid are mediums. Newsletter, instagram and shop-window are sources.",
          "For example, a language school could tag its Instagram post with source instagram and medium social, its printed flyer with source flyer and medium print, and its partner blog mention with source partner-blog and medium referral. Its website analytics can then group results by type of channel or by individual place.",
        ],
        bullets: [
          "email: newsletters and one-off sends",
          "social: organic posts on social platforms",
          "print: posters, flyers, packaging and QR codes on paper",
          "paid: advertising you pay for",
          "referral: links placed by partners",
        ],
      },
      {
        heading: "Keeping Medium Consistent Across A Team",
        body: [
          "Medium values are few, so they are easy to standardise. Saved places in the UTM library keep each source's usual medium, which means choosing a place fills in the medium automatically.",
        ],
        steps: [
          { title: "Agree A Short List Of Mediums", body: "Five or six values cover most organisations." },
          { title: "Attach A Medium To Each Saved Place", body: "Set it once in the UTM library." },
          { title: "Create Links From Places", body: "Let PRL.gg apply the medium for you." },
          { title: "Review New Places", body: "When someone adds a custom place, check its medium matches the list." },
        ],
      },
    ],
    faqs: [
      { q: "Should QR Codes Use Print As The Medium?", a: "Many teams use print for codes on paper and a different value for codes on screens. What matters is consistency; QR scans appear in PRL.gg analytics like any other source either way." },
      { q: "Is Medium Case Sensitive?", a: "Many analytics tools treat Email and email as different values, so use lower case throughout." },
      { q: "Can I Change The Medium After Sharing?", a: "The tags are part of the destination URL, which you can edit without changing the short link. Clicks before the change will carry the old value in your website reports." },
    ],
  },
  "utm/utm-campaign": {
    sections: [
      {
        heading: "Naming Campaigns So They Sort Well Later",
        body: [
          "utm_campaign groups every visit that belongs to one effort, so its value should be easy to recognise months later. A pattern that combines the subject and the period works well for most teams, such as spring-sale-2027 or open-day-june. Avoid vague names like promo or test, which become meaningless once several campaigns have used them.",
          "For example, an independent gym could run a referral drive in March and a summer timetable launch in June. Naming them referral-drive-mar and summer-timetable-jun keeps them distinct in website reports, and the same names can be used for the matching campaigns in PRL.gg so the two systems line up.",
        ],
        bullets: [
          "Include the subject of the campaign",
          "Include a month or season when campaigns repeat",
          "Use lower case and hyphens",
          "Match the PRL.gg campaign name where possible",
        ],
      },
      {
        heading: "How utm_campaign Connects To PRL.gg Campaigns",
        body: [
          "PRL.gg campaigns group links so the whole effort reads as one number, and the utm_campaign tag carries the same grouping to your website. When links move between campaigns, you can keep, set or remove their utm_campaign label, which helps keep the tag and the grouping consistent.",
        ],
        steps: [
          { title: "Create The PRL.gg Campaign", body: "Use the name you intend to use as the utm_campaign value." },
          { title: "Create Links Within It", body: "Apply the matching utm_campaign on the UTM Tracking step." },
          { title: "Move Links Carefully", body: "When moving links, choose whether to keep, set or remove the label." },
          { title: "Archive When Finished", body: "Hide the campaign from everyday views while keeping its history." },
        ],
      },
    ],
    faqs: [
      { q: "Should Every Link Have A Campaign Value?", a: "For anything you intend to measure, yes. Links without a campaign are harder to group in website reports, even if they report clearly in PRL.gg." },
      { q: "Can A Campaign Have A Default Coupon?", a: "Yes. Campaigns in PRL.gg can carry a default coupon code." },
      { q: "What Happens To Links If I Delete A Campaign?", a: "They stay and become No campaign. Their tagged URLs keep whatever utm_campaign value they had unless you change it." },
    ],
  },
  "utm/utm-term": {
    sections: [
      {
        heading: "Practical Uses Beyond Keywords",
        body: [
          "utm_term was originally designed for paid search keywords, and it remains useful there. Many teams also use it for audience or targeting details when they need one more level of detail than source, medium and campaign provide. The important thing is to decide what term means in your organisation and use it the same way everywhere.",
          "For example, a training provider advertising the same course to two audiences could use utm_term=managers and utm_term=new-starters on otherwise identical links. Website reports can then show which audience responded, while PRL.gg reports clicks and visitors for each link.",
        ],
        bullets: [
          "Paid search keywords",
          "Audience segments in paid social",
          "Location or region when one campaign runs in several areas",
          "Leave it empty when it adds nothing",
        ],
      },
      {
        heading: "Saving Terms So They Are Reused Correctly",
        body: [
          "Saved places in the UTM library keep each source's usual medium, spots and terms. That makes it easier to apply the same term values each time, rather than retyping them and risking small spelling differences that split your reports.",
        ],
        steps: [
          { title: "Decide What Term Represents", body: "Keyword, audience or region; pick one meaning." },
          { title: "Write Down The Allowed Values", body: "Keep the list short and readable." },
          { title: "Store Them With The Relevant Places", body: "Add them in the UTM library table or by import." },
          { title: "Review After Each Campaign", body: "Remove values that were never useful." },
        ],
      },
    ],
    faqs: [
      { q: "Is utm_term Required?", a: "No. It is optional. Use it when it answers a question your reports need to answer." },
      { q: "What Is The Difference Between Term And Content?", a: "A common convention is that term describes who or what was targeted, while content describes which version or placement was clicked." },
      { q: "Does PRL.gg Report On utm_term?", a: "PRL.gg lets you build and manage utm_term on any link. Reporting by term usually happens in your website analytics, which read the tag on arrival." },
    ],
  },
  "utm/utm-content": {
    sections: [
      {
        heading: "Worked Example: Testing Two Versions",
        body: [
          "utm_content tells your reports which version or placement of a link was clicked when several point to the same place. For example, a publisher could include the same subscription link twice in a newsletter: once as a button at the top and once as text at the end. Tagging them utm_content=top-button and utm_content=footer-text shows which position works better.",
          "In PRL.gg, giving each version its own slug adds a second view. The publisher sees clicks and unique visitors for each version directly in PRL.gg, and the website analytics see the content value on arrival.",
        ],
        steps: [
          { title: "Decide What You Are Testing", body: "Position, wording, image or format." },
          { title: "Create A Link Per Version", body: "Give each its own slug pointing to the same destination." },
          { title: "Tag utm_content Clearly", body: "Use values that describe the difference, such as top-button." },
          { title: "Compare Over The Same Period", body: "Read unique visitors as well as clicks." },
        ],
      },
      {
        heading: "Mistakes That Weaken Content Tests",
        body: [
          "Content tests are easy to set up and easy to misread. Most problems come from testing too many things at once or reading results too early.",
        ],
        bullets: [
          "Changing wording and position together, so neither can be judged",
          "Using vague values like v1 and v2 that mean nothing later",
          "Drawing conclusions from a handful of clicks",
          "Reusing the same content value across unrelated campaigns",
        ],
      },
    ],
    faqs: [
      { q: "Can utm_content Identify The Person Who Shared A Link?", a: "It can hold any label, but PRL.gg offers dedicated crediting through utm_referral and utm_affiliate, which also appear in the Referrers and Affiliates tabs." },
      { q: "Should I Use utm_content For QR Codes?", a: "It is useful when the same campaign has several printed placements. Giving each placement its own slug and QR code also separates them in PRL.gg's reports." },
      { q: "Is utm_content Required?", a: "No. It is optional and most useful when several links in one campaign lead to the same page." },
    ],
  },
  "utm/utm-naming-conventions": {
    sections: [
      {
        heading: "A Simple Convention You Can Adopt Today",
        body: [
          "A naming convention is a short set of rules that everyone follows when tagging links. It does not need to be elaborate; it needs to be written down and used. The following rules suit most small and medium teams, and can be adjusted as needs grow.",
        ],
        bullets: [
          "Lower case only, everywhere",
          "Hyphens between words, no spaces",
          "Sources name the place: instagram, newsletter, shop-window",
          "Mediums name the channel type from a fixed list: social, email, print, paid, referral",
          "Campaigns combine subject and period: winter-menu-dec",
          "Content describes the version: top-button, story-swipe",
        ],
      },
      {
        heading: "Making The Convention Stick",
        body: [
          "For example, a marketing agency managing links for several clients could store each client's approved sources as saved places in the UTM library, import them from a spreadsheet and ask the team to create links only from those places. Source check then catches cases where a URL's source does not match the chosen Source, and the Issues page flags links whose clicks come mostly from somewhere else.",
          "The convention is reinforced every time the tool makes the right choice the easy one.",
        ],
        steps: [
          { title: "Write The Rules On One Page", body: "Keep them short enough to remember." },
          { title: "Load Approved Values Into The UTM Library", body: "Edit in the table or import from Excel or CSV." },
          { title: "Create Links From Saved Places", body: "Avoid free typing for common sources." },
          { title: "Review Monthly", body: "Look for stray values in your website reports and fix them at the source." },
        ],
      },
    ],
    faqs: [
      { q: "What If Old Links Break The Convention?", a: "You can edit a whole group of links at once from the Links list. Changing the destination's tags does not change the short link that was shared." },
      { q: "Should The Convention Include Dates?", a: "Including a month or season in campaign names helps when campaigns repeat. Avoid full dates in every value, which makes names long without adding much." },
      { q: "Who Should Own The Convention?", a: "One person, often the marketing lead, should own changes. Team roles in PRL.gg let you decide who can create and edit links." },
    ],
  },
  "utm/utm-library": {
    sections: [
      {
        heading: "What To Put In Your Library First",
        body: [
          "The UTM library, also called saved places, keeps each source's usual medium, spots and terms so links can be tagged consistently. Starting small is best. Add the places you use every week, attach the correct medium to each and add the spots or terms you rely on. You can grow the library as new channels appear.",
          "For example, a restaurant group could begin with instagram, facebook, newsletter, google-business and table-qr. Each place carries its usual medium, so a member of staff creating a link for the table QR code automatically applies print rather than guessing.",
        ],
        steps: [
          { title: "List Your Regular Places", body: "Include every channel you share links on at least monthly." },
          { title: "Attach Mediums, Spots And Terms", body: "Fill in the values you normally use." },
          { title: "Import If You Have A Spreadsheet", body: "The library can be imported from Excel or CSV." },
          { title: "Use Places When Creating Links", body: "Pick places on the UTM Tracking step instead of typing." },
        ],
      },
      {
        heading: "Referrers And Affiliates In The Library",
        body: [
          "The library also has Referrers and Affiliates tabs. You can add people individually or by bulk import and see each person's links and clicks. That keeps partner crediting in the same place as your channel tags, so one tidy library supports both channel reporting and partner reporting.",
        ],
        bullets: [
          "Places: consistent source, medium, spots and terms",
          "Referrers: people or organisations credited with utm_referral",
          "Affiliates: partners credited with utm_affiliate",
          "Coupons: tracked with utm_coupon_code on links and campaigns",
        ],
      },
    ],
    faqs: [
      { q: "Can I Edit Places After Creating Them?", a: "Yes. Saved places are editable in a table." },
      { q: "Can I Add A One-Off Place Without Saving It?", a: "Yes. When creating several links at once you can add custom places one by one or in bulk, alongside places picked from the library." },
      { q: "Does The Library Help With Bulk Uploads?", a: "Bulk uploads generate links with UTM sets in one pass, and rows whose Source does not match their URL are flagged as warnings. Keeping your library tidy makes it easier to prepare consistent upload files." },
    ],
  },
  "utm/source-check": {
    sections: [
      {
        heading: "Worked Example: A Copied Link",
        body: [
          "Source check exists because tagged URLs are often copied from one link to make the next. For example, a social media manager could copy a WhatsApp link's destination to create a Facebook version, choose Facebook as the Source, and forget that the URL still says utm_source=whatsapp. Without a check, every Facebook visit would be reported as WhatsApp in the website's analytics, and nobody would notice until the monthly report looked strange.",
          "With Source check, PRL.gg spots the mismatch before saving and offers one-click fixes, or Keep as it is when the difference is intentional. The manager corrects it in a second, and the reports stay accurate from the first click.",
        ],
        steps: [
          { title: "Choose The Source", body: "Pick the place the link will be shared." },
          { title: "Read The Warning If One Appears", body: "It explains which values disagree." },
          { title: "Apply A Fix Or Keep It", body: "Use a one-click fix, or choose Keep as it is if the mismatch is deliberate." },
          { title: "Save And Share", body: "The link is created with consistent tags." },
        ],
      },
      {
        heading: "Source Check In Bulk And After Sharing",
        body: [
          "The same principle applies to bulk uploads. Rows whose Source does not match their URL are still created, but as warnings, and Download Errors and Warnings lists them so they can be reviewed. After links are shared, a related safeguard watches real traffic: when clicks mostly come from a different site than the link's Source, PRL.gg raises an issue on the Issues page and in the Links list.",
        ],
        bullets: [
          "Before saving: Source check on individual links",
          "During upload: warnings for mismatched rows",
          "After sharing: issues when clicks arrive from elsewhere",
        ],
      },
    ],
    faqs: [
      { q: "When Should I Choose Keep As It Is?", a: "When the mismatch is deliberate, for example if your team intentionally uses a different source label for a partner placement. Keeping it records that the choice was made on purpose." },
      { q: "Does Source Check Change My Destination Automatically?", a: "No. It warns and offers fixes; you decide whether to apply them." },
      { q: "Where Do I Find Bulk Upload Warnings Later?", a: "Recent uploads keeps a history of each file, and opening an upload shows each row's result, which you can export." },
    ],
  },
  "utm/coupon-and-referral-parameters": {
    sections: [
      {
        heading: "Choosing The Right Crediting Parameter",
        body: [
          "PRL.gg supports three crediting parameters, and each answers a different question. utm_referral credits a person or organisation who recommended you. utm_affiliate credits a partner in a formal affiliate arrangement. utm_coupon_code records which coupon a link promotes. Choosing the right one keeps the Referrers, Affiliates and coupon reports meaningful.",
          "For example, a cycling shop could credit a local club that recommends it with utm_referral, credit a review website it has an agreement with using utm_affiliate, and promote a spring discount with utm_coupon_code. Each appears in its own place in the dashboard, Analytics and reports.",
        ],
        bullets: [
          "Informal recommendation: utm_referral",
          "Formal partner arrangement: utm_affiliate",
          "Discount or offer code: utm_coupon_code",
          "Several can apply to one link when the situation calls for it",
        ],
      },
      {
        heading: "Setting Up Crediting For A Campaign",
        body: [
          "Campaigns can carry a default coupon code, which saves adding it to every link by hand. Referrers and affiliates are managed in the UTM library, where you can add people, bulk import them and see each person's links and clicks.",
        ],
        steps: [
          { title: "Add Partners To The Library", body: "Use the Referrers and Affiliates tabs." },
          { title: "Set A Campaign Coupon If Relevant", body: "Apply a default coupon code to the campaign." },
          { title: "Create A Link Per Partner", body: "Tag each with the right crediting parameter." },
          { title: "Check The Links List Columns", body: "Credited to and Coupon columns confirm each link's tagging." },
        ],
      },
    ],
    faqs: [
      { q: "Does PRL.gg Validate That A Coupon Works At Checkout?", a: "No. PRL.gg records the coupon tag on the link and reports clicks for it. Whether the code is accepted is controlled by your shop or booking system." },
      { q: "Can I See A Partner's Clicks Over Time?", a: "Yes. Each referrer's and affiliate's links and clicks are visible in the UTM library, and reports show top referrers, affiliates and coupons." },
      { q: "Can I Import Many Referrers At Once?", a: "Yes. Referrers and affiliates can be bulk imported." },
    ],
  },
  "utm/multi-channel-campaign-tracking": {
    sections: [
      {
        heading: "Worked Example: A Product Launch Across Six Channels",
        body: [
          "For example, a homeware brand launching a new range could promote it through Instagram, Facebook, its newsletter, a partner blog, a paid social advert and printed inserts in parcels. Creating a PRL.gg campaign for the launch and switching to a link for each place on the UTM Tracking step gives six tagged links, each with its own slug and QR code, all pointing to the range page.",
          "The campaign view shows the combined result, and each link shows its own clicks, visitors, devices and countries. The brand's website analytics read utm_source, utm_medium and utm_campaign to follow visits beyond the click. After two weeks, the brand compares the six lines over the same period and decides where to focus for the next range.",
        ],
        steps: [
          { title: "Create The Campaign", body: "Name it to match your utm_campaign value." },
          { title: "Pick Places From The UTM Library", body: "Select every channel the launch will use." },
          { title: "Generate A Link Per Place", body: "Each gets its own slug, tags and QR code." },
          { title: "Share Each Link Only In Its Own Channel", body: "Mixing them up blurs the results." },
          { title: "Review Together And Separately", body: "Read the campaign total, then each channel." },
        ],
      },
      {
        heading: "What To Measure Afterwards",
        body: [
          "Multi-channel tracking is only worthwhile if the results change what you do next. Decide in advance which measures will guide the decision, and record them at the end of the campaign.",
        ],
        bullets: [
          "Unique visitors per channel, for reach",
          "Click timeline per channel, for timing",
          "Countries and devices, for how the destination should be designed",
          "Issues raised, for links that travelled beyond their intended channel",
        ],
      },
    ],
    faqs: [
      { q: "Can I Create The Links In Bulk Instead?", a: "Yes. A CSV or Excel upload can generate many short links, slugs, campaigns, UTM sets and QR codes in one pass." },
      { q: "What If A Channel Is Added Halfway Through?", a: "Create a new link for that place and add it to the campaign. Existing links can be added to a campaign without leaving it, with a review step." },
      { q: "How Do I Share Each Link Quickly?", a: "PRL.gg offers one tap to copy or share a link to WhatsApp, Facebook, Instagram, LinkedIn, email and SMS." },
    ],
  },
  "utm/utm-mistakes-to-avoid": {
    sections: [
      {
        heading: "Mistakes That Are Hard To Undo",
        body: [
          "Some UTM mistakes can be fixed in a minute; others permanently scatter your historical reports. The difficult ones share a pattern: they are invisible when the link is shared and only become obvious weeks later in a report.",
        ],
        bullets: [
          "Tagging links to your own website's internal pages, which can overwrite the original source of a visit in many analytics tools",
          "Inconsistent capitalisation that splits one source into several",
          "Reusing a campaign name for unrelated efforts",
          "Sharing one tagged link in several channels so they cannot be separated",
          "Changing conventions midway through a campaign",
        ],
      },
      {
        heading: "A Pre-Launch Checklist",
        body: [
          "For example, before a charity sends its annual appeal, a volunteer could run through a short checklist for each link. It takes a few minutes and avoids a year of confusing reports. Much of it is supported directly in PRL.gg: every tag is visible during link creation, Test destination confirms the page and Source check flags mismatched sources.",
        ],
        steps: [
          { title: "Check The Destination", body: "Use Test destination to confirm the page and its name." },
          { title: "Read Every Tag", body: "Confirm source, medium and campaign follow your convention." },
          { title: "Resolve Source Check Warnings", body: "Fix mismatches or keep them deliberately." },
          { title: "Confirm One Link Per Channel", body: "Make sure no link is planned for more than one place." },
          { title: "Open The Short Link Once", body: "Check the redirect lands on the tagged page." },
        ],
      },
    ],
    faqs: [
      { q: "Can I Fix Tags After A Link Has Been Shared?", a: "Yes. You can change the destination, including its tags, without changing the short link. Visits before the change keep the old values in your website reports." },
      { q: "How Do I Spot Mistakes In Links Already Live?", a: "Check the Issues page for source mismatches and review your website reports for stray source or medium values." },
      { q: "Should I Tag Links In My Email Signature?", a: "It can be useful for seeing how much traffic signatures bring. Give the signature its own slug and a consistent source so it does not mix with campaign emails." },
    ],
  },
  "utm/hide-long-utm-urls": {
    sections: [
      {
        heading: "Why Long Tagged URLs Cost You Clicks",
        body: [
          "A fully tagged URL can easily run to well over a hundred characters. In a social post, a text message or a printed leaflet, that length looks untidy and can make people hesitate. Some platforms truncate long links, and long links are hard to read aloud or type. A short, readable slug avoids all of this while keeping the tags in place for your analytics.",
          "For example, a solicitor's practice sharing a guide in an SMS reminder could replace a long tagged URL with PRL.gg/wills-guide. The message is shorter and clearer, recipients can see where the link is likely to lead, and the practice's website still receives the tags on arrival.",
        ],
        bullets: [
          "Cleaner posts and messages",
          "Readable links on print and in speech",
          "Tags preserved for website analytics",
          "A QR code that encodes the short link rather than the long URL",
        ],
      },
      {
        heading: "Setting It Up In A Few Steps",
        body: [
          "Hiding a long URL is simply a matter of creating the short link with the tags attached. Everything happens in the link creation steps, and the result can be shared immediately.",
        ],
        steps: [
          { title: "Paste The Destination", body: "Start on the Link step and choose a meaningful slug." },
          { title: "Add Your Tags", body: "Fill in UTM values on the UTM Tracking step and watch the tagged URL build." },
          { title: "Review And Create", body: "Check every tag on the Review step." },
          { title: "Share Or Download The QR Code", body: "Copy the short link or download its QR code." },
        ],
        note: "If the destination or tags need to change later, edit the link. The short link and any printed QR codes stay valid.",
      },
    ],
    faqs: [
      { q: "Do Visitors Still See The Tags?", a: "They see the short link before clicking. After arrival, the tags appear in the address bar of the destination page." },
      { q: "Will Hiding Tags Affect My Website Analytics?", a: "No. The visitor arrives at the tagged URL, so your website analytics read the tags as usual." },
      { q: "Can I Hide Tags For Many Links At Once?", a: "Yes. Bulk uploads from CSV or Excel create short links with UTM sets in one pass." },
    ],
  },
};

/** Further questions and short sections that round out each page. */
const further: Record<string, Partial<Extra>> = {
  "product/link-analytics": {
    faqs: [
      { q: "Who In My Team Can See Link Analytics?", a: "Access is set through roles in Roles and access: Owner, Admin, Manager, Member and Viewer. A Viewer role suits colleagues who need to read reports without creating or editing links." },
    ],
  },
  "analytics/total-clicks": {
    faqs: [
      { q: "Is A High Click Count Always Good News?", a: "Not on its own. A high count with few unique visitors may mean a small group reopened the link many times. Read clicks next to unique visitors and the click timeline before deciding a link is performing well." },
    ],
  },
  "analytics/unique-visitors": {
    faqs: [
      { q: "Can I Sort My Whole Links List By Reach?", a: "Yes. The Unique visitors column on the Links list is sortable and filterable, so you can bring the links that reached the most people to the top of the list." },
    ],
  },
  "analytics/accurate-click-counting": {
    sections: [
      {
        heading: "What To Measure After A Launch",
        body: [
          "Once a link has run for a week, record three figures for future reference: total clicks, unique visitors and the share of activity from the intended source. Kept over several campaigns, those three numbers form a reliable baseline, and because each is counted the same way every time, the baseline stays comparable as browsers and apps change their background behaviour.",
        ],
      },
    ],
  },
  "analytics/click-timeline": {
    faqs: [
      { q: "Should I Read The Timeline For A Single Link Or A Campaign?", a: "Start with the campaign to see the overall shape, then open individual links to see which channel caused each peak. A campaign peak often turns out to come from one strong send." },
    ],
  },
  "analytics/referrers": {
    faqs: [
      { q: "How Often Should I Check Referrers?", a: "A few days after sharing, and again at your regular review. Referrer patterns settle once the first wave of activity has passed, and an unexpected site is easier to spot against a stable background." },
    ],
  },
  "analytics/device-analytics": {
    faqs: [
      { q: "What Should I Do If Most Visitors Use Phones?", a: "Open the destination on a phone and complete the main action yourself, such as booking or buying. Shorten forms, enlarge buttons and check loading on a mobile connection. Then compare the device split again after your next campaign." },
    ],
  },
  "analytics/browser-analytics": {
    sections: [
      {
        heading: "How Browser Data Connects To Link Health",
        body: [
          "Browser analytics and link health answer related questions. Link health, which PRL.gg scans as working, broken or with warnings, tells you whether the destination responds. Browser analytics tell you who is arriving and with what. A page can be healthy and still behave badly in one popular browser, so read both when a campaign underperforms without an obvious cause.",
        ],
      },
    ],
  },
  "analytics/country-analytics": {
    sections: [
      {
        heading: "Common Mistakes With Country Data",
        body: [
          "The usual mistake is treating a small number of clicks from a distant country as a new market. A few clicks may come from travellers, expatriate customers or someone sharing the link abroad. Look for steady activity over several weeks before acting, and check the sources for that country to see how people are finding you there.",
        ],
      },
    ],
  },
  "analytics/performance-trends": {
    faqs: [
      { q: "How Long Should A Link Run Before I Read Its Trend?", a: "Long enough to cover a full cycle of your audience's habits. For most links that means at least one full week, so weekdays and weekends are both included." },
    ],
  },
  "analytics/period-comparison": {
    faqs: [
      { q: "Can I Compare Only My Own Links Across Two Periods?", a: "Yes. Set the Mine / Workspace switch to Mine before reading both periods, and keep it the same for each reading so the comparison stays fair." },
    ],
  },
  "analytics/custom-date-ranges": {
    faqs: [
      { q: "Can I Use A Custom Range On The Overview Performance Chart?", a: "Yes. The chart supports daily, weekly, monthly and yearly views or any custom date range you choose." },
    ],
  },
  "analytics/campaign-analytics": {
    faqs: [
      { q: "What Should I Record When A Campaign Ends?", a: "Its date range, combined clicks and unique visitors, the strongest channel and one lesson for next time. Those notes make the following campaign easier to plan and compare." },
    ],
  },
  "analytics/real-time-click-counts": {
    faqs: [
      { q: "What If A Link Shows No Clicks After A Launch?", a: "Check the link's status, open it yourself to confirm the destination loads, and confirm it was actually published in each channel. PRL.gg's health scan also marks links as working, broken or with warnings, which helps narrow down the cause quickly." },
    ],
  },
  "analytics/protected-link-analytics": {
    faqs: [
      { q: "Can I Tell Which Person Opened A Protected Link?", a: "Analytics report activity such as clicks, visitors, devices and countries rather than named individuals. If you need to know who opened something, give each recipient their own link so each reports separately." },
    ],
  },
  "analytics/referrer-affiliate-reporting": {
    sections: [
      {
        heading: "What To Measure Each Month",
        body: [
          "A short monthly summary keeps partner programmes healthy. Record clicks and unique visitors for each referrer and affiliate, note any partner whose activity changed sharply, and list coupons that attracted attention. Sharing the same summary format with partners every month helps them understand what drives results and keeps conversations grounded in the same figures.",
        ],
      },
    ],
  },
  "analytics/traffic-attribution": {
    faqs: [
      { q: "Do QR Scans Need UTM Tags Too?", a: "It helps. A separate slug separates the scans in PRL.gg, and a print medium tag lets your website analytics attribute those visits correctly." },
    ],
  },
  "analytics/reading-link-reports": {
    faqs: [
      { q: "Is There A Summary I Can Read Without Opening Reports?", a: "Yes. A daily notification summarises clicks across your links and names the busiest one." },
    ],
  },
  "analytics/link-performance-comparison": {
    faqs: [
      { q: "How Many Tests Should I Run Before Changing My Approach?", a: "Look for the same result across several comparisons rather than relying on one. If one wording or placement wins repeatedly over similar periods and audiences, that is a pattern worth acting on; a single win may simply be chance." },
    ],
  },
  "analytics/links-with-no-clicks": {
    faqs: [
      { q: "Can I See Who Created A Quiet Link?", a: "Yes. The Links list shows who created and last edited each link, and Link History records who changed what and when. That makes it easy to ask the right colleague whether the link is still needed." },
    ],
  },
  "analytics/sources-report": {
    faqs: [
      { q: "Why Does One Channel Appear Under Two Source Names?", a: "Usually because links were tagged with different spellings, such as Instagram and instagram. Choosing sources from saved places, and correcting older links in groups from the Links list, brings them back together in future reports." },
    ],
  },
  "analytics/what-link-analytics-cannot-tell-you": {
    faqs: [
      { q: "Can Link Analytics Tell Me Why Someone Did Not Click?", a: "No. Analytics only record what happened. Understanding why people ignored a link needs other evidence, such as asking customers, testing different wording or reviewing where the link appeared." },
    ],
  },
  "product/utm-tracking": {
    faqs: [
      { q: "Can I See All The Tags Before Creating The Link?", a: "Yes. Every UTM tag is shown as the link is built, and the Review step lets you check everything before the link is created." },
    ],
  },
  "tools/utm-builder": {
    faqs: [
      { q: "Should I Use The Builder Or Create Links Directly In PRL.gg?", a: "Use the builder to learn or to check a single URL quickly. For links you will share and measure, create them in PRL.gg so the tags, slug, QR code and analytics are kept together in one place." },
    ],
  },
  "utm/what-are-utm-parameters": {
    sections: [
      {
        heading: "When UTM Parameters Are Worth Adding",
        body: [
          "Add UTM tags whenever a link leads to a website whose analytics you or a colleague will read. They are less important for links to third-party pages you do not control, such as a marketplace listing, because you will not see those reports. In that case, a separate PRL.gg slug per channel still gives you clicks and visitors.",
        ],
      },
    ],
  },
  "utm/utm-source": {
    sections: [
      {
        heading: "What To Measure Afterwards",
        body: [
          "After a campaign, compare each source's clicks and unique visitors in PRL.gg with the visits your website analytics record for the same utm_source. Broad agreement shows tagging is working. A large difference for one source suggests copied tags or a mismatch worth checking on the Issues page.",
        ],
      },
    ],
  },
  "utm/utm-medium": {
    sections: [
      {
        heading: "Common Medium Mistakes",
        body: [
          "The most frequent errors are putting a platform name in the medium, such as medium facebook, and inventing near-duplicates like social-media alongside social. Both make channel-type reports unreliable. Fix new links by choosing places from the UTM library, and correct groups of older links from the Links list where needed.",
        ],
      },
    ],
  },
  "utm/utm-campaign": {
    sections: [
      {
        heading: "Common Campaign Naming Mistakes",
        body: [
          "Avoid names that only make sense today, such as new-offer or this-week, and avoid reusing one name for a recurring event without a period attached. Both leave next year's reports ambiguous. Equally, very long names packed with every detail are tiresome to read; let source, medium and content carry the rest of the information.",
        ],
      },
    ],
  },
  "utm/utm-term": {
    sections: [
      {
        heading: "Worked Example: One Campaign In Three Regions",
        body: [
          "For example, a home-services company running the same spring offer in three towns could keep the campaign value identical and use utm_term=north, utm_term=central and utm_term=south. Website reports then compare the regions without splitting the campaign, and a separate PRL.gg slug for each region shows clicks and visitors side by side.",
        ],
      },
      {
        heading: "Common Mistakes With utm_term",
        body: [
          "The main risk is mixing meanings: keywords on some links, audiences on others and regions on a third set. Reports then group unrelated values together. Choose one meaning per campaign, record it in your naming convention and leave the tag empty when it would add nothing.",
        ],
      },
    ],
  },
  "utm/utm-content": {
    sections: [
      {
        heading: "Decision Guidance: Content Tag Or Separate Slug",
        body: [
          "Use utm_content when you want your website analytics to separate versions. Use a separate PRL.gg slug when you want PRL.gg's reports to separate them. For anything you will compare seriously, use both: each version gets its own slug and its own content value, so the two reports agree.",
        ],
      },
      {
        heading: "What To Measure After A Content Test",
        body: [
          "Record unique visitors for each version in PRL.gg and the outcome you care about, such as sign-ups, from your website reports. A version that attracts more clicks but fewer sign-ups may be drawing curious visitors rather than committed ones.",
        ],
      },
    ],
  },
  "utm/utm-naming-conventions": {
    sections: [
      {
        heading: "Worked Example: Rescuing A Messy Source List",
        body: [
          "For example, a regional retailer might discover that its website reports list fb, Facebook and facebook-ads as separate sources. Rather than relabelling history, it agrees the convention, loads the approved values into the UTM library and updates live links in groups from the Links list. From that date on, reports group cleanly, and the date of the change is noted for future comparisons.",
        ],
      },
    ],
  },
  "utm/utm-library": {
    sections: [
      {
        heading: "Common Mistakes When Building A Library",
        body: [
          "Libraries go wrong when they become a dumping ground. Avoid saving one-off places that will never be used again, duplicating a place under a slightly different name, or leaving mediums blank. Review the library each quarter, remove what is unused and confirm every remaining place still follows your naming convention.",
        ],
      },
    ],
  },
  "utm/source-check": {
    faqs: [
      { q: "Is Source Check The Same As The Issues Page?", a: "They are related but different. Source check looks at the tags before a link is saved. The Issues page looks at real clicks after sharing and flags links whose clicks mostly come from a different site than their Source." },
    ],
  },
  "utm/coupon-and-referral-parameters": {
    sections: [
      {
        heading: "Common Mistakes With Crediting",
        body: [
          "The most common mistake is giving several partners the same link, which makes fair crediting impossible. Others include tagging a formal affiliate as a referrer, forgetting to remove a coupon tag after the offer ends and assuming clicks equal sales. Give each partner a dedicated link, review tags when offers change and confirm purchases in your own shop reporting.",
        ],
      },
      {
        heading: "Worked Example: A Referral Month",
        body: [
          "For example, a dog groomer could invite ten loyal customers to share personal links during one month. Each customer is added as a referrer, receives a credited link and can be thanked afterwards based on the clicks their link attracted, with any reward decided by the groomer.",
        ],
      },
    ],
  },
  "utm/multi-channel-campaign-tracking": {
    faqs: [
      { q: "What Is The Most Common Multi-Channel Mistake?", a: "Posting one channel's link in another channel. If the Instagram link is pasted into an email, both channels' figures become unreliable. Label links clearly, and watch the Issues page, which flags links whose clicks mostly come from a different site than their Source." },
    ],
  },
  "utm/utm-mistakes-to-avoid": {
    sections: [
      {
        heading: "Decision Guidance: Fix Now Or Fix Forward",
        body: [
          "When you find a mistake in a live link, decide whether to correct it now or leave history as it is and fix future links. If the campaign is still running, correct the destination tags straight away; the short link stays the same. If the campaign has ended, note the error beside the report and make sure the next campaign follows the convention.",
        ],
      },
    ],
  },
  "utm/hide-long-utm-urls": {
    sections: [
      {
        heading: "Choosing A Slug That Earns Trust",
        body: [
          "A hidden URL should be replaced by a slug that hints at the destination. Short, descriptive words such as offer, menu or guide reassure people about where the link leads, which matters most in text messages and emails where unfamiliar links can look suspicious. Avoid slugs that are cryptic, overly long or easily confused with another link.",
        ],
      },
    ],
  },
};

for (const page of pages) {
  for (const extra of [extras[page.slug], further[page.slug]]) {
    if (!extra) continue;
    page.sections = [...page.sections, ...(extra.sections ?? [])];
    page.faqs = [...page.faqs, ...(extra.faqs ?? [])];
  }
}

export default pages;
