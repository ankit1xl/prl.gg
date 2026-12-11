import type { PageEntry } from "../types";

const BOOK = "https://prl.gg/book-a-call/";

const pages: PageEntry[] = [
  // ───────────────────────────── Customers ─────────────────────────────
  {
    slug: "customers",
    category: "customers",
    template: "hub",
    title: "Customers",
    seoTitle: "Who PRL.gg Is Built For",
    description:
      "PRL.gg is built for marketers, businesses, agencies, creators, developers and more. Customer references are not yet published on this site.",
    eyebrow: "Customers",
    intro:
      "PRL.gg is a link management platform designed for anyone who shares links professionally and wants to know what happens after the click. This page explains who it is built for. Named customer references have not been published yet.",
    audience: "Prospective customers who want to know whether PRL.gg suits their kind of work.",
    intent: "commercial",
    capabilities: ["shortening", "custom-slugs", "utm", "analytics", "qr", "team", "profiles"],
    sections: [
      {
        heading: "Who PRL.gg Is Designed For",
        body: [
          "The reference site describes a broad set of audiences rather than a single niche. Each one uses the same core tools, clean short links with chosen slugs, UTM tracking, QR codes and click analytics, in a slightly different way.",
        ],
        bullets: [
          "Marketers who need campaign tracking and attribution across channels.",
          "Businesses that want professional, recognisable links for everyday communication.",
          "Agencies managing links and campaigns on behalf of several clients.",
          "Creators sharing one tidy link across social and content platforms.",
          "Developers interested in today's workflows and the planned API direction.",
          "Real estate, e-commerce and events teams that bridge print, signage and online channels.",
        ],
      },
      {
        heading: "About Customer References",
        body: [
          "PRL.gg has not yet published named customers, logos, quotations or outcome figures, and this site will not invent any. When references are added they will be ones that customers have verified and authorised for publication.",
          "Until then, the use-case and industry pages are the most useful way to judge fit, because they describe concrete workflows using only documented product behaviour.",
        ],
      },
      {
        heading: "Choosing Where To Read Next",
        body: [
          "The pages listed below go deeper into each audience. A marketer comparing channels will find most value in the material on UTM tracking, many slugs for one destination and per-campaign analytics. An agency should look at workspaces, the Mine and Workspace switch, and the five team roles from Owner to Viewer. Creators usually start with Profiles, the link-in-bio pages with their own visit and click analytics.",
          "Real estate, e-commerce and events teams tend to care about printed QR codes whose destination can be changed without a reprint, along with expiry dates and click limits for time-bound offers. Developers should note that API integrations are a stated future direction rather than something available today.",
        ],
      },
      {
        heading: "Talking To The Team",
        body: [
          `If you would like to speak to someone about how organisations like yours use PRL.gg, or to ask whether a reference can be arranged, you can book a call at ${BOOK}.`,
        ],
      },
      {
        heading: "Judging Fit Without References",
        body: [
          "When there are no published customers to compare yourself with, the most reliable test is your own workload. List the links your team shares in a typical month, where each one appears, and who creates it. Then check each item against what PRL.gg documents: chosen slugs, several slugs pointing at one destination, saved UTM sources, QR codes linked to editable short links, password, expiry and click-limit protections, and per-link analytics covering clicks, unique visitors, sources, devices and countries.",
          "If most of that list maps onto documented features, the product is likely to suit you. If your needs depend on programmatic access, note that API integrations are a future direction and are not available today.",
        ],
      },
      {
        heading: "Questions Worth Putting To The Team",
        body: [
          "A booked call is the right place to test anything this site cannot answer for you. Useful questions include how workspaces and the five roles would map onto your organisation, how a bulk upload from your existing spreadsheet would work, and what plan options exist, since plan names and prices are not published here.",
        ],
      },
    ],
    faqs: [
      { q: "Why Are There No Logos Or Quotes On This Page?", a: "Because none have been verified and authorised yet. PRL.gg would rather show nothing than show endorsements it cannot stand behind." },
      { q: "Is PRL.gg Suitable For A Single Person As Well As A Team?", a: "Yes. One person can create links, QR codes and a Profile page, and teams can add colleagues with roles from Owner to Viewer when they need to." },
      { q: "Does PRL.gg Publish A List Of Customers?", a: "Not yet. No customer names or logos have been published, and none are shown here." },
      { q: "Which Kinds Of Teams Is PRL.gg Built For?", a: "Marketers, businesses, agencies, creators and developers, along with sectors such as real estate, e-commerce and events." },
      { q: "How Can I Judge Whether It Fits My Work?", a: "Read the use-case and industry pages, try the product, or book a call with the team to talk through your situation." },
    ],
    related: ["use-cases/marketers", "use-cases/agencies", "use-cases/creators", "industries/real-estate", "industries/ecommerce"],
    status: "needs-client-input",
    indexable: true,
  },
  {
    slug: "case-studies",
    category: "customers",
    template: "company",
    title: "Case Studies",
    seoTitle: "PRL.gg Case Studies: What Will Appear Here",
    description:
      "No PRL.gg case studies have been published yet. Learn what each one will cover, how they will be verified, and where to look in the meantime.",
    eyebrow: "Customers",
    intro:
      "This page will hold detailed write-ups of how organisations use PRL.gg. None have been published yet, and we would rather leave the page honest than fill it with invented examples.",
    audience: "Evaluators who want detailed, real-world accounts of PRL.gg in use.",
    intent: "commercial",
    capabilities: ["campaigns", "analytics", "utm", "multi-slugs"],
    sections: [
      {
        heading: "The Current Position",
        body: [
          "There are no published case studies on PRL.gg today. No organisation has yet been featured, and no results, percentages or before-and-after figures have been released. Anything you read elsewhere claiming to be an official PRL.gg case study should be treated with caution unless it links back to this page.",
          "We have chosen to publish this page now so that the structure is clear and so that visitors know exactly where verified material will appear once it exists.",
        ],
      },
      {
        heading: "What Each Write-Up Will Contain",
        body: [
          "A useful account of a link management rollout is more than a headline number. Each entry is intended to follow a consistent shape so that readers can compare them fairly and see how the product was actually used.",
        ],
        bullets: [
          "The organisation's starting point: how links, tags and printed codes were handled before.",
          "Which PRL.gg tools were used, for example custom slugs, several slugs per destination, campaigns, UTM tracking or QR codes.",
          "How the team was set up, including roles and who owned link creation.",
          "What the organisation measured and how it read its click analytics.",
          "Any figures, but only those the organisation has confirmed and agreed to share.",
        ],
      },
      {
        heading: "How Verification Will Work",
        body: [
          "Every entry will be reviewed and approved by the organisation it describes before it goes live. Where outcomes are quoted, they will be the organisation's own numbers, attributed to them, rather than estimates produced by PRL.gg. If permission is withdrawn, the entry will be removed.",
          "We will not publish composite, anonymised or illustrative stories presented as if they were real customers. If an example is hypothetical, it belongs on a use-case page, where it is clearly framed as a scenario.",
        ],
      },
      {
        heading: "Where To Look In The Meantime",
        body: [
          `The use-case pages describe realistic workflows, campaign attribution, agency client work, creator links, using only documented features. If you need a reference conversation for procurement or due diligence, request one through ${BOOK} and the team will tell you what is possible.`,
        ],
      },
      {
        heading: "What Makes A Case Study Credible",
        body: [
          "Whatever vendor you are evaluating, a few signs separate a trustworthy case study from a marketing story. The organisation is named and can be contacted or verified independently. The starting point is described honestly, including what did not work. Figures come with a time period, a definition and a source, rather than a bare percentage. And the write-up explains what the team actually did, so a reader can judge whether the result came from the tool or from other changes made at the same time.",
          "Be wary of stories with round numbers, unnamed companies described only by sector, or outcomes that seem unrelated to what the product does. Those patterns are common across the software industry and are worth questioning wherever you meet them.",
        ],
      },
      {
        heading: "Running Your Own Small Trial Instead",
        body: [
          "In the absence of published accounts, a short internal trial often tells you more than someone else's story would. Choose one real campaign, give each channel its own slug pointing at the same destination, tag each with a saved UTM source, and print or share a QR code for any offline placement. After a few weeks, read the campaign as one number in Analytics, then compare channels, devices and countries. The Performance chart lets you set that period against the previous one.",
          "The result is evidence about your audience rather than someone else's, and it uses only features PRL.gg documents today.",
        ],
      },
      {
        heading: "Questions To Bring To A Reference Call",
        body: [
          "If a reference conversation can be arranged, prepare questions that a written account would not answer. How long did setup take, and who did it? How were existing links moved across, and did bulk upload handle the format they had? How were roles divided between people who create links and people who only read reports? What would they do differently? Answers to those questions say more about fit than any headline figure.",
        ],
      },
    ],
    faqs: [
      { q: "Will Case Studies Name The People Involved?", a: "Only with their consent. Each organisation will decide what attribution appears before anything is published." },
      { q: "Are The Scenarios On The Use-Case Pages Real Customers?", a: "No. They are clearly framed workflows built from documented features, not accounts of named organisations." },
      { q: "What Should I Look For In Any Vendor's Case Study?", a: "A named organisation, an honest starting point, figures with a defined period and source, and a clear description of what the team actually changed." },
      { q: "Are There Any PRL.gg Case Studies Available Now?", a: "No. None have been published yet. This page describes what will appear here once verified entries are approved." },
      { q: "Will Results Be Quoted In These Write-Ups?", a: "Only figures the featured organisation has confirmed and authorised. PRL.gg will not estimate or round up outcomes on a customer's behalf." },
      { q: "Can My Organisation Be Featured?", a: "If you use PRL.gg and would be willing to share your experience, mention it when you book a call and the team will note your interest." },
      { q: "Can I Speak To An Existing Customer Before Buying?", a: "Ask through the book-a-call page. The team can explain whether a reference conversation can be arranged." },
    ],
    related: ["use-cases/marketers", "use-cases/agencies", "use-cases/businesses", "customers", "testimonials"],
    status: "needs-client-input",
    indexable: false,
  },
  {
    slug: "testimonials",
    category: "customers",
    template: "company",
    title: "Testimonials",
    seoTitle: "PRL.gg Testimonials: Authorised Quotes Only",
    description:
      "PRL.gg has not published any customer quotes yet. This page explains how authorised quotes will be gathered, attributed and displayed in future.",
    eyebrow: "Customers",
    intro:
      "Short, attributed quotations from people who use PRL.gg will appear here once they have been gathered and approved. At present there are none, so this page explains the standard each quote will meet.",
    audience: "Visitors looking for first-hand comments from people who use PRL.gg.",
    intent: "commercial",
    capabilities: ["shortening", "custom-slugs", "qr", "analytics"],
    sections: [
      {
        heading: "Nothing Has Been Published Yet",
        body: [
          "PRL.gg does not currently display any customer quotations, star ratings or review snippets on its website. You will not find invented praise on this page or elsewhere on the site, and no quote has been paraphrased from an informal conversation.",
          "Rather than remove the page, we have kept it as a placeholder so that its purpose and its rules are visible before anything is added.",
        ],
      },
      {
        heading: "The Standard Each Quote Will Meet",
        body: [
          "A quotation is only useful if the reader can trust it. For that reason each one shown here will satisfy the same conditions before publication.",
        ],
        bullets: [
          "It comes from a real person at a real organisation that uses PRL.gg.",
          "The wording is theirs, and they have approved the exact text that appears.",
          "Their name, role and organisation are shown, unless they have specifically asked for a reduced attribution.",
          "It refers to features PRL.gg actually offers, such as chosen slugs, QR codes or click analytics.",
          "It can be withdrawn on request, and will be removed promptly if it is.",
        ],
      },
      {
        heading: "What Quotes Will Not Do",
        body: [
          "Quotes will not be used to imply outcomes PRL.gg cannot support, such as specific revenue or conversion uplifts, unless the person quoted has supplied and confirmed those figures. Nor will short comments be stitched together from different sources to sound more persuasive than the original.",
          "Paid or incentivised endorsements, if PRL.gg ever uses them, would be clearly labelled as such.",
        ],
      },
      {
        heading: "Finding Out More Today",
        body: [
          `Until authorised quotes are available, the clearest picture of the product comes from the feature and use-case pages, or from trying it yourself. If you need to speak to a current user as part of an evaluation, ask via ${BOOK}.`,
        ],
      },
      {
        heading: "Why We Are Taking This Approach",
        body: [
          "Short quotes are among the easiest marketing material to fabricate and the hardest for a reader to check. Holding them to a strict standard, and saying plainly when there are none, is the only way the page can be worth reading once real comments arrive. We would rather you judge the product on its documented features than on praise you cannot verify.",
        ],
      },
      {
        heading: "Reading Testimonials Critically Anywhere",
        body: [
          "Short endorsements are useful only when you can check where they came from. On any software website, look for a full name, a role and an organisation you could look up. Ask whether the comment describes something specific the product does, or simply offers general enthusiasm. Notice whether every quote is glowing, which is rarely true of genuine feedback, and whether any are marked as incentivised.",
          "Independent review sites can add context, but they have their own biases. A conversation with a real user, arranged openly, is usually the most informative option when one is available.",
        ],
      },
      {
        heading: "What You Can Verify For Yourself Today",
        body: [
          "Many claims a testimonial might make can be tested directly. You can create a link with a chosen slug and see how it reads, download its QR code and scan it, change the destination and confirm the code still works, and watch clicks appear in Analytics as they arrive, without refreshing. Protections such as a password or an expiry date can be tried on a test link before you rely on them for anything important.",
          "Testing in this way gives you first-hand evidence that does not depend on anyone else's opinion.",
        ],
      },
      {
        heading: "Sharing Feedback That Improves The Product",
        body: [
          "Feedback does not need to become a public quote to be valuable. If something in PRL.gg works well or poorly for you, the in-app Suggest a feature option sends ideas straight to the team, and the Support page lets you raise a problem and follow its status. On sign-in screens there is also a Report an issue option. Specific comments, such as a step in bulk upload that was confusing or a report you wished existed, are the most useful kind, because they point to a concrete change.",
          "If you would also be willing to be quoted at some point, say so separately when booking a call, so that consent is recorded deliberately rather than assumed from a support message.",
        ],
      },
    ],
    faqs: [
      { q: "Will A Support Message Ever Be Turned Into A Quote?", a: "No. Quotes need separate, explicit consent and approval of the exact wording. Support messages are not used as testimonials." },
      { q: "Does PRL.gg Show Ratings From Review Websites?", a: "No. No ratings, review scores or review-site badges are displayed, and none should be attributed to PRL.gg." },
      { q: "Will Testimonials Ever Be Paid For?", a: "No decision has been made. If an endorsement were ever incentivised, it would be labelled clearly as such next to the quote." },
      { q: "Why Are There No Customer Quotes On This Page?", a: "None have been gathered and approved for publication yet. The page sets out the rules quotes will follow when they arrive." },
      { q: "Will Quotes Be Edited Before They Appear?", a: "Only with the person's agreement. They will approve the final wording that is published." },
      { q: "Can I Submit A Comment About PRL.gg?", a: "Yes. Use the in-app Suggest a feature option for product ideas, or book a call if you would be happy to be quoted." },
    ],
    related: ["use-cases/creators", "use-cases/small-businesses", "customers", "success-stories"],
    status: "needs-client-input",
    indexable: false,
  },
  {
    slug: "success-stories",
    category: "customers",
    template: "company",
    title: "Success Stories",
    seoTitle: "PRL.gg Success Stories: Coming Once Verified",
    description:
      "Short success stories from PRL.gg users will be published here once verified and authorised. None exist yet; see the use-case pages meanwhile.",
    eyebrow: "Customers",
    intro:
      "Success stories are shorter and more personal than full write-ups: one team, one problem, one change in how they handle links. None have been published yet.",
    audience: "Readers who want brief, relatable examples of PRL.gg in everyday use.",
    intent: "informational",
    capabilities: ["destination-edit", "qr", "campaigns", "profiles"],
    sections: [
      {
        heading: "Why This Page Is Empty",
        body: [
          "PRL.gg has not yet released any success stories. We could fill the space with plausible-sounding examples, but a story about a business that does not exist tells you nothing about whether the product will work for yours. So for now, this page simply says so.",
        ],
      },
      {
        heading: "The Kind Of Story That Will Appear",
        body: [
          "Each entry is planned as a concise narrative focused on a single, practical change. Stories would be organised around the product capabilities involved, such as avoiding reprints through editable QR destinations, giving each channel its own slug, or bringing scattered links onto one Profile page. No story will be published until a real, consenting customer is behind it, and any customer named will have approved the wording first.",
          "Stories will name the organisation, describe the situation in their words, and show which PRL.gg tools were involved.",
        ],
      },
      {
        heading: "How Stories Differ From Longer Write-Ups",
        body: [
          "A success story is deliberately lightweight. It will not attempt a full account of setup, team roles and measurement. Instead it captures one moment where better link control made a difference, and links out to the relevant guide so readers can try the same approach.",
        ],
        bullets: [
          "Length: a few short paragraphs rather than a full report.",
          "Focus: one change in practice, not an entire rollout.",
          "Evidence: only details the organisation has approved.",
          "Follow-up: a link to the matching how-to guide.",
        ],
      },
      {
        heading: "Verification And Consent",
        body: [
          "No story will be published without the written approval of the organisation concerned. Any numbers will be theirs, clearly attributed, and nothing will be presented as typical of all users. Stories can be updated or taken down at the organisation's request.",
          `If you have a story you would like to share, or you would like to hear from a current user, get in touch through ${BOOK}.`,
        ],
      },
      {
        heading: "Trying The Ideas Yourself",
        body: [
          "You do not need someone else's story to test whether an approach works for you. Create a short link with a chosen slug, download its QR code, and watch clicks arrive in Analytics. If the destination changes later, edit it and every printed code follows. The guides cover each of these steps in order.",
        ],
      },
      {
        heading: "Everyday Problems The Product Is Designed To Address",
        body: [
          "Although there are no stories to tell yet, the practical problems PRL.gg addresses are familiar. A printed flyer points at a page that later moves. Several people share the same offer on different channels, and nobody can tell which one worked. A creator has a dozen links scattered across profiles. A time-limited promotion stays live after it should have ended. Each of these has a documented answer in the product: editable destinations, separate slugs and saved sources per channel, a Profile page with its own analytics, and expiry dates or click limits.",
        ],
        note: "These are general problems, not descriptions of real customers.",
      },
      {
        heading: "Keeping A Record Of Your Own Progress",
        body: [
          "If you want a story of your own to look back on, a little record-keeping helps. Note how links were handled before you started, then use the Performance chart to compare a period with the previous one or with the same months last year. Link history shows who changed a destination and when, and the daily click notification names your busiest link. Those records turn a vague impression into something you can describe accurately to colleagues.",
        ],
      },
      {
        heading: "What A Fair Story Would Avoid",
        body: [
          "A success story can mislead even when every detail is true, if it implies the outcome was typical or caused solely by the tool. Stories published here would therefore avoid presenting one organisation's experience as a promise to others, and would mention other changes that happened at the same time, such as a new website or a different offer. A reader should finish a story knowing what was done and why it helped, not expecting an identical result.",
          "That principle is also worth applying to stories you read from other vendors.",
        ],
      },
    ],
    faqs: [
      { q: "Will Stories Suggest That Results Are Typical?", a: "No. Each story describes one organisation's experience and will not be presented as what every user should expect." },
      { q: "Can PRL.gg Help Me Measure My Own Before And After?", a: "Yes, from the point you start using it. The Performance chart compares any period with the previous one or the same months last year." },
      { q: "Will Stories Cover Only Large Organisations?", a: "No size has been set. Any story would depend on a real organisation agreeing to take part, whatever its scale." },
      { q: "Are Any Success Stories Available Yet?", a: "No. None have been published. The themes mentioned on this page are examples of topics, not accounts of real customers." },
      { q: "How Is A Success Story Different From A Full Write-Up?", a: "It is shorter and focuses on one practical change, rather than a complete rollout with setup and measurement detail." },
      { q: "Can I Share My Own Story?", a: "Yes. Mention it when booking a call and the team will explain the approval process." },
    ],
    related: ["industries/events", "use-cases/small-businesses", "guides/change-a-link-destination", "case-studies"],
    status: "needs-client-input",
    indexable: false,
  },

  // ───────────────────────────── Library ─────────────────────────────
  {
    slug: "blog",
    category: "library",
    template: "hub",
    title: "Blog",
    seoTitle: "PRL.gg Blog: Links, Campaigns And Analytics",
    description:
      "Explainers on short links, UTM tagging, QR codes and click analytics from PRL.gg, written to help teams share links they can trust and measure.",
    eyebrow: "Library",
    intro:
      "The PRL.gg blog collects plain-English explainers about links: how they are built, how they are tracked, and how to keep them working long after they have been shared. Every article currently published is listed below.",
    audience: "Marketers, business owners, creators and teams who want to understand links better.",
    intent: "informational",
    capabilities: ["shortening", "utm", "qr", "analytics"],
    sections: [
      {
        heading: "What You Will Find Here",
        body: [
          "Articles on this blog explain the ideas behind everyday link work. Some cover vocabulary, what a slug is, what each UTM parameter records, what a redirect actually does. Others look at habits, such as naming conventions that keep reports readable or reasons long URLs tend to break when they are pasted into emails and documents.",
          "The explainers are written to be useful whether or not you use PRL.gg. Where an article describes something PRL.gg does, it sticks to documented behaviour, and where it describes the wider industry, it says so.",
        ],
      },
      {
        heading: "How The Articles Are Organised",
        body: [
          "The list below is generated automatically from every explainer on the site, so it grows as new pieces are added. Topics broadly fall into a few groups.",
        ],
        bullets: [
          "Short links and slugs: readability, trust and why a chosen word beats random characters.",
          "UTM tracking: each parameter, naming habits and avoiding mismatched sources.",
          "QR codes: what they encode and why linking them to a managed short link matters for print.",
          "Analytics: clicks, unique visitors, sources and how to compare periods.",
        ],
      },
      {
        heading: "Where To Go Next",
        body: [
          "If you prefer step-by-step instructions, the guides section walks through specific tasks inside PRL.gg. For side-by-side perspectives, the insights section gathers comparisons and analysis.",
        ],
      },
      {
        heading: "Picking An Article To Start With",
        body: [
          "If you are new to link tracking, begin with the pieces on UTM parameters, because almost every later topic builds on knowing what utm_source, utm_medium and utm_campaign record. If your team already tags links but the reports look messy, the articles on naming conventions and mismatched sources are the better entry point. Anyone planning printed material, from posters to packaging, should read the QR explainers before anything goes to the printer, since a code that points at a managed short link can be redirected later while a code that points straight at a long URL cannot.",
        ],
      },
      {
        heading: "How The Explainers Treat PRL.gg Features",
        body: [
          "When an article mentions the product, it describes behaviour the product actually has: a link opened once is counted once, even if a browser prefetches it or a sleeping tab is restored; a QR code tied to a short link keeps working when the destination changes; and PRL.gg warns before saving if a chosen source does not match the URL. Anything planned rather than available, such as API integrations, is labelled as a future direction. Plan names, prices and limits are not published, so articles do not quote them.",
        ],
      },
      {
        heading: "Suggesting A Topic",
        body: [
          "If there is a link question you would like explained, send it through the in-app Suggest a feature option. Questions that come up repeatedly in support are often the best candidates for a clear, general explainer.",
        ],
      },
      {
        heading: "Using The Blog With Your Team",
        body: [
          "Explainers can serve as shared reference points. When someone new joins and needs to understand why UTM values are chosen from a saved list rather than typed freely, or why printed codes should point at a managed short link, linking them to the relevant article is quicker than explaining from scratch. Pairing an article with the matching guide gives them both the reason and the steps.",
        ],
      },
    ],
    faqs: [
      { q: "Can I Share Articles With Colleagues?", a: "Yes. Every article has its own address, so you can send it to anyone who needs the background." },
      { q: "Can I Suggest A Subject For An Article?", a: "Yes. Use the in-app Suggest a feature option and describe the question you would like answered." },
      { q: "How Often Is The Blog Updated?", a: "New explainers appear in the list automatically when they are published. No fixed schedule has been announced." },
      { q: "Are The Articles Only About PRL.gg?", a: "No. Many explain general link and tracking concepts that apply to any tool." },
      { q: "Where Are The Step-By-Step Tutorials?", a: "In the guides section, which lists every how-to guide for PRL.gg." },
    ],
    related: ["guides", "insights", "resources", "utm/utm-naming-conventions"],
    status: "verified",
  },
  {
    slug: "insights",
    category: "library",
    template: "hub",
    title: "Insights",
    seoTitle: "Link Management Insights And Comparisons",
    description:
      "Comparisons and analysis on link management: shorteners versus platforms, static QR generators, UTM spreadsheets and other common choices.",
    eyebrow: "Library",
    intro:
      "Insights brings together PRL.gg's comparison and analysis pages. Each one weighs up a common choice in link management and explains the trade-offs in neutral terms. The full list appears below.",
    audience: "Decision-makers comparing approaches to sharing and tracking links.",
    intent: "informational",
    capabilities: ["shortening", "qr", "utm", "campaigns"],
    sections: [
      {
        heading: "Why Comparisons Rather Than Claims",
        body: [
          "Choosing how to manage links is rarely about one feature. It is about how a tool fits the way your team already works, whether tags live in a spreadsheet, whether printed QR codes can be changed later, whether one person or a whole team creates links. The pages in this section set those choices side by side.",
          "The comparisons are competitor-neutral. They describe categories of tool and ways of working, not named rival products, and they avoid scoring or ranking anyone.",
        ],
      },
      {
        heading: "Topics Covered",
        body: ["The listing below updates automatically. Current themes include:"],
        bullets: [
          "The difference between a simple URL shortener and a full link management platform.",
          "Static, one-off QR images compared with QR codes tied to a managed short link.",
          "Keeping UTM tags in spreadsheets compared with keeping them in a saved library inside the product.",
        ],
      },
      {
        heading: "Reading These Pages Well",
        body: [
          "Each comparison ends with the situations where the simpler option is perfectly adequate. Not every team needs a platform, and these pages try to make that clear rather than push everyone toward the same answer. For the practical side, the guides show how to carry out each approach in PRL.gg.",
        ],
      },
      {
        heading: "Matching A Comparison To Your Situation",
        body: [
          "Start from the decision you are actually facing. If you are wondering whether a free shortener is enough, the shortener versus platform comparison sets out what changes once several people create links and you need history, roles and campaign reporting. If you are about to print signage or packaging, the QR comparison explains why a code tied to a managed short link can be pointed somewhere new later. If your team keeps UTM values in a shared spreadsheet, the UTM comparison looks at what a saved library of sources, mediums and terms does differently, including the warning PRL.gg shows when a chosen source does not match the URL.",
        ],
      },
      {
        heading: "Questions To Ask Of Any Link Tool",
        body: [
          "Whichever comparison you read, a short checklist helps you apply it. Can a destination be changed after a link is printed? Can several people work in one place with different permissions, and is there a record of who changed what? Are UTM values chosen from a saved list or typed freshly each time? Does the tool count a single open once, or inflate numbers through prefetching? Can a link be protected, expired or switched off without reissuing it?",
          "PRL.gg answers each of those with a documented feature, but the questions are worth asking of every option you consider, including a free shortener or a spreadsheet.",
        ],
      },
      {
        heading: "What These Pages Will Not Do",
        body: [
          "The insights section does not publish benchmarks, market statistics or survey results, because PRL.gg has released none. Where a comparison mentions cost, it talks about effort and risk rather than prices, since plan pricing is not published on this site.",
        ],
      },
      {
        heading: "Turning A Comparison Into A Decision",
        body: [
          "After reading, write down which side of each comparison describes your team today and which describes where you want to be in a year. If the answers match, the simpler option may be right. If they differ, try the relevant guide on a real campaign before committing, so the decision rests on your own experience.",
        ],
      },
    ],
    faqs: [
      { q: "Do The Comparisons Include Prices?", a: "No. PRL.gg does not publish plan names or prices, so the comparisons discuss effort and risk rather than cost figures." },
      { q: "Do The Insights Pages Compare Named Competitors?", a: "No. They compare categories of tool and ways of working, without naming or scoring other products." },
      { q: "Will More Comparisons Be Added?", a: "Yes. New comparison and analysis pages are listed here automatically when published." },
      { q: "Are There Published Industry Reports?", a: "Not yet. The reports page explains what is planned." },
      { q: "Do The Comparisons Always Recommend PRL.gg?", a: "No. Each one names the situations where a simpler approach is enough, so you can decide for yourself." },
    ],
    related: ["compare/url-shortener-vs-link-management-platform", "compare/static-qr-generator-vs-prl-qr", "compare/utm-spreadsheets-vs-utm-library", "blog"],
    status: "verified",
  },
  {
    slug: "guides",
    category: "library",
    template: "hub",
    title: "Guides",
    seoTitle: "PRL.gg How-To Guides And Tutorials",
    description:
      "Twenty step-by-step PRL.gg tutorials: creating short links, adding UTM tags, QR codes, protection, campaigns, bulk upload, teams and analytics.",
    eyebrow: "Library",
    intro:
      "These guides walk through specific tasks in PRL.gg, one step at a time. All twenty tutorials are listed below, from creating your first short link to reading analytics and installing the browser extension.",
    audience: "New and existing PRL.gg users who want to complete a specific task.",
    intent: "informational",
    capabilities: ["create-link-steps", "utm", "qr", "password", "expiry", "bulk", "team", "analytics", "extension"],
    sections: [
      {
        heading: "How The Guides Are Written",
        body: [
          "Each guide focuses on one job and follows the order you meet things in the product. Creating a link, for instance, runs through the Link, UTM Tracking, Security, Scheduling and Review steps, so the guide does the same. Screens and labels match what PRL.gg documents, and nothing is described that the product does not do.",
        ],
      },
      {
        heading: "What The Guides Cover",
        body: ["The tutorials fall into a handful of groups:"],
        bullets: [
          "Getting started: your first short link, UTM parameters and links for several sources.",
          "QR codes: downloading a code for print or screen.",
          "Protection: passwords, expiry dates, click limits, country rules and disabling a link.",
          "Managing links: changing a destination, bulk upload, campaigns and crediting affiliates.",
          "Teams and insight: inviting your team, reading analytics, comparing periods and fixing a source mismatch.",
          "Beyond links: creating a Profile page and installing the browser extension.",
        ],
      },
      {
        heading: "When A Guide Is Not Enough",
        body: [
          "If a step does not match what you see, the in-app Support page lets you request help and follow its status. For background on the concepts behind a task, the blog explains them in more general terms.",
        ],
      },
      {
        heading: "Suggested Order For New Users",
        body: [
          "If this is your first week with PRL.gg, a sensible path is to create your first short link, then add UTM parameters to it, then download its QR code. Once that feels familiar, try creating links for several sources at once and grouping them in a campaign. Team owners should invite colleagues and set roles early, before many links exist, so that history and activity are attributed from the start. Bulk upload is worth learning once you have a spreadsheet of links to create, and the analytics guides make most sense after a few days of real clicks have come in.",
        ],
      },
      {
        heading: "Guides For Protecting And Retiring Links",
        body: [
          "Several guides deal with what happens after a link is shared. You can add a password that visitors must enter before the redirect resolves, set an expiry date and time after which PRL.gg disables the link automatically, cap a link at a set number of clicks for one-time use, or allow and block visitors by country. If something needs to stop at once, disabling a link switches it off instantly, and an expired link can be extended or reactivated without reissuing it.",
        ],
      },
      {
        heading: "Guides For Keeping Data Tidy",
        body: [
          "Reports are only as good as the tags behind them. The guide on fixing a source mismatch explains the warning PRL.gg shows when a chosen source does not match the URL, and the issues raised when clicks mostly arrive from a different site than the one tagged. Read it alongside the UTM guides so that problems are caught before a campaign launches rather than after.",
        ],
      },
    ],
    faqs: [
      { q: "Is There A Guide For Stopping A Link Quickly?", a: "Yes. The guide on disabling a link explains how to switch it off instantly, and the expiry guide covers reactivating it later." },
      { q: "How Many Guides Are There?", a: "Twenty how-to guides are currently published and listed on this page." },
      { q: "Do I Need An Account To Follow Them?", a: "To carry out the steps you will need to be signed in to PRL.gg, but you can read every guide without one." },
      { q: "What If A Screen Looks Different?", a: "Use the in-app Support page to ask for help; the product is updated regularly." },
      { q: "Is There A Guide For Team Owners?", a: "Yes. The guide on inviting your team covers adding colleagues and choosing their roles." },
    ],
    related: ["guides/create-your-first-short-link", "guides/add-utm-parameters", "guides/bulk-upload-links", "blog", "resources"],
    status: "verified",
  },
  {
    slug: "reports",
    category: "library",
    template: "company",
    title: "Reports",
    seoTitle: "PRL.gg Research Reports: Not Yet Published",
    description:
      "PRL.gg has not published any research reports. Find out what future reports are intended to examine and where to find practical material today.",
    eyebrow: "Library",
    intro:
      "This is where PRL.gg research reports will be published. None have been released yet, and no publication dates have been set.",
    audience: "Analysts and marketers looking for data-led research on links and campaigns.",
    intent: "informational",
    capabilities: ["analytics", "utm"],
    sections: [
      {
        heading: "No Reports Have Been Released",
        body: [
          "PRL.gg has not published research, benchmarks or surveys of any kind. You will not find industry averages, click-through benchmarks or trend figures attributed to PRL.gg, and any such number circulating elsewhere does not come from us.",
          "Research that draws on aggregated product data raises real questions about method and privacy, so we would prefer to publish nothing until a report can be done properly.",
        ],
      },
      {
        heading: "What A Report Would Set Out To Examine",
        body: [
          "If and when reports are produced, the intention is to look at practical questions that link-sharing teams face, rather than headline statistics. Possible subjects include:",
        ],
        bullets: [
          "How teams structure UTM naming, and where inconsistent tags cause reporting gaps.",
          "How often links are shared in print or on signage and later need a new destination.",
          "Which protections, passwords, expiry, click limits, country rules, teams actually reach for.",
        ],
        note: "These are possible subjects only. No report on any of them exists today.",
      },
      {
        heading: "Standards For Any Future Report",
        body: [
          "Every report would explain its method plainly: where the data came from, how large the sample was, what time period it covered and what it cannot tell you. Aggregated product data would only be used in a way consistent with PRL.gg's privacy policy once it is published (see the Privacy Policy page), and individual customers would never be identifiable.",
          "Findings would be presented with their limitations, not rounded into marketing claims.",
        ],
      },
      {
        heading: "Useful Material Available Now",
        body: [
          "For practical help today, the guides cover specific tasks step by step, the resources section explains core concepts, and the blog lists every explainer article. If you have a research question you would like PRL.gg to investigate, you can raise it through the in-app Suggest a feature option.",
        ],
      },
      {
        heading: "Measuring Your Own Links Instead",
        body: [
          "While there is no published research, your own link data is often more relevant than any industry average. PRL.gg reports clicks, unique visitors, sources, referrers, devices, browsers and countries for each link and campaign, and the Performance chart compares any period with the previous one or with the same months last year. A careful look at those numbers for your own audience will usually answer the questions people hope a benchmark report will settle.",
        ],
      },
      {
        heading: "Evaluating Research From Any Source",
        body: [
          "Link and marketing benchmarks are widely circulated, and many are difficult to check. Before relying on one, ask who collected the data and why, how many organisations or links it covers, which sectors and regions dominate the sample, and over what dates. Look for a definition of each metric: a click-through rate measured on email differs from one measured on social posts, and a count that includes automated prefetching will look higher than one that does not.",
          "A report that hides its method, or publishes only flattering averages, tells you little about your own audience.",
        ],
      },
      {
        heading: "Questions You Can Answer From Your Own Data",
        body: [
          "Many of the questions people bring to industry research can be answered directly in PRL.gg. Which channel sends the most clicks for a given campaign? Do visitors arrive mostly on mobile or desktop? Which countries respond, and at what times of day, as shown by the clicks heatmap? Do printed QR codes perform differently from social links pointing at the same page? Giving each placement its own slug makes every one of these answerable without waiting for anyone else's study.",
        ],
      },
      {
        heading: "Setting Up Links So Your Data Is Comparable",
        body: [
          "Your own figures are only comparable if links are set up consistently. Give each placement its own slug rather than reusing one link everywhere, choose UTM sources from the saved library so that the same channel is never spelt two ways, and group related links into a campaign so the whole effort reads as one number. Set the workspace timezone correctly, because it decides how days and report periods are counted. With those habits in place, the comparisons you draw between months, channels and countries rest on like-for-like data.",
          "PRL.gg also helps keep counts honest: a link opened once is counted once, even when a browser prefetches it or a sleeping tab is restored.",
        ],
      },
    ],
    faqs: [
      { q: "Why Does The Workspace Timezone Matter For My Reports?", a: "It decides which day a click falls on and how report periods are counted, so an incorrect setting can shift figures between days." },
      { q: "How Should I Judge A Benchmark I Found Elsewhere?", a: "Check who collected it, the sample size and sectors, the dates covered and how each metric was defined. Without those details, treat it with caution." },
      { q: "Has PRL.gg Published Any Research?", a: "No. There are no PRL.gg reports, benchmarks or surveys at present." },
      { q: "Will Reports Use Customer Data?", a: "Any future report would explain its data sources and method, and would never identify individual customers." },
      { q: "Can I Suggest A Topic?", a: "Yes. Use the in-app Suggest a feature option to send ideas to the team." },
      { q: "Is There A Benchmark Click-Through Rate I Should Aim For?", a: "PRL.gg does not publish one. Comparing your own links over time, using the Performance chart and period comparison, is a more reliable guide for your audience." },
    ],
    related: ["guides", "resources", "blog", "insights"],
    status: "needs-client-input",
    indexable: false,
  },
  {
    slug: "whitepapers",
    category: "library",
    template: "company",
    title: "Whitepapers",
    seoTitle: "PRL.gg Whitepapers: In Preparation",
    description:
      "No PRL.gg whitepapers are available yet. This page outlines the in-depth subjects planned and points to guides and resources you can use now.",
    eyebrow: "Library",
    intro:
      "Whitepapers are long-form documents that explore one subject in depth. PRL.gg has not published any yet; this page outlines the kind of material that may appear.",
    audience: "Managers and specialists who want a thorough treatment of a link management topic.",
    intent: "informational",
    capabilities: ["team", "logs", "link-history", "campaigns", "utm"],
    sections: [
      {
        heading: "Current Status",
        body: [
          "There are no PRL.gg whitepapers available to download or read. No gated documents exist, and no email sign-up is required to access anything on this page because there is nothing to access yet.",
        ],
      },
      {
        heading: "How A Whitepaper Differs From A Guide",
        body: [
          "A guide tells you which buttons to press. A whitepaper would step back and explain the reasoning: why a team might adopt a particular approach, what the alternatives are, and what to watch out for. It would be closer to a considered briefing document than a tutorial, and suitable for sharing with colleagues who need to make or approve a decision.",
        ],
      },
      {
        heading: "Subjects That May Be Covered",
        body: ["Possible long-form subjects, none of which has been written yet, include:"],
        bullets: [
          "Governing links across a team: roles from Owner to Viewer, link history and activity logs.",
          "Designing a UTM scheme that survives staff changes, using a saved library of sources.",
          "Running offline-to-online campaigns where printed QR codes must stay valid for months.",
          "Planning a migration of existing links into a managed platform using bulk upload.",
        ],
      },
      {
        heading: "Editorial Principles",
        body: [
          "Any whitepaper would describe PRL.gg only in terms of documented features, would distinguish clearly between general good practice and product capability, and would not include unverified statistics. Future capabilities, such as the planned API direction, would be labelled as future rather than presented as available.",
          "Until something is published, the resources section and the How-to Guides are the most detailed material available.",
        ],
      },
      {
        heading: "Who A Whitepaper Would Be Written For",
        body: [
          "The intended reader is someone who has to explain a choice to others: a marketing lead making the case for consistent tagging, an operations manager deciding who may create or disable links, or a business owner weighing up whether printed QR codes should point at a managed link rather than a fixed address. Each document would aim to give that reader enough context to make a sound decision and to describe it accurately to colleagues, without overstating what any tool can do.",
          "Where a topic has a simpler answer, such as a single person sharing a handful of links, the document would say so rather than suggest more process than is needed.",
        ],
      },
      {
        heading: "Assessing A Whitepaper From Any Vendor",
        body: [
          "Vendor whitepapers vary widely in usefulness. A good one defines its problem precisely, separates general practice from product claims, cites sources for any figures, and admits where its advice does not apply. A weaker one reads as a long brochure, quotes unattributed statistics, or asks for detailed personal information before you can judge whether it is worth reading. It is reasonable to skim the contents and conclusions before handing over contact details anywhere.",
        ],
      },
      {
        heading: "Building Your Own Briefing Today",
        body: [
          "If you need to present a link management decision internally now, the existing material can be assembled into a short briefing. The comparison pages explain the trade-offs between a simple shortener, static QR images and spreadsheet-based tagging. The guides document how roles, campaigns, bulk upload and protections behave. The resources section covers link hygiene for teams. Together they give a decision-maker an accurate picture without any claim that goes beyond documented behaviour.",
          "A call with the team can fill gaps that the written material leaves, particularly on plans and pricing, which are not published.",
        ],
      },
      {
        heading: "Topics Where A Deeper Document Would Help",
        body: [
          "Some decisions deserve more than a guide. Link governance is one: deciding who may create, edit, disable or only view links, and how the Logs page and per-link history support accountability, involves policy as much as product. Another is retiring links well, using expiry dates, click limits and disabling without breaking material already in circulation. A third is source discipline, where the warning PRL.gg shows for a mismatched source and the issues raised for unexpected referrers are only useful if a team agrees how to respond to them.",
          "These are the areas where a considered long-form treatment would add most, should whitepapers be written.",
        ],
      },
    ],
    faqs: [
      { q: "Which Subjects Would Benefit Most From A Whitepaper?", a: "Link governance, retiring links safely and agreeing how a team responds to source warnings and issues." },
      { q: "What Should A Good Whitepaper Include?", a: "A precise problem, a clear line between general practice and product claims, sourced figures, and honest limits on where its advice applies." },
      { q: "How Can I Brief Colleagues Without A Whitepaper?", a: "Combine the comparison pages, the relevant guides and the resources section, and book a call for anything they do not cover." },
      { q: "Can I Download A PRL.gg Whitepaper?", a: "Not yet. None have been published." },
      { q: "Will Whitepapers Be Gated Behind A Form?", a: "That has not been decided. No whitepapers exist yet." },
      { q: "What Is The Most In-Depth Material Available Today?", a: "The resources section and the step-by-step guides." },
      { q: "Would Whitepapers Cover The Planned API?", a: "Only as a future direction, clearly labelled. PRL.gg has no public API available today, so no document would describe one as usable." },
    ],
    related: ["resources", "guides", "resources/link-hygiene-for-teams", "blog"],
    status: "needs-client-input",
    indexable: false,
  },
  {
    slug: "webinars",
    category: "library",
    template: "company",
    title: "Webinars",
    seoTitle: "PRL.gg Webinars And Product Demonstrations",
    description:
      "PRL.gg has not scheduled or recorded any webinars. Learn what sessions may cover and how to get a one-to-one product walkthrough instead.",
    eyebrow: "Library",
    intro:
      "Live sessions and recorded product demonstrations will be listed here. None have been scheduled or recorded so far. If you want to see the product now, a one-to-one call is the quickest route, and the written guides cover each step in the meantime.",
    audience: "Teams who prefer to learn by watching a live walkthrough.",
    intent: "informational",
    capabilities: ["create-link-steps", "analytics", "bulk", "support"],
    sections: [
      {
        heading: "No Sessions Scheduled",
        body: [
          "PRL.gg has not run any public webinars, and there is no recording library. There are no registration forms on this page, and no dates to announce. When a session is planned it will be listed here with its date, its time zone and a short agenda.",
        ],
      },
      {
        heading: "Formats That May Be Offered",
        body: ["Sessions are likely to fall into two broad formats:"],
        bullets: [
          "Product walkthroughs: following a link through creation, tracking, protection and reporting.",
          "Focused workshops: a single task, such as preparing a bulk upload file or building a UTM library.",
        ],
      },
      {
        heading: "What A Walkthrough Would Show",
        body: [
          "A typical demonstration would follow the step-by-step creation flow, Link, UTM Tracking, Security, Scheduling and Review, then show how the result appears in the Links list and in Analytics, including the Performance chart and period comparison. Questions would be taken live where possible.",
          "Recordings, if made, would be published here so that teams in other time zones could watch at a convenient time.",
        ],
      },
      {
        heading: "Seeing The Product Today",
        body: [
          `You do not need to wait for a webinar. You can book a call at ${BOOK}, choosing a time or meeting straight away via Google Meet, and the team will walk you through the parts most relevant to your work. The guides also cover each task in writing.`,
        ],
      },
      {
        heading: "Workshop Topics Under Consideration",
        body: [
          "Focused workshops would suit tasks that benefit from seeing someone else do them once. Preparing a bulk upload is a good example: downloading the sample file, following the column guide, uploading, then reading the Recent uploads history to see which rows were created, skipped or failed and why. Another would be setting up the UTM library so that each source carries its usual medium, spots and terms, and then creating links for several places at once.",
          "Protection settings, passwords, expiry dates, click limits and country rules, could form a third short session, since teams often want to see how each one behaves for a visitor before relying on it.",
        ],
        note: "These are candidate topics. No workshop has been scheduled.",
      },
      {
        heading: "Getting The Most From A One-To-One Walkthrough",
        body: [
          "A booked call can be more useful than a public webinar, because it can follow your own situation. Before the call, note the channels you share links on, whether anything goes to print, how many people would create links and what reports you currently send. During the call, ask to see the parts that matter to you: perhaps the Mine and Workspace switch, the Roles and access settings, the UTM library, or how a bulk upload reports skipped and failed rows.",
          "Afterwards, the matching written guides let you repeat each step at your own pace.",
        ],
      },
      {
        heading: "Learning On Your Own In The Meantime",
        body: [
          "The guides section is effectively a written walkthrough. Working through creating a first short link, adding UTM parameters, downloading a QR code and reading analytics covers much of what an introductory session would show. If a screen does not match what a guide describes, the in-app Support page lets you request help and follow its status.",
        ],
      },
      {
        heading: "Judging Any Product Webinar",
        body: [
          "Recorded demonstrations from any software company are most useful when they show real screens performing real tasks, rather than slides describing them. Watch for what happens when something goes wrong, such as an invalid row in an upload or a source that does not match its URL, because that reveals more than a smooth happy path. Note whether features are described as available or planned, and treat anything announced as coming soon as a future possibility rather than part of what you would buy today.",
          "Any PRL.gg session would follow the same standard, labelling the planned API direction as future.",
        ],
      },
    ],
    faqs: [
      { q: "Would A Session Show Future Features?", a: "Only clearly labelled as future. API integrations, for example, are a stated direction and are not available today." },
      { q: "What Should I Prepare Before A Walkthrough Call?", a: "A list of your channels, any printed placements, how many people would create links and the reports you currently produce." },
      { q: "Can I Bring Colleagues To A Booked Call?", a: "Mention it when you book. The call can then focus on the questions your colleagues need answered." },
      { q: "Are There Any Upcoming PRL.gg Webinars?", a: "No sessions are scheduled at present." },
      { q: "Is There A Library Of Recorded Demos?", a: "Not yet. Any recordings will be added to this page as soon as they exist, with a short summary of each." },
      { q: "How Can I Get A Demonstration Now?", a: "Book a call through the book-a-call page for a one-to-one walkthrough." },
      { q: "Will Sessions Cost Anything?", a: "No webinar format or pricing has been announced, so there is nothing to pay for or register for at this stage." },
    ],
    related: ["guides", "contact/sales", "resources", "blog"],
    status: "needs-client-input",
    indexable: false,
  },
  {
    slug: "events",
    category: "library",
    template: "company",
    title: "Events",
    seoTitle: "PRL.gg At Conferences, Workshops And Events",
    description:
      "PRL.gg has no conferences, workshops or event appearances to announce. See what this page will list and how to arrange a conversation instead.",
    eyebrow: "Library",
    intro:
      "Conferences, workshops and in-person appearances involving PRL.gg will be listed here. There are none to announce at present.",
    audience: "People who would like to meet the PRL.gg team or attend a hands-on workshop.",
    intent: "informational",
    capabilities: ["support"],
    sections: [
      {
        heading: "Nothing On The Calendar",
        body: [
          "PRL.gg has not announced any conference talks, exhibition stands, meet-ups or workshops. No speaking slots have been confirmed and there is no event sponsorship to report. This page is deliberately kept rather than hidden, so that future listings have a permanent home.",
        ],
      },
      {
        heading: "What Listings Will Include",
        body: ["When events are added, each listing is intended to show:"],
        bullets: [
          "The event name, organiser, date and location, or a note that it is online.",
          "Whether PRL.gg is speaking, exhibiting or running a workshop.",
          "A brief description of the session and who it is for.",
          "How to register, through the organiser where relevant.",
        ],
      },
      {
        heading: "Not To Be Confused With Event Links",
        body: [
          "PRL.gg the product is often used for events, giving each poster, ticket page or channel its own slug, printing QR codes and setting links to expire after the day. That is a use of the product, described on the events industry page and on the Profile pages for events. This page is about events PRL.gg itself attends or hosts.",
        ],
      },
      {
        heading: "Meeting The Team",
        body: [
          `If you are organising an event and would like PRL.gg to take part, or you simply want to talk to the team, the best route is to book a call at ${BOOK}. Media enquiries have their own contact page.`,
        ],
      },
      {
        heading: "The Kinds Of Events That Would Make Sense",
        body: [
          "PRL.gg's audience spans marketers, agencies, small businesses, creators and sectors such as real estate and retail, so relevant events might range from digital marketing conferences to local business meet-ups. A hands-on workshop format would probably be more useful than a sales presentation: attendees bringing a real campaign, creating per-channel slugs and QR codes, and leaving with links they can use the next day.",
          "Online sessions are covered separately on the webinars page. This page is reserved for appearances with a physical venue or an organiser other than PRL.gg.",
        ],
        note: "This describes the type of event that may be considered. Nothing has been planned or confirmed.",
      },
      {
        heading: "Checking Event Claims",
        body: [
          "Event listings elsewhere occasionally name companies as speakers or sponsors before anything has been agreed. If you see PRL.gg listed at a conference, check this page first. If it is not listed here, the appearance has not been confirmed by PRL.gg, and it is worth asking the organiser where the information came from.",
        ],
      },
      {
        heading: "Preparing Links For An Event You Are Running",
        body: [
          "If you arrived here while planning your own event, the product side may be more immediately useful. A practical approach is to give each placement its own slug, such as the poster, the ticket email and the programme, all pointing at one destination. Download a QR code for anything printed, set an expiry date so links close after the day, and if the venue page moves, change the destination without reprinting. An Event Profile page can collect the schedule, map and social links in one place, with its own visit and click analytics.",
        ],
      },
      {
        heading: "Inviting PRL.gg To An Event",
        body: [
          "If you organise a conference or meet-up and think a session on link management would suit your audience, a short note through the book-a-call page is the best start. Include the event name, date and location, the expected audience, the format you have in mind and any deadlines. There is no speaker programme, so there is no application form and no guarantee of a reply within a set time, but a clear and specific invitation is far easier to consider.",
          "Useful subjects for an audience of marketers or small businesses might include tagging campaigns consistently, keeping printed QR codes working after a page moves, and reading click analytics without overstating what they show.",
        ],
      },
    ],
    faqs: [
      { q: "Can PRL.gg Links Close Automatically After My Event?", a: "Yes. Set an expiry date and time when creating each link and PRL.gg disables it once that moment passes. If you need it again, extend or reactivate it without reissuing the link." },
      { q: "Does An Event Profile Page Record Visits?", a: "Yes. Profile analytics show visits, unique visitors, clicks per link and per social icon, and the countries, devices and browsers behind them, which helps you see how attendees used the page before and after the day." },
      { q: "What Should An Event Invitation Include?", a: "The event name, date, location, audience, intended format and any deadlines, sent through the book-a-call page." },
      { q: "An Event Lists PRL.gg As A Sponsor. Is That Confirmed?", a: "Only if it also appears on this page. Anything not listed here has not been confirmed by PRL.gg." },
      { q: "Will PRL.gg Be At Any Upcoming Conferences?", a: "No appearances have been announced." },
      { q: "Can I Invite PRL.gg To Speak At My Event?", a: "You can raise it by booking a call; there is no formal speaker programme yet." },
      { q: "Where Can I Learn About Using PRL.gg For My Own Event?", a: "See the events industry page and the Profile pages for events." },
      { q: "Will Event Listings Include Online Sessions?", a: "No. Online sessions belong on the webinars page. This page is for conferences, workshops and meet-ups with a physical venue or an outside organiser." },
      { q: "How Will I Hear About New Events?", a: "New appearances will be added to this page when confirmed. No mailing list or announcement schedule exists for them yet, so checking back is currently the only route." },
    ],
    related: ["industries/events", "profiles/event-profile-pages", "contact/media", "guides", "blog"],
    status: "needs-client-input",
    indexable: false,
  },

  // ───────────────────────────── Business ─────────────────────────────
  {
    slug: "partners",
    category: "business",
    template: "company",
    title: "Partners",
    seoTitle: "Partner With PRL.gg: Programme Status",
    description:
      "PRL.gg has not launched a formal partner programme. Learn which partnership models may be considered and how to register your interest now.",
    eyebrow: "Partners",
    intro:
      "PRL.gg has not yet published a partner programme. There are no partner tiers, benefits or commercial terms to describe. If you see a fit, you can still start a conversation.",
    audience: "Agencies, consultancies and technology companies considering a partnership with PRL.gg.",
    intent: "commercial",
    capabilities: ["team", "campaigns", "workspaces", "support"],
    sections: [
      {
        heading: "Where Things Stand",
        body: [
          "No partner programme, reseller arrangement or certification scheme exists publicly. PRL.gg has not published eligibility criteria, revenue-sharing models, discounts for partners or marketing support commitments, and this page will not suggest any.",
          "What does exist is a product that some kinds of partner may find useful to work alongside, particularly agencies that already manage campaigns for several clients.",
        ],
      },
      {
        heading: "Partnership Models That May Be Explored",
        body: ["Any of the following would need to be designed and published by PRL.gg before it could be offered:"],
        bullets: [
          "Agency or service partners who set up and run PRL.gg for their clients.",
          "Referral partners who introduce new customers.",
          "Technology partners, once the planned API direction becomes available. No API is available today.",
        ],
        note: "None of these models is currently live, and no terms have been set for any of them.",
      },
      {
        heading: "What A Published Programme Would Explain",
        body: [
          "When a programme is introduced, this page will set out who it is for, what each party commits to, how partners are supported, and where the full terms can be read. It will also link to a directory of approved partners so that customers can find help.",
        ],
      },
      {
        heading: "Registering Interest",
        body: [
          "If you would like to be considered when a programme is designed, use the partnerships contact page. Tell us what kind of organisation you are, who your clients or users are, and how you imagine working with PRL.gg. Registering interest does not create any agreement or entitlement.",
        ],
      },
      {
        heading: "Why Agencies Are The Most Natural Fit Today",
        body: [
          "Agencies already do much of what a service partner would do. Within PRL.gg they can keep each client's work in its own workspace, give staff the right role from Owner through to Viewer, group links into campaigns, and use the activity logs and link history to show who changed what. None of that depends on a partner agreement. If a programme is introduced, it would most likely build on this everyday use rather than replace it.",
        ],
      },
      {
        heading: "How To Evaluate Any Partner Programme",
        body: [
          "When a software company does publish a partner programme, a few points deserve close reading. Check what each side commits to in writing, not only in the brochure. Look at how referrals or client accounts are attributed, who owns the customer relationship, what happens to client data if the partnership ends, and whether the programme requires you to meet targets. Ask how partner status can be lost, and whether you may describe yourself publicly as a partner and in what words.",
          "These questions apply to every vendor. For PRL.gg, there are no answers to give yet, because no programme has been designed.",
        ],
      },
      {
        heading: "Serving Several Clients Well Today",
        body: [
          "Agencies that use PRL.gg as customers can already put good practice in place. Keep each client's links clearly separated, agree a UTM naming scheme with every client before the first campaign, and save their usual sources in the UTM library so staff choose rather than type. Give each channel its own slug and group the work into campaigns, so you can report a whole campaign as one number and then break it down by source, device and country. When a campaign ends, archive it to hide it from day-to-day lists; its links stay intact.",
          "Owners and admins can review team activity over 7, 30 or 90 days, showing links made and edited, QR codes, campaigns and issues handled per person. That can be useful when explaining to a client who has worked on their account.",
        ],
      },
      {
        heading: "Technology Integrations",
        body: [
          "Software companies sometimes ask about connecting their product to PRL.gg. API integrations are a stated future direction, with no public API, documentation or timeline available today. Any technology partnership would depend on that work first, so it is too early to discuss integration terms.",
        ],
      },
    ],
    faqs: [
      { q: "When Will An API Be Available For Integration?", a: "No date has been published. API integrations are a future direction only, and nothing can be integrated with today." },
      { q: "Can I Call My Agency A PRL.gg Partner?", a: "No. Without a published programme and agreement, no organisation holds partner status, so it should not be described that way to clients." },
      { q: "Is There Partner Pricing Or A Reseller Discount?", a: "None has been published. PRL.gg does not publish plan names or prices, so any pricing question should be raised directly with the team." },
      { q: "Does PRL.gg Have A Partner Programme?", a: "Not yet. No programme, tiers, benefits or terms have been published, and none should be assumed." },
      { q: "Can Agencies Use PRL.gg For Client Work Today?", a: "Yes, as customers. Workspaces, campaigns and team roles support managing links for several clients, but there is no partner status attached." },
      { q: "Is There A Technology Integration Programme?", a: "No. API integrations are a future direction only; nothing is available to integrate with yet." },
      { q: "How Do I Register Interest?", a: "Use the partnerships contact page and describe your organisation, the clients or users you serve, and the kind of partnership you have in mind." },
    ],
    related: ["contact/partners", "use-cases/agencies", "partners/become-a-partner", "use-cases/developers"],
    status: "needs-client-input",
    indexable: true,
  },
  {
    slug: "partners/become-a-partner",
    category: "business",
    template: "contact",
    title: "Become A Partner",
    seoTitle: "Become A PRL.gg Partner: Express Interest",
    description:
      "There is no open application for PRL.gg partners yet. Here is what to include when you register interest and what happens after you get in touch.",
    eyebrow: "Partners",
    intro:
      "There is no formal partner application process yet. You can, however, register your interest so the team knows about you when a programme is designed.",
    audience: "Organisations that would like to become a PRL.gg partner.",
    intent: "transactional",
    capabilities: ["support"],
    sections: [
      {
        heading: "No Open Applications",
        body: [
          "PRL.gg has not opened partner applications, and there is no form that results in partner status. Because no programme exists, there are also no acceptance criteria, approval timelines or onboarding steps to describe. Getting in touch is an expression of interest, not an application.",
        ],
      },
      {
        heading: "What To Include In Your Message",
        body: ["A short, specific note helps the team understand whether there may be a fit in future:"],
        bullets: [
          "Your organisation's name, location and what it does.",
          "The kind of partnership you have in mind: service, referral or technology.",
          "Who your clients or users are, and how they currently handle links and tracking.",
          "Whether you already use PRL.gg yourselves.",
          "A named contact and the best way to reach them.",
        ],
      },
      {
        heading: "What Happens Next",
        body: [
          "Your message reaches the team through the partnerships contact route. There is no published response time. If a programme is later introduced, organisations that registered interest may be contacted, but registering does not guarantee a place, a particular commercial arrangement, or any benefit.",
        ],
      },
      {
        heading: "Using PRL.gg In The Meantime",
        body: [
          "Nothing prevents you from using PRL.gg today. Agencies in particular can set up workspaces, assign team roles and organise client work into campaigns as ordinary customers. If you would like to understand the product before writing to us, a call can be booked through the sales contact page.",
        ],
      },
      {
        heading: "Questions Worth Considering First",
        body: [
          "Before getting in touch, it can help to think through what a partnership would mean in practice for your organisation. Would your clients hold their own PRL.gg accounts, or would you manage links on their behalf? Who on your team would create, edit and disable links, and who would only need to view reports? How would you explain the difference between campaign analytics and the tracking your clients already use?",
          "Answers to these questions make an expression of interest far more useful, and they are worth having whether or not a formal programme ever appears. They also help you decide whether simply using PRL.gg as a customer already gives you what you need.",
        ],
      },
      {
        heading: "Signs Of A Sound Partner Arrangement Elsewhere",
        body: [
          "If you are weighing partnerships with several software companies, it helps to know what a well-run programme usually puts in writing. Expect a clear statement of who the programme is for, the obligations on each side, how leads or client accounts are registered and attributed, what training or support is provided, and how either side may end the arrangement. Expect guidance on how you may use the vendor's name and logo, and on what you may and may not promise clients.",
          "Be cautious of any arrangement that relies on verbal assurances, asks for an upfront fee before terms are shared, or encourages you to describe yourself as a partner before anything is signed.",
        ],
      },
      {
        heading: "Showing Your Fit Through Ordinary Use",
        body: [
          "The strongest expression of interest usually comes from an organisation that already understands the product. An agency could, as an ordinary customer, set up a workspace for its own work, invite colleagues with suitable roles, build a saved UTM library of the sources it uses most, and run a campaign with per-channel slugs and QR codes. That experience makes it far easier to describe, in a message to the team, exactly how you would help clients and where you see gaps.",
          "It also gives you an honest basis for advising clients now, without any claim of partner status. Owners and admins can review the activity logs and team activity view to see how the setup is being used across 7, 30 or 90 days.",
        ],
      },
      {
        heading: "Describing PRL.gg Accurately To Clients",
        body: [
          "If you recommend PRL.gg to clients before any programme exists, describe it in terms of documented behaviour. It can be useful to mention that a link opened once is counted once, that protected links still record analytics, and that a destination can be changed without breaking codes already printed. Avoid quoting plan names, prices or limits, which are not published, and avoid presenting API integrations as available.",
        ],
      },
    ],
    faqs: [
      { q: "Should I Pay Anything To Register Interest?", a: "No. Registering interest is free and creates no agreement. Be wary of anyone asking for a fee in PRL.gg's name." },
      { q: "Is There An Application Form?", a: "No. Use the partnerships contact page to register interest." },
      { q: "How Long Will A Reply Take?", a: "No response time has been published." },
      { q: "Will Registering Interest Make Me A Partner?", a: "No. It simply lets the team know about you in case a programme is introduced." },
      { q: "Can I Describe My Company As A PRL.gg Partner After Writing In?", a: "No. Without a published programme and an agreement, no organisation holds partner status, so please do not describe yourself that way to clients." },
      { q: "Is There A Discount For Agencies?", a: "None has been published. PRL.gg does not publish plan names, prices or partner discounts, so ask the team directly if pricing matters to your enquiry." },
    ],
    related: ["contact/partners", "partners", "use-cases/agencies", "contact/sales"],
    status: "needs-client-input",
    indexable: true,
  },
  {
    slug: "partners/find-a-partner",
    category: "business",
    template: "company",
    title: "Find A Partner",
    seoTitle: "Find A PRL.gg Partner: Directory Planned",
    description:
      "There is no directory of PRL.gg partners yet. Read what the directory will list in future and where to get direct help with PRL.gg today.",
    eyebrow: "Partners",
    intro:
      "This page will eventually help customers find approved organisations that can set up or run PRL.gg on their behalf. No partners have been approved, so the directory is empty.",
    audience: "Customers looking for outside help setting up or managing PRL.gg.",
    intent: "navigational",
    capabilities: ["support", "bulk", "utm"],
    sections: [
      {
        heading: "The Directory Is Empty",
        body: [
          "Because PRL.gg has not launched a partner programme, there are no approved, certified or recommended partners to list. Any organisation describing itself as an official PRL.gg partner is not doing so on the basis of a published programme.",
        ],
      },
      {
        heading: "What The Directory Would Show",
        body: ["Once partners exist, each listing is intended to include:"],
        bullets: [
          "The partner's name, region and languages.",
          "The services offered, such as setup, migration or campaign management.",
          "Sectors they typically work with.",
          "How to contact them directly.",
        ],
      },
      {
        heading: "Getting Help Without A Partner",
        body: [
          "Most setup tasks can be done without outside help. The How-to Guides cover the essentials, including bulk upload for moving many existing links at once and building a saved library of UTM sources. Inside the product, the Support page lets you request help and follow its status, and live chat is available when switched on.",
          `For a guided conversation about your setup, book a call at ${BOOK}.`,
        ],
      },
      {
        heading: "If You Want To Be Listed",
        body: [
          "Organisations hoping to appear here in future should register interest through the partnerships contact page. Listing will depend on a programme being designed and published first.",
        ],
      },
      {
        heading: "Choosing Outside Help Responsibly",
        body: [
          "If you decide to hire a consultant or agency to manage your links before any directory exists, it is sensible to keep ownership of the workspace yourself. PRL.gg's roles let you invite someone as an Admin, Manager or Member rather than handing over the Owner account, and the activity logs and per-link history show what they have changed. Owners and admins can also see which devices a person is signed in on and sign them out when the engagement ends.",
          "These are ordinary product controls available to any customer. They are not a substitute for a vetted partner listing, but they help you work safely with whoever you choose.",
        ],
      },
      {
        heading: "Vetting A Consultant Before Any Directory Exists",
        body: [
          "Without an approved list, choosing outside help is a matter of ordinary due diligence. Ask the consultant to describe how they would structure your workspace, which roles they would give your staff and their own team, and how they would name UTM sources and campaigns so that reports stay readable after they leave. Ask for examples of previous link or tracking work they are permitted to share, and agree in writing who owns the links, the workspace and the data.",
          "A competent adviser should be comfortable explaining what PRL.gg does not do, such as offering API integrations today, rather than promising features that are not documented.",
        ],
      },
      {
        heading: "Tasks Most Teams Can Handle Themselves",
        body: [
          "Many organisations find they need less outside help than they expected. Moving a large set of existing links is handled by bulk upload: download the sample file in Excel or CSV, follow the column guide, upload, and then open the Recent uploads history to see each row's result. Rows whose source does not match their URL are flagged as warnings, and a single download lists every error and warning. Inviting a team takes minutes, and anyone given a temporary password must choose their own at first sign-in.",
        ],
      },
      {
        heading: "Ending An Engagement Cleanly",
        body: [
          "When outside help finishes, a short handover keeps your setup in good order. Review the Logs page for the period of the engagement, using its date filters, search and per-person timeline to see what was changed. Check the Issues page for any open source mismatches or link health warnings. Confirm that saved UTM sources and campaign names follow the scheme you agreed. Then sign the person out of their devices and remove or downgrade their role, so that nothing depends on an account you no longer control.",
          "Export anything you want to keep for your records, such as the activity log or the results of a recent bulk upload, before access is changed.",
        ],
      },
    ],
    faqs: [
      { q: "How Do I Check What A Consultant Changed?", a: "Use the Logs page with its date filters and per-person timeline, and open the history of individual links to see what each one was before." },
      { q: "What Should I Agree With A Consultant Before They Start?", a: "Who owns the workspace, links and data, which role the consultant will hold, and how their access will be removed when the work ends." },
      { q: "Are There Any Approved PRL.gg Partners?", a: "No. No partner programme has been launched, so none are approved." },
      { q: "Who Can Help Me Set Up PRL.gg?", a: "The guides, in-app Support and a booked call with the team." },
      { q: "Can My Agency Be Listed Here?", a: "Register interest through the partnerships contact page; listing depends on a future programme." },
      { q: "Someone Says They Are An Official PRL.gg Partner. Is That Right?", a: "No partner programme has been launched, so no organisation holds official partner status. Check directly with PRL.gg if you are unsure about a claim." },
      { q: "Should I Give A Consultant My Owner Login?", a: "It is safer to invite them with a lower role such as Admin, Manager or Member, so you keep ownership and can remove their access later." },
    ],
    related: ["partners", "contact/partners", "guides/bulk-upload-links", "guides"],
    status: "needs-client-input",
    indexable: false,
  },
  {
    slug: "vendors",
    category: "business",
    template: "company",
    title: "Vendors",
    seoTitle: "Working With PRL.gg As A Vendor Or Supplier",
    description:
      "PRL.gg has not published a vendor or supplier process. Learn what this section will cover and how prospective suppliers can make contact today.",
    eyebrow: "Vendors",
    intro:
      "This section is for companies that would like to supply goods or services to PRL.gg. A formal vendor process has not been published yet.",
    audience: "Suppliers and service providers who want to work with PRL.gg as a business.",
    intent: "informational",
    capabilities: ["support"],
    sections: [
      {
        heading: "Vendors Versus Customers And Partners",
        body: [
          "A vendor sells to PRL.gg, for example hosting, design, legal or professional services. That is different from a customer, who uses PRL.gg, and from a partner, who works alongside PRL.gg to serve customers. This section only concerns the first of these relationships.",
        ],
      },
      {
        heading: "What Has And Has Not Been Published",
        body: [
          "PRL.gg has not released a supplier registration process, onboarding checklist, procurement policy or payment terms. There is no supplier portal. Because of that, this page cannot tell you what documents to prepare or how decisions are made, and it will not guess.",
        ],
      },
      {
        heading: "What This Section Will Eventually Cover",
        body: ["When a process is in place, the vendor pages are intended to explain:"],
        bullets: [
          "How to introduce your company and what information to provide.",
          "Eligibility and onboarding requirements, on the requirements page.",
          "Standards PRL.gg expects of suppliers, on the policies page.",
          "Who to contact about an existing supply relationship.",
        ],
      },
      {
        heading: "Making Contact Now",
        body: [
          `Prospective suppliers can introduce themselves through the general contact page or by booking a call at ${BOOK}. Please keep the first message brief and relevant, and avoid sending unsolicited contracts or invoices.`,
        ],
      },
      {
        heading: "The Kinds Of Supplier This Section Is For",
        body: [
          "Like most software businesses, PRL.gg may at some point buy services such as infrastructure, design, copywriting, translation, accounting, legal advice or recruitment. This section is meant for those organisations. It is not the place to offer advertising placements, link-building or bulk data, which are unlikely to be relevant.",
          "If your company sells a product that PRL.gg customers might use alongside it, that is closer to a partnership conversation, and the partner pages explain the current position.",
        ],
      },
      {
        heading: "How This Page Will Change",
        body: [
          "Once PRL.gg defines a vendor process, this overview will summarise it in a few lines and link to the detailed pages. Until then, each vendor page states plainly that nothing formal has been published, so that no supplier spends time preparing for a process that does not yet exist.",
        ],
      },
      {
        heading: "What Makes A Supplier Approach Welcome",
        body: [
          "Across most organisations, the supplier introductions that receive attention share a few traits. They are short, specific and addressed to a plausible need. They explain what the supplier does in plain terms, give one or two relevant examples, and leave the next step to the buyer. They do not assume a relationship exists, attach paperwork, or follow up repeatedly within days.",
          "The same applies here. A brief, relevant note through the general contact page is more likely to be read than a long proposal sent to several addresses at once.",
        ],
      },
      {
        heading: "Customers Who Are Also Suppliers",
        body: [
          "Some organisations both use PRL.gg and offer services that could be relevant to it. In that case, keep the two conversations separate. Product questions and help requests belong on the in-app Support page, where you can follow their status. A supplier introduction belongs on the general contact route. Mixing them can slow down both, and using a customer relationship does not give a supplier proposal any special standing.",
        ],
      },
      {
        heading: "Questions Suppliers Commonly Ask",
        body: [
          "Prospective suppliers often want to know who makes buying decisions, what budget cycles apply, whether there is a preferred-supplier list and whether proposals are compared formally. PRL.gg has not published any of that information, and this page will not guess at it. If an engagement is discussed, those points would be covered directly with you. Until then, the most helpful thing a supplier can do is keep the introduction short and wait to be asked for more.",
          "Suppliers should also avoid assuming that a vendor relationship would carry any product benefit, such as access to features or preferential plan terms. None has been offered or published.",
        ],
      },
    ],
    faqs: [
      { q: "Can A Supplier Expect Free Access To PRL.gg?", a: "No such benefit has been offered. Supplying services would not in itself carry any product access, discount or plan arrangement, and none should be assumed when introducing your company." },
      { q: "Where Do The Requirements And Policies Pages Fit In?", a: "Requirements will describe what a supplier must provide to start, and policies the standards expected throughout. Both currently state that nothing has been published." },
      { q: "Is There A Preferred-Supplier List?", a: "No such list has been published, and none should be assumed to exist." },
      { q: "I Am A PRL.gg Customer. Should I Use Support To Offer Services?", a: "No. Support is for help with the product. Introduce your services separately through the general contact page." },
      { q: "Does PRL.gg Have A Supplier Portal?", a: "No. No vendor portal or registration process has been published." },
      { q: "How Should A Supplier Get In Touch?", a: "Through the general contact page or by booking a call." },
      { q: "Is This The Same As Becoming A Partner?", a: "No. Vendors supply PRL.gg; partners would work alongside PRL.gg to serve customers." },
      { q: "Are There Current Tenders Or Requests For Proposals?", a: "None have been published. Any formal request for suppliers would be announced through this section once a vendor process exists." },
      { q: "Which Suppliers Is PRL.gg Most Likely To Need?", a: "Typical software-business needs such as infrastructure, design, writing, translation and professional services. Advertising placements and bulk data are unlikely to be relevant." },
    ],
    related: ["contact", "vendors/become-a-vendor", "vendors/requirements", "about"],
    status: "needs-client-input",
    indexable: true,
  },
  {
    slug: "vendors/become-a-vendor",
    category: "business",
    template: "contact",
    title: "Become A Vendor",
    seoTitle: "Become A PRL.gg Vendor: How To Introduce Yourself",
    description:
      "No vendor registration process is published by PRL.gg. Here is how a prospective supplier can introduce itself and what a useful first note contains.",
    eyebrow: "Vendors",
    intro:
      "PRL.gg does not yet run a vendor registration process. Prospective suppliers can still introduce themselves, and this page explains how to do so usefully.",
    audience: "Companies hoping to supply products or services to PRL.gg.",
    intent: "transactional",
    capabilities: ["support"],
    sections: [
      {
        heading: "No Registration Route Yet",
        body: [
          "There is no vendor sign-up form, pre-qualification questionnaire or approved supplier list. Introducing your company does not register you as a supplier and does not commit PRL.gg to a purchase, a tender or a reply.",
        ],
      },
      {
        heading: "Writing A Useful Introduction",
        body: ["A clear first message makes it much easier for the right person to respond:"],
        bullets: [
          "What you supply, in one or two sentences.",
          "Why it may be relevant to a link management platform like PRL.gg.",
          "Where you operate and which currencies or regions you invoice in.",
          "A single named contact with an email address.",
        ],
      },
      {
        heading: "What Not To Send",
        body: [
          "Please do not attach contracts, purchase agreements or invoices to an introduction. Without an agreed engagement they cannot be processed, and they may delay a genuine conversation. Large attachments and unsolicited security questionnaires are also best held back until requested.",
        ],
      },
      {
        heading: "Where To Send It",
        body: [
          `Use the general contact page, or book a short call at ${BOOK} if a conversation would be more efficient. When a formal vendor process is published, this page will be updated with the proper route and requirements.`,
        ],
      },
      {
        heading: "If You Are Already Working With PRL.gg",
        body: [
          "Suppliers with an existing engagement should continue to use the contact details agreed for that work. This page is intended for first introductions only. Routing an established supplier's questions through a general enquiry route can slow them down, so keep the direct contact you were given.",
        ],
      },
      {
        heading: "Timing And Expectations",
        body: [
          "Introductions are read as and when there is a relevant need, which may be some time after you write, or never. Following up repeatedly is unlikely to help. If PRL.gg later publishes a formal process, re-submitting through that route will be the right step, and this page will say so clearly. We would rather set realistic expectations now than promise a pipeline that does not exist.",
        ],
      },
      {
        heading: "Researching PRL.gg Before You Write",
        body: [
          "An introduction lands better when it shows you understand the business. PRL.gg is a link management platform: it creates short links with chosen slugs, generates QR codes, organises UTM tracking through a saved library, groups links into campaigns, protects links with passwords, expiry dates, click limits and country rules, and reports clicks, visitors, sources, devices and countries. It also offers Profile pages and a browser extension. API integrations are a future direction rather than something available now.",
          "Referring accurately to what the product does, rather than to features it does not have, signals that you have read the site carefully.",
        ],
      },
      {
        heading: "A Short Example Structure",
        body: [
          "A practical introduction might run to three short paragraphs. The first states who you are and what you supply. The second explains, in a sentence or two, why that could be relevant to a link management platform, perhaps because you work with software companies of a similar kind. The third gives one named contact and an email address, and says you are happy to wait until there is a need. There is no need for brochures or rate cards at this stage.",
        ],
      },
      {
        heading: "Common Mistakes In Supplier Introductions",
        body: [
          "A few habits reliably make introductions less effective, here and elsewhere. Sending the same message to several addresses means it may be handled by none of them. Claiming an existing relationship that does not exist undermines trust. Offering services unrelated to a software business, such as bulk advertising or purchased contact lists, is unlikely to be relevant. Booking repeated calls to deliver a sales presentation uses a route intended for product conversations.",
          "One clear note, sent once to the right place, is the approach most likely to be read.",
        ],
      },
    ],
    faqs: [
      { q: "Does Introducing My Company Put Me On A Shortlist?", a: "No. There is no shortlist, approved supplier list or tender process. An introduction simply makes the team aware of you in case a relevant need arises later." },
      { q: "Can I Include A Short Portfolio Link?", a: "Yes, a single link to relevant examples is reasonable. Avoid large attachments, which are better held back until they are requested." },
      { q: "Should I Send My Introduction To Several Addresses?", a: "No. Send it once, through the general contact page or a single booked call, so it reaches one place." },
      { q: "How Long Should An Introduction Be?", a: "Three short paragraphs is usually enough: who you are, why it may be relevant and how to reach one named contact." },
      { q: "Is There A Vendor Registration Form?", a: "No. Introduce your company through the contact page or by booking a call." },
      { q: "Will I Receive A Reply?", a: "No response commitment has been published for supplier enquiries, so a reply may come only when a relevant need arises." },
      { q: "Can I Send A Quote Straight Away?", a: "It is better to introduce yourself first; unsolicited quotes and invoices cannot be processed without an agreed engagement." },
      { q: "Should Existing Suppliers Use This Page?", a: "No. Suppliers with a current engagement should keep using the contact agreed for that work, which will reach the right person faster." },
      { q: "Will This Page Change When A Vendor Process Launches?", a: "Yes. It will be updated with the formal route, what to submit and links to the requirements and policies pages, replacing this interim guidance." },
    ],
    related: ["vendors", "contact", "vendors/policies", "about"],
    status: "needs-client-input",
    indexable: true,
  },
  {
    slug: "vendors/requirements",
    category: "business",
    template: "company",
    title: "Requirements",
    seoTitle: "PRL.gg Vendor Requirements: Not Yet Defined",
    description:
      "PRL.gg has not published vendor eligibility or onboarding requirements. See which topics this page will address once requirements are defined.",
    eyebrow: "Vendors",
    intro:
      "This page will set out eligibility and onboarding requirements for PRL.gg suppliers. No requirements have been published, so nothing here should be read as a condition you must meet.",
    audience: "Suppliers preparing to work with PRL.gg.",
    intent: "informational",
    capabilities: [],
    sections: [
      {
        heading: "No Requirements In Force",
        body: [
          "PRL.gg has not defined publicly what a supplier must provide, hold or demonstrate. There is no list of required documents, insurance levels, certifications or registration numbers. Please do not rely on third-party descriptions of PRL.gg vendor requirements.",
        ],
      },
      {
        heading: "Topics This Page Is Expected To Address",
        body: ["Once requirements are agreed, they would typically cover areas such as:"],
        bullets: [
          "Basic company and tax information needed to set up a supplier.",
          "Banking and invoicing details.",
          "Data protection expectations where a supplier handles personal data.",
          "Information security expectations for suppliers with system access.",
          "Any sector-specific or regional conditions.",
        ],
        note: "These are headings only. PRL.gg has not set any specific requirement under them.",
      },
      {
        heading: "Why Nothing Is Listed Yet",
        body: [
          "Requirements need to reflect PRL.gg's own legal and operational position, and they should be written by the people accountable for them. Publishing generic conditions in the meantime would risk suppliers preparing for rules that do not apply.",
        ],
      },
      {
        heading: "Questions In The Meantime",
        body: [
          `If you are already discussing work with PRL.gg and need to know what to provide, ask your contact directly or book a call at ${BOOK}. Otherwise, the vendors overview explains how to introduce your company.`,
        ],
      },
      {
        heading: "How Requirements Would Be Presented",
        body: [
          "When requirements are published, they are intended to be grouped by the type of supplier, because a freelance designer and a hosting provider should not face the same checklist. Each requirement would state why it exists, what evidence satisfies it and at what point in onboarding it is needed. Anything optional would be marked as optional.",
          "Requirements would also carry an effective date, and any later change would be noted on the page so that existing suppliers can see what is new.",
        ],
      },
      {
        heading: "A Note On Third-Party Summaries",
        body: [
          "Procurement directories and supplier databases sometimes generate requirement lists for companies automatically. Any such list for PRL.gg has not been provided by PRL.gg. If you have been asked to meet a condition that you believe comes from us, confirm it directly before acting on it.",
        ],
      },
      {
        heading: "Preparing Sensibly Without Fixed Requirements",
        body: [
          "Although PRL.gg has set no conditions, suppliers who work with software businesses generally find it useful to have certain information ready to share on request: a registered company name and address, a brief description of services, a named account contact, and standard invoicing details. Suppliers who would handle personal data typically also keep a summary of how they protect it. Having this to hand is ordinary good practice; it is not a PRL.gg requirement and should not be sent unprompted.",
        ],
        note: "This is general guidance for suppliers, not a list of PRL.gg conditions.",
      },
      {
        heading: "Suppliers With Access To Systems Or Data",
        body: [
          "If a future engagement involved access to PRL.gg systems, it is reasonable to expect that access to be limited to what the work needs. Within the product itself, access is managed through roles from Owner to Viewer, activity logs record sign-ins, actions and data changes, and owners and admins can see a person's signed-in devices and sign them out. Any specific security expectation for suppliers would be set out on this page once defined, rather than inferred from product features.",
        ],
      },
      {
        heading: "If You Are Asked For Something Today",
        body: [
          "Where an engagement is already being discussed, PRL.gg may ask for particular information on a case-by-case basis. In that situation, the request from your contact is what applies, not this page. If a request seems unusual, such as payment details sent to an unfamiliar address or an urgent change of bank account, verify it through a contact you already trust before acting. Requests of that kind are a common route for fraud in any supplier relationship.",
          "If you are unsure whether a request genuinely comes from PRL.gg, book a call or use the general contact page to check.",
        ],
      },
    ],
    faqs: [
      { q: "How Do I Check That A Request Genuinely Comes From PRL.gg?", a: "Confirm it through a contact you already know, or through the general contact page, before sharing documents or bank details." },
      { q: "Should I Send Compliance Documents In Advance?", a: "No. Hold them until they are specifically requested, as no requirement for them has been published." },
      { q: "What Documents Does PRL.gg Require From Suppliers?", a: "None have been specified publicly. Ask your PRL.gg contact if you are already in discussion." },
      { q: "Does A Supplier Need Particular Certifications?", a: "No certification requirements have been published." },
      { q: "When Will Requirements Be Published?", a: "No date has been set. This page will be updated when they are." },
      { q: "A Procurement Database Lists PRL.gg Requirements. Are They Accurate?", a: "They have not come from PRL.gg. Confirm any condition directly with your PRL.gg contact before preparing documents or evidence for it." },
      { q: "Will Requirements Differ By Type Of Supplier?", a: "That is the intention. A small creative supplier and an infrastructure provider would not be asked for the same evidence, and optional items would be marked clearly." },
    ],
    related: ["vendors", "vendors/policies", "vendors/become-a-vendor", "contact"],
    status: "needs-client-input",
    indexable: false,
  },
  {
    slug: "vendors/policies",
    category: "business",
    template: "company",
    title: "Policies",
    seoTitle: "PRL.gg Vendor Policies And Supplier Standards",
    description:
      "No supplier standards or purchasing conditions have been published by PRL.gg. Learn what this page will contain and which commitments it will set out.",
    eyebrow: "Vendors",
    intro:
      "Supplier standards and purchasing conditions for PRL.gg will be published here. None have been issued yet, so no policy described elsewhere should be treated as PRL.gg's.",
    audience: "Current and prospective PRL.gg suppliers.",
    intent: "informational",
    capabilities: [],
    sections: [
      {
        heading: "Status Of Supplier Policies",
        body: [
          "PRL.gg has not published a supplier code of conduct, purchasing conditions, payment terms or an anti-bribery statement for vendors. Individual arrangements, where they exist, are governed by whatever was agreed between the parties, not by this page.",
        ],
      },
      {
        heading: "The Difference Between Requirements And Policies",
        body: [
          "Requirements describe what a supplier must provide in order to start working with PRL.gg. Policies describe the standards expected throughout the relationship and the conditions under which PRL.gg buys. The two pages are kept separate so each can be updated independently.",
        ],
      },
      {
        heading: "What The Policies Are Expected To Cover",
        body: ["A published set of supplier policies would usually address:"],
        bullets: [
          "Ethical conduct, including fair labour and anti-corruption expectations.",
          "Confidentiality and the handling of any PRL.gg or customer information.",
          "Purchasing conditions such as ordering, delivery and acceptance.",
          "Invoicing and payment conditions.",
          "How concerns or breaches can be reported.",
        ],
        note: "These describe intended topics. No PRL.gg commitment or condition exists under any of them yet.",
      },
      {
        heading: "Contact",
        body: [
          `Questions about supplier policies can be raised through the general contact page or by booking a call at ${BOOK}. This page will be updated, with a clear effective date, once policies are approved.`,
        ],
      },
      {
        heading: "Principles We Expect To Apply",
        body: [
          "Although nothing formal has been issued, the policies are expected to reflect the same principles PRL.gg applies to its own website: say only what is true, keep commitments specific, and avoid vague promises. A supplier reading them should be able to tell exactly what is expected and what PRL.gg commits to in return.",
          "Policies would be written in plain English, kept short where possible, and published in full on this page rather than shared only on request.",
        ],
      },
      {
        heading: "Existing Arrangements",
        body: [
          "If you already supply PRL.gg, the terms you agreed continue to govern that relationship. Publication of supplier policies in future would not silently change an existing agreement; any change would be handled with you directly.",
        ],
      },
      {
        heading: "Reading Supplier Policies From Any Buyer",
        body: [
          "If you supply several organisations, you will meet many sets of supplier policies. The useful ones are specific: they say when invoices are paid, what a buyer needs before accepting delivery, how confidential information must be stored and returned, and who to contact about a concern. Vaguer documents rely on general phrases about high standards without saying what is actually expected. When a buyer's policies are unclear, it is reasonable to ask for clarification before agreeing to them.",
        ],
      },
      {
        heading: "Confidentiality In The Meantime",
        body: [
          "Even without a published policy, a supplier who sees information about PRL.gg or its customers during an engagement should treat it as confidential unless told otherwise, and should agree the specific terms with PRL.gg directly. Customer link data, analytics and account details are not something a supplier should copy, retain or reuse. Where a written agreement exists, its confidentiality terms are what apply.",
          "When a formal policy is issued, this page will set out the expectations in full, with an effective date, so that nothing depends on assumption.",
        ],
      },
      {
        heading: "Raising A Concern Before A Formal Route Exists",
        body: [
          "Supplier policies usually include a way to report concerns, such as suspected bribery, misuse of information or unfair treatment. PRL.gg has not yet published a dedicated route. In the meantime, a concern can be raised through the general contact page. Describe what happened, when, and who was involved, and say whether you would like a reply. Do not include confidential customer data in the message itself; describe it instead, so it can be requested securely if needed.",
          "Once a formal reporting route is defined, it will be described on this page alongside the rest of the supplier policies.",
        ],
      },
    ],
    faqs: [
      { q: "Will Published Policies Apply To Freelancers As Well As Companies?", a: "No scope has been set yet. Any published policies would state clearly which kinds of supplier they cover and whether any part applies differently to individuals." },
      { q: "Are Supplier Invoices Paid On A Standard Schedule?", a: "No payment schedule has been published. Timing would be whatever is agreed in writing for a particular engagement." },
      { q: "Should I Include Confidential Data When Reporting A Concern?", a: "No. Describe the information instead, so it can be requested through a secure route if it is needed." },
      { q: "Must I Treat PRL.gg Information As Confidential Without A Policy?", a: "It is sensible to, and your written agreement with PRL.gg, where one exists, sets the specific confidentiality terms." },
      { q: "Does PRL.gg Have A Supplier Code Of Conduct?", a: "Not publicly. No supplier policies have been issued." },
      { q: "What Are PRL.gg's Payment Terms For Suppliers?", a: "None have been published. Any terms would be agreed directly with the supplier." },
      { q: "How Will I Know When Policies Change?", a: "Published policies will carry an effective date on this page." },
      { q: "Will New Policies Override My Current Agreement?", a: "No. Existing arrangements continue on the terms already agreed, and any change would be discussed with you directly rather than applied silently." },
      { q: "Where Would I Report A Concern About A Supplier?", a: "No formal reporting route has been published yet. For now, raise the concern through the general contact page and it will reach the team." },
    ],
    related: ["vendors", "vendors/requirements", "contact", "about"],
    status: "needs-client-input",
    indexable: false,
  },
  {
    slug: "affiliates",
    category: "business",
    template: "company",
    title: "Affiliates",
    seoTitle: "PRL.gg Affiliate Program: Status And Interest",
    description:
      "PRL.gg has not launched an affiliate program for promoting PRL.gg. Learn the status, and how the product helps you run your own affiliate tracking.",
    eyebrow: "Affiliates",
    intro:
      "PRL.gg has not launched an affiliate program for people who want to promote PRL.gg itself. There are no commissions, cookie windows or payout terms. Separately, the product includes tools for running your own affiliate and referral tracking.",
    audience: "People hoping to earn by recommending PRL.gg, and businesses that run their own affiliate schemes.",
    intent: "commercial",
    capabilities: ["crediting", "utm", "analytics", "campaigns"],
    sections: [
      {
        heading: "Two Different Things Share The Word",
        body: [
          "It is easy to confuse two ideas here. The first is a PRL.gg affiliate program, a scheme in which you would earn something for referring new PRL.gg customers. That does not exist yet. The second is the affiliate tracking built into the product, which lets you credit your own links to your own affiliates, referrers and coupon codes. That is a live feature.",
        ],
      },
      {
        heading: "The PRL.gg Affiliate Program: Not Launched",
        body: [
          "PRL.gg has published no affiliate program, no commission rates, no eligibility rules, no payout methods and no terms. If you read about commission figures for recommending PRL.gg, they are not from PRL.gg. The program terms page is a placeholder for the same reason.",
        ],
      },
      {
        heading: "Running Your Own Affiliate Program With PRL.gg",
        body: [
          "If you operate a referral or affiliate scheme for your own business, PRL.gg can help you attribute clicks. You can credit a link to a referrer with utm_referral, to an affiliate with utm_affiliate, or to a coupon with utm_coupon_code. The UTM library has Referrers and Affiliates tabs where you can add people, import them in bulk and see each person's links and clicks.",
          "The Links list shows Credited to and Coupon columns, and the dashboard, Analytics and reports surface the top referrers, affiliates and coupons. Campaigns can also carry a default coupon code.",
        ],
      },
      {
        heading: "Registering Interest",
        body: [
          `If you would like to recommend PRL.gg should a program launch, you can register interest through the join page or by booking a call at ${BOOK}. If you want help tracking your own affiliates, the referral and affiliate tracking feature page and the guide to crediting a link are the best places to start.`,
        ],
      },
      {
        heading: "A Quick Way To Tell Them Apart",
        body: [
          "If you want to be paid for sending people to PRL.gg, you are asking about a PRL.gg affiliate program, and the answer for now is that none exists. If you want to know which of your own promoters sent traffic to your shop, course or service, you are asking about affiliate tracking, and PRL.gg can do that today.",
        ],
      },
      {
        heading: "Setting Up Tracking For Your Own Affiliates",
        body: [
          "If you run your own scheme, a workable setup takes a few steps. Add each affiliate or referrer in the UTM library, either one at a time or by bulk import. When you create a link, credit it with utm_affiliate for an affiliate, utm_referral for a referrer or utm_coupon_code for a coupon, and give it a slug the person can share easily. If a campaign has a standing offer, set a default coupon code on the campaign. You can then sort the Links list by the Credited to and Coupon columns and see top affiliates, referrers and coupons in Analytics and reports.",
          "PRL.gg attributes clicks. Agreeing commission, tracking sales and paying people remain part of your own scheme and your own terms.",
        ],
      },
      {
        heading: "Choosing What To Share With Your Affiliates",
        body: [
          "Affiliates usually want to know how their links are performing. Inside PRL.gg, each person's links and clicks are visible in their tab of the UTM library, along with the countries and devices behind those clicks in Analytics. Decide in advance which figures you will report to them, how often, and in what form, and write that into your own programme terms so expectations are clear on both sides.",
        ],
      },
      {
        heading: "Keeping Affiliate Data Reliable",
        body: [
          "Attribution is only as good as the links behind it. Give each affiliate a distinct slug so their traffic never merges with someone else's, and resist reusing one person's link for another. If an affiliate shares a link somewhere other than the channel it was tagged for, PRL.gg may raise an issue when clicks mostly arrive from a different site, and you can either create a correctly tagged link or mark the traffic as expected. Because a link opened once is counted once, prefetching and restored tabs do not inflate an affiliate's clicks.",
        ],
      },
    ],
    faqs: [
      { q: "Does PRL.gg Calculate Or Pay Commissions For My Scheme?", a: "No. It attributes clicks to affiliates, referrers and coupons. Commission and payment are handled under your own arrangements." },
      { q: "Can I Import Many Affiliates At Once?", a: "Yes. The Affiliates and Referrers tabs in the UTM library support bulk import as well as adding people individually." },
      { q: "Can I Earn Commission By Recommending PRL.gg?", a: "Not at present. No PRL.gg affiliate program or commission structure has been published." },
      { q: "Can PRL.gg Track My Own Affiliates?", a: "Yes. You can credit links using utm_affiliate, utm_referral and utm_coupon_code and see clicks for each person." },
      { q: "Is The Affiliate Tracking Feature Part Of An Affiliate Program?", a: "No. It is a product feature for running your own scheme, unrelated to any PRL.gg program." },
      { q: "How Do I Register Interest In A Future Program?", a: "Use the join page or book a call with the team." },
    ],
    related: ["product/referral-and-affiliate-tracking", "use-cases/affiliate-marketing", "affiliates/join", "guides/credit-a-link-to-an-affiliate", "utm/coupon-and-referral-parameters"],
    status: "needs-client-input",
    indexable: true,
  },
  {
    slug: "affiliates/join",
    category: "business",
    template: "contact",
    title: "Join",
    seoTitle: "Join The PRL.gg Affiliate Program: Register Interest",
    description:
      "Applications to a PRL.gg affiliate program are not open. Register interest for a possible future launch, or set up affiliate tracking for your own scheme.",
    eyebrow: "Affiliates",
    intro:
      "You cannot yet apply to become a PRL.gg affiliate, because no program has been launched. This page explains how to register interest and points to the product features that may be what you are really looking for.",
    audience: "Prospective affiliates and businesses exploring affiliate tracking.",
    intent: "transactional",
    capabilities: ["crediting", "utm"],
    sections: [
      {
        heading: "Applications Are Not Open",
        body: [
          "There is no sign-up form, approval process or affiliate dashboard for promoting PRL.gg. No commission rate, referral reward or payment schedule has been set, and joining a waiting list would not commit PRL.gg to launching a program.",
        ],
      },
      {
        heading: "Registering Interest",
        body: [
          `To be told if a program is introduced, book a short call at ${BOOK} or use the general contact page. A useful message includes:`,
        ],
        bullets: [
          "Where you would talk about PRL.gg, a newsletter, a blog, a channel or client work.",
          "Who your audience is.",
          "Whether you already use PRL.gg yourself.",
        ],
      },
      {
        heading: "Were You Looking For Affiliate Tracking?",
        body: [
          "Many people arrive here wanting to track affiliates for their own business rather than to promote PRL.gg. If that is you, there is no application needed: PRL.gg customers can credit links to affiliates using utm_affiliate, to referrers using utm_referral and to coupons using utm_coupon_code, then see clicks for each person in the UTM library's Affiliates and Referrers tabs.",
          "The step-by-step guide to crediting a link to an affiliate shows exactly how to set this up.",
        ],
      },
      {
        heading: "What A Launched Program Page Would Contain",
        body: [
          "If a program is introduced, this page would become the application route, with eligibility, the information requested and a link to full terms. Until then it remains an interest form in all but name.",
        ],
      },
      {
        heading: "Recommending PRL.gg Informally",
        body: [
          "You are welcome to tell people about PRL.gg whenever you think it would help them. Please describe it accurately, short links with chosen slugs, QR codes, UTM tracking, analytics and link protections, and avoid quoting prices, limits or features that PRL.gg has not published. Without a program there is no reward attached, and no special link or code to use.",
        ],
      },
      {
        heading: "Before Joining Any Affiliate Programme",
        body: [
          "Whichever company you consider promoting, a few checks protect your audience and your time. Read the full terms before applying, not only the summary. Find out how a referral is attributed and for how long, what counts as a qualifying purchase, whether commission can be reversed after refunds, and when payments are made. Check which promotion methods are banned and how you must disclose the relationship to your audience. A programme that cannot answer these in writing is worth approaching with care.",
        ],
      },
      {
        heading: "Giving Your Own Promoters Clean Links",
        body: [
          "If you run a scheme yourself, the quality of the links you hand to promoters matters. A short link with a readable slug is easier to say aloud, print or paste into a caption than a long tagged URL. Each promoter can have their own slug pointing at the same destination, credited to them with utm_affiliate, and a QR code for printed material. If your landing page changes, edit the destination once and every promoter's link follows. A click limit or expiry date can close a time-limited offer automatically.",
        ],
      },
      {
        heading: "Disclosure And Honesty When Recommending Tools",
        body: [
          "Whether or not a reward is involved, audiences trust recommendations that are open about the recommender's position. If you ever join a paid programme for any product, disclose the relationship clearly in the way the rules where you publish require. When there is no reward, as with recommending PRL.gg today, it is still good practice to say what you use the product for and what it does not do, so readers can judge whether it suits them. An honest description of a limitation, such as the absence of a public API at present, tends to make the rest of a recommendation more credible.",
          "If you want to track the effect of your own recommendations of other products, a credited short link for each placement shows which ones people actually click.",
        ],
      },
    ],
    faqs: [
      { q: "Do I Need To Disclose That I Recommend PRL.gg?", a: "There is no reward to disclose today. Saying how you use the product and what it does not do is still good practice." },
      { q: "What Should I Check Before Joining Any Affiliate Programme?", a: "The full terms, the attribution method and window, what counts as a qualifying sale, refund reversals, payment timing, banned methods and disclosure rules." },
      { q: "Can I Sign Up As A PRL.gg Affiliate Today?", a: "No. Applications are not open because no program exists yet." },
      { q: "Does Registering Interest Guarantee A Place?", a: "No. It only lets the team know you would like to hear if a program launches." },
      { q: "I Want To Track My Own Affiliates. Where Do I Start?", a: "See the guide to crediting a link to an affiliate and the referral and affiliate tracking feature page." },
      { q: "Is There A Special Referral Link I Can Share For PRL.gg?", a: "No. Without a program there are no tracked referral links or codes for promoting PRL.gg, and no reward for sign-ups you send." },
      { q: "Can My Affiliates See Their Own Clicks In PRL.gg?", a: "PRL.gg shows each affiliate's links and clicks inside your workspace. How you share those figures with your affiliates is up to you." },
    ],
    related: ["affiliates", "guides/credit-a-link-to-an-affiliate", "product/referral-and-affiliate-tracking", "contact"],
    status: "needs-client-input",
    indexable: true,
  },
  {
    slug: "affiliates/terms",
    category: "business",
    template: "legal",
    title: "Terms",
    seoTitle: "PRL.gg Affiliate Program Terms: None Published",
    description:
      "PRL.gg has not published affiliate program terms, because no program exists. No commission, eligibility or payout conditions currently apply.",
    eyebrow: "Legal",
    intro:
      "This page is reserved for the terms of a PRL.gg affiliate program. No program has been launched and no terms have been issued.",
    audience: "Anyone looking for the conditions of a PRL.gg affiliate program.",
    intent: "informational",
    capabilities: ["crediting"],
    sections: [
      {
        heading: "No Terms In Effect",
        body: [
          "PRL.gg has not published affiliate program terms. There are no commission rates, eligibility conditions, attribution windows, payment thresholds, prohibited promotion methods or termination clauses in force. Nothing on this page creates rights or obligations for anyone.",
          "If a program is introduced, its full terms will be published here with an effective date before any participant is accepted.",
        ],
      },
      {
        heading: "Product Feature, Not A Program",
        body: [
          "The ability to credit your own links to affiliates, referrers and coupons inside PRL.gg is a product feature for running your own scheme. Using it does not enrol you in any PRL.gg program, and these terms would not govern it.",
          "Questions can be raised through the contact page.",
        ],
      },
      {
        heading: "What Affiliate Terms Typically Cover",
        body: [
          "As general information about the industry, and not a description of anything PRL.gg offers, affiliate programme terms usually set out who may join and how applications are approved, how a referral is attributed to an affiliate and for how long after a click, what commission is paid and on which purchases, when and how payments are made, and which promotion methods are not allowed. They also tend to cover use of the company's brand, disclosure of the affiliate relationship to audiences, and how either side can end the arrangement.",
        ],
        bullets: [
          "Eligibility and approval",
          "Attribution method and cookie or attribution window",
          "Commission rates, refunds and reversals",
          "Payment schedule and minimum payout",
          "Permitted and prohibited promotion",
          "Brand use and disclosure requirements",
          "Termination and changes to the terms",
        ],
      },
      {
        heading: "Questions Worth Asking",
        body: [
          `If you are interested in promoting PRL.gg, the most useful first question is simply whether a programme is planned. If one is, you would want to know how referrals will be tracked, what will count as a qualifying sale, how payments will work and what promotion will be off limits. Book a call at ${BOOK} to ask.`,
          "If instead you want to run your own affiliate scheme, the relevant material is the referral and affiliate tracking feature. It lets you credit links using utm_affiliate, utm_referral and utm_coupon_code, keep affiliates in a tab of the UTM library, and see top affiliates in Analytics and reports. Your own terms with your affiliates are for you to write.",
        ],
      },
      {
        heading: "Writing Terms For Your Own Scheme",
        body: [
          "Businesses that use PRL.gg to credit their own affiliates sometimes look here for a model. PRL.gg cannot supply one, and your terms should be drafted, or at least reviewed, by someone qualified in the law that applies to you. What the product can do is make some of the practical points in your terms easier to honour. If your terms say how clicks are attributed, PRL.gg records clicks credited to each affiliate, referrer and coupon. If they say a link will close on a certain date or after a number of uses, expiry dates and click limits can enforce that. If they allow you to withdraw a link, disabling it switches it off instantly.",
          "Note that PRL.gg counts clicks, not purchases. Any terms that depend on sales or sign-ups will need another source for those figures.",
        ],
      },
      {
        heading: "Where To Look For Related Information",
        body: [
          "The affiliate programme overview explains the difference between a PRL.gg programme and the crediting feature. The join page explains how to register interest. The guide to crediting a link to an affiliate shows the steps inside the product. None of those pages contains binding terms either.",
        ],
      },
      {
        heading: "How You Will Know If Terms Are Issued",
        body: [
          "If a programme is ever introduced, its terms will appear in full on this page, with an effective date, before anyone is accepted. Summaries elsewhere, including on social media or comparison sites, should not be relied upon. Until this page carries dated terms, no PRL.gg affiliate conditions exist, whatever a third party may say.",
        ],
      },
    ],
    faqs: [
      { q: "Is There A Commission Rate Or Cookie Window For PRL.gg?", a: "No. No commission, attribution window, payout threshold or payment schedule has been set, because no programme exists." },
      { q: "Can I Set An Expiry Or Click Limit On Links I Give My Own Affiliates?", a: "Yes. Expiry dates and click limits are standard link protections, so you can close an affiliate offer automatically on a date or after a set number of clicks." },
      { q: "Where Will Official Terms Appear If A Programme Launches?", a: "On this page, in full and with an effective date, before any participant is accepted." },
      { q: "Does Anything On This Page Bind Me Or PRL.gg?", a: "No. This page contains no terms, and nothing here creates rights or obligations for anyone." },
      { q: "Does PRL.gg Track Sales Made Through My Affiliates?", a: "No. It records clicks credited to affiliates, referrers and coupons. Sales or sign-ups would need to be measured elsewhere." },
      { q: "Does PRL.gg Have An Affiliate Programme?", a: "No. No programme has been launched and no terms have been issued." },
      { q: "Is Crediting A Link To An Affiliate The Same As Joining A Programme?", a: "No. Crediting is a product feature for tracking your own affiliates and referrers. It does not involve any PRL.gg programme." },
      { q: "Can PRL.gg Provide Template Terms For My Own Affiliates?", a: "No such template has been published. The terms you set with your own affiliates are your responsibility." },
    ],
    related: ["affiliates", "affiliates/join", "product/referral-and-affiliate-tracking", "contact"],
    status: "needs-client-input",
    indexable: false,
  },
];

export default pages;
