import type { PageEntry } from "../types";

/**
 * Ecosystem: the hub plus the customer and business subdomain pages.
 * Each page is served at /ecosystem/<name> today and, once DNS is pointed,
 * at <name>.prl.gg through the site proxy.
 */
const pages: PageEntry[] = [
  // ---------------------------------------------------------------- hub
  {
    slug: "ecosystem",
    category: "ecosystem",
    template: "hub",
    title: "Ecosystem",
    seoTitle: "The PRL.gg Ecosystem: Main Site And Subdomains",
    description:
      "How PRL.gg is organised: the main site, the app and extension that exist today, and the dedicated subdomains planned for account, support, partners and more.",
    eyebrow: "Ecosystem",
    intro:
      "PRL.gg (Personal Redirect Link) is organised as one main site with a set of dedicated subdomains, each with a single job. This page explains the model, shows what you can use today and lists every planned address.",
    audience: "Customers, prospective customers, partners and anyone looking for the right PRL.gg address.",
    intent: "navigational",
    capabilities: ["workspaces", "extension", "support", "plans"],
    sections: [
      {
        heading: "One Main Site, Focused Subdomains",
        body: [
          "The ecosystem model is simple. prl.gg is the front door: it explains the product, hosts guides and resources, and is where you sign up or sign in. Around it, PRL.gg plans a family of subdomains such as account.prl.gg, support.prl.gg and partners.prl.gg, each dedicated to one audience or task so that people arrive somewhere purpose-built rather than hunting through menus.",
          "Every subdomain already has a page on this site at /ecosystem/<name>. When DNS for an address is pointed at the site, that same page is served at <name>.prl.gg, so links to either form keep working as the ecosystem grows.",
        ],
      },
      {
        heading: "What You Can Use Today",
        body: [
          "Several parts of the ecosystem are live on the main domain right now. They are the places to go while the dedicated addresses are being prepared.",
        ],
        bullets: [
          "The app: sign in at https://prl.gg/login or create an account at https://prl.gg/signup to reach your workspace, links, campaigns, analytics, profiles and settings.",
          "Talk to the team: book a call at https://prl.gg/book-a-call/ to pick a time or meet now.",
          "The browser extension: download it from https://prl.gg/extension/download.",
          "Help inside the app: the Support page, Suggest a feature and Report an issue.",
        ],
      },
      {
        heading: "What Is Planned",
        body: [
          "The remaining addresses are planned rather than live. Some describe functions that already exist inside the app, such as billing and onboarding, which would gain a dedicated home. Others, such as a community, an academy, a marketplace or partner portals, describe programmes PRL.gg has not yet published. Each page says plainly which is which, and none of them implies a launch date.",
        ],
        note: "The list below is generated automatically from every ecosystem page on the site, so it always reflects the current set of addresses.",
      },
      {
        heading: "Finding The Right Address For Your Task",
        body: [
          "The quickest way to use the ecosystem is to start from what you are trying to do rather than from the list of names. Most visitors fall into one of a handful of situations, and each has a live route on the main domain today, whatever the status of the matching subdomain.",
          "Where a page describes a reserved address with nothing behind it, such as partners, resellers or the marketplace, it says so in its opening lines and points to the nearest published route instead. That way no address ever leads to an empty screen or an implied promise.",
        ],
        bullets: [
          "Signing in, signing up or checking your devices: the account page, which points to prl.gg/login and prl.gg/signup.",
          "Working with links, campaigns and analytics: the customer portal, which is the app workspace itself.",
          "Getting help or following a request: the support desk, which today is the Support page inside the app.",
          "Changing or cancelling a plan: the billing page, which describes the controls already in the app.",
          "Working with PRL.gg as an organisation rather than a customer: the partners, vendors and procurement pages, which explain what is and is not published.",
        ],
      },
    ],
    faqs: [
      {
        q: "Why Does PRL.gg Use Subdomains?",
        a: "Giving each audience its own address, such as support or partners, keeps every destination focused and makes it easy to remember where a task lives.",
      },
      {
        q: "Do The Subdomain Addresses Work Yet?",
        a: "Each address works as a page on this site at /ecosystem/<name>. The <name>.prl.gg form begins working once DNS for it is pointed at the site; until then, use the live links on each page.",
      },
      {
        q: "Where Do I Sign In Today?",
        a: "Sign in at https://prl.gg/login, or create an account at https://prl.gg/signup. The planned account.prl.gg address will not replace your existing sign-in details.",
      },
      {
        q: "Are Dates Published For The Planned Subdomains?",
        a: "No. PRL.gg has not published launch dates, and these pages deliberately avoid suggesting any.",
      },
      {
        q: "Which Ecosystem Pages Describe Something That Already Exists?",
        a: "Account, portal, support, billing, onboarding and feedback all describe functions that work today on the main domain or inside the app. Community, academy, partners, vendors, affiliates, resellers, marketplace and procurement are reserved addresses with no published programme behind them.",
      },
    ],
    related: ["ecosystem/account", "ecosystem/portal", "ecosystem/support", "get-started", "contact"],
    status: "needs-client-input",
    indexable: true,
  },

  // ---------------------------------------------------------------- account
  {
    slug: "ecosystem/account",
    category: "ecosystem",
    template: "company",
    title: "Account",
    seoTitle: "PRL.gg Account: Sign-Up, Sign-In And Devices",
    description:
      "account.prl.gg is the planned home for your PRL.gg identity. Today, sign up at prl.gg/signup, sign in at prl.gg/login and review your devices in the app.",
    eyebrow: "Account",
    intro:
      "account.prl.gg is the planned address for everything about you as a PRL.gg user: creating an account, signing in, setting a password and seeing where you are signed in. All of it works today on the main domain.",
    audience: "New and existing PRL.gg users, and the owners and admins who look after a team's access.",
    intent: "navigational",
    capabilities: ["team", "logs", "support", "workspaces"],
    sections: [
      {
        heading: "Where Account Functions Live Today",
        body: [
          "There is no separate account site yet. To create an account, go to https://prl.gg/signup; to return to your workspace, go to https://prl.gg/login. These two addresses are the live front door for every account task described on this page, and they will remain valid when account.prl.gg is introduced.",
          "Your country is chosen when you sign up and again during workspace setup, so the workspace starts with the right regional context from the first day.",
        ],
      },
      {
        heading: "Passwords And First Sign-In",
        body: [
          "When a teammate creates your access and gives you a temporary password, PRL.gg asks you to choose your own password the first time you sign in. The temporary one exists only to get you through the door, and the account becomes yours from that point on.",
        ],
      },
      {
        heading: "Sign-Ins And Devices",
        body: [
          "Every member can see their own sign-ins and the device each one came from, which makes it easy to spot a session you do not recognise.",
          "Owners and admins have a wider view. They can see the devices any member of the workspace is signed in on and sign those devices out, which is the quickest response when a laptop is lost or someone leaves the team.",
        ],
        bullets: [
          "Members: review your own sign-in history and devices.",
          "Owners and admins: review a member's devices and sign them out.",
        ],
      },
      {
        heading: "Reporting A Problem Before You Are Signed In",
        body: [
          "Account trouble often happens before you can reach the app. For that reason Report an Issue is available directly on the sign-in, sign-up, password, invitation and verification screens, so you can describe what went wrong without needing a working session first.",
        ],
      },
      {
        heading: "What account.prl.gg Will Add",
        body: [
          "The planned subdomain gives these screens a memorable, dedicated address. It does not change how accounts work: the same details, the same device controls and the same reporting route will apply. Until DNS is pointed, keep using prl.gg/login and prl.gg/signup.",
        ],
      },
      {
        heading: "Step By Step: Creating Your Account",
        body: [
          "Setting up a new account takes only a few minutes, and every step happens on the main domain today.",
        ],
        steps: [
          { title: "Open The Sign-Up Page", body: "Go to https://prl.gg/signup in your browser." },
          { title: "Enter Your Details", body: "Provide the details requested and choose your country, which gives your account its regional context." },
          { title: "Set Up Your Workspace", body: "Name the workspace and confirm its country so links and reports start from the right place." },
          { title: "Return Later Through Sign-In", body: "From then on, use https://prl.gg/login to reach your workspace on any device." },
        ],
      },
      {
        heading: "Keeping Your Account Secure",
        body: [
          "Good account habits matter more than any single setting. Choose a password you do not use elsewhere, especially when you replace a temporary one at first sign-in, and avoid sharing a single login between colleagues. Separate logins mean each person's sign-ins and devices are visible on their own, which makes an unfamiliar session far easier to notice.",
          "Glance at your sign-in history from time to time, particularly after travelling or using a shared computer. If a device appears that you do not recognise, raise it with an owner or admin of your workspace, who can sign that device out. When a colleague leaves, the same control lets the workspace close their sessions promptly rather than waiting for them to expire.",
        ],
      },
      {
        heading: "Questions Worth Asking PRL.gg",
        body: [
          "Some account details have not been published, and it is reasonable to ask the team directly if they matter to your organisation. Raise them through the in-app Support page or by booking a call.",
        ],
        bullets: [
          "Whether additional sign-in protections are available for your workspace.",
          "How a workspace should hand over ownership when the person who created it moves on.",
          "What the team needs from you to help recover access to an account.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is account.prl.gg Live?",
        a: "Not as a separate address yet. Sign in at prl.gg/login and sign up at prl.gg/signup; both are the live account pages.",
      },
      {
        q: "I Was Given A Temporary Password. What Happens Next?",
        a: "At your first sign-in PRL.gg asks you to choose your own password before you continue.",
      },
      {
        q: "Can I See Which Devices I Am Signed In On?",
        a: "Yes. Members see their own sign-ins and the device each came from. Owners and admins can also see a member's devices and sign them out.",
      },
      {
        q: "What If I Cannot Get Past The Sign-In Screen?",
        a: "Use Report an Issue, which appears on the sign-in, sign-up, password, invitation and verification screens.",
      },
      {
        q: "Will My Sign-In Details Change When account.prl.gg Launches?",
        a: "No. The planned address is a new route to the same account pages, so your existing details continue to work and prl.gg/login remains valid.",
      },
      {
        q: "Why Should Each Colleague Have Their Own Login?",
        a: "Individual logins keep each person's sign-ins and devices separate, which makes unfamiliar sessions easy to spot and lets owners and admins sign out a single person's devices when needed.",
      },
    ],
    related: ["security/sessions-and-devices", "security/roles-explained", "get-started", "ecosystem/portal", "ecosystem"],
    status: "verified",
    indexable: true,
  },

  // ---------------------------------------------------------------- portal
  {
    slug: "ecosystem/portal",
    category: "ecosystem",
    template: "company",
    title: "Portal",
    seoTitle: "PRL.gg Customer Portal: Your Workspace",
    description:
      "portal.prl.gg is the planned address for the PRL.gg workspace: overview, links, campaigns, analytics, issues, profiles and settings. Reach it via prl.gg/login.",
    eyebrow: "Customer Portal",
    intro:
      "The customer portal is the PRL.gg app itself: the workspace where your team creates, tracks and manages links. It exists today and is reached by signing in at https://prl.gg/login; portal.prl.gg is the planned dedicated address.",
    audience: "Customers and team members who work with PRL.gg links day to day.",
    intent: "navigational",
    capabilities: ["link-dashboard", "workspaces", "campaigns", "analytics", "issues", "notifications", "profiles", "bulk", "team"],
    sections: [
      {
        heading: "How To Reach The Workspace Now",
        body: [
          "Sign in at https://prl.gg/login and you land in your workspace. Nothing about the workspace depends on the portal subdomain; the planned address simply gives customers a clear, bookmarkable route to the place they spend most of their time.",
        ],
      },
      {
        heading: "Overview And Links",
        body: [
          "The Overview opens with a performance chart so you can see how your links are doing before you dive into detail.",
          "The Links list is the working centre of the portal. An At a glance row summarises the state of your links, and the Mine / Workspace switch separates the links you made from everything the team has made, which keeps a busy workspace readable.",
        ],
      },
      {
        heading: "Everything Else In The Workspace",
        body: ["Alongside Overview and Links, the portal brings together the tools a team uses to run its links:"],
        bullets: [
          "Campaigns, for grouping links that belong to the same push.",
          "Analytics, for clicks and where they came from.",
          "Issues, where PRL.gg flags links whose traffic does not match their tagged source.",
          "Notifications, which list each link's people and clicks.",
          "Profiles, for link-in-bio pages.",
          "Bulk Upload, for creating many links from one file.",
          "Settings, including the workspace timezone that sets dashboard days and report periods.",
          "Team activity, showing what each person has done over a chosen period.",
        ],
      },
      {
        heading: "Shared By The Whole Team",
        body: [
          "Links belong to a workspace rather than to an individual, so the portal is a shared space. Roles decide who can create, edit, disable or view links, and Team activity gives owners a calm, factual view of how the workspace is being used without asking anyone for a report.",
        ],
      },
      {
        heading: "Why A Dedicated Portal Address",
        body: [
          "Most people who visit prl.gg are already customers on their way to work. Today they reach the workspace by way of the sign-in page on the marketing domain, which is perfectly serviceable but mixes two audiences. A dedicated portal.prl.gg address separates them: prospective customers browse the main site, while existing customers go straight to the place where their links, campaigns and reports live.",
          "The change is about wayfinding, not functionality. The Overview chart, the Links list, Campaigns, Analytics, Issues, Notifications, Profiles, Bulk Upload, Settings and Team activity will be the same screens with the same data, whichever address you use to arrive. Bookmarks to prl.gg/login will continue to work, and your workspace, roles and history are unaffected. If you manage a team, there is nothing to prepare in advance; when the address goes live, simply share the new link with colleagues as a shorter route in.",
        ],
      },
      {
        heading: "A First Visit, Step By Step",
        body: [
          "If you are new to the workspace, a short tour in this order shows how the pieces fit together.",
        ],
        steps: [
          { title: "Sign In", body: "Go to https://prl.gg/login and enter your details." },
          { title: "Read The Overview", body: "Check the performance chart to see how links are doing before looking at detail." },
          { title: "Open Links", body: "Use the At a glance row and the Mine / Workspace switch to find the links that concern you." },
          { title: "Check Issues", body: "See whether any links have traffic that does not match their tagged source." },
          { title: "Confirm Settings", body: "Make sure the workspace timezone is right, since it decides how days and report periods are counted." },
        ],
      },
      {
        heading: "Habits That Keep A Shared Workspace Useful",
        body: [
          "A workspace stays readable when the team agrees a few conventions early. Group each push into a campaign rather than leaving related links scattered, use Bulk Upload when a launch needs many links at once, and review Issues regularly so that mismatched traffic is caught while a campaign is still running rather than after it ends.",
          "Notifications are worth a regular look as well, because they show each link's people and clicks in one place. Owners can use Team activity over a chosen period to understand how the workspace is being used, which is often more reliable than asking everyone to report on their own work.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is The Customer Portal A Different Product From The App?",
        a: "No. The portal is the PRL.gg app workspace. portal.prl.gg is a planned address for the same place you reach today via prl.gg/login.",
      },
      {
        q: "Can I See Only My Own Links?",
        a: "Yes. The Mine / Workspace switch in the Links list separates your links from the team's.",
      },
      {
        q: "Which Timezone Does The Portal Use?",
        a: "The workspace timezone set in Settings. It governs dashboard days, link dates and report periods.",
      },
      {
        q: "Can I Create Many Links At Once In The Portal?",
        a: "Yes. Bulk Upload creates many links from a single file, which suits launches and large campaigns.",
      },
      {
        q: "How Do I See What My Team Has Been Doing?",
        a: "Team activity shows what each person has done over a period you choose, without anyone having to write a report.",
      },
    ],
    related: ["platform/overview-dashboard", "platform/links-list", "platform/team-activity", "ecosystem/account", "ecosystem"],
    status: "verified",
    indexable: true,
  },

  // ---------------------------------------------------------------- support
  {
    slug: "ecosystem/support",
    category: "ecosystem",
    template: "company",
    title: "Support",
    seoTitle: "PRL.gg Support Desk: Requests And Their Status",
    description:
      "support.prl.gg is the planned support desk address. Today, ask for help and follow each request's status from the Support page inside the PRL.gg app.",
    eyebrow: "Support Desk",
    intro:
      "support.prl.gg is planned as the dedicated address for help requests and their progress. The working support desk today sits inside the PRL.gg app, where you can ask for help and see where each request stands.",
    audience: "PRL.gg customers who need help, and anyone deciding where to send a question.",
    intent: "navigational",
    capabilities: ["support", "issues"],
    sections: [
      {
        heading: "The Support Desk Inside The App",
        body: [
          "Once signed in, open the Support page in the app. It is where you describe what you need, and it keeps a record of the requests you have made so you can follow each one's status rather than wondering whether it arrived.",
          "Because the desk lives inside your workspace, the team handling your request has the right context and you do not need to repeat who you are.",
        ],
      },
      {
        heading: "Live Chat",
        body: [
          "When live chat is switched on, it is available in the app and on the sign-in screens. The second point matters: if the problem is that you cannot sign in, you can still start a conversation from the screen where you are stuck.",
        ],
      },
      {
        heading: "Choosing The Right Route",
        body: ["The app offers three distinct ways to reach the team, each suited to a different kind of message:"],
        bullets: [
          "Support: when you need help and want to track the answer.",
          "Report an issue: when something is not working as it should.",
          "Suggest a feature: when you have an idea for the product rather than a problem.",
        ],
      },
      {
        heading: "What support.prl.gg Is For",
        body: [
          "A separate public ticket portal has not been published. The planned subdomain would give the support desk its own address; until then, the in-app Support page is the authoritative place for requests and status, and the public help pages on this site cover common questions.",
        ],
        note: "Details of the public support desk, including any hours or response commitments, are awaiting confirmation from PRL.gg and are not stated here.",
      },
      {
        heading: "Making A Request Easy To Resolve",
        body: [
          "A request that arrives with the right detail is usually resolved faster. Before sending one from the Support page, note which link or screen is involved, what you expected to happen and what happened instead. If the matter concerns a particular short link, include its slug; if it concerns a teammate's access, say which person and which role. Screens such as Issues and the link's History often already show part of the answer, and mentioning what you saw there saves a round of questions.",
          "Keep each request to one topic. Two unrelated problems sent together are harder to track, whereas separate requests each carry their own status on the Support page, so you can see at a glance which is resolved and which is still open.",
        ],
      },
      {
        heading: "Raising A Request, Step By Step",
        body: [
          "The in-app route is short. Follow it whenever you need an answer you want to be able to track.",
        ],
        steps: [
          { title: "Sign In", body: "Go to https://prl.gg/login. If you cannot, use Report an Issue or live chat on the sign-in screen instead." },
          { title: "Open Support", body: "Choose the Support page from inside the app." },
          { title: "Describe The Request", body: "Explain the link or screen involved, what you expected and what happened." },
          { title: "Follow Its Status", body: "Return to the Support page to see where each of your requests stands." },
        ],
      },
      {
        heading: "What To Look For In Any Support Desk",
        body: [
          "Whichever tool you use, a good support desk does three things well. It keeps a record of what you asked so nothing depends on memory, it shows the status of each request so you are not left guessing, and it offers a route that still works when the problem is that you cannot get in. PRL.gg's in-app desk covers the first two, and Report an Issue and live chat on the sign-in screens cover the third.",
          "It is also sensible to know, before anything goes wrong, who in your team usually raises requests. Concentrating them with one or two people avoids duplicate reports of the same problem.",
        ],
      },
      {
        heading: "Questions To Ask PRL.gg",
        body: [
          "Because public support commitments have not been published, ask the team directly about anything your organisation depends on, such as the hours when help is available, how quickly requests are usually picked up and when live chat is switched on.",
        ],
      },
      {
        heading: "When The Public Help Pages Are Enough",
        body: [
          "Not every question needs a request. Procedural questions, such as how to tag a link, generate a QR code or start a campaign, are usually answered faster by the guides on prl.gg, which you can follow with the app open beside them. Save the Support page for matters specific to your workspace, where the team needs to see your context, and for anything you want a tracked answer to.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can I Open A Ticket At support.prl.gg?",
        a: "Not yet. A public ticket portal is not published; use the Support page inside the app to raise and follow requests.",
      },
      {
        q: "Is Live Chat Always Available?",
        a: "Live chat appears in the app and on the sign-in screens when it is switched on.",
      },
      {
        q: "How Do I Check On A Request I Already Sent?",
        a: "The in-app Support page lists your requests along with their current status.",
      },
      {
        q: "Should I Report A Bug Through Support?",
        a: "Report an issue is the more direct route for something that is broken; Support suits questions and help you want to track.",
      },
      {
        q: "Are Support Hours Or Response Times Published?",
        a: "No. PRL.gg has not published support hours or response commitments, so ask the team if your organisation needs them.",
      },
    ],
    related: ["support", "support/help-centre", "support/contact", "ecosystem/feedback", "ecosystem"],
    status: "needs-client-input",
    indexable: true,
  },

  // ---------------------------------------------------------------- community
  {
    slug: "ecosystem/community",
    category: "ecosystem",
    template: "company",
    title: "Community",
    seoTitle: "PRL.gg Community: Planned Forum Address",
    description:
      "community.prl.gg is a reserved address for a possible PRL.gg community forum. No community has been published; here is where to find help and share ideas today.",
    eyebrow: "Community",
    intro:
      "community.prl.gg is reserved for a possible PRL.gg forum where customers could discuss links, campaigns and profiles with one another. No community space has been published, and this page explains what to use instead.",
    audience: "Customers who want to learn from other PRL.gg users or share how they work.",
    intent: "informational",
    capabilities: ["support"],
    sections: [
      {
        heading: "The Status Of The Community",
        body: [
          "PRL.gg has not published a forum, discussion board or user group, and this address is not yet connected to one. We would rather say that clearly than point you at an empty room. Nothing on this page should be read as a commitment to launch a community or a suggestion of when one might appear.",
        ],
      },
      {
        heading: "What A Community Subdomain Would Be For",
        body: [
          "The intention behind the address is peer conversation: customers comparing how they name campaigns, structure profile pages or share links with a team. That is different from support, where the PRL.gg team answers you directly, and different from feedback, where ideas go to the product team.",
          "Keeping those three apart is the reason the address is reserved separately. A question that needs a definite answer belongs with support; a discussion that benefits from many perspectives would belong here.",
        ],
      },
      {
        heading: "Where To Go In The Meantime",
        body: [
          "Until a community exists, the published guides and resources on this site cover the most common how-to questions in depth. If you have a question about your own workspace, the Support page inside the app reaches the team directly. And if you have an idea you would have posted in a forum, Suggest a feature in the app sends it straight to the people who build the product.",
        ],
        bullets: [
          "How-to questions: the guides and resources on prl.gg.",
          "Questions about your workspace: the Support page in the app.",
          "Ideas for the product: Suggest a feature in the app.",
        ],
      },
      {
        heading: "Why This Page Is Not Indexed",
        body: [
          "Because there is no community to visit, this page is kept out of search results. It exists so that the address resolves to an honest explanation rather than an error, and it will be rewritten if PRL.gg publishes a community.",
        ],
      },
      {
        heading: "Learning From Colleagues Inside A Workspace",
        body: [
          "Some of what a community offers is already available within your own team. A shared workspace lets colleagues see one another's links through the Mine / Workspace switch, so a well-structured campaign or a clear naming pattern can be copied rather than reinvented. Team activity shows who has been creating and editing links, which helps you find the person to ask when you want to understand how something was set up.",
          "That is not a substitute for conversation across organisations, and it is not presented as one. It is simply the nearest thing to shared practice that exists today, and it costs nothing to use.",
        ],
      },
      {
        heading: "What Makes A Customer Community Worthwhile",
        body: [
          "Customer communities for software tools succeed or fail on a few qualities. Good ones are moderated, so questions receive accurate answers and outdated advice is corrected. They are searchable, so the same question does not need to be asked repeatedly. And they keep a clear line between peer opinion and official guidance from the vendor, so readers know which statements they can rely on.",
          "Those are the standards any future community at this address would need to meet to be useful. Describing them here is general guidance about communities, not a description of anything PRL.gg has planned or built.",
        ],
      },
      {
        heading: "Sharing Good Practice Within Your Own Team Today",
        body: [
          "Without a forum, the most practical step is to build a small body of shared practice inside your organisation. A few simple habits go a long way.",
        ],
        steps: [
          { title: "Agree Naming Conventions", body: "Decide how campaigns and slugs should be named so links are easy to recognise later." },
          { title: "Pick Reference Examples", body: "Point new colleagues at one well-structured campaign in the workspace as a model." },
          { title: "Keep A Reading List", body: "Collect the guides on prl.gg that match how your team works." },
          { title: "Send Ideas Upwards", body: "When the team agrees something is missing, raise it once through Suggest a feature." },
        ],
      },
      {
        heading: "Questions To Ask PRL.gg",
        body: [
          "If peer discussion matters to your organisation, it is fair to ask the team whether a community is being considered and what form it might take. Ask through the Support page or Suggest a feature; any answer will come from the team rather than from this page, which deliberately makes no forecast.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is There A PRL.gg Forum?",
        a: "No. PRL.gg has not published a forum or community space.",
      },
      {
        q: "Where Can I Learn From How Others Use PRL.gg?",
        a: "The guides and resources on this site are the published learning material; there is no peer discussion space at present.",
      },
      {
        q: "Can I Register Interest In A Community?",
        a: "There is no sign-up for one. You can share the idea through Suggest a feature inside the app.",
      },
      {
        q: "Is There An Official PRL.gg User Group Or Meet-Up?",
        a: "None has been published. The team can be reached through the Support page inside the app or by booking a call from the main site.",
      },
      {
        q: "What Should I Do With A Question I Would Have Asked In A Forum?",
        a: "Check the guides and resources first. If the question concerns your own workspace, send it through the in-app Support page so you can follow its status.",
      },
    ],
    related: ["guides", "resources", "ecosystem/feedback", "ecosystem/support", "ecosystem"],
    status: "needs-client-input",
    indexable: false,
  },

  // ---------------------------------------------------------------- academy
  {
    slug: "ecosystem/academy",
    category: "ecosystem",
    template: "company",
    title: "Academy",
    seoTitle: "PRL.gg Academy: Planned Courses And Training",
    description:
      "academy.prl.gg is reserved for possible PRL.gg courses. No academy or certification is published; the guides and resources on prl.gg are the learning route today.",
    eyebrow: "Academy",
    intro:
      "academy.prl.gg is reserved for structured PRL.gg training. No courses, lessons or certificates have been published. The practical learning material that does exist lives in the guides and resources on the main site.",
    audience: "People who want to learn PRL.gg properly, and team leads planning how to train colleagues.",
    intent: "informational",
    capabilities: ["create-link-steps", "utm", "qr", "campaigns"],
    sections: [
      {
        heading: "No Academy Yet",
        body: [
          "There is no PRL.gg academy, course catalogue or certification programme today, and this address does not lead to one. This page will not describe modules, durations or badges, because none exist. It is here so that anyone who tries the address finds a straight answer and a useful next step.",
        ],
      },
      {
        heading: "Learn With The Published Guides",
        body: [
          "The guides on prl.gg are step-by-step walkthroughs written against the product as it is now. A sensible order for a newcomer is to create a first short link, then add campaign tags, then generate a QR code, and finally group the work into a campaign so its results sit together.",
          "Each guide is short enough to complete in one sitting with the app open alongside, which is often the fastest way to learn a tool: read a step, do the step, check the result.",
        ],
        steps: [
          { title: "Start With A First Link", body: "Follow How to Create Your First Short Link to learn the core flow." },
          { title: "Add Tracking", body: "Use the UTM guides to tag links so clicks are attributed correctly." },
          { title: "Go Offline", body: "Generate a QR code for printed or in-person use." },
          { title: "Organise", body: "Bring related links into a campaign to review them together." },
        ],
      },
      {
        heading: "Explainers In Resources",
        body: [
          "Where a guide tells you how, the resources section explains why: what a redirect is, how attribution works, what a slug should look like. Reading a resource before the matching guide gives the steps more meaning.",
        ],
      },
      {
        heading: "Training A Team Today",
        body: [
          "Without an academy, the practical approach is to share a short reading list of guides with new colleagues and let them practise in your workspace with their own role. Team activity then shows owners that people are creating and editing links, without any formal course tracking.",
        ],
      },
      {
        heading: "What An Academy Would Add",
        body: [
          "Guides answer a single question well. An academy, if one were created, would be about sequence and depth: a path from first link to confident campaign management, with explanations of why each practice matters. That is the purpose this address is reserved for, and it is why the page is kept out of search results while nothing sits behind it.",
          "If a structured course would help your team, it is worth saying so through Suggest a feature inside the app. Telling the team which topics you would want covered, and for whom, is the most useful form that request can take.",
        ],
      },
      {
        heading: "What To Look For In Product Training",
        body: [
          "When teams assess training for any software, the useful questions are much the same. Is the material current with the product as it is today, or written for an older version? Does it teach the reasoning behind each practice, so people can handle situations the lessons did not cover? Can someone practise on real work while learning, rather than in a separate sandbox? And can a team lead see that colleagues have actually applied what they read?",
          "The published guides and resources on prl.gg already meet the first three tests reasonably well, because they are written against the live product and can be followed with your own workspace open. The fourth is covered informally by Team activity, which shows that people are creating and editing links.",
        ],
      },
      {
        heading: "A One-Week Plan For A New Colleague",
        body: [
          "Without a formal course, a light structure helps a newcomer become confident quickly. Adapt this outline to the role you have given them.",
        ],
        bullets: [
          "Day one: read the Get Started page and create a first link in the workspace.",
          "Day two: read the explainers on redirects and attribution in Resources.",
          "Day three: tag a set of links with UTM parameters and check the results in Analytics.",
          "Day four: produce a QR code for something printed or used in person.",
          "Day five: gather the week's links into a campaign and review them with a colleague.",
        ],
      },
      {
        heading: "Questions To Ask PRL.gg About Training",
        body: [
          "If structured learning would matter to your organisation, it is fair to ask the team directly whether any guided introduction is available for larger teams, and which guides they would recommend for your particular use. Booking a call from the main site is the simplest way to raise this, and any answer will come from the team rather than from this page.",
        ],
      },
    ],
    faqs: [
      {
        q: "Does PRL.gg Offer Certification?",
        a: "No. No certification or course programme has been published.",
      },
      {
        q: "What Should I Read First?",
        a: "How to Create Your First Short Link, followed by the other guides on prl.gg.",
      },
      {
        q: "Is There Live Training?",
        a: "None is published. To talk through your use of PRL.gg with the team, you can book a call from the main site.",
      },
      {
        q: "Are The Guides Kept Up To Date With The Product?",
        a: "They are written against the product as it is now, which is why they are the recommended learning route while no academy exists.",
      },
      {
        q: "How Can I Tell Whether A Colleague Has Started Using PRL.gg?",
        a: "Team activity shows what each person has done over a chosen period, including creating and editing links.",
      },
    ],
    related: ["guides", "resources", "guides/create-your-first-short-link", "get-started", "ecosystem"],
    status: "needs-client-input",
    indexable: false,
  },

  // ---------------------------------------------------------------- billing
  {
    slug: "ecosystem/billing",
    category: "ecosystem",
    template: "company",
    title: "Billing",
    seoTitle: "PRL.gg Billing: Plans, Changes And Invoice Details",
    description:
      "billing.prl.gg is the planned billing address. Today, change or cancel your workspace's subscription plan and add invoice details inside the PRL.gg app.",
    eyebrow: "Billing",
    intro:
      "billing.prl.gg is planned as a dedicated address for subscriptions and invoices. The billing controls themselves already exist inside the PRL.gg app, where a workspace's plan is changed, cancelled and given invoice details.",
    audience: "Workspace owners and whoever handles invoices for a team using PRL.gg.",
    intent: "navigational",
    capabilities: ["plans", "workspaces"],
    sections: [
      {
        heading: "How Billing Works Today",
        body: [
          "Each PRL.gg workspace is on a subscription plan. Billing is therefore attached to the workspace rather than to an individual login, which keeps the arrangement stable as people join or leave the team. All billing actions are carried out inside the app after signing in at prl.gg/login.",
        ],
      },
      {
        heading: "Changing Plan",
        body: [
          "Choosing Change plan opens on the plan you are currently on, so you start from a clear reference point and can compare from there instead of searching for where you stand.",
        ],
      },
      {
        heading: "Cancelling",
        body: [
          "A plan can be cancelled from within the app. You are offered the chance to give a reason; it is optional, and you can cancel without providing one. Any reason you do share goes to the team as context, not as a condition.",
        ],
      },
      {
        heading: "Invoice Details",
        body: [
          "Invoice details can be added so that documents carry the right information for your finance team. Alongside the usual details there are two optional fields, website and company registration number, for organisations that need those on their records.",
        ],
        bullets: [
          "Website: optional.",
          "Company registration number: optional.",
        ],
      },
      {
        heading: "What Is Not Published",
        body: [
          "PRL.gg does not publish plan names, prices, accepted payment methods or refund terms, and this page does not state any. For a quote or a question about a specific plan, book a call with the team or use the pricing page, which explains how to ask. The billing.prl.gg address, once live, will point to the same in-app controls described above.",
        ],
        note: "Commercial terms are awaiting confirmation from PRL.gg before anything more is published here.",
      },
      {
        heading: "Who Should Handle Billing",
        body: [
          "Because the plan belongs to the workspace, it is worth agreeing early who in the team looks after it. PRL.gg has not published which role can change the plan, so agree internally who will look after it, often alongside a finance colleague who supplies the invoice details. Deciding this before anyone needs to change or cancel the plan avoids confusion later, particularly when the person who set up the workspace moves on. Keep the invoice details current as well, so that documents reflect your organisation's registered information without a correction afterwards.",
        ],
      },
      {
        heading: "Reaching The Billing Controls, Step By Step",
        body: [
          "Until billing.prl.gg is live, every billing task follows the same short route through the app.",
        ],
        steps: [
          { title: "Sign In", body: "Go to https://prl.gg/login with an account that belongs to the workspace." },
          { title: "Find The Subscription", body: "Open the workspace's plan from within the app." },
          { title: "Change Or Cancel", body: "Choose Change plan to compare from your current plan, or cancel, with an optional reason." },
          { title: "Check Invoice Details", body: "Confirm the details your finance team needs, including the optional website and registration number." },
        ],
      },
      {
        heading: "What To Look For In Any Billing Portal",
        body: [
          "A well-run billing area, for any software subscription, makes a few things easy. You should always be able to see which plan you are on before you change it, so that comparisons start from a fact rather than a guess. Cancelling should be possible without having to argue for it. And the information printed on invoices should be under your control, so documents match your organisation's records first time.",
          "PRL.gg's in-app controls already reflect those principles: Change plan opens on your current plan, a cancellation reason is optional, and invoice details include the optional fields many finance teams require. What a dedicated billing address would add is a direct link for the people who only ever need this part of the product.",
        ],
      },
      {
        heading: "Questions To Ask PRL.gg Before You Commit",
        body: [
          "Since commercial terms are not published, it is sensible to raise the points that matter to your organisation directly with the team, by booking a call or through the pricing page.",
        ],
        bullets: [
          "Which plans are available and how they differ for a team of your size.",
          "Which payment methods are accepted.",
          "What happens to the workspace and its links after a cancellation.",
          "How plan changes are reflected on invoices.",
        ],
      },
      {
        heading: "Before You Cancel",
        body: [
          "Cancelling is straightforward, but it is worth a short pause first. Check with colleagues that nobody is relying on live links for a running campaign, and ask the team what happens to the workspace and its links afterwards, since that has not been published. If the issue is cost or fit rather than the product itself, changing plan may suit you better than cancelling outright.",
        ],
      },
    ],
    faqs: [
      {
        q: "Where Do I Change My Plan?",
        a: "Inside the app. Change plan opens on your current plan so you can compare from there.",
      },
      {
        q: "Do I Have To Give A Reason To Cancel?",
        a: "No. A cancellation reason is optional.",
      },
      {
        q: "Can My Company Registration Number Appear On Invoices?",
        a: "Yes. Invoice details include optional fields for a website and a company registration number.",
      },
      {
        q: "What Does A Plan Cost?",
        a: "Prices are not published. Use the pricing page or book a call to ask the team for a quote.",
      },
      {
        q: "Which Payment Methods Does PRL.gg Accept?",
        a: "Payment methods are not published. Ask the team by booking a call or through the pricing page.",
      },
      {
        q: "Is Billing Tied To My Personal Login?",
        a: "No. The subscription plan belongs to the workspace, so it stays in place as people join or leave the team.",
      },
    ],
    related: ["pricing", "contact/sales", "ecosystem/portal", "ecosystem/procurement", "ecosystem"],
    status: "needs-client-input",
    indexable: true,
  },

  // ---------------------------------------------------------------- onboarding
  {
    slug: "ecosystem/onboarding",
    category: "ecosystem",
    template: "company",
    title: "Onboarding",
    seoTitle: "PRL.gg Onboarding: Account And Workspace Setup",
    description:
      "onboarding.prl.gg is the planned setup address. Today, onboarding runs through sign-up, workspace setup and, for Profiles, a Finish your page checklist.",
    eyebrow: "Onboarding",
    intro:
      "onboarding.prl.gg is planned as a guided starting point for new customers. The onboarding steps already exist inside the product: sign-up, workspace setup and, for profile pages, a checklist that takes you to a finished page.",
    audience: "New PRL.gg customers and the person setting up a workspace for a team.",
    intent: "navigational",
    capabilities: ["workspaces", "profiles", "create-link-steps", "team"],
    sections: [
      {
        heading: "The Onboarding Path Today",
        body: [
          "There is no separate onboarding portal yet. Setting up PRL.gg follows a short, natural sequence inside the product, and each step builds on the last.",
        ],
        steps: [
          { title: "Sign Up", body: "Create your account at https://prl.gg/signup, choosing your country." },
          { title: "Set Up The Workspace", body: "Name the workspace and confirm its country so it starts with the right context." },
          { title: "Create A First Link", body: "Shorten a real destination so you can see the full flow end to end." },
          { title: "Invite The Team", body: "Add colleagues with roles that match what they should be able to do." },
        ],
      },
      {
        heading: "Workspace Setup",
        body: [
          "Country is asked for at sign-up and again during workspace setup. After that, a quick visit to Settings to confirm the workspace timezone is worthwhile, because it decides how days are counted on the dashboard and in reports.",
        ],
      },
      {
        heading: "Onboarding For Profiles",
        body: [
          "If you are building a link-in-bio page, PRL.gg first asks which kind of page it is: Creator, Business, Personal or Event. That choice shapes the starting point. A Finish your page checklist then walks you through the remaining pieces so a new profile does not go live half-built.",
        ],
      },
      {
        heading: "What onboarding.prl.gg Will Be",
        body: [
          "The planned address would collect these first steps under one memorable link that can be shared with new colleagues. Until it is live, send newcomers to the Get Started page and the first-link guide, which cover the same ground.",
        ],
      },
      {
        heading: "Onboarding Colleagues You Invite",
        body: [
          "Not everyone starts by signing up. Colleagues added to an existing workspace arrive through an invitation, and if they are given a temporary password they choose their own at first sign-in. Should anything go wrong along the way, Report an Issue is available on the invitation and verification screens, so a new teammate is never stuck without a route to help.",
          "Give each newcomer a role that matches their work. The workspace decides who can create, edit, disable or view links, so each newcomer can be given a role that fits how they will work. Pairing the right role with a short reading list of guides is, at present, the most effective onboarding a team lead can offer.",
        ],
      },
      {
        heading: "A Checklist For Your First Week",
        body: [
          "Signing up is quick; becoming comfortable takes a little longer. Working through these points in the first few days gives a workspace a solid foundation.",
        ],
        bullets: [
          "Confirm the workspace timezone in Settings before sharing any reports.",
          "Create a handful of real links rather than test ones, so the Overview chart has something meaningful to show.",
          "Tag links with campaign parameters from the start, so attribution is consistent later.",
          "Group the first piece of work into a campaign.",
          "Invite colleagues once you know which role suits each of them.",
          "If you plan a profile page, choose its type and complete the Finish your page checklist.",
        ],
      },
      {
        heading: "What Good Onboarding Looks Like",
        body: [
          "For any software, the best onboarding gets someone to a real result quickly and then explains the reasoning behind it. A first link that sends genuine traffic teaches more than a tour of empty screens, and a short explanation of why campaign tags matter makes the habit stick.",
          "It is equally important that newcomers know where to turn when something does not go to plan. In PRL.gg that means Report an Issue on the sign-in and invitation screens, the Support page once signed in, and the guides on the main site for anything procedural.",
        ],
      },
      {
        heading: "Questions To Ask PRL.gg",
        body: [
          "If your organisation is setting up a larger team, ask the team whether guided setup is available and how they would suggest structuring roles and campaigns for your situation. Booking a call from the main site is the simplest way to have that conversation.",
        ],
      },
      {
        heading: "Common Early Mistakes To Avoid",
        body: [
          "A few missteps come up often in a new workspace, and each is easy to avoid. Creating dozens of test links clutters the Links list and the Overview chart, so practise on real destinations instead. Leaving campaign tags until later means early clicks arrive without a clear source. And inviting everyone before deciding on roles tends to leave people with more or less access than they need, which then has to be corrected one person at a time.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is There A Dedicated Onboarding Portal?",
        a: "Not yet. Onboarding happens through sign-up and workspace setup inside the product.",
      },
      {
        q: "Why Am I Asked For My Country Twice?",
        a: "Country is chosen at sign-up for your account and confirmed during workspace setup for the workspace.",
      },
      {
        q: "What Page Types Can I Choose For A Profile?",
        a: "Creator, Business, Personal or Event. A Finish your page checklist then guides you to completion.",
      },
      {
        q: "Where Should A New Colleague Start?",
        a: "With the Get Started page and How to Create Your First Short Link.",
      },
      {
        q: "Should I Set The Timezone Before Inviting Colleagues?",
        a: "It is a good idea. The workspace timezone decides how days are counted on the dashboard and in reports, so confirming it early keeps everyone's figures consistent.",
      },
    ],
    related: ["get-started", "guides/create-your-first-short-link", "platform/profiles", "ecosystem/account", "ecosystem"],
    status: "needs-client-input",
    indexable: true,
  },

  // ---------------------------------------------------------------- feedback
  {
    slug: "ecosystem/feedback",
    category: "ecosystem",
    template: "company",
    title: "Feedback",
    seoTitle: "PRL.gg Feedback Portal: Suggest A Feature",
    description:
      "feedback.prl.gg is the planned feedback address. Today, Suggest a feature in the PRL.gg app sends your ideas to the team and lists every suggestion you have sent.",
    eyebrow: "Feedback Portal",
    intro:
      "feedback.prl.gg is planned as the home for structured product feedback. The working route today is Suggest a feature inside the PRL.gg app, which delivers your idea to the team and keeps a list of what you have sent.",
    audience: "Customers with ideas for how PRL.gg could work better.",
    intent: "navigational",
    capabilities: ["support"],
    sections: [
      {
        heading: "Suggest A Feature, In The App",
        body: [
          "When you are signed in, Suggest a feature lets you describe an idea in your own words and send it directly to the PRL.gg team. Because it sits inside your workspace, you can suggest something at the moment the need occurs, while the context is fresh.",
          "The same place lists the suggestions you have already sent, so you have a personal record of your ideas and do not need to remember whether you raised something before.",
        ],
      },
      {
        heading: "Writing A Useful Suggestion",
        body: ["A suggestion is most useful to the team when it explains the situation rather than only the solution."],
        bullets: [
          "Describe what you were trying to do.",
          "Say what got in the way.",
          "Explain what a better outcome would look like for you or your team.",
        ],
      },
      {
        heading: "Feedback Is Not A Bug Report",
        body: [
          "If something is broken, Report an issue is the better channel, and if you need an answer, the Support page tracks your request. Suggest a feature is for ideas: new capabilities, changes to existing ones, or friction that is not strictly a fault.",
        ],
      },
      {
        heading: "About A Public Board",
        body: [
          "A public feedback board, where customers can see and vote on one another's ideas, has not been published. The feedback.prl.gg address is reserved for that kind of structured portal. Until it exists, suggestions are private between you and the team, and this page makes no promise about whether or when that will change.",
        ],
      },
      {
        heading: "Feedback From A Team",
        body: [
          "In a shared workspace, several people may notice the same gap. Rather than each person sending a near-identical suggestion, it often helps to agree who will write it up and to describe how the issue affects the team as a whole: how many people meet it, how often, and in which part of the product. A single, well-explained suggestion carries the whole team's experience and is easier for the PRL.gg team to understand.",
          "Each person still sees only the suggestions they sent themselves, so whoever writes on the team's behalf keeps the record. It is worth noting in your own team notes that the idea has been raised, so nobody duplicates it later.",
        ],
      },
      {
        heading: "Sending A Suggestion, Step By Step",
        body: [
          "The route is short and works from anywhere in the app.",
        ],
        steps: [
          { title: "Sign In", body: "Go to https://prl.gg/login to reach your workspace." },
          { title: "Open Suggest A Feature", body: "Choose it from inside the app while the idea is fresh." },
          { title: "Describe The Situation", body: "Explain what you were doing, what got in the way and what a better outcome would be." },
          { title: "Keep Your Record", body: "Return to the same place later to see the suggestions you have sent." },
        ],
      },
      {
        heading: "What To Look For In A Feedback Process",
        body: [
          "With any product, a healthy feedback process has three qualities. It is easy to reach at the moment a need arises, it keeps a record so ideas are not lost, and it separates ideas from faults so that broken things are fixed through the right channel. PRL.gg's in-app route meets the first two, and the separate Report an issue route provides the third.",
          "A public board where customers can vote is a fourth quality some products offer. It has not been published for PRL.gg, which is worth knowing before you go looking for one.",
        ],
      },
      {
        heading: "Questions To Ask PRL.gg",
        body: [
          "If your organisation relies on knowing how ideas are handled, ask the team how suggestions are reviewed and whether they reply to individual ideas. Those details have not been published, and this page does not guess at them.",
        ],
      },
      {
        heading: "Examples Of Strong And Weak Suggestions",
        body: [
          "The difference between a suggestion that is easy to act on and one that is not usually lies in context. A request that simply names a feature leaves the team guessing about the problem behind it, whereas one that describes a real situation lets them judge the best way to help, which may be different from what was first imagined.",
        ],
        bullets: [
          "Weaker: a single line naming a feature you would like added.",
          "Stronger: a short account of the task you were doing, the step that slowed you down and how often it happens.",
          "Stronger still: the same account, plus how many people in your team meet the same obstacle.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can I See Other Customers' Suggestions?",
        a: "No. A public feedback board is not published; you see the suggestions you have sent.",
      },
      {
        q: "Where Do My Suggestions Go?",
        a: "Suggest a feature sends them to the PRL.gg team.",
      },
      {
        q: "Should I Use Feedback For A Complaint?",
        a: "A complaint has its own route on this site; feedback is intended for product ideas.",
      },
      {
        q: "Can I Suggest A Feature Before Signing In?",
        a: "Suggest a feature lives inside the app, so sign in first. If you cannot sign in, Report an Issue is available on the sign-in screens.",
      },
      {
        q: "Will I Hear Back About My Suggestion?",
        a: "PRL.gg has not published how suggestions are answered. Your sent suggestions remain listed in the app, and you can ask the team through Support.",
      },
    ],
    related: ["feedback", "feedback/complaints", "ecosystem/support", "ecosystem/community", "ecosystem"],
    status: "needs-client-input",
    indexable: true,
  },

  // ---------------------------------------------------------------- partners
  {
    slug: "ecosystem/partners",
    category: "ecosystem",
    template: "company",
    title: "Partners",
    seoTitle: "PRL.gg Partner Portal: Reserved Address",
    description:
      "partners.prl.gg is reserved for a future PRL.gg partner portal. No partner programme or portal is published; see the Partners page and partnership enquiries.",
    eyebrow: "Partner Portal",
    intro:
      "partners.prl.gg is reserved for a signed-in portal where partners could find onboarding material and resources. No partner programme or portal has been published, so this page explains the address and points you to the routes that do exist.",
    audience: "Agencies, consultancies and companies considering working alongside PRL.gg.",
    intent: "navigational",
    capabilities: ["support"],
    sections: [
      {
        heading: "Portal Versus Programme",
        body: [
          "A partner portal is the working space a partner uses once a relationship exists: somewhere to sign in, collect materials and keep records. The Partners page on the main site is the public explanation of partnering. This address is the portal counterpart, and because no programme has been published, there is nothing behind the door yet.",
        ],
      },
      {
        heading: "What Is Not Available",
        body: [
          "There is no partner sign-in, partner directory, tier structure, commission plan or certification. This page does not describe any of those, and it should not be read as a sign that one is about to open.",
        ],
        bullets: [
          "No partner registration through this address.",
          "No partner resources library.",
          "No published partner terms.",
        ],
      },
      {
        heading: "How To Start A Conversation",
        body: [
          "If you think your organisation and PRL.gg should work together, the partnership enquiries route on the main site is the right place to begin. Describe what you do, who your clients are and how PRL.gg would fit into the work you already deliver; that gives the team what it needs to reply.",
          "If you simply want to use PRL.gg for your own clients' links today, you do not need a partner relationship: create an account and invite colleagues to a workspace in the usual way.",
        ],
      },
      {
        heading: "Why This Page Is Not Indexed",
        body: [
          "The page is kept out of search so that people looking for a partner programme find the main Partners page first. If PRL.gg publishes a portal, this page will be replaced with how to reach it.",
        ],
      },
      {
        heading: "What A Partner Portal Would Contain",
        body: [
          "In general terms, a partner portal is where an established partner signs in to collect shared material, register the work they are doing and keep in touch with the vendor's team. Describing that purpose explains why the address has been reserved; it is not a description of anything PRL.gg has built. Any programme PRL.gg might publish could look quite different, and the details would appear on the main Partners page before they appeared here.",
          "Until then, organisations that already work with PRL.gg do so as ordinary customers, with their own workspaces, roles and plans, and contact the team through the usual channels.",
        ],
      },
      {
        heading: "What To Look For In Any Partner Programme",
        body: [
          "If you are weighing partnerships with software companies generally, a few questions separate a solid programme from a loose arrangement. Are the terms written down and available before you commit? Is it clear who your contact is and how quickly they respond? Is there a defined way to register the clients or deals you bring, so that credit is not disputed later? And does the programme give you anything you could not get as an ordinary customer?",
          "Applying those questions to PRL.gg today has a simple answer: no programme is published, so none of them can be answered from this site. That is why the honest route is a direct conversation with the team.",
        ],
      },
      {
        heading: "Starting The Conversation, Step By Step",
        body: [
          "A brief, well-prepared first message is the most effective way to begin.",
        ],
        steps: [
          { title: "Read The Partners Page", body: "Understand what PRL.gg has published about partnering on the main site." },
          { title: "Describe Your Organisation", body: "Summarise what you do and the clients you serve." },
          { title: "Explain The Fit", body: "Set out how PRL.gg would sit within the work you already deliver." },
          { title: "Send The Enquiry", body: "Use the partnership enquiries route, or book a call from the main site." },
        ],
      },
      {
        heading: "Questions To Ask PRL.gg",
        body: [
          "In a first conversation, ask whether a partner arrangement is being considered at all, what it would involve on each side, and how existing customers who refer others are treated today. Any answers will come from the team; this page does not anticipate them.",
        ],
      },
      {
        heading: "Working With PRL.gg As A Customer In The Meantime",
        body: [
          "Agencies and consultancies that want to use PRL.gg for their work can do so today without waiting for any programme. Sign up at https://prl.gg/signup, set up a workspace, invite colleagues with suitable roles and organise each client initiative as a campaign. Analytics and Team activity then give you the material you need to report on the work, and billing stays with the workspace's own subscription plan. Using the product in this way is also the best preparation for any later conversation about partnering, because you will know it well.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can I Sign In To partners.prl.gg?",
        a: "No. There is no partner portal or partner login at present.",
      },
      {
        q: "Does PRL.gg Have A Partner Programme?",
        a: "No programme has been published. See the Partners page and use the partnership enquiries route to start a conversation.",
      },
      {
        q: "Can An Agency Manage Client Links Without Being A Partner?",
        a: "Yes. Any customer can create a workspace and invite colleagues; no partner status is required.",
      },
      {
        q: "Are Partner Tiers Or Commissions Published?",
        a: "No. PRL.gg has not published tiers, commissions or partner terms of any kind.",
      },
      {
        q: "What Should A Partnership Enquiry Include?",
        a: "What your organisation does, who your clients are and how PRL.gg would fit into the work you already deliver.",
      },
    ],
    related: ["partners", "partners/become-a-partner", "contact/partners", "ecosystem/resellers", "ecosystem"],
    status: "needs-client-input",
    indexable: false,
  },

  // ---------------------------------------------------------------- vendors
  {
    slug: "ecosystem/vendors",
    category: "ecosystem",
    template: "company",
    title: "Vendors",
    seoTitle: "PRL.gg Vendor Portal: Reserved Address",
    description:
      "vendors.prl.gg is reserved for a future PRL.gg vendor registration portal. No vendor portal is published; the Vendors pages explain how suppliers can get in touch.",
    eyebrow: "Vendor Portal",
    intro:
      "vendors.prl.gg is reserved for a portal where suppliers to PRL.gg could register and keep their records up to date. No vendor portal has been published; the Vendors pages on the main site are the place to start.",
    audience: "Businesses that supply, or would like to supply, goods or services to PRL.gg.",
    intent: "navigational",
    capabilities: [],
    sections: [
      {
        heading: "Who This Address Is For",
        body: [
          "This address concerns companies selling to PRL.gg, not customers buying from it. That distinction matters: if you use PRL.gg to manage links, the vendor portal is not for you, and the customer portal or support desk will be the right destination.",
        ],
      },
      {
        heading: "What Does Not Exist Yet",
        body: [
          "There is no vendor sign-in, online registration form, supplier dashboard or document upload behind this address. PRL.gg has not published a vendor portal, and this page does not suggest when one may appear or what it would contain.",
        ],
      },
      {
        heading: "Where Suppliers Should Go",
        body: [
          "The Vendors section of the main site sets out how a prospective supplier can introduce itself, what PRL.gg would expect to see, and the policies that apply. Read those pages first; they are the published reference for any supplier relationship, and this portal page deliberately does not restate them.",
        ],
        bullets: [
          "Vendors: the overview for suppliers.",
          "Become a vendor: how to introduce your business.",
          "Requirements and policies: what applies to suppliers.",
        ],
      },
      {
        heading: "Relationship To Procurement",
        body: [
          "A vendor portal and a procurement portal are two sides of one process: vendors register and maintain their details, while procurement handles purchasing requests and transactions. Both addresses are reserved, and neither is live. Keeping them separate means each audience would arrive at the side relevant to them.",
          "This page is not indexed, so that suppliers searching for PRL.gg reach the published Vendors pages rather than a placeholder.",
        ],
      },
      {
        heading: "Preparing To Introduce Your Business",
        body: [
          "Without a portal, a supplier's first contact is a conversation rather than a form. It helps to have a short, plain description of what you provide, the organisations you already serve and how your offer would relate to running a link management platform. Keep any claims about your own standards factual and ready to evidence, since a supplier relationship would rest on them.",
          "If a vendor portal is published later, it would be the place to keep such details current over time. For now, the published Vendors pages explain what PRL.gg asks of suppliers.",
        ],
      },
      {
        heading: "What Vendor Portals Generally Do",
        body: [
          "Across many organisations, a vendor portal exists to replace scattered emails with a single record. Suppliers typically use one to register their business, keep contact and company details current, and see the status of any relationship. The buying organisation, in turn, gains one consistent place to check who it works with.",
          "That general description explains why the address has been reserved. It is not a description of a PRL.gg system, and none of those functions are available here.",
        ],
      },
      {
        heading: "Introducing Your Business, Step By Step",
        body: [
          "Until a portal exists, a supplier's route to PRL.gg runs through the published pages on the main site.",
        ],
        steps: [
          { title: "Read The Vendors Overview", body: "Understand how PRL.gg describes its approach to suppliers." },
          { title: "Check The Requirements", body: "Review the requirements and policies pages before making contact." },
          { title: "Prepare A Short Summary", body: "Describe what you supply and the organisations you already serve." },
          { title: "Follow Become A Vendor", body: "Use the route described there to introduce your business." },
        ],
      },
      {
        heading: "Questions A Supplier Might Ask PRL.gg",
        body: [
          "When a conversation begins, it is reasonable to ask how supplier relationships are reviewed, which documents PRL.gg would want to see and who your contact would be. None of these points is published on this page, so the answers must come from the team itself.",
        ],
      },
      {
        heading: "If You Arrived Here By Mistake",
        body: [
          "Many people reach this address while looking for something else. If you are a PRL.gg customer, the destinations you probably want are close at hand, and none of them involve the vendor portal.",
        ],
        bullets: [
          "To work with your links, sign in at https://prl.gg/login.",
          "To create an account, go to https://prl.gg/signup.",
          "To get help with your workspace, open the Support page inside the app.",
          "To buy PRL.gg for your organisation, book a call from the main site.",
          "To sell to PRL.gg, continue with the Vendors pages described above.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can I Register As A Supplier At vendors.prl.gg?",
        a: "No. There is no vendor portal or online registration at present; start with the Vendors pages on the main site.",
      },
      {
        q: "Is This The Same As Being A PRL.gg Customer?",
        a: "No. Vendors supply PRL.gg; customers use PRL.gg. Customers should use the app at prl.gg/login.",
      },
      {
        q: "Where Are Vendor Requirements Described?",
        a: "On the Vendors requirements and policies pages of the main site.",
      },
      {
        q: "Will vendors.prl.gg Replace The Vendors Pages?",
        a: "No decision has been published. For now the Vendors pages on prl.gg are the only reference for suppliers, and this address simply explains that.",
      },
      {
        q: "Can I Upload Supplier Documents Anywhere?",
        a: "No. There is no document upload for suppliers. Follow the Become a vendor page to introduce your business.",
      },
      {
        q: "Who Should I Contact If I Already Supply PRL.gg?",
        a: "Continue through the contact you already have with the team. No vendor portal exists for existing suppliers either, so nothing changes for you until PRL.gg publishes one and explains how to reach it.",
      },
    ],
    related: ["vendors", "vendors/become-a-vendor", "vendors/requirements", "ecosystem/procurement", "ecosystem"],
    status: "needs-client-input",
    indexable: false,
  },

  // ---------------------------------------------------------------- affiliates
  {
    slug: "ecosystem/affiliates",
    category: "ecosystem",
    template: "company",
    title: "Affiliates",
    seoTitle: "PRL.gg Affiliate Portal: Reserved Address",
    description:
      "affiliates.prl.gg is reserved for a possible PRL.gg affiliate portal. No PRL.gg affiliate programme exists; crediting links to your own affiliates is different.",
    eyebrow: "Affiliate Portal",
    intro:
      "affiliates.prl.gg is reserved for a portal where people promoting PRL.gg could register, get links and see reporting. PRL.gg has not published an affiliate programme, and this page also explains how that differs from the affiliate tracking inside the product.",
    audience: "People interested in promoting PRL.gg, and customers who run their own affiliate or referral schemes.",
    intent: "navigational",
    capabilities: ["crediting"],
    sections: [
      {
        heading: "Two Meanings Of Affiliate",
        body: [
          "The word affiliate appears in two quite different places around PRL.gg, and it helps to separate them before anything else.",
        ],
        bullets: [
          "A PRL.gg affiliate programme would pay people for referring new customers to PRL.gg. None has been published, and this portal address is reserved for it.",
          "Referral and affiliate tracking is a product capability: you, as a customer, credit your links to your own affiliates, partners or ambassadors to see whose links drove clicks.",
        ],
      },
      {
        heading: "What The Product Does Today",
        body: [
          "Inside your workspace you can attribute a link to a named person or partner of yours, which turns a long list of links into a clear picture of who is sending traffic. That is a feature for running your own scheme. It does not enrol anyone in a programme with PRL.gg, and it has nothing to do with this portal.",
          "If that is what you are looking for, the referral and affiliate tracking feature page explains it fully.",
        ],
      },
      {
        heading: "What The Portal Is Not",
        body: [
          "There is no affiliate sign-up, affiliate dashboard, commission rate or payout schedule at affiliates.prl.gg. This page describes none of them because none have been published, and it implies no timeline.",
        ],
      },
      {
        heading: "Where To Go Now",
        body: [
          "For the public explanation of PRL.gg's position on affiliates, read the Affiliates pages on the main site. To track your own affiliates' links, sign in at prl.gg/login and use crediting in your workspace. This page is not indexed while no programme exists.",
        ],
      },
      {
        heading: "Running Your Own Scheme With PRL.gg",
        body: [
          "Customers who run referral or ambassador schemes often arrive at this address by searching for affiliate tools. The relevant tool is in your workspace. Create a link for each affiliate, credit it to that person, and their clicks are attributed to them in your results. Campaigns can group all affiliate links for one promotion, and analytics shows where the clicks came from.",
          "How you reward your affiliates is entirely your own arrangement. PRL.gg records which credited links drew clicks; it does not calculate commission or make payments on your behalf.",
        ],
      },
      {
        heading: "Setting Up Affiliate Tracking, Step By Step",
        body: [
          "If you are a customer running your own scheme, this is the route through the product today.",
        ],
        steps: [
          { title: "Sign In", body: "Go to https://prl.gg/login and open your workspace." },
          { title: "Create A Link Per Affiliate", body: "Give each person their own link so their traffic can be told apart." },
          { title: "Credit Each Link", body: "Attribute the link to the affiliate, partner or ambassador it belongs to." },
          { title: "Group The Promotion", body: "Place the links in a campaign so results for the whole push sit together." },
          { title: "Review The Results", body: "Use Analytics to see which credited links drew clicks and where they came from." },
        ],
      },
      {
        heading: "What To Look For In Affiliate Tracking",
        body: [
          "Whatever tool a business uses, affiliate tracking is only trusted if each person's traffic is clearly separated, the records are consistent across a promotion, and the figures can be checked when a question arises. Giving every affiliate a distinct link, crediting it from the start and keeping campaign tags consistent are the habits that make those conditions hold.",
          "Agree the rules of your scheme with affiliates before it begins, including how clicks will be counted and how any reward will be settled. PRL.gg provides the attribution; the terms of your scheme are yours to set.",
        ],
      },
      {
        heading: "Questions To Ask PRL.gg",
        body: [
          "If you would like to promote PRL.gg itself, the honest position is that no programme exists to join. You may still ask the team whether one is being considered, through the Affiliates pages or by booking a call. If you run your own scheme, useful questions for the team concern how crediting works with your campaign structure and how best to read the results in Analytics. In both cases the answers come from the team, and this page does not anticipate them or imply that a programme will follow.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can I Earn Commission By Promoting PRL.gg?",
        a: "No affiliate programme has been published, so there is no commission to earn at present.",
      },
      {
        q: "Can I Track My Own Affiliates With PRL.gg?",
        a: "Yes. Crediting lets you attribute links to your own affiliates or partners. That is a product feature, not a PRL.gg affiliate programme.",
      },
      {
        q: "Is There An Affiliate Login?",
        a: "No. affiliates.prl.gg is a reserved address with no portal behind it.",
      },
      {
        q: "Does PRL.gg Pay My Affiliates?",
        a: "No. Crediting shows which of your affiliates' links drew clicks; any reward is your own arrangement with them.",
      },
      {
        q: "Should Each Of My Affiliates Have Their Own Link?",
        a: "Yes. A distinct, credited link for each person is what allows their clicks to be told apart in your results.",
      },
      {
        q: "Can I Group All My Affiliate Links For One Promotion?",
        a: "Yes. Place them in a single campaign so the whole promotion's results sit together, while crediting still shows each affiliate's share of the clicks.",
      },
    ],
    related: ["affiliates", "affiliates/join", "product/referral-and-affiliate-tracking", "ecosystem/partners", "ecosystem"],
    status: "needs-client-input",
    indexable: false,
  },

  // ---------------------------------------------------------------- resellers
  {
    slug: "ecosystem/resellers",
    category: "ecosystem",
    template: "company",
    title: "Resellers",
    seoTitle: "PRL.gg Reseller Portal: Reserved Address",
    description:
      "resellers.prl.gg is reserved for a possible PRL.gg reseller portal. No reseller programme is published; here is how to start a conversation with the team.",
    eyebrow: "Reseller Portal",
    intro:
      "resellers.prl.gg is reserved for a portal where authorised resellers could register and manage the customers they serve. PRL.gg has not published a reseller programme, and no portal sits behind this address.",
    audience: "Businesses that would like to sell PRL.gg to their own clients.",
    intent: "navigational",
    capabilities: ["support"],
    sections: [
      {
        heading: "What Reselling Would Mean",
        body: [
          "A reseller buys or arranges a product on behalf of its own clients and usually manages those accounts. That is a narrower, more commercial arrangement than a partnership, which is why the address is reserved separately from partners.prl.gg.",
        ],
      },
      {
        heading: "Nothing Is Published",
        body: [
          "There is no reseller agreement, reseller sign-in, client management console or margin structure. This page does not describe any of them and makes no suggestion of when one might be available. Treat the address as reserved and nothing more.",
        ],
      },
      {
        heading: "Serving Clients Without A Reseller Programme",
        body: [
          "If you work on behalf of clients today, the product itself already supports shared work. A workspace can hold a team with different roles, links can be grouped into campaigns per client initiative, and Team activity shows who has done what. Many agencies need nothing more than that.",
          "Billing, however, is attached to each workspace's own subscription plan. Questions about commercial arrangements beyond that belong with the team directly.",
        ],
      },
      {
        heading: "Starting A Conversation",
        body: [
          "To discuss a reselling or referral arrangement, book a call through the main site or use the partnership enquiries route. Explain the clients you serve and how you would expect to handle their accounts; that makes the first conversation productive. This page is not indexed while there is no programme to describe.",
        ],
      },
      {
        heading: "Keeping Client Work Tidy In The Meantime",
        body: [
          "Firms acting for several clients often want a clear boundary between them. Today the cleanest approach is to decide, with each client, whether their links belong in a workspace of their own on their own plan, or in yours grouped by campaign. A separate workspace keeps billing and access cleanly with the client; grouping by campaign keeps everything in one place for your team.",
          "Whichever you choose, give clients the role that suits them. Roles decide who can create, edit, disable or view links, and Link history records who altered what, which is useful when several parties are involved.",
        ],
      },
      {
        heading: "What To Look For In A Reseller Arrangement",
        body: [
          "For any software, a reseller arrangement should settle a few matters in writing before the first client is signed. Who owns the client's account and data? Who is billed, and who handles questions about invoices? Who provides support to the client's team, and how are problems escalated? What happens to the client's links and records if the arrangement ends?",
          "Those questions are general guidance for anyone considering reselling. PRL.gg has not published answers to them, because it has not published a reseller programme, so they are best treated as an agenda for a first conversation with the team.",
        ],
      },
      {
        heading: "Setting Up Client Work Today, Step By Step",
        body: [
          "If you work for clients now, the product supports a straightforward arrangement without any reseller status.",
        ],
        steps: [
          { title: "Decide Where Links Live", body: "Agree with the client whether their links sit in their own workspace or in yours." },
          { title: "Set Up Access", body: "Invite the right people and give each a role suited to their work." },
          { title: "Organise By Campaign", body: "Group each client initiative into a campaign so results stay separate." },
          { title: "Report From Analytics", body: "Share click results with the client from the workspace's analytics." },
        ],
      },
      {
        heading: "Questions To Ask PRL.gg",
        body: [
          "A first conversation about reselling is most useful when it is specific. Bring the number of clients you expect to serve, how you would like their accounts structured and who would support their teams day to day.",
        ],
        bullets: [
          "Whether a reselling arrangement is being considered at all.",
          "How client workspaces and billing would be handled under such an arrangement.",
          "Who would support your clients' teams if something went wrong.",
          "What would happen to client links if the arrangement ended.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can I Become A PRL.gg Reseller?",
        a: "No reseller programme has been published. You can raise the idea through the partnership enquiries route or by booking a call.",
      },
      {
        q: "How Is A Reseller Different From A Partner?",
        a: "A reseller sells and usually manages accounts for its clients; a partner relationship is broader. Neither programme has been published.",
      },
      {
        q: "Can An Agency Run Client Work In PRL.gg Now?",
        a: "Yes. Workspaces, roles and campaigns support team work for clients without any reseller status.",
      },
      {
        q: "Can A Client Have Its Own Workspace That My Team Works In?",
        a: "Yes. A client can hold its own workspace and plan and invite your team with suitable roles, which keeps billing and ownership with the client.",
      },
      {
        q: "Are Reseller Margins Or Discounts Published?",
        a: "No. PRL.gg has not published any reseller pricing, margins or discounts, and this page does not state any.",
      },
      {
        q: "How Do I Keep Each Client's Results Separate?",
        a: "Either give each client a workspace of its own, or group each client's links into separate campaigns in your workspace. Both keep results distinct; the first also keeps billing and access with the client.",
      },
      {
        q: "Is There A Console For Managing Many Client Accounts?",
        a: "No. PRL.gg has not published a reseller console. Each workspace is managed on its own through the app.",
      },
    ],
    related: ["partners", "contact/partners", "contact/sales", "ecosystem/partners", "ecosystem"],
    status: "needs-client-input",
    indexable: false,
  },

  // ---------------------------------------------------------------- marketplace
  {
    slug: "ecosystem/marketplace",
    category: "ecosystem",
    template: "company",
    title: "Marketplace",
    seoTitle: "PRL.gg Marketplace: Reserved Address",
    description:
      "marketplace.prl.gg is reserved for a possible directory of apps and add-ons. No marketplace or third-party integrations are published for PRL.gg today.",
    eyebrow: "Marketplace",
    intro:
      "marketplace.prl.gg is reserved for a possible directory of third-party apps and add-ons. PRL.gg has not published a marketplace, and no third-party integrations are listed or available today.",
    audience: "Customers looking for add-ons, and software makers who would like to build for PRL.gg.",
    intent: "informational",
    capabilities: ["extension", "bulk", "api-future"],
    sections: [
      {
        heading: "There Are No Listings",
        body: [
          "A marketplace only means something when there is something in it. PRL.gg has no app directory, no published third-party integrations and no listing process for developers, so this address leads only to this explanation. Please do not read the address as evidence that integrations exist.",
        ],
      },
      {
        heading: "What PRL.gg Offers Itself",
        body: [
          "The tools that extend PRL.gg today are made by PRL.gg. The browser extension, downloadable from https://prl.gg/extension/download, lets you work with links from your browser. Bulk Upload in the app creates many links from a single file, which covers much of what people would otherwise look for in an add-on.",
        ],
      },
      {
        heading: "Programmatic Access Is Future Work",
        body: [
          "PRL.gg describes itself as designed with future API integrations in mind. That is a direction, not a published capability: there is no public API today, and nothing has been released for third parties to build on. The developer pages on this site explain that direction and what can be done at scale now.",
        ],
      },
      {
        heading: "If You Would Like To Build For PRL.gg",
        body: [
          "Software makers interested in a future integration can start a conversation through the partnership enquiries route. There is no listing application to submit. This page is kept out of search results while the marketplace does not exist, and it will be replaced if one is published.",
        ],
      },
      {
        heading: "Getting Work Out Of PRL.gg Without Add-Ons",
        body: [
          "Much of what people hope to find in a marketplace is moving data in and out. Bulk Upload brings many links in at once from a spreadsheet, and its Recent uploads history shows how each file was processed. Going the other way, activity logs and upload results can be exported, which lets you take records into the other tools your team already relies on.",
          "Campaign tags are another quiet form of connection. Links tagged with UTM parameters carry their source, medium and campaign into whichever web analytics tool your site already uses, without any integration being installed. For many teams that is enough to see PRL.gg traffic alongside everything else.",
          "None of this is a marketplace, and it is described here only so that anyone who arrives at this address leaves with something practical to try.",
        ],
      },
      {
        heading: "Creating Links At Scale, Step By Step",
        body: [
          "Without add-ons or an API, Bulk Upload is the main way to bring many links into PRL.gg at once.",
        ],
        steps: [
          { title: "Prepare A File", body: "List the destinations and details for each link in a spreadsheet." },
          { title: "Sign In And Open Bulk Upload", body: "Go to https://prl.gg/login and choose Bulk Upload in the app." },
          { title: "Upload The File", body: "Submit it so PRL.gg creates the links in one pass." },
          { title: "Check Recent Uploads", body: "Review how the file was processed and export the results if needed." },
        ],
      },
      {
        heading: "What To Look For In A Software Marketplace",
        body: [
          "When a product does offer a marketplace, the useful questions are who builds each listing, whether the vendor reviews it, what data a listed app can access and who supports it when something breaks. Those questions are worth carrying to any tool you evaluate, and they explain why a directory is only valuable when it is curated.",
          "For PRL.gg there is nothing to evaluate yet. The honest comparison is between PRL.gg's own tools and whatever manual steps your team uses today.",
        ],
      },
      {
        heading: "Questions To Ask PRL.gg",
        body: [
          "If your team depends on connecting tools, it is sensible to ask the team directly about the direction of programmatic access, which tasks it is intended to cover first and how customers would be told when anything becomes available. None of that is published, and this page does not predict the answers.",
        ],
        bullets: [
          "Whether an API is planned for creating links, reporting on them or both.",
          "How Bulk Upload is best used for your volume of links in the meantime.",
          "Which exports are most useful for moving records into your other tools.",
        ],
      },
    ],
    faqs: [
      {
        q: "Which Apps Integrate With PRL.gg?",
        a: "None are published. PRL.gg has no marketplace and no third-party integrations at present.",
      },
      {
        q: "Is There A PRL.gg API?",
        a: "Not today. Programmatic access is a future direction, described on the developer pages.",
      },
      {
        q: "What Extends PRL.gg Now?",
        a: "PRL.gg's own browser extension and the Bulk Upload tool in the app.",
      },
      {
        q: "Can I List My Product In The PRL.gg Marketplace?",
        a: "No. There is no listing process because there is no marketplace. You can start a conversation through the partnership enquiries route.",
      },
      {
        q: "How Can I See PRL.gg Traffic In My Existing Analytics Tool?",
        a: "Tag links with UTM parameters. The source, medium and campaign then travel with each click into the web analytics your site already uses, with no integration required.",
      },
      {
        q: "Are Webhooks Or SDKs Available?",
        a: "No. PRL.gg has not published webhooks, SDKs or any public endpoints. Programmatic access remains a future direction.",
      },
      {
        q: "Can I Export Records Out Of PRL.gg?",
        a: "Yes. Activity logs and Bulk Upload results can be exported, so you can take records into the other tools your team uses.",
      },
    ],
    related: ["ecosystem/integrations", "developers/api-roadmap", "developers/link-creation-at-scale-today", "product/bulk-link-creation", "ecosystem"],
    status: "needs-client-input",
    indexable: false,
  },

  // ---------------------------------------------------------------- procurement
  {
    slug: "ecosystem/procurement",
    category: "ecosystem",
    template: "company",
    title: "Procurement",
    seoTitle: "PRL.gg Procurement: Reserved Address",
    description:
      "procurement.prl.gg is reserved for a possible purchasing portal. No procurement process is published; buyers and suppliers can use the routes listed here.",
    eyebrow: "Procurement",
    intro:
      "procurement.prl.gg is reserved for a portal handling purchasing requests and supplier transactions. PRL.gg has not published a procurement portal or process, and this page directs buyers and suppliers to what is available.",
    audience: "Organisations buying PRL.gg through a formal purchasing process, and suppliers selling to PRL.gg.",
    intent: "navigational",
    capabilities: ["plans", "support"],
    sections: [
      {
        heading: "Two Directions Of Purchasing",
        body: [
          "Procurement can mean PRL.gg buying from suppliers, or your organisation buying PRL.gg. The reserved address was intended for the first: purchase requests and supplier transactions. Because many enterprise buyers search for a procurement contact, this page covers both directions briefly.",
        ],
      },
      {
        heading: "Nothing Is Live Here",
        body: [
          "No procurement portal, purchase order system, supplier onboarding flow or published procurement policy sits behind this address. PRL.gg has not published security questionnaires, contract templates or purchasing terms for buyers here either, and this page does not suggest otherwise.",
        ],
      },
      {
        heading: "If Your Organisation Is Buying PRL.gg",
        body: [
          "Start by talking to the team. Booking a call through the main site lets you explain your purchasing requirements, the paperwork your process needs and who will sign off. Once a workspace exists, its subscription plan is managed in the app, and invoice details can carry your website and company registration number.",
        ],
      },
      {
        heading: "If You Supply PRL.gg",
        body: [
          "Suppliers should begin with the Vendors pages, which set out how to introduce a business to PRL.gg. The vendor and procurement portals are reserved as a pair and neither is live. This page is not indexed until a procurement process is published.",
        ],
      },
      {
        heading: "Preparing For A Purchasing Conversation",
        body: [
          "Formal purchasing goes more smoothly when the essentials are gathered before the first call. It helps to know which teams will use PRL.gg, roughly how many people need access and in which roles, who will own the workspace, and which approvals your organisation requires before a subscription begins. Bring any internal checklist your procurement team uses, so the questions can be worked through together rather than by correspondence.",
          "On the PRL.gg side, the facts that are published are those on this site: how plans are changed and cancelled in the app, which invoice details can be recorded, and how roles and access work in a workspace. Anything beyond that, including commercial terms, is a matter for the conversation itself, and this page does not anticipate the answers.",
        ],
      },
      {
        heading: "Buying PRL.gg, Step By Step",
        body: [
          "For organisations with a formal process, this sequence fits what is available today.",
        ],
        steps: [
          { title: "Gather Requirements", body: "Note the teams, access needs and approvals your organisation expects." },
          { title: "Book A Call", body: "Talk the requirements through with the team from the main site." },
          { title: "Create The Workspace", body: "Sign up at https://prl.gg/signup and set up the workspace with its country." },
          { title: "Record Invoice Details", body: "Add the details your finance team needs, including the optional registration number." },
          { title: "Invite Colleagues", body: "Add people with roles that decide who can create, edit, disable or view links." },
        ],
      },
      {
        heading: "What Purchasing Teams Usually Check",
        body: [
          "When assessing any software subscription, procurement teams tend to look at the same areas: who owns the account and its data, how access is controlled and removed, how the subscription can be changed or ended, and what appears on invoices. Having answers ready shortens approval considerably.",
          "For PRL.gg, the published answers cover access, plan changes, cancellation and invoice fields. Everything else, including commercial terms and any documentation your process requires, should be raised directly with the team.",
        ],
      },
      {
        heading: "Questions To Ask PRL.gg",
        body: [
          "Because PRL.gg publishes few commercial details, a purchasing conversation should cover the points your approval process depends on. Writing them down in advance keeps the call focused and makes it easy to share the answers internally afterwards.",
        ],
        bullets: [
          "Which plans suit the number of people and teams you expect.",
          "Which payment methods are accepted and how invoices are issued.",
          "Which documents the team can provide for your supplier checks.",
          "How ownership of the workspace is handed over if the responsible person changes.",
          "What happens to links and records if the subscription ends.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can I Submit A Purchase Order Through procurement.prl.gg?",
        a: "No. There is no procurement portal; talk to the team by booking a call.",
      },
      {
        q: "Does PRL.gg Publish Procurement Documents?",
        a: "Not on this address. Ask the team about what your purchasing process requires.",
      },
      {
        q: "I Am A Supplier. Where Do I Start?",
        a: "With the Vendors pages on the main site.",
      },
      {
        q: "Can Invoices Show Our Company Registration Number?",
        a: "Yes. Invoice details in the app include optional fields for a website and a company registration number, which many purchasing teams need on their records.",
      },
      {
        q: "Who Should Own The Workspace After Purchase?",
        a: "Usually the person responsible for the subscription day to day. Plans are changed inside the workspace, and roles decide who can create, edit, disable or view links.",
      },
      {
        q: "Are Prices Or Contract Terms Published For Buyers?",
        a: "No. PRL.gg does not publish prices, plan names, payment methods or contract terms. Raise them with the team when you book a call.",
      },
      {
        q: "Can Access Be Removed Quickly When Someone Leaves?",
        a: "Owners and admins can see the devices a member is signed in on and sign them out, which is the quickest response when a colleague leaves or a laptop is lost.",
      },
    ],
    related: ["contact/sales", "pricing", "vendors", "ecosystem/vendors", "ecosystem/billing"],
    status: "needs-client-input",
    indexable: false,
  },
];

export default pages;
