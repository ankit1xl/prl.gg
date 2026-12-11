import type { PageEntry } from "../types";

const pages: PageEntry[] = [
  // ───────────────────────────── ORGANIZATION ─────────────────────────────
  {
    slug: "product/campaign-management",
    category: "organization",
    template: "feature",
    title: "Campaign Management",
    seoTitle: "Campaign Management For Short Links",
    description:
      "Group short links into campaigns, read the whole campaign as one total, move links between campaigns and archive or delete campaigns cleanly in PRL.gg.",
    eyebrow: "Campaigns",
    intro:
      "A campaign in PRL.gg is a named group of links that reports as one. Instead of adding up twenty separate links by hand, you read the campaign total and drill into individual links only when you need to.",
    audience: "Marketing teams, agencies and founders running promotions across several channels.",
    intent: "commercial",
    capabilities: ["campaigns", "analytics", "crediting", "utm", "multi-slugs"],
    sections: [
      {
        heading: "One Number For The Whole Campaign",
        body: [
          "A promotion rarely lives on a single link. A seasonal sale might need a link for Instagram, another for email, one for WhatsApp and one printed as a QR code. PRL.gg lets you group all of them under a campaign so the performance reads as a single figure.",
          "Analytics in PRL.gg are available per link and per campaign, so the same clicks, visitors, sources, devices and countries you see on a link can be read at campaign level too.",
        ],
      },
      {
        heading: "What You Can Do With A Campaign",
        body: ["Campaign management covers the full life of a group of links, from setting it up to retiring it."],
        bullets: [
          "Group new and existing links under one campaign name.",
          "Add existing links without leaving the campaign, with a review step before anything is saved.",
          "Move links to another campaign and choose whether to keep, set or remove their utm_campaign label.",
          "Archive a finished campaign to hide it from everyday views.",
          "Delete a campaign permanently; its links are kept and become \"No campaign\".",
          "Give a campaign a default coupon code.",
        ],
      },
      {
        heading: "Campaigns And UTM Tracking Work Together",
        body: [
          "PRL.gg treats the campaign you organise links into and the utm_campaign parameter on the destination as related but separate things. That is why moving a link asks what should happen to its label: you decide whether external analytics tools see the old name, the new one or none.",
          "Because many slugs can point at the same destination, each channel in a campaign can have its own trackable link while the campaign still reports as one.",
        ],
        note: "Example: a campaign called Summer Sale might hold PRL.gg/summer-ig, /summer-mail, /summer-wa and /summer-qr. These names are illustrative.",
      },
      {
        heading: "Where Campaigns Fit In Your Workspace",
        body: [
          "Campaigns sit alongside the other ways PRL.gg keeps links findable: the Links list with its search and filters, sources, and the Mine / Workspace switch. Campaigns answer the question \"which effort does this link belong to?\" while the other tools answer \"who made it\" and \"where is it shared\".",
        ],
      },
      {
        heading: "Setting Up A Campaign, Start To Finish",
        body: ["The life of a typical campaign in PRL.gg follows a predictable path. Each step uses a documented behaviour, so nothing depends on workarounds."],
        steps: [
          { title: "Create And Name It", body: "Give the campaign a readable name tied to one effort, and add a default coupon code if a single code runs through the whole promotion." },
          { title: "Fill It With Links", body: "Create new links into it with the campaign picker, or add links that already exist from inside the campaign, checking the review step before saving." },
          { title: "Read It As One Total", body: "While the campaign runs, watch the campaign figure first and open individual links only when a channel looks unusual." },
          { title: "Correct As You Go", body: "If a link belongs elsewhere, move it and decide whether its utm_campaign label is kept, set or removed." },
          { title: "Close It Cleanly", body: "Archive the campaign when it ends, or delete it if it was never needed; its links stay either way and show as \"No campaign\" after a deletion." },
        ],
      },
      {
        heading: "What To Measure At Campaign Level",
        body: [
          "The campaign total is the headline, but the breakdown beneath it is where decisions come from. Compare sources to see which places carried the effort, look at countries and devices to check the audience matched the plan, and read referrers to see which sites passed visitors along. Unique visitors alongside clicks shows whether attention came from many people or from a few people clicking repeatedly.",
          "A useful habit is to write down, before launch, the one or two figures that will decide whether the campaign worked. Reading the campaign view against those figures keeps reporting focused rather than turning into a tour of every chart.",
        ],
        note: "Illustrative example: if a campaign's email link draws most of the clicks while its Instagram link draws few, the next promotion might shift effort towards the newsletter. The figures you see will be your own.",
      },
    ],
    faqs: [
      { q: "How Many Links Should A Campaign Hold?", a: "As many as the effort genuinely needs, usually one per channel or placement. No limit on links per campaign is published, and a campaign stays readable as long as every link inside it belongs to the same effort." },
      { q: "When Should I Archive Rather Than Delete A Campaign?", a: "Archive when you might want the campaign again, for example to compare with next season. Delete only campaigns created by mistake or never used; deletion is permanent, although the links themselves are kept." },
      { q: "Can One Link Belong To A Campaign After It Was Created?", a: "Yes. You can add existing links to a campaign from inside the campaign, and a review step lets you check the selection before it is saved." },
      { q: "Do I Lose Links If I Delete A Campaign?", a: "No. Deleting a campaign is permanent, but the links themselves stay in your workspace and are shown as \"No campaign\"." },
      { q: "Is A Campaign The Same As utm_campaign?", a: "Not exactly. The campaign groups links inside PRL.gg; utm_campaign is a parameter on the destination URL. When you move links you choose whether to keep, set or remove that label." },
      { q: "Can I See Analytics For A Whole Campaign?", a: "Yes. PRL.gg reports clicks, visitors, sources, referrers, devices, browsers and countries per campaign as well as per link." },
    ],
    related: ["organization/creating-campaigns", "organization/moving-links-between-campaigns", "product/utm-tracking", "guides/build-a-campaign", "product/link-organization"],
    status: "verified",
  },
  {
    slug: "product/link-organization",
    category: "organization",
    template: "feature",
    title: "Link Organization",
    seoTitle: "Link Organization: Find Any Short Link Fast",
    description:
      "Keep hundreds of short links findable with campaigns, sources, search, filters, the Mine / Workspace switch and created-by details in PRL.gg's Links list.",
    eyebrow: "Organization",
    intro:
      "Short links multiply quickly. PRL.gg keeps them findable through a small set of tools that each answer a different question: which campaign, which source, who made it, and whether it is yours or the team's.",
    audience: "Anyone managing more links than they can remember, from solo marketers to multi-person teams.",
    intent: "commercial",
    capabilities: ["link-dashboard", "campaigns", "workspaces", "link-status", "utm"],
    sections: [
      {
        heading: "The Tools That Keep Links In Order",
        body: ["Organisation in PRL.gg is built from features that already exist in the Links list rather than a separate filing system."],
        bullets: [
          "Campaigns group links that belong to the same effort and report them together.",
          "Sources (the places a link is shared) give every channel its own link and its own reporting.",
          "Search and filters by person, date and QR code narrow the list in seconds.",
          "The Mine / Workspace switch separates your own links from the whole team's.",
          "Created-by and edited-by details show who is responsible for each link.",
          "Status labels show Active, Expired, Protected and Disabled at a glance.",
        ],
      },
      {
        heading: "An Overview Before You Search",
        body: [
          "The top of the Links list carries an \"At a glance\" row: links, clicks, visitors, your top link, links with no clicks yet and links ending soon, over 7, 30 or 90 days. It is often the quickest way to spot what needs attention before you start filtering.",
        ],
      },
      {
        heading: "Changing Many Links Together",
        body: [
          "Organising is not only about finding. When a set of links needs the same change, you can edit the whole group at once from the Links list: change shared details, add places, and untick any link you want to leave out.",
        ],
      },
      {
        heading: "What We Do Not Claim",
        body: [
          "Earlier PRL.gg copy mentioned tags as an organising tool. Their current availability is not confirmed, so this page does not rely on them. Campaigns, sources, search and filters are the documented way to structure a library of links today.",
        ],
        note: "If you need a specific organising structure, book a call at https://prl.gg/book-a-call/ to confirm what fits your workspace.",
      },
      {
        heading: "Choosing The Right Tool For The Question",
        body: [
          "Each organising tool is strongest for one kind of question. If you are asking how a promotion performed, start from its campaign. If you are asking which channel worked, look at sources. If you are asking who is responsible, use the person filter and the created-by column. If you are asking what you personally need to do today, switch to Mine.",
          "Mixing these up is the most common reason a Links list feels cluttered. A team that agrees which tool answers which question will find that a long list stays readable, because every link carries the same few pieces of context in the same places.",
        ],
      },
      {
        heading: "A Worked Example: One Offer, Organised Properly",
        body: [
          "Consider an illustrative autumn offer shared on Instagram, in a newsletter and on a printed flyer. The links are created into a campaign called Autumn Offer, each with its own place, so the campaign reads as one figure while the Instagram, email and flyer links report separately. Readable slugs such as autumn-ig, autumn-mail and autumn-qr mean a single search for \"autumn\" returns the full set.",
          "Weeks later, a colleague asks who made the flyer link and whether its QR code exists. The created-by column answers the first question and the QR code filter answers the second, without anyone opening the link or sending a message.",
        ],
        note: "The offer, slugs and channels in this example are illustrative.",
      },
      {
        heading: "Signs Your Organisation Needs Attention",
        body: ["A Links list rarely becomes untidy overnight. These signals suggest it is drifting."],
        bullets: [
          "Searches for an offer return links with several unrelated naming styles.",
          "Campaign totals include links that clearly belong to another effort.",
          "The same channel appears under two spellings in the source breakdown.",
          "Nobody can say who is responsible for a link without checking its History.",
          "The \"no clicks yet\" count keeps growing without anyone reviewing it.",
        ],
      },
      {
        heading: "How Organisation Connects To The Rest Of PRL.gg",
        body: [
          "Good organisation pays off far beyond the Links list. Campaign assignment decides what appears in campaign analytics, so a link left outside its campaign is missing from the figure people quote in reports. Consistent sources make the source check and Issues meaningful, because a mismatch only stands out against a clean baseline.",
          "Ownership details support team workflows: when the created-by column and each link's History are reliable, hand-overs and reviews take minutes. Even bulk work benefits, since an export of more than 50 links carries your structure into the next upload, and well-organised rows produce a well-organised set of new links.",
        ],
      },
    ],
    faqs: [
      { q: "How Should A Growing Team Divide Organising Work?", a: "Many teams give one person responsibility for campaign names and saved places, while everyone creates links using them. Central ownership of the conventions keeps the whole list consistent." },
      { q: "What Should I Set Up First In A New Workspace?", a: "Agree a campaign naming convention and a saved list of places in the UTM library. With those two in place, every new link arrives with the context that makes it findable later." },
      { q: "What Is The Fastest Way To Find One Link?", a: "Search the Links list, then narrow it with the person, date or QR code filters if the search returns more than you need." },
      { q: "Can I See Only The Links I Created?", a: "Yes. Switch the Links list to Mine; the numbers, health counts and list all change to show only your links." },
      { q: "Does PRL.gg Support Tags?", a: "Tags were mentioned in earlier copy, but their current status is unconfirmed, so we recommend organising with campaigns, sources and filters." },
      { q: "Can I Organise Links I Have Already Shared?", a: "Yes. Moving a link into a campaign or editing its details does not change the short link people already have." },
    ],
    related: ["product/campaign-management", "organization/search-and-filter-links", "organization/mine-vs-workspace", "organization/organizing-by-source", "organization/organizing-hundreds-of-links"],
    status: "verified",
  },
  {
    slug: "organization/creating-campaigns",
    category: "organization",
    template: "topic",
    title: "Creating Campaigns",
    seoTitle: "Creating A Campaign In PRL.gg",
    description:
      "How to set up a campaign in PRL.gg: choose a clear name, decide on a default coupon code, then add new or existing links so the campaign reports as one.",
    eyebrow: "Campaign Setup",
    intro:
      "Setting up a campaign takes a minute, but a few decisions made at the start save effort later. This page explains what to think about before you create one and how links come to belong to it.",
    audience: "Marketers starting a new promotion, launch or seasonal push.",
    intent: "informational",
    capabilities: ["campaigns", "crediting", "create-link-steps", "utm"],
    sections: [
      {
        heading: "Decide What The Campaign Represents",
        body: [
          "A campaign works best when it maps to one effort with a clear start and end, such as a product launch, a seasonal sale or an event. If you group unrelated links together, the campaign total stops meaning anything useful.",
          "Ask one question before you begin: when someone reads this campaign's total next month, what decision will they make with it? The answer usually tells you which links belong inside.",
        ],
      },
      {
        heading: "Setting It Up",
        body: ["The broad sequence is the same whichever way you work."],
        steps: [
          { title: "Name The Campaign", body: "Choose a name your team will recognise later. Readable names beat internal codes." },
          { title: "Add A Default Coupon Code If Relevant", body: "If the promotion uses one code throughout, set it on the campaign rather than typing it on every link." },
          { title: "Create Or Attach Links", body: "Create new links into the campaign using the campaign picker, or add existing links from inside the campaign with a review step." },
          { title: "Check The Campaign View", body: "Confirm every channel you planned is represented before you start sharing." },
        ],
      },
      {
        heading: "One Picker For Single And Multi-Source Links",
        body: [
          "PRL.gg uses one campaign picker whether you are making a single link or a link for each of several sources. That keeps the campaign assignment consistent when a launch needs a separate link for Instagram, email and WhatsApp.",
        ],
      },
      {
        heading: "Creating Many Campaign Links From A File",
        body: [
          "For larger launches, bulk upload can create slugs, campaigns, UTM sets and QR codes in one pass from a CSV or Excel file. The in-app column guide shows how the campaign is specified for each row.",
        ],
        note: "Example: a launch with links for eight partner sites is a good candidate for a bulk upload rather than eight trips through the create flow.",
      },
      {
        heading: "Common Set-Up Mistakes",
        body: [
          "The most frequent problem is a campaign that is too broad. A campaign called \"Social\" or \"2026\" collects links from unrelated efforts, so its total cannot guide any decision. The opposite mistake, one campaign per channel, splits a single promotion into pieces that must be added up by hand again.",
          "Another is leaving campaign assignment until later. It is easy to promise to tidy up next week, but links made outside a campaign tend to stay there. Choosing the campaign at the moment of creation, through the campaign picker, costs a second and saves a clean-up session.",
        ],
      },
      {
        heading: "A Worked Example: A Product Launch",
        body: [
          "Imagine an illustrative launch for a new running shoe, promoted through Instagram, a newsletter, WhatsApp and a printed in-store card. The team creates a campaign named \"Trail Shoe / Launch / Spring\", sets the launch code as the default coupon, and then creates the links using the several-places option so each channel gets its own slug from the same destination.",
          "Before sharing anything, someone opens the campaign view and counts four links, one for each planned channel. A missing link at this stage takes a minute to add; discovered after the newsletter has gone out, it means a gap in the numbers that cannot be recovered.",
        ],
        note: "Product, channels and campaign name are illustrative.",
      },
      {
        heading: "A Pre-Launch Checklist",
        body: ["Run through these points before the first link is shared."],
        bullets: [
          "The campaign name follows your team's convention and includes a period where relevant.",
          "Every planned channel has its own link inside the campaign.",
          "utm_campaign values on the links match the agreed label, if you align the two.",
          "The default coupon code, if used, is the code customers will actually type.",
          "Destinations load correctly; Test destination in the create flow confirms the page.",
          "Links for printed material point at a page that will still be sensible months from now.",
        ],
      },
      {
        heading: "How A Campaign Connects To The Rest Of PRL.gg",
        body: [
          "Creating a campaign is the first step in a chain. The campaign picker appears whenever someone makes a link, so a well-named campaign is easy to choose and hard to confuse. Campaign analytics then read every link inside it as one total, broken down by source, country and device. If links later need to change groups, moving them asks what should happen to their utm_campaign label, and at the end of the effort the campaign can be archived to keep the picker short.",
          "Thinking about that whole chain at the start, rather than only the creation step, is what separates campaigns that stay useful from ones that need tidying later.",
        ],
      },
    ],
    faqs: [
      { q: "Can I Create A Campaign's Links From A Spreadsheet?", a: "Yes. Bulk upload can create links, slugs, campaigns, UTM sets and QR codes in one pass from a CSV or Excel file, with the in-app column guide showing how the campaign is specified." },
      { q: "How Do I Know The Campaign Is Set Up Correctly?", a: "Open the campaign view and compare its links with your plan. Each planned channel should appear once, with the right destination and tags, before anything is shared." },
      { q: "Can I Add Links To A Campaign After It Has Started?", a: "Yes. New links can be created into it with the campaign picker, and existing links can be added from inside the campaign with a review step." },
      { q: "Do I Need A Campaign Before I Create Links?", a: "No. Links can exist without a campaign and be added to one later from inside the campaign." },
      { q: "Should The Campaign Name Match utm_campaign?", a: "It often helps reporting if they align, but they are separate. PRL.gg lets you keep, set or remove utm_campaign when links move between campaigns." },
      { q: "Can A Campaign Have A Coupon Code?", a: "Yes. Campaigns can carry a default coupon code, which is useful when one code applies across every link in the promotion." },
    ],
    related: ["product/campaign-management", "organization/naming-campaigns", "organization/default-coupon-codes", "guides/build-a-campaign", "resources/campaign-launch-checklist"],
    status: "verified",
  },
  {
    slug: "organization/grouping-links-into-campaigns",
    category: "organization",
    template: "topic",
    title: "Grouping Links Into Campaigns",
    seoTitle: "Add Existing Links To A Campaign",
    description:
      "Bring links you have already created into a PRL.gg campaign from inside the campaign, with a review step you can step back from before anything changes.",
    eyebrow: "Grouping",
    intro:
      "Links are often created before anyone thinks about campaigns. PRL.gg lets you gather those links into a campaign afterwards, without leaving the campaign and without changing the short links already in circulation.",
    audience: "Teams tidying up links made ad hoc, or consolidating a promotion that grew organically.",
    intent: "informational",
    capabilities: ["campaigns", "link-dashboard", "destination-edit"],
    sections: [
      {
        heading: "Why Group After The Fact",
        body: [
          "A social post goes out, a newsletter follows, a partner asks for a link. By the end of the week a promotion has half a dozen links and none of them share a campaign. Grouping them lets you read the effort as a total and stop adding numbers in a spreadsheet.",
        ],
      },
      {
        heading: "How Adding Existing Links Works",
        body: [
          "From inside a campaign you can pick existing links to add. Before anything is saved, PRL.gg shows a review of the selection, and you can step back from that review to adjust it. Nothing about the short links themselves changes; only their campaign assignment does.",
        ],
        steps: [
          { title: "Open The Campaign", body: "Start from the campaign the links should belong to." },
          { title: "Choose The Links", body: "Select the existing links that belong to this effort." },
          { title: "Review The Selection", body: "Check the list; step back if something is missing or included by mistake." },
          { title: "Confirm", body: "The links now report as part of the campaign." },
        ],
      },
      {
        heading: "Things To Check While Grouping",
        body: ["Grouping is a good moment to tidy the links themselves."],
        bullets: [
          "Do the links' utm_campaign values match the campaign, or should they?",
          "Are there links with no clicks yet that no longer need to exist?",
          "Is any link already in another campaign? Moving it is a separate action with its own options.",
        ],
      },
      {
        heading: "Shared Links Stay Valid",
        body: [
          "Because grouping does not alter slugs or destinations, posts, emails and printed QR codes keep working exactly as before. The only visible difference is in your reporting.",
        ],
      },
      {
        heading: "Reading The Campaign Once Links Are Grouped",
        body: [
          "After grouping, the campaign reports as one number, built from every link inside it. Clicks that happened before the links were grouped belong to the links themselves, so the campaign view gives you the whole picture of the effort rather than starting from zero on the day you organised it.",
          "This is a good moment to compare channels. With every link for the promotion in one place, the source breakdown shows which places carried the effort and which barely contributed, and that informs where the next promotion should focus its attention.",
        ],
      },
      {
        heading: "Finding The Links That Belong Together",
        body: [
          "The hardest part of grouping after the fact is gathering the right links. Start in the Links list with Workspace scope, so colleagues' links are included, then search for the offer word your team used in slugs. Narrow further with the date filter to the weeks the promotion ran, and the person filter if one teammate handled most of it.",
          "Sort the results by clicks as a final check. A link with many clicks that you do not recognise deserves a look before it joins the campaign; a link with no clicks may be a draft that never went out and can be left aside.",
        ],
        note: "Illustrative example: searching \"spring\" for the dates of a spring promotion returns seven links, two of which turn out to be last year's. Only the five current ones are added.",
      },
      {
        heading: "Mistakes To Avoid When Grouping",
        body: ["Grouping is low risk, but a few slips make the campaign total misleading."],
        bullets: [
          "Adding links from a different effort because their slugs look similar.",
          "Forgetting links made by colleagues because the list was in Mine scope.",
          "Pulling a link out of another campaign without considering its utm_campaign label.",
          "Grouping test or duplicate links that inflate the link count without adding clicks.",
          "Skipping the review step instead of reading the selection once before confirming.",
        ],
      },
      {
        heading: "Grouping As A Regular Habit",
        body: [
          "Grouping after the fact works best as a short, regular task rather than an occasional rescue. A weekly look at links created in the last seven days, filtered to Workspace scope and sorted by date, shows anything made outside a campaign while everyone still remembers what it was for. Adding those links takes a few minutes; reconstructing a promotion months later can take an afternoon.",
          "Over time, the need for grouping should shrink. If the same people keep creating links outside campaigns, that is a sign to show them the campaign picker in the create flow, or to agree campaign names before a promotion starts so there is something to choose.",
        ],
      },
    ],
    faqs: [
      { q: "How Often Should We Look For Ungrouped Links?", a: "A weekly check of recently created links suits most teams. It catches strays while their purpose is still fresh in people's minds." },
      { q: "Do Clicks From Before Grouping Count Towards The Campaign?", a: "The clicks belong to the links themselves, so once grouped, the campaign view reflects each link's history rather than starting from the day you organised them." },
      { q: "Can I Group Links That Have Expired Or Been Disabled?", a: "Grouping only changes campaign assignment, so it is a reasonable way to bring a finished effort's links together for reporting. Their status stays as it was." },
      { q: "Can I Undo A Selection Before Saving?", a: "Yes. The review step can be stepped back from, so you can change the selection before it is confirmed." },
      { q: "Will Grouping Change My Short Links?", a: "No. Slugs and destinations are unchanged; only the campaign the links belong to is updated." },
      { q: "What If A Link Is Already In Another Campaign?", a: "Moving links between campaigns is its own action, and it asks whether to keep, set or remove the utm_campaign label." },
      { q: "Can I Group Links I Did Not Create?", a: "That depends on your role in the workspace. Roles in PRL.gg decide who can create, edit, disable or view links." },
    ],
    related: ["product/campaign-management", "organization/moving-links-between-campaigns", "guides/add-links-to-a-campaign", "organization/creating-campaigns"],
    status: "verified",
  },
  {
    slug: "organization/archiving-campaigns",
    category: "organization",
    template: "topic",
    title: "Archiving Campaigns",
    seoTitle: "Archiving Finished Campaigns",
    description:
      "Archive a finished PRL.gg campaign to hide it from everyday views while keeping it recoverable, and learn when archiving is better than deleting it.",
    eyebrow: "Archive",
    intro:
      "When a campaign is over, it does not need to sit beside the ones you are running today. Archiving hides a campaign so your working views stay focused on what is current.",
    audience: "Teams with a steady flow of campaigns who want a clean view of active work.",
    intent: "informational",
    capabilities: ["campaigns", "expiry"],
    sections: [
      {
        heading: "What Archiving Does",
        body: [
          "Archiving is the gentle option for a finished campaign. It hides the campaign from your everyday view. It is distinct from deletion, which is permanent and removes the campaign itself.",
          "Archiving is about the campaign, not the links' behaviour. If you also want links to stop redirecting, that is a separate decision made with expiry dates or by disabling the links.",
        ],
      },
      {
        heading: "When To Archive Rather Than Delete",
        body: ["Archive when there is any chance you will want the campaign again."],
        bullets: [
          "Seasonal promotions you expect to compare against next year.",
          "Campaigns whose totals may be asked for in a later report.",
          "Efforts that are paused rather than finished.",
        ],
        note: "Example: a summer sale archived in September can be referred back to when planning the next summer.",
      },
      {
        heading: "Ending The Links As Well",
        body: [
          "A campaign ending often means its links should end too. PRL.gg supports expiry dates that disable a link automatically once they pass, and you can switch any link off instantly. Both leave the short link reissue-free: you can extend or reactivate a link later without sharing a new one.",
        ],
      },
      {
        heading: "A Simple End-Of-Campaign Routine",
        body: ["Many teams settle into a short routine when a campaign closes."],
        steps: [
          { title: "Record The Totals", body: "Read the campaign performance while it is still front of mind." },
          { title: "Decide On The Links", body: "Leave them live, let them expire, or disable them." },
          { title: "Archive The Campaign", body: "Hide it so active campaigns stay easy to scan." },
        ],
      },
      {
        heading: "Why A Tidy Campaign List Matters",
        body: [
          "The campaign picker is used every time someone creates a link. If it lists every campaign the team has ever run, people scroll past dozens of finished efforts and occasionally choose the wrong one. Archiving keeps that list short and current, which quietly reduces mistakes in new links.",
          "It also helps people who join the team later. A newcomer looking at the campaigns view sees what is running now, not a history lesson, and can find their way around the workspace without needing someone to explain which names are still relevant.",
        ],
      },
      {
        heading: "Archive, Delete Or Leave Running: A Decision Guide",
        body: ["When a campaign reaches its end date, three outcomes are possible. Choosing deliberately avoids both clutter and regret."],
        bullets: [
          "Leave it visible if links are still being shared actively or the campaign is only paused for a week or two.",
          "Archive it once the effort is over but its history may be useful for planning, comparison or a later report.",
          "Delete it only if it was a mistake, a duplicate or a test; the links survive and show as \"No campaign\".",
          "If in doubt, archive. It is the reversible-feeling option, whereas deletion cannot be undone.",
        ],
      },
      {
        heading: "A Worked Example: A Year Of Seasonal Campaigns",
        body: [
          "Consider an illustrative shop that runs four seasonal sales a year. Without archiving, by the second year the campaign picker lists eight sales with similar names, and someone eventually creates a winter link into last winter's campaign. With archiving, each sale is hidden once its totals are recorded, so the picker shows only what is live and the mistake has nowhere to happen.",
          "When the next winter sale is planned, the team still has last year's totals in their notes and the old links intact, so they can compare the two efforts without rebuilding anything.",
        ],
        note: "The shop and its schedule are illustrative.",
      },
      {
        heading: "Mistakes To Avoid When Archiving",
        body: ["Archiving is simple, but a few habits make it more useful."],
        bullets: [
          "Archiving before reading the totals, then needing them for a report the following week.",
          "Assuming archiving stops the links; set expiry dates or disable links separately if they should end.",
          "Archiving a campaign that is only paused, so teammates cannot find it when it resumes.",
          "Leaving finished campaigns unarchived for months, which lets the picker grow long again.",
          "Deleting instead of archiving to tidy up, and losing a campaign someone later wanted.",
        ],
      },
    ],
    faqs: [
      { q: "Who Should Decide When A Campaign Is Archived?", a: "Usually whoever owns the campaign, once its totals are recorded. Agreeing this avoids a campaign being archived while a colleague still relies on it." },
      { q: "Do Archived Campaigns Still Appear In The Campaign Picker?", a: "Archiving hides a campaign from everyday views, which is why it keeps the picker focused on current efforts. Check in the app if you need to find an archived campaign again." },
      { q: "Should I Archive A Campaign Whose Links Are Printed?", a: "Yes, if the effort has finished. Archiving the campaign does not affect the links, so printed QR codes keep working until you decide otherwise." },
      { q: "Does Archiving A Campaign Disable Its Links?", a: "Archiving hides the campaign. To stop links redirecting, set an expiry date or disable them; that is a separate step." },
      { q: "Is Archiving Permanent?", a: "No. Archiving is the way to hide a campaign; permanent removal is done by deleting it instead." },
      { q: "Should I Archive Or Delete An Old Campaign?", a: "Archive if you may want to look at it again. Delete only when you are sure the grouping is no longer needed; the links themselves are kept either way." },
      { q: "Can I Still Read An Archived Campaign's Results?", a: "Archiving is described as hiding the campaign from everyday views rather than removing it, and the links keep their own analytics. Record the totals you need before archiving if they matter for a report." },
    ],
    related: ["organization/deleting-campaigns", "organization/cleaning-up-old-links", "product/link-expiration", "product/campaign-management"],
    status: "verified",
  },
  {
    slug: "organization/deleting-campaigns",
    category: "organization",
    template: "topic",
    title: "Deleting Campaigns",
    seoTitle: "What Happens When You Delete A Campaign",
    description:
      "Deleting a PRL.gg campaign is permanent, but its links are not removed. They stay in your workspace and are shown as No campaign. Here is what to expect.",
    eyebrow: "Delete",
    intro:
      "Deleting a campaign removes the grouping for good. It does not remove the links inside it. Those links keep working and simply become \"No campaign\".",
    audience: "Workspace members tidying up campaigns created by mistake or no longer needed.",
    intent: "informational",
    capabilities: ["campaigns", "link-dashboard"],
    sections: [
      {
        heading: "The Short Answer",
        body: [
          "When you delete a campaign permanently, PRL.gg keeps every link that was in it. The links lose their campaign assignment and appear as \"No campaign\" in your Links list. Their slugs, destinations, QR codes and settings are not touched by the deletion.",
        ],
      },
      {
        heading: "What Changes And What Does Not",
        body: ["It helps to be precise about the effect before you confirm."],
        bullets: [
          "Removed: the campaign itself and the grouping it provided.",
          "Kept: every link that belonged to it, still redirecting as before.",
          "Kept: each link's own settings, such as protection or expiry.",
          "Changed: the links now show as \"No campaign\".",
        ],
      },
      {
        heading: "When Deletion Is The Right Call",
        body: [
          "Deletion suits campaigns that were set up by mistake, duplicated, or never used. For campaigns that ran and might be referred to again, archiving is the safer choice because it hides the campaign without removing it.",
        ],
        note: "Example: a test campaign created while learning the product is a reasonable thing to delete.",
      },
      {
        heading: "Rehoming The Links Afterwards",
        body: [
          "If the links still belong to an ongoing effort, add them to another campaign. You can filter the Links list to find them, then add them from inside the destination campaign with its review step. Alternatively, move links between campaigns before deleting, which also lets you decide what happens to their utm_campaign label.",
        ],
      },
      {
        heading: "A Pre-Deletion Checklist",
        body: ["Because deletion is permanent, a short check is worthwhile."],
        bullets: [
          "Have you recorded any campaign totals you may need for reporting?",
          "Should any of the links move to another campaign first?",
          "Does anyone else on the team rely on this campaign in their reports?",
          "Would archiving achieve the same goal with less risk?",
        ],
        note: "If the answer to the last question is yes, archive rather than delete. You can always delete later, but you cannot undo a deletion.",
      },
      {
        heading: "A Worked Example: Cleaning Up A Duplicate",
        body: [
          "Suppose two teammates each set up a campaign for the same illustrative webinar, one called \"Webinar / Pricing / May\" and one called \"Pricing webinar May\". Links are split between them, so neither total is right.",
          "The tidy fix is to choose the name that follows your convention and keep that campaign. Move the links from the duplicate into it, choosing to set utm_campaign to the surviving label so external reports line up. Once the duplicate is empty, delete it. Nothing that was shared stops working, and the one remaining campaign now reports the whole webinar.",
        ],
        note: "Campaign names in this example are illustrative.",
      },
      {
        heading: "Deleting Safely, Step By Step",
        body: ["A calm sequence keeps a permanent action from causing surprises."],
        steps: [
          { title: "Read The Campaign Total", body: "Note the figures you may need later, since the campaign-level total goes with the campaign." },
          { title: "Decide Where The Links Should Live", body: "Move any that belong to a continuing effort, choosing what happens to their utm_campaign label." },
          { title: "Tell The People Who Report On It", body: "A missing campaign in a regular report looks like an error unless people know it was removed on purpose." },
          { title: "Delete", body: "Confirm the deletion. Remaining links show as \"No campaign\" and keep redirecting." },
        ],
      },
      {
        heading: "Archive Or Delete: Weighing The Choice",
        body: [
          "Both actions clear a campaign from everyday views, so the real question is whether you might want it back. Archiving leaves room for that; deletion does not. Deletion is also final for the campaign-level total, which is assembled from the links in the group and disappears with it.",
          "In practice, deletion is best reserved for groupings that never meant anything: a test made while learning the product, a duplicate created by accident, or a campaign set up for an effort that was cancelled before any link was shared. For everything else, archiving gives the same tidy result without closing any doors. If you find yourself hesitating, that hesitation is usually the answer.",
        ],
      },
    ],
    faqs: [
      { q: "Can I Delete A Campaign That Still Has Active Links?", a: "Deletion is documented as keeping the links, which continue redirecting as \"No campaign\". Consider moving them to a continuing campaign first so they still appear in a campaign total." },
      { q: "How Do I Find The Links That Became \"No Campaign\"?", a: "Search or filter the Links list; the links keep their slugs, so searching for the offer word in their slugs is usually the quickest route back to them." },
      { q: "Will My Short Links Stop Working If I Delete Their Campaign?", a: "No. The links stay and keep redirecting. They are shown as \"No campaign\"." },
      { q: "Can I Recover A Deleted Campaign?", a: "Deletion is described as permanent. If you might need the campaign again, archive it instead." },
      { q: "Is utm_campaign Removed From Links When The Campaign Is Deleted?", a: "PRL.gg documents the keep, set or remove choice for moving links between campaigns. If the label matters, move the links before deleting so you control it." },
      { q: "Who Can Delete A Campaign?", a: "Permissions in PRL.gg come from roles configured in Roles & access. If you cannot see the delete option, ask an owner or admin in your workspace to check what your role allows." },
      { q: "Do The Links Keep Their Analytics After The Campaign Is Gone?", a: "The links themselves are kept, so their own click history stays with them. What disappears is the campaign grouping and the campaign-level total built from those links." },
    ],
    related: ["organization/archiving-campaigns", "organization/moving-links-between-campaigns", "product/campaign-management", "organization/cleaning-up-old-links"],
    status: "verified",
  },
  {
    slug: "organization/moving-links-between-campaigns",
    category: "organization",
    template: "topic",
    title: "Moving Links Between Campaigns",
    seoTitle: "Move Links Between Campaigns And Keep UTMs Right",
    description:
      "Move short links from one PRL.gg campaign to another and choose whether to keep, set or remove their utm_campaign label so external reports stay accurate.",
    eyebrow: "Moving Links",
    intro:
      "Links sometimes end up in the wrong campaign, or an effort gets reorganised halfway through. Moving them is straightforward; the interesting decision is what happens to the utm_campaign label on each destination.",
    audience: "Marketers who report in both PRL.gg and an external analytics tool.",
    intent: "informational",
    capabilities: ["campaigns", "utm"],
    sections: [
      {
        heading: "Two Kinds Of Campaign",
        body: [
          "Inside PRL.gg, a campaign is the group a link belongs to. On the destination URL, utm_campaign is a parameter your web analytics reads. They often share a name, but they live in different places, and changing one does not automatically mean you want to change the other.",
        ],
      },
      {
        heading: "The Three Choices",
        body: ["When you move links, PRL.gg lets you decide what to do with their utm_campaign label."],
        bullets: [
          "Keep: the label stays as it is. Useful when historic reporting should stay continuous.",
          "Set: the label is changed, typically to match the new campaign.",
          "Remove: the label is taken off the destination.",
        ],
      },
      {
        heading: "Choosing The Right Option",
        body: [
          "Keep the label if your external analytics already has weeks of data under the old name and splitting it would confuse the report. Set a new label if the link genuinely belongs to a different effort from now on. Remove it only when the campaign parameter is no longer meaningful for that destination.",
        ],
        note: "Example: links moved from \"Spring Launch\" to \"Spring Launch EU\" might be set to a new label so the regional split shows in external reports.",
      },
      {
        heading: "What Stays The Same",
        body: [
          "Moving does not change the slug people click. Shared posts and printed QR codes continue to work, because the code encodes the short link rather than the destination.",
        ],
      },
      {
        heading: "Telling The Team About A Move",
        body: [
          "Moves affect anyone who reports on either campaign. A campaign total that drops overnight can look like a performance problem when it is really a reorganisation. A short note to the people who read the reports, saying which links moved and which label option you chose, prevents a lot of confusion.",
          "If you are unsure later what happened, each link's History records who changed what and when, including the previous values. That makes it straightforward to reconstruct a reorganisation weeks after it took place.",
        ],
      },
      {
        heading: "A Worked Example: Splitting A Campaign By Region",
        body: [
          "An illustrative spring launch started as one campaign, then the team decided to report European activity separately. They create a second campaign for the European effort and move the relevant links into it.",
          "For links that have only just been shared, they choose Set, so web analytics shows the new regional label from now on. For two links that have already run for a month, they choose Keep, because splitting those links' history across two labels would make the external report harder to read than leaving it continuous. The decision is made per move, so both choices can coexist sensibly.",
        ],
        note: "Campaigns and timings here are illustrative.",
      },
      {
        heading: "Common Mistakes When Moving Links",
        body: ["Moves are simple, which makes it easy to rush them."],
        bullets: [
          "Choosing Set without telling whoever reads the external analytics, who then sees a new label appear mid-month.",
          "Choosing Remove on links whose destinations rely on utm_campaign for reporting.",
          "Moving a link that is still being actively promoted under the old campaign's name.",
          "Forgetting that the old campaign's total will drop by the moved links' clicks.",
          "Moving links one at a time when a single deliberate move of the group would be clearer in the record.",
        ],
      },
      {
        heading: "Moving Links, Step By Step",
        body: ["A deliberate sequence keeps both PRL.gg and your external reports accurate."],
        steps: [
          { title: "Find The Links", body: "Search or filter the Links list, or start from the campaign they currently sit in." },
          { title: "Choose The Destination Campaign", body: "Pick the campaign the links now belong to; create it first if it does not exist yet." },
          { title: "Decide On The Label", body: "Choose Keep, Set or Remove for utm_campaign, thinking about who reads the external analytics." },
          { title: "Confirm And Check", body: "Open both campaigns to confirm the links moved and the totals look as expected." },
          { title: "Let People Know", body: "Tell anyone who reports on either campaign what moved and which label option you chose." },
        ],
      },
    ],
    faqs: [
      { q: "Should I Move Links Or Create New Ones?", a: "Move links when the same shared link now belongs to a different effort. Create new links when you need separate tracking from this point onwards while keeping the old link's history intact." },
      { q: "Does Moving A Link Change The Page Visitors Land On?", a: "The destination page stays the same. Only the utm_campaign label on it changes, and only if you choose Set or Remove." },
      { q: "Does Moving A Link Change Its Short URL?", a: "No. The slug stays the same; only the campaign and, if you choose, the utm_campaign label change." },
      { q: "Can I Move Several Links At Once?", a: "PRL.gg documents moving links between campaigns with the keep, set or remove choice; you can also edit groups of links together from the Links list." },
      { q: "Will Analytics In PRL.gg Follow The Link?", a: "The link's own analytics stay with the link. Campaign totals reflect which campaign it belongs to." },
      { q: "What If I Am Unsure Which Option To Pick?", a: "Keep is the least disruptive choice, because nothing on the destination changes." },
      { q: "Is A Move Recorded Anywhere?", a: "Yes. Each link's History records who changed what and when, along with the previous values." },
    ],
    related: ["organization/grouping-links-into-campaigns", "product/campaign-management", "product/utm-tracking", "organization/deleting-campaigns"],
    status: "verified",
  },
  {
    slug: "organization/default-coupon-codes",
    category: "organization",
    template: "topic",
    title: "Default Coupon Codes",
    seoTitle: "Default Coupon Codes On Campaigns",
    description:
      "Set one default coupon code on a PRL.gg campaign so every link in it credits the same code, then see top coupons in your dashboard, Analytics and reports.",
    eyebrow: "Coupons",
    intro:
      "Many promotions revolve around a single code. A campaign in PRL.gg can carry a default coupon code, so the code is recorded consistently instead of being retyped link by link.",
    audience: "E-commerce and retail marketers running code-based promotions.",
    intent: "informational",
    capabilities: ["campaigns", "crediting", "link-dashboard", "analytics"],
    sections: [
      {
        heading: "How Coupon Crediting Works In PRL.gg",
        body: [
          "PRL.gg can credit links to coupons using the utm_coupon_code parameter, alongside crediting to referrers and affiliates. The Links list has a Coupon column, and the dashboard, Analytics and reports show top coupons.",
          "A default coupon code on a campaign applies that idea at campaign level: one code associated with the whole effort.",
        ],
      },
      {
        heading: "When A Default Code Helps",
        body: ["A campaign-level code is most useful when the promotion is built around one offer."],
        bullets: [
          "A sitewide seasonal discount shared across many channels.",
          "An event code printed on flyers and repeated in email.",
          "A launch offer that every partner promotes identically.",
        ],
        note: "Example: a campaign called Winter Sale with the default code WINTER. Names and codes here are illustrative.",
      },
      {
        heading: "When To Use Separate Codes Instead",
        body: [
          "If each partner or influencer has their own code, a single default will not tell them apart. In that case, credit links individually or use affiliate crediting, which gives each person their own links and clicks in the UTM library's Affiliates tab.",
        ],
      },
      {
        heading: "What PRL.gg Does Not Do",
        body: [
          "PRL.gg records and reports the coupon code attached to links. It does not issue, validate or redeem discount codes in your shop; that remains the job of your e-commerce platform. Reading coupon performance alongside your shop's redemption figures gives the fuller picture.",
        ],
      },
      {
        heading: "Reading Coupon Results Sensibly",
        body: [
          "Coupon reporting in PRL.gg tells you which code is associated with the links people clicked. It is a measure of attention, not of purchases. A code with many clicks but few redemptions in your shop suggests the offer was seen but did not persuade; a code with modest clicks and strong redemptions suggests a smaller, well-matched audience.",
          "Keeping codes simple and memorable also matters, because people often type a code they saw elsewhere. Clear codes reduce the gap between what PRL.gg records and what your checkout sees.",
        ],
      },
      {
        heading: "Setting Up A Coupon Campaign",
        body: ["A short sequence keeps code, campaign and links in agreement."],
        steps: [
          { title: "Confirm The Code With Your Shop Team", body: "Make sure the code exists in your e-commerce platform and will be live for the whole promotion." },
          { title: "Create The Campaign With The Default Code", body: "Enter the code exactly as customers will type it, with the same capitals and characters." },
          { title: "Add The Channel Links", body: "Create or add a link for each place the offer will appear, so each channel reports separately under one campaign." },
          { title: "Check The Coupon Column", body: "Use the Links list's Coupon column to see which code each link is credited to before sharing." },
          { title: "Compare After The Promotion", body: "Read top coupons in PRL.gg next to redemption figures from your shop." },
        ],
      },
      {
        heading: "A Worked Example: One Code, Many Places",
        body: [
          "An illustrative homeware shop runs a weekend offer with the code COSY. The campaign carries COSY as its default code, and links go out by email, on Instagram and on a printed card in parcels. After the weekend, PRL.gg shows clicks for the campaign and for each channel, with COSY among the top coupons.",
          "The shop's own platform reports how many orders used COSY. Putting the two side by side shows how much attention the offer drew and how much of it converted, which neither system can show alone.",
        ],
        note: "Shop, code and channels are illustrative.",
      },
      {
        heading: "Mistakes To Avoid With Coupon Campaigns",
        body: ["Coupon reporting is easy to undermine with small slips."],
        bullets: [
          "Setting a default code that differs slightly from the one in your shop, such as different capitals.",
          "Using one default code when partners each have their own, which hides who drove the interest.",
          "Treating coupon clicks as redemptions instead of comparing them with your shop's figures.",
          "Forgetting to end the promotion's links when the code expires, so visitors arrive with an invalid offer.",
          "Choosing codes that are hard to type, which widens the gap between attention and use.",
        ],
        note: "Expiry dates on links can be set to match the end of an offer, so links stop redirecting when the code stops working.",
      },
    ],
    faqs: [
      { q: "Can Affiliates And A Default Coupon Be Combined?", a: "Yes. Links can be credited to affiliates with utm_affiliate while the campaign carries a default coupon code. Use separate codes per affiliate if you need to compare their coupon results." },
      { q: "What If The Code Changes Halfway Through A Promotion?", a: "Treat the new code as a separate effort where possible, so reports for each code stay distinct. Mixing two codes under one default makes the coupon figures hard to interpret." },
      { q: "Does PRL.gg Create Discount Codes?", a: "No. It records the coupon code associated with links and campaigns and reports on it. Your shop issues and redeems the code." },
      { q: "Where Do I See Coupon Performance?", a: "The Links list has a Coupon column, and the dashboard, Analytics and reports show top coupons." },
      { q: "Can Different Links In One Campaign Use Different Codes?", a: "Links can be credited to coupons individually. If codes differ by partner, individual or affiliate crediting is clearer than a single default." },
      { q: "Is A Default Coupon Code Required On Every Campaign?", a: "No. It is optional and only worth setting when one code genuinely applies across the whole campaign." },
      { q: "Which Parameter Carries The Coupon Code?", a: "PRL.gg credits links to coupons using the utm_coupon_code parameter, alongside utm_referral for referrers and utm_affiliate for affiliates." },
    ],
    related: ["product/referral-and-affiliate-tracking", "product/campaign-management", "organization/creating-campaigns", "guides/credit-a-link-to-an-affiliate"],
    status: "verified",
  },
  {
    slug: "organization/search-and-filter-links",
    category: "organization",
    template: "topic",
    title: "Search And Filter Links",
    seoTitle: "Search And Filter Your Short Links",
    description:
      "Find any short link quickly in PRL.gg: search the Links list, filter by person, date and QR code, and sort by clicks or unique visitors to narrow results.",
    eyebrow: "Search",
    intro:
      "The Links list is where every link in your workspace lives. Search gets you close; filters and sorting get you exactly there.",
    audience: "Anyone who needs to locate a specific link, or a specific kind of link, in a busy workspace.",
    intent: "informational",
    capabilities: ["link-dashboard", "link-status", "workspaces"],
    sections: [
      {
        heading: "The Filters Available",
        body: ["The Links list offers a focused set of filters that cover the most common questions."],
        bullets: [
          "Person: links created by a particular teammate.",
          "Date: links from a particular period.",
          "QR code: whether a link's QR code has been made.",
          "Unique visitors: a sortable, filterable column next to Clicks.",
        ],
      },
      {
        heading: "Combining Search With Scope",
        body: [
          "Before searching, check the Mine / Workspace switch at the top of Links. With Mine selected you search only your links; with Workspace you search the team's. Many \"I cannot find it\" moments are simply the wrong scope.",
        ],
      },
      {
        heading: "Searches Worth Knowing",
        body: ["A few patterns cover most everyday needs."],
        steps: [
          { title: "Find A Link You Remember By Name", body: "Search for part of the slug, for example the word you chose for it." },
          { title: "Find A Colleague's Recent Work", body: "Switch to Workspace, filter by person and by date." },
          { title: "Find Links Missing A Printed Code", body: "Filter by QR code to see which links have no QR code made yet." },
          { title: "Find Underperformers", body: "Sort by clicks or unique visitors, or check the \"no clicks yet\" count in the At a glance row." },
        ],
      },
      {
        heading: "Reading Status While You Search",
        body: [
          "Each link shows whether it is Active, Expired, Protected or Disabled, and who created and last edited it. That means the results list often answers the follow-up question without opening the link.",
        ],
        note: "Example: searching \"summer\" in Workspace scope might reveal both this year's active links and last year's expired ones, side by side.",
      },
      {
        heading: "Making Links Easier To Find In Future",
        body: [
          "Search is only as good as the names it searches. Links with readable custom slugs are far easier to find than links made of random characters, and links created into a campaign can be found through the campaign as well as through search.",
          "A little care at creation time therefore pays off every time someone looks for the link later. If your team agrees a slug pattern, such as the offer name followed by a short channel suffix, a single search word will usually bring back every link for that offer.",
        ],
      },
      {
        heading: "A Worked Example: Answering A Manager's Question",
        body: [
          "Suppose a manager asks which links a colleague created last month that have not had a single click. Switch the Links list to Workspace, filter by that colleague and by last month's dates, then sort by clicks so the links with none rise to one end. The answer is on screen in under a minute, and each row already shows its status and who last edited it.",
          "The same pattern answers many variations: swap the person, swap the dates, or sort by unique visitors instead of clicks to see which links reached the most people rather than the most taps.",
        ],
        note: "The scenario is illustrative; the filters and sorting described are those documented for the Links list.",
      },
      {
        heading: "When Search Comes Back Empty",
        body: ["An empty result usually has a simple cause. Check these in order."],
        bullets: [
          "Scope: you may be in Mine while the link belongs to a colleague.",
          "Filters: a person or date filter left over from an earlier search narrows every new one.",
          "Wording: the slug may use an abbreviation or a different spelling from the one you remember.",
          "Timing: the link may have been made outside the date range you chose.",
          "Existence: if none of these explain it, the link may never have been created, which is worth confirming with whoever was meant to make it.",
        ],
      },
      {
        heading: "What To Look At Regularly",
        body: [
          "Search is usually reactive, but the same filters support a light weekly review. Sort by clicks to see what is carrying attention and what is not. Filter by QR code before any print deadline to confirm codes exist for every link that needs one. Filter by date for the last week in Workspace scope to see what the team created, and glance at the status labels for anything Expired or Disabled that should still be live.",
          "Five minutes of this each week turns the Links list from a place you search in a hurry into one you already understand, which makes the urgent searches rarer.",
        ],
      },
    ],
    faqs: [
      { q: "Is Search The Quickest Way To Reach A Campaign's Links?", a: "When you know the effort, opening the campaign is usually quicker. Search is better when you remember part of a slug but not which campaign the link sits in." },
      { q: "Can I Filter By Status, Such As Expired Links?", a: "Every link shows its status, Active, Expired, Protected or Disabled, in the list. The documented filters are person, date and QR code, so status is read from the results rather than set as a filter." },
      { q: "Do Search Results Respect The Mine / Workspace Switch?", a: "Yes. The switch decides which links the list contains, so a search in Mine scope only looks through your own links." },
      { q: "Can I Filter Links By Who Made Them?", a: "Yes. The Links list can be filtered by person, and each link shows who created and last edited it." },
      { q: "Why Can I Not Find A Teammate's Link?", a: "Check the Mine / Workspace switch. In Mine scope, only your own links appear." },
      { q: "Can I Sort By Unique Visitors?", a: "Yes. Unique visitors sit next to Clicks and can be sorted and filtered." },
      { q: "Can I Search By Campaign?", a: "Campaigns have their own view, which lists the links inside them. Starting from the campaign is often quicker than searching when you know which effort a link belongs to." },
    ],
    related: ["product/link-organization", "organization/mine-vs-workspace", "organization/link-ownership", "organization/organizing-hundreds-of-links"],
    status: "verified",
  },
  {
    slug: "organization/mine-vs-workspace",
    category: "organization",
    template: "topic",
    title: "Mine Vs Workspace",
    seoTitle: "The Mine / Workspace Switch Explained",
    description:
      "PRL.gg's Mine / Workspace switch changes the Links list, numbers and health counts between your own links and your whole team's. Here is when to use each.",
    eyebrow: "Scope",
    intro:
      "At the top of Links sits a simple switch: Mine or Workspace. It changes everything below it, so knowing which one you are looking at is the first step to reading the page correctly.",
    audience: "Members of shared PRL.gg workspaces.",
    intent: "informational",
    capabilities: ["workspaces", "link-dashboard", "team"],
    sections: [
      {
        heading: "What The Switch Changes",
        body: [
          "Links in PRL.gg belong to a workspace. The Mine / Workspace switch decides whether you see just the links you are responsible for or every link the team has made. It changes the numbers in the At a glance row, the health counts and the list itself.",
        ],
      },
      {
        heading: "When To Use Mine",
        body: ["Mine is your personal view of a shared space."],
        bullets: [
          "Checking how your own links performed this week.",
          "Finding links you made without wading through colleagues' work.",
          "Reviewing your links ending soon or with no clicks yet.",
        ],
      },
      {
        heading: "When To Use Workspace",
        body: ["Workspace is the view for coordination and reporting."],
        bullets: [
          "Reporting on everything the team shared in a period.",
          "Checking whether someone already made a link before creating a duplicate.",
          "Reviewing a colleague's links, filtered by person.",
        ],
        note: "Example: a team lead might start each Monday in Workspace for the overview, then switch to Mine to plan their own tasks.",
      },
      {
        heading: "How It Relates To Roles",
        body: [
          "The switch changes what you are looking at; it does not change what you are allowed to do. Permissions to create, edit, disable or view links come from roles (Owner, Admin, Manager, Member, Viewer) configured in Roles & access.",
          "The workspace timezone setting also matters here: it decides where dashboard days begin and end, which affects the 7, 30 and 90 day figures in either view.",
        ],
      },
      {
        heading: "Avoiding Misread Numbers",
        body: [
          "The most common confusion is comparing figures taken in different scopes. If one person reads the clicks total in Mine and another reads it in Workspace, they will disagree and both be right. When sharing numbers with colleagues, say which scope they came from.",
          "The same applies to the health counts. Links with no clicks yet or ending soon in Mine are your responsibility; the same counts in Workspace show the team's overall position and are more useful for a lead deciding where help is needed.",
        ],
      },
      {
        heading: "A Worked Example: One Person, Two Views",
        body: [
          "An illustrative marketer starts the day in Mine. The At a glance row shows that two of her links are ending soon and one has no clicks yet, so she extends one, retires the other and checks the destination of the third. That is her own to-do list, free of everyone else's links.",
          "Later she prepares the weekly team update. She switches to Workspace, reads the team's clicks and visitors for the last 7 days, and notes which link was the top performer across everyone's work. In her update she labels the figures as workspace-wide, so nobody compares them with the personal numbers she mentioned earlier.",
        ],
        note: "The person and her links are illustrative.",
      },
      {
        heading: "A Short Routine For Shared Workspaces",
        body: ["Many teams find a simple rhythm helps everyone use the switch well."],
        steps: [
          { title: "Start Personal", body: "Open Links in Mine to handle anything ending soon or not yet clicked." },
          { title: "Check Before Creating", body: "Switch to Workspace and search before making a new link, so you do not duplicate a colleague's." },
          { title: "Report In Workspace", body: "Take team figures from Workspace and say so when sharing them." },
          { title: "Return To Mine", body: "Switch back so your next session begins with your own links." },
        ],
      },
      {
        heading: "Mistakes The Switch Helps You Avoid",
        body: ["Used deliberately, the switch prevents several everyday errors."],
        bullets: [
          "Creating a duplicate link because a search in Mine did not show a colleague's existing one.",
          "Reporting personal figures as if they were the team's, or the reverse.",
          "Missing a teammate's link that is ending soon because you only ever look at Mine.",
          "Concluding that a link has vanished when it simply belongs to someone else.",
          "Comparing this week's Workspace numbers with last week's Mine numbers and seeing a false trend.",
        ],
        note: "A simple rule helps: search and report in Workspace, act on your own tasks in Mine.",
      },
    ],
    faqs: [
      { q: "Does Mine Include Links I Edited But Did Not Create?", a: "Our published material describes Mine as the links you are responsible for. If you need links you edited, use Workspace and check the edited-by details on each link." },
      { q: "Does The Switch Remember My Choice?", a: "Behaviour between sessions is not described in our published material, so glance at the switch whenever you open Links before reading the numbers." },
      { q: "Can I See A Specific Colleague's Links Without Workspace?", a: "Use Workspace with the person filter. Mine only ever shows your own links." },
      { q: "Does The Switch Affect The Numbers At The Top Of Links?", a: "Yes. The At a glance numbers, health counts and the list all follow the switch." },
      { q: "Can A Viewer See Workspace Links?", a: "Roles decide who can create, edit, disable or view links. Ask your workspace owner or admin what your role allows." },
      { q: "Why Do My Daily Figures Look Shifted?", a: "Dashboard days follow the workspace timezone setting, which may differ from your own." },
      { q: "Which View Should I Use When Reporting To My Manager?", a: "Use Workspace for team-wide reporting and Mine for your own contribution, and say which one the figures came from so they are compared fairly." },
    ],
    related: ["organization/link-ownership", "organization/search-and-filter-links", "product/team-link-management", "organization/team-link-workflows"],
    status: "verified",
  },
  {
    slug: "organization/bulk-editing-links",
    category: "organization",
    template: "topic",
    title: "Bulk Editing Links",
    seoTitle: "Edit Many Short Links At Once",
    description:
      "Change shared details across a group of PRL.gg links in one go: edit common fields, add places, and untick any link you want to leave out of the change.",
    eyebrow: "Group Edits",
    intro:
      "When ten links need the same change, opening each one is slow and error-prone. PRL.gg lets you edit a whole group from the Links list.",
    audience: "Teams maintaining sets of related links, such as one link per channel for a single offer.",
    intent: "informational",
    capabilities: ["link-dashboard", "utm", "link-history"],
    sections: [
      {
        heading: "What A Group Edit Can Do",
        body: ["From the Links list you can select a group and work on it together."],
        bullets: [
          "Change details the links share.",
          "Add places (sources) so the group gains new channel links.",
          "Untick individual links to exclude them from the change.",
        ],
      },
      {
        heading: "Typical Reasons To Edit A Group",
        body: [
          "Group edits shine when a set of links was created together and must stay consistent. A shared detail changes, a new channel is added to the plan, or one link turns out to need different treatment from the rest.",
        ],
        note: "Example: an offer shared to Instagram, email and WhatsApp gains a LinkedIn post late in the week. Adding the place to the group creates the missing channel link alongside the others.",
      },
      {
        heading: "A Careful Way To Work",
        body: ["Group changes are powerful, so a short check helps."],
        steps: [
          { title: "Narrow The List First", body: "Use search and filters so only the intended links are selected." },
          { title: "Review The Selection", body: "Untick anything that should not change." },
          { title: "Make The Change", body: "Edit the shared details or add places." },
          { title: "Spot-Check Afterwards", body: "Open one or two links and confirm the result." },
        ],
      },
      {
        heading: "Every Change Is Recorded",
        body: [
          "Each link keeps a History of who changed what, when, and what it was before. If a group edit goes further than intended, the history shows the previous values for each link affected.",
        ],
      },
      {
        heading: "Group Edits And Shared Links",
        body: [
          "Changing details on a group does not change the short links people already hold. Posts, messages and printed QR codes keep pointing at the same slugs, so a group edit is a safe way to correct or extend a set of links that is already in circulation.",
          "That said, if the change touches where visitors land, think about everyone who might click in the meantime. Updating a group in one action is better than updating it piece by piece, because visitors never see a half-changed set of links.",
        ],
      },
      {
        heading: "A Worked Example: A Landing Page Moves",
        body: [
          "An illustrative spring offer has six links, one per channel, all pointing at the same landing page. Midway through the promotion the web team moves the page to a new address. Rather than opening six links, the marketer searches for the offer word, confirms that exactly six links are listed, selects them and changes the shared destination in one action.",
          "One of the six, the link on a partner's site, was deliberately pointed at a slightly different page. She unticks it before saving, so it keeps its own destination. Afterwards she opens two of the edited links to confirm the new address, and each link's History records the old one.",
        ],
        note: "The offer and links are illustrative. Check in the app which shared details a group edit covers; if a field is not offered, edit it on each link instead.",
      },
      {
        heading: "Group Edit Or Something Else?",
        body: ["Group edits are one of several ways to change many links. Picking the right one saves effort."],
        bullets: [
          "Use a group edit when existing links share a detail that must change together.",
          "Move links between campaigns when the change is which effort they belong to, so you can decide on their utm_campaign label.",
          "Use bulk upload when you need many new links, each with its own destination.",
          "Edit a single link when only one is different; a group edit for one link adds risk without saving time.",
        ],
      },
      {
        heading: "Mistakes To Avoid With Group Edits",
        body: ["Because one action touches many links, small slips spread quickly."],
        bullets: [
          "Selecting from an unfiltered list and catching links from another effort.",
          "Forgetting to untick the one link that was deliberately different.",
          "Editing in Mine scope and missing colleagues' links that belong to the same set.",
          "Changing details on printed links without considering everyone who will scan them.",
          "Skipping the spot-check, so a mistake is only noticed when reports look wrong.",
        ],
        note: "If something does go wrong, each affected link's History shows the previous values, which makes putting things back straightforward.",
      },
    ],
    faqs: [
      { q: "Should I Tell The Team Before A Group Edit?", a: "For links others rely on, yes. A short note about what changed and why prevents surprises, and the History on each link records the detail." },
      { q: "What Is The Safest Way To Select The Right Links?", a: "Narrow the list with search, the person filter and the date filter first, then review the selection and untick anything that should be left alone before you change it." },
      { q: "Can I Exclude One Link From A Group Edit?", a: "Yes. Untick it before making the change and it is left as it was." },
      { q: "Is A Group Edit The Same As Bulk Upload?", a: "No. Group edits change links that already exist. Bulk upload creates new links from a CSV or Excel file." },
      { q: "Can I See What A Group Edit Changed?", a: "Yes. Each affected link's History shows who changed what, when, and the previous value." },
      { q: "Can Adding A Place To A Group Create New Links?", a: "Yes. Adding places to a group gives the group new channel links alongside the existing ones, so a late addition to the plan does not need a separate creation step." },
      { q: "Who Can Make Group Edits?", a: "That depends on your role. Roles in PRL.gg decide who can create, edit, disable or view links." },
    ],
    related: ["product/link-organization", "organization/search-and-filter-links", "product/bulk-link-creation", "organization/organizing-by-source"],
    status: "verified",
  },
  {
    slug: "organization/organizing-by-source",
    category: "organization",
    template: "topic",
    title: "Organizing By Source",
    seoTitle: "Organising Short Links By Source",
    description:
      "Use sources as an organising axis in PRL.gg: one link per place, saved places in the UTM library, source checks and per-channel reporting that stays tidy.",
    eyebrow: "Sources",
    intro:
      "Campaigns answer \"which effort\". Sources answer \"which channel\". Organising by source gives every place you share a link its own trackable version, and keeps the channel data honest.",
    audience: "Marketers who share the same offer across many channels.",
    intent: "informational",
    capabilities: ["utm", "multi-slugs", "create-link-steps", "issues", "analytics"],
    sections: [
      {
        heading: "One Destination, Many Places",
        body: [
          "PRL.gg lets many slugs point at the same destination, so each channel has its own link and reports separately. On the UTM Tracking step of Create link you can switch between one link and a link for each place.",
        ],
      },
      {
        heading: "Saved Places Keep Sources Consistent",
        body: [
          "The UTM library stores your saved places, each with its usual medium, spots and terms. It can be edited in a table and imported from Excel or CSV. Picking from saved places rather than typing sources by hand stops near-duplicates like \"insta\" and \"instagram\" from splitting your reports.",
        ],
      },
      {
        heading: "Guardrails That Protect The Axis",
        body: ["Two checks help keep source data trustworthy."],
        bullets: [
          "Source check: if the chosen source does not match the URL, PRL.gg warns before saving and offers one-click fixes or \"Keep as it is\".",
          "Issues: when clicks mostly come from a different site than the link's source, PRL.gg raises an issue with options to create a matching link or mark it as expected.",
        ],
      },
      {
        heading: "Sources And Campaigns Together",
        body: [
          "The most readable setups use both axes: a campaign for the effort and a source for each channel within it. Campaign totals then roll up every channel, while the source breakdown shows which places did the work.",
        ],
        note: "Example: a campaign with links for Instagram, email, WhatsApp and a printed QR code reads as one total, with four channel lines beneath it.",
      },
      {
        heading: "Finding Links By Channel",
        body: [
          "When sources are consistent, they become a reliable way to navigate. Search the Links list for a channel word you use in slugs, or review a campaign's source breakdown to jump straight to the link for one place. Either route works only if sources were chosen consistently in the first place.",
          "This is also how gaps become visible. If a campaign has links for four places and your plan listed five, the missing channel stands out immediately, and you can add the place to the group rather than discovering the gap after launch.",
        ],
      },
      {
        heading: "Setting Up Sources As An Organising Axis",
        body: ["A little groundwork makes sources reliable for every link that follows."],
        steps: [
          { title: "List The Places You Share To", body: "Write down every channel the team uses, from social networks to newsletters, partner sites and print." },
          { title: "Agree One Spelling Each", body: "Settle on a single name and case per place so reports never split one channel in two." },
          { title: "Save Them In The UTM Library", body: "Add each place with its usual medium, spots and terms, typing them in the table or importing them from a template." },
          { title: "Create Links From Saved Places", body: "Use a link for each place on the UTM Tracking step, picking from the library rather than typing." },
          { title: "Respond To Warnings And Issues", body: "Treat source checks and mismatch Issues as prompts to correct or confirm, not noise to dismiss." },
        ],
      },
      {
        heading: "What To Measure By Source",
        body: [
          "Once every channel has its own link, the source breakdown becomes the most practical report you have. Compare clicks and unique visitors by source to see which places reach the most people. Look at devices and countries for each source to check that the audience matches what the channel promised.",
          "Over several campaigns, a pattern usually emerges: some places reliably carry promotions while others rarely contribute. That pattern is the evidence for where to spend effort next time, and it only exists if the sources were recorded consistently from the start.",
        ],
        note: "Illustrative example: across three campaigns, a newsletter link might consistently outperform a social post with the same offer. Your own pattern will differ.",
      },
      {
        heading: "Mistakes That Weaken Source Data",
        body: ["Source data degrades quietly. These are the usual causes."],
        bullets: [
          "Typing a source freshly instead of picking a saved place, creating a near-duplicate.",
          "Sharing one link in several places, so its clicks cannot be attributed to any of them.",
          "Pressing \"Keep as it is\" on every source check without reading it.",
          "Leaving mismatch Issues unresolved until nobody remembers whether they were intended.",
          "Naming channels inside the campaign name instead of using sources.",
        ],
      },
    ],
    faqs: [
      { q: "Who Should Maintain Saved Places?", a: "One person, ideally. A single owner keeps spellings consistent and decides when a new place is genuinely needed rather than a variation of an existing one." },
      { q: "Do I Need A Separate Link For Every Place?", a: "For channels you want to measure, yes. Many slugs can point at the same destination, so giving each place its own link costs nothing and keeps the channel data separate." },
      { q: "What Is A Place In PRL.gg?", a: "A place is a source where you share links, saved in the UTM library with its usual medium, spots and terms." },
      { q: "Can I Import My Existing List Of Sources?", a: "Yes. Saved places can be imported from an Excel or CSV template." },
      { q: "What Happens If A Link's Clicks Come From The Wrong Channel?", a: "PRL.gg raises an issue on the Issues page and in the Links list, with options to create a matching link or mark it as expected." },
      { q: "Should A Source Be Part Of The Campaign Name?", a: "No. Keep the campaign for the effort and the source for the channel, so the campaign total covers every place at once." },
    ],
    related: ["bulk/importing-utm-places", "guides/create-links-for-several-sources", "product/utm-tracking", "guides/fix-a-source-mismatch", "product/link-organization"],
    status: "verified",
  },
  {
    slug: "organization/agency-client-separation",
    category: "organization",
    template: "use-case",
    title: "Agency Client Separation",
    seoTitle: "Keeping Agency Clients Separate In PRL.gg",
    description:
      "How agencies can keep each client's links apart in PRL.gg using campaigns, naming, roles and filters, plus what to confirm with the PRL.gg team first.",
    eyebrow: "Agencies",
    intro:
      "Agencies juggle links for several clients at once, and mixing them up is costly. This page sets out the documented tools that help keep clients apart, and is candid about the questions to confirm before you commit to a structure.",
    audience: "Agencies and freelancers managing links for several clients.",
    intent: "commercial",
    capabilities: ["campaigns", "workspaces", "team", "link-dashboard", "analytics"],
    sections: [
      {
        heading: "Separating Clients With Campaigns",
        body: [
          "Campaigns are the documented way to group links in PRL.gg, and campaign-level analytics give each group its own totals. A clear naming convention that starts with the client name makes each client's campaigns easy to spot and filter.",
        ],
        note: "Example convention: \"Acme / Spring Launch\" and \"Northwind / Spring Launch\". The client names are illustrative.",
      },
      {
        heading: "Controlling Who Can Do What",
        body: [
          "Roles in PRL.gg (Owner, Admin, Manager, Member, Viewer) decide who can create, edit, disable or view links. Per-person activity and created-by details make it clear which account manager is handling which links.",
        ],
      },
      {
        heading: "Reporting Each Client On Its Own",
        body: [
          "Because analytics are available per campaign, you can read a client's campaign as one number and break it down by source, country and device. The Overview performance chart can compare against the previous span or the same months last year, which suits monthly client reporting.",
        ],
      },
      {
        heading: "What To Confirm Before You Decide",
        body: ["Some agency questions are not answered by published material, so we do not guess at them here."],
        bullets: [
          "Whether you should use one workspace per client or one workspace for the agency.",
          "Whether clients can be given their own access to only their links.",
          "How subscription plans apply to agencies running several workspaces.",
        ],
        note: "Book a call at https://prl.gg/book-a-call/ to discuss the setup that fits your agency.",
      },
      {
        heading: "Habits That Prevent Mix-Ups",
        body: [
          "Whatever structure you settle on, a few habits do most of the work. Always choose the client's campaign at the moment of creation. Include a client word in slugs that clients will see, so a link is recognisable in a report. Check created-by details when a link looks unfamiliar, and use the History of each link to see what changed before you edit it.",
          "Finally, review each client's campaigns before sending a report. A two-minute look for stray links is quicker than explaining an error to a client afterwards.",
        ],
      },
      {
        heading: "A Worked Example: Two Clients, One Launch Week",
        body: [
          "An illustrative agency is launching spring promotions for two clients in the same week. Each client's links are created into its own campaign, named with the client first, and every slug starts with a short client word. When the account manager for one client searches for that word, only that client's links appear, and the campaign total gives her the figure she needs for the client's weekly report.",
          "Midweek, a link appears in the wrong client's campaign. The created-by column shows who made it, the History shows when, and moving it to the correct campaign, with the utm_campaign label set to match, fixes the reports before either client sees them.",
        ],
        note: "The agency, clients and timings are illustrative.",
      },
      {
        heading: "An Onboarding Checklist For A New Client",
        body: ["Whatever workspace structure you confirm with PRL.gg, these steps make a new client easy to keep apart from the start."],
        bullets: [
          "Agree the client word used at the start of campaign names and slugs.",
          "Add the client's channels to the UTM library as saved places, with consistent spellings.",
          "Decide which team members create links for the client and which only need to view.",
          "Set the reporting cadence and which campaign views feed each report.",
          "Record any client-specific rules, such as approved destinations or coupon codes, where the team can find them.",
        ],
      },
      {
        heading: "Monthly Client Reporting, Step By Step",
        body: ["A steady routine makes each client's report quick and consistent."],
        steps: [
          { title: "Open The Client's Campaigns", body: "Use the client word in campaign names to find every campaign that belongs to them." },
          { title: "Check For Strays", body: "Search for the client word in slugs and confirm every matching link sits in one of their campaigns." },
          { title: "Read The Totals", body: "Take each campaign's figure, then the source, country and device breakdowns beneath it." },
          { title: "Compare Periods", body: "Use the Overview chart's comparison with the previous span or the same months last year." },
        ],
      },
    ],
    faqs: [
      { q: "Should Agencies Use The Default Coupon Code For Clients?", a: "Where a client's promotion runs on a single code, setting it on the client's campaign keeps coupon reporting consistent for that client." },
      { q: "What Is The Risk Of Keeping All Clients In One Place?", a: "The main risk is a link created into the wrong client's campaign. Clear naming, client words in slugs and a quick review before each report keep that risk low; the workspace structure itself is worth confirming with the PRL.gg team." },
      { q: "How Should Agencies Handle Plans And Billing?", a: "How subscription plans apply to agencies with several clients or workspaces is not published. Book a call at https://prl.gg/book-a-call/ to discuss it." },
      { q: "Can Each Client Have A Separate Space?", a: "Links belong to a workspace, and campaigns group links within it. How best to map clients to workspaces is something to confirm with the PRL.gg team." },
      { q: "Can I Give A Client View-Only Access?", a: "PRL.gg has a Viewer role. Whether access can be limited to one client's links is not documented, so confirm it before relying on it." },
      { q: "Can I Report On One Client At A Time?", a: "Yes, if each client's links are in their own campaigns, since analytics are available per campaign." },
      { q: "Can I See Which Account Manager Made Each Client Link?", a: "Yes. Each link shows who created and last edited it, and the Links list can be filtered by person." },
    ],
    related: ["organization/naming-campaigns", "product/team-link-management", "organization/running-multiple-campaigns", "product/campaign-management"],
    status: "needs-client-input",
  },
  {
    slug: "organization/naming-campaigns",
    category: "organization",
    template: "resource",
    title: "Naming Campaigns",
    seoTitle: "How To Name Campaigns That Stay Readable",
    description:
      "Practical conventions for naming campaigns so they still make sense months later, sort well in lists and line up with your utm_campaign values.",
    eyebrow: "Naming",
    intro:
      "A campaign name is read far more often than it is written. Names that seem obvious on launch day can be baffling six months later, so a little discipline pays off.",
    audience: "Anyone setting up campaigns, especially in a shared workspace.",
    intent: "informational",
    capabilities: ["campaigns", "utm"],
    sections: [
      {
        heading: "Principles For Readable Names",
        body: ["Good campaign names share a few traits."],
        bullets: [
          "Plain words over internal codes, so new teammates understand them.",
          "A consistent order of parts, such as client or product, then effort, then period.",
          "A period where it matters, so this year's sale is not confused with last year's.",
          "No channel in the name, because channels belong to sources within the campaign.",
        ],
      },
      {
        heading: "A Simple Pattern",
        body: [
          "One pattern that works for many teams is Product or client, then effort, then period. It sorts naturally in lists and reads cleanly in reports.",
        ],
        note: "Examples: \"Running Shoes / Spring Sale / 2026\", \"Webinar / Pricing Q&A / March\". These are illustrations, not required formats.",
      },
      {
        heading: "Aligning With utm_campaign",
        body: [
          "The campaign name in PRL.gg and the utm_campaign value on destinations are separate fields. Many teams keep them aligned so that PRL.gg reports and external analytics talk about the same thing. If you do this, choose a URL-friendly version of the name, such as lowercase words joined by hyphens, for the UTM value.",
          "When links move between campaigns, PRL.gg lets you keep, set or remove utm_campaign, so the alignment can be maintained as campaigns change.",
        ],
      },
      {
        heading: "Agreeing A Convention As A Team",
        body: [
          "Write the convention down where everyone will see it, and agree who can create campaigns. A short shared document with three or four examples does more than a long policy. Revisit it once a quarter and tidy any names that drifted.",
        ],
      },
      {
        heading: "Names To Avoid",
        body: [
          "Some names cause trouble repeatedly. Vague words such as \"Test\", \"New\" or \"Misc\" tell nobody anything. Abbreviations known only to one person become puzzles when that person is away. Names that differ by a single character invite the wrong choice in a picker, and names with no period become ambiguous the second time an effort runs.",
          "If you inherit a workspace with names like these, tidy them gradually: start with campaigns that are still active, and archive finished ones rather than spending time renaming history.",
        ],
      },
      {
        heading: "Worked Examples: Before And After",
        body: ["Comparing weak and improved versions of a few illustrative names shows how small choices make campaigns easier to read and to pick."],
        bullets: [
          "\"Promo2\" becomes \"Garden Furniture / Summer Sale / 2026\": the product, effort and period are now obvious.",
          "\"IG Launch\" becomes \"Trail Shoe / Launch / Spring\": the channel moves out of the name and into sources.",
          "\"JB webinar\" becomes \"Webinar / Pricing Q&A / March\": a personal abbreviation becomes something anyone can read.",
          "\"Sale\" and \"Sale 2\" become \"Winter Sale / 2025\" and \"Winter Sale / 2026\": the period separates two runs of the same effort.",
        ],
        note: "All names are illustrative.",
      },
      {
        heading: "Writing Your Convention Down",
        body: ["A convention only works once it is written somewhere the team will see it. Keep it to a few lines."],
        steps: [
          { title: "State The Order Of Parts", body: "For example product or client, then effort, then period." },
          { title: "Give The Separator", body: "Choose one, such as a spaced dash, and use it every time." },
          { title: "Define The utm_campaign Version", body: "Explain how the readable name becomes a URL-friendly label, such as lowercase words joined by hyphens." },
          { title: "Add Three Real Examples", body: "Examples teach faster than rules and settle most questions." },
          { title: "Name An Owner", body: "One person tidies drift each quarter and answers questions about the convention." },
        ],
      },
      {
        heading: "How Names Connect To The Rest Of PRL.gg",
        body: [
          "A campaign name appears in more places than it first seems. It is what people scan in the campaign picker when creating links, what reports quote when describing results, and often what the utm_campaign label is based on in your web analytics. A bulk upload file also refers to campaigns by name, so a name typed two ways in a spreadsheet becomes two campaigns.",
          "That is why a durable convention matters. A name that works in the picker, reads well in a report and converts cleanly into a URL-friendly label serves all of these at once, and saves the effort of reconciling different versions of the same effort later.",
        ],
      },
    ],
    faqs: [
      { q: "Should utm_campaign Be Identical To The Campaign Name?", a: "Not character for character. A URL-friendly version, such as lowercase words joined by hyphens, is easier to handle in web analytics while still clearly matching the readable name." },
      { q: "Should Campaign Names Include The Year?", a: "Include a period whenever an effort may run more than once, such as an annual sale. Without it, the second run is easily confused with the first." },
      { q: "What Should We Do With Badly Named Old Campaigns?", a: "Leave finished ones as they are and archive them. Spend effort on active campaigns, where a clear name prevents mistakes in new links." },
      { q: "Should The Channel Be Part Of The Campaign Name?", a: "Usually not. Channels are better handled as sources inside the campaign, so the campaign total covers every channel." },
      { q: "Can I Rename A Campaign Later?", a: "Our published material does not describe renaming in detail. Choosing a durable name at the start avoids the question." },
      { q: "Does PRL.gg Enforce A Naming Format?", a: "No naming format is documented. The convention is yours to agree as a team." },
      { q: "How Long Should A Campaign Name Be?", a: "Long enough to be unambiguous, short enough to read in a picker. Three short parts, such as product, effort and period, usually strike the balance." },
    ],
    related: ["organization/creating-campaigns", "resources/utm-naming-template", "organization/running-multiple-campaigns", "organization/agency-client-separation"],
    status: "verified",
  },
  {
    slug: "organization/link-ownership",
    category: "organization",
    template: "topic",
    title: "Link Ownership",
    seoTitle: "Link Ownership: Created By And Edited By",
    description:
      "See who created and last edited every PRL.gg link, filter the list by person, and open each link's History to see exactly what changed and when.",
    eyebrow: "Ownership",
    intro:
      "In a shared workspace, \"who made this link?\" is a question worth answering instantly. PRL.gg shows who created and last edited each link, and keeps a full history behind it.",
    audience: "Team leads and members of shared workspaces.",
    intent: "informational",
    capabilities: ["link-dashboard", "link-history", "team", "logs"],
    sections: [
      {
        heading: "Visible In The Links List",
        body: [
          "Each link in the Links list shows who created it and who last edited it. You can filter by person to see one teammate's links, which helps when someone is on leave and their work needs covering.",
        ],
      },
      {
        heading: "History For Every Link",
        body: [
          "Behind the summary, every link has a History: who changed what, when, and what it was before. That turns questions like \"why is this pointing somewhere else?\" into a quick look rather than a round of messages.",
        ],
      },
      {
        heading: "Ownership Across The Workspace",
        body: ["Several other places help you understand who is doing what."],
        bullets: [
          "Team activity shows each person's activity over 7, 30 or 90 days, including links made and edited.",
          "The Logs page covers sign-ins, actions, emails and data changes, with search, export and a per-person timeline.",
          "The Mine / Workspace switch shows your own links or everyone's.",
        ],
      },
      {
        heading: "Using Ownership Well",
        body: [
          "Ownership data is most useful when the team agrees what it means. A common approach is that the creator is responsible for a link until it is handed over, and that significant edits are mentioned to the creator.",
        ],
        note: "Example: before changing the destination of a colleague's link, check its History and let them know, since printed QR codes may depend on it.",
      },
      {
        heading: "When Ownership Answers A Real Problem",
        body: [
          "Ownership information is most valuable in moments of doubt. A link starts sending visitors to an unexpected page; a campaign total suddenly changes; a teammate asks why a QR code on a poster lands somewhere new. In each case, the created-by and edited-by details point to the right person, and the History shows the exact change.",
          "Without that trail, the same questions turn into a round of messages and guesswork. With it, the answer usually takes less than a minute to find.",
        ],
      },
      {
        heading: "A Worked Example: Covering For A Colleague On Leave",
        body: [
          "An illustrative colleague goes on leave in the middle of a promotion. Her teammate switches the Links list to Workspace and filters by her name, which brings up every link she created. Sorting by clicks shows which links are carrying the promotion, and the At a glance row in that view highlights anything ending soon.",
          "When a partner asks for a change to one of those links, the teammate opens its History first, sees that the destination was already updated twice last week, and makes the new change knowing exactly what came before. On her return, the colleague can read the same History and see what was done in her absence.",
        ],
        note: "The people and scenario are illustrative.",
      },
      {
        heading: "Handing Over Links When Roles Change",
        body: ["When someone moves to other work or leaves, a short hand-over keeps responsibility clear."],
        steps: [
          { title: "List Their Links", body: "Filter the Links list by the person to see everything they created." },
          { title: "Sort Out What Is Still Live", body: "Decide which links keep running, which expire and which should be disabled." },
          { title: "Name A New Owner", body: "Agree who is responsible for each remaining link or campaign from now on." },
          { title: "Tidy Access", body: "If the person is leaving, owners and admins can sign them out of their devices." },
        ],
      },
      {
        heading: "Mistakes That Undermine Ownership",
        body: ["Ownership records are only as helpful as the habits around them."],
        bullets: [
          "Sharing one sign-in between several people, so every link appears to come from the same person.",
          "Editing a colleague's link without checking its History or telling them.",
          "Leaving a departed teammate's links without a named new owner.",
          "Assuming the last editor is responsible, when the change was a small correction.",
          "Ignoring Team activity, which shows at a glance who is carrying most of the link work.",
        ],
        note: "Inviting each person with their own account, as PRL.gg's team features are designed for, is what makes the created-by and edited-by details meaningful.",
      },
    ],
    faqs: [
      { q: "Can Ownership Records Help After A Mistake?", a: "Yes. The History shows exactly what changed and the previous value, so a wrong destination or label can be put back accurately rather than from memory." },
      { q: "Is The Creator Of A Link The Same As Its Owner?", a: "PRL.gg records who created and last edited each link. Who is responsible for it from day to day is a team agreement; many teams treat the creator as the owner until a hand-over." },
      { q: "Can I See Who Changed A Link's Destination?", a: "Yes. The link's History records who changed what, when, and the previous value." },
      { q: "Can I List All Links One Person Created?", a: "Yes. Filter the Links list by person." },
      { q: "Can Members See Each Other's Activity?", a: "Team activity and Logs exist, but what each person sees depends on their role. Members see their own sign-ins and devices." },
      { q: "Does Ownership Change When Someone Edits My Link?", a: "The creator stays recorded as the creator. The edited-by detail shows the most recent editor, and the History lists every change in order." },
      { q: "Can Owners See Where People Are Signed In?", a: "Yes. Owners and admins can see the devices a person is signed in on and sign them out, which helps when someone leaves the team." },
    ],
    related: ["organization/team-link-workflows", "organization/mine-vs-workspace", "product/team-link-management", "resources/link-hygiene-for-teams"],
    status: "verified",
  },
  {
    slug: "organization/cleaning-up-old-links",
    category: "organization",
    template: "topic",
    title: "Cleaning Up Old Links",
    seoTitle: "Cleaning Up Old Short Links Safely",
    description:
      "Retire short links you no longer need without breaking what is already shared: spot stale links, then choose to expire, disable, regroup or keep them.",
    eyebrow: "Clean-Up",
    intro:
      "Every workspace accumulates links that have done their job. Cleaning up is less about deleting and more about deciding, for each link, whether it should keep working.",
    audience: "Workspace owners and anyone tidying a long Links list.",
    intent: "informational",
    capabilities: ["link-dashboard", "link-status", "expiry", "disable", "destination-edit", "issues"],
    sections: [
      {
        heading: "Spotting Candidates",
        body: ["The Links list already surfaces most of what you need."],
        bullets: [
          "\"No clicks yet\" in the At a glance row highlights links that never took off.",
          "\"Ending soon\" shows links whose expiry is approaching.",
          "Status labels show which links are already Expired or Disabled.",
          "Health scanning marks links as working, broken or with warnings.",
        ],
      },
      {
        heading: "Retire Without Breaking",
        body: [
          "Before switching a link off, consider where it might still be. Printed material and QR codes outlive campaigns, and a link that stops working on a product label is worse than one that keeps redirecting.",
          "A gentler option is to change the destination to a current, relevant page. The short link already shared keeps working and visitors land somewhere useful.",
        ],
      },
      {
        heading: "Your Options For Each Link",
        body: ["Most old links fall into one of four outcomes."],
        steps: [
          { title: "Keep", body: "It is still shared somewhere and still useful." },
          { title: "Redirect Elsewhere", body: "Change the destination so the shared link stays valid." },
          { title: "Let It Expire", body: "Set an expiry date; PRL.gg disables it automatically once it passes." },
          { title: "Disable", body: "Switch it off now. You can reactivate it later without reissuing it." },
        ],
      },
      {
        heading: "Tidy The Groupings Too",
        body: [
          "Once links are dealt with, archive finished campaigns so active ones stand out. A periodic clean-up, perhaps quarterly, keeps the job small.",
        ],
      },
      {
        heading: "Preventing The Next Pile-Up",
        body: [
          "The easiest clean-up is the one you plan at creation. When a link is clearly temporary, such as a flash sale or an event registration, set an expiry date as you make it. When a link will be printed, assume it will live for years and point it at a stable page.",
          "Broken destinations are worth catching early too. PRL.gg scans links for health, so a link marked broken can be redirected to a working page before visitors notice, rather than discovered months later during a clean-up.",
        ],
      },
      {
        heading: "A Worked Example: A Quarterly Clean-Up",
        body: [
          "An illustrative team sets aside an hour at the end of each quarter. They switch to Workspace, choose the 90-day view and note the links with no clicks yet. Most turn out to be drafts that never went out; those are disabled. Three links printed on last year's brochures still receive occasional scans, so their destinations are changed to the current range page rather than switched off.",
          "Next they archive the campaigns that finished during the quarter, after recording their totals. Finally, anything health scanning marks as broken is redirected to a working page. The whole review fits in the hour because it happens every quarter rather than once every two years.",
        ],
        note: "The team, timings and counts are illustrative.",
      },
      {
        heading: "Mistakes That Make Clean-Ups Painful",
        body: ["Most clean-up regrets come from the same few slips."],
        bullets: [
          "Disabling a link because its campaign ended, without checking whether it is printed somewhere.",
          "Treating low clicks as no value; a link on packaging may be scanned rarely but still matter.",
          "Cleaning only your own links in Mine scope and missing the team's.",
          "Deleting campaigns when archiving would have kept their history available.",
          "Leaving the review so long that nobody remembers what older links were for.",
        ],
      },
      {
        heading: "Deciding Link By Link",
        body: [
          "For each candidate, three questions settle most cases. Is it printed or embedded somewhere you cannot easily change, such as packaging, a brochure or a partner's site? If so, keep it working and redirect it if the destination is stale. Is it still receiving clicks? If so, someone is using it, and switching it off will interrupt them. Does it point at something that should no longer be reachable, such as an expired offer or an internal page? If so, disabling it is the responsible choice.",
          "When none of these apply, a link with no clicks and no known placement can be disabled with confidence, knowing it can be reactivated later if someone turns out to need it.",
        ],
      },
    ],
    faqs: [
      { q: "Should I Clean Up Colleagues' Links?", a: "Agree it with them first, or check the History and created-by details so you understand each link before changing it. A shared clean-up session often works better than one person deciding alone." },
      { q: "Will Disabling A Link Affect Its Past Analytics?", a: "Disabling stops the link redirecting from that point. Its earlier clicks belong to the link, which stays in your workspace and can be reactivated later." },
      { q: "Can I Bring Back A Disabled Or Expired Link?", a: "Yes. PRL.gg lets you extend or reactivate a link without reissuing it." },
      { q: "What About Links On Printed QR Codes?", a: "Think twice before disabling them. Changing the destination keeps every printed code working without a reprint." },
      { q: "How Do I Find Links Nobody Clicks?", a: "Check the \"no clicks yet\" figure in the At a glance row, or sort the Links list by clicks." },
      { q: "Can I Limit How Long A New Link Will Work?", a: "Yes. Set an expiry date and time when creating it, or a click limit that disables the link after a set number of clicks, including one-time links." },
      { q: "How Often Should We Clean Up?", a: "There is no required schedule. A quarterly review keeps the task small for most teams, with a quick check after each major campaign ends." },
    ],
    related: ["organization/archiving-campaigns", "product/link-expiration", "guides/disable-a-link", "resources/link-rot"],
    status: "verified",
  },
  {
    slug: "organization/organizing-hundreds-of-links",
    category: "organization",
    template: "resource",
    title: "Organizing Hundreds Of Links",
    seoTitle: "A Structure For Hundreds Of Short Links",
    description:
      "A practical structure for keeping hundreds of short links manageable: campaigns for efforts, sources for channels, clear slugs and a regular review habit.",
    eyebrow: "At Scale",
    intro:
      "Ten links can be managed from memory. Hundreds cannot. This resource sets out a structure that scales, built only from tools PRL.gg documents today.",
    audience: "Growing teams whose Links list has outgrown casual habits.",
    intent: "informational",
    capabilities: ["campaigns", "utm", "custom-slugs", "link-dashboard", "workspaces"],
    sections: [
      {
        heading: "Three Layers Of Structure",
        body: ["Think of each link as answering three questions."],
        bullets: [
          "Which effort? Answered by its campaign.",
          "Which channel? Answered by its source, ideally picked from saved places.",
          "Which link? Answered by a readable slug.",
        ],
      },
      {
        heading: "Slugs That Explain Themselves",
        body: [
          "Custom slugs are the first thing anyone sees when scanning a long list. A slug that combines the effort and the channel, such as a word for the offer followed by a short channel suffix, can be understood without opening the link.",
        ],
        note: "Example: PRL.gg/summer-ig and PRL.gg/summer-mail sit side by side in search results and explain themselves.",
      },
      {
        heading: "Habits That Keep It Working",
        body: ["Structure decays without a few routines."],
        steps: [
          { title: "Create Into A Campaign", body: "Pick the campaign when you make the link, not weeks later." },
          { title: "Use Saved Places", body: "Choose sources from the UTM library instead of typing them freshly." },
          { title: "Check Before Creating", body: "Search in Workspace scope to avoid duplicates." },
          { title: "Review Regularly", body: "Use the At a glance row to catch links with no clicks or ending soon." },
        ],
      },
      {
        heading: "Scaling Creation Rather Than Only Storage",
        body: [
          "At this size, creation itself becomes a chore. Bulk upload from CSV or Excel can create slugs, campaigns, UTM sets and QR codes in one pass, and more than 50 links can be exported as a ready Bulk Upload file to reuse as a starting point.",
        ],
      },
      {
        heading: "What To Avoid",
        body: [
          "Avoid one campaign per channel, inconsistent source spellings, and slugs made of random characters for links people will see. Each makes reports harder to read and search less useful.",
        ],
      },
      {
        heading: "Introducing The Structure To An Existing Workspace",
        body: [
          "You do not need to reorganise everything at once. Start with links for efforts that are still running: group them into campaigns and check their sources. Leave finished, low-traffic links as they are, or retire them during a later clean-up.",
          "From then on, apply the structure to every new link. Within a few weeks the active part of the workspace follows the pattern, and the older part matters less each month as its links stop receiving clicks.",
        ],
      },
      {
        heading: "A Worked Example: From Scattered To Structured",
        body: [
          "An illustrative events business has several hundred links made over two years by five people. Searches return a mix of random slugs and improvised names, and nobody trusts the campaign totals. They begin with the two events currently on sale: each gets a campaign, its links are added with the review step, and sources are checked against saved places.",
          "From that day, every new link follows the three layers: a campaign for the event, a saved place for the channel and a slug that names both. Older links are left alone unless they still receive clicks. Within a couple of months, every link anyone actually looks at follows the structure, and the untidy history fades into the background.",
        ],
        note: "The business and its numbers are illustrative.",
      },
      {
        heading: "What To Measure To Know It Is Working",
        body: ["A structure earns its keep when everyday questions get quicker to answer. Watch for these signs."],
        bullets: [
          "A single search word returns all the links for one effort and nothing else.",
          "Campaign totals can be quoted in reports without manual adjustment.",
          "The source breakdown shows each channel once, with no near-duplicate spellings.",
          "The \"no clicks yet\" count stays small because unused links are reviewed.",
          "New teammates can find links without asking where things live.",
        ],
      },
      {
        heading: "Deciding What Deserves Structure",
        body: [
          "Not every link needs the full treatment. A link made to share one document with one colleague can stay as \"No campaign\" with a simple slug, and nobody will miss it in reports. The links that deserve all three layers are those shared publicly, those that belong to a measured effort, and those that will be printed or handed to partners.",
          "A practical test is to ask whether anyone will ever look for the link again or quote its numbers. If yes, give it a campaign, a saved place and a readable slug at creation. If no, keep it light and let the regular review catch it later. Being deliberate about this keeps the structure from feeling like overhead.",
        ],
      },
    ],
    faqs: [
      { q: "What Is The Single Most Useful Habit At This Scale?", a: "Choosing the campaign and the saved place at the moment a link is created. Almost every other organising problem comes from links made without that context." },
      { q: "Is There A Limit To How Many Links I Can Organise?", a: "No link limits are published. Ask the PRL.gg team about your expected volume if it matters to your plan." },
      { q: "Should Every Link Be In A Campaign?", a: "Links that belong to an effort should be. One-off links can stay as \"No campaign\" without harm." },
      { q: "Do Tags Help At This Scale?", a: "Tag availability is unconfirmed, so this structure relies on campaigns, sources and slugs instead." },
      { q: "Where Should We Start With An Untidy Workspace?", a: "Start with links that are still receiving clicks. Group them into campaigns and check their sources, then deal with older links during a later clean-up." },
    ],
    related: ["product/link-organization", "organization/naming-campaigns", "resources/link-management-checklist", "product/bulk-link-creation", "organization/organizing-by-source"],
    status: "verified",
  },
  {
    slug: "organization/team-link-workflows",
    category: "organization",
    template: "resource",
    title: "Team Link Workflows",
    seoTitle: "Team Workflows: Create, Review And Report",
    description:
      "Split link work across a team with roles, reviews and reporting habits. A practical workflow for who creates, who checks and who reports on PRL.gg links.",
    eyebrow: "Teamwork",
    intro:
      "When several people touch links, quality depends on a shared workflow. This resource suggests one: who creates, who reviews, and who reports, mapped onto PRL.gg's roles and records.",
    audience: "Marketing and operations teams sharing a PRL.gg workspace.",
    intent: "informational",
    capabilities: ["team", "link-history", "logs", "create-link-steps", "issues", "notifications"],
    sections: [
      {
        heading: "Map Responsibilities To Roles",
        body: [
          "PRL.gg roles (Owner, Admin, Manager, Member, Viewer) decide who can create, edit, disable or view links. Start by deciding who needs each ability, then assign the least role that covers it. Reporting stakeholders, for example, may only need to view.",
        ],
      },
      {
        heading: "A Three-Stage Workflow",
        body: ["This is an example workflow; adapt it to your team."],
        steps: [
          { title: "Create", body: "A creator builds the link through the Create link steps: Link, UTM Tracking, Security, Scheduling and Review. Test destination confirms the page loads and shows its name." },
          { title: "Review", body: "A second person checks the slug, campaign, UTM tags and any protection before the link is shared widely." },
          { title: "Report", body: "A reporter reads campaign totals and source breakdowns on a regular cadence." },
        ],
      },
      {
        heading: "Records That Support The Workflow",
        body: ["PRL.gg keeps a trail that makes reviews and hand-overs easier."],
        bullets: [
          "Link History shows who changed what, when, and the previous value.",
          "Team activity summarises each person's work over 7, 30 or 90 days.",
          "Logs cover sign-ins, actions, emails and data changes with a per-person timeline.",
          "Issues flag source mismatches so someone can decide what to do.",
        ],
      },
      {
        heading: "Keeping Everyone Informed",
        body: [
          "A daily notification summarises clicks across your links and names the busiest one, which gives the team a shared starting point each morning. Agree who handles Issues so they do not sit unresolved.",
        ],
      },
      {
        heading: "Workflows For Small And Larger Teams",
        body: [
          "In a team of two, the creator and reviewer may simply swap roles: each checks the other's links before they go out. In a larger team, it often makes sense for one person to own the UTM library and saved places, so sources stay consistent, while others create links from those saved places.",
          "Whatever the size, keep the workflow light. A review that takes a minute will be followed; one that takes half an hour will be skipped under deadline pressure.",
        ],
      },
      {
        heading: "A Worked Example: A Week In A Four-Person Team",
        body: [
          "In an illustrative team of four, one person maintains the UTM library and campaign names, two create links, and a manager reports. On Monday the creators build links for a new offer from saved places, and each reviews the other's work against a short checklist before sharing. On Wednesday an Issue appears: a link tagged for one network is drawing clicks from another. The library owner decides it is a partner reshare and marks it as expected.",
          "On Friday the manager, who holds a Viewer role, reads campaign totals and the source breakdown for the week, while the created-by details on each link show how the work was spread. Nobody needed to ask who did what, because the records already said so.",
        ],
        note: "The team structure and events are illustrative.",
      },
      {
        heading: "A One-Minute Review Checklist",
        body: ["A reviewer can check a new link quickly against a few points before it is shared widely."],
        bullets: [
          "The slug is readable and follows the team pattern.",
          "The link sits in the right campaign.",
          "The source comes from saved places and matches where the link will be shared.",
          "UTM tags match the agreed campaign label.",
          "Protection, expiry or scheduling settings are present if the plan needs them.",
          "The destination loads and is the page the plan intended.",
        ],
      },
      {
        heading: "Mistakes That Break Team Workflows",
        body: ["Workflows usually fail in predictable ways."],
        bullets: [
          "Giving everyone the highest role for convenience, so mistakes have a wider reach.",
          "Making review so heavy that it is skipped whenever a deadline approaches.",
          "Letting each person keep their own list of sources instead of using the shared library.",
          "Leaving Issues and source checks for someone else to handle.",
          "Handing over work verbally without noting which links and campaigns changed hands.",
        ],
        note: "Roles in Roles & access, link History, Team activity and Logs together give a workflow the records it needs; the habits above are what make those records useful.",
      },
    ],
    faqs: [
      { q: "How Often Should The Workflow Be Reviewed?", a: "A brief look each quarter is usually enough. Check whether reviews are happening, whether Issues are handled, and whether roles still match what people actually do." },
      { q: "Who Should Own The UTM Library?", a: "One named person, in most teams. Central ownership keeps saved places consistent, while everyone else creates links from those places." },
      { q: "How Do We Make Sure Issues Are Handled?", a: "Agree who checks the Issues page and how often. An unowned Issue tends to sit unresolved, while a named owner can resolve it with the options PRL.gg offers." },
      { q: "Does PRL.gg Have A Formal Approval Step?", a: "No approval workflow is documented. The review stage described here is a team habit supported by History and the Review step of Create link." },
      { q: "Which Role Should A Reporting Stakeholder Have?", a: "Viewer is the natural fit if they only need to see links and results. Confirm what each role allows in Roles & access." },
      { q: "How Do We Hand Over Links When Someone Leaves?", a: "Filter the Links list by that person and reassign responsibility within the team. Owners and admins can also sign people out of their devices." },
      { q: "Can Temporary Passwords Be Used When Inviting People?", a: "Yes. Someone given a temporary password must choose their own at first sign-in, so the person who set it up does not keep knowing it." },
    ],
    related: ["product/team-link-management", "organization/link-ownership", "guides/invite-your-team", "resources/link-hygiene-for-teams"],
    status: "verified",
  },
  {
    slug: "organization/exporting-links",
    category: "organization",
    template: "topic",
    title: "Exporting Links",
    seoTitle: "Export Links As A Ready Bulk Upload File",
    description:
      "When you have more than 50 links, PRL.gg can download them as a ready Bulk Upload file you can keep, edit and re-upload. Here is how to use that export.",
    eyebrow: "Export",
    intro:
      "Once your Links list passes 50 links, PRL.gg can download them as a ready Bulk Upload file. It is a record of your links in the same shape bulk upload expects.",
    audience: "Teams who want a file copy of their links, or a template for the next round of creation.",
    intent: "informational",
    capabilities: ["link-dashboard", "bulk"],
    sections: [
      {
        heading: "What The Export Gives You",
        body: [
          "The export is a file of your links laid out as a Bulk Upload file. Because it matches the upload format, you can open it in a spreadsheet, adjust it and use it as the basis for a new upload rather than starting from an empty template.",
        ],
        note: "The export is described for workspaces with more than 50 links. Below that, the create flow and bulk upload sample file are the usual starting points.",
      },
      {
        heading: "Useful Ways To Use It",
        body: ["A file copy of your links supports several jobs."],
        bullets: [
          "Cloning last season's campaign structure for this season.",
          "Sharing a list of links with a colleague who works in spreadsheets.",
          "Reviewing slugs and destinations in bulk before a clean-up.",
          "Keeping an offline reference of what was shared.",
        ],
      },
      {
        heading: "Reusing The File For A New Upload",
        body: ["A typical reuse looks like this."],
        steps: [
          { title: "Download", body: "Export your links as a Bulk Upload file." },
          { title: "Edit", body: "Change slugs, destinations or campaign details for the new effort; remove rows you do not need." },
          { title: "Check Against The Column Guide", body: "The in-app column guide explains each column with an example." },
          { title: "Upload", body: "Upload the file and review the results, including any errors and warnings." },
        ],
      },
      {
        heading: "Other Exports",
        body: [
          "Bulk upload results can be exported per upload from Recent uploads, and the Logs page supports export for activity records. Each export answers a different question, so pick the one that matches what you need.",
        ],
      },
      {
        heading: "Handling The File With Care",
        body: [
          "An export lists your destinations, and some of them may lead to pages you would rather not circulate widely, such as internal documents or protected offers. Treat the file like any other working document: share it only with people who need it, and remove old copies once they have served their purpose.",
          "The details of exactly which fields the export includes, and the file type it downloads as, should be confirmed in the app. We describe the export only as far as the release notes do.",
        ],
      },
      {
        heading: "A Worked Example: Cloning Last Season",
        body: [
          "An illustrative retailer ran a summer campaign with dozens of links and wants the same structure for autumn. Because the workspace holds more than 50 links, they download the ready Bulk Upload file and open it in a spreadsheet. They delete rows that belong to other efforts, change the season word in each slug, point destinations at the autumn pages and update the campaign value, checking every column against the in-app guide.",
          "They upload a few rows first, review the results, then upload the rest. The autumn campaign arrives with the same shape as summer, and the summer links remain untouched and still working.",
        ],
        note: "The retailer and campaigns are illustrative. Columns are defined by the in-app guide.",
      },
      {
        heading: "Mistakes To Avoid When Reusing An Export",
        body: ["An export is a convenient starting point, which makes it easy to reuse carelessly."],
        bullets: [
          "Leaving old slugs unchanged, so rows clash with links that already exist.",
          "Forgetting to update destinations, so new links point at last season's pages.",
          "Keeping rows for links you did not intend to recreate.",
          "Assuming the export carries click history; it is a list of links, not analytics.",
          "Circulating the file beyond the people who need it.",
        ],
      },
      {
        heading: "What We Have Not Confirmed",
        body: [
          "The export is described in PRL.gg's release notes as a way to download more than 50 links as a ready Bulk Upload file. Several details that matter to some teams are not published: the exact columns included, whether filters in the Links list limit what is exported, the file type it downloads as, and whether smaller sets can be exported.",
          "Rather than guess, we recommend checking these points in the app before you build a process around the export. If the answers matter for a migration, an audit or a regular reporting task, book a call at https://prl.gg/book-a-call/ so the PRL.gg team can confirm what fits your workspace.",
        ],
      },
    ],
    faqs: [
      { q: "Can I Use The Export To Move Links To Another Workspace?", a: "This use is not documented. The export is described as a ready Bulk Upload file, so confirm with the PRL.gg team before relying on it for a migration." },
      { q: "Where Do I Find The Export?", a: "It is offered from the Links list once your workspace has more than 50 links. Because exact placement may change, check the app if you cannot see it." },
      { q: "Can I Edit Links By Uploading A Changed Export?", a: "Bulk upload creates new links rather than editing existing ones. To change links you already have, edit them individually or as a group from the Links list." },
      { q: "What Format Is The Export?", a: "It is a ready Bulk Upload file. The exact file type and columns are best checked in the app alongside the column guide." },
      { q: "Can I Export Fewer Than 50 Links?", a: "The export is documented for more than 50 links. Ask the PRL.gg team if you need it for smaller sets." },
      { q: "Will Re-Uploading The File Duplicate My Links?", a: "Slugs must be unique, so rows that reuse an existing slug are likely to be reported in the upload results. Change slugs before re-uploading." },
      { q: "Is The Export A Backup Of My Analytics?", a: "No. It is a file of links in Bulk Upload format, not a record of clicks." },
    ],
    related: ["product/bulk-link-creation", "bulk/sample-file-and-column-guide", "bulk/upload-history", "organization/cleaning-up-old-links"],
    status: "needs-client-input",
  },
  {
    slug: "organization/running-multiple-campaigns",
    category: "organization",
    template: "resource",
    title: "Running Multiple Campaigns",
    seoTitle: "Running Parallel Campaigns Without Overlap",
    description:
      "Run several campaigns in parallel without mixing their data: distinct names, distinct slugs, aligned utm_campaign values and clear ownership in PRL.gg.",
    eyebrow: "Parallel Campaigns",
    intro:
      "A launch, a seasonal sale and an event can all be live in the same week. The risk is overlap: a link in the wrong group, or two campaigns sharing a label. A few habits keep them apart.",
    audience: "Marketing teams with overlapping promotions.",
    intent: "informational",
    capabilities: ["campaigns", "utm", "custom-slugs", "analytics", "link-dashboard"],
    sections: [
      {
        heading: "Where Overlap Comes From",
        body: ["Most cross-contamination has a handful of causes."],
        bullets: [
          "Two campaigns with similar names that are easy to confuse in a picker.",
          "Reusing one link in two efforts, so its clicks cannot be split.",
          "utm_campaign values that do not match the PRL.gg campaign.",
          "Several people creating links without checking what already exists.",
        ],
      },
      {
        heading: "Give Each Campaign Its Own Links",
        body: [
          "Even when two campaigns point to the same page, give each its own slug. Many slugs can point at one destination, and each reports separately, so the campaigns stay distinct without any extra pages.",
        ],
        note: "Example: PRL.gg/launch-mail and PRL.gg/sale-mail can share a destination while reporting to different campaigns.",
      },
      {
        heading: "Keep The Labels Aligned",
        body: [
          "If your web analytics reads utm_campaign, keep each PRL.gg campaign paired with its own label. When a link moves, use the keep, set or remove option deliberately so the external report reflects the change.",
        ],
      },
      {
        heading: "Reading Several Campaigns Side By Side",
        body: [
          "Campaign totals make comparison straightforward: each campaign reads as one number, with sources, countries and devices beneath it. The Overview performance chart can show trends for any date range and compare with the previous span, which helps you see whether one effort is drawing attention from another.",
        ],
      },
      {
        heading: "A Weekly Check For Busy Periods",
        body: ["When several campaigns are live, a short weekly routine catches problems early."],
        steps: [
          { title: "Scan Each Campaign's Links", body: "Look for links that do not belong, or channels that are missing." },
          { title: "Check Issues", body: "Source mismatches are a sign that a link is being shared somewhere unexpected." },
          { title: "Compare Totals", body: "Read each campaign as one number and note any sudden changes." },
          { title: "Retire What Has Finished", body: "Archive campaigns that have ended so the picker stays short." },
        ],
      },
      {
        heading: "A Worked Example: Three Campaigns In One Week",
        body: [
          "An illustrative brand has a product launch, a clearance sale and a webinar running in the same week, and two of them share a landing page. Each has its own campaign with a distinct name, and each channel link carries a slug that starts with the campaign word: launch, clear or webinar. The launch and sale links share a destination but report to different campaigns, so neither total borrows clicks from the other.",
          "Midweek, the Issues page shows a sale link drawing clicks from a site where only launch links were planned. The link's created-by details lead to the colleague who shared it, and the fix is made before the weekly report.",
        ],
        note: "The brand and campaigns are illustrative.",
      },
      {
        heading: "Planning Parallel Campaigns Before Launch",
        body: ["Most overlap can be prevented in the planning stage."],
        bullets: [
          "Agree a distinct campaign name and slug word for each effort.",
          "Map which channels each campaign uses, so shared channels get separate links.",
          "Set each campaign's utm_campaign label before any link is created.",
          "Decide who creates links for which campaign, to avoid two people making the same link.",
          "Note each campaign's end date so it can be archived on time.",
        ],
      },
      {
        heading: "Ending Campaigns At Different Times",
        body: [
          "Parallel campaigns rarely finish together, and staggered endings are where overlap often creeps back in. When one effort ends, set its links to expire or disable them if they should stop, record its totals, and archive the campaign so it disappears from the picker. The campaigns still running are then the only choices left for new links.",
          "If a finished campaign's links are printed or embedded somewhere, consider pointing them at a page relevant to a campaign that is still live rather than switching them off. Give those links a clear decision rather than leaving them in limbo, and note it so whoever reports on the ongoing campaign knows why extra clicks may appear.",
        ],
      },
    ],
    faqs: [
      { q: "How Many Campaigns Can Run At Once?", a: "No limit on concurrent campaigns is published. The practical limit is how many your team can name distinctly and review each week." },
      { q: "Can Different Campaigns Use Different Coupon Codes?", a: "Yes. Each campaign can carry its own default coupon code, which keeps promotions with different offers clearly separated in coupon reporting." },
      { q: "Can One Link Belong To Two Campaigns?", a: "Use separate links for separate campaigns. Many slugs can share a destination, so each campaign keeps clean data." },
      { q: "How Do I Stop Teammates Using The Wrong Campaign?", a: "Distinct, well-named campaigns help most. Group edits and moving links let you correct mistakes, and History shows who made them." },
      { q: "Can I Compare Campaigns Over Time?", a: "Yes. Campaign analytics and the Overview chart let you compare periods, including the same months last year." },
      { q: "Should Parallel Campaigns Share A Landing Page?", a: "They can. Give each campaign its own slugs pointing at the shared page, and the clicks stay separated by campaign without building extra pages." },
      { q: "How Do I Spot A Link Shared In The Wrong Place?", a: "Watch the Issues page. PRL.gg raises an issue when clicks mostly come from a different site than the link's source, which is often the first sign of a mix-up." },
    ],
    related: ["organization/naming-campaigns", "product/campaign-management", "organization/moving-links-between-campaigns", "resources/campaign-launch-checklist"],
    status: "verified",
  },
  // ───────────────────────────── BULK ─────────────────────────────
  {
    slug: "product/bulk-link-creation",
    category: "bulk",
    template: "feature",
    title: "Bulk Link Creation",
    seoTitle: "Bulk Link Creation From CSV Or Excel",
    description:
      "Create many short links from one CSV or Excel file in PRL.gg: slugs, campaigns, UTM sets and QR codes in a single pass, with clear per-row results.",
    eyebrow: "Bulk Creation",
    intro:
      "When a project needs dozens of links, creating them one at a time is slow and invites inconsistency. Bulk upload in PRL.gg turns a single spreadsheet into a complete set of tracked, QR-ready short links.",
    audience: "Teams launching multi-channel campaigns, catalogues or partner programmes.",
    intent: "commercial",
    capabilities: ["bulk", "custom-slugs", "campaigns", "utm", "qr", "link-dashboard"],
    demo: "bulk",
    sections: [
      {
        heading: "One File, A Whole Set Of Links",
        body: [
          "Upload a CSV or Excel file and PRL.gg generates short links, slugs, campaigns, UTM sets and QR codes in one pass. Each row becomes a link with its own tracking from the first click, and every link arrives with a download-ready QR code.",
          "The interactive preview on this page shows how a sample CSV might look before upload. It is a frontend demonstration with illustrative data, not a live upload, and nothing is created when you use it.",
        ],
      },
      {
        heading: "Built-In Help For Preparing The File",
        body: ["You do not start from a blank spreadsheet."],
        bullets: [
          "Download a sample file as Excel or CSV from one button at the top of the Bulk Upload page.",
          "Use the column guide, which gives an example for each column.",
          "Export more than 50 existing links as a ready Bulk Upload file and reuse it as a template.",
        ],
        note: "The exact column names are defined by the in-app sample file and column guide. We do not reproduce them here so this page cannot drift out of date.",
      },
      {
        heading: "Clear Results For Every Row",
        body: [
          "After an upload, PRL.gg reports how many links were created, skipped or failed. Rows whose source does not match their URL are still created but flagged as warnings, and the Download Errors & Warnings option lists them so you can fix them in your spreadsheet.",
          "Recent uploads keeps a history of every file: who uploaded it, when, and its results. Open any upload to see each row's outcome, export it, or jump straight to the links it made.",
        ],
      },
      {
        heading: "When Bulk Upload Is The Right Tool",
        body: [
          "Bulk upload is best when the links already exist as a list somewhere: a product catalogue, a partner roster, a media plan with dozens of placements. For a handful of links for one destination, the Create link flow with a link for each place is usually quicker.",
        ],
        note: "Example: a retailer adding a short link for each product in a seasonal range, or an event team creating a link for every speaker's promotion.",
      },
      {
        heading: "Questions To Confirm For Very Large Uploads",
        body: [
          "PRL.gg does not publish a maximum number of rows or a maximum file size for bulk upload. If you are planning an unusually large upload, book a call at https://prl.gg/book-a-call/ to talk it through before you start.",
        ],
      },
      {
        heading: "A First Upload, Step By Step",
        body: ["The sequence below suits a first upload. Teams who upload regularly often shorten it, but the test-first habit is worth keeping."],
        steps: [
          { title: "Download The Sample", body: "Use the button at the top of the Bulk Upload page and choose Excel or CSV." },
          { title: "Fill In Your Rows", body: "Paste your list into the sample, following the column guide's example for each column." },
          { title: "Check Slugs And Destinations", body: "Sort for duplicate slugs and make sure every destination is a full, working URL." },
          { title: "Upload A Few Rows First", body: "A small test shows whether the file is shaped correctly before the full set is processed." },
          { title: "Upload The Rest And Review", body: "Read the created, skipped and failed counts, download errors and warnings, and jump from Recent uploads to the new links." },
        ],
      },
      {
        heading: "How Bulk Upload Connects To Everything Else",
        body: [
          "Bulk-created links are ordinary PRL.gg links, so every other capability applies to them the moment they exist. They appear in the Links list with their creator recorded, they report clicks and visitors per link and per campaign, and they can be grouped, moved between campaigns, edited together, protected, scheduled or disabled.",
          "The source check and Issues keep watching them too. A row whose source does not match its URL is flagged on upload, and once the link is live, PRL.gg raises an issue if clicks mostly come from a different site than its source.",
        ],
      },
    ],
    faqs: [
      { q: "Do I Need To Know The Column Names Before I Start?", a: "No. Download the sample file and follow the in-app column guide, which explains each column with an example. We do not list the columns here." },
      { q: "Can Bulk Upload Change Links I Already Have?", a: "Bulk upload creates links. To change existing links, edit them individually or as a group from the Links list." },
      { q: "Which File Types Can I Upload?", a: "CSV and Excel files. A sample can be downloaded in either format." },
      { q: "Is The Demo On This Page A Real Upload?", a: "No. It is a preview with sample data to show the idea. Real uploads happen inside your PRL.gg workspace after you sign up or log in." },
      { q: "What Happens To Rows With Problems?", a: "PRL.gg reports rows as created, skipped or failed. Source mismatches are created as warnings, and Download Errors & Warnings lists the affected rows." },
      { q: "Do Bulk-Created Links Get QR Codes?", a: "Yes. Bulk upload generates QR codes along with slugs, campaigns and UTM sets." },
    ],
    related: ["bulk/csv-upload", "bulk/sample-file-and-column-guide", "bulk/errors-and-warnings", "guides/bulk-upload-links", "bulk/bulk-upload-vs-several-links"],
    status: "verified",
  },
  {
    slug: "bulk/csv-upload",
    category: "bulk",
    template: "topic",
    title: "CSV Upload",
    seoTitle: "Upload A CSV To Create Short Links",
    description:
      "What happens when you upload a CSV to PRL.gg: how the file is read, what each row produces, and how to review the results once the upload finishes.",
    eyebrow: "CSV Upload",
    intro:
      "A CSV is the simplest way to hand PRL.gg a list of links to create. This page walks through what happens from the moment you choose the file to the moment you review the results.",
    audience: "Anyone about to run their first bulk upload.",
    intent: "informational",
    capabilities: ["bulk", "custom-slugs", "utm", "qr", "campaigns"],
    sections: [
      {
        heading: "Why CSV Works Well",
        body: [
          "CSV is a plain, widely supported format. Almost every spreadsheet tool can save as CSV, and almost every system that holds lists of products, partners or placements can export one. That makes it a natural bridge between the tools you already use and PRL.gg.",
          "PRL.gg also accepts Excel files, so if your team works in a workbook you do not need to convert it. The process described here is the same for both.",
        ],
      },
      {
        heading: "The Upload, Step By Step",
        body: ["The broad flow is short."],
        steps: [
          { title: "Prepare The File", body: "Start from the sample file so the columns match what PRL.gg expects." },
          { title: "Upload", body: "The Bulk Upload page puts the file first, so choosing it is the first action." },
          { title: "Let PRL.gg Process The Rows", body: "Each row becomes a short link with its slug, campaign, UTM set and QR code." },
          { title: "Review The Results", body: "See how many links were created, skipped or failed, and download any errors and warnings." },
        ],
      },
      {
        heading: "What Each Row Produces",
        body: [
          "A successful row creates a short link that behaves exactly like one made by hand. It appears in the Links list, reports clicks and visitors, can be edited, protected or disabled later, and has its own QR code ready to download.",
          "Rows that carry a campaign are grouped accordingly, so a whole campaign's links can arrive organised rather than needing to be sorted afterwards.",
        ],
      },
      {
        heading: "Common CSV Pitfalls",
        body: ["Most upload problems come from the spreadsheet rather than the upload itself."],
        bullets: [
          "Extra spaces at the start or end of a value.",
          "Slugs duplicated within the file or already used in your workspace.",
          "Destination URLs missing their protocol or copied with stray characters.",
          "Columns renamed or reordered away from the sample file.",
        ],
      },
      {
        heading: "After The Upload",
        body: [
          "Every upload is recorded in Recent uploads. From there you can open it, see each row's result, export the results, or jump to the links it created. That makes it easy to share an upload's outcome with a colleague or to pick up where you left off.",
        ],
      },
      {
        heading: "A Worked Example: A Partner List Becomes Links",
        body: [
          "An illustrative events team keeps a spreadsheet of twelve partner sites that will promote a conference. Each partner needs its own link to the registration page so the team can see which partners drive interest. They paste the partner names and the registration URL into the sample file, build slugs such as conf-partner-name, assign every row to the conference campaign and fill in UTM values following the column guide.",
          "The upload reports eleven rows created and one failed. The failed row's slug clashed with an older link, so they change it in the downloaded errors file and upload that single row again. Within minutes all twelve partners have their links and QR codes.",
        ],
        note: "The team, partners and counts are illustrative.",
      },
      {
        heading: "Saving A CSV Without Surprises",
        body: [
          "Spreadsheet tools sometimes change data when saving as CSV. Long numbers can turn into scientific notation, leading zeros can vanish from codes, and special characters can be altered if the file is not saved with a suitable text encoding. Before uploading, reopen the saved CSV and glance at a few rows to make sure slugs, codes and URLs still read exactly as intended.",
          "If your team finds CSV fiddly, save as Excel instead. PRL.gg accepts both, and a workbook tends to preserve values as you typed them.",
        ],
      },
      {
        heading: "Mistakes That Slow A First Upload",
        body: ["First uploads tend to stumble on the same few things."],
        bullets: [
          "Uploading the original export from another system instead of pasting its values into the sample.",
          "Uploading the whole file before testing a few rows.",
          "Leaving the sample's example rows in place.",
          "Re-uploading the full file after fixing errors, so already-created rows clash with themselves.",
          "Closing the results screen without downloading errors and warnings, then hunting for them later instead of opening Recent uploads.",
        ],
      },
    ],
    faqs: [
      { q: "Who In My Team Can Run A Bulk Upload?", a: "That depends on roles, which decide who can create links. Check Roles & access, or ask your workspace owner or admin." },
      { q: "What Should I Check First After An Upload?", a: "Read the created, skipped and failed counts, then download errors and warnings if any appear. Jump from the upload to its links and open one or two to confirm destinations and tags." },
      { q: "Can I Upload An Excel File Instead Of CSV?", a: "Yes. PRL.gg accepts Excel as well as CSV, and the sample can be downloaded in either format." },
      { q: "Are Bulk-Created Links Different From Normal Links?", a: "No. Once created, they behave like any other link: editable, trackable and with their own QR code." },
      { q: "Is There A Row Limit?", a: "No row or file-size limit is published. Ask the PRL.gg team before a very large upload." },
      { q: "Can I Run A Small Test Upload First?", a: "Yes, and it is a sensible habit. Upload a few rows, check the results and the links they made, then upload the rest of the file once you are confident in its shape." },
    ],
    related: ["product/bulk-link-creation", "bulk/preparing-your-spreadsheet", "bulk/errors-and-warnings", "guides/bulk-upload-links"],
    status: "verified",
  },
  {
    slug: "bulk/preparing-your-spreadsheet",
    category: "bulk",
    template: "resource",
    title: "Preparing Your Spreadsheet",
    seoTitle: "Preparing A Spreadsheet For Bulk Upload",
    description:
      "Get a spreadsheet ready for PRL.gg bulk upload: start from the sample file, clean destinations, plan slugs and sources, and check the data before you upload.",
    eyebrow: "Preparation",
    intro:
      "A clean spreadsheet makes for a clean upload. Ten minutes of preparation usually saves far longer fixing rows afterwards, so this resource collects the checks that matter most.",
    audience: "Marketers and operations staff building a file for bulk upload.",
    intent: "informational",
    capabilities: ["bulk", "custom-slugs", "utm", "campaigns"],
    sections: [
      {
        heading: "Start From The Sample File",
        body: [
          "Download the sample from the Bulk Upload page as Excel or CSV and build your list inside it. Using the sample means the columns are already in the expected shape, and the column guide explains each one with an example.",
          "If you already have a list elsewhere, paste the values into the sample's columns rather than uploading your original file. It is easier to bring data to the template than the template to your data.",
        ],
        note: "Column names are defined by the in-app sample and guide. They are not listed on this page.",
      },
      {
        heading: "Clean The Destinations",
        body: ["Destinations are where most errors hide."],
        bullets: [
          "Use full URLs, copied from the address bar of the live page.",
          "Remove trailing spaces and line breaks introduced by copying.",
          "Check pages are live; a link to a missing page is still a broken experience.",
          "Decide whether UTM tags will come from the file's UTM columns or are already on the URL, and avoid doing both.",
        ],
      },
      {
        heading: "Plan Slugs Before You Type Them",
        body: [
          "Agree a slug pattern for the whole file, such as product name plus channel. Make sure every slug in the file is unique and does not clash with one already in your workspace. A quick sort of the slug column in your spreadsheet makes duplicates easy to spot.",
        ],
      },
      {
        heading: "Keep Sources Consistent",
        body: [
          "If the file assigns sources, spell them exactly as they appear in your saved places. PRL.gg checks whether each row's source matches its URL and flags mismatches as warnings, but consistent spelling prevents near-duplicate sources from splitting your reports in the first place.",
        ],
      },
      {
        heading: "A Final Check Before Uploading",
        body: ["Run through this short list before you choose the file."],
        steps: [
          { title: "Count The Rows", body: "Confirm the number matches the links you expect." },
          { title: "Scan For Blanks", body: "Empty required cells are a common cause of failed rows." },
          { title: "Save In The Right Format", body: "Save as CSV or Excel; avoid formats the upload does not accept." },
        ],
      },
      {
        heading: "A Worked Example: Tidying An Inherited List",
        body: [
          "An illustrative marketer inherits a list of forty product links from a colleague. Some URLs have tracking tags pasted on the end, some have trailing spaces, two products appear twice and the slug column mixes capitals and underscores. She copies the values into a fresh sample file, strips the old tags from the destinations because the UTM values will come from the file's own fields, and rebuilds every slug with one formula.",
          "Sorting by slug reveals the two duplicates, which she merges. Filtering for empty cells finds three products with no destination, which she checks with the web team. The final file has thirty-eight clean rows and uploads without a failed row.",
        ],
        note: "The list and counts are illustrative.",
      },
      {
        heading: "Preparing Campaigns And Sources In The File",
        body: ["Rows that assign campaigns and sources need the same care as slugs."],
        bullets: [
          "Check the campaign names already in PRL.gg and copy them exactly, so rows join the intended campaign.",
          "Use one cell as the master spelling for each campaign and copy it down rather than retyping.",
          "Import any new places into the UTM library before upload, so sources in the file already exist there.",
          "Keep utm_campaign values aligned with the campaign if your team reports that way.",
          "Leave a value blank only where the column guide says blanks are acceptable.",
        ],
      },
      {
        heading: "Why Preparation Pays Off",
        body: [
          "Every row that fails has to be found, understood, corrected and uploaded again, often by someone who has moved on to other work. A warning row is created but still needs a decision. Neither is difficult on its own, yet across a long file they add up to far more time than the checks that would have prevented them.",
          "Preparation also protects reporting. Consistent campaign names keep totals in one place, consistent sources keep channel breakdowns clean, and consistent slugs keep search useful. A tidy file produces a tidy set of links, and that tidiness lasts for as long as the links are in use.",
        ],
      },
    ],
    faqs: [
      { q: "How Long Should Preparation Take?", a: "It depends on the file, but for most lists a careful pass takes minutes rather than hours. A small test upload is the final check before the full file goes in." },
      { q: "How Do I Spot Duplicate Slugs Quickly?", a: "Sort the slug column so identical values sit together, or use your spreadsheet's duplicate highlighting. Also search PRL.gg for any slug you suspect is already in use." },
      { q: "Can I Use My Own Spreadsheet Layout?", a: "It is safer to paste your data into the sample file, because its columns match what PRL.gg expects." },
      { q: "Where Do I Find What Each Column Means?", a: "The column guide in the app gives an example for each column." },
      { q: "Should UTM Tags Be On The Destination URL Or In Separate Columns?", a: "Choose one approach for the file. Using the dedicated UTM fields keeps tags consistent and visible in PRL.gg." },
      { q: "Does My Spreadsheet Need A Header Row?", a: "Follow the sample file exactly, including its header row and column order. The column guide is the reference for what each column contains." },
      { q: "Can I Prepare The File In Google Sheets Or Another Tool?", a: "Any spreadsheet tool works, provided you save or download the result as CSV or Excel before uploading." },
    ],
    related: ["bulk/sample-file-and-column-guide", "bulk/csv-upload", "bulk/bulk-slugs", "resources/utm-naming-template"],
    status: "verified",
  },
  {
    slug: "bulk/sample-file-and-column-guide",
    category: "bulk",
    template: "topic",
    title: "Sample File And Column Guide",
    seoTitle: "Bulk Upload Sample File And Column Guide",
    description:
      "Download PRL.gg's bulk upload sample as Excel or CSV and use the in-app column guide, with an example for each column, to build a file that uploads cleanly.",
    eyebrow: "Template",
    intro:
      "PRL.gg provides two aids for bulk upload: a sample file you can download and a column guide that explains each column with an example. Together they are the reference for how a file should look.",
    audience: "Anyone building a bulk upload file for the first time.",
    intent: "informational",
    capabilities: ["bulk", "link-dashboard"],
    sections: [
      {
        heading: "Downloading The Sample",
        body: [
          "The Bulk Upload page has one button at the top for downloading a sample as Excel or CSV. The page is arranged with the file first, so the sample and the upload sit close together and you can move between them easily.",
          "Pick whichever format your team edits most comfortably. The sample is a starting point: replace its example rows with your own and keep the column structure.",
        ],
      },
      {
        heading: "Using The Column Guide",
        body: [
          "The column guide lists the columns the upload understands and gives an example for each. It is the authoritative reference for what goes where, so check it whenever you are unsure whether a value belongs in one column or another.",
        ],
        note: "Column names are not published outside the app, so this page does not list them. Please refer to the in-app guide, which is kept in step with the upload itself.",
      },
      {
        heading: "What The File Can Carry",
        body: ["Bulk upload can create several things for each row in one pass."],
        bullets: [
          "A short link with its custom slug.",
          "The campaign it belongs to.",
          "A UTM set for tracking.",
          "A QR code ready to download.",
        ],
      },
      {
        heading: "Another Way To Get A Template",
        body: [
          "If your workspace already has more than 50 links, you can download them as a ready Bulk Upload file. That export follows the upload format, so it doubles as a template that already contains your real slugs, campaigns and destinations. Editing a copy of last season's file is often faster than starting from the sample.",
        ],
      },
      {
        heading: "Keeping Your Template Current",
        body: [
          "The upload format may evolve as PRL.gg adds capabilities. Download a fresh sample before each large upload rather than reusing a copy saved months ago, and compare it with your working file to catch any changes before they cause failed rows.",
        ],
      },
      {
        heading: "Working With The Sample, Step By Step",
        body: ["A steady routine turns the sample into a finished file without guesswork."],
        steps: [
          { title: "Download A Fresh Copy", body: "Take the sample from the Bulk Upload page in the format your team prefers." },
          { title: "Read The Column Guide Alongside It", body: "Keep the guide open while you work so each column's example is in view." },
          { title: "Replace The Example Rows", body: "Delete the sample's rows and add your own, keeping the header and column order unchanged." },
          { title: "Fill One Row Completely First", body: "Finish a single row with every value you intend to use, check it against the guide, then copy its pattern down." },
          { title: "Save And Test", body: "Save as CSV or Excel and upload a few rows before the full file." },
        ],
      },
      {
        heading: "Mistakes The Column Guide Helps You Avoid",
        body: [
          "Most failed rows trace back to a value in the wrong column, a column renamed or reordered, or a value written in a different shape from the guide's example. Each of these looks harmless in a spreadsheet and only shows up once the upload reports its results.",
          "Comparing one completed row with the guide's examples before copying the pattern down catches nearly all of them. It takes a few minutes and is far quicker than working through a long list of failed rows afterwards.",
        ],
        note: "This page deliberately avoids naming columns. The in-app guide is the only reference we recommend, and our published material does not confirm the full set.",
      },
      {
        heading: "Sample, Export Or Blank Sheet?",
        body: ["There are three possible starting points for a file. Two are recommended."],
        bullets: [
          "The sample file: best for a first upload or a new kind of link set, since it shows the expected shape with examples.",
          "An export of more than 50 links: best for repeating an earlier structure, since it already holds real slugs, campaigns and destinations to adapt.",
          "A blank sheet: not recommended, because recreating the columns by hand invites small differences that cause failed rows.",
        ],
        note: "Whichever you choose, the in-app column guide remains the reference for what each column should contain.",
      },
    ],
    faqs: [
      { q: "Why Is This Page Marked As Needing Confirmation?", a: "Column names and some details of the template are only defined in the app. We describe the sample and guide as far as our published material allows, and point you to the app for the rest." },
      { q: "Can I Add My Own Columns To The Sample?", a: "Extra columns are not described in our published material. Keep the sample's structure as it is and store any notes of your own in a separate copy of the file." },
      { q: "Where Is The Sample File?", a: "At the top of the Bulk Upload page, with one button to download it as Excel or CSV." },
      { q: "Can You List The Column Names Here?", a: "We do not publish them outside the app. The in-app column guide is the reference and gives an example for each column." },
      { q: "Can I Use An Export As A Template?", a: "Yes. More than 50 links can be downloaded as a ready Bulk Upload file, which you can edit and upload." },
      { q: "Are The Sample's Example Rows Uploaded If I Leave Them In?", a: "Treat them as illustrations and delete them before uploading, so you only create the links you intend to create." },
      { q: "Which Is Better, The Excel Or The CSV Sample?", a: "Neither is better. Choose the format your team edits most comfortably; both are accepted by bulk upload." },
    ],
    related: ["bulk/preparing-your-spreadsheet", "organization/exporting-links", "product/bulk-link-creation", "bulk/csv-upload"],
    status: "needs-client-input",
  },
  {
    slug: "bulk/bulk-slugs",
    category: "bulk",
    template: "topic",
    title: "Bulk Slugs",
    seoTitle: "Choosing Custom Slugs For Many Links",
    description:
      "Plan custom slugs for a whole bulk upload: readable patterns, unique values, and how to avoid clashes with links already in your PRL.gg workspace.",
    eyebrow: "Slugs At Scale",
    intro:
      "A slug is the part of the short link people actually read, such as the summer in PRL.gg/summer. Choosing slugs for a hundred links at once needs a pattern rather than inspiration.",
    audience: "Teams naming many links in a single file.",
    intent: "informational",
    capabilities: ["bulk", "custom-slugs", "multi-slugs", "branded-links"],
    sections: [
      {
        heading: "Why Slugs Deserve Planning",
        body: [
          "Custom slugs make links recognisable before anyone taps them. In bulk, they also become your index: when you later search the Links list, a consistent pattern brings back exactly the group you need, while random or improvised slugs scatter results.",
        ],
      },
      {
        heading: "Patterns That Work",
        body: ["Pick one pattern for the whole file and apply it mechanically."],
        bullets: [
          "Item plus channel, for links that share a destination across places.",
          "Item plus period, for recurring promotions.",
          "Partner name plus offer, for affiliate or partner links.",
          "Short, lowercase words joined by hyphens, for readability.",
        ],
        note: "Examples: summer-ig, summer-mail, summer-wa and summer-qr all pointing at one sale page. These slugs are illustrative.",
      },
      {
        heading: "Building Slugs With Spreadsheet Formulas",
        body: [
          "Because the file is a spreadsheet, you can generate slugs from other columns using ordinary formulas: join a product code to a channel word, convert to lowercase, replace spaces with hyphens. This keeps the pattern exact across hundreds of rows and makes changes easy to apply everywhere at once.",
          "Once the formula results look right, paste them as plain values before saving, so the file you upload contains text rather than formulas.",
        ],
      },
      {
        heading: "Avoiding Clashes",
        body: [
          "Every slug must be unique. Check for duplicates within the file by sorting the slug column, and search your workspace for any slug you suspect is already taken. Rows that cannot be created are reported in the upload results, so a clash will not pass silently, but it is quicker to catch it beforehand.",
        ],
      },
      {
        heading: "Many Slugs, One Destination",
        body: [
          "PRL.gg lets many slugs point at the same destination, and each reports separately. In a bulk file that simply means several rows with the same destination and different slugs, one per channel.",
        ],
      },
      {
        heading: "A Worked Example: Slugs For A Range Of Products",
        body: [
          "An illustrative cookware brand uploads links for twenty products, each shared on packaging and on social posts. The team agrees the pattern product word plus channel: pan-pack, pan-social, wok-pack, wok-social and so on. A spreadsheet formula builds every slug from the product word column and a channel column, so forty slugs follow the pattern exactly.",
          "Sorting the result shows one clash: two products were both abbreviated to the same word. Renaming one in the source column fixes both of its slugs at once, because the formula rebuilds them. After upload, searching for any product word returns its packaging and social links side by side.",
        ],
        note: "The brand, products and slugs are illustrative.",
      },
      {
        heading: "A Slug Checklist Before Upload",
        body: ["Run through these points on the slug column before saving the file."],
        bullets: [
          "Every slug follows the agreed pattern, with no improvised exceptions.",
          "All slugs are lowercase, with hyphens rather than spaces or underscores.",
          "No two rows share a slug, and none clash with links already in the workspace.",
          "Formulas have been pasted as plain values.",
          "Slugs for printed items are short enough to type from paper if a code will not scan.",
          "No slug reveals information you would not want on a public link.",
        ],
      },
      {
        heading: "How Slugs Connect To The Rest Of PRL.gg",
        body: [
          "Slugs chosen in a bulk file shape much more than the links themselves. They are what search matches against in the Links list, so a consistent pattern turns a single word into a reliable way to find a group. They identify printed QR codes, so a readable slug makes it easy to match each code to the right label or sign. They also appear in exports, which means a well-patterned file is easier to adapt for the next upload.",
          "Because a shared slug cannot be changed without breaking the links people hold, the slug is the one decision in a bulk file that is effectively permanent. Destinations, campaigns and UTM values can all be adjusted later; the slug is worth getting right first time.",
        ],
      },
    ],
    faqs: [
      { q: "What Happens If A Slug In My File Is Already Taken?", a: "The row cannot be created with that slug, and the upload results report it. Change the slug in your file and upload that row again on its own." },
      { q: "Should Slugs Include The Campaign Name?", a: "A short word for the effort helps search and recognition, but it does not need the full campaign name. The campaign itself is assigned separately in the file." },
      { q: "Can Two Rows Share A Slug?", a: "No. Each slug must be unique. Rows sharing a destination should use different slugs." },
      { q: "Can I Let PRL.gg Choose Slugs For Me?", a: "Our published material describes choosing custom slugs. For behaviour when a slug is left blank, check the in-app column guide." },
      { q: "Can I Change A Slug After Upload?", a: "Changing a shared slug would break existing links, so plan slugs before upload. Destinations, by contrast, can be changed without affecting the link." },
      { q: "How Long Should A Slug Be?", a: "Short enough to read aloud or type from a poster, long enough to be distinctive. A couple of words joined by a hyphen is usually enough." },
      { q: "Do Slugs Affect How Links Appear To The People Who Receive Them?", a: "Yes. A readable slug on PRL.gg lets people recognise what a link is about before they tap it, which is the point of branded short links." },
    ],
    related: ["product/custom-slugs", "bulk/preparing-your-spreadsheet", "bulk/bulk-for-large-campaigns", "organization/organizing-hundreds-of-links"],
    status: "verified",
  },
  {
    slug: "bulk/bulk-utm-tagging",
    category: "bulk",
    template: "topic",
    title: "Bulk UTM Tagging",
    seoTitle: "Bulk UTM Tagging For Every Row",
    description:
      "Give every row in a PRL.gg bulk upload its own UTM set, keep sources consistent with saved places, and let the source check flag mismatched rows as warnings.",
    eyebrow: "UTM At Scale",
    intro:
      "UTM parameters tell your analytics where a visit came from. In a bulk upload, each row can carry its own UTM set, so a whole campaign arrives tagged consistently.",
    audience: "Marketers who rely on UTM data in their web analytics.",
    intent: "informational",
    capabilities: ["bulk", "utm", "issues", "campaigns"],
    sections: [
      {
        heading: "UTM Sets In One Pass",
        body: [
          "PRL.gg supports utm_source, utm_medium, utm_campaign, utm_term and utm_content on any link. Bulk upload generates UTM sets alongside slugs, campaigns and QR codes, so tagging happens as part of creation rather than as a separate job.",
          "The column guide shows how UTM values are supplied in the file. Follow it rather than appending parameters to destination URLs by hand, so tags stay visible and editable inside PRL.gg.",
        ],
      },
      {
        heading: "Consistency Is The Whole Point",
        body: ["UTM data is only as useful as it is consistent."],
        bullets: [
          "Use one spelling and one case for each source, matching your saved places.",
          "Agree what each medium means and stick to it across the file.",
          "Keep utm_campaign aligned with the PRL.gg campaign where it helps reporting.",
          "Use utm_content to distinguish placements within the same source.",
        ],
      },
      {
        heading: "The Source Check In Bulk",
        body: [
          "If a row's source does not match its URL, for example a link tagged for one network but pointing at a page on another, PRL.gg still creates the link but marks the row as a warning. Download Errors & Warnings lists these rows so you can review them and decide whether they are intentional.",
        ],
        note: "Example: a row tagged with utm_source=whatsapp but assigned the Facebook source would be flagged. The values are illustrative.",
      },
      {
        heading: "Using Your UTM Library",
        body: [
          "Saved places keep each source's usual medium, spots and terms. If your library is up to date, copying values from it into the bulk file keeps everything aligned. You can also import places in bulk, which is worth doing before a large upload if new sources are involved.",
        ],
      },
      {
        heading: "After Upload: Watch For Issues",
        body: [
          "Once links are live, PRL.gg raises an issue when clicks mostly come from a different site than the link's source. In bulk-created campaigns this is a useful early signal that a link has been shared somewhere other than planned.",
        ],
      },
      {
        heading: "A Worked Example: Tagging A Media Plan",
        body: [
          "An illustrative media plan lists thirty placements across social networks, newsletters and partner sites. The team copies each placement's source and medium from the UTM library's saved places, uses one utm_campaign value for the whole plan, and fills utm_content with a short placement name so two posts on the same network can be told apart.",
          "After upload, two rows come back as warnings. One is a genuine mistake, a newsletter row given a social source, and is corrected on the link. The other is a partner deliberately placing a link elsewhere, and is left as it is. In web analytics, every placement appears under the same campaign label with consistent sources.",
        ],
        note: "The plan, counts and placements are illustrative.",
      },
      {
        heading: "Common Tagging Mistakes In Bulk",
        body: ["Bulk files multiply small errors, so these are worth checking before upload."],
        bullets: [
          "Mixing capitals, so one source appears twice in reports.",
          "Using a medium inconsistently, such as social for some posts and paid for others on the same network.",
          "Putting parameters on the destination URL and in the UTM fields at the same time.",
          "Leaving utm_campaign different from the agreed label for a few rows.",
          "Reusing one utm_content value for several placements, which hides the difference between them.",
        ],
      },
      {
        heading: "Preparing UTM Values, Step By Step",
        body: ["A short routine keeps a whole file's tags aligned."],
        steps: [
          { title: "Update The Library First", body: "Import or add any new places so their usual medium, spots and terms already exist." },
          { title: "Fix The Campaign Label", body: "Choose the utm_campaign value once and copy it down every row that belongs to the effort." },
          { title: "Copy Sources And Mediums From Saved Places", body: "Paste them rather than typing, so spelling and case match exactly." },
          { title: "Add Content Values Where Needed", body: "Use utm_content to tell apart placements that share a source." },
          { title: "Scan For Inconsistencies", body: "Sort each UTM column so odd spellings stand out before upload." },
        ],
      },
    ],
    faqs: [
      { q: "Can I Build Tagged URLs Outside PRL.gg First?", a: "The UTM builder on the PRL.gg website shows a tagged URL building live, which is useful for checking a pattern. In a bulk file, use the UTM fields the column guide describes rather than pasting tagged URLs." },
      { q: "Do UTM Tags Affect The Short Link People See?", a: "No. Tags travel on the destination URL, which visitors reach after the redirect. The short link they see stays as clean as its slug." },
      { q: "Which UTM Parameters Can Bulk Links Carry?", a: "PRL.gg supports utm_source, utm_medium, utm_campaign, utm_term and utm_content. The column guide shows how to supply them." },
      { q: "Are Rows With Mismatched Sources Rejected?", a: "No. They are created and marked as warnings, and Download Errors & Warnings lists them." },
      { q: "Can I Add Referral Or Coupon Parameters In Bulk?", a: "PRL.gg supports referrer, affiliate and coupon crediting. Check the column guide for how these are handled in a bulk file." },
      { q: "Can I Edit UTM Values After The Upload?", a: "Yes. Bulk-created links are ordinary links, so their UTM values can be edited individually or as a group from the Links list." },
      { q: "Should Every Row Have Every UTM Parameter?", a: "Not necessarily. Source, medium and campaign are the usual core; term and content are useful when you need finer detail, such as distinguishing placements." },
    ],
    related: ["product/utm-tracking", "bulk/importing-utm-places", "bulk/errors-and-warnings", "resources/utm-naming-template"],
    status: "verified",
  },
  {
    slug: "bulk/bulk-qr-codes",
    category: "bulk",
    template: "topic",
    title: "Bulk QR Codes",
    seoTitle: "QR Codes For Every Link In An Upload",
    description:
      "Every link created by PRL.gg bulk upload comes with its own QR code. See how bulk QR codes help print runs, packaging and signage, and how to manage them later.",
    eyebrow: "QR At Scale",
    intro:
      "Bulk upload creates a QR code for every link it makes. For print runs, packaging and signage, that means a whole set of scannable codes arrives in the same step as the links themselves.",
    audience: "Teams producing printed material or physical products at volume.",
    intent: "informational",
    capabilities: ["bulk", "qr", "destination-edit", "analytics", "link-dashboard"],
    sections: [
      {
        heading: "A QR Code For Every Row",
        body: [
          "Every short link in PRL.gg comes with an instant, download-ready QR code, and bulk upload generates QR codes in the same pass as slugs, campaigns and UTM sets. PRL.gg offers PNG, SVG and a branded frame, and QR colours can be set.",
        ],
      },
      {
        heading: "Why The Code Encodes The Short Link",
        body: [
          "Each QR code points at its short link, not directly at the destination. That matters a great deal at scale: if a product page moves or a promotion changes, you update the link's destination and every printed code follows. There is no reprint.",
          "For a print run of many items, this is the difference between a correction taking minutes and a correction requiring new stock.",
        ],
      },
      {
        heading: "Finding And Tracking The Codes",
        body: ["Once created, bulk QR codes are managed like any other."],
        bullets: [
          "Filter the Links list by QR code to see which links have one made.",
          "QR scans appear in analytics like any other source.",
          "Each link's own page holds its code for download.",
        ],
        note: "Example: a shop printing shelf cards for a range of products could create one link and code per product in a single upload. The scenario is illustrative.",
      },
      {
        heading: "Planning A Printed Set",
        body: [
          "Use slugs that identify the item, so codes are easy to match to the right card, label or poster. Make sure each destination is the page someone would expect after scanning, and test-scan a sample before sending the full set to print.",
          "PRL.gg scan-tests its QR designs before offering them, but your print conditions, such as size and paper, still deserve a quick check.",
        ],
      },
      {
        heading: "Retiring Printed Codes",
        body: [
          "When a printed item reaches the end of its life, think before disabling the link. A code may stay on packaging or in a drawer long after a campaign ends. Redirecting it to a current page is often kinder to whoever scans it next.",
        ],
      },
      {
        heading: "A Worked Example: Event Signage",
        body: [
          "An illustrative conference needs a QR code on each of twenty session signs, each leading to that session's page. The organisers upload one row per session with slugs such as talk-room-a-morning, assign every row to the conference campaign and get twenty links with codes in one pass.",
          "They download each code as SVG for the printers, test-scan a printed proof of two signs and send the rest. On the day, one session moves to a different page. Its link's destination is updated in seconds and the printed sign keeps working. Afterwards, analytics show which sessions drew the most scans, all within one campaign total.",
        ],
        note: "The event, sessions and counts are illustrative.",
      },
      {
        heading: "Preparing Codes For Print",
        body: ["A few checks before the print run prevent expensive corrections."],
        steps: [
          { title: "Confirm Every Link Has A Code", body: "Filter the Links list by QR code to make sure none are missing." },
          { title: "Choose The Format", body: "SVG scales cleanly for large signage; PNG suits many everyday layouts." },
          { title: "Check Colours And Contrast", body: "If you set QR colours, keep strong contrast between code and background." },
          { title: "Scan A Printed Proof", body: "Test at the real size and on the real material before printing the full set." },
          { title: "Record Which Code Is Where", body: "Readable slugs make it easy to match each code to its sign, label or card." },
        ],
      },
      {
        heading: "Mistakes To Avoid With Codes At Volume",
        body: ["Errors in a print run are multiplied by every copy, so these deserve attention."],
        bullets: [
          "Printing before every link has its code, discovered only when a sign is blank.",
          "Using slugs that do not identify the item, so codes get attached to the wrong product.",
          "Pointing printed codes at pages likely to disappear soon, without a plan to redirect them.",
          "Choosing low-contrast colours that look good on screen but scan poorly on paper.",
          "Disabling links when a campaign ends while the printed items are still in circulation.",
        ],
      },
    ],
    faqs: [
      { q: "Can I Measure Printed And Digital Channels For One Product?", a: "Yes. Give the printed item and each digital placement their own links to the same destination. Each reports separately, and a campaign can total them." },
      { q: "Will A Printed Code Stop Working If The Campaign Ends?", a: "Only if you disable or expire the link. Archiving the campaign does not affect the links, so decide deliberately what each printed code should do afterwards." },
      { q: "Does Every Bulk-Created Link Get A QR Code?", a: "Yes. Bulk upload generates QR codes along with the links." },
      { q: "Which QR Formats Are Available?", a: "PRL.gg offers PNG, SVG and a branded frame, and QR colours can be set." },
      { q: "Can I Change Where A Printed Code Goes?", a: "Yes. Change the link's destination and every printed code follows, because the code encodes the short link." },
      { q: "Can I Download All The Codes As One Archive?", a: "A combined download of all QR codes from an upload is not documented. Codes are available per link." },
      { q: "Do Scans And Clicks Report Separately?", a: "QR scans show up in analytics as a source like any other, so you can compare printed and digital channels for the same campaign." },
    ],
    related: ["product/qr-code-generator", "resources/qr-print-checklist", "bulk/bulk-for-product-catalogs", "guides/download-a-qr-code"],
    status: "verified",
  },
  {
    slug: "bulk/bulk-campaign-organization",
    category: "bulk",
    template: "topic",
    title: "Bulk Campaign Organization",
    seoTitle: "Assigning Campaigns During Bulk Upload",
    description:
      "Assign campaigns as part of a PRL.gg bulk upload so links arrive already grouped, with campaign totals ready from the first click and no sorting afterwards.",
    eyebrow: "Campaigns In Bulk",
    intro:
      "Bulk upload creates campaigns along with links, so a whole set can arrive already grouped. Getting the campaign column right means there is nothing to sort out afterwards.",
    audience: "Marketers uploading links for one or several campaigns.",
    intent: "informational",
    capabilities: ["bulk", "campaigns", "analytics", "utm"],
    sections: [
      {
        heading: "Why Assign At Upload Time",
        body: [
          "Links created outside a campaign have to be grouped later, and later often means never. Assigning campaigns in the file means campaign totals are meaningful from the first click, and nobody needs to hunt through the Links list to gather a promotion's links together.",
          "It also makes the upload itself easier to check. After processing, open the campaign and compare the number of links in it with the number of rows you intended for it. A mismatch points straight at rows that failed or were assigned elsewhere.",
        ],
      },
      {
        heading: "One Campaign Or Several In One File",
        body: [
          "A single file can carry links for one campaign or several. One campaign per file is simpler to review; several per file is efficient when a launch spans related efforts. Either way, the column guide shows how the campaign is specified for each row.",
        ],
        note: "Example: a file with rows for Spring Launch and Spring Launch EU, each row assigned to the right one. Names are illustrative.",
      },
      {
        heading: "Spelling Matters",
        body: ["A campaign name typed two ways becomes two campaigns."],
        bullets: [
          "Copy campaign names from one cell rather than retyping them.",
          "Watch for trailing spaces and inconsistent capitals.",
          "Check existing campaign names in PRL.gg before using them in the file.",
          "Follow your team's naming convention.",
        ],
      },
      {
        heading: "Pairing Campaigns With UTM Labels",
        body: [
          "The PRL.gg campaign and the utm_campaign parameter are separate. In a bulk file you can keep them aligned deliberately, so reports in PRL.gg and in your web analytics describe the same effort with the same name.",
        ],
      },
      {
        heading: "Fixing Assignments After Upload",
        body: [
          "If some rows landed in the wrong campaign, you do not need to re-upload. Move the links to the right campaign and choose whether to keep, set or remove their utm_campaign label, or add them to the correct campaign from inside it with a review step.",
        ],
      },
      {
        heading: "A Worked Example: Two Regional Campaigns In One File",
        body: [
          "An illustrative brand prepares a single file for a UK and an Irish version of the same promotion, with twenty rows for each. One cell at the top of a helper column holds each campaign name, and every row copies from it rather than retyping. After upload, the team opens each campaign and counts its links: twenty and nineteen.",
          "The missing link is easy to trace. Recent uploads shows one failed row, a duplicated slug in the Irish half. The slug is corrected, the row is uploaded on its own, and the Irish campaign reaches twenty. Both campaigns report from the first click, with no sorting afterwards.",
        ],
        note: "The brand, regions and counts are illustrative.",
      },
      {
        heading: "Checking Campaign Assignment After Upload",
        body: ["A quick check confirms that rows landed where they were meant to."],
        bullets: [
          "Open each campaign named in the file and compare its link count with the rows intended for it.",
          "Look for unexpected new campaigns, which usually mean a misspelt name.",
          "Search for the file's slug word to catch rows that arrived as \"No campaign\".",
          "Spot-check a few links' utm_campaign values against the agreed label.",
          "Archive or delete any stray campaign once its links are moved to the right one.",
        ],
      },
      {
        heading: "Deciding How To Split Files By Campaign",
        body: [
          "One file per campaign is the easiest to check: the upload's results map directly onto one campaign, and its link count should match the file's rows exactly. It suits teams uploading occasionally or handing work between people, because each file tells a complete story.",
          "Several campaigns in one file suits closely related efforts prepared together, such as regional versions of the same promotion. It saves an upload but makes checking slightly harder, so a helper column showing which campaign each row belongs to, and a count of rows per campaign, are worth keeping in the spreadsheet. Either approach produces the same links; choose the one your team can review most reliably.",
        ],
      },
    ],
    faqs: [
      { q: "Should I Create The Campaign In PRL.gg Before Uploading?", a: "Bulk upload can create campaigns along with links. Creating it first lets you set a default coupon code and confirm the exact name before rows refer to it." },
      { q: "Can Bulk Upload Add Links To A Campaign That Already Exists?", a: "The column guide shows how each row's campaign is specified. Copy existing campaign names exactly from PRL.gg so rows join the campaign you intend." },
      { q: "Can One Upload Cover Several Campaigns?", a: "Bulk upload creates campaigns along with links. The column guide shows how each row's campaign is specified." },
      { q: "What If I Misspell A Campaign Name?", a: "You may end up with an extra campaign. Move the affected links to the right one and archive or delete the stray campaign; links are kept either way." },
      { q: "Do Campaign Totals Include Bulk-Created Links Straight Away?", a: "Yes. Links assigned to a campaign report as part of it from their first click." },
      { q: "Can I Leave The Campaign Blank For Some Rows?", a: "Links can exist without a campaign and show as \"No campaign\". Check the column guide for how a blank campaign value is treated in the file." },
      { q: "Can A Campaign From The File Also Get A Default Coupon Code?", a: "Campaigns can carry a default coupon code. If the code is not set through the upload, you can add it to the campaign afterwards." },
    ],
    related: ["product/campaign-management", "organization/naming-campaigns", "organization/moving-links-between-campaigns", "bulk/bulk-for-large-campaigns"],
    status: "verified",
  },
  {
    slug: "bulk/errors-and-warnings",
    category: "bulk",
    template: "topic",
    title: "Errors And Warnings",
    seoTitle: "Understanding Bulk Upload Errors And Warnings",
    description:
      "Understand PRL.gg bulk upload results: created, skipped and failed rows, source-mismatch warnings, and how Download Errors & Warnings helps you fix them.",
    eyebrow: "Row Results",
    intro:
      "Not every row in every file will be perfect. PRL.gg reports what happened to each row so you can fix problems quickly rather than guessing which links exist.",
    audience: "Anyone reviewing the outcome of a bulk upload.",
    intent: "informational",
    capabilities: ["bulk", "utm", "issues"],
    sections: [
      {
        heading: "The Three Outcomes",
        body: ["Each upload reports how many links were created, skipped or failed."],
        bullets: [
          "Created: the row produced a working short link.",
          "Skipped: the row was not used to create a link.",
          "Failed: the row could not be turned into a link.",
        ],
        note: "Exact reasons a row is skipped or fails are shown in the upload's per-row results. We do not list specific error messages here because they are defined in the app.",
      },
      {
        heading: "Warnings Are Different",
        body: [
          "A warning means the row was created but something deserves a second look. The documented case is a source mismatch: the row's source does not match its URL. Rather than blocking the row, PRL.gg creates the link and flags it, because sometimes the mismatch is intentional.",
        ],
      },
      {
        heading: "Download Errors & Warnings",
        body: [
          "The Download Errors & Warnings option gives you a list of the affected rows. Because it is a file, you can work through it in the same spreadsheet tool you used to prepare the upload.",
        ],
        steps: [
          { title: "Download The List", body: "Use Download Errors & Warnings after the upload." },
          { title: "Fix Failed Rows", body: "Correct the data in your spreadsheet and upload those rows again." },
          { title: "Review Warnings", body: "Decide whether each mismatch is a mistake; fix the link in PRL.gg if so." },
        ],
      },
      {
        heading: "Re-Uploading Only What Needs It",
        body: [
          "When you re-upload corrected rows, include only those rows. Rows that were already created have taken their slugs, so including them again would produce new problems rather than solve old ones.",
          "A simple way to manage this is to work from the downloaded list itself: correct the rows in that file, save it, and upload it as a separate, smaller file. Your original spreadsheet stays as a record of the first attempt.",
        ],
      },
      {
        heading: "Coming Back Later",
        body: [
          "Results are not lost when you leave the page. Recent uploads keeps each file's history, and opening an upload shows every row's result, which you can export again or use to jump to the links it made.",
        ],
      },
      {
        heading: "A Worked Example: Reading A Mixed Result",
        body: [
          "An illustrative upload of sixty rows reports fifty-five created, two skipped and three failed, with four warnings among the created rows. The marketer downloads errors and warnings and opens the list in her spreadsheet. The failed rows turn out to be two duplicated slugs and one destination missing its protocol. She fixes them in that file and uploads the three rows on their own.",
          "Reading the two skipped rows' results shows they were rows she had left in by mistake, so nothing needs doing. Of the four warnings, three are partner placements deliberately tagged for a different network and stay as they are. The fourth is a genuine mismatch, which she corrects on the link itself.",
        ],
        note: "The counts and causes in this example are illustrative; the app shows the actual reason for each row.",
      },
      {
        heading: "A Triage Order That Saves Time",
        body: ["When results come back with several kinds of problem, work through them in a sensible order."],
        steps: [
          { title: "Failed Rows First", body: "These links do not exist yet, so anything depending on them is blocked." },
          { title: "Warnings Second", body: "These links are live; decide quickly whether each mismatch is intended." },
          { title: "Skipped Rows Last", body: "Check whether each skip was expected before deciding whether to upload it again." },
          { title: "Confirm The Totals", body: "Open the campaign or jump to the upload's links to check the final count matches the plan." },
        ],
      },
      {
        heading: "Learning From Each Upload",
        body: [
          "The errors and warnings from one upload are the best guide to preparing the next. If failed rows keep coming from duplicated slugs, add a duplicate check to your preparation routine. If warnings keep appearing for the same source, the saved place may need a clearer name or the team may need reminding which source to use for that channel.",
          "Keeping the downloaded lists alongside each source file builds a small record of what tends to go wrong. After a few uploads, most teams find the same two or three causes account for nearly every problem, and a short checklist aimed at those causes removes most of them before the next file is ever uploaded.",
        ],
      },
    ],
    faqs: [
      { q: "Do Warnings Ever Turn Into Issues Later?", a: "They are separate checks. The upload warns about a source mismatch in the row; once the link is live, PRL.gg raises an issue if clicks mostly come from a different site than the link's source." },
      { q: "Are Skipped Rows A Problem?", a: "Not always. Read each skipped row's result in the upload; if the skip was unintended, correct the row and upload it again on its own." },
      { q: "Is A Row With A Warning Created?", a: "Yes. Warning rows, such as source mismatches, are created and listed for review." },
      { q: "Where Can I See Why A Row Failed?", a: "Open the upload from Recent uploads to see each row's result, or use Download Errors & Warnings." },
      { q: "Should I Re-Upload The Whole File After Fixing Errors?", a: "No. Re-upload only the corrected rows, since the others already exist." },
      { q: "Why Would A Source Mismatch Be Intentional?", a: "Sometimes a link tagged for one channel is deliberately placed on another, for example a partner sharing your Instagram link in a newsletter. The warning lets you confirm rather than blocking the row." },
      { q: "Can I Prevent Most Errors Before Uploading?", a: "Yes. Start from the sample file, follow the column guide, check slugs for duplicates and clean destination URLs before you upload." },
    ],
    related: ["bulk/upload-history", "bulk/csv-upload", "guides/fix-a-source-mismatch", "bulk/bulk-utm-tagging"],
    status: "verified",
  },
  {
    slug: "bulk/upload-history",
    category: "bulk",
    template: "topic",
    title: "Upload History",
    seoTitle: "Recent Uploads And Per-Row Results",
    description:
      "PRL.gg keeps a history of every bulk upload: who uploaded each file, when, and how many links were created, skipped or failed, with per-row results to export.",
    eyebrow: "History",
    intro:
      "Recent uploads is the record of every bulk file your workspace has processed. It answers who uploaded what, when, and with what result, long after the upload screen has closed.",
    audience: "Team leads and anyone auditing or revisiting past uploads.",
    intent: "informational",
    capabilities: ["bulk", "logs", "team", "link-history"],
    sections: [
      {
        heading: "What Each Entry Shows",
        body: ["Every upload in the list records the essentials."],
        bullets: [
          "Who uploaded the file.",
          "When it was uploaded.",
          "How many links were created, skipped or failed.",
        ],
      },
      {
        heading: "Opening An Upload",
        body: [
          "Open any upload to see every row's result. From there you can export the results as a file or jump straight to the links the upload made. That makes the history a working tool rather than just a log.",
          "Seeing results row by row matters most for large files. A summary that says a handful of rows failed is useful; knowing exactly which rows, and being able to export them, is what lets you fix them in minutes rather than comparing spreadsheets by eye.",
        ],
      },
      {
        heading: "Everyday Uses",
        body: ["The history helps in a number of practical situations."],
        steps: [
          { title: "Finishing A Fix", body: "Return to yesterday's upload to see which rows still need attention." },
          { title: "Handing Over", body: "Share an upload's exported results with the colleague taking over the campaign." },
          { title: "Answering Questions", body: "When someone asks where a batch of links came from, the history names the person and the time." },
          { title: "Reviewing Created Links", body: "Jump from the upload to its links to check them in the Links list." },
        ],
      },
      {
        heading: "How It Fits With Other Records",
        body: [
          "Upload history sits alongside PRL.gg's other records. Each link has its own History of changes, the Logs page covers sign-ins, actions and data changes, and Team activity summarises what each person has done over 7, 30 or 90 days. Together they make bulk work as traceable as links made by hand.",
        ],
      },
      {
        heading: "Good Habits",
        body: [
          "Give upload files descriptive names before uploading, so the history is easy to scan. Keep your own copy of each source file alongside the exported results, and note in your team's channel when a large upload has been completed.",
        ],
      },
      {
        heading: "A Worked Example: Tracing A Batch Of Links",
        body: [
          "An illustrative manager notices forty unfamiliar links in the workspace, all created on the same afternoon. Filtering the Links list by date shows when they appeared; Recent uploads shows a file uploaded at that time by a colleague in the partnerships team, with forty rows created and none failed.",
          "Opening the upload, the manager jumps straight to its links and sees they belong to a new partner campaign. A question that could have taken a round of messages is answered from the record, and the manager can follow up with the right person about naming if anything looks off.",
        ],
        note: "The people and numbers are illustrative.",
      },
      {
        heading: "Using The History For Quality Checks",
        body: ["Recent uploads is also a simple way to review how bulk work is going across the team."],
        bullets: [
          "Look for uploads with a high share of failed rows, which may point to an outdated template.",
          "Check that large uploads were preceded by a small test upload.",
          "Confirm that corrected rows were re-uploaded after an upload with failures.",
          "Use exported results as part of a campaign's hand-over notes.",
          "Pair the history with Team activity to see bulk and manual work together.",
        ],
      },
      {
        heading: "Keeping An Upload Record Your Team Can Rely On",
        body: ["The history is most valuable when it is paired with a few simple practices."],
        steps: [
          { title: "Name The File Before Upload", body: "Include the effort and date in the file name so entries are easy to recognise." },
          { title: "Store The Source File", body: "Keep the uploaded file in a shared location the team can find." },
          { title: "Export The Results", body: "Save the per-row results next to the source file once the upload is complete." },
          { title: "Record Follow-Ups", body: "Note any corrected rows uploaded afterwards, so the full set can be reconstructed." },
          { title: "Announce Large Uploads", body: "Tell the team when many links have arrived, so nobody is surprised by them." },
        ],
      },
    ],
    faqs: [
      { q: "Does Upload History Replace Link History?", a: "No. Upload history records the file and its row results; each link's own History records changes made to that link afterwards. Both are useful for different questions." },
      { q: "Can I Re-Run An Old Upload From The History?", a: "Re-running an upload is not described in our published material. Keep your source file, and upload a corrected or updated copy as a new upload if you need to." },
      { q: "Can I See Who Ran An Upload?", a: "Yes. Recent uploads records who uploaded each file and when." },
      { q: "Can I Export An Upload's Results?", a: "Yes. Open the upload to see each row's result and export it." },
      { q: "How Long Is Upload History Kept?", a: "A retention period is not published. Export the results of any upload you need to keep long term, and store them with the original file." },
      { q: "Can I Jump From An Upload To The Links It Created?", a: "Yes. Opening an upload lets you jump straight to the links it made, which is the quickest way to review them in the Links list." },
      { q: "Does The History Show Uploads By My Teammates?", a: "Recent uploads records who uploaded each file, so uploads from across the team are attributable. What each person can see depends on their role." },
    ],
    related: ["bulk/errors-and-warnings", "product/bulk-link-creation", "organization/link-ownership", "bulk/csv-upload"],
    status: "verified",
  },
  {
    slug: "bulk/bulk-upload-vs-several-links",
    category: "bulk",
    template: "resource",
    title: "Bulk Upload Vs Several Links",
    seoTitle: "Bulk Upload Or Several Links: Which To Use",
    description:
      "Compare PRL.gg's two ways to make many links: a bulk CSV or Excel upload, or the Create link flow with a link for each place. Here is when each one fits best.",
    eyebrow: "Choosing A Method",
    intro:
      "PRL.gg offers two ways to make many links: upload a file, or use the Create link flow to make a link for each place. They overlap, but each is clearly better in certain situations.",
    audience: "Anyone deciding how to create a set of links.",
    intent: "informational",
    capabilities: ["bulk", "create-link-steps", "utm", "multi-slugs"],
    sections: [
      {
        heading: "The Two Methods In Brief",
        body: [
          "Bulk upload takes a CSV or Excel file and creates links, slugs, campaigns, UTM sets and QR codes in one pass. The Create link flow runs through steps (Link, UTM Tracking, Security, Scheduling and Review) and, on the UTM Tracking step, can switch from one link to a link for each place, picking from saved places or adding custom ones.",
        ],
      },
      {
        heading: "Choose Several Links When",
        body: ["The create flow suits sets that share a destination."],
        bullets: [
          "One destination is being shared across a handful of channels.",
          "You want to see every UTM tag as the links are built.",
          "You want to add security or scheduling settings as part of the flow.",
          "Test destination is useful to confirm the page before creating.",
        ],
      },
      {
        heading: "Choose Bulk Upload When",
        body: ["A file suits sets that are really lists."],
        bullets: [
          "Each link has a different destination, such as one per product.",
          "The list already exists in a spreadsheet or another system.",
          "You need dozens or hundreds of links at once.",
          "You want to reuse last season's structure from an export.",
        ],
      },
      {
        heading: "A Rule Of Thumb",
        body: [
          "If you could describe the set as \"this page, shared in these places\", use the create flow. If you would describe it as \"this list of things, each with its own page\", use a file. Many teams use both in the same week without any conflict.",
        ],
        note: "Example: a webinar promoted on five channels suits the create flow; a catalogue of sixty products suits bulk upload.",
      },
      {
        heading: "Either Way, The Result Is The Same",
        body: [
          "Links created by either method behave identically afterwards. They appear in the Links list, report analytics, carry QR codes and can be edited, grouped, protected or disabled in exactly the same way.",
        ],
      },
      {
        heading: "Worked Examples: Three Common Situations",
        body: ["These illustrative cases show how the rule of thumb plays out."],
        bullets: [
          "A podcast episode promoted on four networks and in a newsletter: one destination, five places. Use the create flow with a link for each place.",
          "A shop adding links for every item in a new range of forty products: forty destinations from an existing list. Use bulk upload.",
          "A conference with twelve partner sites all linking to one registration page: one destination, but the partner list already sits in a spreadsheet. Either works; the create flow with custom places added in bulk is often quickest, while a file suits a team that also wants slugs planned by formula.",
          "Next season's version of a large campaign: export the current links and reuse the file for a bulk upload.",
        ],
        note: "All scenarios are illustrative.",
      },
      {
        heading: "Questions To Ask Before Choosing",
        body: ["If the choice still is not obvious, these questions usually settle it."],
        steps: [
          { title: "How Many Destinations?", body: "One destination points to the create flow; many distinct destinations point to a file." },
          { title: "Where Does The List Live Now?", body: "If it is already a spreadsheet, a file saves retyping." },
          { title: "Do You Need Security Or Scheduling For Every Link?", body: "The create flow includes those steps; for a file, check what the column guide supports." },
          { title: "Who Is Doing The Work?", body: "Someone new to PRL.gg often finds the guided flow easier for a first set." },
        ],
      },
      {
        heading: "Mistakes When Choosing A Method",
        body: ["Picking the wrong tool rarely causes harm, but it often wastes time."],
        bullets: [
          "Building a spreadsheet for five links to one page, when the create flow would take a minute.",
          "Typing forty product links one at a time because a file seemed unfamiliar.",
          "Using a file when each link needs careful security or scheduling choices that are easier in the guided steps.",
          "Forgetting that saved places can be added in bulk in the create flow, without any file.",
          "Ignoring the export when repeating a large structure that already exists.",
        ],
      },
    ],
    faqs: [
      { q: "Can I Switch Methods Partway Through A Project?", a: "Yes. Because both methods create standard links, you can upload the bulk of a set and add late additions through the create flow, all in the same campaign." },
      { q: "Do Both Methods Produce QR Codes?", a: "Yes. Every short link in PRL.gg comes with a download-ready QR code, whichever way it was created." },
      { q: "Is One Method More Accurate Than The Other?", a: "No. Both create standard PRL.gg links. Accuracy depends on the data you supply." },
      { q: "Can I Add Places In Bulk Without A File?", a: "Yes. In the several-links flow you can add custom places one by one or in bulk, or import them from a file." },
      { q: "Can I Mix Methods Within One Campaign?", a: "Yes. Links from either method can belong to the same campaign." },
      { q: "Which Method Is Quicker To Learn?", a: "The create flow, because it guides you step by step. Bulk upload pays off once you have a list long enough that typing each link would take longer than preparing a file." },
      { q: "Can I Add Protection Settings In Bulk?", a: "The create flow includes a Security step. For what a bulk file can set, check the in-app column guide; you can also edit protection on links after upload." },
    ],
    related: ["guides/create-links-for-several-sources", "product/bulk-link-creation", "bulk/csv-upload", "organization/organizing-by-source"],
    status: "verified",
  },
  {
    slug: "bulk/bulk-for-large-campaigns",
    category: "bulk",
    template: "use-case",
    title: "Bulk For Large Campaigns",
    seoTitle: "Bulk Links For Large Multi-Channel Campaigns",
    description:
      "Plan a large campaign as a spreadsheet and create every channel link in one PRL.gg upload, each with its own slug, UTM set and QR code, reporting as one total.",
    eyebrow: "Large Campaigns",
    intro:
      "Big campaigns involve many placements: social posts, newsletters, partner sites, print. Bulk upload lets you plan them as a spreadsheet and create every link in one go.",
    audience: "Campaign managers and media planners working across many placements.",
    intent: "commercial",
    capabilities: ["bulk", "campaigns", "utm", "qr", "multi-slugs", "analytics"],
    sections: [
      {
        heading: "From Media Plan To Links",
        body: [
          "Many campaigns already begin life as a spreadsheet: a media plan listing each placement, its channel and its timing. That plan is most of a bulk upload file. Add a slug and destination per row, align the UTM values, and the plan becomes a set of working links.",
          "Working this way also keeps the plan and the links in step. The file you upload is the record of what was created, and Recent uploads shows who uploaded it and how every row turned out, so there is no separate list to maintain.",
        ],
      },
      {
        heading: "What Arrives After Upload",
        body: ["One upload can produce the whole campaign kit."],
        bullets: [
          "A short link per placement, each with a readable slug.",
          "A UTM set per link, so web analytics sees every placement.",
          "A QR code per link, ready for any printed placement.",
          "Campaign assignment, so everything reports as one total.",
        ],
      },
      {
        heading: "Reading The Campaign",
        body: [
          "Because every placement has its own link, PRL.gg reports each separately while the campaign reads as one number. Analytics break down clicks, visitors, sources, devices and countries, and the Overview chart can compare periods to show how the campaign is tracking.",
        ],
        note: "Example: a seasonal campaign with links for several social channels, a newsletter, three partner sites and a poster. The mix is illustrative.",
      },
      {
        heading: "Managing Changes Mid-Campaign",
        body: [
          "Plans change. If a landing page moves, update the destination on the affected links and every shared post and printed code follows. If a new placement is added, create its link through the create flow or a small follow-up upload. Group edits handle changes that apply to many links at once.",
        ],
      },
      {
        heading: "Before You Scale Up",
        body: [
          "PRL.gg does not publish limits on rows or file size. If your campaign is unusually large, it is sensible to discuss it with the team first at https://prl.gg/book-a-call/, and to run a small test upload before the full file.",
        ],
      },
      {
        heading: "From Plan To Launch, Step By Step",
        body: ["A large campaign benefits from a fixed sequence, so nothing is created twice or missed."],
        steps: [
          { title: "Freeze The Placement List", body: "Agree the media plan's rows before building the file, so late changes are handled as follow-ups." },
          { title: "Prepare Supporting Data", body: "Create the campaign name, import any new places into the UTM library, and agree the slug pattern." },
          { title: "Build The File From The Sample", body: "Copy each placement into the sample, following the column guide." },
          { title: "Test, Then Upload In Full", body: "Upload a handful of rows, check them, then upload the rest." },
          { title: "Fix And Confirm", body: "Correct failed rows, review warnings, and check the campaign's link count against the plan." },
          { title: "Distribute Links", body: "Send each placement owner the correct link or QR code, using readable slugs to avoid mix-ups." },
        ],
      },
      {
        heading: "What To Measure During A Large Campaign",
        body: [
          "Start each review with the campaign total, then move to the source breakdown to see which placements carry the effort. Compare clicks with unique visitors to tell broad reach from repeat interest. Watch the Issues page as well; with many placements, a link shared in an unplanned place is more likely, and an issue is often the first sign.",
          "At the end, the per-placement figures are the most valuable output. They show which placements earned their place in the next media plan and which can be dropped, evidence that only exists because every placement had its own link.",
        ],
      },
      {
        heading: "Mistakes That Hurt Large Campaigns",
        body: ["The bigger the campaign, the more a small slip costs."],
        bullets: [
          "Two placements sharing one link, so their results cannot be separated.",
          "Inconsistent utm_campaign values across rows, splitting the effort in web analytics.",
          "Uploading before the placement list is agreed, leading to repeated follow-up uploads.",
          "Sending a placement owner the wrong link because slugs did not identify the placement.",
          "Not checking the campaign's link count against the plan after upload.",
        ],
      },
    ],
    faqs: [
      { q: "Can Placement Owners See Their Own Link's Results?", a: "That depends on their role in the workspace. Roles decide who can view links; for people outside the team, share the figures in your regular report." },
      { q: "Should I Split A Very Large Campaign Into Several Files?", a: "It can make review easier, for example one file per channel group, all assigned to the same campaign. The campaign still reports as one total." },
      { q: "Can I Add Placements After The Main Upload?", a: "Yes. Create them individually, through the several-links flow, or in a smaller follow-up upload." },
      { q: "Will The Campaign Report As One Number?", a: "Yes, as long as the links are assigned to the same campaign." },
      { q: "Is There A Maximum Campaign Size?", a: "No limits are published. Talk to the PRL.gg team before a very large upload." },
      { q: "How Do I Keep Partners' Links Distinct From Our Own Channels?", a: "Give each partner placement its own slug and source. Each link reports separately, so partner traffic and owned-channel traffic can be compared within the same campaign." },
      { q: "Can Links End Automatically When The Campaign Does?", a: "Yes. Links can carry an expiry date that disables them once it passes, and they can be extended or reactivated later without reissuing them." },
    ],
    related: ["product/campaign-management", "bulk/bulk-campaign-organization", "bulk/bulk-slugs", "resources/campaign-launch-checklist"],
    status: "verified",
  },
  {
    slug: "bulk/bulk-for-product-catalogs",
    category: "bulk",
    template: "use-case",
    title: "Bulk For Product Catalogs",
    seoTitle: "A Short Link For Every Product",
    description:
      "Create a short link and QR code for every product in a catalogue with one PRL.gg upload, then update destinations as pages change without reprinting anything.",
    eyebrow: "Catalogues",
    intro:
      "A product catalogue is a list, and lists are what bulk upload is for. One file can give every product its own short link and QR code, ready for packaging, shelf cards, social posts or printed catalogues.",
    audience: "Retailers, brands and e-commerce teams with many products.",
    intent: "commercial",
    capabilities: ["bulk", "qr", "custom-slugs", "destination-edit", "analytics"],
    sections: [
      {
        heading: "Why Give Each Product A Link",
        body: [
          "A short link per product makes every item easy to share and easy to measure. Instead of long product URLs with tracking strings attached, each item gets a readable link and a QR code. Analytics then show which products draw attention, from which countries and devices.",
        ],
      },
      {
        heading: "Building The File From Your Catalogue",
        body: ["Most shops can export a product list, which becomes the starting point."],
        steps: [
          { title: "Export Your Products", body: "Take product names and page URLs from your shop or catalogue system." },
          { title: "Move Them Into The Sample File", body: "Paste values into the PRL.gg sample, following the column guide." },
          { title: "Generate Slugs", body: "Use a formula to turn product names or codes into consistent slugs." },
          { title: "Upload And Review", body: "Check created, skipped and failed rows, and fix any errors." },
        ],
      },
      {
        heading: "Printed Codes That Stay Correct",
        body: [
          "Product pages move more often than packaging is reprinted. Because each QR code encodes the short link rather than the product URL, you can update a destination when a page changes and every printed code follows.",
        ],
        note: "Example: when a product is discontinued, its link can be pointed at a successor or a category page, so scans from old packaging still help the customer.",
      },
      {
        heading: "Organising A Catalogue Of Links",
        body: [
          "Group catalogue links into a campaign if they belong to a range or season, and use a slug pattern that makes each product easy to find with a single search. Filter by QR code to confirm every product has its code made before printing.",
        ],
      },
      {
        heading: "What PRL.gg Does Not Do Here",
        body: [
          "PRL.gg does not connect directly to shop platforms in any documented way, so the catalogue reaches PRL.gg through a file. Keep your product list and your bulk file in step when you add new products.",
        ],
      },
      {
        heading: "A Worked Example: A Seasonal Range",
        body: [
          "An illustrative homeware brand launches an autumn range of thirty-two products, each with a printed tag and a social post. They export the range from their shop, paste product names and page URLs into the sample, and build two slugs per product with a formula: one ending in -tag for packaging and one ending in -social. Every row is assigned to the autumn range campaign.",
          "The upload creates sixty-four links and codes. Before printing, the QR code filter confirms none is missing. Two months later, three products sell out and their pages are retired; the tag links are pointed at the range page, so customers scanning old packaging still find something useful.",
        ],
        note: "The brand, range and counts are illustrative.",
      },
      {
        heading: "What To Measure Across A Catalogue",
        body: ["Product links turn a catalogue into a simple attention report."],
        bullets: [
          "Sort the Links list by clicks or unique visitors to see which products draw interest.",
          "Compare packaging and social links for the same product to see which channel brings people to it.",
          "Read countries and devices for top products to understand who is looking.",
          "Use the campaign total to compare one range or season with another.",
          "Watch the \"no clicks yet\" count for products whose links are never used.",
        ],
        note: "PRL.gg measures clicks and scans. Sales figures come from your shop, so read the two together.",
      },
      {
        heading: "Mistakes To Avoid With Catalogue Links",
        body: ["Catalogue links last a long time, so early choices matter."],
        bullets: [
          "Using internal product codes as slugs when customers will see them on packaging.",
          "Pointing links at search results or filtered pages that may change shape.",
          "Disabling a discontinued product's link instead of redirecting it to a successor.",
          "Adding new products by hand with a different slug pattern from the original file.",
          "Reading clicks as sales without comparing them with your shop's figures.",
        ],
        note: "Health scanning marks links as working, broken or with warnings, which helps catch product pages that have disappeared.",
      },
    ],
    faqs: [
      { q: "Can I Keep My Catalogue And Links In Step Automatically?", a: "No automatic sync with shop platforms is documented. Keep your bulk file as the record and update links when products are added, moved or retired." },
      { q: "Should Packaging Links And Online Links Be Separate?", a: "Usually yes. Separate slugs for packaging and online placements let you see how each channel brings people to the product, while both can point at the same page." },
      { q: "Can PRL.gg Import Directly From My Shop?", a: "No direct shop integration is documented. Export your products to a spreadsheet and use bulk upload." },
      { q: "What Happens When A Product Page URL Changes?", a: "Update the link's destination. The short link and any printed QR code stay the same." },
      { q: "Can I See Which Products Get The Most Clicks?", a: "Yes. Each product's link reports its own analytics, and the Links list can be sorted by clicks." },
      { q: "Can I Give One Product Several Links?", a: "Yes. Many slugs can point at the same product page, for example one for packaging and one for social posts, and each reports separately." },
      { q: "How Do I Add New Products Later?", a: "Create their links individually or with a smaller follow-up upload, using the same slug pattern as the original file." },
    ],
    related: ["bulk/bulk-qr-codes", "product/destination-management", "bulk/preparing-your-spreadsheet", "bulk/bulk-slugs"],
    status: "verified",
  },
  {
    slug: "bulk/bulk-for-affiliate-programs",
    category: "bulk",
    template: "use-case",
    title: "Bulk For Affiliate Programs",
    seoTitle: "Bulk Links For Affiliate Programmes",
    description:
      "Give every affiliate a credited short link in one go: import affiliates into the PRL.gg UTM library, then bulk-create links and compare clicks by partner.",
    eyebrow: "Affiliates",
    intro:
      "An affiliate programme needs one link per partner, each credited correctly. PRL.gg combines affiliate crediting with bulk tools so a whole roster can be set up without making links one at a time.",
    audience: "Partnership, affiliate and influencer managers.",
    intent: "commercial",
    capabilities: ["bulk", "crediting", "utm", "analytics", "campaigns"],
    sections: [
      {
        heading: "How Affiliate Crediting Works",
        body: [
          "PRL.gg can credit links to affiliates using utm_affiliate, and to referrers using utm_referral. The UTM library has Affiliates and Referrers tabs where you can add people, bulk import them, and see each person's links and clicks. The Links list has a Credited to column, and the dashboard, Analytics and reports show top affiliates.",
        ],
      },
      {
        heading: "Setting Up A Roster",
        body: ["A typical set-up uses two bulk steps."],
        steps: [
          { title: "Import Your Affiliates", body: "Bulk import affiliates into the UTM library's Affiliates tab." },
          { title: "Prepare The Link File", body: "Build a bulk upload file with a row per affiliate, using the column guide for crediting details." },
          { title: "Upload", body: "Create every affiliate's link, slug and QR code in one pass." },
          { title: "Share", body: "Send each partner their link." },
        ],
        note: "How crediting is expressed in the bulk file is defined by the in-app column guide. Check it before building your file.",
      },
      {
        heading: "Readable Links For Partners",
        body: [
          "Partners share links with their own audiences, so readability matters. A slug containing the partner's name and the offer is easy for them to recognise and for their audience to trust.",
          "Readable slugs also help you. When a partner asks how their link is doing, a quick search for their name in the Links list brings it up, along with its clicks and unique visitors, without needing to look anything up in a separate roster.",
        ],
        note: "Example: an offer called spring shared by partners as spring-anna and spring-ben. Names are illustrative.",
      },
      {
        heading: "Coupons Alongside Links",
        body: [
          "If each affiliate also has a discount code, PRL.gg can credit links to coupons with utm_coupon_code and shows top coupons in reports. Where a whole programme shares one code, a campaign's default coupon code may be simpler.",
        ],
      },
      {
        heading: "What PRL.gg Does Not Handle",
        body: [
          "PRL.gg records and reports clicks credited to each affiliate. It does not calculate commissions or make payouts; use its reports alongside your sales data and your partner agreements.",
        ],
      },
      {
        heading: "A Worked Example: Onboarding A Cohort Of Partners",
        body: [
          "An illustrative skincare brand recruits fifteen affiliates for a spring offer. The partnerships manager bulk imports the fifteen names into the Affiliates tab, then prepares a link file with one row per affiliate, slugs such as spring-partnername and crediting details set as the column guide describes. Every row is assigned to the spring affiliate campaign.",
          "After upload, each partner receives their own link and QR code. A month later, the Affiliates tab shows each person's links and clicks, top affiliates appear in reports, and the manager compares those figures with sales data from the shop before discussing results with each partner.",
        ],
        note: "The brand, partners and counts are illustrative.",
      },
      {
        heading: "Mistakes That Weaken Affiliate Reporting",
        body: ["Affiliate data is only as trustworthy as its set-up. Watch for these slips."],
        bullets: [
          "Giving two partners the same link, so their clicks cannot be separated.",
          "Spelling an affiliate differently in the file from the name in the Affiliates tab.",
          "Forgetting to import new partners before the link upload.",
          "Using a shared default coupon when each partner actually has their own code.",
          "Reading clicks as sales; commission decisions need your shop's figures and your agreements.",
        ],
      },
      {
        heading: "What To Measure In An Affiliate Programme",
        body: [
          "Start with top affiliates in the dashboard and reports to see who drives the most attention. Compare clicks with unique visitors for each partner, since a partner whose audience clicks repeatedly is different from one who reaches many new people. Countries and devices show whether each partner's audience matches the markets you want.",
          "Then bring in your own sales data. PRL.gg shows which partners send interest; your shop shows which partners send customers. A partner strong on both deserves more support, while one strong on clicks but weak on sales may need a better-matched offer. Issues also matter here, as a partner sharing links somewhere unexpected will show up as a source mismatch.",
        ],
      },
    ],
    faqs: [
      { q: "Can Referrers Be Handled The Same Way?", a: "Yes. The UTM library's Referrers tab supports adding people and bulk import, and links can be credited with utm_referral, with top referrers shown in reports." },
      { q: "Can A Partner Have More Than One Link?", a: "Yes. Many slugs can point at the same destination, so a partner who promotes in several places can have a link for each, all credited to them." },
      { q: "Can I Import My List Of Affiliates?", a: "Yes. The UTM library's Affiliates tab supports bulk import." },
      { q: "Does PRL.gg Calculate Affiliate Commission?", a: "No. It reports links and clicks per affiliate; commission and payouts are handled elsewhere." },
      { q: "Can I See Top-Performing Affiliates?", a: "Yes. The dashboard, Analytics and reports show top affiliates." },
      { q: "Can I See Each Affiliate's Links In One Place?", a: "Yes. The Affiliates tab in the UTM library shows each person's links and clicks, and the Links list has a Credited to column." },
      { q: "What If An Affiliate Shares Their Link Somewhere Unexpected?", a: "If clicks mostly come from a different site than the link's source, PRL.gg raises an issue, which you can resolve by creating a matching link or marking it as expected." },
    ],
    related: ["product/referral-and-affiliate-tracking", "guides/credit-a-link-to-an-affiliate", "organization/default-coupon-codes", "bulk/importing-utm-places"],
    status: "verified",
  },
  {
    slug: "bulk/importing-utm-places",
    category: "bulk",
    template: "topic",
    title: "Importing UTM Places",
    seoTitle: "Bulk-Importing Saved UTM Places",
    description:
      "Import saved places into PRL.gg's UTM library from an Excel or CSV template. Imports add new spots and terms, fill missing mediums and never remove anything.",
    eyebrow: "UTM Library",
    intro:
      "Saved places are the sources your team shares links to, each with its usual medium, spots and terms. Importing them in bulk sets up or refreshes the UTM library in one step.",
    audience: "Whoever maintains the team's UTM conventions.",
    intent: "informational",
    capabilities: ["utm", "bulk", "crediting"],
    sections: [
      {
        heading: "What A Saved Place Holds",
        body: [
          "Each saved place keeps a source together with its usual medium, spots and terms. When someone creates links for several places, PRL.gg uses these saved values, so the team does not retype the same tags each time. Places can be edited directly in a table.",
        ],
      },
      {
        heading: "Importing From A Template",
        body: [
          "Places can be imported from an Excel or CSV template. This is the quickest way to bring an existing tracking plan into PRL.gg, or to set up a new workspace with the sources your team already uses.",
          "If your conventions currently live in a shared spreadsheet or a style guide, the import turns them into something the product actually uses. Instead of asking people to remember that a newsletter is always tagged with the same medium, the library supplies it each time a link is made for that place.",
        ],
        note: "Template columns are defined in the app. Download the template there rather than building one from scratch.",
      },
      {
        heading: "Imports Update Without Removing",
        body: ["Importing into a library that already has places is designed to be safe."],
        bullets: [
          "New spots and terms are added to existing places.",
          "A missing medium is filled in.",
          "Nothing is removed.",
        ],
      },
      {
        heading: "Referrers And Affiliates Too",
        body: [
          "The UTM library also has Referrers and Affiliates tabs, each supporting bulk import. Keeping places, referrers and affiliates current before a large link upload means every row in the upload can use values the library already knows.",
        ],
      },
      {
        heading: "Keeping The Library Tidy",
        body: [
          "Because imports never remove anything, clean-up is a deliberate, manual task. Review the table occasionally for near-duplicate sources, agree a single spelling for each, and record the convention where the team can see it. A tidy library keeps the source check and Issues meaningful.",
        ],
      },
      {
        heading: "A Worked Example: Moving A Tracking Plan Into PRL.gg",
        body: [
          "An illustrative team keeps its UTM conventions in a shared spreadsheet: twelve places, each with a usual medium and a few spots. They download the import template from the app, copy their places into it and import. The library now holds all twelve, and the next set of links made for several places picks up the right medium automatically.",
          "A month later, they add two new newsletters and some extra spots for an existing network to the same file and import it again. The new places and spots are added, a medium that was previously missing is filled in, and nothing already in the library is removed.",
        ],
        note: "The team and its places are illustrative. Template columns are defined in the app.",
      },
      {
        heading: "Preparing An Import, Step By Step",
        body: ["A careful import keeps the library as tidy as the links it supports."],
        steps: [
          { title: "Download The Template", body: "Take it from the app so its columns match what the import expects." },
          { title: "Agree Spellings First", body: "Decide one name and case for each source before typing anything." },
          { title: "Fill And Check", body: "Add places, mediums, spots and terms, then scan for near-duplicates." },
          { title: "Import", body: "Upload the file; new values are added and nothing is removed." },
          { title: "Review The Table", body: "Open the library and correct anything that looks wrong directly in the table." },
        ],
      },
      {
        heading: "Mistakes That Clutter The Library",
        body: ["Because imports only add, a careless file can leave lasting clutter."],
        bullets: [
          "Importing a source under a slightly different spelling, creating a near-duplicate place.",
          "Mixing capitals between files, so the same channel appears twice.",
          "Importing personal or one-off spots that nobody else will reuse.",
          "Building the import file from memory instead of the template downloaded from the app.",
          "Never reviewing the table, so old and unused places pile up.",
        ],
        note: "A quick review of the table after each import catches most of these while they are still easy to correct.",
      },
    ],
    faqs: [
      { q: "Do Imported Places Change Links That Already Exist?", a: "Imports update the library, which supplies values when links are created. Existing links keep the tags they were given; edit them individually or as a group if they need to change." },
      { q: "How Do I Remove A Place I No Longer Use?", a: "Imports never remove anything, so removal is a manual edit in the library's table. Agree with the team before removing a place others may still use." },
      { q: "Will An Import Overwrite My Existing Places?", a: "No. Imports add new spots and terms, fill in missing mediums and remove nothing." },
      { q: "Which File Formats Are Supported?", a: "Places can be imported from an Excel or CSV template." },
      { q: "Can I Edit Places After Importing?", a: "Yes. Saved places can be edited right in a table, which is the easiest way to correct a medium or remove an unwanted spot after an import." },
      { q: "Why Import Places Before A Bulk Link Upload?", a: "So every source in the link file already exists in the library with its usual medium. That keeps tags consistent and makes source-mismatch warnings meaningful." },
      { q: "Can I Add Places One At A Time Instead?", a: "Yes. Places can be edited in a table, and when creating several links you can add custom places one by one or in bulk." },
    ],
    related: ["organization/organizing-by-source", "bulk/bulk-utm-tagging", "product/utm-tracking", "bulk/bulk-for-affiliate-programs"],
    status: "verified",
  },
];

export default pages;
