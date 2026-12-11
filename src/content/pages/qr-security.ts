import type { PageEntry } from "../types";

const pages: PageEntry[] = [
  // ───────────────────────────── QR CODES ─────────────────────────────
  {
    slug: "product/qr-code-generator",
    category: "qr-codes",
    template: "feature",
    title: "QR Code Generator",
    seoTitle: "QR Code Generator For Every Short Link",
    description: "Every PRL.gg short link comes with a download-ready QR code in PNG, SVG or a branded frame, with scan tracking and a destination you can change later.",
    eyebrow: "QR Codes",
    intro: "Every short link you create on PRL.gg arrives with its own QR code, ready to download. Because the code carries the short link rather than the final address, it stays useful long after it has been printed.",
    audience: "Marketers, event teams, retailers and anyone who puts links on paper, packaging or screens.",
    intent: "commercial",
    capabilities: ["qr", "shortening", "destination-edit", "analytics"],
    demo: "qr",
    sections: [
      {
        heading: "A QR Code Is Part Of Every Link",
        body: [
          "There is no separate QR tool to open and no second record to keep in step. When PRL.gg creates a short link, it also prepares a QR code for it, so the printable version and the shareable version are always the same link.",
          "That matters most when a campaign spans channels. The address in an email, the code on a poster and the link in a social bio can each be their own short link pointing at one destination, and each reports on its own.",
        ],
        bullets: [
          "Download as PNG for documents, slides and quick sharing",
          "Download as SVG for print work that needs to scale cleanly",
          "Download with a branded frame that carries a short call to action",
          "Set the QR colours to suit your design",
        ],
      },
      {
        heading: "Designs That Are Checked Before You See Them",
        body: [
          "PRL.gg scan-tests each QR design before offering it. Designs appear one by one as each passes its test, so you can start choosing straight away rather than waiting for every option to load.",
          "Scan-testing reduces the risk of a design that looks right on screen but fails on a phone. It is still sensible to try the final printed piece with a couple of devices before a large run.",
        ],
      },
      {
        heading: "Print Once, Update The Destination Later",
        body: [
          "The QR code encodes the PRL.gg short link. When the page behind it changes, you edit the link's destination in the dashboard and every printed copy follows. Flyers, packaging and signage do not need to be reprinted because a URL moved.",
          "The same applies to protections. If a promotion ends, you can set the link to expire or disable it, and the code stops leading to the old offer.",
        ],
        note: "The preview on this page is a frontend demonstration of how a QR code is generated. Codes you intend to print should be created in your PRL.gg account.",
      },
      {
        heading: "Scans You Can Measure",
        body: [
          "QR scans appear in analytics like any other source, alongside clicks, unique visitors, devices, browsers and countries. Giving the QR version its own slug, such as an example like PRL.gg/summer-qr, lets you compare print against digital channels in one campaign view.",
        ],
      },
      {
        heading: "From Link To Printed Code In Five Steps",
        body: ["The QR code is produced as part of ordinary link creation, so the route to a printable file is short."],
        steps: [
          { title: "Create The Link", body: "Paste the destination, choose a readable slug and use Test destination to confirm the page loads and shows the expected name." },
          { title: "Add Tracking And Protection If Needed", body: "The UTM Tracking, Security and Scheduling steps let you tag the link, add a password or set an expiry before it goes anywhere." },
          { title: "Pick A Design", body: "Scan-tested designs appear as each one passes, with colours you can adjust to suit the material." },
          { title: "Download The Right File", body: "Choose PNG for screens, SVG for print, or the branded frame where the code needs its own label." },
          { title: "Proof It In Place", body: "Scan a printed sample where it will really be used and check that the visit appears in analytics." },
        ],
      },
      {
        heading: "Common Mistakes The Generator Helps You Avoid",
        body: [
          "The most expensive QR error is printing a code that encodes a long final address, then discovering the page has moved. Because PRL.gg codes carry the short link, that particular mistake can be corrected from the dashboard rather than at the printer.",
          "A second frequent error is using one code everywhere and then being unable to say which placement worked. Creating a separate slug per poster, leaflet or pack keeps each one measurable. A third is forgetting what happens after the campaign: decide whether the link should expire, be disabled or point at an evergreen page, and set that up while the details are fresh.",
        ],
        bullets: [
          "Check which links already have a code by filtering the Links list by QR code",
          "Use the History on each link to see who changed a destination and what it was before",
          "Read the click timeline after launch to confirm scans are arriving as expected",
        ],
      },
    ],
    faqs: [
      { q: "Can I Create QR Codes For Many Links At Once?", a: "Yes. Bulk upload creates short links, slugs, campaigns, UTM sets and QR codes from a CSV or Excel file in one pass, which suits large print or packaging projects where every item needs its own code." },
      { q: "Do I Need To Create The QR Code Separately?", a: "No. Every short link created on PRL.gg comes with an instant QR code that you can download whenever you need it." },
      { q: "Which File Formats Can I Download?", a: "PNG, SVG and a branded frame version. PNG suits screens and office documents, while SVG is better for print work that needs to be resized." },
      { q: "Can I Change Where A Printed QR Code Leads?", a: "Yes. The code holds the short link, so updating the link's destination changes where every existing copy goes without reprinting." },
      { q: "Can I Try It Without An Account?", a: "You can try the preview on this page, which is a frontend demonstration. To create and download real codes, sign up at https://prl.gg/signup." },
    ],
    related: ["qr-codes/dynamic-vs-static-qr-codes", "qr-codes/png-vs-svg", "qr-codes/branded-qr-frames", "qr-codes/editable-qr-destinations", "qr-codes/qr-scan-testing"],
    status: "verified",
  },
  {
    slug: "qr-codes/how-qr-codes-work",
    category: "qr-codes",
    template: "resource",
    title: "How QR Codes Work",
    seoTitle: "How QR Codes Work: What A Code Actually Holds",
    description: "A plain explanation of what a QR code stores, how a phone reads it, and why encoding a short link rather than a long URL makes the code easier to manage.",
    eyebrow: "QR Basics",
    intro: "A QR code is a compact way of writing a small piece of text so that a camera can read it quickly. For marketing, that text is nearly always a web address, and what that address is decides how flexible the code will be.",
    audience: "Anyone new to QR codes who wants to understand what they are printing before they print it.",
    intent: "informational",
    capabilities: ["qr", "shortening", "destination-edit"],
    sections: [
      {
        heading: "A Pattern That Stores Text",
        body: [
          "In general terms, a QR code is a grid of dark and light squares. The three larger squares in the corners help a camera find the code and work out its angle, and the remaining pattern holds the data itself, along with some redundancy so that a slightly damaged code can still be read.",
          "The code does not contain a web page, an image or any tracking of its own. It contains characters. When a phone reads those characters and recognises them as a URL, it offers to open the address.",
        ],
      },
      {
        heading: "What Happens When Someone Scans",
        body: ["The sequence is the same on most modern phones, whichever camera app is used."],
        steps: [
          { title: "The Camera Finds The Code", body: "The corner markers let the phone locate and straighten the pattern, even at an angle." },
          { title: "The Pattern Is Decoded", body: "The phone turns the squares back into the original text." },
          { title: "The Phone Offers The Link", body: "If the text is a URL, the person is shown the address and can choose to open it." },
          { title: "The Browser Follows The Address", body: "From here, it behaves exactly like tapping a link in a message." },
        ],
      },
      {
        heading: "Why The Encoded Address Matters",
        body: [
          "Because the code holds fixed text, whatever address you encode is permanent once printed. A long address with many parameters also produces a denser pattern, which can be harder to scan at small sizes.",
          "PRL.gg codes encode the short link rather than the final destination. The short link is brief, and it can be pointed somewhere new later. That is what turns a printed square into something you can still manage after it has left the printer.",
        ],
      },
      {
        heading: "Where Measurement Comes From",
        body: [
          "A plain QR code cannot report how often it was scanned, because the pattern itself does nothing. Measurement happens at the address it opens. When the address is a PRL.gg short link, each scan arrives as a visit to that link and appears in analytics with its device, browser and country.",
        ],
      },
      {
        heading: "Common Misunderstandings",
        body: [
          "Because QR codes are everywhere, a few assumptions travel with them that are worth correcting before you plan a campaign around one.",
        ],
        bullets: [
          "A code does not expire on its own; the pattern is permanent, and only the address behind it can stop working",
          "A code is not tied to a particular app; any modern phone camera or scanning app reads the same pattern",
          "A code does not know who scanned it; what is recorded depends on the link it opens",
          "Two codes that look different can hold the same text, because styling and colour change the appearance, not the content",
          "A code that scans is not the same as a code that works; the destination still has to load well on a phone",
        ],
      },
      {
        heading: "A Worked Example",
        body: [
          "Imagine an illustrative bakery printing a leaflet for a new loyalty scheme. Option one encodes the full sign-up address, including several tracking parameters. The pattern is dense, it cannot be changed after printing, and nothing records how many people scanned.",
          "Option two encodes a short link such as an example like PRL.gg/loaf-leaflet. The pattern is simpler, scans arrive in analytics with device, browser and country, and if the sign-up page moves next spring the bakery edits the destination instead of reprinting. The same leaflet could carry a second slug for the window poster, so the two placements report separately while leading to one page.",
          "Nothing about the paper, ink or design differs between the two options. The only change is the text inside the pattern, and that single decision determines how much control remains once the leaflets are handed out.",
        ],
      },
    ],
    faqs: [
      { q: "Can A Damaged QR Code Still Be Read?", a: "In general, QR codes include some redundancy, so a lightly scuffed or partly marked code can often still be read. Heavy damage, folds or missing corners can stop it working, which is why placement and protection on the material matter." },
      { q: "Do I Need A Special App To Scan A QR Code?", a: "Most modern phones read QR codes with the built-in camera. Dedicated scanning apps also exist, and they read the same patterns, so a code made in PRL.gg does not depend on any particular app." },
      { q: "Does A QR Code Store The Web Page Itself?", a: "No. It stores text, usually a URL. The page lives on a server and is loaded when the phone opens that address." },
      { q: "Why Do Some QR Codes Look Denser Than Others?", a: "More characters require more squares. Encoding a short link instead of a long tracked URL generally keeps the pattern simpler." },
      { q: "Can A QR Code Count Its Own Scans?", a: "Not by itself. Counting happens where the code leads. A PRL.gg short link records each visit, so scans show up in your link analytics." },
      { q: "What Does A PRL.gg QR Code Contain?", a: "It contains the short link for that destination, which is why the destination can be changed later without changing the code." },
    ],
    related: ["qr-codes/dynamic-vs-static-qr-codes", "product/qr-code-generator", "qr-codes/qr-code-best-practices", "qr-codes/editable-qr-destinations"],
    status: "verified",
  },
  {
    slug: "qr-codes/dynamic-vs-static-qr-codes",
    category: "qr-codes",
    template: "resource",
    title: "Dynamic Vs Static QR Codes",
    seoTitle: "Dynamic Vs Static QR Codes Explained",
    description: "Static QR codes point at one fixed address forever. Codes that carry a short link can be redirected later. Here is how the two approaches compare in practice.",
    eyebrow: "QR Basics",
    intro: "People often describe QR codes as either static or dynamic. The difference is not in the printed pattern but in what the pattern points to, and that one choice decides whether you can ever change your mind.",
    audience: "Teams choosing how to create QR codes for print, packaging or signage.",
    intent: "informational",
    capabilities: ["qr", "destination-edit", "analytics", "expiry", "disable"],
    sections: [
      {
        heading: "Static: The Destination Is Written Into The Code",
        body: [
          "A static code encodes the final web address directly. Scanning it goes straight to that page, with nothing in between. It is simple, and for a permanent address such as a homepage it can be perfectly adequate.",
          "The drawback is that it cannot be corrected. If the page moves, the campaign ends or the address contained a typing error, every printed copy keeps pointing at the old address until it is replaced.",
        ],
      },
      {
        heading: "Dynamic: The Code Points At A Link You Control",
        body: [
          "A so-called dynamic code encodes an intermediate link, and that link forwards the visitor to the real destination. The pattern never changes, but where it ends up can.",
          "This is how PRL.gg QR codes work. Each code carries a PRL.gg short link, so editing the link's destination in the dashboard updates every code already in circulation.",
        ],
      },
      {
        heading: "Side By Side",
        body: ["The practical differences tend to show up months after printing rather than on day one."],
        bullets: [
          "Changing the destination: not possible with static; a dashboard edit with a short link",
          "Measuring scans: not available from a static code alone; scans appear in PRL.gg analytics as a source",
          "Ending access: a static code works as long as the page exists; a short link can expire, hit a click limit or be disabled",
          "Pattern density: long static URLs make busier codes; a short link keeps the content brief",
        ],
      },
      {
        heading: "When Static Is Still Fine",
        body: [
          "If the address will never change and you have no need to measure scans, a static code is a reasonable choice. For anything tied to a campaign, a product version, a season or an event, the ability to redirect usually pays for itself the first time plans change.",
        ],
        note: "The redirect only works while the short link exists. Keep links that sit behind printed codes active, or point them at a sensible fallback page once a campaign ends.",
      },
      {
        heading: "A Decision Guide",
        body: ["Ask these questions before choosing how a code will be made. If you answer yes to any of them, a code carrying a short link is the safer option."],
        bullets: [
          "Could the page behind the code move, be renamed or be replaced within the life of the print?",
          "Will the material stay in circulation after the campaign or offer ends?",
          "Do you need to know how many people scanned, when and on which devices?",
          "Will the same design appear in several places that you would like to compare?",
          "Might you need to stop the code leading anywhere at short notice?",
        ],
      },
      {
        heading: "Worked Example: A Product Insert",
        body: [
          "Consider an illustrative kitchenware brand printing an insert that links to a recipe collection. With a static code, a later website redesign would leave every insert in every box pointing at a missing page, and the only remedy would be a new print run for future stock.",
          "With a code carrying a short link, the brand edits the destination to the new recipe page on the day of the redesign. Scans before and after the change remain on the same link in analytics, and the link's History records who made the edit and what the previous address was. If the range is withdrawn, the link can point at a support page or be disabled.",
          "What the brand gives up is a dependency: the short link has to stay in place for as long as the inserts are in use. That is a small trade for the ability to correct course, but it is a real one and worth agreeing with whoever owns the account.",
        ],
      },
    ],
    faqs: [
      { q: "Can I Measure Scans From A Static Code?", a: "Not from the code itself. A static code opens the final address directly, so any measurement would have to come from that website. A code carrying a PRL.gg short link records each scan in link analytics, with clicks, unique visitors, devices, browsers and countries." },
      { q: "Is A Dynamic Code Harder To Scan?", a: "Usually the opposite. A short link contains fewer characters than a long tracked address, which generally keeps the pattern simpler. Physical factors such as size, contrast and lighting still matter, so test the printed piece in place." },
      { q: "Does A Dynamic Code Depend On The Short Link Staying Active?", a: "Yes. The printed pattern leads to the short link, so if the link is disabled or expires, scans stop reaching the destination. Keep links behind long-lived print active, or point them at a suitable fallback page." },
      { q: "Do Dynamic And Static Codes Look Different?", a: "Not in any meaningful way. Both are ordinary QR patterns. The difference is whether the encoded text is the final address or a link you can redirect." },
      { q: "Are PRL.gg QR Codes Dynamic?", a: "Yes, in the sense that they encode a PRL.gg short link. Changing that link's destination changes where the code leads." },
      { q: "Can I Turn A Static Code Into A Dynamic One?", a: "No. A printed static code always contains the address it was made with. You would need to print a new code that carries a short link." },
      { q: "What Happens To The Code If I Disable The Link?", a: "The code still scans, but the link no longer forwards visitors to the destination. You can switch it back on later." },
    ],
    related: ["qr-codes/how-qr-codes-work", "qr-codes/editable-qr-destinations", "product/qr-code-generator", "security/disabling-links"],
    status: "verified",
  },
  {
    slug: "qr-codes/png-vs-svg",
    category: "qr-codes",
    template: "resource",
    title: "PNG Vs SVG",
    seoTitle: "PNG Vs SVG QR Codes: Which Format To Use",
    description: "PRL.gg lets you download QR codes as PNG or SVG. Learn which format suits screens, office documents, large-format print and design software.",
    eyebrow: "File Formats",
    intro: "PRL.gg offers each QR code as a PNG, an SVG or a branded frame. The pattern is identical in each, so the choice comes down to where the file is going and how it will be resized.",
    audience: "Designers, marketers and print buyers preparing QR codes for real-world use.",
    intent: "informational",
    capabilities: ["qr"],
    sections: [
      {
        heading: "PNG: A Fixed Grid Of Pixels",
        body: [
          "A PNG is a raster image. It is made of a set number of pixels, which makes it easy to drop into slides, emails, word processors and web pages. Almost every application accepts it without any fuss.",
          "The limitation is scaling. Enlarge a PNG well beyond its original size and the edges of each square start to soften. For a QR code, soft edges can make scanning less reliable, particularly in poor light.",
        ],
        bullets: [
          "Good for presentations, documents and screens",
          "Good for quick sharing in messages",
          "Less suited to posters or anything printed large",
        ],
      },
      {
        heading: "SVG: Shapes That Scale Cleanly",
        body: [
          "An SVG describes the code as shapes rather than pixels. It can be made as small as a sticker or as large as a banner and the edges stay sharp. Design and layout software generally handles SVG well, which is why it is usually the safer choice for anything going to a printer.",
          "Some office tools and older systems do not accept SVG, in which case a PNG exported at a generous size is the practical fallback.",
        ],
        bullets: [
          "Good for print, packaging and signage",
          "Good for design files that will be resized",
          "Check that the receiving application supports it",
        ],
      },
      {
        heading: "Where The Branded Frame Fits",
        body: [
          "The branded frame download wraps the code with a short call to action, such as an instruction to scan. It suits situations where a bare square might be ignored or misunderstood, such as a window display or a printed handout.",
        ],
      },
      {
        heading: "A Simple Rule Of Thumb",
        body: [
          "If the code will appear on a screen or in a document, PNG is usually enough. If it will be printed, especially at an unknown or large size, ask your designer or printer for SVG. Whichever you choose, the code still carries your short link, so the destination can change later without a new file.",
        ],
      },
      {
        heading: "Matching The Format To The Job",
        body: ["These are typical pairings, offered as general guidance rather than fixed rules."],
        bullets: [
          "Slide decks and internal documents: PNG, placed at a comfortable size on the slide",
          "Email newsletters: PNG, because email software handles raster images most consistently",
          "Leaflets, brochures and menus: SVG supplied to the designer for the layout file",
          "Packaging artwork: SVG, so the code can be sized precisely for each pack",
          "Posters, banners and window graphics: SVG, or the branded frame where the code needs explaining",
          "Websites: PNG is simple; SVG also works where the site supports it",
        ],
      },
      {
        heading: "Common File Mistakes",
        body: [
          "The most frequent problem is a small PNG copied from a screen and stretched for a poster. The result looks acceptable from across a room but can blur at the edges of each square, which is exactly where a camera needs sharp contrast. Requesting the SVG avoids the issue entirely.",
          "Another mistake is recolouring or redrawing a code inside design software after download. Editing the shapes can alter the pattern itself, and recolouring can undo the contrast that the scan-tested design relied on. If the colours need to change, set them in PRL.gg so the design is tested again, then download a fresh file.",
          "Finally, keep track of which file belongs to which link. When several placements each have their own short link, naming files after their slugs saves confusion when the designer is assembling the final artwork.",
        ],
      },
    ],
    faqs: [
      { q: "Why Does My PNG Look Blurry On A Poster?", a: "A PNG has a fixed number of pixels, so stretching it well beyond its original size softens the edges of each square. Download the SVG for large print, or a PNG exported at a size suited to the final output rather than an enlarged screen image." },
      { q: "Which Format Suits An Email Newsletter?", a: "PNG is usually the practical choice, because email software handles raster images more consistently than SVG. Link the image to the same short link as the code, so readers on a desktop can click it while phone users can scan a printed version." },
      { q: "Can I Edit An SVG QR Code In Design Software?", a: "You can place, scale and position it freely. Avoid altering the shapes or colours of the pattern itself, as that can affect scanning. Set colours in PRL.gg instead, where designs are scan-tested before they are offered." },
      { q: "Is The Code Itself Different Between PNG And SVG?", a: "No. Both files contain the same short link. Only the way the image is stored differs." },
      { q: "Which Format Should I Send To A Printer?", a: "SVG is usually preferred for print because it scales without losing sharpness. Confirm with your printer what they accept." },
      { q: "Can I Use SVG In A Slide Deck?", a: "Many presentation tools accept SVG, but not all. If yours does not, a PNG works well at screen sizes." },
      { q: "Do I Need A New File If The Destination Changes?", a: "No. The file encodes the short link, so you update the destination in PRL.gg and keep the same image." },
    ],
    related: ["product/qr-code-generator", "qr-codes/branded-qr-frames", "qr-codes/qr-code-print-size-and-placement", "qr-codes/qr-code-colours"],
    status: "verified",
  },
  {
    slug: "qr-codes/branded-qr-frames",
    category: "qr-codes",
    template: "topic",
    title: "Branded QR Frames",
    seoTitle: "Branded QR Frames With A Call To Action",
    description: "Download PRL.gg QR codes inside a branded frame that tells people what to do. Learn when a frame helps and how to write a call to action worth scanning.",
    eyebrow: "QR Design",
    intro: "A QR code on its own says nothing about why anyone should scan it. A branded frame adds a few words around the code so the purpose is clear before the phone comes out.",
    audience: "Marketers and designers placing QR codes where people need a reason to scan.",
    intent: "commercial",
    capabilities: ["qr", "analytics"],
    sections: [
      {
        heading: "What The Frame Adds",
        body: [
          "PRL.gg offers a branded frame download alongside PNG and SVG. The frame surrounds the code with a short call to action, turning an anonymous square into a labelled instruction.",
          "On a busy poster or shop window, that label does two jobs. It draws the eye to the code, and it reassures people that the code belongs to you and leads somewhere useful.",
        ],
      },
      {
        heading: "Writing A Call To Action That Works",
        body: ["A frame has room for only a few words, so each one should earn its place."],
        bullets: [
          "Say what people get: a menu, a manual, a discount, a booking page",
          "Use a verb: scan, view, book, claim",
          "Keep it short enough to read from a distance",
          "Match the promise to the destination so the page delivers what the frame says",
        ],
        note: "Examples only: 'Scan for the full menu', 'Scan to register', 'Scan for setup guide'. Choose wording that fits your brand and the page behind the link.",
      },
      {
        heading: "When To Use A Frame And When Not To",
        body: [
          "Frames suit public spaces, printed handouts and anywhere the context does not already explain the code. On a page that already says 'scan below for details', a plain PNG or SVG may look cleaner.",
          "If you are unsure, consider giving the framed and unframed versions their own short links pointing at the same destination. Each slug reports separately, so you can see which placement draws more scans.",
        ],
      },
      {
        heading: "Frames And Changing Plans",
        body: [
          "Because the framed code still carries a PRL.gg short link, the destination can be edited later. Keep the call to action general enough that it stays true if the page changes, for example 'Scan for this week's offers' rather than naming one specific deal.",
        ],
      },
      {
        heading: "Worked Example: A Framed Versus A Plain Code",
        body: [
          "Suppose an illustrative bookshop puts two codes in its window for an author evening, both leading to the same booking page. One is the plain SVG with a small line of text printed beneath it by the designer. The other is the branded frame download with the call to action built in.",
          "Each code carries its own short link, perhaps examples like PRL.gg/author-window-plain and PRL.gg/author-window-frame. After a fortnight, the shop compares the two in analytics. Whatever the numbers show, the comparison is about these placements in this window, so the result is a useful hint for next time rather than a universal rule.",
        ],
      },
      {
        heading: "A Checklist Before You Print A Framed Code",
        body: ["Run through these points with whoever is preparing the artwork."],
        bullets: [
          "The call to action names what people will get, in a few plain words",
          "The wording will still be true if the destination is updated later",
          "The destination page loads quickly on a phone and matches the promise",
          "The frame has enough space around it, away from other graphics and edges",
          "A printed proof has been scanned with more than one phone at the real distance",
          "The link has an expiry or a plan for what happens when the campaign ends",
        ],
        note: "The frame helps people decide to scan; it does not replace a good destination. Keep the page behind the code as clear as the words around it.",
      },
    ],
    faqs: [
      { q: "How Long Should The Call To Action Be?", a: "As short as it can be while still saying what people get. Three to five words is a sensible general target for something read at a glance or from a few steps away, such as an instruction to scan for the timetable." },
      { q: "Should The Frame Match My Brand Colours?", a: "It can sit comfortably within your design, but contrast comes first. PRL.gg lets you set QR colours and scan-tests designs before offering them; still proof the framed code on the real material before a large run." },
      { q: "Can Different Placements Use Different Calls To Action?", a: "Yes. Create a short link for each placement and download a framed code for each. Each link reports separately, which also lets you see which wording and location drew more scans." },
      { q: "Is The Branded Frame A Separate Download?", a: "Yes. PRL.gg offers PNG, SVG and a branded frame version of each QR code." },
      { q: "Does The Frame Change How The Code Scans?", a: "The frame sits around the code rather than over it. As with any design, test the final printed piece with a few phones before a large run." },
      { q: "Can I Track Whether The Frame Improves Scans?", a: "You can create two short links to the same destination, use one framed and one plain, and compare them in analytics." },
      { q: "What Should The Call To Action Say?", a: "Something short that tells people what they will get, using a verb such as scan, view or book, and that stays accurate if the destination changes." },
      { q: "Can I Use A Frame On Screens As Well As Print?", a: "Yes. The framed download is an image like any other, so it can appear in slides, emails or on a website as well as on printed material. The short link inside still records each scan." },
    ],
    related: ["product/qr-code-generator", "qr-codes/png-vs-svg", "qr-codes/qr-code-colours", "qr-codes/qr-code-best-practices"],
    status: "verified",
  },
  {
    slug: "qr-codes/qr-code-colours",
    category: "qr-codes",
    template: "topic",
    title: "QR Code Colours",
    seoTitle: "QR Code Colours That Still Scan",
    description: "PRL.gg lets you set QR code colours and scan-tests each design. General guidance on contrast and colour choices that keep codes readable.",
    eyebrow: "QR Design",
    intro: "A QR code does not have to be black and white. PRL.gg lets you set QR colours so a code sits comfortably within your design, while the scan-testing step helps keep it readable.",
    audience: "Designers and brand owners who want QR codes to match their visual identity.",
    intent: "informational",
    capabilities: ["qr"],
    sections: [
      {
        heading: "Colour Is Available, Contrast Is Essential",
        body: [
          "Phones read a QR code by telling dark modules from light ones. Any colour pair can work in principle, but the greater the contrast between the two, the more reliably the code is read in mixed lighting and on older cameras.",
          "PRL.gg lets you set QR colours, and each design is scan-tested before it is offered. That test checks the code itself; it cannot account for the paper, lighting or finish you print on, so the general guidance below still applies.",
        ],
      },
      {
        heading: "General Guidance For Choosing Colours",
        body: ["These are widely followed conventions rather than PRL.gg rules."],
        bullets: [
          "Keep the pattern darker than the background; inverted codes are not read by every scanner",
          "Choose a deep, saturated colour for the pattern and a pale background",
          "Avoid pairs of similar brightness, such as red on green or mid-blue on grey",
          "Be careful with metallic inks and glossy finishes, which can reflect light",
          "Leave a clear margin of background colour around the code",
        ],
      },
      {
        heading: "Colour And Your Saved Settings",
        body: [
          "Earlier versions of the PRL.gg settings had a Branding tab whose purpose was to set QR code colours. That tab has since been removed, but colours saved there still apply. QR colours remain part of how codes are produced.",
        ],
      },
      {
        heading: "Check The Finished Piece",
        body: [
          "Screens and printers render colour differently. A combination that looks strong on a monitor can print lighter or duller than expected. Before committing to a large run, print a proof on the actual material and scan it with a couple of different phones at the distance people will really stand.",
        ],
        note: "If a coloured code proves unreliable in testing, return to a darker pattern on a light background. A plain code that scans is more useful than a branded one that does not.",
      },
      {
        heading: "Worked Examples Of Colour Pairings",
        body: ["These illustrative pairings show how the general guidance plays out. They are not PRL.gg presets."],
        bullets: [
          "Deep navy pattern on off-white card: strong contrast, calm appearance, usually a reliable choice",
          "Dark forest green on pale cream packaging: on-brand for many natural products while keeping the pattern clearly darker",
          "Brand red on white: can work if the red is deep enough; test under warm indoor lighting, which can wash reds out",
          "Light grey pattern on white: looks elegant on screen but often too faint once printed",
          "White pattern on a black poster: inverted, and not read by every scanner, so best avoided",
        ],
      },
      {
        heading: "Choosing Colours Step By Step",
        steps: [
          { title: "Start From The Background", body: "Note the colour of the paper, pack or poster the code will sit on, including any texture or finish." },
          { title: "Pick The Darkest Suitable Brand Colour", body: "Use it for the pattern rather than the lightest or brightest one." },
          { title: "Set The Colours In PRL.gg", body: "Designs are scan-tested before they are offered, so you only choose from codes that have passed." },
          { title: "Proof On The Real Material", body: "Print a sample and scan it under the lighting where it will be used." },
          { title: "Record The Decision", body: "Note the pairing that worked so future placements on the same material can reuse it." },
        ],
        body: ["Colour decisions are easier to get right once than to correct after a large print run."],
      },
    ],
    faqs: [
      { q: "Why Does My Coloured Code Scan On Screen But Not In Print?", a: "Monitors are backlit and tend to show colours brighter and with more contrast than ink on paper. Printing can make a pattern lighter or duller than expected, and finishes can add glare. Proof on the real material and darken the pattern if needed." },
      { q: "Do Colours Affect What Is Recorded In Analytics?", a: "No. Colour changes only the appearance of the code. Every version still carries the same short link, so scans are recorded in the same way whichever colours you choose." },
      { q: "Can I Use A Gradient Or Several Colours In The Pattern?", a: "PRL.gg lets you set QR colours, and every design is scan-tested before it is offered. As general guidance, a single deep colour on a pale background is the most dependable, so treat elaborate effects with caution and test them in print." },
      { q: "Can I Change The Colour Of A PRL.gg QR Code?", a: "Yes. QR colours can be set, and designs are scan-tested before PRL.gg offers them." },
      { q: "Will A Light Pattern On A Dark Background Work?", a: "Inverted codes are not supported by every scanning app. As general guidance, keep the pattern darker than its background." },
      { q: "Does Scan-Testing Guarantee The Printed Code Will Scan?", a: "It checks the design itself. Printing material, ink, finish and lighting can still affect results, so test a proof before a large run." },
      { q: "What Happened To The Branding Settings Tab?", a: "It was removed because it only set QR code colours. Colours you saved there still apply." },
      { q: "Should Every Placement Use The Same Colours?", a: "Not necessarily. Consistent colours help recognition, but a code on a dark poster may need a different pairing from one on white packaging. Contrast in the real setting matters more than strict uniformity." },
    ],
    related: ["qr-codes/qr-scan-testing", "qr-codes/branded-qr-frames", "qr-codes/qr-code-best-practices", "qr-codes/png-vs-svg"],
    status: "verified",
  },
  {
    slug: "qr-codes/qr-scan-testing",
    category: "qr-codes",
    template: "topic",
    title: "QR Scan Testing",
    seoTitle: "Scan-Tested QR Designs In PRL.gg",
    description: "PRL.gg scan-tests every QR design before offering it, showing each one as soon as it passes. Learn what that step does and what testing you should still do.",
    eyebrow: "QR Quality",
    intro: "A QR code that fails to scan is worse than no code at all, because it wastes the attention it attracted. PRL.gg scan-tests each QR design before it offers that design to you.",
    audience: "Anyone who prints QR codes and wants confidence that they will work.",
    intent: "informational",
    capabilities: ["qr"],
    sections: [
      {
        heading: "What Scan-Testing Means Here",
        body: [
          "When PRL.gg prepares the QR designs for a link, it checks that each one can be read before showing it. Designs that pass appear one by one, so the first is usually available almost immediately rather than after every option has been processed.",
          "Recent releases made this step about a third faster while keeping the same checks. The point is simple: the choices in front of you have already been read successfully at least once.",
        ],
      },
      {
        heading: "Why It Is Worth Doing Before Download",
        body: [
          "Colour choices and styling can make a code look attractive while quietly making it harder to read. Catching that at the design stage is far cheaper than discovering it after a print run or a packaging order.",
        ],
        bullets: [
          "Fewer surprises once codes are printed",
          "More freedom to use colour without guessing",
          "Faster choice, because designs appear as soon as each one passes",
        ],
      },
      {
        heading: "What It Cannot Check For You",
        body: [
          "A test on the digital file cannot predict the physical conditions where the code will live. These are general factors worth considering in your own testing.",
        ],
        bullets: [
          "Printed size and the distance people will scan from",
          "Paper texture, lamination, glare and curved surfaces",
          "Lighting at the venue or on the shelf",
          "Whether the code is partly covered by a fold, sticker or display stand",
        ],
      },
      {
        heading: "A Short Final Check",
        body: [
          "Print a proof on the real material, place it where it will be used, and scan it with two or three different phones. Then open the link in PRL.gg analytics to confirm the visits arrived. If anything looks wrong after printing, remember that the destination can still be changed because the code carries a short link.",
        ],
      },
      {
        heading: "Common Reasons A Tested Code Still Fails",
        body: [
          "When a code passes its digital test but struggles in the real world, the cause is nearly always physical. Knowing the usual culprits makes troubleshooting quicker.",
        ],
        bullets: [
          "The file was enlarged from a small PNG and the edges softened",
          "The code was printed too small for the distance people stand from it",
          "Lamination or gloss throws back light from overhead fixtures",
          "The code wraps around a bottle, tube or corner and distorts",
          "Another graphic, a price label or a fold eats into the margin",
          "The pattern was recoloured in design software after download, undoing the tested contrast",
        ],
      },
      {
        heading: "Worked Example: A Field Test Before Launch",
        body: [
          "An illustrative gym is preparing posters for its changing rooms and reception. The team downloads an SVG from a design that has already passed PRL.gg's scan test, then prints one proof of each poster on the final paper.",
          "Two members of staff scan each proof with their own phones, one standing close and one from where members would usually pass. The reception poster scans instantly. The changing-room poster struggles because of steam and a glossy finish, so the team switches to a matt paper and tries again. Both proofs are then confirmed in the link's analytics before the full order goes ahead.",
          "The test took a few minutes and cost two sheets of paper. Finding the same problem after the full order would have meant reprinting every poster.",
        ],
      },
    ],
    faqs: [
      { q: "How Many Phones Should I Test With?", a: "There is no fixed number, but two or three different models, ideally including an older one, give a reasonable spread. Scan from the distance and angle people will really use rather than only close up at a desk." },
      { q: "Does Scan-Testing Slow Down Link Creation?", a: "Designs appear one by one as each passes, so the first is usually ready almost immediately. Recent releases also made the step about a third faster while keeping the same checks." },
      { q: "Can I Test A Code Without Affecting Real Figures?", a: "Test scans are recorded like any other visit. Note when you tested, so you can discount those clicks, or test before announcing the material so early numbers are clearly your own." },
      { q: "What Should I Do If A Printed Code Will Not Scan?", a: "Check size, margin, finish and lighting first, since these are the usual causes. If the material itself is at fault, it will need reprinting. If the code scans but leads to the wrong page, edit the short link's destination instead." },
      { q: "Does PRL.gg Test Every QR Design?", a: "Yes. Each design is scan-tested before it is offered, and designs appear as soon as each passes." },
      { q: "Why Do Designs Appear One At A Time?", a: "PRL.gg shows each design once it passes its test rather than waiting for all of them, so you can start choosing sooner." },
      { q: "Should I Still Test Printed Codes Myself?", a: "Yes. Printing conditions, size and lighting are outside what a digital test can cover, so a quick proof check is sensible." },
      { q: "How Can I Confirm Test Scans Were Recorded?", a: "Open the link's analytics after scanning. QR scans appear there like any other visit to the short link." },
      { q: "Do I Lose Anything By Picking The First Design That Appears?", a: "No. Every design shown has already passed its scan test, so the first one is as readable as the later ones. Choose whichever suits your material and brand best." },
    ],
    related: ["qr-codes/qr-code-colours", "product/qr-code-generator", "qr-codes/qr-code-print-size-and-placement", "qr-codes/qr-code-best-practices"],
    status: "verified",
  },
  {
    slug: "qr-codes/editable-qr-destinations",
    category: "qr-codes",
    template: "topic",
    title: "Editable QR Destinations",
    seoTitle: "Editable QR Destinations Without Reprinting",
    description: "Change where a printed PRL.gg QR code leads by editing its short link. No reprint, no new file, and the change is recorded in the link's history.",
    eyebrow: "Reprint-Free",
    intro: "Printed material lasts longer than most web pages. When the page behind a QR code moves, PRL.gg lets you change the destination of the short link so every existing copy leads to the right place again.",
    audience: "Teams with codes already in print, on packaging or on permanent signage.",
    intent: "commercial",
    capabilities: ["qr", "destination-edit", "link-history", "analytics"],
    sections: [
      {
        heading: "How The Edit Reaches Printed Codes",
        body: [
          "A PRL.gg QR code contains the short link, not the final address. When someone scans, their phone opens the short link and PRL.gg sends them on to whatever destination the link currently has.",
          "Changing that destination in the dashboard therefore affects every copy at once: the leaflet in a drawer, the sticker on a box, the sign in a lobby. The code and the file you downloaded stay exactly as they are.",
        ],
      },
      {
        heading: "Typical Reasons To Change A Destination",
        body: ["These are example situations, not a complete list."],
        bullets: [
          "A website has been restructured and old addresses no longer work",
          "A seasonal offer has ended and a new one has started",
          "A product manual has a newer version",
          "A printed address contained an error that was only noticed later",
        ],
      },
      {
        heading: "Making The Change",
        steps: [
          { title: "Find The Link", body: "Search or filter the Links list. Filtering by QR code helps you see which links already have one." },
          { title: "Edit The Destination", body: "Enter the new address. The short link and the QR code stay the same." },
          { title: "Check The Result", body: "Scan an existing printed copy to confirm it now opens the new page." },
        ],
        body: ["The process is short, but worth doing carefully, because every copy in circulation follows it."],
      },
      {
        heading: "A Record Of What Changed",
        body: [
          "Every PRL.gg link has a History showing who changed what, when, and what it was before. If a team member updates a destination, others can see the previous address and revert if needed. Analytics continue on the same link, so scans before and after the change remain in one place.",
        ],
        note: "If a code should no longer lead anywhere, you can disable the link or let it expire rather than pointing it at an unrelated page.",
      },
      {
        heading: "Before You Save A New Destination",
        body: ["A destination edit reaches every printed copy at once, so a short check is worthwhile."],
        bullets: [
          "Open the new page on a phone, since that is how scanners will see it",
          "Use Test destination to confirm the page loads and shows the expected name",
          "Make sure the page still delivers what the printed material promised",
          "Tell colleagues who rely on the link, especially if the change is permanent",
          "Note the reason for the change so the History entry makes sense later",
        ],
      },
      {
        heading: "When A New Link Is Better Than An Edit",
        body: [
          "Editing is ideal when the purpose stays the same and only the address changes. It is less suitable when the purpose itself changes. If a code on last year's catalogue is redirected to this year's catalogue, scans from both years accumulate on one link, which makes it harder to read either edition on its own.",
          "In that situation, consider giving the new material its own short link and its own code, and pointing the old link at a sensible page for anyone still holding last year's copy. Both links can sit in the same campaign if you want a combined figure.",
          "A useful test is to ask what you will want to read in analytics in six months. If the answer is one continuous story, edit the existing destination. If it is a comparison between two pieces of material, create a second link.",
        ],
      },
    ],
    faqs: [
      { q: "Can I Protect A Printed Code After It Is Out?", a: "Yes. Because the code carries the short link, you can add a password, set an expiry or apply country rules to the link later, and every printed copy is affected." },
      { q: "Does An Edit Take Effect For Codes Already In People's Hands?", a: "Yes. The phone opens the short link at the moment of scanning, and PRL.gg sends the visitor to whatever destination the link has then. A leaflet printed months ago follows the edit just like a new one." },
      { q: "Will The Change Show In Analytics?", a: "Scans continue on the same short link, so the click timeline runs straight through the edit. Comparing the days before and after the change against the date recorded in the link's History helps you see whether scan numbers shifted after the edit." },
      { q: "Can I Undo A Destination Change?", a: "Yes. The link's History records the previous destination, so you can see what it was and set it back. Every printed copy then returns to the earlier page." },
      { q: "Do I Need To Download A New QR File After Editing?", a: "No. The QR file contains the short link, which has not changed. Only the destination behind it is different." },
      { q: "Will Scan History Be Lost When I Change The Destination?", a: "No. Analytics belong to the short link, so earlier and later scans stay together." },
      { q: "Can I See Who Changed A Destination?", a: "Yes. Each link's History shows who changed what, when, and the previous value." },
      { q: "Can I Stop A Printed Code From Working?", a: "Yes. Disable the link, set an expiry date or apply a click limit, depending on what you need." },
      { q: "Is There A Limit To How Often I Can Change The Destination?", a: "PRL.gg does not describe a limit on destination edits. Bear in mind that every change affects all printed copies at once, so it is worth checking the new page before saving." },
    ],
    related: ["qr-codes/dynamic-vs-static-qr-codes", "product/qr-code-generator", "security/disabling-links", "qr-codes/qr-codes-for-product-packaging"],
    status: "verified",
  },
  {
    slug: "qr-codes/qr-codes-for-brochures",
    category: "qr-codes",
    template: "use-case",
    title: "QR Codes For Brochures",
    seoTitle: "QR Codes For Brochures And Printed Guides",
    description: "Link printed brochures to live web pages with PRL.gg QR codes. Keep pages current after printing and see which brochures and sections attract scans.",
    eyebrow: "Print",
    intro: "A brochure is fixed the moment it is printed, but the information it points to rarely is. A QR code that carries a PRL.gg short link lets the printed page lead to something you can keep up to date.",
    audience: "Marketing teams, agencies, property, education and travel businesses that produce brochures.",
    intent: "commercial",
    capabilities: ["qr", "multi-slugs", "destination-edit", "analytics", "campaigns"],
    sections: [
      {
        heading: "What A Brochure Code Is For",
        body: [
          "Brochures have limited space. A code lets the printed page stay concise while the reader goes further online: a full specification, a booking form, a video tour or a price list that changes more often than you reprint.",
          "Because each code encodes a short link, the page behind it can be revised after the brochure has been distributed.",
        ],
      },
      {
        heading: "One Code Per Section, One Report Per Code",
        body: [
          "PRL.gg lets many slugs point at the same destination, or each at their own page. Giving each section or edition its own short link means each reports separately in analytics.",
          "For example, a hypothetical prospectus might use one link for the course list, another for open days and another for the application page. Grouping them in one campaign shows the whole brochure as one number while still showing which section drew attention.",
        ],
      },
      {
        heading: "Setting It Up",
        steps: [
          { title: "Create A Campaign", body: "Group the brochure's links so they can be read together." },
          { title: "Create A Short Link Per Destination", body: "Use clear slugs so the team can recognise each one in the Links list." },
          { title: "Download The Codes", body: "SVG is usually the better choice for print; a branded frame can explain what each code offers." },
          { title: "Proof And Test", body: "Scan a printed proof before the full run and check the visits in analytics." },
        ],
        body: ["A few minutes of planning here prevents a print run full of codes that all report as one."],
      },
      {
        heading: "After The Brochure Is Out",
        body: [
          "If a page moves or an offer changes, edit the link's destination. If an edition is withdrawn, disable its links or let them expire. Scan data by country, device and date helps you see where and when the brochure was actually read. That makes it easier to decide which sections deserve more space in the next edition, and which can be trimmed.",
        ],
      },
      {
        heading: "Worked Example: A Two-Edition Property Brochure",
        body: [
          "An illustrative estate agency prints a spring brochure with three codes: one for virtual viewings, one for a valuation request and one for its newsletter. Each has its own short link with a slug that names the edition and purpose, for example spring-viewings, spring-valuation and spring-news, all grouped in a spring brochure campaign.",
          "Halfway through the season, the valuation form moves to a new booking system. The agency edits that one link's destination, and every brochure already in homes and waiting rooms follows. When the summer edition goes to print, it gets its own set of links in a new campaign, so the two editions can be compared side by side rather than blending into one figure.",
          "The numbers in this example would describe scans, not instructions or sales. They show which part of the brochure prompted people to pick up their phones, which is exactly the question the next edition's layout needs answering.",
        ],
      },
      {
        heading: "Common Brochure Mistakes",
        body: ["Most problems come from treating the code as an afterthought in the layout."],
        bullets: [
          "Placing a code across the centre fold or too close to the trimmed edge",
          "Using one link for every code, so no section can be measured separately",
          "Printing a call to action that names an offer the page may later drop",
          "Linking to a desktop-only page that is awkward to read on a phone",
          "Forgetting to plan what happens to the links when the edition is withdrawn",
        ],
      },
    ],
    faqs: [
      { q: "Can I Restrict A Brochure Link To Invited Readers?", a: "You can add a password to any link, which suits a private prospectus or an investor pack. Print or send the password separately, since a code that only works with a password needs that explanation beside it." },
      { q: "What Should I Measure After A Brochure Goes Out?", a: "Scans per link, the campaign total, the click timeline to see when reading peaks, and countries or devices where they help. Compare sections within an edition and editions against each other, remembering that scans show interest rather than outcomes." },
      { q: "Should I Use The Branded Frame In A Brochure?", a: "It helps where the surrounding text does not already explain the code. On a page that clearly says what scanning offers, a plain SVG can look tidier. Either way, the code carries the same short link." },
      { q: "Can One Brochure Have Several QR Codes?", a: "Yes. Each code can have its own short link, and each link reports separately in analytics." },
      { q: "Which File Format Should The Designer Use?", a: "SVG generally suits print layouts because it scales cleanly. Check with your designer and printer." },
      { q: "What If The Linked Page Changes After Printing?", a: "Edit the short link's destination in PRL.gg and every printed copy follows." },
      { q: "Can I Compare Two Editions Of A Brochure?", a: "Yes. Give each edition its own short links and compare them, or group them in separate campaigns." },
      { q: "Can I Create The Brochure Links In One Go?", a: "Yes. If a brochure needs many links, bulk upload can create the short links, slugs, campaigns and QR codes from a CSV or Excel file in one pass." },
    ],
    related: ["product/qr-code-generator", "qr-codes/png-vs-svg", "qr-codes/editable-qr-destinations", "qr-codes/qr-code-print-size-and-placement"],
    status: "verified",
  },
  {
    slug: "qr-codes/qr-codes-for-product-packaging",
    category: "qr-codes",
    template: "use-case",
    title: "QR Codes For Product Packaging",
    seoTitle: "QR Codes On Product Packaging",
    description: "Put PRL.gg QR codes on packaging to link manuals, offers and support pages. Update destinations as products change, without reprinting boxes or labels.",
    eyebrow: "Packaging",
    intro: "Packaging is often printed in large runs and stays in homes for years. A PRL.gg QR code lets the box lead to setup guides, offers or support that you can keep current long after the product has shipped.",
    audience: "Product, brand and support teams at manufacturers and consumer brands.",
    intent: "commercial",
    capabilities: ["qr", "destination-edit", "analytics", "multi-slugs", "link-history"],
    sections: [
      {
        heading: "What Packaging Codes Usually Lead To",
        body: ["These are common example destinations. Choose the one that answers the question a customer has at that moment."],
        bullets: [
          "Setup instructions or a printable manual",
          "Registration or warranty pages",
          "Recipes, care guides or usage tips",
          "Support contact pages",
          "Offers on refills, accessories or the next purchase",
        ],
      },
      {
        heading: "Why Editability Matters On A Box",
        body: [
          "Packaging lead times are long and runs are expensive. If a manual is revised or a support page moves, a code that encodes the final address would send customers to a broken page for the life of the product.",
          "Because a PRL.gg code carries the short link, you edit the destination and every box already on shelves or in homes follows. The link's History records each change, which is useful when several teams share responsibility for one product.",
        ],
      },
      {
        heading: "Separate Links For Separate Purposes",
        body: [
          "If a box carries more than one code, or the same product ships in several markets or versions, give each its own short link. Analytics then show which purpose and which version draws scans, with device and country detail for each.",
          "Country analytics can be particularly useful when one packaging design ships to several regions.",
        ],
      },
      {
        heading: "Practical Printing Notes",
        body: [
          "As general guidance, avoid placing codes over seams, folds or curves, and keep a clear margin around them. SVG files usually suit packaging artwork, and a branded frame can tell people what the code offers. Test a printed sample on the actual material before signing off the run.",
          "It also helps to agree who owns each packaging link. When the support team updates a manual or marketing changes an offer, the person editing the destination should know which products and print runs depend on it.",
        ],
      },
      {
        heading: "Setting Up Packaging Links",
        steps: [
          { title: "List Every Code On The Pack", body: "Note each purpose, product version and market so nothing shares a link by accident." },
          { title: "Create A Short Link For Each", body: "Use slugs that name the product and purpose, and test each destination on a phone." },
          { title: "Group Them In A Campaign", body: "A campaign per product line or launch lets you read the range as one number." },
          { title: "Supply SVG Files To The Artwork Team", body: "Name each file after its slug so the right code reaches the right pack." },
          { title: "Approve A Printed Sample", body: "Scan the real material and confirm the visit appears in analytics before signing off the run." },
        ],
        body: ["Packaging runs are hard to correct, so the extra care at this stage is well spent."],
      },
      {
        heading: "Worked Example: A Manual That Changes After Launch",
        body: [
          "An illustrative maker of coffee grinders ships a model with a code on the box leading to its setup guide. Three months later, a firmware update changes several steps, and the support team publishes a revised guide at a new address.",
          "Rather than leaving thousands of boxes pointing at outdated instructions, support edits the short link's destination. The History records who made the change and the previous address, and analytics continue on the same link, so the team can see scans before and after the revision. When the model is eventually replaced, the link can point at a page covering both models instead of simply stopping.",
        ],
      },
    ],
    faqs: [
      { q: "Can Packaging Codes For Different Markets Share One Page?", a: "Yes. Several slugs can point at the same destination while each reports separately, so a single support page can serve every market and you can still see scans per market. If a market later needs its own page, edit only that link's destination." },
      { q: "Can I Protect A Packaging Link That Leads To Trade-Only Material?", a: "You can add a password to any link, and visitors must enter it before the redirect resolves. That suits material meant for installers or retailers rather than the public, though a code on retail packaging is usually best left open." },
      { q: "What Should I Measure For Packaging Codes?", a: "Scans per link over time, countries where the product is sold, and devices. A rise in scans of a setup guide soon after a launch can hint that the printed instructions need attention, while scans of offer links show interest in the next purchase." },
      { q: "Should I Set An Expiry On Packaging Links?", a: "Usually not for manuals or support, because boxes stay in homes for years. Expiry suits time-limited offers printed on packs; for those, consider pointing the link at an evergreen page instead so a later scan still finds something useful." },
      { q: "Can I Change Where A Packaging Code Leads After Production?", a: "Yes. Edit the short link's destination in PRL.gg. The printed code stays the same." },
      { q: "Can I Tell Which Product Version Is Being Scanned?", a: "If each version has its own short link, each reports separately in analytics." },
      { q: "Who Changed A Destination, And When?", a: "Each link's History shows who made each change, when, and the previous value." },
      { q: "What If A Product Line Is Discontinued?", a: "You can point the link at a replacement or support page, or disable it if it should no longer lead anywhere." },
      { q: "Can I Find Every Link That Already Has A QR Code?", a: "Yes. The Links list can be filtered by QR code and shows whether each link's code has been made, which helps when auditing packaging across a range." },
    ],
    related: ["qr-codes/editable-qr-destinations", "product/qr-code-generator", "qr-codes/branded-qr-frames", "qr-codes/qr-code-print-size-and-placement"],
    status: "verified",
  },
  {
    slug: "qr-codes/qr-codes-for-event-signage",
    category: "qr-codes",
    template: "use-case",
    title: "QR Codes For Event Signage",
    seoTitle: "QR Codes For Event Badges And Signage",
    description: "Use PRL.gg QR codes on event badges, banners and signs. Keep schedules current on the day, measure scans by location and retire links when the event ends.",
    eyebrow: "Events",
    intro: "Events move quickly. Rooms change, sessions overrun and sponsors want to know what worked. PRL.gg QR codes on badges and signage let printed material keep up with the day.",
    audience: "Event organisers, conference teams, exhibitors and venue operators.",
    intent: "commercial",
    capabilities: ["qr", "destination-edit", "multi-slugs", "analytics", "expiry", "campaigns"],
    sections: [
      {
        heading: "Where Codes Help On Site",
        body: ["Example placements that work well at many events:"],
        bullets: [
          "Badges linking to the agenda or event app page",
          "Room signs linking to the session description or feedback form",
          "Registration desks linking to Wi-Fi instructions or venue maps",
          "Exhibitor stands linking to product pages or contact forms",
          "Sponsor banners linking to sponsor offers",
        ],
      },
      {
        heading: "Changing Plans Without New Signs",
        body: [
          "If the agenda is updated at the last minute, the agenda link can point at the new version. If a feedback form is replaced, the room signs follow. Everything printed before the event stays usable because each code carries a short link whose destination you control.",
          "On a busy day, several people may be editing links. Each link's History shows who changed the destination and what it was before, which makes it easy to check or undo a hurried change.",
        ],
      },
      {
        heading: "Measuring By Placement",
        body: [
          "Give each placement its own short link, perhaps with slugs that name the location, and group them in a campaign for the event. Analytics then show which sign, stand or badge drew scans, and the click timeline shows when interest peaked.",
          "That is useful evidence when talking to sponsors, provided you report what the numbers actually show: scans of a particular link, not purchases or attendance.",
        ],
      },
      {
        heading: "Closing Links After The Event",
        body: [
          "Set an expiry date and time on links that should stop after the event, such as an on-site offer. PRL.gg disables them automatically once the time passes. If you decide to keep a link running for a follow-up, you can extend or reactivate it without reissuing it.",
        ],
        note: "Check the venue lighting and the distance people will stand from banners. These general factors affect scanning as much as the code itself.",
      },
      {
        heading: "An Event-Week Checklist",
        body: ["A simple run-through that keeps QR codes from becoming a problem on the day."],
        bullets: [
          "Two weeks before: create one short link per placement and group them in an event campaign",
          "Ten days before: send SVG or branded frame files to the printer, named after their slugs",
          "On build day: scan each sign in place, under venue lighting, from where people will stand",
          "During the event: watch the click timeline to see which placements are working",
          "Afterwards: let on-site offers expire and point lasting links at a recap or follow-up page",
        ],
      },
      {
        heading: "Worked Example: A Room Change Mid-Conference",
        body: [
          "At an illustrative two-day conference, a popular session is moved to a larger hall the evening before. The organisers have room signs, a printed programme and badges that all link to the session page through short links.",
          "Instead of reprinting, they update the session page and, where the room sign link pointed at a specific room description, edit that link's destination to the new hall's details. The link's History shows exactly who made the change late at night, which helps the morning team confirm it was intentional. By mid-morning, the click timeline shows scans arriving from the room signs as expected.",
          "Afterwards, sponsors can be shown scans of the links on their own banners and stands. Report those figures for what they are, scans of particular links, rather than presenting them as visitor numbers or leads.",
        ],
      },
    ],
    faqs: [
      { q: "What Should Organisers Measure?", a: "Scans per placement, the campaign total for the event, the click timeline to see when interest peaked, and countries if attendees travel in. Keep a note of which signs were moved or replaced, since that explains sudden changes in the figures." },
      { q: "Can An Event Link Be Restricted To Certain Countries?", a: "Yes. Link protection can allow or block visitors by country. It is rarely needed for on-site signage, but can suit a follow-up offer that is only valid in the host country." },
      { q: "Should Badges And Banners Share A Link?", a: "Only if you never want to tell them apart. Separate short links for badges, room signs and banners cost nothing extra to create and let each placement report on its own, while a shared campaign still gives the event total." },
      { q: "Can Several People Manage Event Links?", a: "Yes. Team roles decide who can create, edit, disable or view links, and each link's History records who changed what. Agree beforehand who is allowed to edit destinations during the event." },
      { q: "Can I Update A Sign's Destination During The Event?", a: "Yes. Edit the short link's destination in PRL.gg and the printed sign leads to the new page straight away." },
      { q: "How Do I See Which Signs Were Scanned Most?", a: "Give each sign its own short link and compare them in analytics, or group them in one event campaign." },
      { q: "Can Event Links Stop Working When The Event Ends?", a: "Yes. Set an expiry date and time, and PRL.gg disables the link automatically once it passes." },
      { q: "Can I Bring An Expired Event Link Back?", a: "Yes. Expired links can be extended or reactivated without creating a new link." },
      { q: "Can I Reuse Signs At Next Year's Event?", a: "If the signs carry short links, you can point those links at next year's pages instead of printing new signs. Analytics stay on the same links, so consider separate links if you want each year reported on its own." },
    ],
    related: ["product/qr-code-generator", "product/link-expiration", "qr-codes/branded-qr-frames", "security/expiring-registration-links"],
    status: "verified",
  },
  {
    slug: "qr-codes/qr-codes-for-menus",
    category: "qr-codes",
    template: "use-case",
    title: "QR Codes For Menus",
    seoTitle: "QR Code Menus That Update Without Reprinting",
    description: "Link table cards and window signs to your menu with a PRL.gg QR code. Change dishes, prices or the menu page itself without printing new cards.",
    eyebrow: "Hospitality",
    intro: "Menus change with the seasons, the suppliers and sometimes the day. A QR code that carries a PRL.gg short link lets table cards and window signs always open the current menu.",
    audience: "Restaurants, cafés, bars, hotels and food stalls.",
    intent: "commercial",
    capabilities: ["qr", "destination-edit", "analytics", "multi-slugs"],
    sections: [
      {
        heading: "Print The Card Once",
        body: [
          "Place the code on table cards, counters or window signs and point it at wherever your menu lives, whether that is a web page, an online ordering page or a downloadable document.",
          "When the menu moves to a new address, for instance a new seasonal page, edit the link's destination in PRL.gg. The cards already on the tables keep working.",
        ],
      },
      {
        heading: "Separate Menus, Separate Links",
        body: [
          "If you run breakfast, lunch and evening menus, or a drinks list and a food list, give each its own short link and its own code. Analytics will then show which menu is opened most, and the click timeline shows the times of day people scan.",
        ],
        bullets: [
          "Example: one link for food and one for drinks",
          "Example: one link per venue for a group with several sites",
          "Example: a separate link for a takeaway leaflet",
        ],
      },
      {
        heading: "Making The Code Easy To Use At The Table",
        body: ["General guidance that tends to help diners:"],
        bullets: [
          "Use a branded frame with a clear instruction, such as scanning for the menu",
          "Keep strong contrast between the code and its background",
          "Avoid placing codes where glasses, candles or condiments will cover them",
          "Make sure the destination page loads well on a phone",
          "Keep printed menus available for guests who prefer them",
        ],
      },
      {
        heading: "Temporary Menus",
        body: [
          "For a set menu or a festive offer, a separate short link with an expiry date will switch itself off when the offer ends. If the offer is extended, you can extend the link without changing the printed code.",
          "Because each temporary menu has its own link, its scans stay separate from your main menu, so you can see how much interest the offer drew once it is over and plan the next one with that in mind.",
        ],
      },
      {
        heading: "Setting Up Menu Codes",
        steps: [
          { title: "Decide Where The Menu Lives", body: "A web page, an ordering page or a document; choose whatever you can keep current and that reads well on a phone." },
          { title: "Create One Short Link Per Menu", body: "Readable slugs such as examples like dinner, drinks or brunch make the Links list easy to scan during a busy shift." },
          { title: "Download A Framed Code", body: "A short instruction around the code helps guests who have not used one before." },
          { title: "Test At A Real Table", body: "Scan from a seat under evening lighting, then confirm the visit appears in analytics." },
          { title: "Agree Who Updates The Link", body: "Decide who changes the destination when the menu moves, so it does not wait for the one person who set it up." },
        ],
        body: ["Once this is in place, a menu change becomes a dashboard edit rather than a print job."],
      },
      {
        heading: "Worked Example: A Seasonal Switch-Over",
        body: [
          "An illustrative café publishes its autumn menu at a new web address on the first Monday of the season. The manager edits the destination of the table-card link before opening, scans one card to check, and the switch is complete across every table without a single card being replaced.",
          "Over the following weeks, the heatmap shows when guests scan, which helps the café decide whether its brunch menu deserves its own card. A separate short link for a festive set menu, with an expiry at the end of December, keeps that offer's scans apart from the main menu and stops the link once the offer finishes.",
        ],
      },
    ],
    faqs: [
      { q: "Can A Hotel Use Different Codes For Rooms And The Restaurant?", a: "Yes. Give the room-service card, the restaurant tables and the bar their own short links, even if some lead to the same page. Each reports separately, and a campaign can group them for a combined view of the venue." },
      { q: "What Should A Restaurant Measure From Menu Scans?", a: "Scans per menu link, the busiest times of day from the heatmap, and devices if you are deciding how the menu page should be laid out. Treat scans as interest in the menu rather than as orders or covers." },
      { q: "Can I Put A Password On A Menu Link?", a: "You can add a password to any link, but for a public menu it would add friction for guests. Password protection suits private material, such as a staff-only allergen sheet or a menu for a private booking." },
      { q: "Do I Need New Table Cards When The Menu Changes?", a: "No. Edit the destination of the short link in PRL.gg, and the existing cards open the new menu." },
      { q: "Can I See When People Scan The Menu?", a: "Yes. The click timeline and heatmap show when scans arrive, and analytics include devices and browsers." },
      { q: "Can I Use One Code For Several Venues?", a: "You can, but giving each venue its own short link lets you compare them separately." },
      { q: "Can A Promotional Menu Link Stop Automatically?", a: "Yes. Set an expiry date and PRL.gg disables the link once it passes." },
      { q: "What If The Menu Page Goes Down During Service?", a: "You can point the short link at a backup, such as a downloadable copy of the menu, and every table card follows immediately. Keeping printed menus to hand is still sensible." },
    ],
    related: ["qr-codes/editable-qr-destinations", "qr-codes/branded-qr-frames", "product/qr-code-generator", "qr-codes/qr-code-best-practices"],
    status: "verified",
  },
  {
    slug: "qr-codes/qr-codes-for-retail-displays",
    category: "qr-codes",
    template: "use-case",
    title: "QR Codes For Retail Displays",
    seoTitle: "QR Codes For Shelf And Window Displays",
    description: "Use PRL.gg QR codes on shelf-edge labels, window displays and stands. Compare locations, update offers and close promotions when they end.",
    eyebrow: "Retail",
    intro: "Shelves and windows are where browsing turns into a decision. A PRL.gg QR code on a display can lead to reviews, sizes, stock or an offer, and you can tell which display people actually used.",
    audience: "Retailers, merchandisers and brands with in-store displays.",
    intent: "commercial",
    capabilities: ["qr", "multi-slugs", "analytics", "expiry", "destination-edit", "campaigns"],
    sections: [
      {
        heading: "What Shoppers Might Scan For",
        body: ["Example destinations for retail codes:"],
        bullets: [
          "Product details, sizing or ingredients that do not fit on a label",
          "Reviews or comparison pages",
          "An online store page for colours or sizes not on the shelf",
          "A loyalty sign-up or a time-limited offer",
        ],
      },
      {
        heading: "Compare Windows, Shelves And Stores",
        body: [
          "Use a separate short link for each placement, even when they all lead to the same page. A window display, an aisle end and a till-point card can each report on their own, and grouping them under one campaign gives the total.",
          "For brands supplying several retailers, separate links per retailer or region show where displays are earning attention. Country analytics and the click timeline add context about where and when people scan.",
        ],
      },
      {
        heading: "Promotions With An End Date",
        body: [
          "Displays sometimes stay up after the promotion they were made for. Setting an expiry date and time on the link means it is disabled automatically when the offer ends, so a forgotten sign does not promise a discount that no longer exists.",
          "If a promotion runs longer than planned, extend the link. If the display is reused for the next campaign, point the link at the new offer.",
        ],
      },
      {
        heading: "Placement In Store",
        body: [
          "As general guidance, place codes at a comfortable height, away from glare from lights and glass, and with enough size to scan from where shoppers naturally stand. A branded frame helps people understand why they would scan.",
          "Shelf-edge labels are small and often crowded with prices and barcodes. Give the QR code its own space so a shopper's camera does not hesitate between it and the other printed elements nearby. A short instruction beside it, such as an example like 'Scan for sizes', tells people the code is worth their time.",
        ],
      },
      {
        heading: "Worked Example: Three Placements, One Offer",
        body: [
          "An illustrative footwear shop runs a fortnight-long offer on walking boots. It creates three short links to the same offer page, one each for the window, the aisle-end stand and the till card, and groups them in a campaign with a default coupon code. Each link gets an expiry at closing time on the last day of the offer.",
          "After the first week, the campaign view shows the total, and each link shows its own scans. If the window drew most of the attention, the shop might move more of the in-store material there next time. When the offer ends, all three links disable themselves, so no sign left on display can lead to an expired discount.",
          "The figures in an example like this describe scans of each link. Whether those scans became sales is a question for the shop's own till data, not for link analytics.",
        ],
      },
      {
        heading: "What To Measure And What To Avoid",
        body: ["Display measurement is most useful when it is kept simple and honest."],
        bullets: [
          "Measure scans per placement and per store, then compare like with like",
          "Use the click timeline to spot the hours and days when displays are used",
          "Read unique visitors alongside clicks to see how many different people scanned",
          "Avoid comparing a window that ran for a month with a stand that ran for a week",
          "Avoid presenting scans as footfall, conversion or revenue",
        ],
      },
    ],
    faqs: [
      { q: "Can I Reuse A Display For The Next Promotion?", a: "Yes. If the link has expired, extend or reactivate it and point it at the new offer, or simply edit the destination before the old offer ends. Consider a fresh link if you want the two promotions reported separately." },
      { q: "Should Shelf Codes Go To The Product Page Or A Special Landing Page?", a: "Whichever answers the shopper's question at the shelf most quickly. A dedicated page for sizes or reviews often works better than a general product page, and because the code carries a short link you can change your mind later." },
      { q: "Can I Attach A Coupon Code To Display Links?", a: "Yes. Links can be credited to a coupon with utm_coupon_code, and campaigns can carry a default coupon code. Coupons then appear in the Links list and in Analytics reports." },
      { q: "How Do I Manage Codes Across Many Stores?", a: "Give each store or region its own short links and group them in campaigns. Bulk upload from a CSV or Excel file can create the links, slugs and QR codes in one pass when a rollout covers many locations." },
      { q: "Can I Tell Which Display Was Scanned?", a: "Yes, if each display has its own short link. Each link reports separately in analytics." },
      { q: "What Happens To The Code When A Promotion Ends?", a: "If you set an expiry, PRL.gg disables the link automatically. You can also edit the destination to point at a new offer." },
      { q: "Do Window Codes Scan Through Glass?", a: "Often they do, but glare and reflections vary. As a general precaution, test the code in place before launch." },
      { q: "Can I See Results For A Whole In-Store Campaign?", a: "Yes. Group the display links in a campaign to read it as one number alongside each link's results." },
      { q: "Do Scans Tell Me About Sales?", a: "No. Analytics show scans of each link, with devices, countries and timing. Connecting those scans to purchases depends on your own store systems." },
    ],
    related: ["product/qr-code-generator", "security/expiring-links-for-promotions", "qr-codes/qr-code-print-size-and-placement", "qr-codes/branded-qr-frames"],
    status: "verified",
  },
  {
    slug: "qr-codes/qr-code-print-size-and-placement",
    category: "qr-codes",
    template: "resource",
    title: "QR Code Print Size And Placement",
    seoTitle: "QR Code Print Size And Placement Guide",
    description: "General guidance on how large to print a QR code, where to place it and how to test it, with notes on PNG, SVG and keeping a printed code editable.",
    eyebrow: "Print Guide",
    intro: "Most QR codes that fail do so because of how they were printed or where they were put, not because of the code. This page gathers general printing guidance to help yours get scanned.",
    audience: "Designers, printers and marketers preparing QR codes for physical material.",
    intent: "informational",
    capabilities: ["qr", "destination-edit"],
    sections: [
      {
        heading: "Size Relative To Scanning Distance",
        body: [
          "There is no single correct size. A widely used rule of thumb is that the further away people will stand, the larger the code needs to be; a code on a leaflet held in the hand can be small, while one on a banner across a room must be much larger.",
          "PRL.gg does not set a minimum print size. Treat any figure you find as a starting point and confirm it by testing at the real distance.",
        ],
        note: "This is general industry guidance, not a PRL.gg specification.",
      },
      {
        heading: "Placement Checklist",
        body: ["Common advice for placing codes on physical material:"],
        bullets: [
          "Leave a clear, empty margin around all four sides",
          "Avoid folds, seams, binding edges and tight curves",
          "Keep it away from glossy areas that catch light",
          "Place it where a phone can be held steady, at a comfortable height",
          "Add a short instruction so people know what they will get",
        ],
      },
      {
        heading: "Choosing The File",
        body: [
          "For print, SVG is usually preferable because it scales without losing sharpness. If a PNG must be used, export or request it at a size large enough for the final output rather than enlarging a small image. The branded frame version is useful where the code needs its own label.",
        ],
      },
      {
        heading: "Test Before The Full Run",
        steps: [
          { title: "Print A Proof", body: "Use the real material and finish where possible." },
          { title: "Scan In Place", body: "Try two or three different phones at the distance people will really stand." },
          { title: "Check The Visits", body: "Confirm the test scans appear in the link's analytics." },
        ],
        body: ["A short test catches most problems at very little cost."],
      },
      {
        heading: "If Something Is Wrong After Printing",
        body: [
          "If the code scans but leads to the wrong page, edit the short link's destination in PRL.gg; the print can stay. If the code does not scan at all because of size or placement, that is a physical problem and the material will need to be corrected.",
        ],
      },
      {
        heading: "Placement By Material",
        body: ["General notes for common formats. Test each one at its real distance."],
        bullets: [
          "Business cards and tickets: held in the hand, so a small code can work; keep it clear of the card edge",
          "Leaflets and brochures: away from folds and the binding, on a page people will hold flat",
          "Posters: at eye level, where people can stop safely without blocking a doorway",
          "Banners: larger, and placed where the whole code is visible rather than hidden by people or stands",
          "Packaging: on a flat face, not wrapped around a curve or split across a seam",
          "Windows: away from reflections, and checked from outside at different times of day",
        ],
      },
      {
        heading: "Worked Example: One Design, Three Sizes",
        body: [
          "An illustrative theatre prints the same code on a ticket, a foyer poster and a banner outside. The team uses the SVG for all three so the pattern stays sharp at every size, and gives each placement its own short link so they report separately.",
          "The ticket code scans comfortably at arm's length. The poster scans from a couple of steps away. The banner, first printed at the poster's proportions, struggles from across the pavement, so the team enlarges the code on the banner artwork and tests again before ordering. Because each code carries a short link, the destinations can still be adjusted later; only the size problem required a change to the print.",
          "The lesson is that each format is its own test. Passing on a ticket says little about a banner across the street.",
        ],
      },
    ],
    faqs: [
      { q: "Is It Safe To Place A Code Near A Barcode?", a: "As general guidance, give each its own clear space. Crowding a QR code against a product barcode, price or logo can confuse a camera, and the margin around the code matters for reading its edges." },
      { q: "Should The Code Sit At The Top Or Bottom Of A Poster?", a: "Wherever people can reach it comfortably with a phone, which usually means around eye level rather than at the very bottom. Pair it with a short instruction so the reason to scan is visible from a distance." },
      { q: "Does A Branded Frame Change The Space A Code Needs?", a: "The frame adds a label around the code, so allow for the extra area in the layout. Keep the code itself at the size suited to the scanning distance, and preserve clear space around the whole framed image." },
      { q: "How Can I Check Placement Is Working After Launch?", a: "Give each placement its own short link and watch the click timeline. A placement with very few scans may simply be in a poor spot, so test it in person before drawing conclusions." },
      { q: "What Is The Minimum Size For A Printed QR Code?", a: "PRL.gg does not publish a minimum. In general, scale the code to the scanning distance and test the printed proof." },
      { q: "Should I Send PNG Or SVG To The Printer?", a: "SVG is usually better for print because it stays sharp at any size. Check what your printer accepts." },
      { q: "Can I Fix A Wrong Destination After Printing?", a: "Yes. The code carries a short link, so you can change its destination in PRL.gg." },
      { q: "Why Leave A Margin Around The Code?", a: "Scanners use the empty space to find the edges of the code. Crowding it with other graphics can make it harder to read." },
    ],
    related: ["qr-codes/png-vs-svg", "qr-codes/qr-code-best-practices", "qr-codes/qr-scan-testing", "qr-codes/qr-code-colours"],
    status: "verified",
  },
  {
    slug: "qr-codes/qr-code-best-practices",
    category: "qr-codes",
    template: "resource",
    title: "QR Code Best Practices",
    seoTitle: "QR Code Best Practices For Real Campaigns",
    description: "Practical rules for QR codes people actually scan: give a reason, use a link you can edit, track each placement, test in place and plan for the campaign ending.",
    eyebrow: "Best Practice",
    intro: "A good QR code is the result of a few decisions made before anything is printed. These practices cover the whole life of a code, from the reason to scan to what happens when the campaign is over.",
    audience: "Marketers and operations teams planning QR codes across print and physical spaces.",
    intent: "informational",
    capabilities: ["qr", "destination-edit", "multi-slugs", "analytics", "expiry", "disable"],
    sections: [
      {
        heading: "Before You Print",
        body: ["Most problems are avoidable at the planning stage."],
        bullets: [
          "Give people a reason: say what they will get by scanning",
          "Encode a short link you control, not a long final address",
          "Make sure the destination page works well on a phone",
          "Choose colours with strong contrast and keep a clear margin",
          "Prefer SVG for print and PNG for screens",
        ],
      },
      {
        heading: "Track Each Placement On Its Own",
        body: [
          "A single code used everywhere tells you that people scanned, but not where. With PRL.gg, many slugs can point at the same destination, and each reports separately. Use one per placement or channel, group them in a campaign, and you can see which poster, page or shelf is doing the work.",
          "Keep slugs readable so the team knows what each one is at a glance in the Links list.",
        ],
      },
      {
        heading: "Test Where It Will Live",
        body: [
          "PRL.gg scan-tests designs before offering them, which removes one source of failure. The physical setting is the other. Test the printed piece in its real location, with real lighting, at the distance people will actually stand, and confirm the scans arrive in analytics.",
        ],
      },
      {
        heading: "Plan The Ending",
        body: [
          "Printed codes outlive campaigns. Decide in advance what should happen when the campaign ends, and set it up when you create the link rather than relying on memory.",
        ],
        bullets: [
          "Set an expiry date so the link disables itself automatically",
          "Or point the link at an evergreen page once the offer ends",
          "Or disable the link if it should no longer lead anywhere",
        ],
        note: "Avoid redirecting an old code to something unrelated. People who scan should still find what the printed material led them to expect.",
      },
      {
        heading: "Run It As A Team",
        body: [
          "QR codes often pass through several hands: a marketer creates the link, a designer places it, a printer produces it and someone in operations updates it months later. Problems usually appear at the hand-offs.",
          "PRL.gg helps here in a few practical ways. Team roles decide who can create, edit, disable or view links. Each link's History shows who changed what and what it was before. The Links list shows who created and last edited each link and whether its QR code is made. Agree in advance who owns each printed code, and write that down somewhere the whole team can find it.",
        ],
      },
      {
        heading: "What To Measure, And When",
        body: ["A light, regular review keeps codes useful without turning into a reporting project."],
        bullets: [
          "First day: confirm that test scans and early real scans are arriving for each placement",
          "First fortnight: compare placements within the campaign and look for any with no scans at all",
          "Monthly: check the links ending soon count on the Links list and decide whether to extend or let them expire",
          "After the campaign: note which placements and wording worked, to brief the next one",
          "Any time: act on Issues and health warnings that flag links needing attention",
        ],
      },
    ],
    faqs: [
      { q: "Should A QR Code Ever Be Password Protected?", a: "Occasionally. You can add a password to any link, which suits printed material meant for a closed group, such as staff or members. For public campaigns it adds friction, so most marketing codes are better left open." },
      { q: "Can A QR Code Lead To Different Pages In Different Countries?", a: "PRL.gg does not describe routing one link to different pages by country. It can allow or block visitors by country, and you can create separate links for each market if their destinations differ." },
      { q: "How Do I Make Sure People Trust The Code?", a: "Use a branded frame or clear wording that says what the code offers, place it on material that is plainly yours, and choose readable slugs. A recognisable short link is easier to trust than a random string of characters." },
      { q: "What Are The Most Common QR Mistakes?", a: "Encoding a long final address that cannot be changed, using one code for every placement, printing too small for the distance, skipping a printed test, and leaving no plan for when the campaign ends." },
      { q: "Who Should Own The Links Behind Printed Codes?", a: "A named person or team for each campaign. Roles decide who can create, edit, disable or view links, and History records every change, but a clear owner prevents edits that nobody expected." },
      { q: "What Is The Single Most Useful QR Practice?", a: "Encode a short link you control rather than the final address. It lets you fix, update or retire the code after printing." },
      { q: "Should Every Placement Have Its Own Code?", a: "If you want to compare placements, yes. Each PRL.gg short link reports separately in analytics." },
      { q: "How Do I Stop Old Printed Codes From Promoting Expired Offers?", a: "Set an expiry date on the link, change its destination, or disable it when the offer ends." },
      { q: "Is Scan-Testing Enough On Its Own?", a: "It checks the design. You should still test the printed piece in place, because size, lighting and material matter too." },
      { q: "How Should I Name The Links Behind My Codes?", a: "Use readable slugs that describe the placement or channel, such as a hypothetical spring-window or spring-leaflet. Clear names make the Links list and analytics far easier to read later." },
    ],
    related: ["qr-codes/qr-code-print-size-and-placement", "qr-codes/dynamic-vs-static-qr-codes", "product/qr-code-generator", "qr-codes/qr-scan-testing", "qr-codes/branded-qr-frames"],
    status: "verified",
  },
  // ───────────────────────────── SECURITY ─────────────────────────────
  {
    slug: "product/link-security",
    category: "security",
    template: "feature",
    title: "Link Security",
    seoTitle: "Link Security And Access Control",
    description: "Passwords, expiry dates, click limits, country rules and an instant off switch, plus team roles and link history. Every protection on a PRL.gg link.",
    eyebrow: "Link Security",
    intro: "A short link is shared once and then travels wherever people take it. PRL.gg gives each link its own set of controls, so you decide who reaches the destination, for how long and from where, and you can change your mind after it has been sent.",
    audience: "Teams sharing anything from public campaigns to private documents through short links.",
    intent: "commercial",
    capabilities: ["password", "expiry", "click-limit", "geo-rules", "disable", "destination-edit", "https", "team", "link-history", "link-status"],
    demo: "protection",
    sections: [
      {
        heading: "Protections On The Link Itself",
        body: [
          "Each protection is set on an individual link, either during the Security and Scheduling steps of link creation or later from the dashboard. They can be combined, so a link can be password protected and expire on a date, for example.",
        ],
        bullets: [
          "Password: visitors must enter it before the redirect resolves; change or remove it at any time",
          "Expiry: set a date and time, and PRL.gg disables the link automatically once it passes",
          "Click limit: disable the link after a set number of clicks, including one-time links",
          "Country rules: allow or block visitors by country",
          "Disable: switch any link off instantly, and back on when you are ready",
        ],
      },
      {
        heading: "Control After Sharing",
        body: [
          "The most useful protections are often the ones you apply later. You can change a link's destination without changing the link people already have, extend or reactivate an expired link without reissuing it, and rotate a password without sending a new address.",
          "Protected links still record analytics, so adding a password or a country rule does not leave you without visibility.",
        ],
      },
      {
        heading: "Every Hop Over HTTPS",
        body: [
          "PRL.gg serves every redirect over HTTPS and applies the link's rules before the visitor reaches the destination. The status of each link, whether Active, Expired, Protected or Disabled, is visible at a glance in the dashboard.",
        ],
      },
      {
        heading: "Control Over Who Manages Links",
        body: [
          "Link protection covers visitors; team controls cover colleagues. PRL.gg has five roles, Owner, Admin, Manager, Member and Viewer, used to decide who in the team can create, edit, disable or view links. Owners and admins can see the devices a person is signed in on and sign them out, and every link keeps a History of who changed what and when.",
        ],
        note: "Try the preview on this page to see how a protection is applied. It is a frontend preview only and does not create a real link.",
      },
      {
        heading: "Choosing The Right Control",
        body: ["Each protection answers a different question. Start from what you are trying to prevent."],
        bullets: [
          "Only certain people should get through: add a password",
          "Access should end on a known date: set an expiry date and time",
          "The link should work a set number of times: apply a click limit",
          "Visitors from some countries should not reach the page: use country rules",
          "Something has gone wrong and access must stop now: disable the link",
          "The page has moved but the link must keep working: edit the destination",
        ],
      },
      {
        heading: "Worked Example: A Launch Preview",
        body: [
          "An illustrative design studio shares a preview of a client's new website with a small group of stakeholders before launch. It creates a short link with a readable slug, adds a password shared on a call, and sets an expiry for the evening before the public launch.",
          "Midway through the week, analytics show visits from a country where none of the stakeholders are based. The studio changes the password and tells the remaining group, without sending a new link. On launch day the preview link expires by itself, and the studio points a fresh link at the live site for the announcement.",
          "None of this needed a new address mid-week, and each decision was made with evidence from the link's own analytics rather than guesswork.",
        ],
      },
      {
        heading: "Common Mistakes",
        body: ["Link controls are simple, but a few habits undermine them."],
        bullets: [
          "Sending the password in the same message as the link",
          "Protecting the short link while also circulating the destination's direct address",
          "Setting an expiry without checking the workspace timezone",
          "Leaving links behind printed codes to expire when a fallback page would serve visitors better",
          "Giving everyone the same role instead of deciding who really needs to edit links",
        ],
      },
    ],
    faqs: [
      { q: "What Security Assurances Does PRL.gg Publish?", a: "PRL.gg's published information describes HTTPS on every hop and link-level rules applied before the visitor reaches the destination. It does not describe further technical standards, so we make no further claims here; ask the team at https://prl.gg/book-a-call/ if your organisation needs specific assurances." },
      { q: "Can I See Who Changed A Link's Protections?", a: "Yes. Every link has a History showing who changed what, when, and what it was before, and the Logs page records actions across the workspace." },
      { q: "Can I Combine Several Protections On One Link?", a: "Yes. Protections are set per link and can be used together, for instance a password with an expiry date or a click limit with country rules." },
      { q: "Do Protected Links Still Show Analytics?", a: "Yes. Protected links continue to record clicks and visitor details in analytics." },
      { q: "Can I Add Protection To A Link I Have Already Shared?", a: "Yes. Protections, including passwords and expiry, can be added or changed later from the dashboard without changing the link." },
      { q: "Does PRL.gg Offer Two-Factor Sign-In Or Single Sign-On?", a: "These are not described in PRL.gg's published product information, so we do not claim them here. Ask the team at https://prl.gg/book-a-call/ if you need them." },
      { q: "How Do I See Which Links Are Protected?", a: "Each link shows a status of Active, Expired, Protected or Disabled, so protected links are visible at a glance." },
    ],
    related: ["product/password-protection", "product/link-expiration", "security/click-limits", "security/country-restrictions", "security/team-permissions"],
    status: "verified",
  },
  {
    slug: "product/password-protection",
    category: "security",
    template: "feature",
    title: "Password Protection",
    seoTitle: "Password-Protected Short Links",
    description: "Add a password to any PRL.gg short link so visitors must enter it before the redirect. Change or remove it at any time, with analytics still recorded.",
    eyebrow: "Passwords",
    intro: "Some links are not meant for everyone. With PRL.gg you can add a password to a short link, and the destination stays out of reach until the visitor enters it.",
    audience: "Sales, agencies, HR, educators and anyone sharing material meant for a specific audience.",
    intent: "commercial",
    capabilities: ["password", "analytics", "disable", "link-status", "https"],
    demo: "protection",
    sections: [
      {
        heading: "How It Works",
        body: [
          "When a password is set, a visitor who opens the short link is asked for it before the redirect resolves. Enter it correctly and they continue to the destination. Without it, they do not reach the page.",
          "The short link itself does not change, so you can add a password to a link you have already shared.",
        ],
      },
      {
        heading: "Setting A Password",
        steps: [
          { title: "Create Or Open A Link", body: "Passwords are part of the Security step when you create a link, or can be added to an existing link from the dashboard." },
          { title: "Choose The Password", body: "Pick something the intended audience can be told separately from the link." },
          { title: "Share The Link And The Password", body: "Send them through different messages where practical, so one leaked message does not reveal both." },
        ],
        body: ["The link's status then shows as Protected in your dashboard."],
      },
      {
        heading: "Change It, Remove It, Or Switch The Link Off",
        body: [
          "Passwords are not permanent. You can change the password if it has been passed around too widely, or remove it entirely when the material becomes public. If you need to stop access at once, disable the link with a single action.",
        ],
      },
      {
        heading: "Visibility Without Exposure",
        body: [
          "Protected links still record analytics: clicks, unique visitors, devices, browsers and countries. That lets you see whether the intended audience has opened the link without making the destination public.",
        ],
        note: "A password restricts who reaches the destination through the short link. It does not protect the destination page itself if someone already has its direct address. Try the frontend preview on this page to see the visitor's view.",
      },
      {
        heading: "Choosing A Password Worth Using",
        body: ["A link password works best when it is easy for the intended reader to type on a phone and hard for anyone else to guess. As general guidance, avoid the client's name, the slug or the date, since those are often visible alongside the link. A short phrase shared on a call or in a separate message is usually more practical than a long string of symbols that people copy wrongly. If the audience changes over time, plan to rotate the password rather than leaving the same one in place for months."],
      },
      {
        heading: "Where Passwords Earn Their Place",
        body: ["A password adds a step for every visitor, so it is worth using where the material justifies it. Example situations:"],
        bullets: [
          "A proposal or price sheet written for one client",
          "A draft report shared for comment before publication",
          "Course materials for enrolled students only",
          "An internal onboarding pack for new starters",
          "A private event page for invited guests",
        ],
      },
      {
        heading: "Worked Example: An Agency Review Link",
        body: [
          "An illustrative agency sends a client a short link to a campaign draft hosted in its file storage. The link carries a password, given on the kick-off call, and an expiry set for the end of the review period.",
          "During the week, analytics show visits from a handful of unique visitors, which fits the client's review team. When the client asks to involve a wider group, the agency removes the password rather than sending a new link, and the draft becomes reachable by anyone with the address. If the wider group had included an external supplier, the agency could instead have changed the password and shared it only with those who needed it.",
        ],
      },
      {
        heading: "Combining A Password With Other Controls",
        body: [
          "A password rarely needs to stand alone. Adding an expiry means access ends on schedule even if the password spreads. A click limit, including a one-time link, suits material meant to be opened by one person. Country rules can keep visitors from unexpected regions out altogether. Because each control can be changed independently, you can tighten or relax protection as a project develops without touching the link itself.",
        ],
      },
    ],
    faqs: [
      { q: "Can I Use A Password On A Link Behind A QR Code?", a: "Yes. Scanning the code opens the short link, and the visitor is asked for the password before the redirect resolves. Share the password somewhere the intended audience will see it, rather than printing it beside the code." },
      { q: "What Should I Do If The Password Has Leaked?", a: "Change it and tell the people who still need access through a separate channel. If nobody should reach the destination any more, disable the link instead." },
      { q: "Can I Add A Password To A Link I Have Already Sent?", a: "Yes. The short link stays the same, and visitors will be asked for the password from then on." },
      { q: "Can I Change The Password Later?", a: "Yes. You can change or remove the password at any time without creating a new link." },
      { q: "Will I Still See Analytics For A Protected Link?", a: "Yes. Protected links continue to record analytics." },
      { q: "What Security Standard Is Used For Passwords?", a: "PRL.gg does not publish details of how link passwords are stored, so we make no specific claim about it here." },
      { q: "Does A Password Stop Someone Who Has The Destination's Direct Address?", a: "No. The password protects the route through the short link. Sensitive destinations should have their own access controls too." },
    ],
    related: ["security/how-password-protected-links-work", "security/changing-link-passwords", "security/secure-document-sharing", "product/link-security"],
    status: "verified",
  },
  {
    slug: "product/link-expiration",
    category: "security",
    template: "feature",
    title: "Link Expiration",
    seoTitle: "Expiring Short Links That Retire On Schedule",
    description: "Set an expiry date and time on a PRL.gg short link and it disables itself automatically. Extend or reactivate it later without issuing a new link.",
    eyebrow: "Expiry",
    intro: "Campaigns end, registration closes and offers run out, but links keep circulating. With PRL.gg you can give a link an expiry date and time, and it retires itself when that moment passes.",
    audience: "Marketers running time-bound offers, event organisers and anyone sharing temporary access.",
    intent: "commercial",
    capabilities: ["expiry", "link-status", "disable", "link-dashboard", "create-link-steps"],
    demo: "protection",
    sections: [
      {
        heading: "Set The End When You Create The Link",
        body: [
          "Link creation in PRL.gg includes a Scheduling step, where you can set an expiry date and time. Once it passes, PRL.gg disables the link automatically and its status changes to Expired. Nobody has to remember to switch it off.",
        ],
      },
      {
        heading: "What Visitors See",
        body: [
          "After expiry the link no longer redirects to its destination. The PRL.gg homepage demonstration shows an optional expiry notice page for visitors; the exact wording you see there is illustrative.",
          "Think about what late visitors should understand. For an ended promotion, they simply need to know it is over; for a closed form, they may need to know whom to contact.",
        ],
      },
      {
        heading: "Changed Plans Are Fine",
        body: [
          "If a campaign is extended, extend the link. If an expired link needs to work again, reactivate it. Either way, the address people already have stays the same, so there is nothing to resend.",
        ],
        bullets: [
          "Extend before expiry to keep a link running longer",
          "Reactivate after expiry to bring it back",
          "Disable manually if you need it to stop sooner",
        ],
      },
      {
        heading: "Keep An Eye On What Is Ending",
        body: [
          "The Links list 'At a glance' row includes links ending soon, so you can review upcoming expiries over the next week, month or quarter and decide which to let lapse and which to extend.",
        ],
        note: "Try the frontend preview on this page to see how an expiry is set. It does not create a real link.",
      },
      {
        heading: "Choosing A Sensible Expiry",
        body: ["The right expiry depends on what the link is for. A flash sale might end at midnight, a quote at the end of its validity period and a registration link at the published deadline. Check the time against your workspace timezone, which governs dates across the dashboard and reports. For links that sit behind printed material or QR codes, consider whether expiry is really what you want, or whether pointing the link at a newer page would serve late visitors better. Expiry can also be combined with a password on the same link."],
      },
      {
        heading: "Setting An Expiry Step By Step",
        steps: [
          { title: "Create The Link", body: "Enter the destination and slug, and add UTM tags if the link belongs to a campaign." },
          { title: "Open The Scheduling Step", body: "Choose the expiry date and time, checked against your workspace timezone." },
          { title: "Review", body: "Confirm the destination, protections and end date on the Review step before saving." },
          { title: "Watch The Ending-Soon Count", body: "The Links list shows links ending soon, so you get a reminder before the deadline arrives." },
        ],
        body: ["For an existing link, the expiry can be added or changed later from the dashboard."],
      },
      {
        heading: "Worked Example: A Weekend Sale",
        body: [
          "An illustrative homeware shop runs a weekend sale advertised by email, social posts and a window poster with a QR code. Each channel has its own short link, all grouped in one campaign and all set to expire at midnight on Sunday in the workspace timezone.",
          "On Saturday afternoon the shop decides to extend the sale by a day. It changes the expiry on each link to Monday night, and every email, post and poster keeps working without correction. On Tuesday morning, the links have expired by themselves, so nobody arriving from an old post is promised a discount that no longer applies.",
        ],
      },
      {
        heading: "Expiry Or Disable?",
        body: [
          "Both stop a link redirecting, but they suit different situations. Expiry is planned: you know the end in advance and want it to happen without anyone remembering. Disabling is immediate: something has changed and the link should stop now. Many teams use both, setting an expiry at creation and keeping the disable switch for the unexpected.",
        ],
      },
    ],
    faqs: [
      { q: "Who Can Set Or Change An Expiry?", a: "Roles decide who in the team can create, edit, disable or view links. The exact permissions of each role are not published, so check your workspace's Roles and access settings. Each change is recorded in the link's History." },
      { q: "Can An Expiring Link Sit Behind A QR Code?", a: "Yes. The code carries the short link, so printed material stops leading to the destination when the link expires. For material that will stay in circulation, consider pointing the link at an evergreen page instead." },
      { q: "Is An Expired Link The Same As A Deleted One?", a: "No. An expired link is disabled with the status Expired, and it can be extended or reactivated without issuing a new link." },
      { q: "What Happens When A Link Expires?", a: "PRL.gg disables it automatically and its status shows as Expired. Visitors are no longer redirected to the destination." },
      { q: "Can I Set A Time As Well As A Date?", a: "Yes. Expiry can be set with a date and time." },
      { q: "Can I Bring An Expired Link Back?", a: "Yes. You can extend or reactivate a link without issuing a new one." },
      { q: "How Do I See Which Links Are About To Expire?", a: "The Links list includes an 'At a glance' count of links ending soon." },
      { q: "Can I Combine Expiry With A Password?", a: "Yes. Protections can be combined on the same link." },
    ],
    related: ["security/extending-and-reactivating-links", "security/expiring-links-for-promotions", "security/expiring-registration-links", "security/link-status-explained", "product/link-security"],
    status: "verified",
  },
  {
    slug: "security/how-password-protected-links-work",
    category: "security",
    template: "topic",
    title: "How Password-Protected Links Work",
    seoTitle: "How Password-Protected Links Work For Visitors",
    description: "What a visitor experiences when opening a password-protected PRL.gg link, what the password protects, and what it cannot protect on its own.",
    eyebrow: "Passwords",
    intro: "From the sender's side, a password is a single setting. From the visitor's side, it is an extra step between the link and the page. Understanding that step helps you use it well.",
    audience: "Anyone deciding whether a password-protected link is the right way to share something.",
    intent: "informational",
    capabilities: ["password", "https", "analytics", "link-status"],
    sections: [
      {
        heading: "The Visitor's Journey",
        steps: [
          { title: "They Open The Short Link", body: "From an email, a message, a QR code or anywhere else, over HTTPS." },
          { title: "They Are Asked For The Password", body: "The redirect does not resolve until the password is entered." },
          { title: "They Continue To The Destination", body: "With the correct password, they are sent on to the page as normal." },
        ],
        body: ["The step is deliberately simple, so the right people are slowed down as little as possible."],
      },
      {
        heading: "What The Password Does",
        body: [
          "A password on a PRL.gg link controls whether someone can use that short link to reach the destination. It suits material that should not be openly reachable by anyone who happens to see or forward the link, such as a proposal, a draft or a private event page.",
          "The link's rules are applied before the visitor reaches the destination, and every hop is served over HTTPS.",
        ],
      },
      {
        heading: "What It Does Not Do",
        body: ["A link password is one layer, not the only one. Be clear about its limits."],
        bullets: [
          "It does not protect the destination page if someone already has its direct address",
          "It does not stop a person who knows the password from sharing it",
          "It does not replace access controls on the system that hosts the document",
        ],
        note: "PRL.gg does not publish how link passwords are stored or whether repeated attempts are limited, so this page makes no claim about either.",
      },
      {
        heading: "Seeing Who Arrived",
        body: [
          "Protected links still record analytics. You can see clicks, unique visitors, countries and devices, which helps you judge whether the intended audience has opened the link, or whether it has travelled further than expected.",
        ],
      },
      {
        heading: "Making The Step Painless For The Right People",
        body: ["The password step adds a moment of effort, so it helps to prepare the reader. Mention in your message that the link is protected and how they will receive the password. Keep the password simple to type on a phone. If you share the link through a QR code, put the password somewhere the intended audience will see it but passers-by will not, such as a separate email. When the protection is no longer needed, remove the password so later visitors are not held up unnecessarily."],
      },
      {
        heading: "Worked Example: A Password From Both Sides",
        body: [
          "An illustrative training provider sends course notes to a cohort through a protected short link. The sender sees one setting in the Security step, then the link's status shows as Protected in the dashboard.",
          "A learner taps the link in the welcome email. Instead of the notes, they see a request for the password, which arrived in a separate message from the course leader. They type it on their phone and continue to the notes as usual. A colleague who sees the link over their shoulder, but has not been told the password, cannot get through the short link.",
          "If the notes are hosted somewhere that anyone with the direct address can open, the colleague could still reach them by another route. That is why the provider also uses the sharing settings of its storage service, and never circulates the storage address itself.",
        ],
      },
      {
        heading: "Deciding Whether A Password Is The Right Tool",
        body: ["A password is one of several controls. These questions help decide whether it fits."],
        bullets: [
          "Is the audience a known group you can tell the password to? If not, consider whether the material should be shared at all",
          "Will access need to end on a date? Add an expiry alongside the password",
          "Should only one person ever open it? A click limit set to one may suit better",
          "Is the problem where visitors are, not who they are? Country rules may be more appropriate",
          "Does the destination have its own access controls? Use them as well for sensitive material",
        ],
      },
    ],
    faqs: [
      { q: "What Happens If A Visitor Enters The Wrong Password?", a: "They do not continue to the destination. PRL.gg's published information does not describe the wording shown or any limit on attempts, so we make no claim about either." },
      { q: "Can I Tell How Many People Reached The Password Step?", a: "Analytics record clicks and unique visitors on protected links. They do not, from the published information, separate visitors who entered the password from those who did not, so treat the figures as visits to the link." },
      { q: "Does The Visitor Need An Account To Enter The Password?", a: "The published product information describes only entering the password before the redirect, not signing in. Visitors are asked for the password itself." },
      { q: "Is The Connection Secure?", a: "PRL.gg serves every hop over HTTPS, with the link's rules applied before the visitor reaches the destination." },
      { q: "Can Someone Bypass The Password With The Destination Address?", a: "If they already have the destination's direct address, yes. Protect sensitive destinations at the source as well." },
      { q: "Are Attempts With The Wrong Password Limited?", a: "This is not described in PRL.gg's published information, so we do not claim it." },
      { q: "Will I Know If The Link Has Been Opened?", a: "Analytics continue to record visits to protected links, including devices and countries." },
    ],
    related: ["product/password-protection", "security/changing-link-passwords", "security/secure-document-sharing", "security/link-status-explained"],
    status: "verified",
  },
  {
    slug: "security/changing-link-passwords",
    category: "security",
    template: "topic",
    title: "Changing Link Passwords",
    seoTitle: "Change Or Remove A Link Password",
    description: "Rotate the password on a PRL.gg short link, or remove it, without issuing a new link. When to change a password and how to tell the right people.",
    eyebrow: "Passwords",
    intro: "A password is only as private as the people who know it. PRL.gg lets you change or remove a link's password at any time, so you can reset access without sending a new address.",
    audience: "People managing access to shared material over weeks or months.",
    intent: "informational",
    capabilities: ["password", "link-history", "analytics", "disable"],
    sections: [
      {
        heading: "Good Reasons To Change A Password",
        body: ["These are example situations where rotating the password makes sense:"],
        bullets: [
          "The password has been forwarded beyond the intended group",
          "A team member, client or partner no longer needs access",
          "Analytics show visits from countries or devices you did not expect",
          "A project has moved to a new phase with a different audience",
        ],
      },
      {
        heading: "Changing It",
        steps: [
          { title: "Open The Link", body: "Find it in the Links list by search, filter or campaign." },
          { title: "Set The New Password", body: "The short link stays the same; only the password changes." },
          { title: "Tell The People Who Still Need Access", body: "Share the new password through a separate channel from the link." },
        ],
        body: ["Anyone using the old password will no longer get through."],
      },
      {
        heading: "Removing It",
        body: [
          "When material becomes public, for example a proposal that has been accepted and announced, you can remove the password entirely. The same link then works for everyone, and earlier analytics stay with it.",
          "If, instead, nobody should reach the destination any more, disabling the link is usually clearer than leaving a password that nobody is meant to know.",
        ],
      },
      {
        heading: "Keeping Track Of Changes",
        body: [
          "Each PRL.gg link has a History showing who changed what and when. If several colleagues manage the same links, that record helps you confirm when a password was last updated and by whom, which is useful if someone reports they can no longer get in.",
        ],
        note: "PRL.gg does not publish whether link history displays the password value itself, so treat the password as something to share only with those who need it.",
      },
      {
        heading: "Planning Regular Rotation",
        body: ["For links that stay in use over a long period, such as a client portal or a shared resource for a group of partners, it can be worth agreeing a rhythm for changing the password, for example at the end of each project phase. Note who needs the new password before you change it, so nobody is locked out unexpectedly. Analytics are a useful prompt: a sudden rise in unique visitors or visits from unfamiliar countries suggests the password has travelled further than intended and should be changed sooner rather than later."],
      },
      {
        heading: "Worked Example: A Partner Leaves A Project",
        body: [
          "An illustrative consultancy shares a project workspace with three partner firms through one password-protected short link. When one firm's contract ends, the consultancy needs to stop that firm reaching the material without disrupting the other two.",
          "The project lead first notes who still needs access, then changes the password on the link and sends the new one to the two remaining firms by separate email. The short link they already have keeps working with the new password. The History records the change and who made it, so colleagues can see why the old password stopped working if anyone asks.",
          "Because the password protects only the route through the short link, the lead also reviews the sharing settings on the storage service, so the departing firm cannot reach the files by their direct address.",
        ],
      },
      {
        heading: "Mistakes To Avoid When Rotating",
        bullets: [
          "Changing the password before telling the people who still need it",
          "Sending the new password in the same message as the link",
          "Reusing an old password from an earlier phase of the project",
          "Choosing something hard to type on a phone, which leads to failed attempts and support requests",
          "Forgetting the storage service's own sharing settings for sensitive files",
        ],
        body: ["A rotation is a small task, but it touches everyone who uses the link. A little sequencing keeps it painless."],
      },
    ],
    faqs: [
      { q: "How Often Should I Rotate A Password?", a: "There is no fixed rule. Rotate when the audience changes, when a project moves to a new phase, or when analytics suggest the link has travelled further than intended. For long-running links, agreeing a regular point, such as each phase end, keeps it from being forgotten." },
      { q: "Can I Change The Password On A Link Behind A QR Code?", a: "Yes. The printed code carries the short link, which stays the same. Visitors who scan it will be asked for the new password from then on, so tell the intended audience before you change it." },
      { q: "Who In The Team Can Change A Link Password?", a: "Roles decide who can create, edit, disable or view links. PRL.gg does not publish the exact permissions of each role, so check your workspace's Roles and access settings." },
      { q: "Can I See When The Password Was Last Changed?", a: "Each link's History shows who changed what and when, which tells you when the link was last edited. PRL.gg does not publish whether the password value itself is displayed there." },
      { q: "Do I Need To Send A New Link After Changing The Password?", a: "No. The short link stays the same. Only the password is different." },
      { q: "What Happens To People Using The Old Password?", a: "They will need the new one to continue to the destination." },
      { q: "Can I Remove A Password Completely?", a: "Yes. Remove it and the link works for anyone who opens it." },
      { q: "Is Analytics History Kept When The Password Changes?", a: "Yes. Analytics belong to the link, so earlier visits remain." },
      { q: "Should I Change The Password Or Disable The Link?", a: "Change it if some people still need access. Disable the link if nobody should reach the destination." },
    ],
    related: ["product/password-protection", "security/how-password-protected-links-work", "security/revoking-access", "security/disabling-links"],
    status: "verified",
  },
  {
    slug: "security/secure-document-sharing",
    category: "security",
    template: "use-case",
    title: "Secure Document Sharing",
    seoTitle: "Share Documents Through Protected Short Links",
    description: "Send documents through a PRL.gg short link with a password, an expiry date or a click limit, and keep the ability to change or revoke access afterwards.",
    eyebrow: "Documents",
    intro: "Documents are usually shared as links to wherever they are stored. Putting a PRL.gg short link in front of that storage address adds controls you can adjust after the message has gone.",
    audience: "Teams sending contracts, reports, drafts, course materials or internal documents.",
    intent: "commercial",
    capabilities: ["password", "expiry", "click-limit", "disable", "destination-edit", "analytics"],
    sections: [
      {
        heading: "Why Put A Short Link In Front Of A Document",
        body: [
          "A storage address is often long and hard to read, and once it is in someone's inbox you cannot easily take it back. A short link is easier to recognise, and it lets you add or change protections later.",
        ],
        bullets: [
          "A password so only people who have been told it get through",
          "An expiry date so access ends on schedule",
          "A click limit, including a one-time link, for single-use access",
          "A disable switch for immediate withdrawal",
        ],
      },
      {
        heading: "An Example Workflow",
        body: ["The following is a hypothetical example of sending a quarterly report to a board."],
        steps: [
          { title: "Create A Short Link To The Report", body: "Use a readable slug so recipients recognise it." },
          { title: "Add A Password And An Expiry Date", body: "For instance, expiring a week after the meeting." },
          { title: "Send The Link And Password Separately", body: "So one forwarded message does not reveal both." },
          { title: "Check Analytics Before The Meeting", body: "See whether the link has been opened, and from which countries and devices." },
        ],
      },
      {
        heading: "Replacing A Document Without A New Link",
        body: [
          "If a corrected version is uploaded to a new address, edit the short link's destination. Everyone who already has the link reaches the new version, and the link's History records the change.",
        ],
      },
      {
        heading: "Keep The Storage Secure Too",
        body: [
          "A PRL.gg link controls the route through the short link. It does not change who can open the document at its storage address. For confidential material, use the sharing settings of the storage service as well, and avoid sending the direct address alongside the short link.",
        ],
        note: "PRL.gg does not host documents; it redirects to wherever your document lives.",
      },
      {
        heading: "Choosing The Right Protection For The Document",
        body: ["Not every document needs every control. A brochure for prospects may need nothing more than a readable link. A draft contract might suit a password and an expiry date tied to the negotiation. A file meant for one person only might suit a one-time link with a password. Matching the protection to the sensitivity of the material keeps the experience simple for recipients while still giving you a way to change or withdraw access later, without sending a new address."],
      },
      {
        heading: "A Sharing Checklist",
        body: ["Before sending a document through a short link, run through these points."],
        bullets: [
          "The storage service's own sharing settings match how sensitive the document is",
          "The short link's slug is recognisable but does not reveal confidential detail",
          "Test destination confirms the link opens the right file",
          "The password, if any, is ready to send through a separate channel",
          "The expiry matches how long recipients genuinely need access",
          "You know whether the link should be disabled, extended or repointed when the work ends",
        ],
      },
      {
        heading: "Worked Example: A Recruitment Pack",
        body: [
          "An illustrative HR team sends shortlisted candidates an interview pack. Each candidate gets their own short link to the same document, so the team can see which candidates have opened it. Each link expires the day after that candidate's interview.",
          "When the team spots an error in the pack, it uploads a corrected version and edits each link's destination. Candidates who open their link afterwards see the corrected file without receiving a new message. After interviews, the links expire on schedule, and the team uses the storage service to remove access at the source as well.",
          "Using separate links per candidate cost a few extra minutes of setup. In return, the team could see each candidate's link activity on its own and end each candidate's access at a different time.",
        ],
      },
    ],
    faqs: [
      { q: "What Should I Do When The Project Is Finished?", a: "Decide whether the document should stay reachable. If not, let the link expire or disable it, and remove sharing at the storage service as well. If it should remain available, consider removing the password so later readers are not held up." },
      { q: "Can One Link Lead To Several Documents?", a: "A short link redirects to a single address. If you need to share several files, point it at a page or shared location on your storage service that lists them; access to each file is then governed by that service's own settings." },
      { q: "Should Each Recipient Get Their Own Link?", a: "If you want to see whether each person opened the document, or end access for one person without affecting others, yes. Several slugs can point at the same document, and each reports separately." },
      { q: "Can I Restrict A Document Link By Country?", a: "Yes. Link protection can allow or block visitors by country. It can be combined with a password or an expiry on the same link." },
      { q: "Does PRL.gg Store My Documents?", a: "No. A short link redirects to the document's address on whatever service hosts it." },
      { q: "Can I Replace A Document After Sending The Link?", a: "Yes. Edit the short link's destination to point at the new version." },
      { q: "Can A Document Link Work Only Once?", a: "Yes. A click limit can make a one-time link that is disabled after a single click." },
      { q: "Can I See Whether The Document Has Been Opened?", a: "Analytics show clicks on the short link, with devices and countries. They do not show what happens inside the document." },
      { q: "Is The Document Itself Protected By The Link Password?", a: "Only the route through the short link. Use your storage service's own sharing controls as well." },
    ],
    related: ["product/password-protection", "security/one-time-links", "security/sharing-proposals-and-pricing", "security/revoking-access"],
    status: "verified",
  },
  {
    slug: "security/sharing-proposals-and-pricing",
    category: "security",
    template: "use-case",
    title: "Sharing Proposals And Pricing",
    seoTitle: "Share Proposals And Pricing With Protected Links",
    description: "Send proposals and price sheets through protected PRL.gg links with passwords and expiry dates, and see when a prospect has opened them.",
    eyebrow: "Sales",
    intro: "Proposals and price sheets are written for one reader and often travel further. PRL.gg links let sales teams share them with a password and an end date, and see when they have been opened.",
    audience: "Sales teams, agencies, consultants and freelancers.",
    intent: "commercial",
    capabilities: ["password", "expiry", "analytics", "destination-edit", "custom-slugs", "notifications"],
    sections: [
      {
        heading: "Why Sales Documents Need A Little Control",
        body: [
          "Pricing is commercially sensitive and time-bound. A quote valid for thirty days should not be reachable in six months, and a proposal written for one client should not quietly circulate to their competitors.",
          "Putting a short link in front of the document lets you add a password and an expiry date without changing how you write or store proposals.",
        ],
      },
      {
        heading: "Setting Up A Proposal Link",
        steps: [
          { title: "Choose A Clear Slug", body: "A hypothetical example is PRL.gg/proposal-northwind, so the client recognises it." },
          { title: "Add A Password", body: "Share it on the call or in a separate message." },
          { title: "Set An Expiry That Matches The Quote", body: "The link disables itself when the offer lapses." },
          { title: "Send It", body: "Copy the link or share it directly to email or messaging." },
        ],
        body: ["The client experiences a tidy link and a short password step."],
      },
      {
        heading: "Knowing When It Has Been Read",
        body: [
          "Analytics show when the link was clicked, how many unique visitors there were, and the devices and countries involved. Several visitors from one company might suggest the proposal is being discussed internally. Visits from unexpected countries might be a reason to change the password.",
          "PRL.gg also sends one daily notification summarising clicks across your links, which can be a gentle prompt to follow up.",
        ],
      },
      {
        heading: "Revisions And Extensions",
        body: [
          "If you revise the proposal, point the same link at the new version. If negotiations run longer than planned, extend or reactivate the link rather than sending a new address and confusing the thread.",
        ],
      },
      {
        heading: "Keeping The Team Consistent",
        body: ["When several people in a sales team send proposals, consistency helps. Agree a slug style so clients recognise your links, decide whether pricing documents always carry a password, and set expiry to match the validity stated in the proposal itself. Each link's History shows who changed it and when, and the Links list shows who created and last edited each one, which makes handovers between colleagues smoother when a deal changes hands or someone is away."],
      },
      {
        heading: "Worked Example: A Consultant's Quote",
        body: [
          "An illustrative freelance consultant sends a quote valid for thirty days. The short link uses a slug naming the client, carries a password given on the discovery call and expires at the end of the validity period in the workspace timezone.",
          "A week later, the daily notification shows clicks on the link, and analytics show three unique visitors on desktop devices, which suggests the quote is being discussed internally. The consultant follows up. When the client asks for a revised scope, the consultant uploads a new version and edits the link's destination, so the thread stays tidy and the same link carries the latest quote.",
          "Signals like these are hints rather than facts. Several visitors could be one person on several devices, so the consultant treats the numbers as a prompt for a conversation, not as proof of interest.",
        ],
      },
      {
        heading: "What To Measure, And What Not To Read Into It",
        bullets: [
          "Whether the link has been opened at all before a follow-up call",
          "Unique visitors, as a rough sign that the proposal has been shared internally",
          "Countries and devices, to spot circulation beyond the expected audience",
          "The click timeline, to see whether interest returns before a decision date",
          "Avoid treating clicks as reading time, agreement or intent to buy",
        ],
        body: ["Analytics describe visits to the link. They cannot show what happens inside the document or the conversation that follows."],
      },
    ],
    faqs: [
      { q: "Should The Slug Include The Client's Name?", a: "A recognisable slug helps the client trust the link, but consider whether the name itself is sensitive. If a deal is confidential, a neutral slug with a password is often the better balance." },
      { q: "Can I Restrict A Proposal To The Client's Country?", a: "Yes. Link protection can allow or block visitors by country. Remember that people travel, so a client reading on a business trip might be turned away; a password is often the simpler control." },
      { q: "What Happens If The Client Opens The Link After It Expires?", a: "PRL.gg has disabled it, so they are not redirected. If they still want the quote, you can extend or reactivate the link, ideally after checking the pricing is still valid." },
      { q: "Should Every Client Get A Separate Link?", a: "Yes, as a rule. A separate short link per client keeps each proposal's analytics apart and lets you change or end one client's access without affecting anyone else." },
      { q: "Can I Credit A Proposal Link To A Referrer?", a: "Links can be credited to referrers, affiliates and coupons, and the Links list shows a Credited to column. That suits deals introduced by a partner, so reports show which partner's introductions drew interest." },
      { q: "Can A Proposal Link Stop Working When The Quote Expires?", a: "Yes. Set an expiry date and time to match the quote, and PRL.gg disables the link automatically." },
      { q: "Can I Update A Proposal After Sending It?", a: "Yes. Edit the short link's destination to point at the revised document." },
      { q: "Will I Know If The Client Opened It?", a: "Analytics show clicks, unique visitors, devices and countries for the link." },
      { q: "Can I Extend A Proposal Link?", a: "Yes. Extend or reactivate it without issuing a new link." },
      { q: "Do Analytics Show Who Individually Opened The Link?", a: "Analytics report clicks, visitors, devices, browsers and countries, not personal identities." },
    ],
    related: ["security/secure-document-sharing", "product/password-protection", "product/link-expiration", "security/changing-link-passwords"],
    status: "verified",
  },
  {
    slug: "security/expiring-links-for-promotions",
    category: "security",
    template: "use-case",
    title: "Expiring Links For Promotions",
    seoTitle: "Expiring Links For Time-Limited Promotions",
    description: "Make promotional links end when the offer ends. PRL.gg disables expired links automatically, and lets you extend a sale without changing the link.",
    eyebrow: "Promotions",
    intro: "A promotion has an end date; the links that advertise it often do not. Setting an expiry on a PRL.gg link means the link stops when the offer stops, wherever it has been posted.",
    audience: "E-commerce, retail and marketing teams running sales, flash offers and seasonal campaigns.",
    intent: "commercial",
    capabilities: ["expiry", "campaigns", "multi-slugs", "analytics", "destination-edit", "crediting"],
    sections: [
      {
        heading: "The Problem With Links That Outlive Offers",
        body: [
          "Social posts, newsletters, partner sites and printed flyers keep links alive long after a sale ends. People who click them expect the discount they were promised, and an ended offer can lead to frustration and support requests.",
        ],
      },
      {
        heading: "Set The End Once, Everywhere",
        body: [
          "Set an expiry date and time on each promotional link when you create it. When that time passes, PRL.gg disables the link automatically. If you used separate links per channel, such as hypothetical slugs like flash-ig and flash-mail, give them all the same expiry so the offer ends consistently.",
          "Grouping the links in a campaign lets you read the whole promotion as one number, while each channel still reports on its own.",
        ],
      },
      {
        heading: "Options When Plans Change",
        bullets: [
          "Extend the link if the sale is extended",
          "Reactivate an expired link if the offer returns",
          "Change the destination to an evergreen page instead of letting it expire",
          "Disable the link early if stock runs out",
        ],
        body: ["None of these changes the link people already have."],
      },
      {
        heading: "Coupons And Credit",
        body: [
          "Campaigns in PRL.gg can carry a default coupon code, and links can be credited to coupons, referrers and affiliates. That keeps the promotional detail attached to the links and visible in reports, so you can see which channel or partner drove interest before the offer closed.",
        ],
        note: "Check your expiry time against your workspace timezone, which governs dates in the dashboard and reports.",
      },
      {
        heading: "Planning The Schedule In Advance",
        body: ["It is easier to set expiry while building the promotion than to chase links afterwards. When you create each promotional link, use the Scheduling step to set the end date and time in the same session as its UTM tags. If the promotion runs across email, social, partners and print, keep every link in one campaign so you can check that they all share the same expiry. The count of links ending soon in the Links list then gives you a final reminder before the offer closes, in case anything needs extending."],
      },
      {
        heading: "Worked Example: A Forty-Eight-Hour Flash Sale",
        body: [
          "An illustrative clothing brand runs a forty-eight-hour sale. It creates one short link per channel, for example flash-ig, flash-mail and flash-partner, all pointing at the sale page and grouped in a flash sale campaign with a default coupon code. Every link is set to expire at the same minute on the second evening.",
          "During the sale, each channel reports separately and the campaign shows the total. Partway through, stock of the headline item runs out, so the brand edits the destination of every link to a page showing the remaining reductions. When the deadline passes, all the links expire together, and an Instagram post seen days later no longer leads to a discount that has ended.",
        ],
      },
      {
        heading: "A Promotion Checklist",
        bullets: [
          "One short link per channel, grouped in a single campaign",
          "The same expiry date and time on every link, in the workspace timezone",
          "UTM tags and any coupon or referrer credit set during creation",
          "A decision on whether late visitors should see nothing or an evergreen page",
          "A check of the links ending soon count shortly before the offer closes",
          "A plan for who extends the links if the promotion is prolonged",
        ],
        body: ["Ten minutes spent on this list during setup saves a scramble when the offer closes."],
      },
    ],
    faqs: [
      { q: "Can Printed Promotions Use Expiring Links?", a: "Yes. Each short link comes with a QR code, so a flyer or window poster stops leading to the offer when the link expires. For material likely to stay on display, an evergreen destination may serve late scanners better." },
      { q: "Should I End The Sale On The Hour Or At Midnight?", a: "Whichever matches what you advertised. Check the time against your workspace timezone, and if customers span several timezones, state the timezone clearly in the promotion itself." },
      { q: "Should I Use A Click Limit Instead Of An Expiry?", a: "Use expiry when the offer ends at a time, and a click limit when it ends after a number of clicks. Clicks are not purchases, so a click limit is a rough cap rather than a way of limiting orders. PRL.gg does not describe how the two behave together on one link." },
      { q: "What Should I Measure During A Promotion?", a: "Clicks and unique visitors per channel, the campaign total, top coupons, referrers and affiliates where you have credited them, and the click timeline to see when interest peaks before the deadline." },
      { q: "Can Every Channel's Link End At The Same Moment?", a: "Yes. Give each link the same expiry date and time." },
      { q: "What If The Sale Is Extended?", a: "Extend the links. The addresses already posted stay the same." },
      { q: "Can I Send Late Visitors Somewhere Useful Instead?", a: "Yes. Rather than letting the link expire, change its destination to an evergreen page." },
      { q: "Which Timezone Applies To Expiry?", a: "Your workspace timezone setting affects link dates and report periods, so check it when scheduling." },
      { q: "Can I See Results After The Promotion Ends?", a: "Yes. Check in your workspace how expired links appear in reports." },
    ],
    related: ["product/link-expiration", "security/extending-and-reactivating-links", "qr-codes/qr-codes-for-retail-displays", "security/click-limits"],
    status: "verified",
  },
  {
    slug: "security/expiring-registration-links",
    category: "security",
    template: "use-case",
    title: "Expiring Registration Links",
    seoTitle: "Registration Links That Close On A Deadline",
    description: "Close registration on time with an expiring PRL.gg link. Set the deadline once, cap places with a click limit if needed, and reopen with a single change.",
    eyebrow: "Registration",
    intro: "Registration deadlines matter: for planning, for fairness and for capacity. A PRL.gg link with an expiry date and time closes the route to your sign-up form at exactly the moment you choose.",
    audience: "Event organisers, schools, training providers, clubs and recruitment teams.",
    intent: "commercial",
    capabilities: ["expiry", "click-limit", "analytics", "destination-edit", "qr"],
    sections: [
      {
        heading: "Close The Link Rather Than Only The Form",
        body: [
          "Many form tools can stop accepting responses, but someone still has to remember to do it. Setting an expiry on the short link that leads to the form means anyone arriving after the deadline will not get through to it, wherever the link was shared.",
        ],
      },
      {
        heading: "An Example Timeline",
        body: ["This is a hypothetical example for a training course."],
        steps: [
          { title: "Create The Link", body: "Point it at the registration form with a clear slug." },
          { title: "Set The Deadline", body: "Choose the closing date and time in the Scheduling step." },
          { title: "Share It Everywhere", body: "Email, social posts and a QR code on printed posters all use the same link." },
          { title: "Let It Close Itself", body: "PRL.gg disables the link once the deadline passes." },
        ],
      },
      {
        heading: "Late Changes",
        body: [
          "If you decide to accept late entries, extend the link or reactivate it after expiry. If you open a waiting list, change the destination to the waiting-list form, so people using the old link reach the right place.",
        ],
      },
      {
        heading: "Limiting By Number As Well As By Date",
        body: [
          "A click limit disables a link after a set number of clicks. It counts clicks on the link, not completed registrations, so it is a rough cap rather than a precise one. For fixed capacity, rely on your form's own limits and use the click limit as an extra safeguard if it suits.",
        ],
        note: "Analytics show how registration interest built up over time, which is helpful when setting the next deadline.",
      },
      {
        heading: "Communicating The Deadline",
        body: ["An expiring link works best when people know the deadline before they reach it. State the closing date and time clearly in the message, the poster and the form itself, and make sure the time matches your workspace timezone setting in PRL.gg. If you expect international registrants, consider naming the timezone explicitly. Afterwards, analytics show how clicks built up until the link expired, so you can see how many people arrived in the final days and plan reminders for next time."],
      },
      {
        heading: "Worked Example: A Club's Season Sign-Up",
        body: [
          "An illustrative running club opens registration for its spring season. It creates a short link to its sign-up form, sets an expiry for the published deadline, and uses the same link in its newsletter, on social media and as a QR code on a poster at the clubhouse.",
          "A week before the deadline, the club sees from the click timeline that interest has slowed, so it sends a reminder. On the closing evening, the link expires by itself. Two days later, the committee decides to accept a few late entries, reactivates the link with a new expiry at the end of the week, and posts a short note explaining the extension. When the season fills, the destination is changed to a waiting-list form.",
        ],
      },
      {
        heading: "Common Mistakes With Registration Links",
        bullets: [
          "Setting the expiry in a different timezone from the one advertised",
          "Closing the link but leaving a different, unprotected address to the form in circulation",
          "Relying on a click limit as if it counted completed registrations",
          "Forgetting that a poster's QR code closes at the same moment as the link",
          "Reopening without telling people the new deadline",
        ],
        body: ["Each of these is easy to avoid once you know to look for it."],
      },
    ],
    faqs: [
      { q: "What Should I Measure During Registration?", a: "Clicks and unique visitors on the registration link, the click timeline to see when interest rises and falls, and channels if each has its own slug. Compare these with completed registrations in your form tool, since clicks are not sign-ups." },
      { q: "Will Late Visitors See A Message?", a: "The PRL.gg homepage demonstrates an optional expiry notice page for visitors, with illustrative wording. If people need a specific explanation or contact, consider pointing the link at a closed-registration page instead of letting it expire." },
      { q: "Can I Schedule A Link To Open Later As Well As Close?", a: "PRL.gg's published information describes setting an expiry, not a future start time, so we do not claim scheduled opening. Share the link when registration opens." },
      { q: "Can I Protect A Registration Link With A Password?", a: "Yes. Protections can be combined, so a registration link for members only could carry a password as well as an expiry. Share the password through a separate channel from the link." },
      { q: "Can I Use Separate Links For Each Channel?", a: "Yes. Several slugs can point at the same form, each with the same expiry, so you can see whether interest came from the newsletter, social posts or the poster." },
      { q: "Will The Link Close At An Exact Time?", a: "You set an expiry date and time, and PRL.gg disables the link once it passes." },
      { q: "Can I Reopen Registration?", a: "Yes. Extend or reactivate the link without creating a new one." },
      { q: "Can A Printed Poster Use The Same Link?", a: "Yes. The link's QR code carries the short link, so the poster closes at the same time." },
      { q: "Does A Click Limit Equal A Capacity Limit?", a: "Not exactly. It counts clicks on the link, which may differ from completed registrations." },
      { q: "Can I Redirect Late Visitors To A Waiting List?", a: "Yes. Change the link's destination to the waiting-list page instead of letting it expire." },
    ],
    related: ["product/link-expiration", "security/click-limits", "qr-codes/qr-codes-for-event-signage", "security/extending-and-reactivating-links"],
    status: "verified",
  },
  {
    slug: "security/extending-and-reactivating-links",
    category: "security",
    template: "topic",
    title: "Extending And Reactivating Links",
    seoTitle: "Extend Or Reactivate An Expired Link",
    description: "Push back a PRL.gg link's expiry or bring an expired link back to life without reissuing it. The same address, the same analytics, a new end date.",
    eyebrow: "Expiry",
    intro: "Expiry dates are decided in advance, and plans move. PRL.gg lets you extend a link before it ends or reactivate it afterwards, so the address people already have keeps working.",
    audience: "Anyone using expiring links for offers, access or deadlines.",
    intent: "informational",
    capabilities: ["expiry", "link-status", "link-history", "analytics", "link-dashboard"],
    sections: [
      {
        heading: "Extending Before The Deadline",
        body: [
          "If a campaign is running longer than planned, change the link's expiry to a later date and time. Nothing visible changes for visitors; the link simply keeps working until the new deadline.",
          "The 'links ending soon' figure in the Links list helps you spot candidates before they lapse.",
        ],
      },
      {
        heading: "Reactivating After The Deadline",
        body: [
          "Once a link expires, PRL.gg disables it and its status shows as Expired. You can reactivate it without reissuing it. People who saved the link, printed it or bookmarked it can use it again straight away.",
        ],
      },
      {
        heading: "Why Not Create A New Link",
        body: ["Reusing the original link has practical advantages:"],
        bullets: [
          "Printed material and QR codes keep working",
          "Posts and emails already sent do not need correcting",
          "Analytics stay on one link, before and after the gap",
          "The link's History shows the expiry change alongside everything else",
        ],
      },
      {
        heading: "When Reactivation Is The Wrong Choice",
        body: [
          "If the original offer, document or form should not return, reactivating the link may confuse people who see old posts. Consider pointing the link at a new destination first, or creating a separate link for the new campaign so each reports on its own.",
        ],
        note: "Set the new expiry at the same time as reactivating, unless the link should now run indefinitely.",
      },
      {
        heading: "Keeping The Team Informed",
        body: ["When one person extends or reactivates a link, others who rely on it may not know. A quick note to colleagues avoids confusion, and the link's History provides the record: who made the change, when, and what the expiry was before. For campaigns, it can help to agree that whoever owns a campaign also owns decisions about extending its links. That avoids two people making different choices about the same offer, and it keeps the reporting period clear when you later compare results."],
      },
      {
        heading: "Reactivating Step By Step",
        steps: [
          { title: "Find The Link", body: "Search the Links list, or look for the Expired status." },
          { title: "Check The Destination", body: "Make sure the page still exists and still matches what people expect; use Test destination if in doubt." },
          { title: "Set A New Expiry Or None", body: "Decide whether the link should end again on a new date or run without an end." },
          { title: "Reactivate", body: "The same address works again straight away, including any QR code that carries it." },
          { title: "Tell The People Affected", body: "A short note avoids confusion for colleagues and for anyone who saw the link stop." },
        ],
        body: ["Treat reactivation as a fresh decision rather than an undo, and check each part before switching the link back on."],
      },
      {
        heading: "Worked Example: A Webinar Replay",
        body: [
          "An illustrative software company shares a webinar registration link that expires when the session starts. Afterwards, it decides to offer the recording. Rather than issuing a new address, it edits the link's destination to the replay page, reactivates the link and sets a fresh expiry for a month later.",
          "Everyone who saved the original link, including people who scanned a QR code on an event flyer, now reaches the replay. The History shows both changes, and the company can compare interest in the live session with interest in the replay on the same link's timeline.",
        ],
      },
    ],
    faqs: [
      { q: "Who Can Extend Or Reactivate Links?", a: "Roles decide who can create, edit, disable or view links. PRL.gg does not publish the exact permissions of each role, so check your Roles and access settings to see who in your workspace can make the change." },
      { q: "How Do I Spot Links That Are About To Expire?", a: "The At a glance row on the Links list includes links ending soon, over 7, 30 or 90 days. Reviewing it regularly lets you extend the right links before they lapse rather than reactivating them afterwards." },
      { q: "Will Visitors Notice The Link Was Briefly Expired?", a: "Anyone who tried the link while it was expired was not redirected. Once reactivated, it works as before. If the gap was long, a short note to your audience can explain that it is available again." },
      { q: "Can I Extend A Link With No New End Date?", a: "You can choose whether to set a new expiry when extending or reactivating. If the link should run indefinitely, leave it without an end and review it from time to time." },
      { q: "Does Reactivating Change The QR Code?", a: "No. The QR code carries the short link, which stays the same. Once reactivated, scanning the existing code reaches the destination again." },
      { q: "Do I Lose Analytics When Reactivating?", a: "No. Analytics remain on the same link." },
      { q: "Can I Reactivate A Link That Was Disabled Manually?", a: "Yes. A disabled link can be switched back on." },
      { q: "Is The Change Recorded?", a: "Each link's History records who changed what, when, and what it was before." },
      { q: "Should I Extend Or Create A New Link?", a: "Extend if it is the same offer or access. Create a new link if it is a new campaign you want to measure separately." },
      { q: "Can I Reactivate A Link That Sits Behind A Printed QR Code?", a: "Yes. The QR code carries the short link, so once the link is reactivated, scanning the printed code reaches the destination again. Consider updating the destination at the same time if the original page has changed." },
    ],
    related: ["product/link-expiration", "security/link-status-explained", "security/expiring-links-for-promotions", "security/disabling-links"],
    status: "verified",
  },
  {
    slug: "security/one-time-links",
    category: "security",
    template: "topic",
    title: "One-Time Links",
    seoTitle: "One-Time Links That Work For A Single Click",
    description: "Create a PRL.gg short link that disables itself after one click. When single-use links help, how they behave, and what to watch out for before sending.",
    eyebrow: "Click Limits",
    intro: "Some links should be used once and then stop. A PRL.gg click limit set to a single click turns a short link into a one-time link that disables itself after it has been opened.",
    audience: "People sending single-use access, private downloads or personal invitations.",
    intent: "informational",
    capabilities: ["click-limit", "disable", "link-status", "analytics", "password"],
    sections: [
      {
        heading: "How A One-Time Link Behaves",
        body: [
          "A click limit disables a link after a set number of clicks. Set that number to one and the first click goes through; after that, the link is disabled and further visitors are not redirected.",
          "PRL.gg counts a short link opened once as one click, even if the browser prefetches it or restores a sleeping tab. That matters for one-time links, because a background preview should not use up the single click.",
        ],
      },
      {
        heading: "Where Single-Use Links Fit",
        body: ["Example situations:"],
        bullets: [
          "A personal invitation to one person",
          "A private download meant for a single recipient",
          "A link to a sensitive document for one reader",
          "A one-off voucher or entry link",
        ],
      },
      {
        heading: "Things To Check Before Sending",
        body: [
          "A one-time link is unforgiving. If the recipient opens it on a phone and then wants to read it again on a laptop, the second attempt will not work. Tell recipients what to expect, or allow two or three clicks instead of one.",
          "Some email and messaging services may open links to check them. PRL.gg's handling of prefetching reduces the effect of browsers doing this, but it is sensible to test with the channel you plan to use.",
        ],
        note: "Combine a one-time link with a password when the content is sensitive, so a forwarded message alone is not enough.",
      },
      {
        heading: "If It Is Used Up Too Early",
        body: [
          "A link disabled by its click limit can be switched back on, so a mistake is recoverable. Before doing so, ask the intended recipient whether they opened it, so you know whether the click was theirs or whether the link reached someone else.",
        ],
      },
      {
        heading: "Sending A One-Time Link Step By Step",
        steps: [
          { title: "Create The Link", body: "Point it at the material and choose a slug that the recipient will recognise without revealing anything sensitive." },
          { title: "Set The Click Limit To One", body: "Add a password as well if a forwarded message should not be enough to get through." },
          { title: "Test The Channel, Not The Link", body: "Send a test link with the same settings to yourself through the same channel, to check that nothing opens it before you do." },
          { title: "Brief The Recipient", body: "Tell them it works once, so they open it on the device where they want to read or save the material." },
          { title: "Send", body: "Share the link, and the password separately if there is one." },
        ],
        body: ["Testing with a separate link matters, because opening the real one would use up its only click."],
      },
      {
        heading: "Worked Example: A Signed Contract Copy",
        body: [
          "An illustrative solicitor's office sends a client a copy of a signed agreement through a one-time short link with a password given by phone. The client is told to open it on the computer where they keep their records.",
          "The client opens it, downloads the file, and the link disables itself. A week later, the client's assistant finds the old email and tries the link; it no longer redirects, which is exactly the intended outcome. If the client had needed a second copy, the office could have issued a fresh one-time link rather than reopening the first.",
        ],
      },
      {
        heading: "Alternatives To A Strict Single Click",
        body: ["If a single click feels too strict, there are softer options. A small click limit, such as three, allows for a recipient opening the link on more than one device. An expiry date limits access by time instead of by use. A password restricts access to people who have been told it, however many times they open the link. These protections can be combined, so you can choose the balance between convenience for the recipient and control for you that suits each situation."],
      },
    ],
    faqs: [
      { q: "How Do I Make A One-Time Link?", a: "Set a click limit of one on the link. It is disabled automatically after the first click." },
      { q: "Will A Link Preview Use Up The Click?", a: "PRL.gg counts a link opened once as one click and does not add clicks for browser prefetching or restored tabs. Test with your chosen channel to be sure." },
      { q: "Can I Reset A One-Time Link?", a: "A disabled link can be switched back on. Confirm with the recipient first, and consider sending a fresh one-time link instead so each use has its own record." },
      { q: "Can I See Whether The One Click Came From The Right Person?", a: "Analytics record clicks with devices, browsers and countries, which can hint at whether the visit fits the recipient. They do not identify individuals, so confirm with the recipient if it matters." },
      { q: "Is A One-Time Link Suitable For A Group?", a: "Not usually. With a limit of one, only the first person gets through. For a group, give each person their own one-time link, or use a password so everyone who has been told it can open the link." },
      { q: "Can I Allow More Than One Click?", a: "Yes. Click limits can be set to any number that suits you." },
      { q: "Can A One-Time Link Also Have A Password?", a: "Yes. Protections can be combined on the same link." },
    ],
    related: ["security/click-limits", "security/secure-document-sharing", "product/password-protection", "security/disabling-links"],
    status: "verified",
  },
  {
    slug: "security/click-limits",
    category: "security",
    template: "topic",
    title: "Click Limits",
    seoTitle: "Click Limits: Cap How Often A Link Is Used",
    description: "Set a click limit on a PRL.gg short link and it disables itself after that many clicks. How click limits are counted and when to use them.",
    eyebrow: "Click Limits",
    intro: "An expiry date ends a link at a moment in time. A click limit ends it after a number of uses. PRL.gg lets you set a click limit on any link, from a single click upwards.",
    audience: "Teams offering limited places, limited stock or limited access through links.",
    intent: "informational",
    capabilities: ["click-limit", "analytics", "expiry", "link-status", "disable"],
    sections: [
      {
        heading: "What A Click Limit Does",
        body: [
          "When a link reaches its click limit, PRL.gg disables it. The address stays the same, but visitors are no longer redirected to the destination. A limit of one creates a one-time link.",
        ],
      },
      {
        heading: "How Clicks Are Counted",
        body: [
          "PRL.gg counts a short link opened once as one click. Browser prefetching and restoring a sleeping tab do not add extra clicks, which keeps the count closer to real use.",
          "A click is still not the same thing as an outcome. One person might click twice; a click does not mean a form was completed or a purchase made. Choose the number with that in mind.",
        ],
      },
      {
        heading: "Example Uses",
        body: ["These are illustrative scenarios:"],
        bullets: [
          "A limited batch of free trial invitations",
          "Early access for the first group of visitors",
          "A download shared with a small, known group",
          "A safety cap on a link that should never be heavily used",
        ],
      },
      {
        heading: "Click Limits With Other Protections",
        body: [
          "A click limit can be combined with a password or country rules. PRL.gg does not publish how a click limit and an expiry date interact on the same link, so if a link needs both a time limit and a use limit, test the behaviour before relying on it. Use analytics to watch how quickly clicks are accumulating, and adjust the limit or switch the link back on if it ends sooner than intended.",
        ],
        note: "If you need an exact number of sign-ups or sales, use the limits in the system that handles them. A click limit is a useful additional control.",
      },
      {
        heading: "Choosing The Number",
        body: ["Start from what you are trying to protect. If you are sharing with a known group, allow a little more than the group size, since people sometimes open links twice or on different devices. If the limit is a safety cap on a link that should rarely be used, set it comfortably above expected traffic so it only triggers when something unusual happens. Unique visitors in analytics give a sense of how many different people are clicking, which is a useful reference when adjusting the limit later."],
      },
      {
        heading: "Worked Example: A Limited Trial Batch",
        body: [
          "An illustrative software start-up has fifty free trial places for a community newsletter. It creates a short link to the trial sign-up page with a click limit of seventy, allowing for people who click but do not finish, and relies on the sign-up form itself to stop at fifty accounts.",
          "Over two days, the click timeline shows how quickly the link is used. When it reaches seventy clicks, PRL.gg disables it, and later readers of the newsletter are not redirected to a page that has already filled. Because the start-up kept the precise cap in its own sign-up system, the click limit worked as intended: a backstop rather than the main control.",
        ],
      },
      {
        heading: "Common Mistakes",
        bullets: [
          "Setting the limit equal to the number of places, so people who click without finishing use up the link",
          "Treating clicks as sign-ups or sales in reporting",
          "Forgetting that several people sharing one device or one forwarded message will each add clicks",
          "Using a click limit where a password would better restrict who gets through",
          "Switching a link back on without first reviewing why it reached its limit",
        ],
        body: ["A click limit is simple to set, which makes it easy to set without thinking through what a click represents."],
      },
    ],
    faqs: [
      { q: "What Happens When The Limit Is Reached?", a: "PRL.gg disables the link, and visitors are no longer redirected." },
      { q: "Do Repeat Clicks From The Same Person Count?", a: "A link opened once counts as one click, but separate clicks are counted. Analytics also show unique visitors." },
      { q: "Can I Raise The Limit After It Is Reached?", a: "A disabled link can be switched back on. Review the link's settings before doing so." },
      { q: "Can I Use An Expiry Date And A Click Limit Together?", a: "PRL.gg does not publish how the two interact on one link, so we make no claim about it. If you need both a time limit and a use limit, ask the PRL.gg team or test the behaviour first." },
      { q: "Can A Click Limit Sit On A Link Behind A QR Code?", a: "Yes. Scans are clicks on the short link, so they count towards the limit. Be cautious with printed material, since a poster that stops working after a set number of scans may confuse people who see it later." },
      { q: "What Should I Measure On A Limited Link?", a: "Clicks against the limit, unique visitors to see how many different people are using it, and the click timeline to judge when the limit is likely to be reached." },
      { q: "How Do I Choose A Sensible Limit?", a: "Start from the size of the intended audience and add a margin for people opening the link twice or on a second device. For a safety cap, set the limit well above expected traffic so it only triggers when something unusual happens." },
      { q: "Is A Click Limit The Same As A Sales Cap?", a: "No. It limits clicks on the link, not completed actions on the destination." },
    ],
    related: ["security/one-time-links", "product/link-expiration", "product/link-security", "security/expiring-registration-links"],
    status: "verified",
  },
  {
    slug: "security/country-restrictions",
    category: "security",
    template: "topic",
    title: "Country Restrictions",
    seoTitle: "Allow Or Block Countries On A Short Link",
    description: "Use country rules on a PRL.gg short link to allow or block visitors by country. When regional rules help, and how to check them against analytics.",
    eyebrow: "Country Rules",
    intro: "Not every link is meant for every region. PRL.gg link protection can allow or block visitors by country, so a link only leads to its destination where you intend it to.",
    audience: "Teams with regional offers, licensing restrictions or audiences in specific markets.",
    intent: "informational",
    capabilities: ["geo-rules", "analytics", "multi-slugs", "https"],
    sections: [
      {
        heading: "Two Ways To Set A Rule",
        body: ["Country rules work in one of two directions:"],
        bullets: [
          "Allow: only visitors from the countries you choose reach the destination",
          "Block: visitors from the countries you choose do not reach the destination",
        ],
      },
      {
        heading: "When Country Rules Make Sense",
        body: [
          "Allow lists suit offers that are only valid in particular markets, such as a promotion for one country's customers. Block lists suit links that should be available widely but not in a few specific places, for example where a product is not sold.",
          "If different regions need different pages rather than a yes or no, it is often clearer to create a separate short link for each region, each with its own destination and its own analytics.",
        ],
      },
      {
        heading: "Checking Rules With Analytics",
        body: [
          "PRL.gg analytics include countries, and every Analytics tab has a country filter. Before setting a rule, look at where the link's visitors actually come from. After setting it, watch the figures to make sure the rule behaves as you expect.",
        ],
      },
      {
        heading: "Limits To Keep In Mind",
        body: [
          "Country rules are applied before the visitor reaches the destination, like other link rules. As a general point about the web, a visitor's country is inferred from their connection, so people travelling or using services that route traffic through other countries may be identified differently from where they physically are.",
        ],
        note: "Country rules are a convenience and a control, not a legal compliance tool. If a restriction has legal weight, enforce it on the destination as well.",
      },
      {
        heading: "Setting Up A Country Rule",
        body: ["Begin with the link's existing analytics if it has been in use, or with your knowledge of the intended audience if it is new. Decide whether an allow list or a block list describes your intention more simply, since a short allow list is usually easier to maintain than a long block list. Apply the rule, then keep watching the country figures for a few days. If legitimate visitors appear to be turned away, adjust the rule rather than removing it outright."],
      },
      {
        heading: "Worked Example: A Single-Market Offer",
        body: [
          "An illustrative online grocer runs a delivery offer that only applies in one country. Its newsletter is read internationally, so it sets an allow rule on the offer link for that country alone. Readers elsewhere are not redirected to an offer they could not use.",
          "Before applying the rule, the grocer checks the link's country analytics from a previous, similar campaign to see where clicks usually come from. After launch, it watches the country filter for a few days. A handful of visits from a neighbouring country turn out to be customers near the border using mobile networks, which prompts the grocer to explain the offer's coverage more clearly in the next email rather than loosening the rule.",
        ],
      },
      {
        heading: "Common Mistakes",
        bullets: [
          "Using a long block list where a short allow list would be simpler to maintain",
          "Treating a country rule as a legal or licensing safeguard on its own",
          "Forgetting that travellers and some network setups may appear to be in a different country",
          "Setting a rule without first checking where the link's visitors really come from",
          "Restricting a link that sits behind printed material distributed across borders",
        ],
        body: ["Country rules are most useful when they are narrow, deliberate and checked against real traffic."],
      },
    ],
    faqs: [
      { q: "Should A QR Code On Printed Material Use Country Rules?", a: "Only with care. Printed material can travel further than expected, and a code that works in one country but not another may confuse people. Separate printed runs with their own short links are often clearer." },
      { q: "Can I Check Whether A Rule Is Turning Away Real Customers?", a: "Watch the country filter in analytics after applying the rule, and listen for customer reports. If legitimate visitors seem affected, adjust the rule rather than removing it entirely." },
      { q: "Do Country Rules Replace A Password?", a: "No. They answer different questions: a country rule is about where visitors are, a password about who they are. The two can be combined on the same link." },
      { q: "What Do Blocked Visitors See?", a: "They are not redirected to the destination. PRL.gg's published information does not describe the wording of any message shown to them, so we make no claim about it." },
      { q: "Can Country Rules Be Changed After A Link Is Shared?", a: "Yes. Like other protections, they are set on the link and can be adjusted later without changing the address people already have." },
      { q: "Can I Allow Only Certain Countries?", a: "Yes. PRL.gg link protection can allow or block visitors by country." },
      { q: "Can I See Which Countries Visit A Link?", a: "Yes. Analytics report countries, and every Analytics tab has a country filter." },
      { q: "Are Country Rules Perfectly Accurate?", a: "Country is inferred from a visitor's connection, so travellers and some network setups may appear elsewhere." },
      { q: "Should I Use One Link With Rules Or Several Links?", a: "Use rules to permit or deny access. Use separate links when regions need different destinations." },
      { q: "Can I Combine Country Rules With A Password?", a: "Yes. Protections can be combined on the same link." },
    ],
    related: ["product/link-security", "security/revoking-access", "security/click-limits", "product/password-protection"],
    status: "verified",
  },
  {
    slug: "security/disabling-links",
    category: "security",
    template: "topic",
    title: "Disabling Links",
    seoTitle: "Disable A Short Link Instantly",
    description: "Switch any PRL.gg short link off instantly, and back on when you are ready. When disabling is the right choice and how it differs from expiry or deletion.",
    eyebrow: "Disable",
    intro: "Sometimes a link needs to stop now, not at a scheduled date. PRL.gg lets you switch any link off instantly, and its status changes to Disabled.",
    audience: "Anyone responsible for links that might need to be withdrawn quickly.",
    intent: "informational",
    capabilities: ["disable", "link-status", "link-history", "team", "expiry"],
    sections: [
      {
        heading: "What Happens When You Disable A Link",
        body: [
          "A disabled link no longer redirects visitors to its destination. The short link and its settings remain in your dashboard, and the link can be switched back on later.",
        ],
      },
      {
        heading: "Situations That Call For It",
        body: ["Example situations where an immediate stop helps:"],
        bullets: [
          "A link was shared publicly by mistake",
          "The destination contains an error that needs fixing",
          "Stock has run out before a promotion's planned end",
          "A partner relationship has ended",
          "Something about the link's traffic looks wrong",
        ],
      },
      {
        heading: "Disable, Expire Or Edit",
        body: [
          "These controls overlap, so it helps to choose deliberately. Disable when you need the link to stop now and may want it back. Set an expiry when you know in advance when it should end. Edit the destination when the link should keep working but lead somewhere else, which is often kinder to visitors holding printed material.",
        ],
      },
      {
        heading: "Who Can Disable Links",
        body: [
          "In PRL.gg, team roles are used to decide who can create, edit, disable or view links, so the ability to switch links off can be kept to the right people. Each link's History records who changed what and when, so a disabled link is never a mystery.",
        ],
        note: "Disabling the short link does not take down the destination page. If the page itself must be removed, do that where it is hosted.",
      },
      {
        heading: "After You Have Disabled A Link",
        body: ["Disabling buys time. Once the immediate issue is contained, decide what should happen next. If the destination had an error, fix it and switch the link back on. If the link should never return, leave it disabled rather than deleting anything you may want to refer to later. If people with printed material or saved messages still need somewhere to go, consider pointing the link at a suitable page and re-enabling it. Telling colleagues why a link was disabled saves someone else switching it back on without knowing the reason."],
      },
      {
        heading: "Worked Example: A Link Posted By Mistake",
        body: [
          "An illustrative events team accidentally posts an internal planning link, meant for suppliers, in a public social media reply. Within minutes, a colleague notices and disables the link from the dashboard. Its status changes to Disabled, and anyone clicking from the post is no longer redirected.",
          "With the immediate problem contained, the team deletes the post, adds a password to the link, and switches it back on. Suppliers receive the password by email and carry on using the same address. The link's History shows who disabled it, who added the password and when, which makes the incident easy to explain to the rest of the team.",
        ],
      },
      {
        heading: "A Short Incident Checklist",
        steps: [
          { title: "Disable", body: "Stop the link first if there is any doubt; you can always switch it back on." },
          { title: "Find The Cause", body: "Work out where the link was shared or what is wrong with the destination." },
          { title: "Fix It", body: "Correct the destination, add a password, adjust country rules or remove the public post." },
          { title: "Decide Its Future", body: "Re-enable it, repoint it, or leave it disabled for good." },
          { title: "Tell The Team", body: "Share what happened so nobody reverses the decision without the context." },
        ],
        body: ["The order matters: stopping first, then investigating, keeps a small problem from growing while you look into it."],
      },
    ],
    faqs: [
      { q: "Is Disabling Permanent?", a: "No. A disabled link can be switched back on." },
      { q: "Can I Find All My Disabled Links?", a: "Each link shows its status at a glance in the Links list, so Disabled links are easy to spot while reviewing. Read each one's History before re-enabling it." },
      { q: "What Do Visitors See When They Open A Disabled Link?", a: "They are not redirected to the destination. PRL.gg's published information does not describe the exact page shown, so we make no claim about its wording." },
      { q: "Should I Disable A Link Behind Printed Material?", a: "Only if the printed codes should genuinely stop working. If people may still scan them in good faith, pointing the link at a current or explanatory page is often kinder than switching it off." },
      { q: "Can I Disable A Link On A Schedule?", a: "Use an expiry date and time for that. PRL.gg disables the link automatically once it passes, and the status shows as Expired rather than Disabled." },
      { q: "Does Disabling A Link Take Down The Destination Page?", a: "No. It stops the short link redirecting. The page itself stays wherever it is hosted, so remove or protect it there if needed." },
      { q: "Can I Disable Many Links At Once?", a: "PRL.gg's published information describes switching any link off instantly. It does not describe a bulk disable action, so plan to work link by link for now." },
      { q: "Does A Disabled Link Affect Its QR Code?", a: "The code still scans, but visitors are not redirected while the link is disabled." },
      { q: "Can I See Who Disabled A Link?", a: "Yes. The link's History shows who changed what, and when." },
      { q: "Is Disabling Better Than Deleting A Link?", a: "Disabling keeps the link and its settings in your dashboard, and lets you switch it back on. That is usually the safer choice when you are unsure whether the link will be needed again." },
    ],
    related: ["security/revoking-access", "security/link-status-explained", "security/extending-and-reactivating-links", "security/team-permissions"],
    status: "verified",
  },
  {
    slug: "security/revoking-access",
    category: "security",
    template: "topic",
    title: "Revoking Access",
    seoTitle: "Revoke Access To A Shared Short Link",
    description: "A link has reached the wrong people. Compare your options in PRL.gg: disable it, add or change a password, restrict countries, or change the destination.",
    eyebrow: "Access",
    intro: "Links travel. When one reaches people it was not meant for, PRL.gg gives you several ways to respond, each suited to a different situation.",
    audience: "Anyone dealing with a link that has been shared further than intended.",
    intent: "informational",
    capabilities: ["disable", "password", "geo-rules", "destination-edit", "click-limit", "analytics", "link-history"],
    sections: [
      {
        heading: "First, Look At What Happened",
        body: [
          "Open the link's analytics. Clicks, unique visitors, referrers, countries and the click timeline usually show whether the link has spread, where it went and when. That tells you how urgent the response needs to be and which option fits.",
        ],
      },
      {
        heading: "Your Options",
        body: ["Each of these changes access without changing the link that was shared."],
        bullets: [
          "Disable the link to stop all access immediately",
          "Add a password, or change the existing one, so only people you tell can continue",
          "Restrict countries if the unwanted traffic is concentrated in one region",
          "Change the destination to a neutral page if the original content should not be reachable",
          "Set a click limit or an expiry to wind access down",
        ],
      },
      {
        heading: "A Sensible Order",
        steps: [
          { title: "Stop The Exposure", body: "Disable the link if there is any doubt." },
          { title: "Restore Access For The Right People", body: "Add or change a password, then switch the link back on." },
          { title: "Tell The Intended Audience", body: "Send the new password separately." },
          { title: "Fix The Source", body: "If the destination itself is sensitive, tighten access where it is hosted." },
        ],
        body: ["This is an example sequence; adapt it to how sensitive the material is."],
      },
      {
        heading: "What A Link Cannot Take Back",
        body: [
          "Revoking access through PRL.gg stops future visits via the short link. It cannot recall a document someone has already downloaded, or a destination address someone has already copied. For sensitive material, use protections from the start rather than only after a problem.",
        ],
        note: "Every change appears in the link's History, which helps if you need to explain what was done and when.",
      },
      {
        heading: "Preventing The Next Occurrence",
        body: ["Once the immediate situation is handled, it is worth asking how the link escaped. Was it sent to a wider list than intended, posted in a public channel, or forwarded by a recipient? For future links of the same kind, consider adding a password or an expiry date from the start, using a click limit for single recipients, and sharing passwords separately from links. Team roles can also limit who is able to create and edit sensitive links in the first place."],
      },
      {
        heading: "Matching The Response To The Situation",
        body: ["Different problems call for different tools. These pairings are a starting point."],
        bullets: [
          "A private link appeared in a public post: disable first, then add a password before re-enabling",
          "One former partner should lose access, others keep it: change the password and tell only those who remain",
          "Unwanted traffic from one region: apply a country rule and watch the country filter",
          "The content itself is now wrong or withdrawn: change the destination to a neutral or updated page",
          "Access should simply taper off: set an expiry date for a sensible point in the near future",
        ],
      },
      {
        heading: "Worked Example: A Forwarded Price List",
        body: [
          "An illustrative wholesaler shares a trade price list with approved stockists through a password-protected short link. A stockist forwards both the link and the password to a wider industry mailing list. The wholesaler notices a sudden rise in unique visitors and referrers it does not recognise in the link's analytics.",
          "It disables the link straight away, changes the password, and switches the link back on. Approved stockists receive the new password by separate email, and the same link keeps working for them. The wholesaler also sets an expiry for the end of the pricing season, so the list will not stay reachable indefinitely, and agrees with the stockist that passwords should not be forwarded.",
          "What the wholesaler cannot do is recall copies already downloaded by people on the mailing list. That limit is a reason to judge, at the outset, whether a price list should be downloadable at all.",
        ],
      },
    ],
    faqs: [
      { q: "Does Revoking Access Remove The Link's Record?", a: "No. Disabling, changing a password or adding a rule changes how the link behaves; the link and its settings remain in your dashboard, and each change is recorded in its History." },
      { q: "Who In The Team Can Revoke Access?", a: "Roles decide who can create, edit, disable or view links. PRL.gg does not publish the exact permissions of each role, so check who in your workspace can disable or edit links before you need them in a hurry." },
      { q: "Should I Create A New Link Instead?", a: "Usually not. Changing protections on the existing link keeps it working for the right people without sending a new address. A new link makes sense only when the old one should never work again for anyone." },
      { q: "What Is The Fastest Way To Stop Access?", a: "Disable the link. It stops redirecting immediately." },
      { q: "Can I Keep Access For Some People?", a: "Yes. Add or change a password and share it only with those who still need it." },
      { q: "Can I See How Far A Link Has Spread?", a: "Analytics show clicks, unique visitors, referrers, countries and timing." },
      { q: "Can PRL.gg Retract A Document Already Downloaded?", a: "No. Revoking access affects future visits through the short link only." },
      { q: "Will The People Who Should Have Access Need A New Link?", a: "No. All of these options keep the same short link." },
    ],
    related: ["security/disabling-links", "security/changing-link-passwords", "security/country-restrictions", "product/link-security"],
    status: "verified",
  },
  {
    slug: "security/link-status-explained",
    category: "security",
    template: "topic",
    title: "Link Status Explained",
    seoTitle: "Link Status: Active, Expired, Protected, Disabled",
    description: "What the Active, Expired, Protected and Disabled statuses mean on a PRL.gg link, how a link moves between them, and what to do with each.",
    eyebrow: "Link Status",
    intro: "PRL.gg shows the state of every link at a glance with one of four statuses. Knowing what each means makes the Links list far quicker to read.",
    audience: "Anyone managing more than a handful of links.",
    intent: "informational",
    capabilities: ["link-status", "expiry", "password", "disable", "link-dashboard"],
    sections: [
      {
        heading: "The Four Statuses",
        bullets: [
          "Active: the link redirects visitors to its destination",
          "Protected: the link has a protection, such as a password, that visitors meet first",
          "Expired: the link's expiry date and time have passed and PRL.gg has disabled it",
          "Disabled: the link has been switched off",
        ],
        body: ["A link shows one status at a time, so you can scan a long list quickly."],
      },
      {
        heading: "How Links Move Between Statuses",
        body: [
          "A new link starts as Active, or Protected if you add a protection while creating it. Reaching an expiry date moves it to Expired. Switching it off makes it Disabled, and so can reaching a click limit.",
          "Most of these changes can be undone. Expired links can be extended or reactivated, disabled links can be switched back on, and passwords can be removed.",
        ],
      },
      {
        heading: "Using Status In Day-To-Day Work",
        body: ["Some example habits that keep a links list healthy:"],
        bullets: [
          "Review links ending soon in the 'At a glance' row before they expire",
          "Check that sensitive links show as Protected before sending them",
          "Look at Disabled links occasionally and decide whether they are still needed",
          "Watch for Expired links that sit behind printed QR codes",
        ],
      },
      {
        heading: "Status Is Not Link Health",
        body: [
          "Status describes what PRL.gg is doing with a link. It does not tell you whether the destination page is working. PRL.gg also scans links for health and labels them as working, broken or with warnings, which answers that separate question.",
        ],
        note: "The exact way PRL.gg labels a link that is both password protected and close to expiry is not published, so this page does not describe that combination.",
      },
      {
        heading: "Reading Status Alongside Other Signals",
        body: ["Status works best together with the rest of the Links list. A link that is Active but has had no clicks may need promoting or may have been forgotten. A Protected link with unusual traffic may need its password changed. An Expired link that sits behind a printed QR code may deserve a new destination and reactivation. Filtering by person, date or QR code narrows the list, and the Mine and Workspace switch separates your own links from the team's."],
      },
      {
        heading: "What To Do With Each Status",
        body: ["A simple routine for each status keeps the list tidy and avoids surprises."],
        bullets: [
          "Active: check the destination is still right and the link is still needed",
          "Protected: confirm the right people have the password and that it has not travelled further than intended",
          "Expired: decide whether to extend, reactivate with a new destination, or leave it ended",
          "Disabled: find out why from the History, then re-enable, repoint or leave it off",
        ],
      },
      {
        heading: "Worked Example: A Monthly Review",
        body: [
          "An illustrative marketing team spends a short session at the start of each month reviewing its Links list. It switches to the Workspace view, checks the links ending soon count in the At a glance row, and extends two campaign links that are still performing.",
          "Next, it filters by QR code and looks for Expired links among them, because those sit behind printed material. One belongs to a shop window poster that is still on display, so the team points the link at the current offer and reactivates it. Finally, it scans the Disabled links, reads their History to see who switched them off and why, and leaves them as they are. The review takes minutes and prevents printed codes from quietly leading nowhere.",
        ],
      },
    ],
    faqs: [
      { q: "Why Does An Active Link Have No Clicks?", a: "It may not have been shared yet, or it may sit somewhere people do not see it. The At a glance row counts links with no clicks yet, which is a useful list to review now and then." },
      { q: "Does The Mine And Workspace Switch Affect Status Counts?", a: "Yes. The switch at the top of Links changes the numbers, health counts and list, so you can review your own links or the whole team's." },
      { q: "Do Protected Links Still Record Analytics?", a: "Yes. Adding a password does not stop analytics, so a Protected link continues to report clicks and visitor details." },
      { q: "Does A Click Limit Change The Status?", a: "Reaching a click limit disables the link, so it no longer redirects visitors. It can be switched back on later if needed." },
      { q: "Can I Filter The Links List By Status?", a: "The Links list can be searched and filtered, including by person, date and QR code, and each link's status is shown at a glance. PRL.gg does not publish a dedicated status filter, so we do not claim one." },
      { q: "What Does Protected Mean?", a: "The link has a protection, such as a password, that visitors meet before reaching the destination." },
      { q: "Is An Expired Link Deleted?", a: "No. PRL.gg disables it, and you can extend or reactivate it." },
      { q: "What Is The Difference Between Expired And Disabled?", a: "Expired happens automatically at the expiry time. Disabled means the link was switched off." },
      { q: "Does Active Mean The Destination Works?", a: "Not necessarily. Status describes the link. Link health scanning checks whether destinations work." },
      { q: "Where Do I See Link Status?", a: "In the dashboard and Links list, where each link's status is shown at a glance." },
    ],
    related: ["security/disabling-links", "security/extending-and-reactivating-links", "product/link-expiration", "product/password-protection"],
    status: "verified",
  },
  {
    slug: "security/team-permissions",
    category: "security",
    template: "topic",
    title: "Team Permissions",
    seoTitle: "Team Permissions: Who Can Create, Edit Or View",
    description: "Decide who in your PRL.gg workspace can create, edit, disable or view links, then follow what each person does with team activity and link history.",
    eyebrow: "Team Access",
    intro: "When several people share a workspace, the question is not only what a link does but who can change it. PRL.gg lets you decide who in the team can create, edit, disable or view links.",
    audience: "Workspace owners and team leads in marketing, sales and agencies.",
    intent: "informational",
    capabilities: ["team", "link-history", "logs", "workspaces", "disable"],
    sections: [
      {
        heading: "Four Actions Worth Controlling",
        body: ["PRL.gg permissions are framed around four things people do with links:"],
        bullets: [
          "Create: make new short links in the workspace",
          "Edit: change destinations, slugs, tracking and protections",
          "Disable: switch links off",
          "View: see links and their results without changing them",
        ],
      },
      {
        heading: "Roles Do The Assigning",
        body: [
          "Permissions are handled through roles configured in Roles & access: Owner, Admin, Manager, Member and Viewer. You give each person the role that fits their responsibilities rather than setting permissions one by one.",
          "PRL.gg does not publish a detailed table of which role can perform which action, so this page does not list one. If you need that detail before rolling out a workspace, ask the PRL.gg team.",
        ],
      },
      {
        heading: "Seeing What People Actually Do",
        body: [
          "Permissions decide what is possible; activity shows what happened. Team activity reports each person's activity over 7, 30 or 90 days, including days active, links made and edited, QR codes, campaigns, issues handled and clicks on their links.",
          "On individual links, the History shows who changed what, when, and what it was before. The Links list shows who created and last edited each link, and the Logs page covers sign-ins, actions and data changes.",
        ],
      },
      {
        heading: "Practical Principles",
        body: ["General guidance that applies to most teams:"],
        bullets: [
          "Give people the least access they need to do their work",
          "Keep the ability to disable links with people who can respond to problems",
          "Use view-only access for stakeholders who only need results",
          "Review roles when people change jobs or leave",
        ],
        note: "Owners and admins can also see the devices a person is signed in on and sign them out.",
      },
      {
        heading: "Setting Up A New Workspace",
        body: ["When inviting a team for the first time, it helps to decide roles before sending invitations. Start with a small number of people who can manage the workspace, give day-to-day link creators the access they need, and give colleagues who only follow results the most limited access available. New members given a temporary password are asked to choose their own at first sign-in. Revisit the arrangement after a few weeks, using team activity to see how people actually use the workspace."],
      },
      {
        heading: "Worked Example: An Agency Workspace",
        body: [
          "An illustrative agency runs campaigns for several clients in one PRL.gg workspace. It decides that two senior staff will manage the workspace, account managers will create and edit links day to day, and client contacts who only want results will have the most limited role available.",
          "Because PRL.gg does not publish exactly what each role permits, the agency confirms the details with the PRL.gg team before inviting clients, then writes its own short access policy. Each month, the owner reviews team activity to see who has been making and editing links, and uses the Links list to check that client links were created by the right people. When an account manager leaves, the owner signs out their devices and changes their role.",
        ],
      },
      {
        heading: "Common Mistakes",
        bullets: [
          "Giving everyone the broadest role because it is quickest to set up",
          "Leaving former staff or contractors with access after a project ends",
          "Assuming what a role can do without checking with PRL.gg",
          "Having nobody available who can disable links outside office hours",
          "Never looking at team activity or link History until something goes wrong",
        ],
        body: ["Most permission problems come from setting roles once and never revisiting them."],
      },
    ],
    faqs: [
      { q: "Can People See Only Their Own Links?", a: "The Mine and Workspace switch at the top of Links separates a person's own links from the team's. How that interacts with each role is not published, so confirm with the PRL.gg team if it matters for your setup." },
      { q: "What Should I Review Each Quarter?", a: "Who holds each role, whether anyone has left or changed jobs, team activity over 90 days, and whether the people who can disable links are still the ones who respond to problems." },
      { q: "Should Outside Partners Join The Workspace?", a: "Only if they need to create or manage links. Partners who just need results can often be sent reports instead, which keeps the workspace limited to the people who work in it." },
      { q: "Can I Change Someone's Role Later?", a: "Roles are configured in Roles & access, and reviewing them when people change jobs or leave is good practice. PRL.gg does not publish which roles can change other people's roles, so confirm that with the PRL.gg team." },
      { q: "Can I See What Someone Did With Links?", a: "Yes. Team activity summarises each person's work, the Logs page has a per-person timeline of actions, and each link's History shows changes in detail." },
      { q: "What Can Permissions Control?", a: "Who in the team can create, edit, disable or view links." },
      { q: "What Roles Are Available?", a: "Owner, Admin, Manager, Member and Viewer, configured in Roles & access." },
      { q: "Where Can I See Exactly What Each Role Can Do?", a: "PRL.gg has not published a per-role permission table. Ask the team at https://prl.gg/book-a-call/ for the details." },
      { q: "Can I See Who Edited A Link?", a: "Yes. The Links list shows who created and last edited each link, and its History shows each change." },
      { q: "Can I See How Active Each Team Member Is?", a: "Yes. Team activity shows per-person activity over 7, 30 or 90 days." },
    ],
    related: ["security/roles-explained", "security/sessions-and-devices", "security/disabling-links", "product/link-security"],
    status: "verified",
  },
  {
    slug: "security/roles-explained",
    category: "security",
    template: "topic",
    title: "Roles Explained",
    seoTitle: "PRL.gg Team Roles: Owner To Viewer",
    description: "PRL.gg workspaces use five roles: Owner, Admin, Manager, Member and Viewer. What is published about them, and what still needs confirming with PRL.gg.",
    eyebrow: "Team Roles",
    intro: "PRL.gg workspaces have five roles. This page sets out what has been published about them and is clear about what has not, so you can plan your team setup without guessing.",
    audience: "Workspace owners setting up a team for the first time.",
    intent: "informational",
    capabilities: ["team", "logs", "link-history"],
    sections: [
      {
        heading: "The Five Roles",
        body: [
          "Roles are configured in Roles & access and are used to decide who in the team can create, edit, disable or view links. The five roles are:",
        ],
        bullets: ["Owner", "Admin", "Manager", "Member", "Viewer"],
      },
      {
        heading: "What Is Published, And What Is Not",
        body: [
          "PRL.gg's published product information confirms the five role names and that roles govern who can create, edit, disable or view links. It also confirms that owners and admins can see the devices a person is signed in on and sign them out.",
          "The exact permissions of each role are not published. We have therefore not described what a Manager can do that a Member cannot, or exactly how a Viewer is limited. Those details will be added once PRL.gg confirms them.",
        ],
        note: "If you need the full role-by-role breakdown now, book a call at https://prl.gg/book-a-call/ and ask the PRL.gg team directly.",
      },
      {
        heading: "Planning Your Team While Details Are Confirmed",
        body: ["General questions worth answering for your own organisation, whatever the final permissions are:"],
        bullets: [
          "Who is ultimately accountable for the workspace?",
          "Who needs to switch links off in a hurry?",
          "Who creates links day to day, and who only reviews results?",
          "Which outside partners, if any, should see the workspace at all?",
        ],
      },
      {
        heading: "Visibility Regardless Of Role",
        body: [
          "Whatever roles you assign, PRL.gg keeps a record of what people do. Team activity summarises each person's work over 7, 30 or 90 days, each link's History records changes, and the Logs page covers sign-ins, actions and data changes. Members can see their own sign-ins and the device each came from.",
          "Someone given a temporary password must choose their own at first sign-in, which is worth knowing when inviting new colleagues.",
        ],
      },
      {
        heading: "Questions To Ask PRL.gg",
        body: ["If you are preparing a rollout and want certainty, these are useful questions to put to the PRL.gg team: which roles can create links, which can edit or disable links created by others, which can manage campaigns and bulk uploads, which can change workspace settings and plans, and which can invite or remove people. Having those answers in writing makes it easier to document your own internal access policy and to explain to colleagues why they have been given a particular role."],
      },
      {
        heading: "A Planning Worksheet",
        body: ["While the per-role details are unconfirmed, you can still prepare. For each person you plan to invite, note the following, then map them to roles once PRL.gg confirms what each role allows."],
        steps: [
          { title: "List The People", body: "Include colleagues, contractors and any outside partners who may need the workspace." },
          { title: "Note What Each Needs To Do", body: "Create links, edit them, disable them, or only view results." },
          { title: "Mark Who Covers Emergencies", body: "Identify who must be able to switch links off quickly, including outside office hours." },
          { title: "Confirm With PRL.gg", body: "Ask which role provides each combination of needs, and keep the answer in writing." },
          { title: "Assign And Review", body: "Give each person the narrowest role that covers their needs, and revisit after a few weeks." },
        ],
      },
      {
        heading: "What You Can Check Today",
        body: [
          "Even without the full breakdown, several things are visible now. The Links list shows who created and last edited each link. Each link's History shows who changed what, when, and what it was before. Team activity reports each person's days active, links made and edited, QR codes, campaigns, issues handled and clicks on their links over 7, 30 or 90 days.",
          "Together, these let you see whether people are working as you expected once roles are assigned. If someone appears to be editing links they should only view, that is a prompt to review their role and to raise the question with PRL.gg.",
        ],
      },
    ],
    faqs: [
      { q: "Can I Start With A Simple Setup And Refine It Later?", a: "Yes, and that is sensible while the role details are unconfirmed. Start with a small group of people who manage the workspace, review team activity after a few weeks, and adjust once PRL.gg confirms what each role allows." },
      { q: "Can I See What People Did, Whatever Their Role?", a: "Yes. Team activity, the Logs page and each link's History record what people do in the workspace, regardless of which role they hold." },
      { q: "Is There A Role That Can Only View Links?", a: "Roles are used to decide who can view links as well as who can create, edit or disable them, and one role is called Viewer. Its exact limits are not published, so confirm them with the PRL.gg team." },
      { q: "Will This Page Be Updated?", a: "Yes. The per-role permissions will be added once PRL.gg confirms them. Until then, this page describes only what has been published." },
      { q: "How Many Roles Does PRL.gg Have?", a: "Five: Owner, Admin, Manager, Member and Viewer." },
      { q: "What Exactly Can A Manager Do?", a: "The per-role permissions are not published yet. Roles are used to decide who can create, edit, disable or view links." },
      { q: "Who Can Sign Other People Out Of Their Devices?", a: "Owners and admins can see the devices a person is signed in on and sign them out." },
      { q: "Where Are Roles Configured?", a: "In Roles & access within the PRL.gg app." },
      { q: "How Do I Get The Full Permission Details?", a: "Ask the PRL.gg team, for example by booking a call at https://prl.gg/book-a-call/." },
    ],
    related: ["security/team-permissions", "security/sessions-and-devices", "product/link-security", "security/disabling-links"],
    status: "needs-client-input",
  },
  {
    slug: "security/sessions-and-devices",
    category: "security",
    template: "topic",
    title: "Sessions And Devices",
    seoTitle: "Signed-In Devices And Remote Sign-Out",
    description: "Owners and admins in PRL.gg can see the devices a person is signed in on and sign them out. Members can review their own sign-ins and devices.",
    eyebrow: "Sessions",
    intro: "Account access is part of link security. If someone can sign in to your workspace, they can change your links. PRL.gg shows where people are signed in and lets owners and admins sign them out.",
    audience: "Workspace owners, admins and security-minded team members.",
    intent: "informational",
    capabilities: ["team", "logs"],
    sections: [
      {
        heading: "What Owners And Admins Can See",
        body: [
          "Owners and admins can see the devices a person is signed in on and sign them out. That makes it straightforward to end a session on a lost laptop, a shared computer or a device belonging to someone who has left the team.",
        ],
      },
      {
        heading: "What Members Can See",
        body: [
          "Members can see their own sign-ins and the device each came from. A sign-in from a device or place you do not recognise is a reason to tell an owner or admin straight away.",
          "The Logs page brings together sign-ins, actions, emails and data changes, with date filters, search, export and a per-person timeline.",
        ],
      },
      {
        heading: "When To Sign A Device Out",
        body: ["Example situations where a remote sign-out is sensible:"],
        bullets: [
          "A device has been lost or stolen",
          "Someone has left the organisation or changed role",
          "A colleague signed in on a shared or public computer",
          "A sign-in appears that nobody recognises",
        ],
      },
      {
        heading: "Good Habits For The Team",
        body: [
          "These general practices apply to any shared business tool. Use your own password rather than a shared one; PRL.gg requires anyone given a temporary password to choose their own at first sign-in. Review signed-in devices when people leave. Remove or change roles promptly when responsibilities change.",
        ],
        note: "PRL.gg's published information does not describe two-factor authentication or single sign-on, so this page makes no claim about them.",
      },
      {
        heading: "When Someone Leaves The Team",
        body: ["Departures are the most common moment when signed-in devices matter. As part of an offboarding routine, an owner or admin can review the devices the person is signed in on and sign them out, then adjust their role. Team activity and the per-person timeline in Logs show what the person did recently, which helps with handing their links and campaigns to a colleague. The Links list shows who created and last edited each link, so nothing they managed is hard to find."],
      },
      {
        heading: "Signing Out A Device Step By Step",
        body: ["The outline below is general; follow the screens in your workspace for the exact controls."],
        steps: [
          { title: "Open The Person's Details", body: "As an owner or admin, find the team member whose devices you want to review." },
          { title: "Review Signed-In Devices", body: "Look for anything unfamiliar, shared or no longer in use." },
          { title: "Sign Out The Device", body: "End the session on each device that should no longer have access." },
          { title: "Adjust The Role If Needed", body: "If the person should not use the workspace at all, change or remove their role as well." },
          { title: "Check The Logs", body: "Use the per-person timeline to review recent sign-ins and actions." },
        ],
      },
      {
        heading: "Worked Example: A Lost Phone",
        body: [
          "An illustrative marketing assistant reports on a Monday morning that their phone, which was signed in to PRL.gg, was lost over the weekend. An admin opens their device list, signs the phone out, and leaves the assistant's laptop session in place so they can keep working.",
          "The admin then checks the Logs page for the assistant's timeline over the weekend, looking for sign-ins or actions that the assistant does not recognise. Finding nothing unusual, the admin notes the incident. Had there been unexpected changes, each affected link's History would show what was altered and its previous value, so the changes could be reversed.",
        ],
      },
    ],
    faqs: [
      { q: "Should I Sign Out Devices When Someone Leaves?", a: "Yes, as part of offboarding. Review the devices they are signed in on, sign them out, then change or remove their role so they cannot sign in again." },
      { q: "Does Signing Out A Device Affect The Person's Links?", a: "Signing out ends a session; it does not describe any change to links. Their links remain in the workspace, and the Links list shows who created and last edited each one, which helps with handing them over." },
      { q: "Can A Member Sign Out Their Own Devices?", a: "Members can see their own sign-ins and the device each came from. The published information describes remote sign-out for owners and admins, so a member should ask one of them if a device needs signing out." },
      { q: "Can I Export Sign-In Records?", a: "Yes. The Logs page covers sign-ins, actions, emails and data changes, with date filters, search, export and a per-person timeline." },
      { q: "What Should A Member Do If They See An Unfamiliar Sign-In?", a: "Tell an owner or admin straight away. They can review the devices signed in to that account and sign out any that should not be there." },
      { q: "Who Can Sign Other People Out?", a: "Owners and admins can see a person's signed-in devices and sign them out." },
      { q: "Does Signing Someone Out Remove Their Access?", a: "It ends the session on that device. If the person should no longer use the workspace at all, an owner or admin should also change or remove their role." },
      { q: "Can I See My Own Sign-In History?", a: "Yes. Members can see their own sign-ins and the device each came from." },
      { q: "What Happens With A Temporary Password?", a: "The person must choose their own password at their first sign-in." },
      { q: "Does PRL.gg Support Two-Factor Sign-In?", a: "It is not described in PRL.gg's published information, so we do not claim it. Ask the PRL.gg team if you need it." },
    ],
    related: ["security/team-permissions", "security/roles-explained", "product/link-security", "security/revoking-access"],
    status: "verified",
  },
  {
    slug: "security/branded-trust",
    category: "security",
    template: "resource",
    title: "Branded Trust",
    seoTitle: "Why Recognisable Short Links Build Trust",
    description: "People are rightly wary of links they cannot read. How readable PRL.gg slugs help recipients recognise genuine links, and the habits that support that.",
    eyebrow: "Trust",
    intro: "People are taught to be suspicious of links they cannot make sense of, and they are right to be. A readable short link gives the recipient something to judge before they tap.",
    audience: "Marketers, communications teams and anyone sending links to customers.",
    intent: "informational",
    capabilities: ["branded-links", "custom-slugs", "https", "link-status", "disable"],
    sections: [
      {
        heading: "Why Unreadable Links Worry People",
        body: [
          "A link made of random characters reveals nothing about where it goes. In general, that is exactly the kind of link people are advised to avoid in unexpected messages. When your genuine links look like that, you are asking recipients to set aside a sensible habit.",
        ],
      },
      {
        heading: "What A Readable Link Offers",
        body: [
          "PRL.gg lets you choose a meaningful slug instead of random characters. A link such as the reference examples PRL.gg/summer or PRL.gg/proposal tells the reader what to expect, and consistent naming across your messages lets people learn what your links look like.",
        ],
        bullets: [
          "Readable words instead of random strings",
          "Consistent patterns people come to recognise",
          "A slug that matches the message it appears in",
        ],
      },
      {
        heading: "Habits That Support Trust",
        body: ["General practices that help recipients tell genuine links from imitations:"],
        bullets: [
          "Use the same style of slug across campaigns",
          "Make the slug match what the message promises",
          "Avoid slugs that imitate other organisations or create urgency",
          "Retire links once they are no longer needed, with expiry or disable",
        ],
      },
      {
        heading: "Trust After The Click",
        body: [
          "Recognition is only part of it. PRL.gg serves every hop over HTTPS and applies link-level rules before the visitor reaches the destination. Keeping links current, protected where needed and switched off when finished means the link continues to deserve the trust its name earned.",
        ],
        note: "Branded links on PRL.gg are branded slugs on the PRL.gg domain. Using your own domain for short links is not part of PRL.gg's published feature set.",
      },
      {
        heading: "Consistency Across Channels",
        body: ["Trust builds through repetition. If customers see the same style of link in your emails, social posts, printed QR codes and text messages, an odd-looking link stands out more clearly. PRL.gg lets many slugs point at the same destination, so each channel can have its own readable link while still following one naming pattern. Agreeing that pattern across the team, and writing it down, does more for recognition than any single well-chosen slug."],
      },
      {
        heading: "Worked Example: A Slug Style Guide",
        body: [
          "An illustrative charity sends links by email, text message and printed letters. It agrees a short slug style guide: lower-case words separated by hyphens, the campaign name first, and the channel last, such as examples like winter-appeal-mail and winter-appeal-sms.",
          "Supporters soon see the same pattern in every message. When a fake message circulates with a random-looking link claiming to be from the charity, several supporters notice that it does not follow the usual style and report it. The readable links did not stop the fake message, but they made it easier to spot.",
          "The charity also retires appeal links when each appeal closes, either by expiry or by pointing them at its general donations page, so old links are never left leading somewhere unexpected.",
        ],
      },
      {
        heading: "A Slug Checklist",
        bullets: [
          "Describes what the reader will find, in plain words",
          "Follows the team's agreed pattern for campaign and channel",
          "Avoids urgency, alarm or anything that imitates another organisation",
          "Reveals nothing confidential, such as a client name on a private proposal",
          "Is short enough to read aloud or type from a printed page",
        ],
        body: ["A slug that passes these checks reads as part of your brand rather than as something to be wary of."],
      },
    ],
    faqs: [
      { q: "What Should A Slug Avoid?", a: "Urgent or alarming words, anything that imitates another organisation, random characters, and confidential detail. A calm, descriptive slug reads as genuine." },
      { q: "Can I Change A Slug After Sharing It?", a: "Changing the slug would change the address people already have. If a link needs to lead somewhere new, edit its destination instead so the shared link keeps working." },
      { q: "Can Several Channels Share One Naming Pattern?", a: "Yes. Many slugs can point at the same destination, so each channel can have its own readable link, such as examples ending in -mail, -sms or -qr, while following one pattern." },
      { q: "Should Private Links Also Use Readable Slugs?", a: "Yes, but keep them discreet. A recognisable slug helps the recipient trust the link, while a password protects the content. Avoid putting confidential detail, such as a deal value, in the slug itself." },
      { q: "Do Readable Slugs Help With QR Codes?", a: "The slug is not visible in the printed pattern, but phones usually show the address before opening it. A readable PRL.gg link at that moment reassures people that the code leads where the material says." },
      { q: "Do Readable Links Stop Phishing?", a: "No link format can prevent phishing on its own. Readable, consistent links help recipients spot what looks out of place." },
      { q: "Can I Use My Own Domain For Short Links?", a: "This is not part of PRL.gg's published features. Branded links use a meaningful slug on the PRL.gg domain." },
      { q: "How Should I Name Slugs?", a: "Use clear words that match the message, and keep a consistent style across campaigns." },
      { q: "Are PRL.gg Redirects Served Securely?", a: "Every hop is served over HTTPS, with link rules applied before the visitor reaches the destination." },
      { q: "What Should Happen To Old Links?", a: "Retire them with an expiry date or by disabling them, or point them somewhere still relevant." },
    ],
    related: ["product/link-security", "security/link-status-explained", "security/disabling-links", "qr-codes/qr-code-best-practices"],
    status: "verified",
  },
];

export default pages;
