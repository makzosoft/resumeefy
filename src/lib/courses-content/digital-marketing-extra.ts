import type { Lesson, LessonCheck, Loc, Slide, Visual } from "./types";

// The rest of Digital Marketing Mastery, written directly in the slide format.
const c = (question: string, options: string[], correct: number, explain: string): LessonCheck => ({ question, options, correct, explain });
const hook = (title: Loc, sub?: Loc): Slide => ({ kind: "hook", title, sub });
const pts = (title: Loc, points: Loc[]): Slide => ({ kind: "points", title, points });
const tryIt = (title: Loc, task: Loc, minutes: number): Slide => ({ kind: "try", title, task, minutes });
const take = (line: Loc): Slide => ({ kind: "takeaway", line });
const idea = (title: Loc, visual: Visual, caption?: Loc): Slide => ({ kind: "idea", title, visual, caption });
const ex = (title: Loc, visual: Visual, caption?: Loc): Slide => ({ kind: "example", title, visual, caption });
const ba = (title: Loc, before: Loc, after: Loc, labels: [string, string]): Slide => ex(title, { type: "beforeAfter", before, after, labels });

const L = (id: string, title: string, module: string, slides: Slide[], checks: LessonCheck[]): Lesson => {
  const first = checks[0];
  return {
    id, title, minutes: 6, module, slides, checks,
    quiz: { question: String(first.question), options: first.options.map(String), correct: first.correct, explain: String(first.explain) },
  };
};

const M2 = "Module 2: Goals and measurement";
const M3 = "Module 3: Content and social";
const M4 = "Module 4: Search and your website";
const M5 = "Module 5: Email and messaging";
const M6 = "Module 6: Ads on a small budget";
const M7 = "Module 7: Put it together";

export const DIGITAL_MARKETING_EXTRA: Lesson[] = [
  L("set-one-goal", "Set one goal", M2, [
    hook("One goal beats five."),
    idea("Vague versus specific", { type: "compare", items: [{ title: "Vague", tone: "warn", points: ["Get more customers", "Be more visible"] }, { title: "Specific", tone: "good", points: ["20 new enquiries a month", "From Instagram, by the end of June"] }] }),
    pts("A useful goal is", ["Measurable: you can count it", "Time bound: it has a date", "Tied to the business: enquiries, sign ups or sales"]),
    ba("Make it countable", "Grow our following", "Get 30 email sign ups from our page this month", ["Unclear", "Countable"]),
    tryIt("Write your goal", "Write one goal with a number, a channel and a date.", 3),
    take("Pick one goal. Everything else serves it."),
  ], [
    c("What makes a goal useful for marketing?", ["It is measurable and time bound", "It is ambitious and vague", "It has many parts"], 0, "You can only steer what you can measure."),
    c("Why pick one main goal?", ["Focus lets a small team do it well", "It is simpler to say", "Tools require it"], 0, "Spread thin, nothing moves."),
    c("Which is a better goal?", ["Get more visibility", "Get 20 enquiries from Instagram by June", "Be everywhere"], 1, "It has a number, a channel and a date."),
  ]),
  L("metrics-that-matter", "Metrics that matter", M2, [
    hook("Likes are not money.", "Measure what leads to action."),
    idea("Vanity versus useful", { type: "compare", items: [{ title: "Vanity metrics", tone: "warn", points: ["Followers", "Likes", "Impressions on their own"] }, { title: "Useful metrics", tone: "good", points: ["Enquiries", "Sign ups", "Sales", "Cost per sale"] }] }),
    pts("Keep it small", ["Choose three metrics you check every week", "Measure the same way each time", "Look for direction, not perfection"]),
    ex("A simple weekly tracker", { type: "sheet", columns: ["Week", "Enquiries", "Sales", { ng: "Spend (₦)", gl: "Spend ($)" }], rows: [["1", "6", "1", { ng: "15,000", gl: "40" }], ["2", "9", "2", { ng: "15,000", gl: "40" }], ["3", "12", "3", { ng: "18,000", gl: "45" }]], highlight: [[2, 2]] }),
    tryIt("Choose your three", "Pick three metrics that connect to your goal. Write where you will find each number.", 3),
    take("Measure actions. Not applause."),
  ], [
    c("Why are follower counts weak metrics on their own?", ["They do not show whether people act", "They are hard to see", "They change daily"], 0, "Attention is not the same as action."),
    c("How many core metrics should a small team track?", ["About three", "Thirty", "None"], 0, "A few numbers you really use beat a dashboard nobody reads."),
    c("Which metric is closest to results?", ["Enquiries", "Likes", "Page views only"], 0, "Enquiries connect to revenue."),
  ]),
  L("simple-tracking-setup", "A simple tracking setup", M2, [
    hook("If you cannot see where they came from, you are guessing."),
    idea("Tag it, track it, review it", { type: "flow", steps: ["Tag every link you share", "Free analytics records the visit", "A simple sheet collects the numbers", "You review weekly"] }),
    pts("Three free parts", ["Free web analytics on your site", "Tagged links (UTM tags) that say where a click came from", "One sheet where you log the week's numbers"]),
    ba("Tag your links", "yoursite.com", "yoursite.com/?utm_source=instagram&utm_campaign=june", ["Source unknown", "Source recorded"]),
    tryIt("Set up one tagged link", "Create one tagged link for a channel you use and check it shows up in your analytics.", 6),
    take("Tag every link. Review every week."),
  ], [
    c("What does a UTM tag do?", ["Tells your analytics where a click came from", "Speeds up a page", "Hides a link"], 0, "It records the source and campaign."),
    c("How often should a small team review its numbers?", ["Weekly", "Never", "Once a year"], 0, "Regular review turns data into decisions."),
    c("Why use one simple sheet?", ["It keeps the numbers together and easy to compare", "It looks professional", "Tools require it"], 0, "Simple and used beats perfect and ignored."),
  ]),
  L("content-that-earns-attention", "Content that earns attention", M3, [
    hook("People follow help, not adverts."),
    idea("A post that works", { type: "flow", steps: ["A hook that names a problem", "One useful idea", "A light next step"] }),
    pts("Three kinds of content to rotate", ["Teach: a tip or how to", "Show: behind the scenes or a result", "Prove: a customer story or before and after"]),
    ba("Lead with value", "Buy our new product today!", "3 mistakes to avoid when choosing a blender (and what to buy instead)", ["An advert", "Worth stopping for"]),
    tryIt("Draft three posts", "Write one teach, one show and one prove idea for your business.", 5),
    take("Help first. Ask second."),
  ], [
    c("What tends to earn attention on social media?", ["Content that helps or shows something real", "Pure adverts", "Long introductions"], 0, "Useful content gets saved and shared."),
    c("How many ideas should one post carry?", ["One", "Five", "As many as fit"], 0, "One clear idea lands better."),
    c("What is a good mix of content?", ["Teach, show and prove", "Only promotions", "Only memes"], 0, "Variety builds trust."),
  ]),
  L("choosing-one-or-two-platforms", "Choosing one or two platforms", M3, [
    hook("Be great on one platform before you try five."),
    idea("Pick by audience and by stamina", { type: "compare", items: [{ title: "Where is your audience?", tone: "ok", points: [{ ng: "Instagram, TikTok, WhatsApp status and LinkedIn are common choices", gl: "Instagram, TikTok, LinkedIn and YouTube are common choices" }, "Go where they already spend time"] }, { title: "What can you keep up?", tone: "ok", points: ["A plan you can sustain beats a big plan", "Consistency wins"] }] }),
    pts("Decide with three questions", ["Do my customers use it?", "Does my kind of content fit it?", "Can I post there every week for three months?"]),
    ex("Your shortlist", { type: "checklist", items: ["Name two platforms", "Note your audience on each", "Pick one to start with", "Review after three months"] }),
    tryIt("Choose your first platform", "Write the one platform you will start with and why.", 3),
    take("Fewer platforms. Better work."),
  ], [
    c("Why start with one or two platforms?", ["Doing fewer things well beats doing many badly", "Platforms limit you", "It is cheaper"], 0, "Consistency and quality matter most."),
    c("What should drive your platform choice first?", ["Where your audience already spends time", "What is trending", "Your personal favourite"], 0, "Reach people where they are."),
    c("How long should you stay on a platform before judging it?", ["A few months", "A week", "A day"], 0, "Give it time to show results."),
  ]),
  L("a-content-calendar-you-can-keep", "A content calendar you can keep", M3, [
    hook("A plan turns a busy week into a posted week."),
    idea("A simple content board", { type: "board", columns: [{ title: "Ideas", cards: ["Customer story", "Myth busting"] }, { title: "Drafted", cards: ["Tips post"] }, { title: "Scheduled", cards: ["Behind the scenes"] }, { title: "Posted", cards: ["Launch news"] }] }),
    pts("Make it easy to keep up", ["Batch: create a week of content in one sitting", "Repurpose: turn one idea into three formats", "Leave space for timely posts"]),
    ex("A week at a glance", { type: "sheet", columns: ["Day", "Idea", "Format", "Status"], rows: [["Mon", "Customer story", "Photo", "Posted"], ["Wed", "3 tips", "Video", "Scheduled"], ["Fri", "Behind the scenes", "Story", "Idea"]], highlight: [[1, 3]] }),
    tryIt("Plan next week", "Write three post ideas for next week with a day and a format for each.", 5),
    take("Batch it. Repurpose it. Keep it small."),
  ], [
    c("Why batch your content creation?", ["You work in one focused block instead of daily scrambles", "It is required", "Platforms reward it"], 0, "Batching saves time and protects consistency."),
    c("What is repurposing?", ["Turning one idea into several formats", "Reposting the same image", "Deleting old posts"], 0, "One idea can become a post, a video and an email."),
    c("Why leave room in the calendar?", ["For timely or unplanned posts", "To skip weeks", "To save money"], 0, "Flexibility keeps content relevant."),
  ]),
  L("short-video-basics", "Short video basics", M3, [
    hook("You have three seconds."),
    idea("A short video that works", { type: "flow", steps: ["A hook in the first 3 seconds", "One clear point", "A simple call to action"] }),
    pts("Make it watchable on a phone", ["Film vertically", "Add captions because many watch on mute", "Use natural light and keep audio clear"]),
    ba("The opening line", "Hi guys, so today I want to talk about a few things...", "Stop wasting money on ads. Do this first.", ["Slow start", "Straight to it"]),
    tryIt("Film one 20 second video", "Film a 20 second video with a hook, one point and a call to action. Do not edit perfectly.", 10),
    take("Hook fast. One point. Captions on."),
  ], [
    c("Why is the first few seconds of a short video so important?", ["Viewers decide very quickly whether to keep watching", "Platforms require it", "It sets the length"], 0, "Lose them early and the rest is unseen."),
    c("Why add captions?", ["Many people watch without sound", "It is a rule", "It makes the file smaller"], 0, "Captions keep the message working on mute."),
    c("How many points should a short video make?", ["One", "Five", "As many as possible"], 0, "Short videos reward a single clear idea."),
  ]),
  L("how-people-search", "How people search", M4, [
    hook("Search is people asking questions."),
    idea("From problem to page", { type: "flow", steps: ["A person has a problem", "They type a question", "They find a page that answers it", "They trust you"] }),
    pts("Write for the question", ["Use the words your customers actually type", "One page answers one question clearly", "Match what the person wants: to learn or to buy"]),
    ex("Two kinds of search", { type: "compare", items: [{ title: "Learning", tone: "ok", points: ["How to choose a laptop for design", "Answer with a helpful guide"] }, { title: "Buying", tone: "good", points: ["Laptop repair near me", "Answer with a clear offer and contact"] }] }),
    tryIt("List five questions", "Write five questions your customers type into Google before they buy from someone like you.", 5),
    take("Answer the question they actually ask."),
  ], [
    c("What should a page be written around to do well in search?", ["The question the person is asking", "Hidden keywords", "Long paragraphs"], 0, "Clear answers to real questions earn trust and rankings."),
    c("Why think about what the searcher wants?", ["Different searches need different pages", "All searches are the same", "It does not matter"], 0, "Learning and buying need different answers."),
    c("Where do good page topics come from?", ["The words customers actually use", "Your internal jargon", "Guessing"], 0, "Listen to customers."),
  ]),
  L("google-business-profile-and-local-search", "Google Business Profile and local search", M4, [
    hook("Many customers find you on a map, not on a website."),
    idea("Fill it in completely", { type: "checklist", items: ["Correct name, address and phone", "Opening hours kept up to date", "Clear photos of your place and work", "Reviews from real customers"] }),
    pts("Make it work for you", ["Keep every detail accurate and the same everywhere", "Ask happy customers for reviews", "Reply to every review, good or bad"]),
    ba("Reply to a review", "(no reply)", "Thank you, Ada. We are glad the repair worked. See you next time.", ["Ignored", "Noticed"]),
    tryIt("Audit your profile", "Check your business listing for wrong hours, missing photos or unanswered reviews and fix one.", 5),
    take("Accurate, complete and responsive wins local search."),
  ], [
    c("Why keep your business details consistent everywhere?", ["Inconsistent details confuse customers and search engines", "It looks neat", "It is required"], 0, "Consistency builds trust and visibility."),
    c("How should you handle a negative review?", ["Reply calmly and helpfully", "Ignore it", "Argue"], 0, "Your reply is read by future customers."),
    c("Which helps local visibility most?", ["A complete, accurate profile with recent reviews", "A longer website", "More hashtags"], 0, "Completeness and reviews drive local results."),
  ]),
  L("a-landing-page-that-converts", "A landing page that converts", M4, [
    hook("A landing page has one job."),
    idea("Focused versus cluttered", { type: "compare", items: [{ title: "Cluttered", tone: "warn", points: ["Many links and offers", "No clear next step"] }, { title: "Focused", tone: "good", points: ["One promise", "One button"] }] }),
    pts("What a good page includes", ["A headline that matches the ad or post that brought them", "Proof: a result, a review or a number", "One clear call to action, repeated"]),
    ex("Page anatomy", { type: "checklist", items: ["Headline that states the benefit", "Two or three proof points", "One button: Get a quote", "Loads fast on a phone"] }),
    tryIt("Rewrite one headline", "Rewrite your page headline so it states the benefit, not the business name.", 4),
    take("One page, one promise, one action."),
  ], [
    c("Why should the page headline match the ad or post that sent the visitor?", ["Visitors expect the same promise and leave if it differs", "It is shorter", "Search engines require it"], 0, "A mismatch feels like a bait and switch."),
    c("How many calls to action should a landing page push?", ["One main action", "Five", "None"], 0, "Focus raises the chance people act."),
    c("Why does mobile speed matter?", ["Most visitors are on phones and leave slow pages", "It is fashionable", "It changes the design"], 0, "Slow pages lose people."),
  ]),
  L("building-an-email-list", "Building an email list", M5, [
    hook("An email list is an audience you own."),
    idea("From offer to inbox", { type: "flow", steps: ["A useful free offer", "A simple sign up form", "A welcome email that delivers it"] }),
    pts("Earn the sign up", ["Offer something people value: a checklist, template or guide", "Ask only for what you need, usually just an email", "Get clear consent and make unsubscribing easy"]),
    ba("Give a reason to join", "Subscribe to our newsletter", "Get the one page CV checklist in your inbox", ["No reason", "A reason"]),
    tryIt("Write your offer", "Write one free offer your customers would value and the line that promotes it.", 4),
    take("Give something useful to earn the address."),
  ], [
    c("Why is an email list valuable compared with a social following?", ["You own it and do not depend on an algorithm", "It is bigger", "It is free forever"], 0, "Platforms can change reach overnight."),
    c("What converts visitors into subscribers best?", ["A specific, valuable offer", "A generic newsletter promise", "A pop up every second"], 0, "People join for a clear benefit."),
    c("What must you get from subscribers?", ["Clear consent", "Their phone number", "A payment"], 0, "Consent protects them and you."),
  ]),
  L("email-that-gets-opened", "Email that gets opened", M5, [
    hook("Your subject line is the whole first impression."),
    idea("Clear beats clever", { type: "beforeAfter", before: "June newsletter", after: "3 quick fixes for your CV before you apply", labels: ["Vague", "Clear"] }),
    pts("Good habits", ["One purpose and one call to action per email", "Short paragraphs and plain words", "Send on a steady rhythm your readers can expect"]),
    ex("Test one thing at a time", { type: "checklist", items: ["Two subject lines to small groups", "Keep the winner", "Change one thing next time"] }),
    tryIt("Write three subject lines", "Write three subject lines for one email and pick the clearest.", 3),
    take("One email, one purpose, one clear subject."),
  ], [
    c("What makes a subject line work?", ["It clearly promises something useful", "It is mysterious", "It is very long"], 0, "Clear beats clever."),
    c("How many purposes should one email have?", ["One", "Three", "As many as fit"], 0, "Focus raises the chance of action."),
    c("How should you test emails?", ["Change one thing at a time", "Change everything", "Never test"], 0, "You can only learn from one change at a time."),
  ]),
  L("whatsapp-business-as-a-channel", "WhatsApp Business as a channel", M5, [
    hook({ ng: "In Nigeria, WhatsApp is where many sales happen.", gl: "In many markets, messaging is where sales happen." }),
    idea("Set it up properly", { type: "checklist", items: ["A business profile with hours and address", "A catalog of your products or services", "Quick replies for common questions", "Labels to track where each customer is"] }),
    pts("Use it well", ["Only message people who opted in", "Reply fast and sound like a person", "Broadcast only when it is genuinely useful"]),
    ex("A quick reply that helps", { type: "chat", messages: [{ from: "them", text: "How much is the small package?" }, { from: "you", text: "Hi Ada, the small package is in the catalog with today's price and delivery. Want me to reserve one?", tone: "good" }] }),
    tryIt("Write three quick replies", "Write quick replies for the three questions customers ask you most.", 5),
    take("Opt in. Reply fast. Stay human."),
  ], [
    c("Why is consent important for broadcast messages?", ["Unwanted messages annoy people and can get you blocked", "It is slower", "It is free"], 0, "Respect builds a channel people want to stay in."),
    c("What do quick replies do?", ["Answer common questions fast and consistently", "Replace all conversation", "Hide your number"], 0, "Speed wins sales in chat."),
    c("What is a catalog for?", ["Showing products or services inside the chat", "Storing photos", "Printing"], 0, "It saves repeated explaining."),
  ]),
  L("when-to-pay-for-ads", "When to pay for ads", M6, [
    hook("Ads amplify. They do not fix."),
    idea("Ready or not", { type: "compare", items: [{ title: "Ready to advertise", tone: "good", points: ["Your offer already sells a little", "You can track results", "You know profit per sale"] }, { title: "Not yet", tone: "warn", points: ["Nobody buys organically", "No clear page or offer", "No way to measure"] }] }),
    pts("Before you spend", ["Prove the offer works organically first", "Know how much profit one sale leaves", "Have a page that turns visitors into enquiries"]),
    ba("Know your numbers", "Let us boost a post and see", "One sale leaves about 30% profit, so one enquiry can cost at most a few dollars", ["Guessing", "Planning"]),
    tryIt("Work out your ceiling", "Estimate the profit from one sale and the most you could spend to win one customer.", 5),
    take("Fix the offer first. Then add fuel."),
  ], [
    c("Why should an offer be proven before paying for ads?", ["Ads amplify what works and waste money on what does not", "Ads are slow", "Platforms require it"], 0, "Money cannot fix a weak offer."),
    c("What number helps you set an ad budget?", ["Profit per sale", "Follower count", "Impressions"], 0, "It caps what you can afford per customer."),
    c("What should exist before you run ads?", ["A page and a way to measure results", "A big logo", "A large team"], 0, "You need somewhere to send people and a way to learn."),
  ]),
  L("meta-ads-basics", "Meta ads basics", M6, [
    hook("Three layers. Keep each one simple."),
    idea("How an ad account is organised", { type: "roadmap", stops: [{ label: "Campaign", sub: "Your one goal" }, { label: "Ad set", sub: "Audience, budget and schedule" }, { label: "Ad", sub: "The picture or video and the words" }] }),
    pts("Starting rules", ["Choose one objective that matches your goal", "Start with one audience you understand", "Let a clear, useful creative do the work"]),
    ex("A first set of choices", { type: "checklist", items: ["Objective: enquiries or messages", "One audience", "One or two ads", "A clear link or chat button"] }),
    tryIt("Sketch your first campaign", "Write your objective, your audience in one line and the message of your ad.", 6),
    take("One goal, one audience, clear creative."),
  ], [
    c("Why choose a single objective for a campaign?", ["The system optimises toward what you ask for", "It is required", "It costs less"], 0, "Mixed goals blur results."),
    c("What is an ad set?", ["The audience, budget and schedule", "The picture", "The bill"], 0, "It sits between campaign and ad."),
    c("What usually matters most for results?", ["A clear offer and creative", "Tiny audience tweaks", "More buttons"], 0, "Creative and offer drive response."),
  ]),
  L("budgets-and-testing", "Budgets and testing", M6, [
    hook("Small budgets need patient testing."),
    idea("A test you can afford", { type: "flow", steps: [{ ng: "Start with about ₦3,000 a day for a week", gl: "Start with about $5 a day for a week" }, "Change one thing", "Keep the winner", "Repeat"] }, "Illustrative amounts. Use what you can afford to lose."),
    pts("Rules for learning", ["Change one variable at a time", "Give each test enough time to gather data", "Set a stop rule before you start"]),
    ba("One change at a time", "New picture, new words and new audience all at once", "Same audience and words, only the picture changes", ["Learn nothing", "Learn something"]),
    tryIt("Write a stop rule", "Write the rule: if it costs this much with no enquiry, I stop.", 3),
    take("One change. Enough time. A stop rule."),
  ], [
    c("Why change only one thing in a test?", ["Otherwise you cannot tell what caused the result", "It is cheaper", "Platforms require it"], 0, "Single variable tests teach you something."),
    c("Why write a stop rule first?", ["It stops you throwing good money after bad", "It is polite", "It is a law"], 0, "Rules beat emotions when money is on the line."),
    c("How much should you risk on a first test?", ["Only what you can afford to lose", "Everything", "Nothing"], 0, "Small and patient wins."),
  ]),
  L("reading-results-and-cutting-waste", "Reading results and cutting waste", M6, [
    hook("Judge ads by cost per result."),
    idea("A results table", { type: "sheet", columns: ["Ad", { ng: "Spend (₦)", gl: "Spend ($)" }, "Enquiries", "Cost each"], rows: [["Video A", { ng: "12,000", gl: "30" }, "8", { ng: "1,500", gl: "3.75" }], ["Photo B", { ng: "12,000", gl: "30" }, "2", { ng: "6,000", gl: "15" }], ["Video C", { ng: "12,000", gl: "30" }, "6", { ng: "2,000", gl: "5" }]], highlight: [[1, 3]] }),
    pts("Decide calmly", ["Compare cost per enquiry, not impressions", "Stop the clear losers", "Scale winners slowly so they keep working"]),
    ba("What to look at", "This ad got 50,000 views!", "This ad cost 1,500 per enquiry. The other cost 6,000.", ["Vanity", "Decision"]),
    tryIt("Read a table", "Look at any ad results you have. Mark which one to stop and which to keep.", 4),
    take("Cut the losers. Grow the winners gently."),
  ], [
    c("Which metric best decides whether an ad works for a small business?", ["Cost per enquiry or sale", "Views", "Likes"], 0, "Results per spend is what pays."),
    c("How should you scale a winning ad?", ["Gradually", "Triple the budget at once", "Never"], 0, "Big jumps can disrupt performance."),
    c("What do you do with clear losers?", ["Stop them", "Keep them running", "Double them"], 0, "Cut waste quickly."),
  ]),
  L("partnerships-and-referrals", "Partnerships and referrals", M7, [
    hook("Borrow someone else's audience."),
    idea("A simple partnership", { type: "flow", steps: ["Find a business with the same customers", "Propose a fair swap", "Make it easy to share", "Track what comes back"] }),
    pts("Make referrals easy", ["Offer a small reward for both sides", "Give a link or code so results are trackable", "Thank people publicly"]),
    ex("An outreach message", { type: "chat", messages: [{ from: "you", text: "Hi Tola, we both serve new graduates. Would you like to swap a shout out this month? I can send the post and a link to track it.", tone: "good" }] }),
    tryIt("List three partners", "List three businesses that serve your customers but do not compete with you.", 4),
    take("Partner where your customers already are."),
  ], [
    c("What makes a good partner?", ["Serves the same customers without competing", "Is much bigger than you", "Sells the same thing"], 0, "Shared audience, different offer."),
    c("Why give a trackable link or code?", ["You can see what the partnership produced", "It looks nice", "It is required"], 0, "Tracking tells you whether to repeat it."),
    c("What should a partnership offer?", ["Fair value to both sides", "Only benefit to you", "Nothing"], 0, "Fairness keeps partners."),
  ]),
  L("a-five-hour-weekly-routine", "A five hour weekly routine", M7, [
    hook("Five focused hours beat twenty scattered ones."),
    idea("A week that fits", { type: "sheet", columns: ["Day", "Task", "Time"], rows: [["Mon", "Plan and check numbers", "30 min"], ["Tue", "Create content", "90 min"], ["Wed", "Publish and reply", "60 min"], ["Thu", "Email or messages", "60 min"], ["Fri", "Review and improve", "60 min"]] }, "Total: five hours."),
    pts("Make it stick", ["Put it in your calendar", "Protect it like a client meeting", "Adjust after a month, not each week"]),
    ex("Weekly review questions", { type: "checklist", items: ["What did we try?", "What worked?", "What will we change next week?"] }),
    tryIt("Schedule it", "Block five hours in your calendar this week using the layout above.", 3),
    take("A small routine, done weekly, compounds."),
  ], [
    c("Why is a fixed weekly routine better than bursts of activity?", ["Consistency compounds over time", "It is cheaper", "It is required"], 0, "Regular effort beats occasional sprints."),
    c("When should you review and adjust?", ["After a month of data", "Every hour", "Never"], 0, "Give changes time to show up."),
    c("How should you treat your marketing hours?", ["Like a client meeting", "As optional", "As leftovers"], 0, "Protected time gets done."),
  ]),
  L("learning-from-real-results", "Learning from real results", M7, [
    hook("Two months. Same business. Different habits."),
    idea("Scattered versus focused", { type: "compare", items: [{ title: "Scattered month", tone: "warn", points: ["Five platforms, no goal", "Posted when inspired", "No review"] }, { title: "Focused month", tone: "good", points: ["One goal, one platform", "A weekly routine", "A weekly review"] }] }),
    pts("What to take from any campaign", ["Write down what you expected", "Compare with what happened", "Keep one lesson and one change"]),
    ex("A tiny case study", { type: "beforeAfter", before: "Posted daily, 1 enquiry a month", after: "Posted 3 times a week with a clear offer, 9 enquiries", labels: ["Month one", "Month two"] }, "Illustrative example."),
    tryIt("Write your lesson", "Think of your last marketing effort. Write one lesson and one change.", 3),
    take("Learning beats luck. Write it down."),
  ], [
    c("What is the value of writing down what you expected before a campaign?", ["You can compare it with reality and learn", "It looks organised", "It is required"], 0, "Expectations make results informative."),
    c("What usually separates a strong month from a weak one?", ["Focus and a routine", "Luck", "Budget only"], 0, "Focus and review drive improvement."),
    c("After a campaign you should keep...", ["One lesson and one change", "Everything", "Nothing"], 0, "Small, clear takeaways stick."),
  ]),
  L("capstone-your-thirty-day-plan", "Capstone: your 30 day plan", M7, [
    hook("Put it all on one page."),
    idea("What your plan includes", { type: "checklist", items: ["One goal with a number and a date", "Your audience in one line", "One or two channels", "Your weekly five hour routine", "Three metrics and a weekly review"] }),
    pts("Make it realistic", ["Keep it to one page", "Plan only what you can do in 30 days", "Decide what you will not do"]),
    ex("Week by week", { type: "roadmap", stops: [{ label: "Week 1", sub: "Set up tracking and the page" }, { label: "Week 2", sub: "Create and publish consistently" }, { label: "Week 3", sub: "Add email or messages" }, { label: "Week 4", sub: "Review, cut waste, plan next month" }] }),
    tryIt("Write the plan", "Write your one page 30 day marketing plan using the checklist above.", 15),
    take("A small plan you finish beats a big plan you abandon."),
  ], [
    c("What should a good 30 day plan start with?", ["One measurable goal", "A list of every tool", "A big budget"], 0, "Everything else serves the goal."),
    c("How long should the plan be?", ["One page", "Ten pages", "No plan"], 0, "Short plans get used."),
    c("Why decide what you will not do?", ["It protects your focus", "It is fashionable", "It saves money only"], 0, "Saying no creates room for the few things that matter."),
  ]),
];
