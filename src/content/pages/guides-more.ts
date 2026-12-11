import type { PageEntry } from "../types";

const WORDING_NOTE =
  "Steps follow the documented Create link flow. Exact button labels and menu positions may differ slightly in the app.";

const pages: PageEntry[] = [
  {
    slug: "guides/create-your-first-short-link",
    category: "guides",
    template: "guide",
    title: "Create Your First Short Link",
    seoTitle: "How To Create Your First Short Link With PRL.gg",
    description:
      "A calm walkthrough of the PRL.gg Create link flow, from pasting a long URL and choosing a slug to reviewing and sharing your first short link.",
    eyebrow: "Getting Started",
    intro:
      "Your first PRL.gg link takes a few minutes and teaches you the whole create flow. This guide walks through each step, from the long address you start with to a clean short link ready to share.",
    audience: "New PRL.gg users creating a link for the first time",
    intent: "informational",
    capabilities: ["shortening", "custom-slugs", "create-link-steps", "qr", "sharing", "link-dashboard"],
    demo: "shortener",
    sections: [
      {
        heading: "Before You Begin",
        body: [
          "You need a PRL.gg account and the full address of the page you want people to reach. If you have not signed up yet, you can create an account at https://prl.gg/signup and sign in afterwards at https://prl.gg/login.",
          "It also helps to decide on a slug in advance. The slug is the part after PRL.gg/, and a short, readable word such as summer or proposal tells people what to expect before they tap.",
        ],
        bullets: [
          "The destination URL, copied from your browser",
          "A slug idea that describes the page in a word or two",
          "Optionally, the channel where you plan to share the link",
        ],
      },
      {
        heading: "Create The Link Step By Step",
        body: [
          "Create link runs as a sequence of steps: Link, UTM Tracking, Security, Scheduling and Review. Only the first step is essential for a simple link; the others can be left as they are.",
        ],
        steps: [
          { title: "Open Create Link", body: "From your dashboard, start a new link. The flow opens on the Link step." },
          { title: "Paste The Destination", body: "Paste the long URL. Use Test destination to check the page loads and to see its name, which confirms you copied the right address." },
          { title: "Choose A Slug", body: "Type the word you want after PRL.gg/. A meaningful slug is easier to remember and to read aloud than random characters." },
          { title: "Decide On Tracking", body: "On the UTM Tracking step you can add campaign tags, or leave them for now. Every tag is shown as you build the link." },
          { title: "Skip Or Set Protection And Timing", body: "The Security and Scheduling steps hold options such as a password or an expiry date. A first link usually needs neither." },
          { title: "Review And Create", body: "Check the summary on the Review step, then create the link. It appears in your Links list straight away." },
        ],
        note: WORDING_NOTE,
      },
      {
        heading: "Share It And Watch The First Clicks",
        body: [
          "Every short link comes with a download-ready QR code, and you can copy the link or share it to WhatsApp, Facebook, Instagram, LinkedIn, email or SMS in one tap.",
          "Once people start clicking, the Links list shows clicks and unique visitors, and the counts update on their own without refreshing the page.",
        ],
      },
      {
        heading: "What To Try Next",
        body: [
          "When the basics feel familiar, revisit the optional steps. Tagging a link with UTM parameters, adding a password or setting an end date all happen in the same flow you have just used.",
        ],
      },
      {
        heading: "Check It Worked",
        body: [
          "Before sending the link to anyone, open it yourself. Paste the short link into a new browser tab and confirm it lands on the page you expected. Then scan its QR code with a phone, since that is the route many people will take if the link appears on paper.",
          "Finally, look for the link in your Links list. It should show as Active, with the slug you chose. Once the first clicks arrive, the counts update without a refresh, which confirms the link is recording as it should.",
        ],
      },
      {
        heading: "Common First-Link Mistakes",
        body: [
          "Most early problems are small and easy to put right, because the destination can be changed without changing the link.",
        ],
        bullets: [
          "Copying an address from a page that needs a sign-in: test it in a private window first",
          "A slug that only makes sense to you: choose a word a stranger would understand",
          "Pasting the wrong page: use Test destination, then correct the destination if needed",
          "Sharing before checking on a phone: open the link on a mobile screen first",
        ],
      },
      {
        heading: "Next Steps",
        body: [
          "With one link working, the natural next move is to make the second link do more. Try creating separate links for two places where you share regularly, then compare them after a week. You will learn more from that small comparison than from any amount of reading.",
        ],
      },
    ],
    faqs: [
      { q: "Do I Have To Fill In Every Step?", a: "No. Link is the only step a simple short link needs. UTM Tracking, Security and Scheduling are optional and can be left as they are." },
      { q: "Can I Change The Destination After Sharing The Link?", a: "Yes. You can change where a link goes without changing the short link people already have, so posts and printed codes stay valid." },
      { q: "What Does Test Destination Do?", a: "It checks the destination page and shows its name, a quick way to confirm you pasted the right address before the link goes out." },
      { q: "Where Do I Find The QR Code?", a: "Every short link comes with an instant QR code that you can download once the link has been created." },
      { q: "What Makes A Good First Slug?", a: "A short, readable word that describes the page, such as summer or proposal. It should be easy to say aloud and to type from memory." },
      { q: "Can I Switch A Link Off If I Made A Mistake?", a: "Yes. Any link can be disabled instantly, and switched back on when it is ready." },
    ],
    related: ["guides/add-utm-parameters", "platform/create-link", "slugs/how-to-choose-a-good-slug", "guides/download-a-qr-code"],
    status: "verified",
  },
  {
    slug: "guides/add-utm-parameters",
    category: "guides",
    template: "guide",
    title: "Add UTM Parameters",
    seoTitle: "How To Add UTM Parameters To A Short Link",
    description:
      "Tag a PRL.gg short link with source, medium, campaign, term and content on the UTM Tracking step, and let the source check catch mismatched tags.",
    eyebrow: "UTM Tracking",
    intro:
      "UTM parameters tell your analytics where a visit came from. In PRL.gg they are added on the UTM Tracking step of Create link, where each tag appears as you build it.",
    audience: "Marketers who want every shared link to report its origin",
    intent: "informational",
    capabilities: ["utm", "create-link-steps", "analytics"],
    demo: "utm",
    sections: [
      {
        heading: "The Five Tags In Brief",
        body: [
          "PRL.gg supports utm_source, utm_medium, utm_campaign, utm_term and utm_content. Source and medium describe where and how the link was shared; campaign groups related efforts; term and content help separate variations.",
        ],
        bullets: [
          "utm_source: the place, such as a newsletter or a social network",
          "utm_medium: the type of channel, such as email or social",
          "utm_campaign: the initiative the link belongs to",
          "utm_term and utm_content: finer detail for keywords or creative variants",
        ],
      },
      {
        heading: "Adding Tags In The Create Flow",
        body: [
          "Start a link as usual, then move to the UTM Tracking step. The tagged address builds in view, so you can read exactly what will be appended before saving.",
        ],
        steps: [
          { title: "Enter The Destination On The Link Step", body: "Paste the URL and pick a slug, then continue to UTM Tracking." },
          { title: "Choose A Source", body: "Pick a saved place from your UTM library or type a new one. Saved places remember their usual medium, spots and terms." },
          { title: "Complete The Remaining Tags", body: "Add medium and campaign, plus term or content where they help. Each tag is shown on the link as you go." },
          { title: "Respond To Any Source Warning", body: "If the source you chose does not match a tag already in the URL, PRL.gg warns you before saving and offers one-click fixes or Keep as it is." },
          { title: "Review And Create", body: "Confirm the tagged link on the Review step and create it." },
        ],
        note: WORDING_NOTE,
      },
      {
        heading: "Keeping Tags Consistent",
        body: [
          "Consistency matters more than cleverness. If one person writes Instagram and another writes ig, reports split the same channel in two. Saving your usual places in the UTM library keeps spelling the same across the team.",
          "The website also offers a UTM builder that shows the tagged URL building live, useful for planning a convention before you create links.",
        ],
      },
      {
        heading: "Seeing The Tags At Work",
        body: [
          "Once the link is live, the tags travel with every redirect, and PRL.gg's own reports show traffic sources and referrers alongside clicks and unique visitors.",
        ],
      },
      {
        heading: "Before You Start",
        body: [
          "Tags work best when the team has agreed them in advance. Before creating a tagged link, settle the spelling of each source and medium, and choose a campaign name that will still make sense when you read the report months later.",
        ],
        bullets: [
          "The destination URL, without stray tags you do not want",
          "An agreed spelling for the source, such as newsletter or instagram",
          "A medium that describes the channel type, such as email or social",
          "A campaign name in lowercase, with words separated consistently",
        ],
      },
      {
        heading: "Check It Worked, And Common Mistakes",
        body: [
          "After creating the link, open it in a browser and look at the address bar on the destination page. The UTM tags you chose should appear after the address. If they do not, return to the link and check the UTM Tracking settings.",
          "Within a day or two of sharing, the link's own report should show clicks from the channel you tagged. If clicks mostly come from somewhere else, PRL.gg raises a source mismatch issue, which usually means the link has been reused in a new place.",
        ],
        bullets: [
          "Mixed capitalisation, such as Email and email: pick one and save it in the library",
          "A blank medium: fill it in so reports can group channel types",
          "Reusing last season's campaign name: create a new one for each initiative",
          "One link shared everywhere: create a link per place instead",
        ],
      },
      {
        heading: "Next Steps",
        body: [
          "Once a single tagged link feels routine, save the sources you use most as places in the UTM library, so colleagues pick them rather than typing them. Then try creating links for several sources at once from the same step, which applies your conventions to a whole set in one pass.",
        ],
      },
    ],
    faqs: [
      { q: "Are All Five Tags Required?", a: "No. Source, medium and campaign are the common core. Term and content are there when you need finer detail." },
      { q: "What Is The Source Check?", a: "When the source you pick does not match the URL, for example utm_source=whatsapp with Facebook chosen, PRL.gg warns before saving and offers fixes or Keep as it is." },
      { q: "Can I Reuse My Usual Sources?", a: "Yes. Saved places in the UTM library keep each source's usual medium, spots and terms, and you can import them from Excel or CSV." },
      { q: "Will People See The Long Tagged Address?", a: "They share and tap the short link. The tags travel with the redirect to the destination." },
      { q: "Should Tags Be Lowercase?", a: "Consistency matters more than any particular style, but lowercase is the easiest rule for a team to follow and avoids one channel appearing twice in reports." },
      { q: "Can I Plan Tags Before Creating Links?", a: "Yes. The UTM builder on the website shows the tagged URL building live, which is useful for agreeing a convention first." },
      { q: "Where Do I See Results By Source?", a: "PRL.gg reports traffic sources and referrers alongside clicks and unique visitors, for each link and each campaign." },
    ],
    related: ["utm/what-are-utm-parameters", "utm/utm-library", "guides/create-links-for-several-sources", "utm/source-check"],
    status: "verified",
  },
  {
    slug: "guides/create-links-for-several-sources",
    category: "guides",
    template: "guide",
    title: "Create Links For Several Sources",
    seoTitle: "Create One Short Link Per Source In A Single Pass",
    description:
      "Use the UTM Tracking step to switch from one link to a link for each place, pick saved places or import them, and get a separate trackable link per channel.",
    eyebrow: "Several Links",
    intro:
      "When the same page is promoted in several places, a separate link per place shows which one worked. PRL.gg can create that set in one pass from the UTM Tracking step.",
    audience: "Teams promoting one destination across many channels",
    intent: "informational",
    capabilities: ["utm", "create-link-steps", "multi-slugs", "campaigns"],
    sections: [
      {
        heading: "Why One Link Per Place",
        body: [
          "A single link shared everywhere gives you one total. Separate links, such as PRL.gg/summer-ig and PRL.gg/summer-mail pointing at the same page, report each channel on its own, so you can see where interest really came from.",
        ],
      },
      {
        heading: "Building The Set",
        body: [
          "The switch between one link and a link for each place sits on the UTM Tracking step, and it keeps the place you had already chosen.",
        ],
        steps: [
          { title: "Start Create Link", body: "Enter the destination and a base slug on the Link step, then continue." },
          { title: "Switch To A Link For Each Place", body: "On UTM Tracking, change from one link to several. Your current place stays selected." },
          { title: "Pick Your Places", body: "Tick saved places, use select all, add custom places one by one or many at once, or import them from a file." },
          { title: "Decide What To Keep", body: "Each new place can be saved to your library or used only for these links." },
          { title: "Choose A Campaign", body: "One campaign picker applies to the whole set, so the links are grouped from the start." },
          { title: "Check The Warnings And Review", body: "The source check runs for each row. Resolve any mismatch, then create the links from Review." },
        ],
        note: WORDING_NOTE,
      },
      {
        heading: "Reading The Results",
        body: [
          "Because every place has its own link, analytics separate naturally. Reading the campaign as a whole gives you the total, while each link shows its own clicks, unique visitors and countries.",
          "If the set grows beyond a handful of places, or you are working from a spreadsheet, Bulk upload may suit you better.",
        ],
      },
      {
        heading: "Planning Your Places Before You Start",
        body: [
          "A few minutes of planning saves tidying later. List the places you will actually use this time, rather than every channel you have ever tried, and agree on how each one is spelt. A link that is created but never shared simply sits in your reports with no clicks, which makes the real picture harder to read.",
          "Think, too, about slugs. A shared stem with a short suffix per place, such as summer-ig, summer-mail and summer-wa, keeps the set recognisable in the Links list and easy to search. It also helps colleagues understand at a glance which links belong together.",
        ],
        bullets: [
          "Agree a spelling for every source before the set is built",
          "Use a shared slug stem so the links group naturally",
          "Save places you expect to reuse; keep one-offs out of the library",
        ],
      },
      {
        heading: "Check It Worked, And Common Mistakes",
        body: [
          "After creating the set, search the Links list for the shared slug stem. You should see one link per place, each with its own source tag and the campaign you chose. Open one or two in a browser to confirm the tags arrive on the destination page.",
          "Once the links are shared, each one should start reporting from its own channel. If a link draws most of its clicks from a different site, a source mismatch issue will tell you it has been used somewhere unexpected.",
        ],
        bullets: [
          "Creating places you will not use: build only the channels in this plan",
          "Forgetting the campaign picker: set it before creating, so the set is grouped",
          "Saving one-off places to the library: keep them for these links only",
          "Sending the wrong link to a channel: check the suffix before sharing",
        ],
      },
      {
        heading: "Next Steps",
        body: [
          "After the first set has run for a week or two, open the campaign and rank its links by clicks and unique visitors. Drop the places that brought little, keep the ones that worked, and save any new place that earned its keep to the library for next time. Over a few campaigns the set becomes shorter and sharper.",
        ],
      },
    ],
    faqs: [
      { q: "Do The Links Share A Destination?", a: "Yes. Each link points to the same page, but carries its own source tag and reports separately." },
      { q: "Can I Add Places That Are Not In My Library?", a: "Yes. Add custom places one at a time or in bulk, and choose whether to save each one or use it only for this set." },
      { q: "Is This The Same As Bulk Upload?", a: "No. Several links works inside Create link for one destination. Bulk upload creates many links, with different destinations, from a file." },
      { q: "Can I Edit The Set Later?", a: "From the Links list you can edit a whole group at once, change shared details, add places or untick ones to remove." },
      { q: "Can I Credit The Set To Several Partners?", a: "Yes. When creating several links, ticking more than one person makes one set per person." },
      { q: "Will Every Link In The Set Get A QR Code?", a: "Yes. Every short link comes with its own QR code, which is useful when one of your places is print." },
      { q: "Does The Source Check Run For Every Link In The Set?", a: "Yes. It runs for each row, so a mismatch on one place is flagged before the links are created." },
    ],
    related: ["slugs/multiple-slugs-one-destination", "guides/add-utm-parameters", "bulk/bulk-upload-vs-several-links", "utm/multi-channel-campaign-tracking"],
    status: "verified",
  },
  {
    slug: "guides/download-a-qr-code",
    category: "guides",
    template: "guide",
    title: "Download A QR Code",
    seoTitle: "How To Download A QR Code For A PRL.gg Link",
    description:
      "Every PRL.gg short link includes a scan-tested QR code. Learn how to choose a design, pick PNG or SVG, and keep printed codes pointing the right way.",
    eyebrow: "QR Codes",
    intro:
      "Each PRL.gg short link has its own QR code, ready to download. Because the code encodes the short link, you can change the destination later without reprinting.",
    audience: "Anyone putting a link on print, packaging or signage",
    intent: "informational",
    capabilities: ["qr", "destination-edit", "analytics", "link-dashboard"],
    demo: "qr",
    sections: [
      {
        heading: "What You Get",
        body: [
          "The QR code is generated with the link, so there is no separate tool to visit. Formats shown on the reference site are PNG, SVG and a branded frame, and QR colours can be set.",
        ],
        bullets: [
          "PNG for documents, slides and quick sharing",
          "SVG for print work that needs to scale cleanly",
          "A branded frame when the code should stand out",
        ],
      },
      {
        heading: "Getting The File",
        body: [
          "The steps below describe the flow at the level the documentation supports. Look for the QR option on the link once it exists.",
        ],
        steps: [
          { title: "Create Or Open The Link", body: "Make a new link, or find an existing one in the Links list. You can filter the list by whether a QR code has been made." },
          { title: "Open Its QR Code", body: "Designs appear one by one as each passes its scan test, so the first is usually ready almost immediately." },
          { title: "Pick A Design And Colour", body: "Choose the look that suits where the code will appear." },
          { title: "Choose A Format And Download", body: "Select PNG or SVG and save the file." },
          { title: "Test Before You Print", body: "Scan the downloaded code with a phone to confirm it opens the right page." },
        ],
        note: "Exact names of the QR controls are not documented and may differ in the app.",
      },
      {
        heading: "After The Code Is Out In The World",
        body: [
          "Scans arrive in analytics like any other source, so you can see how a poster or brochure performs. If the page moves, update the link's destination and every printed code follows.",
        ],
      },
      {
        heading: "Practical Advice For Print",
        body: [
          "A QR code is only as good as the conditions it is scanned in. Leave a clear margin of empty space around the code, keep strong contrast between the code and its background, and avoid placing it across a fold, a curved edge or a glossy area that catches light.",
          "Size depends on viewing distance. A code on a business card is scanned from a hand's length, while one on a poster across a room needs to be considerably larger. When in doubt, print a proof and try it from where people will actually stand.",
          "It also helps to tell people what they will get. A short line beside the code, such as the slug or a few words about the page, gives them a reason to scan and reassurance about where they are going.",
        ],
      },
      {
        heading: "Check It Worked",
        body: [
          "Test the file you downloaded rather than the code on screen, because the file is what goes to print. Open it at the size it will appear, scan it with at least two different phones and confirm each lands on the right page. If you used a coloured design, check it on the actual paper or material too, since printing can shift colours and reduce contrast.",
          "Once the material is out, open the link's analytics after a few days. Scans appearing as a source confirm the code is being used; none at all may mean it is placed where people cannot easily reach it.",
        ],
      },
      {
        heading: "Common Mistakes And Fixes",
        body: [
          "Most QR problems come from how the code is printed or placed rather than the code itself.",
        ],
        bullets: [
          "Too small for the distance: print a larger version and test from where people stand",
          "Low contrast on a coloured background: choose a darker code or lighter background",
          "No quiet margin: leave clear space on every side of the code",
          "A PNG stretched for print: use the SVG file instead",
          "Pointing at the wrong page: change the link's destination; no reprint needed",
        ],
      },
      {
        heading: "Next Steps",
        body: [
          "If the same material goes to several places, such as a flyer handed out at an event and a poster in a shop window, consider a separate short link and code for each. Every code then reports on its own, and you learn which placement actually gets scanned. For large print runs, Bulk upload can create the links and their codes together from one spreadsheet.",
        ],
      },
    ],
    faqs: [
      { q: "Do I Need To Reprint If The Page Changes?", a: "No. The code encodes the short link, so changing the link's destination updates where every printed code goes." },
      { q: "Which Format Should I Choose For Print?", a: "SVG scales without losing sharpness, which suits print. PNG works well for screens and documents." },
      { q: "Are The Designs Checked?", a: "Yes. QR designs are scan-tested before they are offered." },
      { q: "Will I See How Many People Scanned?", a: "QR scans show up in analytics like any other source." },
      { q: "Can I Set The Colours Of The Code?", a: "Yes. QR colours can be set. Keep strong contrast so the code stays easy to scan." },
      { q: "How Do I Find Links Without A QR Code Yet?", a: "Filter the Links list by whether a QR code has been made." },
      { q: "Can I Add A Frame To The Code?", a: "The reference site shows a branded frame among the formats, which helps a code stand out on busy material." },
    ],
    related: ["product/qr-code-generator", "qr-codes/png-vs-svg", "resources/qr-print-checklist", "qr-codes/editable-qr-destinations"],
    status: "verified",
  },
  {
    slug: "guides/password-protect-a-link",
    category: "guides",
    template: "guide",
    title: "Password Protect A Link",
    seoTitle: "How To Add A Password To A Short Link",
    description:
      "Add a password to a PRL.gg link on the Security step so visitors must enter it before the redirect resolves, then change or remove it whenever you need.",
    eyebrow: "Link Security",
    intro:
      "A password keeps a link for the people you give it to. In PRL.gg it is set on the Security step, and protected links still record analytics.",
    audience: "People sharing proposals, files or private pages",
    intent: "informational",
    capabilities: ["password", "create-link-steps", "link-status", "analytics"],
    demo: "protection",
    sections: [
      {
        heading: "When A Password Helps",
        body: [
          "Passwords suit links that travel further than you intend: a proposal forwarded inside a client's company, a preview for a small group, or a document meant only for attendees. Anyone with the link still needs the password before the redirect resolves.",
        ],
      },
      {
        heading: "Setting The Password",
        body: [
          "You can add protection while creating a link. The Security step sits between UTM Tracking and Scheduling.",
        ],
        steps: [
          { title: "Prepare The Link", body: "Enter the destination and slug on the Link step, and add any tracking you need." },
          { title: "Go To The Security Step", body: "This is where link protections live." },
          { title: "Add A Password", body: "Choose something you can pass on separately from the link itself." },
          { title: "Review And Create", body: "Confirm the settings. The link will show as Protected in your list." },
          { title: "Share Link And Password Separately", body: "Sending them through different messages reduces the chance both are forwarded together." },
        ],
        note: WORDING_NOTE,
      },
      {
        heading: "Managing It Later",
        body: [
          "You can change or remove the password at any time. Changing it is a straightforward way to close access for people who had the old one, without issuing a new link.",
          "Protected links continue to record clicks, so you can still see when and where the link was opened.",
        ],
      },
      {
        heading: "Combining Protections",
        body: [
          "A password works alongside the other controls on the Security and Scheduling steps. Pairing it with an expiry date or a click limit narrows access further when the material is time-sensitive.",
        ],
      },
      {
        heading: "Choosing And Handing Over A Password",
        body: [
          "A good link password is easy to type on a phone yet hard to guess. A few unrelated words joined together usually work better than a short string of symbols, because recipients can read them aloud or copy them without mistakes.",
          "Think about how the password reaches people. If the link goes by email, sending the password by text message or telling it in a meeting keeps the two apart. When a project ends, changing the password closes the door for everyone at once, while the link itself remains in place should you need it again.",
        ],
      },
      {
        heading: "Check It Worked, And Common Mistakes",
        body: [
          "Open the link in a private browser window, where you are not signed in. You should be asked for the password before reaching the page. Enter it and confirm you arrive at the right destination, then check that the link shows as Protected in your Links list.",
          "It is worth testing on a phone as well, since many recipients will open the link there and type the password on a small keyboard.",
        ],
        bullets: [
          "Sending link and password in one message: use two separate channels",
          "A password that is hard to type on a phone: choose a few plain words instead",
          "Forgetting to close access after a project: change or remove the password",
          "Relying on the password alone for sensitive files: add an expiry or click limit",
        ],
      },
      {
        heading: "Next Steps",
        body: [
          "Once the link is out, keep an eye on its clicks. A protected link that is opened far more often than the number of people you sent it to may have been forwarded along with its password. If that happens, change the password and send the new one only to the people who should still have access.",
          "For material that should only be available for a short time, add an expiry date on the Scheduling step as well, so access ends on its own even if nobody remembers to change the password.",
        ],
      },
    ],
    faqs: [
      { q: "Can I Remove The Password Later?", a: "Yes. You can change or remove a link's password at any time." },
      { q: "Do Protected Links Still Count Clicks?", a: "Yes. Protected links continue to record analytics." },
      { q: "How Do I Know Which Links Are Protected?", a: "Link status shows each link as Active, Expired, Protected or Disabled." },
      { q: "Is A Password Enough For Highly Sensitive Files?", a: "It adds a gate in front of the link. For very sensitive material, consider pairing it with an expiry date or click limit and with the access controls of the place the file lives." },
      { q: "Can I Add A Password To A Link That Already Exists?", a: "The documentation confirms passwords can be changed or removed at any time; look for the protection settings when editing the link. Exact controls may be labelled differently in the app." },
      { q: "Does The QR Code Work With A Protected Link?", a: "The QR code encodes the short link, so anyone who scans it reaches the same password prompt before the redirect resolves." },
      { q: "What If Someone Forwards The Link?", a: "They still need the password. If you suspect it has been shared too, change it, and everyone who had the old one loses access." },
      { q: "Is The Password Step Shown On Phones As Well As Computers?", a: "Yes. Anyone opening the link must enter the password before the redirect resolves, whatever device they use, so test it on a phone before sharing." },
      { q: "Can Colleagues See Which Links Are Protected?", a: "Yes. The Protected status appears in the Links list, including in the Workspace view of the team's links." },
    ],
    related: ["product/password-protection", "security/how-password-protected-links-work", "guides/set-a-link-expiry-date", "resources/link-security-checklist"],
    status: "verified",
  },
  {
    slug: "guides/set-a-link-expiry-date",
    category: "guides",
    template: "guide",
    title: "Set A Link Expiry Date",
    seoTitle: "How To Set An Expiry Date On A Short Link",
    description:
      "Give a PRL.gg link an end date and time on the Scheduling step so it disables itself, and learn how to extend or reactivate it without a new link.",
    eyebrow: "Scheduling",
    intro:
      "Some links should stop working on a known day. PRL.gg lets you set an expiry date and time, after which the link is disabled automatically.",
    audience: "Marketers running offers, registrations and time-bound access",
    intent: "informational",
    capabilities: ["expiry", "create-link-steps", "link-status", "link-dashboard"],
    sections: [
      {
        heading: "Good Reasons To Set An End",
        body: [
          "Promotions close, registration windows shut and early-access previews end. An expiry date means you do not have to remember to switch the link off, and nobody lands on an offer that no longer applies.",
        ],
      },
      {
        heading: "Adding The Date",
        body: [
          "Expiry belongs to the Scheduling step, which comes after Security in Create link.",
        ],
        steps: [
          { title: "Build The Link", body: "Set the destination, slug and any tracking or protection." },
          { title: "Open Scheduling", body: "Move to the Scheduling step of the flow." },
          { title: "Set The Expiry", body: "Choose the date and, where it matters, the time." },
          { title: "Check Your Timezone", body: "The workspace timezone setting affects link dates, so confirm it matches the market you are targeting." },
          { title: "Review And Create", body: "Confirm the summary and create the link." },
        ],
        note: WORDING_NOTE,
      },
      {
        heading: "Keeping An Eye On Endings",
        body: [
          "The At a glance row on the Links list includes links ending soon, a useful prompt before a campaign closes. Once a link passes its date its status shows as Expired.",
          "If plans change, you can extend or reactivate the link without reissuing it, so the address already printed or posted keeps working.",
        ],
      },
      {
        heading: "Planning The Moment A Link Ends",
        body: [
          "An expiry is a decision about the visitor's experience as much as the link. Before setting one, ask what someone should find if they tap the link a day late. For a sale that has ended, a disabled link is honest. For a registration page, you might prefer to repoint the link to a waiting list instead of letting it expire.",
          "Set the time with care. An offer advertised as ending at midnight should end at midnight in the market you promoted it to, which is why the workspace timezone matters. If you are running the same promotion in several regions, separate links with their own end times are often clearer than one shared link.",
          "Finally, put the end date somewhere your team can see it. The ending-soon count on the Links list is a helpful reminder, but a campaign plan that records every expiry avoids surprises.",
        ],
      },
      {
        heading: "Check It Worked",
        body: [
          "After creating the link, read its summary or details to confirm the expiry date and time are the ones you intended, in the workspace timezone. Then open the link to make sure it works now, before the end date arrives.",
          "As the date approaches, the link appears in the ending-soon count on the Links list. After it passes, its status shows as Expired. If you want to be sure, open the link shortly after the end time and confirm it no longer reaches the destination.",
        ],
      },
      {
        heading: "Common Mistakes And Fixes",
        body: [
          "Expiry problems are nearly always about timing or communication, and each has a simple remedy.",
        ],
        bullets: [
          "Wrong timezone: check the workspace setting before choosing the time",
          "Ending at the start of the final day instead of its close: set the time as well as the date",
          "Promotion extended but link not: extend or reactivate the link without reissuing it",
          "No warning to the team: record end dates in the campaign plan",
          "Using expiry for an urgent stop: disable the link instead",
        ],
      },
      {
        heading: "Next Steps",
        body: [
          "If you run promotions regularly, make expiry part of your standard setup rather than an afterthought. Decide at the planning stage what each link should do after the offer closes: expire, be repointed to a follow-up page, or stay live. Recording that decision alongside the campaign saves a scramble on the final day.",
          "For offers limited by quantity rather than time, a click limit may suit better, and the two can be combined.",
        ],
      },
    ],
    faqs: [
      { q: "What Happens When The Date Passes?", a: "PRL.gg disables the link automatically and its status shows as Expired." },
      { q: "Can I Extend An Expired Link?", a: "Yes. You can extend or reactivate a link without creating a new one." },
      { q: "Which Timezone Is Used?", a: "The workspace timezone setting affects link dates, dashboard days and report periods." },
      { q: "Can I See Which Links Are About To End?", a: "The At a glance row on the Links list shows links ending soon over 7, 30 or 90 days." },
      { q: "Do Printed QR Codes Stop Working At Expiry Too?", a: "Yes. The QR code encodes the short link, so once the link expires, scans no longer reach the destination." },
      { q: "Can I Combine An Expiry With A Password?", a: "Yes. Protections and scheduling are separate settings, so one link can have both." },
      { q: "Do Expired Links Keep Their Analytics?", a: "The link stays in your list with an Expired status, so its history remains available to review." },
      { q: "Can I Set An Expiry On A Link That Already Exists?", a: "Expiry is documented as part of creating a link, and links can be extended or reactivated later. Exact controls for adding a date afterwards may be labelled differently in the app." },
      { q: "What Do Visitors See After Expiry?", a: "The homepage demo shows an optional expiry notice page for visitors. Treat its exact wording as illustrative." },
    ],
    related: ["product/link-expiration", "security/expiring-links-for-promotions", "security/extending-and-reactivating-links", "guides/limit-clicks-on-a-link"],
    status: "verified",
  },
  {
    slug: "guides/limit-clicks-on-a-link",
    category: "guides",
    template: "guide",
    title: "Limit Clicks On A Link",
    seoTitle: "How To Set A Click Limit Or One-Time Link",
    description:
      "Use a PRL.gg click limit to disable a link after a set number of clicks, including one-time links for single-use access, and see how counting works.",
    eyebrow: "Click Limits",
    intro:
      "A click limit switches a link off after a chosen number of clicks. Set it to one and you have a one-time link.",
    audience: "People sharing limited places, single-use access or scarce offers",
    intent: "informational",
    capabilities: ["click-limit", "create-link-steps", "analytics", "link-status"],
    sections: [
      {
        heading: "Where A Limit Fits",
        body: [
          "Limits suit situations where quantity matters more than time: a fixed number of free places, a single download for one recipient, or a voucher meant to be used once. The link simply stops working when the count is reached.",
        ],
      },
      {
        heading: "Setting The Limit",
        body: [
          "Click limits are one of the link protections. The release notes place protections with the Security options, but the exact location is not spelled out, so look for it among the protection settings.",
        ],
        steps: [
          { title: "Create Or Prepare The Link", body: "Enter destination, slug and tracking as usual." },
          { title: "Open The Link Protections", body: "In the Security step, find the click limit option." },
          { title: "Choose The Number", body: "Enter the number of clicks allowed. Use one for a one-time link." },
          { title: "Review And Create", body: "Confirm and create. The link works until the limit is reached." },
        ],
        note: "The exact screen and label for click limits may differ in the app.",
      },
      {
        heading: "How Clicks Are Counted",
        body: [
          "PRL.gg counts a short link opened once as one click. A browser loading the link ahead of time, or restoring a tab it had put to sleep, does not add extra clicks, which matters when every click uses up part of a limit.",
          "Bear in mind that previews in some messaging apps and email security tools behave differently from browsers. If a one-time link must reach one person, test it on the channel you will use.",
        ],
      },
      {
        heading: "Choosing The Right Number",
        body: [
          "A limit should reflect what you are actually rationing. If you have twenty places on a workshop, a limit of twenty stops the link once the last place could have gone, though people who click without completing a booking still use up a click. Some teams set the limit slightly above the true capacity and manage the final places on the booking page itself.",
          "For one-time links, create a separate link for each recipient rather than sharing one link with a group. That way each person has their own single use, and the Links list shows clearly which ones have been opened.",
        ],
        bullets: [
          "Match the limit to clicks, not completed sign-ups",
          "Give each recipient their own one-time link",
          "Pair a limit with an expiry when timing also matters",
        ],
      },
      {
        heading: "Check It Worked",
        body: [
          "Testing a click-limited link uses up part of its allowance, so plan for that. For a one-time link, consider making a separate test link with the same settings and opening it twice: the first visit should reach the page and the second should not. For larger limits, a single test click is usually acceptable.",
          "After sharing, watch the link's clicks approach the limit in the Links list. Counts update on their own, so you can see when the last uses are being taken.",
        ],
      },
      {
        heading: "Common Mistakes And Fixes",
        body: [
          "Click limits are precise, which means small oversights show up quickly.",
        ],
        bullets: [
          "Testing the real one-time link: test a copy instead, so the recipient's use is intact",
          "One link for a whole group: give each person their own link",
          "A limit equal to capacity: allow for people who click but do not complete",
          "Sending through a channel that opens links in advance: test that channel first",
        ],
      },
      {
        heading: "Next Steps",
        body: [
          "Once a limited link has done its job, review how quickly the limit was reached. A link that ran out within an hour suggests demand was higher than expected, and next time you might offer more places or stagger the release. A link that never reached its limit tells you the offer, the channel or the timing needs another look.",
          "Where timing matters as much as quantity, add an expiry date too, so the link closes at whichever comes first.",
        ],
      },
    ],
    faqs: [
      { q: "What Is A One-Time Link?", a: "A link with a click limit of one. It is disabled after the first click." },
      { q: "Does Prefetching Use Up The Limit?", a: "PRL.gg does not count browser prefetching or a restored sleeping tab as extra clicks." },
      { q: "Can I Combine A Limit With An Expiry Date?", a: "Yes. Protections and scheduling are separate settings, so a link can have both." },
      { q: "Will I Still See Analytics?", a: "Yes. Clicks up to the limit appear in analytics like any other link." },
      { q: "Can I Reuse A Link Once It Reaches Its Limit?", a: "The documentation confirms a limit disables the link but does not describe raising it afterwards. If you need more uses, check the link's settings in the app or create a new link." },
      { q: "Does A Click Limit Count Unique Visitors Or Clicks?", a: "The limit is described in clicks. Because a link opened once is counted once, repeated browser behaviour does not use it up." },
      { q: "Can A QR Code Have A Click Limit?", a: "The QR code encodes the short link, so scans count towards the same limit as any other click." },
      { q: "Will The Link Show A Different Status When The Limit Is Reached?", a: "The link is disabled once its limit is reached, so it no longer redirects visitors. Check its status in the Links list to confirm." },
    ],
    related: ["security/click-limits", "security/one-time-links", "analytics/accurate-click-counting", "guides/set-a-link-expiry-date"],
    status: "verified",
  },
  {
    slug: "guides/restrict-a-link-by-country",
    category: "guides",
    template: "guide",
    title: "Restrict A Link By Country",
    seoTitle: "How To Allow Or Block A Short Link By Country",
    description:
      "Set a PRL.gg link protection that allows or blocks visitors by country, useful for regional offers, and read country analytics to check the result.",
    eyebrow: "Country Rules",
    intro:
      "Some offers only apply in certain places. A country rule lets a PRL.gg link allow or block visitors depending on where they are.",
    audience: "Teams running regional campaigns or market-specific content",
    intent: "informational",
    capabilities: ["geo-rules", "create-link-steps", "analytics"],
    sections: [
      {
        heading: "Allow Lists And Block Lists",
        body: [
          "There are two ways to think about it. An allow rule lets in only the countries you name, which suits an offer valid in one market. A block rule keeps out named countries while everyone else continues as normal.",
        ],
      },
      {
        heading: "Adding A Rule",
        body: [
          "Country rules are a link protection, so they sit with the other Security options in Create link.",
        ],
        steps: [
          { title: "Set Up The Link", body: "Enter destination, slug and any tracking." },
          { title: "Go To The Security Step", body: "Find the allow or block by country protection." },
          { title: "Choose The Approach", body: "Decide whether to allow listed countries or block them." },
          { title: "Select The Countries", body: "Add each country the rule should apply to." },
          { title: "Review And Create", body: "Confirm the settings before creating the link." },
        ],
        note: WORDING_NOTE,
      },
      {
        heading: "Checking It Worked",
        body: [
          "Country analytics show where clicks came from, and every Analytics tab has a country filter. Reviewing these after launch helps you confirm that the rule matches real traffic.",
          "Location rules depend on where a visitor appears to be connecting from, which is not always where they physically are. Treat them as a sensible boundary rather than an absolute one.",
        ],
      },
      {
        heading: "Typical Situations",
        body: [
          "Country rules are most useful when the destination itself only makes sense in some places. A retailer that ships to three countries may allow only those three, so visitors elsewhere are not led to a checkout they cannot complete. An organisation with content licensed for one market may allow that market alone.",
          "Block rules suit the opposite case: a link that is broadly open, but should not be used from a small number of places, perhaps because an offer is not valid there.",
          "Whichever you choose, say so in the surrounding copy. A short line such as available to UK customers sets expectations and reduces confusion for visitors who are turned away.",
          "If you run the same offer in several markets with different terms, consider separate links for each market rather than one link with a long allow list. Each link can then point to the right local page, carry its own source tags and report on its own, which makes it far easier to see how each region responded.",
        ],
      },
      {
        heading: "Before You Start",
        body: [
          "Write down which countries the offer or content genuinely applies to, and decide whether that list is short enough to allow or whether it is easier to block a few. Check the destination page too: if it already explains where the offer is valid, the rule and the copy will reinforce each other.",
        ],
        bullets: [
          "A clear list of countries, agreed with whoever owns the offer",
          "A decision between allowing and blocking",
          "Wording for your posts that tells visitors where the link applies",
        ],
      },
      {
        heading: "Common Mistakes And Fixes",
        body: [
          "Country rules are simple to set and easy to get slightly wrong. These are the slips worth avoiding.",
        ],
        bullets: [
          "Allowing your own market and forgetting nearby ones you also serve: review the list with sales",
          "Testing only from your own country: ask a colleague elsewhere to try the link",
          "Promoting the link globally without explaining the limit: add a short note to the post",
          "Treating location as exact: visitors on some networks may appear elsewhere",
        ],
      },
      {
        heading: "Next Steps",
        body: [
          "A week after launch, open the link's analytics and filter by country. Clicks should come almost entirely from the places you allowed. If a significant number appear from elsewhere, review the rule; if very few clicks arrive at all, the rule may be stricter than the market you meant to reach.",
          "When the regional offer ends, decide whether to disable the link, set an expiry or repoint it to a page that suits every visitor.",
        ],
      },
    ],
    faqs: [
      { q: "Can I Allow Just One Country?", a: "Yes. An allow rule with a single country keeps the link for visitors there." },
      { q: "Can I See Blocked Attempts?", a: "The documentation describes country analytics for clicks but does not detail reporting of blocked attempts." },
      { q: "Is Country Filtering Available In Analytics?", a: "Yes. Every Analytics tab has a country filter." },
      { q: "Can I Change The Rule Later?", a: "Link settings are editable, and every link keeps a History of what changed and when." },
      { q: "Can I Combine A Country Rule With A Password?", a: "Both are link protections, so a link can carry a country rule and a password together for tighter control." },
      { q: "Should I Use Separate Links For Different Markets?", a: "Often, yes. Separate links can point to local pages, carry their own tags and report on their own, which is clearer than one link with a long allow list." },
      { q: "Do Country Rules Apply To QR Scans?", a: "Yes. The QR code encodes the short link, so its link-level rules apply before anyone reaches the destination." },
      { q: "Is A Country Rule A Security Guarantee?", a: "No. It depends on where a visitor appears to connect from, so treat it as a sensible boundary and pair it with a password when access really matters." },
    ],
    related: ["security/country-restrictions", "analytics/country-analytics", "product/link-security", "guides/password-protect-a-link"],
    status: "verified",
  },
  {
    slug: "guides/change-a-link-destination",
    category: "guides",
    template: "guide",
    title: "Change A Link Destination",
    seoTitle: "How To Change Where A Short Link Points",
    description:
      "Repoint a live PRL.gg link to a new page without changing the short link, so posts, printed material and QR codes already shared keep working.",
    eyebrow: "Destinations",
    intro:
      "Pages move, offers change and mistakes happen. With PRL.gg you change where a link goes while the short link itself stays exactly the same.",
    audience: "Anyone maintaining links that are already in circulation",
    intent: "informational",
    capabilities: ["destination-edit", "create-link-steps", "link-history", "qr", "link-dashboard"],
    sections: [
      {
        heading: "Why This Matters",
        body: [
          "Once a link is printed on a brochure or pinned to a profile, you cannot recall it. Editing the destination behind it is the only practical way to keep every copy useful.",
        ],
      },
      {
        heading: "Repointing The Link",
        body: [
          "Find the link, edit its destination and save. The steps below stay at the level the documentation supports.",
        ],
        steps: [
          { title: "Find The Link", body: "Search or filter the Links list. The Mine / Workspace switch helps if the link belongs to a colleague." },
          { title: "Open It For Editing", body: "Edit the link's details." },
          { title: "Enter The New Destination", body: "Paste the new address and use Test destination to confirm the page and its name." },
          { title: "Save", body: "Visitors following the short link now reach the new page." },
          { title: "Check The History", body: "The link's History records who changed what, when, and what it was before." },
        ],
        note: "Exact edit controls may be labelled differently in the app.",
      },
      {
        heading: "Things To Consider",
        body: [
          "If the original destination carried UTM tags, make sure the new address keeps the tagging you want. Reports compare more cleanly when campaign names stay the same.",
          "QR codes encode the short link, so they follow the new destination automatically.",
          "It is worth telling colleagues when a well-known link changes. Someone who has bookmarked the old page or quoted it in a document may be surprised to land somewhere new, and a brief note avoids confusion. For links printed on long-lived material, keep a simple record of where each one points over time.",
        ],
      },
      {
        heading: "Common Reasons To Repoint",
        body: [
          "Most destination changes fall into a few familiar patterns. A website is rebuilt and old addresses disappear. A seasonal page is replaced by next season's. A document is updated and the new version lives at a different address. Or a link was simply created with a typing error and needs correcting before anyone else notices.",
          "In each case the fix is the same: change the destination, test it and move on. Because the link keeps its History, colleagues can see why a link now goes somewhere new, which is particularly helpful when several people share a workspace.",
        ],
        bullets: [
          "Site rebuilds and retired pages",
          "Seasonal or annual page swaps",
          "Updated documents at new addresses",
          "Correcting a mistyped destination",
        ],
      },
      {
        heading: "Check It Worked",
        body: [
          "Open the short link in a private browser window and confirm it now lands on the new page. If the link has a QR code in circulation, scan one printed copy as well, so you know the most permanent version of the link behaves correctly.",
          "Then open the link's History. The entry should show your change, the time it was made and the previous destination, which is useful if you ever need to reverse it.",
        ],
      },
      {
        heading: "Common Mistakes And Fixes",
        body: [
          "Repointing is quick, which makes it easy to skip a check. These are the slips to watch for.",
        ],
        bullets: [
          "Dropping UTM tags from the new address: copy them across before saving",
          "Pointing at a page that is not live yet: use Test destination first",
          "Changing the wrong link: confirm the slug before editing, especially in Workspace view",
          "Forgetting colleagues: mention the change where the team will see it",
        ],
      },
      {
        heading: "Next Steps",
        body: [
          "If you repoint links often, it is worth a regular review. PRL.gg scans links for health and reports them as working, broken or with warnings, which helps catch destinations that have disappeared before visitors notice. Fixing those is the same task as this guide: change the destination, test it and save.",
          "For links on long-lived print, keep a simple note of where each one points and when it last changed. The History holds the detail; the note helps the team see the bigger picture at a glance.",
        ],
      },
    ],
    faqs: [
      { q: "Does The Short Link Change?", a: "No. The slug and the short link people already have stay the same." },
      { q: "Do Printed QR Codes Update?", a: "Yes. The code encodes the short link, so it follows the new destination without a reprint." },
      { q: "Can I See The Previous Destination?", a: "Yes. Each link's History shows what it was before, who changed it and when." },
      { q: "Do I Lose The Click History?", a: "Click data belongs to the short link, which stays the same when you repoint it." },
      { q: "Can I Change Destinations For Many Links At Once?", a: "From the Links list you can edit a whole group of links together. For large sets, more than 50 links can be downloaded as a Bulk Upload file to adjust in a spreadsheet." },
      { q: "How Do I Undo A Destination Change?", a: "Check the link's History for the previous address, then set the destination back to it." },
      { q: "Will PRL.gg Tell Me If A Destination Breaks?", a: "PRL.gg scans links for health and marks them as working, broken or with warnings, so a broken destination is easier to spot." },
      { q: "Can I Change A Colleague's Link?", a: "If your role allows editing, switch to the Workspace view to find it. The change is recorded in the link's History under your name." },
    ],
    related: ["product/destination-management", "destinations/change-destination-url", "destinations/test-destination", "platform/link-history"],
    status: "verified",
  },
  {
    slug: "guides/disable-a-link",
    category: "guides",
    template: "guide",
    title: "Disable A Link",
    seoTitle: "How To Switch Off A Short Link Instantly",
    description:
      "Switch a PRL.gg link off at once when an offer ends or a link is misused, then decide whether to reactivate it, repoint it or leave it disabled.",
    eyebrow: "Link Control",
    intro:
      "Sometimes a link needs to stop working now, not at a scheduled date. PRL.gg lets you switch any link off instantly and see its Disabled status in your list.",
    audience: "Link owners who need immediate control over a live link",
    intent: "informational",
    capabilities: ["disable", "link-status", "link-dashboard", "link-history", "destination-edit"],
    sections: [
      {
        heading: "When To Reach For The Off Switch",
        body: [
          "Disabling is the most direct control you have. It suits moments when a link has been shared more widely than planned, when a destination has gone wrong and you need time to fix it, or when an offer has been withdrawn earlier than expected.",
          "Unlike an expiry date, which you set in advance, disabling is a decision you take in the moment. It is quick to apply and quick to reverse.",
        ],
      },
      {
        heading: "Switching A Link Off",
        body: [
          "The documentation confirms that any link can be switched off instantly. The steps below describe the path at that level of detail.",
        ],
        steps: [
          { title: "Locate The Link", body: "Search the Links list, or filter by person or date. Use the Mine / Workspace switch if the link was created by someone else." },
          { title: "Open The Link", body: "Go to the link's details or editing options." },
          { title: "Switch It Off", body: "Use the disable control. Visitors will no longer be redirected to the destination." },
          { title: "Confirm The Status", body: "The link now shows as Disabled in your list." },
        ],
        note: "The exact label of the disable control is not documented and may differ in the app.",
      },
      {
        heading: "Choosing What Happens Next",
        body: [
          "A disabled link is a pause, not a deletion. Once you understand the problem, you have three sensible paths. If the issue is resolved, switch the link back on. If the destination was wrong, change it to the correct page and then reactivate. If the link has simply reached the end of its useful life, leave it off.",
          "Each change is recorded in the link's History, so colleagues can see who disabled it and when. That context is valuable when a team shares a workspace and someone asks why a familiar link has stopped working.",
        ],
      },
      {
        heading: "Related Controls Worth Knowing",
        body: [
          "If you find yourself disabling links on a predictable date, an expiry date will do it for you. If the concern is who can open a link rather than whether it works at all, a password or country rule may be a better fit. And if you want a link to work only a set number of times, a click limit handles that automatically.",
        ],
        bullets: [
          "Expiry date: ends a link at a planned time",
          "Password: keeps a link working for people who have it",
          "Click limit: stops a link after a chosen number of clicks",
          "Country rule: allows or blocks visitors by location",
        ],
      },
      {
        heading: "Check It Worked",
        body: [
          "Open the link in a private browser window. It should no longer take you to the destination. In the Links list its status should read Disabled, and its History should show the change with your name and the time.",
          "If the link has a QR code in circulation, scan a printed copy as well. Because the code holds the short link, it stops working at the same moment.",
        ],
      },
      {
        heading: "Common Mistakes And Fixes",
        bullets: [
          "Disabling the wrong link: check the slug and creator before switching off",
          "Leaving a link off after the problem is fixed: set a reminder to review it",
          "Using disable where a date would do: set an expiry for planned endings",
          "Not telling the team: note why the link was disabled so nobody switches it back on by mistake",
        ],
        body: [
          "Disabling is reversible, but a few habits stop it causing confusion.",
        ],
      },
      {
        heading: "Next Steps",
        body: [
          "Once the immediate problem is handled, look at why the link needed switching off. If it was shared too widely, a password or country rule may prevent a repeat. If the destination failed, PRL.gg's link health scan can help catch broken pages earlier. And if the link simply outlived its purpose, an expiry date on future links will retire them without anyone having to remember.",
        ],
      },
    ],
    faqs: [
      { q: "Does Disabling Delete The Link?", a: "No. The link stays in your list with a Disabled status, and you can switch it back on." },
      { q: "How Quickly Does It Take Effect?", a: "The reference site describes switching a link off as instant." },
      { q: "Can I See Who Disabled A Link?", a: "Yes. A link's History records who changed what and when." },
      { q: "Should I Disable Or Set An Expiry?", a: "Disable for an immediate stop. Use an expiry date when you know in advance when the link should end." },
      { q: "Do Printed QR Codes Stop Working When I Disable A Link?", a: "Yes. The code holds the short link, so scans stop reaching the destination while the link is disabled." },
      { q: "Can I Find All Disabled Links Quickly?", a: "Link status shows each link as Active, Expired, Protected or Disabled, so disabled links are easy to spot in the list." },
      { q: "Can I Change The Destination While A Link Is Disabled?", a: "Yes. A common pattern is to disable a faulty link, correct its destination, test it and then switch it back on." },
      { q: "Does A Disabled Link Keep Its Clicks?", a: "The link remains in your list with its status changed, so its existing record stays in place for when it is switched back on." },
    ],
    related: ["security/disabling-links", "security/link-status-explained", "guides/set-a-link-expiry-date", "security/revoking-access"],
    status: "verified",
  },
  {
    slug: "guides/bulk-upload-links",
    category: "guides",
    template: "guide",
    title: "Bulk Upload Links",
    seoTitle: "How To Bulk Upload Short Links From CSV Or Excel",
    description:
      "Create many PRL.gg links from one CSV or Excel file: download the sample, follow the column guide, upload, then review errors, warnings and history.",
    eyebrow: "Bulk Upload",
    intro:
      "When you need dozens or hundreds of links, building them one by one is slow. Bulk upload turns a single CSV or Excel file into short links, slugs, campaigns, UTM sets and QR codes in one pass.",
    audience: "Teams creating links at volume from spreadsheets",
    intent: "informational",
    capabilities: ["bulk", "utm", "qr", "campaigns", "link-dashboard"],
    demo: "bulk",
    sections: [
      {
        heading: "Start From The Sample File",
        body: [
          "The Bulk Upload page offers a sample to download as Excel or CSV from one button at the top. Beginning with the sample means your columns already match what PRL.gg expects, and the column guide on the page gives an example for each column.",
          "Fill in one row per link. Keep slugs short and consistent, and use the same spelling for sources that you use elsewhere so reports line up.",
        ],
      },
      {
        heading: "Uploading The File",
        body: [
          "The upload itself is straightforward once the file is ready.",
        ],
        steps: [
          { title: "Open Bulk Upload", body: "Go to the Bulk Upload page. The file area comes first." },
          { title: "Download The Sample", body: "Choose Excel or CSV and save it." },
          { title: "Complete Your Rows", body: "Use the column guide to fill destinations, slugs, campaigns and UTM tags." },
          { title: "Upload The File", body: "Add the completed file. PRL.gg creates the links it can and reports on the rest." },
          { title: "Review Errors And Warnings", body: "Rows whose Source does not match their URL are still created but flagged as warnings. Download Errors & Warnings lists every row that needs attention." },
        ],
        note: "Exact page layout and labels may differ slightly from this description.",
      },
      {
        heading: "Using The Upload History",
        body: [
          "Recent uploads keeps a record of each file: who uploaded it, when, and how many links were created, skipped or failed. Open an upload to see the result for every row, export it, or jump straight to the links it made.",
          "This history is useful for teams. If a colleague asks where a set of links came from, the answer is one click away.",
          "Before uploading a large file, try a short version with five or ten rows. It confirms your columns are right and shows how warnings look, so the full upload holds no surprises.",
        ],
      },
      {
        heading: "Round-Tripping Existing Links",
        body: [
          "If you already have more than 50 links, you can download them as a ready Bulk Upload file. That makes it practical to adjust a large set in a spreadsheet and bring it back, or to use an existing campaign as the template for the next.",
        ],
      },
      {
        heading: "Check It Worked",
        body: [
          "Open the upload in Recent uploads and compare its totals with your file: the number of links created, skipped and failed should add up to your row count. Jump to the links it made and spot-check a few, opening them in a browser to confirm destinations and tags.",
          "Then download Errors & Warnings, even if the totals look right. Warnings are created links that may still need attention, such as a source that does not match its URL.",
        ],
      },
      {
        heading: "Common Mistakes And Fixes",
        body: [
          "Most failed rows trace back to the spreadsheet rather than the upload.",
        ],
        bullets: [
          "Renamed or reordered columns: start again from the sample file",
          "Skipped or failed rows: read each row's result, correct the file and upload those rows again",
          "Inconsistent source spellings: align them with your UTM library before uploading",
          "Uploading the full file first: test five or ten rows, then the rest",
        ],
      },
      {
        heading: "Next Steps",
        body: [
          "Once your first upload has worked, keep the completed file as a template. The next campaign can reuse its columns, sources and naming, changing only destinations, slugs and campaign names. Over time, a small library of tested templates makes bulk work routine.",
          "If a later upload produces many warnings, treat it as a sign that conventions have drifted. Updating saved places in the UTM library and aligning the spreadsheet with them usually clears the pattern.",
        ],
      },
    ],
    faqs: [
      { q: "Which File Types Can I Upload?", a: "CSV and Excel files are supported, and the sample is available in both." },
      { q: "What Happens To Rows With A Mismatched Source?", a: "They are created as warnings rather than rejected, and Download Errors & Warnings lists them so you can review." },
      { q: "Can I See Past Uploads?", a: "Yes. Recent uploads shows who uploaded each file, when, and how many links were created, skipped or failed." },
      { q: "Does Bulk Upload Create QR Codes Too?", a: "Yes. Bulk upload can generate QR codes alongside links, slugs, campaigns and UTM sets." },
      { q: "Where Can I See An Example For Each Column?", a: "The column guide on the Bulk Upload page gives an example for each column." },
      { q: "Can I Export The Result Of An Upload?", a: "Yes. Open the upload in Recent uploads to see each row's result and export it." },
      { q: "When Should I Use Bulk Upload Instead Of Several Links?", a: "Use Bulk upload when links have different destinations or come from a spreadsheet. Several links in Create link suits one destination shared across many places." },
      { q: "Can I See Who Uploaded A File?", a: "Yes. Recent uploads shows who uploaded each file and when, which helps teams trace where a set of links came from." },
      { q: "Can I Edit Uploaded Links As A Group Afterwards?", a: "Yes. From the Links list you can edit a whole group of links at once." },
    ],
    related: ["product/bulk-link-creation", "bulk/sample-file-and-column-guide", "bulk/errors-and-warnings", "bulk/upload-history"],
    status: "verified",
  },
  {
    slug: "guides/build-a-campaign",
    category: "guides",
    template: "guide",
    title: "Build A Campaign",
    seoTitle: "How To Build A Link Campaign From Start To Report",
    description:
      "Set up a PRL.gg campaign, create its links with one campaign picker, add a default coupon if needed, and read the whole campaign as a single number.",
    eyebrow: "Campaigns",
    intro:
      "A campaign groups the links behind one initiative so you can read it as a whole. This guide takes you from an empty campaign to a report you can share.",
    audience: "Marketers organising links around launches, promotions and seasons",
    intent: "informational",
    capabilities: ["campaigns", "create-link-steps", "utm", "crediting", "analytics"],
    sections: [
      {
        heading: "Decide What The Campaign Covers",
        body: [
          "Before creating anything, agree on the boundary. A campaign might be a product launch, a seasonal sale or a single event. Give it a name your team will recognise in six months' time, and decide whether its links should carry a matching utm_campaign tag.",
          "It also helps to list the channels in advance. Knowing that the campaign will run through email, two social networks and a printed flyer tells you how many links you need and which sources each should carry, before anyone starts creating them.",
        ],
      },
      {
        heading: "Setting It Up",
        body: [
          "The release notes confirm campaign creation, a campaign picker in Create link and a default coupon option. The steps keep to that.",
        ],
        steps: [
          { title: "Create The Campaign", body: "Give it a clear name and, where relevant, a default coupon code." },
          { title: "Create Its Links", body: "In Create link, choose the campaign with the campaign picker. The same picker works for a single link and for links made for several sources." },
          { title: "Tag Consistently", body: "Use the UTM Tracking step so every link carries the same campaign name and sensible sources." },
          { title: "Add Links You Already Have", body: "Existing links can be added from inside the campaign, with a review step before anything changes." },
          { title: "Read The Results", body: "Analytics report per campaign as well as per link, so you see both the total and the parts." },
        ],
        note: WORDING_NOTE,
      },
      {
        heading: "Reading A Campaign",
        body: [
          "Start with the campaign total, then look at which links and sources carried it. Clicks, unique visitors, devices and countries are available per campaign, and the Performance chart can compare the period with the one before.",
          "If you credit links to referrers, affiliates or coupons, reports also show the top performers in each, which is helpful when partners are part of the plan.",
        ],
      },
      {
        heading: "Closing A Campaign Cleanly",
        body: [
          "When the campaign ends, archive it to hide it from everyday views while keeping its data. If you delete a campaign permanently, its links remain and become No campaign, so nothing already shared stops working.",
        ],
      },
      {
        heading: "Check It Worked",
        body: [
          "Open the campaign once its links exist. Every link you meant to include should be listed, each carrying the same utm_campaign value. Open a couple of them in a browser to confirm the tags and, where you set one, the coupon code arrive on the destination.",
          "After the first day of activity, the campaign total should roughly equal the sum of its links. If a link you expected is missing, add it from inside the campaign.",
        ],
      },
      {
        heading: "Common Mistakes And Fixes",
        body: [
          "Campaign reports are only as clear as the setup behind them.",
        ],
        bullets: [
          "A vague name such as Spring: add the year or product so it stays clear later",
          "Links created before the campaign: add them afterwards from inside it",
          "Mixed utm_campaign spellings: set one label when moving links in",
          "Deleting when you meant to tidy: archive instead to keep the campaign's data",
        ],
      },
      {
        heading: "Next Steps",
        body: [
          "When the campaign closes, take ten minutes to write down what you learned: which channels carried it, which links never took off, and whether partners or coupons made a difference. Then archive the campaign so it no longer crowds everyday views.",
          "Before the next campaign, use those notes to decide the channel list in advance. Creating links for several sources at once, or from a bulk file, turns that list into a ready set of links in a single pass.",
        ],
      },
    ],
    faqs: [
      { q: "Can One Link Belong To A Campaign Later?", a: "Yes. You can add existing links to a campaign without leaving it, with a review step." },
      { q: "What Is A Default Coupon Code?", a: "A coupon code set on the campaign itself, so its links can carry it without retyping." },
      { q: "What Happens To Links If I Delete A Campaign?", a: "They stay and become No campaign. Archiving is available if you only want to hide it." },
      { q: "Can I Move Links Between Campaigns?", a: "Yes. When moving, you can keep, set or remove their utm_campaign label." },
      { q: "Can I Compare This Campaign With The Last One?", a: "The Performance chart can compare a period with the one before or with the same months last year, which helps when campaigns run at similar times." },
      { q: "Can I Create A Campaign's Links In Bulk?", a: "Yes. Bulk upload can create links, slugs, campaigns and UTM sets from one CSV or Excel file." },
      { q: "Should Every Link In A Campaign Share One utm_campaign Value?", a: "Yes. A single value means the campaign reads as one in PRL.gg and in any web analytics tool that receives the tags." },
      { q: "Can I Hide A Finished Campaign Without Losing It?", a: "Yes. Archive it to hide it from everyday views while keeping its data." },
    ],
    related: ["product/campaign-management", "organization/creating-campaigns", "guides/add-links-to-a-campaign", "analytics/campaign-analytics", "resources/campaign-launch-checklist"],
    status: "verified",
  },
  {
    slug: "guides/add-links-to-a-campaign",
    category: "guides",
    template: "guide",
    title: "Add Links To A Campaign",
    seoTitle: "How To Add Existing Short Links To A Campaign",
    description:
      "Bring links you already have into a PRL.gg campaign from inside the campaign, review the change, and choose what happens to their utm_campaign tag.",
    eyebrow: "Campaigns",
    intro:
      "Links are often created before anyone thinks to group them. PRL.gg lets you add existing links to a campaign from inside the campaign itself, with a review you can step back from.",
    audience: "Teams tidying links that were created without a campaign",
    intent: "informational",
    capabilities: ["campaigns", "link-dashboard", "utm", "analytics"],
    sections: [
      {
        heading: "Why Group After The Fact",
        body: [
          "It is common for a few links to go out early, perhaps a teaser post or a quick message to partners, before the campaign is formally set up. Bringing them in afterwards means the campaign report includes everything that contributed, rather than only the links created later.",
        ],
      },
      {
        heading: "Adding The Links",
        body: [
          "The documented flow keeps you inside the campaign throughout.",
        ],
        steps: [
          { title: "Open The Campaign", body: "Go to the campaign you want the links to join." },
          { title: "Choose To Add Existing Links", body: "Start adding links without leaving the campaign." },
          { title: "Select The Links", body: "Find the links by search or filters and tick the ones that belong." },
          { title: "Review The Change", body: "A review step shows what will happen. You can step back if something is wrong." },
          { title: "Confirm", body: "The links now report as part of the campaign." },
        ],
        note: "Exact labels in the campaign view may differ from this description.",
      },
      {
        heading: "Handling The utm_campaign Tag",
        body: [
          "When links move between campaigns, PRL.gg lets you keep, set or remove their utm_campaign label. Think about which suits your reporting. If your web analytics already group visits by the old label, keeping it may preserve continuity. If you want everything under the new name, set it.",
          "Whatever you choose, apply it consistently across the group so the campaign reads as one in every tool you use.",
        ],
      },
      {
        heading: "A Tidy Habit",
        body: [
          "A quick check of links with no campaign every week or two stops loose links accumulating. The Links list filters by person and date make this manageable, and editing a group of links at once saves repetition when several belong together.",
          "When a link plausibly belongs to two initiatives, choose the one whose report it most affects and note the decision for the team. A link can only sit in one campaign at a time, so a shared rule of thumb, such as crediting the initiative that created the content, keeps reporting consistent from month to month.",
          "Finally, make sure the person who owns the campaign knows the links have been added. A sudden jump in the campaign's totals is easier to interpret when everyone understands that it reflects regrouping rather than a surge in interest.",
        ],
      },
      {
        heading: "Before You Start",
        body: [
          "Make a short list of the links that belong, and decide in advance what should happen to their utm_campaign tag. Searching the Links list by slug, or filtering by person and date, usually turns up stragglers you had forgotten.",
        ],
        bullets: [
          "The campaign the links should join",
          "The links themselves, found by search or filters",
          "A decision to keep, set or remove the utm_campaign label",
        ],
      },
      {
        heading: "Check It Worked, And Common Mistakes",
        body: [
          "After confirming, open the campaign and check that every intended link is listed. If you chose to set the utm_campaign label, open one link in a browser and confirm the new value arrives on the destination.",
        ],
        bullets: [
          "Adding a link that belongs elsewhere: check its purpose before ticking it",
          "Mixed labels after the move: set one label for the whole group",
          "Skipping the review step: read it, since it shows exactly what will change",
        ],
      },
      {
        heading: "Next Steps",
        body: [
          "To avoid regrouping in future, choose the campaign at the moment links are created. The campaign picker in Create link applies to a single link and to a set made for several sources, so new links join the right group from the start.",
        ],
      },
    ],
    faqs: [
      { q: "Do I Need To Leave The Campaign To Find Links?", a: "No. You can add existing links without leaving the campaign." },
      { q: "Can I Undo Before Confirming?", a: "Yes. The review step can be stepped back from before the change is made." },
      { q: "Will The utm_campaign Tag Change Automatically?", a: "When moving links between campaigns you choose to keep, set or remove the label." },
      { q: "Do The Links' Past Clicks Count Towards The Campaign?", a: "The documentation confirms campaign reporting but does not specify how earlier clicks are attributed, so check the campaign view after adding links." },
      { q: "Can A Link Belong To Two Campaigns?", a: "A link sits in one campaign at a time. Choose the initiative whose report it most affects." },
      { q: "What Happens To Links If The Campaign Is Later Deleted?", a: "They stay and become No campaign, so nothing already shared stops working." },
      { q: "Can I Remove A Link From A Campaign?", a: "Moving links between campaigns is supported, with a choice over their utm_campaign label. Exact options for removing a single link may be labelled differently in the app." },
      { q: "How Do I Find Links That Have No Campaign?", a: "Search and filter the Links list; links outside any campaign are shown as No campaign. Filtering by person or date narrows the list further." },
      { q: "Should I Set Or Keep The utm_campaign Label?", a: "Keep it if your web analytics already group visits under the old label. Set it if you want everything reported under the new campaign name from now on." },
      { q: "Does Adding Links Change Their Destinations?", a: "No. Adding links to a campaign groups them for reporting; their destinations and slugs stay as they were." },
    ],
    related: ["organization/grouping-links-into-campaigns", "organization/moving-links-between-campaigns", "guides/build-a-campaign", "organization/bulk-editing-links"],
    status: "verified",
  },
  {
    slug: "guides/credit-a-link-to-an-affiliate",
    category: "guides",
    template: "guide",
    title: "Credit A Link To An Affiliate",
    seoTitle: "How To Credit A Link To An Affiliate Or Referrer",
    description:
      "Credit PRL.gg links to referrers, affiliates and coupon codes, manage people in the UTM library, and see top performers in Analytics and reports.",
    eyebrow: "Crediting",
    intro:
      "When partners promote you, it matters who sent each visitor. PRL.gg can credit a link to a referrer or affiliate and attach a coupon code, then report on each.",
    audience: "Teams running affiliate, referral or partner programmes",
    intent: "informational",
    capabilities: ["crediting", "utm", "create-link-steps", "campaigns", "analytics"],
    sections: [
      {
        heading: "Three Ways To Credit",
        body: [
          "Crediting uses three tags. Referrers are recorded with utm_referral, affiliates with utm_affiliate, and coupons with utm_coupon_code. A link can carry a person, a coupon or both.",
        ],
        bullets: [
          "Referrer: someone recommending you informally or through a referral scheme",
          "Affiliate: a partner promoting you under an agreement",
          "Coupon: a code that travels with the link",
        ],
      },
      {
        heading: "Setting Up Your People",
        body: [
          "The UTM library has Referrers and Affiliates tabs. Add people one at a time or bulk import them, and each person's links and clicks are visible from there.",
        ],
        steps: [
          { title: "Open The UTM Library", body: "Go to the Referrers or Affiliates tab." },
          { title: "Add People", body: "Add each person individually, or bulk import a list." },
          { title: "Create A Credited Link", body: "In Create link, set Credited to and, if needed, a coupon. Recent links show these details." },
          { title: "Make Several At Once", body: "When creating several links, ticking more than one person makes one set per person." },
          { title: "Check The Links List", body: "Credited to and Coupon columns show what each link carries." },
        ],
        note: "Crediting fields are documented in Create link; their exact step and wording may differ in the app.",
      },
      {
        heading: "Reporting On Partners",
        body: [
          "The dashboard, Analytics and reports show top referrers, affiliates and coupons. That gives you a quick view of which partners are driving visits, and a basis for conversations about the programme.",
          "If a campaign uses one coupon throughout, set it as the campaign's default coupon code so you do not have to add it to every link.",
        ],
      },
      {
        heading: "Keeping It Fair",
        body: [
          "Give every partner their own link rather than sharing one. It keeps credit clear, avoids disputes and makes it easy to pause one partner's link without affecting anyone else.",
          "Agree with partners in advance how clicks will be reported and where the figures come from. Sharing the link's own numbers, rather than estimates, keeps the conversation grounded. If a partner stops promoting you, disabling their link or repointing it is a tidy way to close the arrangement without affecting anyone else.",
          "Keep the Referrers and Affiliates tabs current too. Removing people who are no longer active and adding new partners as they join means the library reflects the programme as it really is, and new links can be credited without hunting for names.",
        ],
      },
      {
        heading: "Check It Worked",
        body: [
          "In the Links list, the Credited to and Coupon columns should show the person and code you set. Open the link in a browser and confirm the utm_affiliate or utm_referral value, and any utm_coupon_code, arrive on the destination page.",
          "Then open the partner's entry in the Referrers or Affiliates tab. The new link should appear there, and its clicks will be added as they arrive.",
        ],
      },
      {
        heading: "Common Mistakes And Fixes",
        bullets: [
          "Typing a partner's name freehand: add them to the library first so spelling stays consistent",
          "One link for several partners: create one set per person instead",
          "A coupon retyped on every link: set a default coupon code on the campaign",
          "Forgetting to tell the partner which link is theirs: send each person their own link directly",
        ],
        body: [
          "Crediting errors are awkward to fix after a partner has started sharing, so it pays to get them right first time.",
        ],
      },
      {
        heading: "Next Steps",
        body: [
          "After the first month, compare partners using the top referrers and affiliates in your reports. Look for patterns rather than single results: partners who send steady traffic, those whose clicks arrive in bursts, and those who have not started. Each group needs a different conversation.",
          "As the programme grows, bulk import new partners into the library and create their links in sets, so onboarding ten people takes little more effort than onboarding one.",
        ],
      },
    ],
    faqs: [
      { q: "Which Tags Does Crediting Use?", a: "utm_referral for referrers, utm_affiliate for affiliates and utm_coupon_code for coupons." },
      { q: "Can I Import My Affiliates?", a: "Yes. The Referrers and Affiliates tabs support bulk import." },
      { q: "Where Do I See Top Partners?", a: "The dashboard, Analytics and reports show top referrers, affiliates and coupons." },
      { q: "Does PRL.gg Calculate Commissions?", a: "Commission calculation is not described in the documentation. PRL.gg reports links and clicks per person." },
      { q: "Can I Credit A Link And Still Tag Its Source?", a: "Yes. Crediting tags sit alongside the standard UTM tags, so source, medium and campaign are recorded as usual." },
      { q: "Can I Credit Links In A Bulk Upload?", a: "Bulk upload creates links with campaigns and UTM sets from a file. Check the column guide for the crediting columns available." },
      { q: "Can I See Which Links Carry A Coupon?", a: "Yes. The Links list has a Coupon column, alongside Credited to." },
      { q: "What Is The Difference Between A Referrer And An Affiliate?", a: "A referrer usually recommends you informally or through a referral scheme. An affiliate promotes you under an agreement. PRL.gg records them with separate tags." },
      { q: "Can I Create The Same Links For A Group Of Partners?", a: "Yes. When creating several links, ticking more than one person makes one set of links per person." },
    ],
    related: ["product/referral-and-affiliate-tracking", "utm/coupon-and-referral-parameters", "analytics/referrer-affiliate-reporting", "use-cases/affiliate-marketing"],
    status: "verified",
  },
  {
    slug: "guides/invite-your-team",
    category: "guides",
    template: "guide",
    title: "Invite Your Team",
    seoTitle: "How To Invite Your Team And Assign Roles",
    description:
      "An overview of team setup in PRL.gg: the five roles, Roles & access, team activity and first sign-in, with invitation steps awaiting confirmation.",
    eyebrow: "Team Setup",
    intro:
      "Links are rarely managed by one person. PRL.gg supports five roles so each colleague can do what they need and no more. The exact invitation screens are still to be confirmed, so this guide focuses on the decisions you will make.",
    audience: "Workspace owners and admins setting up a team",
    intent: "informational",
    capabilities: ["team", "workspaces", "logs"],
    sections: [
      {
        heading: "The Five Roles",
        body: [
          "Roles are configured in Roles & access. The documentation names five, and lets you decide who can create, edit, disable or view links.",
        ],
        bullets: ["Owner", "Admin", "Manager", "Member", "Viewer"],
        note: "The precise permissions attached to each role, and the invitation screens, are awaiting confirmation from PRL.gg.",
      },
      {
        heading: "A Sensible Order Of Work",
        body: [
          "Because the invitation interface is not yet documented in detail, the steps below describe the decisions rather than specific buttons.",
        ],
        steps: [
          { title: "Check Workspace Settings", body: "Confirm the workspace timezone first, since it affects dashboard days, link dates and report periods for everyone." },
          { title: "List Who Needs Access", body: "Note what each person actually does with links: creates, edits, reports or only looks." },
          { title: "Match People To Roles", body: "Give each person the least access that lets them do their job. Viewer suits stakeholders who only read reports." },
          { title: "Invite Them", body: "Send invitations from the team area. Someone given a temporary password must choose their own at first sign-in." },
          { title: "Review Activity", body: "Team activity shows what each person did over 7, 30 or 90 days." },
        ],
      },
      {
        heading: "Visibility For Managers",
        body: [
          "Managers can see the activity of members and viewers when the owner turns on Team activity for them in Roles & access. Owners and admins can also see the devices a person is signed in on and sign them out of one device or everywhere in the workspace.",
        ],
      },
      {
        heading: "Keeping A Record",
        body: [
          "The Logs page records sign-ins, actions, emails and data changes with filters, search, export and a timeline for each person. Members can see their own sign-ins and the device each came from, which helps everyone notice anything unexpected.",
          "Every link also keeps its own History of who changed what and when. Together with the Logs page, this means a growing team can work in one workspace without losing track of decisions, and new colleagues can understand why links look the way they do.",
          "Revisit roles every few months. People change jobs, projects end and contractors move on. Lowering someone's access, or removing them, is a small task that keeps the workspace tidy and reduces the chance of accidental edits to important links.",
        ],
      },
      {
        heading: "Before You Start",
        body: [
          "Write a short list of everyone who needs access and what they actually do with links. Some create links every day, some only edit, and some only read reports. That list makes role decisions quick and easy to explain.",
          "Because the permissions attached to each role are not yet published, confirm them with PRL.gg before giving anyone wide access. It is easier to raise someone's access later than to undo an accidental change.",
        ],
        bullets: [
          "Names and email addresses of the people to invite",
          "What each person does: create, edit, report or only view",
          "The workspace timezone everyone will work in",
        ],
      },
      {
        heading: "Check It Worked, And Common Mistakes",
        body: [
          "Once a colleague has signed in, Team activity will begin to show their days active and links made. The Logs page records their sign-ins, so you can confirm the invitation was accepted.",
        ],
        bullets: [
          "Giving everyone the same high level of access: match roles to real tasks",
          "Forgetting to remove people who leave: review roles every few months",
          "Unclear naming habits: agree slug and source conventions before people start creating links",
        ],
      },
      {
        heading: "Next Steps",
        body: [
          "Once everyone is in, agree a few shared habits: how slugs are named, which sources live in the UTM library, and how links are grouped into campaigns. A short written note is enough. Then check Team activity after the first month to see whether the workload is spread as you expected, and adjust roles if someone needs more or less access.",
        ],
      },
    ],
    faqs: [
      { q: "Which Roles Are Available?", a: "Owner, Admin, Manager, Member and Viewer." },
      { q: "Can Managers See Team Activity?", a: "Yes, when the owner turns on Team activity for them in Roles & access." },
      { q: "Can I Sign Someone Out Remotely?", a: "Owners and admins can see a person's devices and sign them out of one device or everywhere in the workspace." },
      { q: "Is There A Limit On Team Size?", a: "No team size limits are published. Ask PRL.gg about your plan." },
      { q: "What Happens At A New Colleague's First Sign-In?", a: "Someone given a temporary password must choose their own at first sign-in." },
      { q: "Where Can I See What Each Role Is Allowed To Do?", a: "Roles are configured in Roles & access. The precise permissions of each role are not yet published, so confirm them with PRL.gg." },
      { q: "Can Members See Their Own Sign-In History?", a: "Yes. Members can see their own sign-ins and the device each came from." },
      { q: "Which Role Suits Someone Who Only Reads Reports?", a: "Viewer is the natural fit for stakeholders who only look at results, though the exact permissions should be confirmed with PRL.gg." },
      { q: "Can I Export A Record Of Who Did What?", a: "Yes. The Logs page includes export, alongside date filters, search and a timeline for each person." },
    ],
    related: ["product/team-link-management", "security/roles-explained", "platform/team-activity", "security/sessions-and-devices"],
    status: "needs-client-input",
  },
  {
    slug: "guides/read-your-link-analytics",
    category: "guides",
    template: "guide",
    title: "Read Your Link Analytics",
    seoTitle: "How To Read Link Analytics In PRL.gg",
    description:
      "Walk through a PRL.gg link's analytics: clicks, unique visitors, timeline, sources, referrers, devices, browsers, countries and the clicks heatmap.",
    eyebrow: "Analytics",
    intro:
      "Analytics answer three questions: how many, from where and when. This guide walks through a link's report in a sensible order so the numbers turn into decisions.",
    audience: "Anyone reviewing how a link or campaign performed",
    intent: "informational",
    capabilities: ["analytics", "link-dashboard", "qr", "issues"],
    demo: "analytics",
    sections: [
      {
        heading: "What Is Measured",
        body: [
          "PRL.gg reports total clicks, unique visitors, a click timeline, traffic sources, referrers, devices, browsers and countries, for each link and each campaign. Counts update on their own as clicks arrive.",
        ],
      },
      {
        heading: "A Reading Order That Works",
        body: [
          "Reading in a consistent order keeps you from fixating on one striking figure.",
        ],
        steps: [
          { title: "Start With Clicks And Unique Visitors", body: "Clicks show total activity; unique visitors count each person once. A large gap suggests repeat visits." },
          { title: "Look At The Timeline", body: "Spikes usually line up with a post, a send or an event. Quiet stretches are just as informative." },
          { title: "Check Sources And Referrers", body: "These show where people came from, including QR scans, which appear like any other source." },
          { title: "Review Devices, Browsers And Countries", body: "These tell you who your visitors are and whether the destination suits them." },
          { title: "Open The Clicks Heatmap", body: "In link details, switch the heatmap between month-wise and time-wise to see when people engage." },
        ],
        note: "Tab and panel names may be labelled differently in the app.",
      },
      {
        heading: "Accuracy You Can Rely On",
        body: [
          "A short link opened once is counted once. Browser prefetching and restored sleeping tabs do not add clicks, so the numbers reflect people rather than browser behaviour.",
          "If a link tagged for one source draws most of its clicks from another, PRL.gg raises an issue so you can create a dedicated link or mark it as expected.",
        ],
      },
      {
        heading: "Turning Numbers Into Actions",
        body: [
          "Use the country filter on any Analytics tab to focus on one market. Compare the link with others in the same campaign, and look at links with no clicks yet on the Links list to decide whether to promote them or retire them.",
          "Write down one conclusion and one action each time you review a report. For example: most clicks arrived on mobile within two hours of the newsletter, so the next send should lead with a mobile-friendly page. Small, recorded decisions add up to a clearer picture than a long collection of screenshots saved without comment.",
          "Also remember what analytics cannot show. Clicks tell you someone arrived, not whether they bought, signed up or read to the end. Pair link data with what happens on the destination to understand the whole journey.",
        ],
      },
      {
        heading: "A Worked Example",
        body: [
          "Example: a link to a webinar sign-up page shows 400 clicks and 310 unique visitors after a week. The timeline has two peaks, one on the morning of the newsletter and a smaller one two days later when a partner reposted it. Sources confirm the split, and devices show most visitors on phones.",
          "The conclusions are modest but useful: the newsletter did most of the work, the partner repost was worth having, and the sign-up page must work well on a phone. The clicks heatmap, switched to time-wise, shows mornings were busiest, which suggests a morning send next time.",
        ],
        note: "An illustrative example with invented figures, not real customer data.",
      },
      {
        heading: "Common Reading Mistakes",
        body: [
          "Analytics are easy to over-read. These habits keep conclusions grounded.",
        ],
        bullets: [
          "Judging a link on its first hour: wait until its main share has run its course",
          "Treating clicks as sign-ups: check the destination's own figures for completions",
          "Comparing links of very different ages: use the same date range for each",
          "Ignoring links with no clicks yet: decide whether to promote or retire them",
        ],
      },
      {
        heading: "Next Steps",
        body: [
          "Make reading analytics a short, regular habit rather than an occasional deep dive. Once a week, open the links and campaigns that matter, follow the reading order above and note one action. When a pattern repeats over several weeks, such as one channel consistently leading, it is strong enough to change your plans around.",
        ],
      },
    ],
    faqs: [
      { q: "What Is The Difference Between Clicks And Unique Visitors?", a: "Clicks count every visit. Unique visitors count each person once." },
      { q: "Do I Need To Refresh To See New Clicks?", a: "No. Counts update on their own as clicks arrive." },
      { q: "Are QR Scans Included?", a: "Yes. QR scans appear in analytics like any other source." },
      { q: "Can I Filter By Country?", a: "Yes. Every Analytics tab has a country filter." },
      { q: "What Does The Clicks Heatmap Show?", a: "In link details, it shows when people click, and switches between month-wise and time-wise views." },
      { q: "Can I Read A Whole Campaign At Once?", a: "Yes. Analytics are available per campaign as well as per link, so you see both the total and the parts." },
      { q: "Do Browser Prefetches Inflate The Numbers?", a: "No. A short link opened once is counted once, so prefetching and restored sleeping tabs do not add clicks." },
      { q: "Can I Sort Links By Unique Visitors?", a: "Yes. The Unique visitors column sits next to Clicks in the Links list and can be sorted and filtered." },
      { q: "Will I Be Told About Busy Links Without Opening Reports?", a: "One daily notification summarises clicks across your links and names the busiest." },
      { q: "Does Analytics Show Sales Or Sign-Ups?", a: "No. PRL.gg measures clicks and visitors. Use the destination's own tools to see what visitors did after arriving." },
    ],
    related: ["product/link-analytics", "analytics/reading-link-reports", "analytics/click-heatmap", "guides/compare-performance-periods"],
    status: "verified",
  },
  {
    slug: "guides/compare-performance-periods",
    category: "guides",
    template: "guide",
    title: "Compare Performance Periods",
    seoTitle: "How To Compare Link Performance Across Periods",
    description:
      "Use the PRL.gg Performance chart to view daily, weekly, monthly or yearly trends and compare them with the previous span or the same months last year.",
    eyebrow: "Trends",
    intro:
      "A number on its own says little. Comparing it with a previous period shows whether things are improving. The Performance chart on the Overview is built for exactly this.",
    audience: "Marketers and managers reporting on progress over time",
    intent: "informational",
    capabilities: ["analytics", "workspaces", "link-dashboard"],
    sections: [
      {
        heading: "What The Chart Offers",
        body: [
          "The Performance chart shows daily, weekly, monthly and yearly trends, or any custom date range. Each view can be compared with the span before, or with the same months last year. The running week, month or year is marked as so far, so a partial period is not mistaken for a finished one.",
        ],
      },
      {
        heading: "Making A Comparison",
        body: [
          "The documented options translate into a short routine.",
        ],
        steps: [
          { title: "Open The Overview", body: "The Performance chart sits on the Overview." },
          { title: "Pick A Granularity", body: "Choose daily, weekly, monthly or yearly. The choice stays in place as you switch between them." },
          { title: "Set The Range", body: "Use a standard period or a custom date range." },
          { title: "Choose The Comparison", body: "Compare with the previous span for momentum, or the same months last year for seasonality." },
          { title: "Note The Context", body: "Record what happened in each period, such as a launch or a holiday, before drawing conclusions." },
        ],
        note: "Control names on the chart may differ slightly from this description.",
      },
      {
        heading: "Choosing The Right Comparison",
        body: [
          "Previous span comparisons are good at showing whether recent work is moving the needle. Year-on-year comparisons are better for seasonal businesses, where December will always look different from February.",
          "Remember that the workspace timezone defines where each day starts and ends. If your team works across regions, agree on it before comparing periods.",
        ],
      },
      {
        heading: "Avoiding Common Traps",
        body: [
          "Do not compare a period that is still running with one that has finished without allowing for the difference; the so far marker is there to remind you. And be wary of reading too much into small numbers, where a handful of clicks can swing the percentage dramatically.",
          "Changes in what you promote also distort comparisons. If last month included a launch and this month did not, a drop is expected rather than worrying. Keeping a short log of campaigns, sends and events alongside your reports makes these explanations easy to find when someone asks why the line moved.",
          "When you present a comparison to others, state the periods and the comparison type plainly, for instance this quarter against the same quarter last year. It prevents misreadings and makes your report easy to repeat next time.",
        ],
      },
      {
        heading: "A Worked Example",
        body: [
          "Example: a garden centre wants to know whether this spring's links performed better than last spring's. On the Performance chart it chooses the monthly view, sets March to May and compares with the same months last year. April is clearly higher, while May is marked so far because the month has not finished.",
          "Before reporting the result, the team checks its campaign log: last April had no newsletter, this April had two. The comparison is still useful, but the explanation travels with the number so nobody mistakes extra effort for a change in demand.",
        ],
        note: "An illustrative example, not real customer data.",
      },
      {
        heading: "Check Your Comparison Before Sharing It",
        body: [
          "A comparison is persuasive, so it deserves a quick check before it reaches a report or a meeting.",
        ],
        bullets: [
          "Are both periods complete, or is one marked so far?",
          "Is the comparison type stated: previous span or same months last year?",
          "Did the workspace timezone change between the periods?",
          "Were there launches, holidays or sends that explain the difference?",
        ],
      },
      {
        heading: "Next Steps",
        body: [
          "Settle on one or two standard comparisons for your regular reports, for example the previous month for momentum and the same quarter last year for seasonality, and use them every time. Consistency makes changes stand out and saves debate about method. Keep the campaign log you started for this guide, since it turns a line on a chart into an explanation.",
        ],
      },
    ],
    faqs: [
      { q: "Can I Compare With Last Year?", a: "Yes. You can compare with the same months last year as well as with the previous span." },
      { q: "Can I Use Custom Dates?", a: "Yes. Any custom date range is supported." },
      { q: "What Does So Far Mean On The Chart?", a: "It marks the running week, month or year, which is not yet complete." },
      { q: "Which Timezone Do The Days Follow?", a: "The workspace timezone setting determines dashboard days and report periods." },
      { q: "Which Comparison Suits A Seasonal Business?", a: "Same months last year, because it compares like with like. Previous span comparisons are better for judging recent momentum." },
      { q: "Does The Chart Remember My View?", a: "The choice of daily, weekly, monthly or yearly stays in place as you switch between them." },
      { q: "Can I Focus A Comparison On One Country?", a: "Every Analytics tab has a country filter, which helps when a market behaves differently from the rest." },
      { q: "Why Does This Month Look Lower Than Last Month?", a: "If the current month is marked so far, it is still running. Compare like with like, or wait until the period completes before drawing conclusions." },
      { q: "How Small Is Too Small To Compare?", a: "When a period has only a handful of clicks, percentage changes swing wildly. Look at the actual counts and wait for more data before acting." },
      { q: "Where Is The Performance Chart?", a: "It sits on the Overview, with daily, weekly, monthly, yearly and custom range options." },
    ],
    related: ["analytics/period-comparison", "analytics/performance-trends", "analytics/custom-date-ranges", "platform/overview-dashboard"],
    status: "verified",
  },
  {
    slug: "guides/fix-a-source-mismatch",
    category: "guides",
    template: "guide",
    title: "Fix A Source Mismatch",
    seoTitle: "How To Resolve A Source Mismatch On The Issues Page",
    description:
      "When a PRL.gg link tagged for one source is clicked mostly from another, an issue appears. Learn how to create a dedicated link or mark it expected.",
    eyebrow: "Link Health",
    intro:
      "A source mismatch means a link is being used somewhere other than where it was tagged. PRL.gg spots this and raises an issue so your reports stay honest.",
    audience: "Marketers who rely on source tags for attribution",
    intent: "informational",
    capabilities: ["issues", "utm", "multi-slugs", "link-dashboard"],
    sections: [
      {
        heading: "What Triggers The Issue",
        body: [
          "When clicks mostly come from a different site than the link's Source, for example a link tagged Instagram that is mostly clicked from LinkedIn, PRL.gg raises an issue. It appears on the Issues page, in the Issue column of the Links list and in the Issues count.",
          "This usually happens innocently: someone reused a convenient link in a new place. But left alone, it credits LinkedIn's visitors to Instagram.",
        ],
      },
      {
        heading: "Resolving It",
        body: [
          "Each issue offers two documented responses on the link: Create a … link, or This is expected.",
        ],
        steps: [
          { title: "Open The Issues Page", body: "Review the list of open issues, or spot them in the Links list's Issue column." },
          { title: "Read The Mismatch", body: "Note the tagged source and the site the clicks are actually coming from." },
          { title: "Decide Whether It Matters", body: "If the second channel deserves its own reporting, choose Create a … link to make a dedicated link for it." },
          { title: "Or Accept It", body: "If the traffic is expected, such as a deliberate cross-post, choose This is expected." },
          { title: "Share The New Link", body: "If you created one, replace the reused link in the new channel so future clicks are credited correctly." },
        ],
        note: "The Create a … link option names the detected site in the app; wording may vary.",
      },
      {
        heading: "Preventing Mismatches Up Front",
        body: [
          "The source check helps before a link exists. If the Source you pick does not match the URL, PRL.gg warns before saving, with one-click fixes or Keep as it is. Bulk upload flags the same problem as warnings.",
          "The simplest habit is one link per place. Creating links for several sources at once makes that easy.",
          "When colleagues need a link for a new channel, encourage them to ask for one rather than borrowing an existing link. A shared naming convention for slugs and sources makes requests quick to fulfil, and over time the Issues count becomes a useful measure of how well the habit is holding.",
          "Not every mismatch is a problem. A link shared on one network and then reposted by followers elsewhere will naturally draw clicks from more than one site. The aim is not zero issues, but issues you have looked at and decided on.",
        ],
      },
      {
        heading: "A Worked Example",
        body: [
          "Example: a link tagged for Instagram, PRL.gg/launch-ig, starts drawing most of its clicks from LinkedIn after a colleague pastes it into a LinkedIn post. An issue appears. The marketing lead chooses Create a LinkedIn link, which produces a dedicated link, and asks the colleague to edit the post to use it.",
          "From that point, LinkedIn visits are credited to LinkedIn. The earlier clicks remain on the Instagram link, so the lead adds a note to the campaign report explaining the overlap for that week.",
        ],
        note: "An illustrative example. In the app, the button names the detected site.",
      },
      {
        heading: "Check It Worked, And Common Mistakes",
        body: [
          "After resolving an issue, it should leave the Issues page and the count should fall. If you created a dedicated link, watch it over the next few days: its clicks should come from the channel it was made for.",
        ],
        bullets: [
          "Creating the new link but not sharing it: replace the reused link in the new channel",
          "Marking everything as expected: reserve that for deliberate cross-posting",
          "Ignoring issues for weeks: review the Issues page as part of a regular routine",
        ],
      },
      {
        heading: "Next Steps",
        body: [
          "Add a quick look at the Issues page to your weekly routine. Each issue is either a channel deserving its own link or traffic you have confirmed as expected, and both outcomes make your reports more trustworthy. If the same kind of mismatch keeps recurring, the fix is usually upstream: create links for several sources at the start of a campaign so nobody needs to borrow one.",
        ],
      },
    ],
    faqs: [
      { q: "Where Do Issues Appear?", a: "On the Issues page, in the Links list's Issue column and in the Issues count." },
      { q: "What If The Traffic Is Intended?", a: "Choose This is expected to acknowledge it." },
      { q: "Does PRL.gg Change The Link Automatically?", a: "No. It offers to create a dedicated link, and you decide." },
      { q: "How Is This Different From The Source Check?", a: "The source check warns before saving when tags conflict. A source mismatch issue is raised later, based on where clicks actually come from." },
      { q: "Does Team Activity Show Who Handles Issues?", a: "Yes. Team activity includes issues handled for each person over 7, 30 or 90 days." },
      { q: "Will Earlier Clicks Move To The New Link?", a: "The documentation does not describe moving past clicks. The new link reports clicks from the point it is shared." },
      { q: "Can A Link Show An Issue In The Links List?", a: "Yes. The Links list has an Issue column, so affected links can be spotted while browsing." },
      { q: "Is A Mismatch The Same As A Broken Link?", a: "No. A mismatch is about where clicks come from. Link health, a separate scan, reports whether links are working, broken or have warnings." },
    ],
    related: ["platform/issues", "utm/source-check", "guides/create-links-for-several-sources", "analytics/traffic-attribution"],
    status: "verified",
  },
  {
    slug: "guides/create-a-profile-page",
    category: "guides",
    template: "guide",
    title: "Create A Profile Page",
    seoTitle: "How To Create A Link-In-Bio Profile Page",
    description:
      "Build a PRL.gg profile page: pick Creator, Business, Personal or Event, add links and social icons, design it with live preview and finish the checklist.",
    eyebrow: "Profiles",
    intro:
      "A profile page gathers your links, social icons and a short introduction in one place. PRL.gg's editor starts you with a look that matches your purpose and shows every change live.",
    audience: "Creators, businesses and organisers building a link-in-bio page",
    intent: "informational",
    capabilities: ["profiles", "link-dashboard", "sharing"],
    sections: [
      {
        heading: "Choose A Starting Point",
        body: [
          "When you create a new profile, you say what the page is for: Creator, Business, Personal or Event. PRL.gg starts you with a matching look and sections, which you can then change freely. If the username you want is taken, it suggests free ones close to it.",
        ],
      },
      {
        heading: "Building The Page",
        body: [
          "The editor is organised around content and design, with a live preview beside the form.",
        ],
        steps: [
          { title: "Create The Profile", body: "Pick the page type and a username." },
          { title: "Add Your Links", body: "Add links directly, or pick from your short links; each shows its source, site and date. Add link has a Done button when you finish." },
          { title: "Add Social Icons", body: "Use the one-click suggestions or choose from the supported platforms." },
          { title: "Add A Cover Photo", body: "On the Content tab, add a cover under your profile photo. Drag to frame it, zoom, and choose a short, medium or tall banner." },
          { title: "Design The Page", body: "Pick a template or one-click look, a font, header layout, photo size and icon style." },
          { title: "Work Through Finish Your Page", body: "The checklist points out anything still missing before you share." },
        ],
        note: "Tab and button names follow the release notes; the in-app wording may differ.",
      },
      {
        heading: "Preview On Both Screens",
        body: [
          "The live preview stays beside the form as you scroll, and the desktop preview shows the page as it looks on a computer, where it sits on a clear panel over a softened photo. Manage templates shows the page at a real phone width, which is where most visitors will see it.",
        ],
      },
      {
        heading: "After You Publish",
        body: [
          "Profile analytics report visits, unique visitors, and clicks per link and per social icon, with countries, devices and browsers. A KPI strip above your profiles summarises visits and clicks for today, 7, 30 or 90 days.",
          "Use those numbers to edit the page over time. Move the most-tapped links towards the top, retire links nobody uses, and keep the introduction current. A profile page works best when it reflects what you are doing this month rather than everything you have ever done.",
          "Link to the page wherever you have room for only one address, such as a social bio, an email signature or a printed card. Because it can hold short links you already manage in PRL.gg, the page and your other channels stay in step.",
        ],
      },
      {
        heading: "Before You Start",
        body: [
          "A little preparation makes the editor quicker to use. Gather your material first, so you are choosing and arranging rather than hunting for files and addresses halfway through.",
          "Decide, too, what single action you most want visitors to take. That link belongs at the top, and every other choice on the page should support it rather than compete with it.",
        ],
        bullets: [
          "A square profile photo or logo, as sharp as you have",
          "A cover image with a clear subject, if you want a banner",
          "A bio of one or two sentences",
          "The five to eight links that matter most this month",
          "The social accounts you actively maintain",
        ],
      },
      {
        heading: "Check It Worked",
        body: [
          "Before sharing the page, open it the way a visitor would. Look at the phone preview first, since most visits happen there, then the desktop preview. Tap through every link to confirm each one opens the page you expect, and check that the social icons lead to your own accounts rather than a platform's home page.",
          "Once the page is shared, give it a day and open profile analytics. Visits confirm people are arriving; clicks per link confirm they are finding what they came for. A page with visits but almost no clicks usually needs a clearer first link or a shorter list.",
        ],
      },
      {
        heading: "Common Mistakes And How To Fix Them",
        body: [
          "Most problems with a new profile are about focus rather than features. Each fix below takes a minute or two in the editor.",
        ],
        bullets: [
          "Too many links: trim to the ones people actually tap, guided by clicks per link",
          "A vague first link: rename it so visitors know exactly what they will get",
          "Out-of-date offers: retire them when they end, or use a short link with an expiry date",
          "Low-contrast colours: choose combinations that stay readable on a phone outdoors",
        ],
      },
    ],
    faqs: [
      { q: "Which Page Types Can I Start From?", a: "Creator, Business, Personal and Event." },
      { q: "Can I Reorder Links On A Phone?", a: "Yes. The editor supports drag to reorder by touch." },
      { q: "Can I Use My Existing Short Links?", a: "Yes. You can pick from your short links, with each one's source, site and date shown." },
      { q: "Will I See Which Links People Tap?", a: "Yes. Profile analytics show clicks per link and per social icon." },
      { q: "How Long Does It Take To Set Up A Profile?", a: "With your photo, bio and links ready, most of the work is arranging and styling, which the live preview makes quick. Gathering material beforehand is what saves the most time." },
      { q: "What If My Username Is Taken?", a: "PRL.gg suggests free usernames close to the one you wanted. Pick the one that is easiest to say aloud and to type." },
    ],
    related: ["platform/profiles", "profiles/profile-design-and-templates", "profiles/cover-photos-and-headers", "resources/link-in-bio-explained"],
    status: "verified",
  },
  {
    slug: "guides/install-the-browser-extension",
    category: "guides",
    template: "guide",
    title: "Install The Browser Extension",
    seoTitle: "How To Get The PRL.gg Browser Extension",
    description:
      "Download the PRL.gg browser extension from the official page. It arrives set up for your PRL.gg server and tells you when a newer version is ready.",
    eyebrow: "Extension",
    intro:
      "The PRL.gg browser extension is available from one official download page. This guide covers what is documented today; supported browsers and detailed installation steps are awaiting confirmation.",
    audience: "PRL.gg users who want quick access from their browser",
    intent: "navigational",
    capabilities: ["extension", "support"],
    sections: [
      {
        heading: "Where To Get It",
        body: [
          "The extension is downloaded from https://prl.gg/extension/download, linked as Get the Extension. Using this official page ensures you receive the version intended for your account.",
          "The download already knows your PRL.gg server, so there is no address to type during setup.",
        ],
      },
      {
        heading: "Getting Set Up",
        body: [
          "Installation steps differ between browsers, and PRL.gg has not yet published which browsers are supported. The outline below keeps to what is known.",
        ],
        steps: [
          { title: "Visit The Download Page", body: "Go to https://prl.gg/extension/download while signed in to the browser you want to use." },
          { title: "Download The Extension", body: "Choose Get the Extension." },
          { title: "Add It To Your Browser", body: "Follow your browser's own prompts for adding an extension." },
          { title: "Open The Panel", body: "The extension panel shows its own version next to your account." },
        ],
        note: "Supported browsers and browser-specific installation steps are not documented yet and need confirmation from PRL.gg.",
      },
      {
        heading: "Staying Up To Date",
        body: [
          "The panel says when a newer version is ready to download. In the web app, About PRL.gg in your profile menu shows both the app and extension versions, along with what is new.",
          "If something does not work as expected, the in-app Support page lets you ask for help and follow the status of your request.",
          "Install updates when the panel offers them. Keeping the extension and the web app on matching versions avoids small inconsistencies, and the What's new information explains any change before you notice it.",
          "If your organisation manages browsers centrally, check with your IT team before installing. Some workplaces restrict extensions to an approved list, and it is easier to ask first than to troubleshoot a blocked installation afterwards.",
          "For teams rolling the extension out to several colleagues, it can help for one person to install it first and confirm it behaves as expected, then share the download page with everyone else. That person can also note any browser prompts the team should expect.",
        ],
      },
      {
        heading: "What We Can And Cannot Say Yet",
        body: [
          "We prefer to be precise rather than promise more than is documented. Confirmed: the official download page, preconfiguration for your server, the version display and update notices. Not yet confirmed: the list of supported browsers and the full set of actions available from the panel. This page will be updated once PRL.gg confirms them.",
        ],
      },
      {
        heading: "Before You Start",
        body: [
          "Because the supported browsers are not yet published, the most useful preparation is practical rather than technical. Make sure you can sign in to PRL.gg in the browser you intend to use, and that the browser allows extensions to be added.",
          "If you work on a managed device, find out whether extensions need approval. Asking your IT team first is quicker than discovering a block halfway through.",
        ],
        bullets: [
          "A PRL.gg account you can sign in to",
          "Permission to add extensions on this device",
          "The official download page: https://prl.gg/extension/download",
        ],
      },
      {
        heading: "Check It Worked, And What To Do If It Did Not",
        body: [
          "Once the extension is added, open its panel. Seeing its version next to your account is the clearest sign that setup succeeded. You can compare that version with the one listed under About PRL.gg in the web app's profile menu.",
          "If the panel does not appear, first check your browser's own list of extensions to confirm it was added and is switched on. If the browser refused the installation, it may not be supported, or your organisation may restrict extensions. Neither can be confirmed from public documentation, so the in-app Support page is the right next step. Mention your browser and its version when you ask, which helps support answer quickly.",
        ],
        bullets: [
          "Panel missing: check the browser's list of extensions",
          "Installation refused: ask support whether your browser is supported",
          "Older version showing: download the newer version the panel offers",
        ],
      },
    ],
    faqs: [
      { q: "Where Do I Download The Extension?", a: "From https://prl.gg/extension/download." },
      { q: "Which Browsers Are Supported?", a: "Supported browsers are not yet documented. Contact PRL.gg support for confirmation." },
      { q: "Do I Need To Enter A Server Address?", a: "No. The download already knows your PRL.gg server." },
      { q: "How Will I Know About Updates?", a: "The panel says when a newer version is ready to download." },
      { q: "Is The Extension Required To Use PRL.gg?", a: "No. Links, analytics and settings all live in the PRL.gg web app. The extension is a convenience for working from the browser." },
      { q: "What Should I Do If Installation Fails?", a: "Check whether your browser or organisation restricts extensions, then use the in-app Support page. Include your browser name and version so the request can be answered quickly." },
      { q: "Can My Whole Team Use The Same Download Page?", a: "Yes. The official page is the same for everyone, and the download arrives set up for your PRL.gg server. It is sensible for one person to try it first before the rest of the team installs it." },
    ],
    related: ["product/browser-extension", "support", "get-started", "whats-new"],
    status: "needs-client-input",
  },
  {
    slug: "product/browser-extension",
    category: "additional",
    template: "feature",
    title: "Browser Extension",
    seoTitle: "PRL.gg Browser Extension For Quick Link Access",
    description:
      "The PRL.gg browser extension is available from the official download page, arrives set up for your server and lets you know when an update is ready.",
    eyebrow: "Extension",
    intro:
      "PRL.gg offers a browser extension alongside the web app. It is downloaded from one official page and arrives already set up for your PRL.gg server. Some details, including supported browsers, are still to be confirmed.",
    audience: "PRL.gg users who spend their working day in a browser",
    intent: "commercial",
    capabilities: ["extension", "support"],
    sections: [
      {
        heading: "What Is Confirmed Today",
        body: [
          "The extension is available from https://prl.gg/extension/download, presented on the site as Get the Extension. The download is preconfigured for your PRL.gg server, so there is no server address to enter when you set it up.",
          "The extension's panel shows its own version next to your account, and it tells you when a newer version is ready to download. In the web app, About PRL.gg in your profile menu lists both the app and extension versions together with what has changed.",
        ],
        bullets: [
          "Official download page at prl.gg/extension/download",
          "Preconfigured for your PRL.gg server",
          "Version shown in the panel next to your account",
          "Notice when a newer version is available",
        ],
      },
      {
        heading: "Why An Extension At All",
        body: [
          "Most links begin life in a browser tab. You find the page you want to share, copy its address, switch to your link tool and start again. An extension shortens that distance by keeping PRL.gg within reach of the page you are already on.",
          "For people who create links throughout the day, such as social media managers, sales teams or support staff, that small saving repeats many times over. It also makes it more likely that links are created properly, with the right slug and tags, rather than pasted raw because the proper route felt slow.",
        ],
      },
      {
        heading: "What Still Needs Confirming",
        body: [
          "PRL.gg has not yet documented which browsers the extension supports, or the full list of actions available from the panel. Rather than guess, this page states only what is published. If you need these details before rolling the extension out to a team, ask through the in-app Support page or book a call with the sales team.",
        ],
        note: "Supported browsers and the extension's full feature set are awaiting confirmation from PRL.gg.",
      },
      {
        heading: "How It Fits With The Rest Of PRL.gg",
        body: [
          "The extension is a convenience rather than a separate product. The links you manage, their protections, campaigns and analytics all live in your PRL.gg workspace, and the web app remains the place for detailed work such as Bulk upload, reports and team settings.",
          "Keeping the extension updated when prompted means it stays in step with the app. The release notes in the web app explain each change, so you can see what is new without searching.",
        ],
      },
      {
        heading: "Deciding Whether To Roll It Out",
        body: [
          "The extension is most valuable for people who create links often and work mainly in a browser. If your team creates a handful of links a month, the web app alone may be all you need. If several colleagues create links every day, it is worth evaluating.",
          "Because the supported browsers and the panel's full set of actions are not yet published, treat any rollout as a short trial. Confirm the details with PRL.gg first, then let one or two regular link creators use it before inviting everyone.",
        ],
        bullets: [
          "Strong fit: frequent link creators who work in a browser all day",
          "Weaker fit: occasional users, or teams on tightly managed devices",
          "First step: confirm browser support through Support or a sales call",
        ],
      },
      {
        heading: "A Worked Example Of A Careful Trial",
        body: [
          "Example: a five-person marketing team wants to shorten the time between finding a page and sharing a tidy link. One member downloads the extension from the official page, checks that the panel shows its version next to her account, and uses it alongside the web app for a fortnight.",
          "At the end of the trial the team compares notes. Did links still carry the agreed slugs and sources? Did the update notice appear when a newer version was released? If the answers are reassuring and the browser question has been confirmed, the rest of the team installs it from the same page.",
        ],
        note: "This example is illustrative and does not describe a real customer.",
      },
      {
        heading: "What To Look At Afterwards",
        body: [
          "No separate extension reports are documented, so judge it through your workspace. Team activity shows links made and edited per person over 7, 30 or 90 days, and the Links list shows who created and last edited each link. If a trial user's links are as consistently tagged as before, or more so, the extension is helping rather than encouraging shortcuts.",
        ],
      },
    ],
    faqs: [
      { q: "Where Can I Download The Extension?", a: "From the official page at https://prl.gg/extension/download." },
      { q: "Which Browsers Does It Work With?", a: "Supported browsers are not yet documented. Please confirm with PRL.gg before rolling it out." },
      { q: "Do I Have To Configure A Server Address?", a: "No. The download already knows your PRL.gg server." },
      { q: "How Do I Check Which Version I Have?", a: "The panel shows its version next to your account, and About PRL.gg in the web app lists app and extension versions." },
      { q: "Is The Extension Included In My Plan?", a: "PRL.gg does not publish plan names, prices or limits, so ask the sales team how the extension relates to your workspace's plan." },
      { q: "Can I Trial It With Part Of The Team First?", a: "Yes. Nothing requires everyone to install it at once, so one or two people can try it before a wider rollout." },
    ],
    related: ["guides/install-the-browser-extension", "product", "support", "whats-new"],
    status: "needs-client-input",
  },
  {
    slug: "product/link-sharing",
    category: "additional",
    template: "feature",
    title: "Link Sharing",
    seoTitle: "Share Short Links To Chat, Social And Email",
    description:
      "Copy a PRL.gg short link or share it to WhatsApp, Facebook, Instagram, LinkedIn, email or SMS in one tap, then see which channels people came from.",
    eyebrow: "Sharing",
    intro:
      "A link is only useful once it reaches people. PRL.gg lets you copy a short link or send it to WhatsApp, Facebook, Instagram, LinkedIn, email or SMS in a single tap.",
    audience: "Anyone who shares links across chat, social and email every day",
    intent: "commercial",
    capabilities: ["sharing", "shortening", "multi-slugs", "analytics", "qr"],
    sections: [
      {
        heading: "One Tap To The Places People Talk",
        body: [
          "The share options cover the channels most people use daily: WhatsApp, Facebook, Instagram, LinkedIn, email and SMS, plus a straightforward copy. That removes the small, repeated effort of copying, switching apps and pasting.",
        ],
        bullets: ["Copy to clipboard", "WhatsApp", "Facebook", "Instagram", "LinkedIn", "Email", "SMS"],
      },
      {
        heading: "Short Links Travel Better",
        body: [
          "Long addresses with tracking tags wrap awkwardly in messages, get cut off in text and look untrustworthy at a glance. A short, readable link such as PRL.gg/offer is easier to read in a chat, fits comfortably in an SMS and tells the recipient roughly what they will find.",
          "Because the tracking tags travel with the redirect, the link you share stays clean while your reports still learn where the click came from.",
        ],
      },
      {
        heading: "Share Once Per Channel, Then Compare",
        body: [
          "Sharing the same link everywhere tells you how many people clicked overall. Sharing a different slug per channel, each pointing at the same destination, tells you which channel worked. PRL.gg supports many slugs for one destination for exactly this reason, so a summer offer might go out as summer-ig on Instagram and summer-wa on WhatsApp.",
          "When each channel has its own link, its clicks, unique visitors, devices and countries report separately, and the campaign view adds them together.",
        ],
      },
      {
        heading: "Messaging Apps And Attribution",
        body: [
          "Clicks from private chats are notoriously hard to attribute, because messaging apps often pass little information about where a visit started. A dedicated link for each messaging channel is one of the more dependable ways to see that traffic clearly.",
          "If a link tagged for one channel starts drawing most of its clicks from another, PRL.gg raises a source mismatch issue so you can create a dedicated link or confirm that the traffic is expected.",
        ],
      },
      {
        heading: "Offline Sharing Too",
        body: [
          "Not every share happens on a screen. Every short link has its own QR code, so the same link can appear on a poster or a table card, and scans report alongside the clicks from digital channels.",
          "Whichever route a link takes, its destination remains editable. If the page behind a widely shared link moves, you change it once and every copy, in every chat and on every printed sheet, follows.",
        ],
      },
      {
        heading: "Worked Example: One Offer, Four Channels",
        body: [
          "Example: a small shop launches a weekend offer and wants to know where customers respond. It creates PRL.gg/weekend-wa for WhatsApp, PRL.gg/weekend-ig for Instagram, PRL.gg/weekend-mail for its newsletter and PRL.gg/weekend-sms for text messages, all pointing at the same offer page and grouped in one campaign.",
          "Each link is shared with one tap to its channel. By Monday the campaign shows the total, while each link shows its own clicks and unique visitors. If the WhatsApp link drew most of the visits, next month's offer can lead there; if the SMS link drew few, the shop can reconsider whether texts are worth sending.",
        ],
        note: "An illustrative scenario, not a real customer.",
      },
      {
        heading: "What To Measure After Sharing",
        body: [
          "The point of sharing per channel is the comparison afterwards. A few figures tell most of the story.",
        ],
        bullets: [
          "Clicks and unique visitors per channel link",
          "The click timeline, to see how long each share keeps working",
          "Devices, to confirm the destination suits phone users arriving from chat apps",
          "Countries, when a message travels further than expected",
          "Source mismatch issues, which reveal links forwarded to other channels",
        ],
      },
    ],
    faqs: [
      { q: "Which Channels Can I Share To?", a: "WhatsApp, Facebook, Instagram, LinkedIn, email and SMS, or you can copy the link." },
      { q: "Should I Use One Link For Every Channel?", a: "You can, but a separate slug per channel lets each report on its own." },
      { q: "Will The Tracking Tags Show In The Message?", a: "No. You share the short link; tags travel with the redirect." },
      { q: "Can I Share A Link Offline?", a: "Yes. Every short link comes with a QR code you can download and print." },
      { q: "How Do I Know If A Link Was Forwarded Somewhere Else?", a: "If most clicks on a link come from a different site than its tagged source, PRL.gg raises a source mismatch issue on the Issues page and in the Links list." },
      { q: "Do Links Already Sent Update If I Change The Destination?", a: "Yes. The short link stays the same, so every copy already sent in chats, posts and emails follows the new destination." },
      { q: "Will People Trust A Short Link In A Chat?", a: "A readable slug helps. A link such as PRL.gg/offer tells recipients roughly what to expect, which a string of random characters cannot do." },
      { q: "Should I Create A Channel Link Even For Small Audiences?", a: "If you want to know whether that channel is worth the effort, yes. A separate slug costs a moment to create and gives you a clear answer, even when the numbers are modest." },
      { q: "Can I Share A Link That Has A Password?", a: "Yes. Share the link through any channel as usual, and send the password separately so the two are less likely to be forwarded together." },
      { q: "Do Clicks From Shared Links Update Live?", a: "Yes. Click counts update on their own as clicks arrive, so you can watch a share take effect without refreshing the page." },
    ],
    related: ["slugs/channel-specific-slugs", "use-cases/whatsapp-marketing", "resources/dark-social", "url-shortening/sharing-links-across-channels"],
    status: "verified",
  },
  {
    slug: "product/referral-and-affiliate-tracking",
    category: "additional",
    template: "feature",
    title: "Referral And Affiliate Tracking",
    seoTitle: "Referral, Affiliate And Coupon Tracking On Links",
    description:
      "Credit PRL.gg links to referrers, affiliates and coupon codes, manage partners in the UTM library, and see top performers across dashboard and reports.",
    eyebrow: "Crediting",
    intro:
      "Partner programmes depend on knowing who sent each visitor. PRL.gg credits links to referrers, affiliates and coupons, and reports on each in the places you already look.",
    audience: "Businesses running referral, affiliate or coupon programmes",
    intent: "commercial",
    capabilities: ["crediting", "utm", "campaigns", "analytics", "link-dashboard", "bulk"],
    sections: [
      {
        heading: "Three Kinds Of Credit",
        body: [
          "PRL.gg records credit with dedicated tags. Referrers use utm_referral, affiliates use utm_affiliate and coupons use utm_coupon_code. Keeping these separate from the standard UTM tags means you can still record the source, medium and campaign as usual while noting who deserves the credit.",
        ],
        bullets: [
          "utm_referral for referrers and customer recommendations",
          "utm_affiliate for contracted promotional partners",
          "utm_coupon_code for discount and promotional codes",
        ],
      },
      {
        heading: "Partners In The UTM Library",
        body: [
          "The UTM library includes Referrers and Affiliates tabs. You can add people individually or bulk import them, and from each person's entry see the links credited to them and the clicks those links received.",
          "When creating links, you set Credited to and a coupon. Creating several links at once with more than one person ticked makes a set for each person, which is a quick way to issue the same campaign to a group of partners.",
        ],
      },
      {
        heading: "Seeing Who Performs",
        body: [
          "The Links list includes Credited to and Coupon columns, so you can scan what each link carries. The dashboard, Analytics and reports show top referrers, affiliates and coupons, giving you a ranked view of who is driving visits.",
          "Campaigns can carry a default coupon code, useful when one code applies across every link in a promotion.",
        ],
      },
      {
        heading: "What Crediting Does Not Do",
        body: [
          "PRL.gg reports links and clicks for each person. The documentation does not describe commission calculation, payouts or sales attribution, so those remain with whichever system records your orders. Clear click data is still valuable: it shows which partners are active and gives both sides a shared basis for conversation.",
        ],
      },
      {
        heading: "Good Habits For Partner Links",
        body: [
          "Give every partner their own link, name slugs so they are easy to recognise, and keep the Referrers and Affiliates tabs up to date as people join or leave. If a partnership ends, disabling or repointing that partner's link closes it neatly without touching anyone else's.",
          "For larger programmes, Bulk upload can create credited links for many partners from one spreadsheet, and the UTM library's bulk import brings the partner list in first. Pairing the two keeps a programme of fifty partners almost as manageable as one of five.",
          "Review the top referrers and affiliates regularly rather than only at the end of a quarter. Spotting a partner whose clicks have quietly stopped gives you a chance to ask why while there is still time to help.",
        ],
      },
      {
        heading: "Worked Example: Launching A Partner Programme",
        body: [
          "Example: an online retailer recruits twelve affiliates and a handful of customer referrers for a spring promotion. It imports the affiliates into the Affiliates tab and the referrers into the Referrers tab, then creates the promotion's links with several people ticked, which produces one set per person. The campaign carries a default coupon code, so every link includes it without retyping.",
          "Within a week, the dashboard shows the top affiliates and referrers. Two affiliates account for most of the clicks; three have none yet. The retailer contacts the quiet three to check they have the right links, and shares click figures with the busiest two as a basis for planning the next promotion.",
        ],
        note: "An illustrative scenario. PRL.gg reports clicks per person, not sales or commissions.",
      },
      {
        heading: "Choosing The Right Tag And What To Measure",
        body: [
          "Use the affiliate tag when there is an agreement with a partner, the referrer tag for informal or customer-led recommendations, and a coupon when the code itself is what you want to follow. A link can carry a person and a coupon together, which suits partners who also promote a code of their own.",
        ],
        bullets: [
          "Clicks and unique visitors per person",
          "Partners whose clicks have stopped",
          "Which coupons travel furthest",
          "Top referrers and affiliates within each campaign",
        ],
      },
    ],
    faqs: [
      { q: "Can A Link Carry Both A Person And A Coupon?", a: "Yes. Credited to and coupon are separate fields on a link." },
      { q: "Can I Bulk Import Partners?", a: "Yes. The Referrers and Affiliates tabs support bulk import." },
      { q: "Does PRL.gg Pay Affiliates?", a: "Payouts and commissions are not described in the documentation. PRL.gg reports links and clicks per person." },
      { q: "Where Are Top Partners Shown?", a: "On the dashboard, in Analytics and in reports." },
      { q: "Can Each Partner Have Their Own Coupon?", a: "Yes. Coupon is a field on each link, so partners can carry different codes or share a campaign's default code." },
      { q: "Can I See One Partner's Links In One Place?", a: "Yes. Each person's entry in the Referrers or Affiliates tab shows the links credited to them and the clicks those links received." },
      { q: "Do I Still Need My Sales System?", a: "Yes, for orders, commissions and payouts. PRL.gg provides the click side of the picture for each person." },
      { q: "Can I Create Credited Links For Many Partners From A Spreadsheet?", a: "Yes. Bulk upload creates links from a CSV or Excel file, and the partner list itself can be bulk imported into the Referrers and Affiliates tabs first." },
      { q: "What Should I Do When A Partnership Ends?", a: "Disable that partner's link or repoint it to a general page. Other partners' links are unaffected, and the link's History records the change." },
    ],
    related: ["guides/credit-a-link-to-an-affiliate", "utm/coupon-and-referral-parameters", "bulk/bulk-for-affiliate-programs", "use-cases/referral-programs"],
    status: "verified",
  },
  {
    slug: "product/team-link-management",
    category: "additional",
    template: "feature",
    title: "Team Link Management",
    seoTitle: "Team Link Management With Roles And Activity",
    description:
      "Manage links as a team with five roles, a Mine and Workspace switch, per-person activity, link history, device sign-out and a single Logs page.",
    eyebrow: "Teams",
    intro:
      "When several people create and edit links, clarity matters. PRL.gg gives teams roles, shared and personal views, activity reports and a full record of changes.",
    audience: "Marketing, sales and agency teams sharing a link workspace",
    intent: "commercial",
    capabilities: ["team", "workspaces", "link-dashboard", "link-history", "logs"],
    sections: [
      {
        heading: "Roles That Match Real Jobs",
        body: [
          "PRL.gg lets you decide who can create, edit, disable or view links. Roles are set in Roles & access, and the documentation names five: Owner, Admin, Manager, Member and Viewer. Giving each person the access their work needs, and no more, protects important links from accidental changes.",
        ],
        bullets: ["Owner", "Admin", "Manager", "Member", "Viewer"],
      },
      {
        heading: "Your Links And The Team's",
        body: [
          "Links belong to a workspace. A Mine / Workspace switch at the top of the Links list changes the numbers, health counts and list together, so you can focus on your own work or see the whole team's at once.",
          "Filters by person and date, plus columns showing who created and last edited each link, make it easy to find the right link and the right person to ask about it.",
        ],
      },
      {
        heading: "Activity You Can See",
        body: [
          "Team activity shows what each person did over 7, 30 or 90 days: days active, links made and edited, QR codes, campaigns, issues handled and clicks on their links, compared with the period before. Opening a person shows their numbers day by day and their recent actions.",
          "Managers can see the activity of members and viewers when the owner switches it on for them. Owners and admins can also see which devices a person is signed in on and sign them out of one device or everywhere in the workspace.",
        ],
      },
      {
        heading: "A Record Of Every Change",
        body: [
          "Each link has a History of who changed what, when, and what it was before. Across the workspace, the Logs page covers sign-ins, actions, emails and data changes, with date filters, search, export and a timeline for each person. Members can see their own sign-ins and the device each came from.",
        ],
      },
      {
        heading: "Working Well Together",
        body: [
          "Tools help, but habits matter too. Agree on slug and source naming, group links into campaigns, and review links with no clicks regularly. Editing a group of links at once from the Links list keeps shared details consistent without repetitive work.",
          "A daily notification summarises clicks across your links and names the busiest, which gives everyone a light-touch sense of what is working without opening a report.",
        ],
      },
      {
        heading: "Worked Example: An Agency Workspace",
        body: [
          "Example: a small agency manages links for several clients from one workspace. Two account leads create and edit links daily, a designer occasionally downloads QR codes, and each client contact only wants to see results. The owner reviews who does what and assigns roles in Roles & access so each person has the least access their work requires, with view-only access for people who only read reports.",
          "Each Monday, the account leads switch the Links list to Mine to check their own links ending soon and links with no clicks yet, then switch to Workspace for the whole picture. When a client asks why a link changed, its History answers the question in seconds.",
        ],
        note: "An illustrative scenario. The exact permissions attached to each role are not published, so confirm them with PRL.gg before assigning access.",
      },
      {
        heading: "What To Measure As A Team",
        body: [
          "Team activity and the Links list together give a fair view of how the workspace is working. Look for patterns rather than league tables: the aim is consistent, well-kept links, not competition.",
        ],
        bullets: [
          "Links made and edited per person over 7, 30 or 90 days",
          "Issues handled, which shows who is resolving source mismatches",
          "Links with no clicks yet, which may never have been shared",
          "Links ending soon, so nobody is surprised by an expiry",
          "Sign-ins and devices on the Logs page, for anything unexpected",
        ],
      },
    ],
    faqs: [
      { q: "Which Roles Are Available?", a: "Owner, Admin, Manager, Member and Viewer, configured in Roles & access." },
      { q: "Can I See Only My Own Links?", a: "Yes. The Mine / Workspace switch filters the Links list to your links." },
      { q: "Is There An Audit Trail?", a: "Each link has a History, and the Logs page records sign-ins, actions, emails and data changes." },
      { q: "What Happens With Temporary Passwords?", a: "Someone given a temporary password must choose their own at their first sign-in." },
      { q: "What Exactly Can Each Role Do?", a: "The documentation confirms that you decide who can create, edit, disable or view links, but does not publish the permissions of each role. Confirm the details with PRL.gg before assigning access." },
      { q: "Can I Sign A Colleague Out Of A Lost Device?", a: "Owners and admins can see the devices a person is signed in on and sign them out of one device or everywhere in the workspace." },
      { q: "How Do I Find Out Who Changed A Link?", a: "Open the link's History, which shows who changed what, when, and the value before the change." },
      { q: "Can I Export A Record Of Team Actions?", a: "Yes. The Logs page covers sign-ins, actions, emails and data changes, with date filters, search and export." },
      { q: "How Do I See Links A Colleague Created?", a: "Switch the Links list to Workspace and filter by person. Each link also shows who created and last edited it." },
    ],
    related: ["guides/invite-your-team", "platform/team-activity", "platform/activity-logs", "organization/mine-vs-workspace", "resources/link-hygiene-for-teams"],
    status: "verified",
  },
  {
    slug: "profiles/creator-profile-pages",
    category: "additional",
    template: "use-case",
    title: "Creator Profile Pages",
    seoTitle: "Link-In-Bio Profile Pages For Creators",
    description:
      "Build a creator profile page in PRL.gg with links, social icons, a cover photo and templates, then see which links and icons your audience taps.",
    eyebrow: "Creators",
    intro:
      "Creators rarely live on one platform. A PRL.gg profile page brings your channels, latest work and offers together behind one link, and shows you what your audience actually taps.",
    audience: "Creators, streamers, writers and artists with audiences across platforms",
    intent: "commercial",
    capabilities: ["profiles", "link-dashboard", "sharing"],
    sections: [
      {
        heading: "Start With The Creator Type",
        body: [
          "When you create a profile, choosing Creator starts you with a look and sections suited to that purpose. From there everything is editable, and if your preferred username is taken PRL.gg suggests free ones close to it.",
        ],
      },
      {
        heading: "Your Platforms In One Row",
        body: [
          "Social icons sit under your bio or at the bottom of the page in three styles, with one-click suggestions to speed things up. Supported platforms include Twitch, Discord, Substack, Medium, Behance, Dribbble, Pinterest, Snapchat and Bluesky among others, covering streaming, writing and visual work.",
          "Links can show thumbnails, which helps a latest video, article or release stand out from the rest.",
        ],
        bullets: [
          "Streaming and community: Twitch, Discord",
          "Writing: Substack, Medium",
          "Visual work: Behance, Dribbble, Pinterest",
        ],
      },
      {
        heading: "Make It Look Like You",
        body: [
          "Choose from 10 web fonts, one-click looks and templates, a header that is centred, on the left or on a cover banner, and a photo size that suits your image. A cover photo can be dragged and zoomed to frame it, in a short, medium or tall banner. The live preview stays beside the form, and a desktop preview shows the page as it looks on a computer.",
        ],
      },
      {
        heading: "Learn What Your Audience Wants",
        body: [
          "Profile analytics show visits and unique visitors, plus clicks per link and per social icon, with countries, devices and browsers. That tells you whether followers prefer your newsletter, your stream or your shop, and which platforms deserve more attention.",
          "Because links on the page can be your PRL.gg short links, a link you share in a video description and on your profile report together, and you can change a destination once for both.",
        ],
      },
      {
        heading: "Keeping The Page Fresh",
        body: [
          "Audiences return to a creator's page when it reflects what is happening now. Treat it as a living front door: move a new release to the top on launch day, retire last month's giveaway when it ends and add a link for a collaboration while it is live.",
          "A short routine helps. Each time you publish something significant, open the profile, add or update its link and glance at which links people tapped over the past week. Over time you will see patterns, such as one platform consistently outperforming another, that are worth acting on.",
          "The Finish your page checklist is a useful starting point for a new profile, and the editor's one-click social icon suggestions make adding a new platform quick when you expand into it.",
        ],
      },
      {
        heading: "Worked Example: A Weekly Video Creator",
        body: [
          "Example: a creator publishes one video a week and runs a newsletter and a community server. Her Creator profile leads with this week's video, shown with a thumbnail, then the newsletter sign-up, then a link to her shop. Social icons for Twitch, Discord and Substack sit under her bio.",
          "After a month, profile analytics show the newsletter link drawing a steady share of page clicks while the shop link is rarely tapped, and the Discord icon outperforming the others. She moves the newsletter higher, tries a clearer label for the shop and keeps Discord first in the icon row.",
        ],
        note: "An illustrative scenario, not a real creator.",
      },
      {
        heading: "What To Measure",
        body: [
          "A few figures are enough to guide a creator page. Check them after each significant release rather than every day.",
        ],
        bullets: [
          "Share of page clicks for each link, to set the order",
          "Taps per social icon, to see which platform your audience prefers",
          "Unique visitors against visits, to gauge returning followers",
          "Devices, since most creator traffic arrives on phones",
          "Countries, which may suggest timing or language for new posts",
        ],
      },
    ],
    faqs: [
      { q: "Can I Show My Latest Work Prominently?", a: "Link thumbnails and drag-to-reorder let you highlight and position what matters most." },
      { q: "Are Streaming And Newsletter Platforms Supported?", a: "Supported icons include Twitch, Discord, Substack and Medium among others." },
      { q: "Can I See Which Icons People Tap?", a: "Yes. Profile analytics count taps on each social icon as well as each link." },
      { q: "Do I Have To Keep The Creator Look?", a: "No. The type sets a starting point; fonts, layout and templates can all be changed." },
      { q: "Can The Same Short Link Appear On My Profile And In Video Descriptions?", a: "Yes. Profile analytics can show a short link's activity from your page alone or from everywhere it is used." },
      { q: "How Often Should I Update My Creator Page?", a: "Whenever you publish something significant, and at least whenever an offer or collaboration ends. A page that reflects this week gives followers a reason to come back." },
      { q: "What If My Preferred Username Is Taken?", a: "PRL.gg suggests free usernames close to the one you asked for, so you can stay recognisable across platforms." },
      { q: "Can I Preview The Page Before Followers See It?", a: "Yes. The live preview sits beside the editor, and a desktop preview shows how the page looks on a computer." },
      { q: "Is There A Checklist For A New Creator Page?", a: "Yes. Finish your page points out anything still missing, such as a photo or bio, before you share the page." },
    ],
    related: ["guides/create-a-profile-page", "use-cases/creators", "profiles/social-icons-and-blocks", "profiles/profile-analytics"],
    status: "verified",
  },
  {
    slug: "profiles/business-profile-pages",
    category: "additional",
    template: "use-case",
    title: "Business Profile Pages",
    seoTitle: "Profile Pages For Businesses And Local Brands",
    description:
      "Use a PRL.gg Business profile to gather booking, shop, map and social links on one page, styled to your brand and measured with profile analytics.",
    eyebrow: "Businesses",
    intro:
      "Customers look for your business in many places. A Business profile on PRL.gg gives them one tidy page with everything they need, from your shop to directions.",
    audience: "Small businesses, shops, studios and service providers",
    intent: "commercial",
    capabilities: ["profiles", "link-dashboard", "qr", "destination-edit"],
    sections: [
      {
        heading: "Built For Customers In A Hurry",
        body: [
          "Most visitors to a business profile want one thing quickly: to book, buy, call or find you. Starting from the Business type gives you sections suited to that, which you can reorder so the most common task sits at the top.",
        ],
      },
      {
        heading: "Useful Links And Icons",
        body: [
          "Add links to your shop, booking page, menu or price list, with thumbnails where a picture helps. Social icons include Google Maps, which suits any business with a physical location, alongside platforms such as Pinterest for product inspiration.",
        ],
        bullets: [
          "Booking, shop or enquiry links at the top",
          "Google Maps for directions",
          "Social icons for the channels you actually maintain",
        ],
      },
      {
        heading: "On Brand Without A Designer",
        body: [
          "Design options are grouped by the part of the page they change, each labelled and explained. Choose from 10 web fonts, pick colours directly, set a header layout and add a cover photo that shows your shopfront or product. Templates show exactly how they look before you commit.",
          "On a computer screen the page sits on a clear panel over a softened version of your photo, so it looks considered on both phones and desktops.",
        ],
      },
      {
        heading: "Linking From The Real World",
        body: [
          "Business profiles often appear in physical places: on a window sticker, a receipt or a counter card. If you share a PRL.gg short link to your profile, it comes with a QR code, and you can change where that short link points later without reprinting.",
        ],
      },
      {
        heading: "Measure What Customers Do",
        body: [
          "Profile analytics show visits, unique visitors and clicks per link, so you can see whether people come to book, browse or find directions. Countries, devices and browsers help you understand who they are. A KPI strip above your profiles shows the headline figures for today, 7, 30 or 90 days.",
          "Use the figures to refine the page through the year. A restaurant might find menu taps peak before lunch and move the menu up; a salon might see bookings dominate and remove a little-used link to keep the page focused. Small adjustments, guided by what customers actually do, keep the page working hard.",
          "If you run more than one location or brand, separate profiles keep each one clear for customers, and the top strip names the link pressed most across your pages so you can see what matters overall.",
        ],
      },
      {
        heading: "Worked Example: A Neighbourhood Café",
        body: [
          "Example: a café wants customers to find its menu, book a table and get directions. It starts from the Business type, puts the menu first and booking second, and adds a Google Maps icon. A short link to the profile goes on a counter card together with its QR code.",
          "Profile analytics soon show the menu link taking the largest share of page clicks on weekday mornings, while booking taps rise towards the weekend. The café keeps the menu first, adds a seasonal specials link for the summer, and later repoints the counter card's short link to a winter page without printing new cards.",
        ],
        note: "An illustrative scenario, not a customer story.",
      },
      {
        heading: "What To Measure",
        body: [
          "A business page earns its place when it makes a customer's next step easier. These figures show whether that is happening.",
        ],
        bullets: [
          "Clicks per link, to see whether people come to book, buy or browse",
          "Taps on the Google Maps icon, a hint of visits in person",
          "Devices, to make sure booking and shop pages work on phones",
          "Visits over 7, 30 or 90 days, to spot seasonal patterns",
        ],
      },
    ],
    faqs: [
      { q: "Can I Add A Map Link?", a: "Yes. Google Maps is among the supported social icons." },
      { q: "Can My Profile Match Our Brand Colours?", a: "Yes. Every colour can be picked directly, alongside fonts and header layouts." },
      { q: "Can I Put The Profile On Printed Material?", a: "Share it through a PRL.gg short link and use that link's QR code." },
      { q: "Will I See Which Links Customers Use?", a: "Yes. Profile analytics show clicks per link and per icon." },
      { q: "Should Each Location Have Its Own Profile?", a: "If locations differ in address, hours or booking pages, separate profiles keep each one clear. The KPI strip above your profiles still gives an overview across them." },
      { q: "Can I Change The Page For Seasonal Offers?", a: "Yes. Links can be added, edited and reordered at any time, and seasonal links retired when they end." },
      { q: "Do I Need A Designer To Make It Look Professional?", a: "No. Templates, one-click looks, fonts and colour pickers give a considered result, and the preview shows each change before customers see it." },
      { q: "Can I Add My Opening Hours?", a: "Profiles hold links, social icons and blocks. A simple approach is to link to the page on your website that lists your hours, so they are kept in one place." },
      { q: "Which Link Should Sit At The Top?", a: "The one most customers come for, whether that is booking, ordering or the menu. Clicks per link will confirm or correct your first guess within a few weeks." },
      { q: "What If Our Website Address Changes?", a: "If the profile's links are PRL.gg short links, change their destinations once and the profile, printed cards and posts all follow." },
    ],
    related: ["use-cases/small-businesses", "industries/restaurants-and-cafes", "profiles/profile-design-and-templates", "guides/create-a-profile-page"],
    status: "verified",
  },
  {
    slug: "profiles/event-profile-pages",
    category: "additional",
    template: "use-case",
    title: "Event Profile Pages",
    seoTitle: "Event Profile Pages For Tickets And Schedules",
    description:
      "Create an Event profile in PRL.gg for tickets, schedule, venue and updates, with a cover banner, map icon and analytics on what attendees tap.",
    eyebrow: "Events",
    intro:
      "Events generate a lot of links: tickets, schedules, venue details, speakers and updates. An Event profile on PRL.gg keeps them in one place that attendees can find again.",
    audience: "Organisers of conferences, gigs, meet-ups and community events",
    intent: "commercial",
    capabilities: ["profiles", "link-dashboard", "qr", "expiry"],
    sections: [
      {
        heading: "One Page For The Whole Event",
        body: [
          "Choosing Event as the page type starts you with a layout suited to it. Put tickets or registration first, then the schedule, venue and anything attendees will look for on the day.",
          "Because the page lives at one address, you can print it, post it and send it in reminders without worrying that the details behind it will change.",
        ],
      },
      {
        heading: "Before, During And After",
        body: [
          "An event page changes over its life. Before the event it sells tickets; on the day it answers practical questions; afterwards it might hold recordings or a feedback form. Reordering links by drag, including by touch on a phone, makes those changes quick.",
        ],
        bullets: [
          "Before: tickets, line-up, travel information",
          "On the day: schedule, map, live updates",
          "Afterwards: recordings, photos, feedback",
        ],
      },
      {
        heading: "A Banner That Sets The Tone",
        body: [
          "A cover photo appears under the profile photo, and you can drag it to choose which part shows, zoom in and pick a short, medium or tall banner. The header can sit on the cover banner itself for a poster-like look. Google Maps among the social icons is a simple way to point people to the venue.",
        ],
      },
      {
        heading: "Pair With Time-Bound Links",
        body: [
          "Links on the page can be PRL.gg short links, so they can carry their own rules. A registration link with an expiry date closes itself when booking ends, and its QR code can appear on posters and badges.",
        ],
      },
      {
        heading: "Seeing What Attendees Need",
        body: [
          "Profile analytics show visits, unique visitors and clicks per link and per icon, with countries, devices and browsers. A spike in taps on the map link the morning of the event tells you directions deserve more prominence next time.",
          "For recurring events, keep the page and update it for each edition rather than starting again. Returning attendees will already know where to look, and comparing the analytics from one edition to the next shows how interest is developing.",
          "Share the page early and often: in the confirmation email, on printed signage at the venue and in social posts during the event. Because it is one address, every reminder points to the same, up-to-date information, and nobody is left holding an outdated schedule.",
        ],
      },
      {
        heading: "Worked Example: A One-Day Conference",
        body: [
          "Example: the organisers of a one-day conference create an Event profile with registration at the top, followed by the programme, speaker list and travel information. Registration uses a PRL.gg short link with an expiry date set for the night before the event, and the venue appears through the Google Maps icon.",
          "On the morning of the event the organisers move the programme to the top and add a link to a live updates page. Afterwards they replace registration with recordings and a feedback form. Analytics show taps on the map icon peaking early that morning, which tells them to print directions more prominently next year.",
        ],
        note: "An illustrative scenario, not a real event.",
      },
      {
        heading: "Common Mistakes And How To Avoid Them",
        body: [
          "Event pages tend to go wrong in predictable ways, usually because the page stays still while the event moves on.",
        ],
        bullets: [
          "Registration left open after booking closes: give the link an expiry date",
          "Practical details buried: move the schedule and map up on the day",
          "Several addresses in circulation: share one profile link and its QR code",
          "A fresh page for every edition: update the existing one instead",
        ],
      },
    ],
    faqs: [
      { q: "Can I Change The Page As The Event Progresses?", a: "Yes. Links can be added, edited and reordered at any time." },
      { q: "Can I Close Registration Automatically?", a: "If the registration link is a PRL.gg short link, give it an expiry date." },
      { q: "Can I Add The Venue Location?", a: "Google Maps is among the supported social icons." },
      { q: "Does The Page Work On Desktop Too?", a: "Yes. The editor includes a desktop preview showing how it looks on a computer." },
      { q: "Can I Put The Profile On Printed Tickets And Badges?", a: "Share the profile through a PRL.gg short link and print that link's QR code. If plans change, update where the short link points without reprinting." },
      { q: "Which Figures Matter Most For An Event Page?", a: "Clicks per link show what attendees need at each stage, and the daily detail for each link shows when interest peaks around announcements and on the day itself." },
      { q: "What Should The Page Show After The Event?", a: "Recordings, photos and a feedback form are common choices. Keeping the page live also gives you a ready home for the next edition." },
      { q: "Can I Limit How Many People Use A Registration Link?", a: "If registration runs through a PRL.gg short link, a click limit can disable it after a set number of clicks. Remember that clicks are not the same as completed bookings." },
      { q: "Can I Reorder Links On My Phone During The Event?", a: "Yes. Drag to reorder works by touch, so the page can be updated from the venue without a computer." },
      { q: "Which Cover Image Suits An Event Page?", a: "A strong photo of the venue, stage or previous edition works well, framed with drag and zoom in a medium or tall banner." },
    ],
    related: ["industries/events", "use-cases/event-registration", "security/expiring-registration-links", "profiles/cover-photos-and-headers"],
    status: "verified",
  },
  {
    slug: "profiles/personal-profile-pages",
    category: "additional",
    template: "use-case",
    title: "Personal Profile Pages",
    seoTitle: "Personal Profile Pages For Your Online Presence",
    description:
      "A Personal profile on PRL.gg gives you one simple page for your portfolio, writing and social accounts, styled your way and easy to keep current.",
    eyebrow: "Personal",
    intro:
      "Not every profile page is for a brand. A Personal profile is a simple, tidy home for the things you want people to find, whether that is a portfolio, a CV or your social accounts.",
    audience: "Individuals, freelancers and job seekers",
    intent: "commercial",
    capabilities: ["profiles", "sharing", "custom-slugs"],
    sections: [
      {
        heading: "A Calm Introduction To You",
        body: [
          "Choosing Personal starts you with a straightforward look. Add a photo, a short bio and the handful of links that matter. Restraint is the point: a page with five well-chosen links is more useful than one with twenty.",
        ],
      },
      {
        heading: "What People Often Include",
        body: [
          "Personal pages vary widely, but a few patterns come up again and again.",
        ],
        bullets: [
          "A portfolio on Behance or Dribbble",
          "Writing on Medium or Substack",
          "A CV or professional profile",
          "The social accounts you actually use",
          "A way to get in touch",
        ],
      },
      {
        heading: "Make It Feel Personal",
        body: [
          "With 10 web fonts, header layouts, photo sizes and icon styles, the page can be as understated or expressive as you like. One-click looks give you a finished result quickly, and the live preview shows every change before anyone else sees it.",
          "If you are unsure what is missing, the Finish your page checklist points it out.",
        ],
      },
      {
        heading: "Where To Use It",
        body: [
          "Put the page anywhere you have room for one link: a social bio, an email signature, a conference badge or the footer of a CV. If you share it via a PRL.gg short link with a readable slug, it is easy to say aloud and to type, and the short link's QR code works on printed material.",
        ],
      },
      {
        heading: "Seeing Who Looked",
        body: [
          "Profile analytics count visits and unique visitors, and show which links and icons were tapped, along with countries, devices and browsers. After sending applications or speaking at an event, that is a quiet way to see whether people followed up.",
          "Keep the page current as your circumstances change. When you start a new role, finish a project or move on from a platform, update the links so anyone who looks you up finds who you are today rather than who you were last year.",
          "A personal page also benefits from a little honesty about purpose. If you are looking for work, say so and put your CV first. If you are sharing a creative practice, lead with the work itself. Visitors decide quickly whether to stay, so the first link should match the reason most people arrive.",
          "Choosing a username close to your own name makes the page easy to find and to remember, and if your first choice is taken PRL.gg suggests free alternatives.",
        ],
      },
      {
        heading: "Worked Example: A Designer Between Roles",
        body: [
          "Example: a graphic designer looking for a new role builds a Personal profile. The first link is her CV, the second her Behance portfolio, the third a write-up of a recent project, followed by a way to email her. She shares the page through a short link with her name as the slug and adds its QR code to the footer of her printed CV.",
          "Over the following weeks profile analytics show visits arriving shortly after each application, with the portfolio drawing the largest share of page clicks. When she accepts a job, she swaps the CV link for her new professional profile and keeps the portfolio in place.",
        ],
        note: "An illustrative scenario, not a real person.",
      },
      {
        heading: "Common Mistakes And Fixes",
        body: [
          "Personal pages are small, so each element carries weight. These are the slips that most often weaken them.",
        ],
        bullets: [
          "Every account you have ever opened: keep only the ones you use",
          "Social links first when people arrive for your work: lead with the work",
          "An unclear photo: use a sharp, well-lit image at a size that suits the layout",
          "A forgotten page: review it whenever your circumstances change",
        ],
      },
    ],
    faqs: [
      { q: "Is A Personal Profile Only For Social Links?", a: "No. You can add any links, such as a portfolio, CV or writing." },
      { q: "Can I Use It On A Printed CV?", a: "Share the page through a PRL.gg short link and use its QR code." },
      { q: "How Do I Know The Page Is Complete?", a: "The Finish your page checklist highlights anything still missing." },
      { q: "Can I Change The Look Later?", a: "Yes. Fonts, layouts and templates can be changed at any time." },
      { q: "Can I See Whether Contacts Looked At My Page?", a: "Profile analytics show visits, unique visitors and which links were tapped, but not who the visitors were. Timing after an application is often the clearest hint." },
      { q: "Should I Use My Name As The Slug For The Short Link?", a: "A name-based slug is easy to say and remember, which suits business cards, CVs and introductions." },
      { q: "How Many Links Should A Personal Page Have?", a: "Usually a handful. A short list is easier to scan, and the first link should match the reason most people visit." },
      { q: "Can I Add Writing And Portfolio Icons?", a: "Yes. Supported social icons include Medium, Substack, Behance and Dribbble among others." },
      { q: "Can I Hide The Page When I No Longer Need It?", a: "If you shared it through a PRL.gg short link, you can disable that link at any time. Exact options for unpublishing a profile are not documented, so check in the app." },
    ],
    related: ["slugs/personal-name-slugs", "url-shortening/short-links-for-business-cards", "profiles/profile-design-and-templates", "guides/create-a-profile-page"],
    status: "verified",
  },
  {
    slug: "profiles/profile-design-and-templates",
    category: "additional",
    template: "topic",
    title: "Profile Design And Templates",
    seoTitle: "Profile Page Design Options, Fonts And Templates",
    description:
      "Explore PRL.gg profile design: 10 web fonts, header layouts, photo sizes, icon styles, link thumbnails, one-click looks, templates and live preview.",
    eyebrow: "Design",
    intro:
      "A profile page should look intentional without demanding design skills. PRL.gg groups its design options by the part of the page they change and previews every choice as you make it.",
    audience: "Anyone styling a PRL.gg profile page",
    intent: "informational",
    capabilities: ["profiles"],
    sections: [
      {
        heading: "Options Organised By Purpose",
        body: [
          "Rather than one long list of settings, design options are grouped by the part of the page they affect, and each is labelled and explained. You can work from top to bottom, header first, then links and icons, without wondering what a setting will do.",
          "Every colour can be picked straight away, so matching an existing palette takes moments rather than trial and error.",
        ],
      },
      {
        heading: "The Building Blocks",
        body: [
          "The documented design options cover typography, layout and the way links and icons appear.",
        ],
        bullets: [
          "10 web fonts",
          "Header centred, on the left or on a cover banner",
          "A choice of photo sizes",
          "Social icons under the bio or at the bottom, in three styles",
          "Link thumbnails",
          "One-click looks for a finished result",
        ],
      },
      {
        heading: "Templates You Can Trust",
        body: [
          "Clicking a template shows it exactly as it is, so there is no gap between the thumbnail and the result. When managing templates, an information tip explains every option, and the preview shows the page at a real phone width, which is where most profile visits happen.",
          "Templates are a starting point. Apply one, then adjust fonts, colours and layout until the page feels like yours.",
        ],
      },
      {
        heading: "Preview On Phone And Computer",
        body: [
          "The live preview stays beside the form as you scroll, and it appears in Add link and Edit link too, so you see each change in context. A desktop preview shows how the page looks on a computer, where it sits on a clear panel over a softened version of your photo with social icons directly under your links.",
        ],
      },
      {
        heading: "Design Principles That Help",
        body: [
          "A few habits make any profile easier to use. Limit yourself to one or two fonts. Keep strong contrast between text and background so links are readable outdoors on a phone. Use thumbnails where an image genuinely aids recognition, not on every link. And put the action most visitors want at the top.",
          "The Finish your page checklist complements design work by pointing out content that is still missing, such as a photo or bio.",
          "Finally, revisit the design occasionally rather than constantly. A consistent look helps returning visitors recognise your page, so save larger changes for moments such as a rebrand or a new season.",
        ],
      },
      {
        heading: "Worked Example: From Template To Finished Page",
        body: [
          "Example: a yoga studio opens the templates, clicks a calm, light design and sees it exactly as it will look. It sets its brand colours with the colour pickers, chooses a single web font, places the header on a medium cover banner showing the studio, and picks one of the three icon styles for its social links.",
          "Before publishing, the owner checks the phone-width preview in Manage templates and then the desktop preview. The class timetable link gets a thumbnail; the other links stay plain so the timetable stands out.",
        ],
        note: "An illustrative scenario. Template and style names in the app may differ.",
      },
      {
        heading: "Choosing Between A Template And Building Your Own",
        body: [
          "A template is the quickest route to a balanced page and suits anyone who wants a good result in minutes. Building from the individual options suits people with an established brand who already know their fonts and colours. Many people combine the two: start from a template, then adjust.",
        ],
        bullets: [
          "Short on time: pick a one-click look and publish",
          "Established brand: set colours and font first, then layout",
          "Image-led page: a cover banner header with a taller banner",
          "Link-led page: a compact header so links sit near the top",
        ],
      },
    ],
    faqs: [
      { q: "How Many Fonts Are Available?", a: "Ten web fonts." },
      { q: "Can I Place The Header On A Cover Image?", a: "Yes. The header can be centred, on the left or on a cover banner." },
      { q: "Does The Template Preview Match The Result?", a: "Clicking a template shows it as it is, and the management preview uses a real phone width." },
      { q: "Can I See The Desktop Version?", a: "Yes. The editor includes a desktop preview." },
      { q: "Can I Match Exact Brand Colours?", a: "Yes. Every colour can be picked directly, so an existing palette can be matched without trial and error." },
      { q: "Should Every Link Have A Thumbnail?", a: "Usually not. Thumbnails work best on a few links where an image aids recognition, so those links stand out from the rest." },
      { q: "How Do I Check The Page At A Real Phone Width?", a: "The preview in Manage templates shows the page at a real phone width, which is how most visitors will see it." },
      { q: "How Many Fonts Should One Page Use?", a: "One or two. A single font for everything looks calm and consistent; a second can distinguish your name from the links." },
      { q: "Do I Need Design Experience To Use The Options?", a: "No. Each option is labelled and explained, grouped by the part of the page it changes, and the preview shows the result immediately." },
      { q: "Where Can I Place Social Icons?", a: "Under your bio or at the bottom of the page, in one of three styles." },
    ],
    related: ["profiles/cover-photos-and-headers", "profiles/social-icons-and-blocks", "guides/create-a-profile-page", "platform/profiles"],
    status: "verified",
  },
  {
    slug: "profiles/social-icons-and-blocks",
    category: "additional",
    template: "topic",
    title: "Social Icons And Blocks",
    seoTitle: "Social Icons And Blocks On PRL.gg Profile Pages",
    description:
      "See which social platforms PRL.gg profiles support, how icons can be placed and styled, and how taps on icons and blocks are measured one by one.",
    eyebrow: "Social Icons",
    intro:
      "Social icons let visitors follow you wherever they prefer. PRL.gg profiles support a wide set of platforms, place the icons where you choose and record every tap.",
    audience: "Profile owners connecting their social presence",
    intent: "informational",
    capabilities: ["profiles"],
    sections: [
      {
        heading: "Supported Platforms",
        body: [
          "PRL.gg added ten more social platforms to profiles in a recent release, extending a range that already covered the mainstream networks. The documented additions are listed below; the full list in the app is longer.",
        ],
        bullets: [
          "Pinterest and Snapchat",
          "Discord and Twitch",
          "Behance and Dribbble",
          "Medium and Substack",
          "Bluesky",
          "Google Maps",
        ],
      },
      {
        heading: "Placement And Style",
        body: [
          "Icons can sit under your bio or at the bottom of the page, in one of three styles. Placing them under the bio puts social follow-up front and centre; placing them at the bottom keeps the focus on your links. On a computer screen, icons appear right under your links.",
          "The editor offers one-click social icon suggestions, and a clearer Social icons section makes adding and ordering them straightforward. Drag to reorder works by touch, so you can rearrange on a phone.",
        ],
      },
      {
        heading: "Blocks Alongside Links",
        body: [
          "Profiles support blocks as well as links and icons, giving the page structure beyond a simple list. Taps on blocks are recorded individually, just like links and social icons.",
        ],
        note: "The documentation confirms that blocks exist and are measured but does not list each block type.",
      },
      {
        heading: "Every Tap Counted",
        body: [
          "Taps on social icons and blocks are recorded one by one, so the Clicks per link table shows their unique visitors, share of page clicks and last tap, with a Type column to tell them apart from links. View details opens for icons and blocks too, with taps by day, countries, devices and browsers.",
          "That makes it possible to compare, say, how many visitors chose Substack over Discord, and to order icons by what your audience actually uses.",
        ],
      },
      {
        heading: "Choosing Which Icons To Show",
        body: [
          "More icons are not always better. Each one is a choice the visitor has to make. Show the platforms where you are active and responsive, and leave out accounts you rarely update. A visitor who follows you somewhere quiet is unlikely to stay.",
          "Order matters as well. Put the platform where you most want new followers first, and let the analytics guide later changes. If a smaller network consistently attracts more taps than a larger one, that is a signal about where your audience prefers to spend time.",
          "Review the set every few months. Platforms rise and fade, and your own habits change; a quick tidy keeps the row of icons an honest reflection of where you can be found.",
        ],
      },
      {
        heading: "Worked Example: Ordering Icons By Evidence",
        body: [
          "Example: an illustrator shows icons for Behance, Dribbble, Pinterest, Substack and Bluesky under her bio. After two months the Clicks per link table, with its Type column separating icons from links, shows Substack drawing far more taps than Dribbble, and View details for Behance shows most taps arriving from desktop computers.",
          "She moves Substack to the front of the row, drops Dribbble because she rarely posts there, and keeps Behance for the studios that browse portfolios at their desks. The row becomes shorter and every remaining icon earns its place.",
        ],
        note: "An illustrative scenario, not a real profile.",
      },
      {
        heading: "What To Measure For Icons And Blocks",
        body: [
          "Icons are small, so their numbers are easy to overlook. Reading them alongside links gives a fuller view of what visitors want.",
        ],
        bullets: [
          "Taps per icon, to order the row",
          "Unique visitors per icon, to separate a keen few from broad interest",
          "Last tap, to spot icons nobody has used in weeks",
          "Devices and countries for each icon, through View details",
        ],
      },
    ],
    faqs: [
      { q: "Is Bluesky Supported?", a: "Yes. Bluesky is among the ten platforms added in a recent release." },
      { q: "Can I Put Icons At The Bottom Of The Page?", a: "Yes. Icons can sit under the bio or at the bottom, in three styles." },
      { q: "Are Icon Taps Tracked?", a: "Yes. Taps on each social icon and block are recorded individually." },
      { q: "Can I Add A Location?", a: "Google Maps is one of the supported icons." },
      { q: "How Many Social Icons Should I Show?", a: "Only those for platforms where you are active. A shorter row is easier to choose from and sends visitors somewhere they will find something new." },
      { q: "Can I Tell Icons Apart From Links In Analytics?", a: "Yes. The Clicks per link table has a Type column that separates links, social icons and blocks." },
      { q: "Can I Reorder Icons On My Phone?", a: "Yes. Drag to reorder works by touch, so the icon row can be rearranged without a computer." },
      { q: "Is There A Quick Way To Add Icons?", a: "Yes. The editor offers one-click social icon suggestions, which you can accept or adjust in the Social icons section." },
      { q: "Where Do Icons Appear On A Computer Screen?", a: "On desktop, social icons appear directly under your links, on a clear panel over a softened version of your photo." },
      { q: "Which Block Types Are Available?", a: "The documentation confirms that profiles support blocks and that taps on them are counted, but it does not list each block type. Check the editor for the current set." },
      { q: "Should Icons Go Under The Bio Or At The Bottom?", a: "Under the bio if following you elsewhere is the main goal; at the bottom if your links matter more. Taps per icon will show whether the choice works." },
    ],
    related: ["profiles/profile-analytics", "profiles/creator-profile-pages", "profiles/profile-design-and-templates", "platform/profiles"],
    status: "verified",
  },
  {
    slug: "profiles/cover-photos-and-headers",
    category: "additional",
    template: "topic",
    title: "Cover Photos And Headers",
    seoTitle: "Profile Cover Photos, Banners And Header Layouts",
    description:
      "Add a cover photo to a PRL.gg profile, drag and zoom to frame it, choose a short, medium or tall banner, and pick a centred, left or banner header.",
    eyebrow: "Headers",
    intro:
      "The top of a profile page sets its tone. PRL.gg lets you add a cover photo, frame it precisely and choose how your name and photo sit in the header.",
    audience: "Profile owners shaping the first impression of their page",
    intent: "informational",
    capabilities: ["profiles"],
    sections: [
      {
        heading: "Adding A Cover Photo",
        body: [
          "The cover photo is added on the Content tab, right under your profile photo. Adding one turns on the cover banner automatically, so there is no separate setting to find.",
        ],
        note: "Tab names follow the release notes and may change in the app.",
      },
      {
        heading: "Framing It Well",
        body: [
          "Most photos are not composed for a wide banner. PRL.gg lets you drag the cover to choose which part shows and zoom in to crop tighter, so the important detail stays visible.",
          "You then choose a short, medium or tall banner. A short banner keeps links close to the top of the screen; a tall one gives the image more presence, which suits events, venues and visual work.",
        ],
        bullets: ["Drag to reposition", "Zoom to crop", "Short, medium or tall banner"],
      },
      {
        heading: "Header Layouts",
        body: [
          "The header, meaning your photo, name and bio, can be centred, aligned to the left or placed on the cover banner itself. Photo size is adjustable too.",
          "A centred header feels balanced and personal. A left-aligned header reads more like a document and suits businesses. Placing the header on the banner creates a poster-like opening that works well for events and creators with strong imagery.",
        ],
      },
      {
        heading: "On Larger Screens",
        body: [
          "On a computer screen the page sits on a clear panel over a softened version of your photo, so the cover image continues to set the mood even when the page is viewed at desktop width. The editor's desktop preview shows exactly how this looks.",
        ],
      },
      {
        heading: "Choosing An Image",
        body: [
          "Pick an image with a clear subject and some quiet space, so text placed over it stays legible. Avoid photos with important details at the very edges, which may be cropped on narrow screens. If your header sits on the banner, check the preview on both phone and desktop before publishing.",
          "Revisit the cover when your focus changes. A new season, product or tour is a natural moment to refresh the image.",
          "Think about how the cover works with your profile photo. A busy cover behind a busy portrait can feel cluttered, while a simple texture or softly lit scene lets your face or logo stand out. If the two compete, try a larger photo size with a calmer cover, or a smaller photo with a more striking banner.",
          "Image quality matters more at the top of the page than anywhere else. Use the sharpest version you have, since zooming into a small file quickly shows its limits.",
        ],
      },
      {
        heading: "Worked Example: Framing A Venue Photo",
        body: [
          "Example: a music venue uploads a wide photograph of its stage. The most important detail, the illuminated sign, sits near the top, so the team drags the image until the sign is centred and zooms in slightly to remove empty ceiling. A tall banner gives the photo presence, and the header sits on the banner for a poster-like opening.",
          "On the desktop preview the same photo appears softened behind the page panel, so the venue checks that its name stays readable on both screens. When the season changes, it swaps in a new photo and repeats the framing in a minute or two.",
        ],
        note: "An illustrative scenario, not a real venue.",
      },
      {
        heading: "Common Mistakes And Fixes",
        body: [
          "Most header problems are visible in the preview before anyone else sees them, and each has a quick fix.",
        ],
        bullets: [
          "Text lost over a busy photo: choose a calmer image or move the header off the banner",
          "Key detail cropped on phones: drag it towards the centre",
          "A tall banner pushing links out of view: try a short or medium banner",
          "A soft or blurry cover: use the sharpest original file you have",
        ],
      },
    ],
    faqs: [
      { q: "Where Do I Add A Cover Photo?", a: "On the Content tab, under your profile photo." },
      { q: "Can I Choose Which Part Of The Photo Shows?", a: "Yes. Drag to reposition and zoom to crop." },
      { q: "What Banner Heights Are Available?", a: "Short, medium and tall." },
      { q: "Can The Header Sit On The Cover?", a: "Yes. The header can be centred, on the left or on the cover banner." },
      { q: "Does The Cover Photo Appear On Desktop?", a: "Yes. On a computer the page sits on a clear panel over a softened version of your photo." },
      { q: "Which Banner Height Should I Choose?", a: "Short keeps links near the top of the screen; tall gives the image more presence. Medium is a sensible middle ground when you are unsure." },
      { q: "Can I Change The Cover Photo Later?", a: "Yes. Replace it whenever your focus changes, such as a new season, product or tour, and reframe it with drag and zoom." },
      { q: "Do I Need To Switch The Banner On Separately?", a: "No. Adding a cover photo turns on the cover banner automatically." },
      { q: "Can I Change The Size Of My Profile Photo?", a: "Yes. Photo size is adjustable, which helps balance the profile photo against the cover image." },
      { q: "Which Header Layout Suits A Business?", a: "A left-aligned header reads more like a document, which many businesses prefer. Check it in both previews before publishing." },
    ],
    related: ["profiles/profile-design-and-templates", "profiles/event-profile-pages", "guides/create-a-profile-page", "platform/profiles"],
    status: "verified",
  },
  {
    slug: "profiles/profile-analytics",
    category: "additional",
    template: "topic",
    title: "Profile Analytics",
    seoTitle: "Profile Page Analytics: Visits, Taps And Clicks",
    description:
      "Understand PRL.gg profile analytics: visits, unique visitors, clicks per link and icon, countries, devices, browsers and the KPI strip across profiles.",
    eyebrow: "Analytics",
    intro:
      "A profile page is only as good as what visitors do on it. PRL.gg profile analytics show who arrived, what they tapped and where they came from.",
    audience: "Profile owners who want to improve their page with evidence",
    intent: "informational",
    capabilities: ["profiles", "analytics"],
    sections: [
      {
        heading: "The Headline Figures",
        body: [
          "A KPI strip above your profiles shows visits, unique visitors, clicks from pages with click-through, and the most visited profile, for today, 7, 30 or 90 days. Each profile card shows its own clicks, and the top strip names the link pressed most across your pages.",
        ],
      },
      {
        heading: "Clicks Per Link",
        body: [
          "The Clicks per link table lists every link, social icon and block with its unique visitors, share of page clicks, people in all and when it was last clicked. A Type column separates links from icons and blocks.",
          "Click any row to see its own clicks and visitors by day, with countries, devices and browsers. For short links, you can view activity from your page alone or from everywhere the link is used.",
        ],
        bullets: [
          "Unique visitors per item",
          "Share of page clicks",
          "Last clicked or tapped",
          "Daily detail with countries, devices and browsers",
        ],
      },
      {
        heading: "Page Clicks And Total Clicks",
        body: [
          "On the Content tab, each link shows its clicks from the page beside its clicks in all. That distinction matters when a short link appears in several places: you can see how much the profile contributes compared with, say, a newsletter or a printed code.",
        ],
      },
      {
        heading: "Live And Accurate",
        body: [
          "Profile analytics update on their own as clicks arrive, without refreshing. As with all PRL.gg counting, a link opened once is counted once, so browser prefetching does not inflate the numbers.",
        ],
      },
      {
        heading: "Using The Data Well",
        body: [
          "Look at share of page clicks first. If one link takes most of the attention, move it to the top and consider whether the others earn their place. If an icon is rarely tapped, ask whether the account is worth promoting. Compare devices to make sure the destinations behind popular links work well on phones.",
          "Review monthly rather than daily for small pages, where a handful of visits can make the numbers jump around.",
          "Countries can shape content as well as layout. If a meaningful share of visitors comes from a market you had not targeted, a link aimed at them, such as local stockists or a translated page, may be worth adding.",
          "Finally, compare the page with your wider link activity. When a short link performs well everywhere except your profile, its position or wording on the page may be the issue rather than the content behind it. Small experiments, such as moving it higher or adding a thumbnail, then reviewing after a few weeks, turn analytics into steady improvement.",
        ],
      },
      {
        heading: "Worked Example: A Monthly Review",
        body: [
          "Example: a bookshop reviews its profile at the start of each month. The KPI strip shows visits and unique visitors for the past 30 days, and the Clicks per link table shows the events listing taking the largest share of page clicks, with the online shop second. The Google Maps icon was last tapped two days ago.",
          "The shop moves the events listing to the top, opens View details on the shop link to see which countries its clicks come from, and notices a share of visitors from abroad. It adds a link explaining international delivery and checks the effect at the next review.",
        ],
        note: "An illustrative scenario, not a real business.",
      },
      {
        heading: "What Each Figure Is Good For",
        body: [
          "Each figure answers a different question, so read them together rather than chasing a single number.",
        ],
        bullets: [
          "Visits: whether the page is being found at all",
          "Unique visitors: how many different people arrived",
          "Share of page clicks: which items deserve the top positions",
          "Last clicked: which items have gone quiet",
          "Page clicks against clicks in all: how much the profile contributes to a short link",
        ],
      },
    ],
    faqs: [
      { q: "Are Social Icon Taps Counted?", a: "Yes. Taps on social icons and blocks are recorded individually." },
      { q: "Can I See Where Visitors Are?", a: "Yes. Countries, devices and browsers are available for the page and for each item." },
      { q: "What Periods Does The KPI Strip Cover?", a: "Today, 7, 30 or 90 days." },
      { q: "Do I Need To Refresh To See New Clicks?", a: "No. Profile analytics update on their own." },
      { q: "Can I See A Short Link's Clicks From My Page Only?", a: "Yes. For short links, you can view activity from your page alone or from everywhere the link is used." },
      { q: "How Do I Find My Best-Performing Profile?", a: "The KPI strip names the most visited profile, and the top strip names the link pressed most across your pages." },
      { q: "How Often Should I Review Profile Analytics?", a: "For small pages, monthly is usually enough, because a handful of visits can make daily figures jump around. Busier pages may justify a weekly look." },
      { q: "Does Prefetching Inflate Profile Numbers?", a: "No. A link opened once is counted once, so browser prefetching or a restored sleeping tab does not add extra clicks." },
      { q: "Where Do I See A Link's Page Clicks Beside Its Total Clicks?", a: "On the Content tab, each link shows its clicks from the page beside its clicks in all." },
      { q: "Can I See Analytics For A Single Icon Or Block?", a: "Yes. View details opens for icons and blocks as well as links, with taps by day, countries, devices and browsers." },
    ],
    related: ["product/link-analytics", "profiles/social-icons-and-blocks", "analytics/unique-visitors", "platform/profiles"],
    status: "verified",
  },
  {
    slug: "compare/url-shortener-vs-link-management-platform",
    category: "additional",
    template: "compare",
    title: "URL Shortener Vs Link Management Platform",
    seoTitle: "URL Shortener Or Link Management Platform?",
    description:
      "A neutral look at the difference between a basic URL shortener and a link management platform, and how to decide which category your work needs.",
    eyebrow: "Comparison",
    intro:
      "Both categories make long links short. The difference lies in what happens afterwards: who can change the link, what it measures and how it is organised over time.",
    audience: "Teams deciding what kind of link tool they need",
    intent: "commercial",
    capabilities: ["shortening", "destination-edit", "analytics", "utm", "campaigns", "team", "password", "expiry"],
    sections: [
      {
        heading: "What A Basic Shortener Does",
        body: [
          "A basic URL shortener takes a long address and returns a short one. That is genuinely useful: shorter links fit in messages, look tidier and are easier to type. For a one-off link that nobody will measure or revisit, it may be all you need.",
          "Where basic shorteners vary is in what they offer beyond that first step. Some provide simple click counts; many offer little control once the link is created.",
        ],
      },
      {
        heading: "What A Link Management Platform Adds",
        body: [
          "A link management platform treats each link as something to look after over its whole life. In PRL.gg's case, that means the capabilities below, all applied to the same short link.",
        ],
        bullets: [
          "Editable destinations, so shared links and printed codes stay valid",
          "Analytics on clicks, unique visitors, sources, devices and countries",
          "UTM tagging with a shared library of sources",
          "Campaigns that read many links as one number",
          "Protections such as passwords, expiry dates and click limits",
          "Team roles, link history and activity logs",
        ],
      },
      {
        heading: "Side By Side",
        body: [
          "The points below describe the two categories in general, not any particular product. Each pairs the typical basic approach with the platform approach.",
        ],
        bullets: [
          "Purpose: shorten once, versus manage a link for its lifetime",
          "After sharing: usually fixed, versus editable and controllable",
          "Measurement: basic or none, versus detailed and comparable",
          "Organisation: a flat list, versus campaigns, sources and search",
          "Teams: individual use, versus roles and records",
        ],
      },
      {
        heading: "How To Decide",
        body: [
          "Ask three questions. Will anyone need to know how this link performed? Might the destination change after it is shared, particularly in print? Will more than one person create or edit links? If the answer to any of these is yes, a platform will save you effort and protect you from broken links.",
          "If you only ever shorten the occasional link for your own use, a basic shortener may suffice. Many teams start there and move up once links begin to matter to their reporting.",
          "Consider the cost of switching later, too. Links already printed or widely shared cannot be moved to a new tool, so starting on a platform when you expect growth avoids being tied to addresses you cannot change.",
        ],
      },
      {
        heading: "Worked Examples",
        body: [
          "Example one: a freelancer shortens a long document address to send once in an email. Nobody will measure it and it will not outlive the week. A basic shortener does the job.",
          "Example two: a retailer prints a short link and its QR code on a large catalogue run, shares variations of the same link on three social networks and in a newsletter, and expects the offer page to change twice before the season ends. Here a platform matters: the destination can be edited without reprinting, each channel can report separately, and the link can be given an expiry date when the season closes.",
        ],
        note: "Illustrative scenarios, not customer stories.",
      },
      {
        heading: "What To Measure When Deciding",
        body: [
          "If you are unsure which category fits, look at how your links are used today rather than how you hope they will be used.",
        ],
        bullets: [
          "How many links you create each month",
          "How many of those you later need to change",
          "Whether anyone asks how a link performed",
          "How many people in your team create links",
          "Whether links appear in print or other places you cannot edit",
        ],
      },
    ],
    faqs: [
      { q: "Is A Link Management Platform Harder To Use?", a: "Not necessarily. In PRL.gg, the optional steps can be skipped, so a simple link takes the same effort as with a basic shortener." },
      { q: "Do I Need A Platform For A Single Link?", a: "Not always. The value grows when links are measured, edited or shared by a team." },
      { q: "Can I Change A Destination With A Basic Shortener?", a: "It depends on the tool. Editable destinations are a defining feature of link management platforms such as PRL.gg." },
      { q: "Does This Page Compare Named Products?", a: "No. It describes the two categories in general terms." },
      { q: "Can I Start Simple And Grow Into The Platform Features?", a: "Yes. In PRL.gg a link can be as simple as a destination and a slug, and tracking, protection and campaigns are there for later links as your needs grow." },
      { q: "Does PRL.gg Offer An API?", a: "Not today. PRL.gg is designed with future API integrations in mind, but no public API is currently available." },
      { q: "Is A Platform Worthwhile For Printed Material Alone?", a: "Often, yes. Editable destinations mean a printed link or QR code can be repointed instead of reprinted." },
      { q: "Can A Platform Stop A Link That Is Being Misused?", a: "In PRL.gg, yes. Any link can be switched off instantly, and protections such as passwords, expiry dates, click limits and country rules narrow access in advance." },
      { q: "What Makes A PRL.gg Link Branded?", a: "A readable slug on the PRL.gg domain, such as PRL.gg/summer, that people can recognise before they tap." },
      { q: "What Does A Team Gain From A Platform?", a: "Shared and personal views of links, roles, per-person activity and a History for every link, so several people can work without overwriting each other unnoticed." },
    ],
    related: ["compare/traditional-url-shortener", "resources/what-is-link-management", "url-shortening/choosing-a-url-shortener", "platform/link-control-layer"],
    status: "verified",
  },
  {
    slug: "compare/static-qr-generator-vs-prl-qr",
    category: "additional",
    template: "compare",
    title: "Static QR Generator Vs Prl QR",
    seoTitle: "Static QR Generators Compared With Managed QR Codes",
    description:
      "Why a QR code tied to a managed short link differs from a one-off static QR image: editable destinations, scan analytics and no reprinting.",
    eyebrow: "Comparison",
    intro:
      "A QR code is only a picture of an address. What matters is which address it holds and whether you can change what happens when someone scans it.",
    audience: "Marketers and businesses putting QR codes on print",
    intent: "commercial",
    capabilities: ["qr", "destination-edit", "analytics", "shortening", "expiry", "password"],
    sections: [
      {
        heading: "How A Static Generator Works",
        body: [
          "A static QR generator encodes the full destination address directly into the image. Scan it and your phone goes straight to that address. The approach is simple and needs no account, which makes it fine for a code that will never change and never need measuring.",
          "The limitation is permanence. If the page moves, the code points to the old address for as long as it exists on paper, packaging or signage.",
        ],
      },
      {
        heading: "How A PRL.gg QR Code Works",
        body: [
          "Every PRL.gg short link comes with its own QR code, and that code encodes the short link rather than the final destination. When someone scans it, PRL.gg applies the link's rules and redirects them.",
          "Because the short link sits in the middle, you can change the destination later and every printed code follows. Scans appear in analytics like any other source.",
        ],
      },
      {
        heading: "Side By Side",
        body: [
          "This comparison describes the general static approach, not any specific product.",
        ],
        bullets: [
          "Changing the destination: reprint required, versus edit the link",
          "Measuring scans: usually not possible, versus scans in analytics",
          "Ending access: not possible, versus expiry, disable or password",
          "Design: varies, versus scan-tested designs in PNG, SVG or a branded frame",
          "Management: separate images, versus codes tied to links in one list",
        ],
      },
      {
        heading: "When Static Is Still Fine",
        body: [
          "A static code can be sensible for something permanent and unmeasured, such as a Wi-Fi network on a private office wall. For anything printed in volume, used in marketing or expected to outlive its destination, a managed code is the safer choice.",
        ],
      },
      {
        heading: "Practical Advantages In Print",
        body: [
          "Managed codes encode a short address, which typically produces a less dense pattern than a long URL with tracking tags. Simpler patterns are generally easier to scan at small sizes. PRL.gg also scan-tests its designs before offering them, and lets you set QR colours.",
          "Managed codes also keep your print inventory useful for longer. A brochure printed in spring can point to a summer page in June and an autumn page in September, and every scan is credited to the brochure in analytics. With static codes, each change of plan means either reprinting or accepting that some readers will land on the wrong page.",
          "If you have a code that must stop working, perhaps because an offer has been withdrawn, a managed code can be disabled or given an expiry date. A static code cannot be recalled once printed.",
        ],
      },
      {
        heading: "Worked Example: A Restaurant Table Card",
        body: [
          "Example: a restaurant prints QR codes on its table cards so diners can open the menu. With a static code, the address of this season's menu file is fixed into the image; when the menu changes and the file moves, every card points to a page that no longer exists. With a PRL.gg code, the card holds a short link, and the restaurant edits its destination when the new menu goes online.",
          "The managed code also shows how often the cards are scanned, by day and by device, which helps the restaurant judge whether diners use the printed menu or the digital one.",
        ],
        note: "An illustrative scenario, not a customer story.",
      },
      {
        heading: "What To Measure Once Codes Are Printed",
        body: [
          "The value of a managed code grows when you read its analytics. These are the figures most worth watching.",
        ],
        bullets: [
          "Scans over time, to see when printed material is actually used",
          "Devices, to confirm the destination suits phones",
          "Countries, for material that travels, such as packaging",
          "Links with no clicks yet, which may point to codes that were never displayed",
        ],
      },
    ],
    faqs: [
      { q: "Can I Change Where A PRL.gg QR Code Goes After Printing?", a: "Yes. Change the short link's destination and the code follows." },
      { q: "Are Scans Counted?", a: "Yes. QR scans show up in analytics like any other source." },
      { q: "Which File Formats Are Available?", a: "The reference site shows PNG, SVG and a branded frame." },
      { q: "Does This Compare Named QR Tools?", a: "No. It describes static generators as a general category." },
      { q: "Do I Need An Account To Make A PRL.gg QR Code?", a: "Yes. Every PRL.gg QR code belongs to a short link in your workspace, which is what makes it editable and measurable." },
      { q: "Can I Change The Colours Of A Managed Code?", a: "Yes. QR colours can be set, and designs are scan-tested before they are offered." },
      { q: "Can I Stop A Printed Managed Code From Working?", a: "Yes. Disable its short link, or give it an expiry date or click limit. A static code cannot be recalled once printed." },
      { q: "Which Format Should I Use For Print?", a: "SVG scales cleanly for print work; PNG suits documents, slides and screens. A branded frame helps a code stand out." },
      { q: "Do Bulk-Created Links Come With QR Codes?", a: "Yes. Bulk upload can generate QR codes alongside links, slugs, campaigns and UTM sets, which suits large print runs." },
      { q: "Can I See Which Links Already Have A QR Code?", a: "Yes. The Links list can be filtered by whether a link's QR code has been made." },
    ],
    related: ["qr-codes/dynamic-vs-static-qr-codes", "product/qr-code-generator", "qr-codes/editable-qr-destinations", "resources/qr-print-checklist"],
    status: "verified",
  },
  {
    slug: "compare/utm-spreadsheets-vs-utm-library",
    category: "additional",
    template: "compare",
    title: "UTM Spreadsheets Vs UTM Library",
    seoTitle: "UTM Spreadsheets Compared With An In-Product Library",
    description:
      "Compare managing UTM tags in a shared spreadsheet with keeping them in PRL.gg's UTM library, with saved places, imports and a source check.",
    eyebrow: "Comparison",
    intro:
      "Many teams keep their UTM conventions in a spreadsheet. It works until it does not. Here is how a spreadsheet compares with a library built into the tool where links are made.",
    audience: "Marketing teams standardising campaign tagging",
    intent: "commercial",
    capabilities: ["utm", "crediting", "create-link-steps", "bulk"],
    sections: [
      {
        heading: "Why Spreadsheets Are Popular",
        body: [
          "A spreadsheet is free, familiar and flexible. A shared sheet listing approved sources, mediums and campaign names is a reasonable first step towards consistent tagging, and plenty of teams run on one for years.",
        ],
      },
      {
        heading: "Where Spreadsheets Strain",
        body: [
          "The weakness is distance. The sheet lives in one place and links are built in another, so people copy, paste and occasionally improvise. One person types Instagram, another ig; a medium is left blank; an old campaign name is reused. Each slip splits your reporting.",
          "Spreadsheets also cannot warn you. Nothing stops a link tagged as WhatsApp from being shared on Facebook.",
        ],
      },
      {
        heading: "What PRL.gg's UTM Library Offers",
        body: [
          "In PRL.gg, saved places keep each source's usual medium, spots and terms, and appear right in the UTM Tracking step of Create link. The library can be edited in a table and imported from an Excel or CSV template, so an existing spreadsheet becomes the starting point rather than wasted work.",
        ],
        bullets: [
          "Saved places with their usual medium, spots and terms",
          "Edit in a table; import from Excel or CSV",
          "Import preview shows new, updated or unchanged places",
          "Referrers and Affiliates tabs for crediting",
          "A source check that warns about mismatched tags before saving",
        ],
      },
      {
        heading: "Side By Side",
        body: [
          "This is a general comparison of the two approaches.",
        ],
        bullets: [
          "Where tags are chosen: a separate document, versus inside link creation",
          "Consistency: depends on discipline, versus picked from saved places",
          "Error checks: none, versus source check warnings with one-click fixes",
          "Updating: manual edits, versus imports that add without removing",
        ],
      },
      {
        heading: "Moving Across",
        body: [
          "You do not have to abandon your spreadsheet. Importing it into the library brings your places in, and bulk import of saved places updates what you already have: new spots and terms are added, a missing medium is filled in, and nothing is removed. The spreadsheet can then serve as an archive while the library becomes the working reference.",
          "The import preview shows what will happen to every place before anything changes, and it combines lines that name the same place, so a messy sheet with duplicates comes in cleanly.",
        ],
      },
      {
        heading: "Worked Example: Tidying A Split Channel",
        body: [
          "Example: a marketing team discovers that its reports list Instagram, instagram and ig as three separate sources, because three colleagues read the spreadsheet differently. It agrees one spelling, imports its sheet into the UTM library, and from then on everyone picks the source from saved places on the UTM Tracking step.",
          "A month later, a colleague pastes a URL tagged utm_source=whatsapp but chooses Facebook as the source. The source check warns before the link is saved and offers a one-click fix, so the mistake never reaches the report.",
        ],
        note: "An illustrative scenario, not a customer story.",
      },
      {
        heading: "How To Decide And What To Measure",
        body: [
          "A spreadsheet may still suit a single person creating a few links a month. Once several people tag links, or reports start to show one channel under different names, a shared library inside link creation saves real time.",
        ],
        bullets: [
          "Count source names in your reports that mean the same channel",
          "Note how often source check warnings appear after switching",
          "Watch source mismatch issues on the Issues page",
          "Check whether new colleagues tag links consistently from their first week",
        ],
      },
    ],
    faqs: [
      { q: "Can I Import My Existing UTM Spreadsheet?", a: "Yes. Saved places can be imported from an Excel or CSV template." },
      { q: "Will An Import Overwrite My Places?", a: "No. It adds new spots and terms and fills in a missing medium, without removing anything." },
      { q: "What Is The Source Check?", a: "A warning before saving when the chosen Source does not match the URL, with one-click fixes or Keep as it is." },
      { q: "Does This Compare Named Tools?", a: "No. It contrasts the spreadsheet approach with an in-product library in general terms." },
      { q: "Can The Library Include Referrers And Affiliates?", a: "Yes. The UTM library has Referrers and Affiliates tabs, where people can be added individually or imported in bulk." },
      { q: "Can Saved Places Be Used When Creating Many Links At Once?", a: "Yes. When creating several links, you can pick saved places, add custom places or import them from a file." },
      { q: "Should I Keep The Spreadsheet After Importing?", a: "It can serve as an archive, but treating the library as the working reference avoids two lists drifting apart." },
      { q: "What Happens If My Sheet Has Duplicate Rows For One Place?", a: "The import preview combines lines that name the same place, and shows whether each place is new, updated or unchanged before anything is saved." },
      { q: "Can I Edit Saved Places After Importing?", a: "Yes. The library can be edited in a table, so spellings, mediums, spots and terms can be corrected at any time." },
      { q: "Does The Source Check Work In Bulk Uploads Too?", a: "Yes. Rows whose Source does not match their URL are created as warnings, and Download Errors & Warnings lists them for review." },
    ],
    related: ["utm/utm-library", "resources/utm-naming-template", "bulk/importing-utm-places", "utm/utm-naming-conventions"],
    status: "verified",
  },
];

export default pages;
