import type { Lesson, LessonCheck, Loc, Slide, Visual } from "./types";

type Extra = Pick<Lesson, "module" | "slides" | "checks">;
const c = (question: string, options: string[], correct: number, explain: string): LessonCheck => ({ question, options, correct, explain });
const hook = (title: Loc, sub?: Loc): Slide => ({ kind: "hook", title, sub });
const pts = (title: Loc, points: Loc[]): Slide => ({ kind: "points", title, points });
const tryIt = (title: Loc, task: Loc, minutes: number): Slide => ({ kind: "try", title, task, minutes });
const take = (line: Loc): Slide => ({ kind: "takeaway", line });
const idea = (title: Loc, visual: Visual, caption?: Loc): Slide => ({ kind: "idea", title, visual, caption });
const ex = (title: Loc, visual: Visual, caption?: Loc): Slide => ({ kind: "example", title, visual, caption });
const ba = (title: Loc, before: Loc, after: Loc, labels: [string, string]): Slide => ex(title, { type: "beforeAfter", before, after, labels });

const M = ["Module 2: Build the resume", "Module 3: Polish", "Module 4: Tailor", "Module 5: Beyond the resume", "Module 6: Find the jobs", "Module 7: Close the loop"];
type Row = [string, number, Slide[], LessonCheck[]];

const ROWS: Row[] = [
  ["psychology-of-hiring", 0, [
    hook("Hiring is stressful for them too.", "A bad hire is expensive. So safe wins."),
    idea("The reader is risk averse", { type: "compare", items: [{ title: "What we imagine", tone: "warn", points: ["A calm, detached judge", "Picks the best on paper"] }, { title: "What it really is", tone: "good", points: ["Worried about a costly mistake", "Drawn to candidates who feel safe and predictable"] }] }),
    pts("Mental shortcuts are normal", ["A strong early impression colors how the rest is read", "That is the halo effect", "It is not laziness. It is how busy people decide."]),
    ba("Order matters", "Your strongest proof buried on page two", "Your strongest proof in the top third of page one", ["Easy to miss", "Sets the tone"]),
    tryIt("Move your best proof up", "Find the single strongest line on your resume. Move it to the top third of page one.", 3),
    take("Make the safe choice obvious, early."),
  ], [
    c("Why does the halo effect matter for how you order information on your resume?", ["A strong early impression can color how the rest of the resume is read", "Readers read every line equally", "Order has no effect"], 0, "Put your best material first."),
    c("What is the reader of a resume often worried about?", ["Making a costly hiring mistake", "Finding the cheapest candidate", "Meeting a quota"], 0, "A bad hire is expensive and reflects on the person who backed them."),
    c("Mental shortcuts in hiring are best understood as...", ["Normal ways busy people decide", "Laziness only", "Illegal"], 0, "Work with them, not against them."),
  ]],
  ["contact-info-and-summary", 0, [
    hook("Your first lines do the most work."),
    idea("Headline versus summary", { type: "compare", items: [{ title: "Headline", tone: "ok", points: ["One line: who you are", "For example: Operations analyst, supply chain"] }, { title: "Summary", tone: "ok", points: ["A few lines that elaborate", "Backed by real proof"] }] }),
    pts("The contact block", ["Name, phone, professional email, city and one profile link", "Conventions vary by country, so check local norms", "A summary is optional. Skip it if it would be generic."]),
    ba("Earn the space", "Hard working professional seeking new opportunities", "Operations analyst who cut order errors by 30% across three warehouses", ["Generic", "Specific"]),
    tryIt("Write your headline", "Write one line that says who you are in the role you want.", 3),
    take("A headline says who. A summary proves it. Skip it if generic."),
  ], [
    c("What is the key difference between a resume headline and a professional summary?", ["A headline is a one line statement of who you are; a summary elaborates on it", "They are the same", "A summary is shorter"], 0, "The headline names, the summary supports."),
    c("When should you skip the summary entirely?", ["When it would be generic and add nothing", "Always", "Never"], 0, "Space is precious."),
    c("What belongs in a contact block?", ["Name, phone, professional email, city, a profile link", "Your full address and age", "Only your name"], 0, "Keep it professional and brief."),
  ]],
  ["structuring-experience", 0, [
    hook("One job entry. A clear structure."),
    idea("The anatomy of an entry", { type: "checklist", items: ["Job title", "Company and location", "Dates", "A few strong bullets"] }),
    pts("How much space each role gets", ["Your most recent or most relevant role gets more bullets", "Older roles get fewer", "Several roles at one company sit under one company heading"]),
    ex("Weighted by relevance", { type: "compare", items: [{ title: "Recent, relevant role", tone: "good", points: ["More bullets", "The strongest proof"] }, { title: "Older role", tone: "ok", points: ["Fewer bullets", "Just the highlights"] }] }),
    tryIt("Re-weight your page", "Count the bullets on each role. Move space toward your most relevant job.", 4),
    take("Give the most space to the most relevant role."),
  ], [
    c("Why should your most recent or most relevant role generally get more bullets?", ["It is weighted more heavily by the reader and gives more real estate for proof", "It is longer", "It is required"], 0, "Readers care most about recent, relevant work."),
    c("How should several roles at the same company be shown?", ["Under one company heading", "As separate companies", "Not at all"], 0, "It shows progression clearly."),
    c("Within a role, which bullets go first?", ["The strongest ones", "The oldest ones", "The shortest ones"], 0, "Lead with your best proof."),
  ]],
  ["bullets", 0, [
    hook("A duty says what you were given. An accomplishment says what happened."),
    idea("From duty to impact", { type: "beforeAfter", before: "Responsible for stockroom inventory", after: "Cut monthly stock losses by 80% with a weekly count", labels: ["Duty", "Impact"] }),
    pts("The formula", ["Action: start with a strong verb", "What: what you did", "Result: what changed, with a number if you honestly can"]),
    ba("The so what test", "Helped with shipping", "Cut average shipment processing time from 40 minutes to 15 by reorganizing the packing bench", ["So what?", "Now it shows"]),
    tryIt("Rewrite three bullets", "Take your three weakest bullets and rewrite each as action, what, result.", 5),
    take("Show what changed, not what you were given."),
  ], [
    c("Which bullet best demonstrates impact rather than just duty?", ["Cut average shipment processing time from 40 minutes to 15 by reorganizing the packing bench", "Responsible for shipping", "Helped with shipping tasks"], 0, "It names the action, the change and the number."),
    c("What is the 'so what' test?", ["Asking what difference your work made", "Counting words", "Checking spelling"], 0, "If a bullet cannot answer so what, rewrite it."),
    c("Which verb opens the strongest bullet?", ["Helped", "Launched", "Was responsible for"], 1, "Strong verbs state ownership."),
  ]],
  ["quantifying-your-work", 0, [
    hook("No clean number? There is almost always a number."),
    idea("Numbers beyond sales", { type: "checklist", title: "Look for", items: ["How many (volume)", "How often (frequency)", "How big (team, budget, regions)", "How fast (time saved)", "How accurate (errors reduced)"] }),
    pts("Estimate honestly", ["Give a defensible range from genuine recollection", "Scope and scale can stand in for outcome numbers", "Confident framing is fine. Invented numbers are not."]),
    ba("Add a number", "Handled customer calls", "Handled roughly 40 customer calls a day", ["No scale", "Scale shown"]),
    tryIt("Find the numbers", "Pick one role. Write the volume, frequency, size, speed or accuracy of your work.", 4),
    take("Estimate honestly. Never invent."),
  ], [
    c("Which is an honest way to quantify a role when you do not have exact figures?", ["Give a defensible range based on genuine recollection, like roughly 20 to 30 a week", "Make up a precise number", "Leave numbers out always"], 0, "An honest range beats a false precise figure."),
    c("Where can numbers come from if not sales?", ["Volume, frequency, size, speed, accuracy", "Nowhere", "Only revenue"], 0, "Most work has a measurable side."),
    c("The line between confident framing and dishonesty is...", ["Inventing facts or numbers", "Using strong verbs", "Choosing what to include"], 0, "Never fabricate."),
  ]],
  ["handling-employment-gaps", 0, [
    hook("Not every gap needs an explanation."),
    idea("When to address a gap", { type: "compare", items: [{ title: "Short gap", tone: "good", points: ["Usually no line needed", "Dates by year are fine"] }, { title: "A year or more", tone: "ok", points: ["A blank space invites questions", "One honest line answers it"] }] }),
    pts("Phrase it plainly", ["State what you did in simple words", "No apology, no long story", "For career changes, frame what transfers"]),
    ba("One honest line", "Unemployed, searching", "Career break: caring for family. Completed a data analytics course.", ["Leaves questions", "Answers them"]),
    tryIt("Write your line", "If you have a gap, write the one line that explains it plainly and positively.", 3),
    take("Short gaps need nothing. Long ones need one honest line."),
  ], [
    c("When is a gap in employment worth actively addressing with a line of text?", ["Roughly a year or more, where an unexplained blank invites questions", "Always", "Never"], 0, "Short gaps rarely need comment."),
    c("How should you phrase a longer gap?", ["Plainly, with no apology", "With a long story", "By hiding the dates"], 0, "Simple and honest works."),
    c("When changing careers, what should the page emphasize?", ["What transfers", "What you lack", "Your old title only"], 0, "Frame transferable value."),
  ]],
  ["education-section", 0, [
    hook("Education: short, accurate, in the right place."),
    idea("One education entry", { type: "checklist", items: ["Degree and subject", "School", "Graduation year (or expected)", "Honors only if strong"] }),
    pts("When extras help", ["GPA helps early on and fades about two to three years after graduating", "Add relevant coursework or projects when experience is thin", "Show certifications and in progress study honestly"]),
    ex("Early career versus later", { type: "compare", items: [{ title: "Recent graduate", tone: "good", points: ["Education near the top", "Coursework and projects add proof"] }, { title: "Experienced", tone: "ok", points: ["Education at the bottom", "A single line is enough"] }] }),
    tryIt("Trim your entry", "Reduce your education section to the essentials above.", 2),
    take("Keep it short and move it to match your experience."),
  ], [
    c("When does including your GPA generally stop being useful?", ["Roughly two to three years after graduation, once experience speaks louder", "Immediately", "Never"], 0, "Experience replaces it over time."),
    c("Where should education go for a recent graduate?", ["Near the top", "At the very end", "Not at all"], 0, "It is their strongest proof."),
    c("How should unfinished education be shown?", ["Honestly, as in progress or expected", "Hidden", "As complete"], 0, "Honesty protects you."),
  ]],
  ["skills-section", 0, [
    hook("Skills prove nothing. Evidence does."),
    idea("Hard skills versus soft skills", { type: "compare", items: [{ title: "Hard skills", tone: "good", points: ["Named tools and methods", "Belong in a skills list"] }, { title: "Soft skills", tone: "warn", points: ["Anyone can claim them", "Prove them in your bullets"] }] }),
    pts("Make it scannable", ["Group skills by category", "Include the ones the job asks for that you genuinely have", "Be honest about your level"]),
    ba("Show, do not claim", "Strong communicator, team player", "Presented weekly reports to 40+ stakeholders", ["Unsupported", "Evidence"]),
    tryIt("Rebuild your skills line", "List your hard skills by category. Remove any soft skill you cannot prove in a bullet.", 4),
    take("List tools. Prove traits."),
  ], [
    c("Why are unsupported soft skill claims like 'strong communicator, team player' weak on a resume?", ["Anyone can claim them, so they convince far more when shown through accomplishments", "They are too long", "They are illegal"], 0, "Evidence beats adjectives."),
    c("Why match some skills to the job description?", ["It helps both people and keyword search", "It is required", "It adds length"], 0, "Honest matching helps you get found."),
    c("What is the right approach to skill levels?", ["Be honest", "Round up", "Leave out all levels"], 0, "You may be tested on them."),
  ]],
  ["resume-design-and-formatting", 1, [
    hook("Design for humans and software."),
    idea("An ATS safe checklist", { type: "checklist", items: ["A standard, readable font", "Clear headings", "One column", "No text hidden in images", "Consistent spacing"] }),
    pts("Format choices", ["Use bold and italics sparingly to create hierarchy", "PDF by default, with a Word version on hand", "One page or two: match your experience, not a rule"]),
    ex("File format", { type: "compare", items: [{ title: "PDF", tone: "good", points: ["Keeps layout exactly", "The reliable default"] }, { title: "Word", tone: "ok", points: ["Keep a copy ready", "Some postings ask for it"] }] }),
    tryIt("Run the checklist", "Check your resume against the list above and fix one item.", 4),
    take("Plain, consistent and readable wins."),
  ], [
    c("What is the most reliable default file format for a cleanly formatted, simple resume?", ["PDF, keeping a Word version on hand in case a posting requires it", "Image file", "Always Word"], 0, "PDF preserves layout."),
    c("What does good visual hierarchy rely on?", ["Sparing, consistent bold and spacing", "Many fonts", "Colour everywhere"], 0, "Less decoration reads clearer."),
    c("One page or two?", ["Match it to your experience", "Always one page", "Always two"], 0, "Length follows content."),
  ]],
  ["resume-mistakes-that-disqualify", 1, [
    hook("Four quiet ways strong candidates lose."),
    idea("The mistake and the fix", { type: "myths", items: [{ myth: "Trusting spellcheck to catch everything", truth: "Read it out loud" }, { myth: "Inconsistent dates and formats", truth: "One style throughout" }, { myth: "Outdated lines like an objective statement", truth: "Drop them" }, { myth: "Exaggerating what you did", truth: "Frame honestly" }] }),
    pts("Why reading aloud works", ["It catches correctly spelled wrong words", "It exposes awkward phrasing", "Spellcheck sees neither"]),
    ba("Small details count", "resume_final_v3 (2).pdf", "Ada-Okafor-Resume.pdf", ["Careless", "Professional"]),
    tryIt("Proofread out loud", "Read your whole resume out loud once. Mark every place you stumble.", 5),
    take("Details signal how you work."),
  ], [
    c("Why is reading your resume out loud more effective than relying on spellcheck?", ["It catches correctly spelled wrong words and awkward phrasing spellcheck misses", "It is faster", "It uses less memory"], 0, "Spellcheck is blind to meaning."),
    c("What do inconsistent formats signal?", ["Carelessness", "Creativity", "Nothing"], 0, "Consistency reads as care."),
    c("Where is the line on exaggeration?", ["Framing honestly versus inventing", "There is none", "Anything goes"], 0, "Do not make things up."),
  ]],
  ["reading-job-descriptions", 2, [
    hook("A job posting is a clue, not a contract."),
    idea("Must haves versus nice to haves", { type: "compare", items: [{ title: "Likely a real priority", tone: "good", points: ["Appears early", "Stated specifically", "Echoed elsewhere in the posting"] }, { title: "Likely a wish", tone: "ok", points: ["Buried at the end", "Vague wording"] }] }),
    pts("Read between the lines", ["Vague language can hide what they really need", "Ask who wrote it: HR or the hiring manager", "Watch for genuine red flags"]),
    ex("Turn it into a shortlist", { type: "checklist", items: ["The three must haves", "The key words they repeat", "The problem they need solved"] }),
    tryIt("Highlight one posting", "Pick a real posting. Mark the must haves and the repeated words.", 5),
    take("Find the problem they are hiring to solve."),
  ], [
    c("Which signal most reliably suggests a requirement is a genuine priority?", ["It appears early, is stated specifically and is echoed elsewhere", "It is in capital letters", "It is last"], 0, "Repetition and position show weight."),
    c("Why ask who wrote a posting?", ["It shows what they likely care about", "It is polite", "It is required"], 0, "HR and managers write differently."),
    c("What should you end up with after reading?", ["A short list of what to emphasize", "A longer resume", "Nothing"], 0, "Make it actionable."),
  ]],
  ["tailoring-without-rewriting", 2, [
    hook("Tailor without starting over."),
    idea("One master, many versions", { type: "flow", steps: ["Master resume with everything", "Pick and reorder for this job", "Tailored version"] }),
    ex("What changes and what stays", { type: "compare", items: [{ title: "Usually changes", tone: "ok", points: ["Headline and summary", "Which bullets and their order", "Skills ordering"] }, { title: "Rarely changes", tone: "good", points: ["Dates and titles", "Education", "Contact details"] }] }),
    pts("Keep it sustainable", ["Keep one master version with everything", "Set a realistic time limit per application", "The middle path: small, targeted edits"]),
    tryIt("Make your master", "Gather every role, bullet and skill into one master document.", 10),
    take("Edit the order and emphasis. Not the facts."),
  ], [
    c("Which parts of a resume typically change the most between tailored applications?", ["Headline, summary, bullet selection and order, and skills ordering", "Dates and employers", "Contact details"], 0, "Emphasis changes, facts do not."),
    c("Why keep a master resume?", ["You pick from it instead of rewriting each time", "It is required", "It is shorter"], 0, "It makes tailoring fast."),
    c("A realistic approach to tailoring is...", ["Small, targeted edits within a time limit", "Rewriting everything", "Never tailoring"], 0, "Sustainable beats perfect."),
  ]],
  ["resume-variations-by-path", 2, [
    hook("Same you. A different page for a different path."),
    idea("Different employers, different expectations", { type: "compare", items: [{ title: "Startups", tone: "ok", points: ["Often value range and speed"] }, { title: "Large corporates", tone: "ok", points: ["Often value structure and scope"] }, { title: "Public sector", tone: "warn", points: ["May require specific formats or extra forms"] }] }),
    pts("Also consider", ["A step up versus a lateral move changes the emphasis", "Local versus international applications can follow different conventions", "Individual contributor and management track roles show different proof"]),
    ex("Check before you send", { type: "checklist", items: ["Does the posting require a format?", "Are extra forms needed?", "Do local conventions differ?"] }),
    tryIt("Pick your path", "Name the kind of employer you are applying to. Write one thing you would change for it.", 3),
    take("Follow the format the employer expects."),
  ], [
    c("Why might a public sector application need a different approach?", ["It can have mandatory formats or extra forms", "It is shorter", "It is informal"], 0, "Always read the instructions."),
    c("Applying for a step up usually means...", ["Emphasizing scope and readiness", "Hiding your title", "Shortening the resume"], 0, "Show you are ready for more."),
    c("Local versus international applications can differ in...", ["Conventions like length and content", "Nothing", "Only fonts"], 0, "Check what is normal in that market."),
  ]],
  ["career-changers-and-nontraditional-backgrounds", 2, [
    hook("State the shift. Then show why it works."),
    idea("A career change on the page", { type: "flow", steps: ["Use the format you know is right", "List transferable skills", "Keep, cut or reframe", "Answer the unspoken question briefly"] }),
    pts("The summary does the heavy lifting", ["State the shift plainly and confidently", "Then pivot to why your background is an advantage", "Do not over explain or apologize"]),
    ba("Frame it", "I know I do not have direct experience, but...", "Moving from retail management into customer success: five years leading teams and solving customer problems", ["Apologetic", "Confident"]),
    tryIt("Inventory your skills", "List five skills from your current field that the new role also needs.", 5),
    take("Lead with what transfers."),
  ], [
    c("What should a career change resume's summary do?", ["State the shift plainly and confidently, then pivot to why your background helps", "Apologize for the change", "Hide the change"], 0, "Confidence frames the story."),
    c("What is a transferable skill?", ["A skill that applies in a new field", "A skill from a hobby only", "A job title"], 0, "Find the overlap."),
    c("What is the unspoken question the reader has?", ["Why this change and will it work", "What is your salary", "Where do you live"], 0, "Answer it briefly."),
  ]],
  ["new-graduates-limited-experience", 2, [
    hook("Experience is not only paid jobs."),
    idea("What counts as experience", { type: "checklist", items: ["Class projects", "Student organizations and leadership", "Internships and part time work", { ng: "NYSC service year and community projects", gl: "National service, volunteering and community projects" }] }),
    pts("Write it like a real job", ["Use the same action, what, result structure", "Put education first when experience is thin", "Aim for one focused page"]),
    ba("Specific wins", { ng: "Member of the finance club", gl: "Member of the finance club" }, { ng: "Managed a ₦200,000 club budget and cut event costs by 15%", gl: "Managed a $500 club budget and cut event costs by 15%" }, ["Vague", "Proof"]),
    tryIt("Rewrite one activity", "Pick one project or club role and rewrite it as action, what, result.", 4),
    take("Treat projects like jobs."),
  ], [
    c("How should a substantial class project or student organization role be written?", ["With the same specificity and action, what, result structure as paid work", "In one short word", "Left out"], 0, "Specificity makes it count."),
    c("What goes first when experience is thin?", ["Education", "Hobbies", "References"], 0, "It is your strongest proof."),
    c("How long should a new graduate resume be?", ["One focused page", "Three pages", "Whatever fits"], 0, "Tight and relevant."),
  ]],
  ["cover-letters-that-dont-repeat-the-resume", 3, [
    hook("A cover letter adds. It does not repeat."),
    idea("The most common mistake", { type: "beforeAfter", before: "Restating your resume bullets in paragraph form", after: "One new story and why this company", labels: ["Adds nothing", "Adds something"] }),
    pts("What it can do that a resume cannot", ["Explain why this company and role", "Add context and a little personality", "Connect your story to their need"]),
    ex("A simple structure", { type: "flow", steps: ["Opening: why this role", "Middle: one relevant story", "Close: the next step"] }),
    tryIt("Write the opening", "Write two sentences on why you want this specific role at this specific company.", 4),
    take("Keep it short. Add something new."),
  ], [
    c("What is the most common mistake people make when writing a cover letter?", ["Restating resume bullets in paragraph form, adding no new information", "Making it too creative", "Using a greeting"], 0, "Add what the resume cannot."),
    c("How long should it be?", ["Short", "Three pages", "As long as possible"], 0, "Brevity matters even more here."),
    c("When does a cover letter move the needle most?", ["When it adds a real reason or story", "Always", "Never"], 0, "It matters when it adds something."),
  ]],
  ["linkedin-that-matches-and-extends-it", 3, [
    hook("Your resume and LinkedIn should agree. Not be twins."),
    idea("Two different headlines", { type: "compare", items: [{ title: "Resume headline", tone: "ok", points: ["Read by one reader", "Tailored to a role"] }, { title: "LinkedIn headline", tone: "good", points: ["Searchable across the platform", "Recruiters find you with it"] }] }),
    pts("Make it work for you", ["Keep facts consistent with your resume", "The About section is your story, not a copy paste", "Good recommendations help. Ask for specific ones."]),
    ba("Headline", "Student at university", "Operations analyst | Supply chain | Excel and SQL", ["Vague", "Searchable"]),
    tryIt("Rewrite your headline", "Write a LinkedIn headline with your role and two searchable skills.", 3),
    take("Same facts. A richer story."),
  ], [
    c("Why does a LinkedIn headline typically work differently from a resume headline?", ["It is searchable across the whole platform by recruiters", "It is longer", "It is hidden"], 0, "Search words matter on LinkedIn."),
    c("The About section should be...", ["Your narrative, not a copy paste of the resume", "A copy of the resume", "Empty"], 0, "Tell the story behind the facts."),
    c("How should LinkedIn compare with your resume?", ["Consistent on facts", "Completely different", "Unrelated"], 0, "Contradictions raise doubts."),
  ]],
  ["references-and-recommendations", 3, [
    hook("References: a separate sheet, only when asked."),
    idea("A clean process", { type: "flow", steps: ["Choose recent, relevant people", "Ask and brief them first", "Share the sheet when requested"] }),
    pts("Choose and prepare well", ["Pick people who can speak to your recent, relevant work", "Never surprise a reference", "Keep references off the resume itself"]),
    ex("Brief your reference", { type: "checklist", items: ["The role you applied for", "What you would like them to highlight", "When they might hear from the employer"] }),
    tryIt("Pick three people", "Write the names of three people who could speak to your recent work and decide who to ask first.", 3),
    take("Ask early. Prepare them. Share when requested."),
  ], [
    c("When should you provide your reference sheet to an employer?", ["Only when specifically requested, typically later in the process", "On the resume", "Immediately"], 0, "References are a late stage step."),
    c("Who makes the best reference?", ["Someone who can speak to recent, relevant work", "A friend", "Anyone senior"], 0, "Relevance and recency matter."),
    c("Why brief your references?", ["So a call goes well", "It is a rule", "It saves time"], 0, "Prepared references give stronger answers."),
  ]],
  ["portfolios-and-work-samples", 3, [
    hook("A portfolio: a few strong pieces, with context."),
    idea("Quality over quantity", { type: "compare", items: [{ title: "Many pieces, no context", tone: "warn", points: ["Hard to judge", "Dilutes your best work"] }, { title: "A few strong pieces", tone: "good", points: ["Each with the goal", "Your role and the result"] }] }),
    pts("Keep it simple", ["Make it fast and easy to view", "Add context so each piece is readable", "Handle confidential or employer owned work honestly"]),
    ex("Context for each piece", { type: "checklist", items: ["The goal", "Your role", "The result"] }),
    tryIt("Pick your three", "Choose the three best pieces of work you have and write a two line context for each.", 5),
    take("Fewer, stronger, explained."),
  ], [
    c("What generally makes a stronger portfolio?", ["A small number of strong, relevant pieces with context on the goal, your role and the result", "Everything you ever made", "Only screenshots"], 0, "Curation shows judgment."),
    c("How should confidential work be handled?", ["Honestly, with permission or anonymized", "Posted anyway", "Hidden always"], 0, "Respect the employer."),
    c("When does a portfolio really matter?", ["For roles judged on work you produce", "Never", "For every role"], 0, "Some roles hire on samples."),
  ]],
  ["where-jobs-actually-are", 4, [
    hook("Many jobs never reach a job board."),
    idea("The hidden market", { type: "flow", steps: ["A role is needed", "Often filled by referral or direct approach", "Sometimes posted afterward"] }),
    pts("Use the right channels", ["Company career pages beat many aggregator boards", "Referrals are the highest yield channel", "Niche and industry channels often have less competition"]),
    ex("A realistic mix", { type: "checklist", items: [{ ng: "LinkedIn and company career pages", gl: "LinkedIn and company career pages" }, { ng: "Local job boards and industry groups, including WhatsApp communities", gl: "Major job boards and industry communities" }, "People you know who can refer you"] }),
    tryIt("Plan your channels", "Pick three channels you will use this month and one person you will contact.", 4),
    take("Go where the roles start, not only where they end up."),
  ], [
    c("Why does an application with an internal referral tend to perform better than a cold one?", ["It carries a small amount of trust from someone the company already knows", "It is longer", "It is cheaper"], 0, "Trust moves applications forward."),
    c("What is the hidden job market?", ["Roles filled before they are ever posted", "Secret websites", "Illegal jobs"], 0, "Many roles never get advertised."),
    c("Why use company career pages?", ["They are the direct source", "They are slower", "They are less accurate"], 0, "Go to the source."),
  ]],
  ["networking-without-feeling-transactional", 4, [
    hook("Networking is learning, not asking."),
    idea("An informational conversation", { type: "flow", steps: ["Reach out to learn", "A short, low pressure chat", "Say thanks", "Stay in touch"] }),
    pts("How to do it well", ["Informational interviews are short chats to learn about someone's role or field", "Give before you ask", "Maintain your network over time, not only when searching"]),
    ex("A low pressure message", { type: "chat", messages: [{ from: "you", text: "Hi Tolu, I admire your path into product. Could I ask you three questions on a 15 minute call?", tone: "good" }] }),
    tryIt("Send one message", "Write and send one short message asking a person for a 15 minute chat to learn about their work.", 5),
    take("Ask to learn. Offer something back."),
  ], [
    c("What is the actual purpose of an informational interview?", ["A short, low pressure conversation to learn about someone's role or field", "To ask for a job directly", "To impress them"], 0, "Curiosity opens doors."),
    c("What does giving before asking look like?", ["Sharing something useful or offering help", "Asking for a favor", "Sending a CV"], 0, "Generosity builds relationships."),
    c("When should you tend your network?", ["Continuously", "Only when searching", "Never"], 0, "Relationships need regular care."),
  ]],
  ["tracking-applications-like-a-project", 4, [
    hook("Memory fails somewhere around the tenth application."),
    idea("A simple tracker", { type: "sheet", columns: ["Company", "Role", "Applied", "Status"], rows: [["Acme", "Analyst", "03 Mar", "Interview"], ["Brightly", "Ops lead", "05 Mar", "Applied"], ["Cora", "Planner", "07 Mar", "No reply"]], highlight: [[0, 3]] }),
    pts("What belongs in it", ["Company, role, date, link and status", "A next step and a date", "Review it often to see what works"]),
    ex("What a review reveals", { type: "checklist", items: ["Which channels convert", "Which role types get replies", "Where applications stall"] }),
    tryIt("Start the sheet", "Create a tracker with the columns above and enter every application you have sent.", 10),
    take("Track it like a project, and keep it simple."),
  ], [
    c("What is the main value of reviewing your application tracker periodically?", ["It reveals patterns, like which channels or role types are converting", "It looks organized", "It is required"], 0, "Patterns tell you what to do more of."),
    c("Why does memory based tracking break down?", ["Details blur as applications multiply", "It is slow", "It is illegal"], 0, "Write it down."),
    c("A good tracker is...", ["Simple enough to maintain", "As complex as possible", "Rarely updated"], 0, "A tracker you keep up beats a perfect one you abandon."),
  ]],
  ["following-up-well", 4, [
    hook("A good follow up is short, polite and specific."),
    idea("A follow up rhythm", { type: "flow", steps: ["Apply or interview", "Wait a reasonable time", "One polite follow up", "Then move on"] }),
    pts("What a good message says", ["Restate your interest briefly", "Add one useful detail", "Avoid pressure or guilt"]),
    ba("Tone", "Why have you not replied?? I have been waiting!", "I wanted to follow up on my application for the analyst role and share one more example of my work.", ["Backfires", "Works"]),
    tryIt("Draft a follow up", "Write a three sentence follow up for an application you sent.", 4),
    take("One polite nudge. Then move on."),
  ], [
    c("What generally happens when someone follows up repeatedly with increasing pressure?", ["It reads poorly and rarely helps, since delays are often unrelated to the candidate", "It speeds things up", "It gets an offer"], 0, "Delays are usually about the process."),
    c("A good follow up should...", ["Be short and add something useful", "Demand an answer", "Repeat your resume"], 0, "Give a reason to reply."),
    c("What does long silence often mean?", ["It may be time to move on and keep applying", "You got the job", "A test"], 0, "Do not wait on one application."),
  ]],
  ["beating-application-bottlenecks", 4, [
    hook("Find the bottleneck. Fix that one."),
    idea("Three bottlenecks", { type: "compare", items: [{ title: "Too few applications", tone: "warn", points: ["Not enough going out", "Fix: volume of targeted applications"] }, { title: "Few responses", tone: "warn", points: ["Applications out, no replies", "Fix: resume and targeting"] }, { title: "Interviews, no offers", tone: "warn", points: ["Getting in the room", "Fix: interview preparation"] }] }),
    pts("Diagnose before you fix", ["Use your tracker to see where it stalls", "Fix the right thing, not everything at once", "Check again after a few weeks"]),
    ex("A short diagnosis", { type: "flow", steps: ["Count applications", "Count replies", "Count interviews", "Count offers"] }),
    tryIt("Find yours", "Using your tracker, write which of the three stages is the weakest and one action to improve it.", 5),
    take("One bottleneck at a time."),
  ], [
    c("Once you have identified your specific bottleneck, what should you do?", ["Focus your energy on that bottleneck instead of changing everything", "Change everything", "Stop"], 0, "Targeted fixes work."),
    c("Many applications but few replies usually points to...", ["Resume or targeting", "Interview skill", "Salary"], 0, "Fix how you present and who you target."),
    c("Interviews but no offers usually points to...", ["Interview preparation", "Resume format", "Job boards"], 0, "Practise the conversation."),
  ]],
  ["handling-recruiters-and-referrals", 5, [
    hook("Know whose side each recruiter is on."),
    idea("Two kinds of recruiter", { type: "compare", items: [{ title: "Agency recruiter", tone: "ok", points: ["Paid to fill roles for clients", "Many employers, many roles"] }, { title: "In house recruiter", tone: "ok", points: ["Works for one company", "Knows the team and process"] }] }),
    pts("Handle them well", ["Evaluate outreach: is it real and relevant?", "Be honest about your situation", "Ask for a referral so it is easy to say no"]),
    ex("A comfortable referral ask", { type: "chat", messages: [{ from: "you", text: "Hi Sam, I am applying for the analyst role on your team. If you feel comfortable, would you refer me? No worries at all if not.", tone: "good" }] }),
    tryIt("Write your ask", "Draft a referral request that makes it easy for the person to say no.", 4),
    take("Be honest. Make asking easy."),
  ], [
    c("Why is it useful to understand whether you are speaking with an in-house or agency recruiter?", ["It helps calibrate expectations since their incentives and scope differ", "Agency recruiters are better", "It does not matter"], 0, "Incentives shape their advice."),
    c("How should you ask for a referral?", ["In a way that is easy to decline", "With pressure", "Without context"], 0, "It protects the relationship."),
    c("What should you be with a recruiter about your situation?", ["Honest", "Vague", "Silent"], 0, "Trust helps them help you."),
  ]],
  ["salary-research-and-knowing-your-worth", 5, [
    hook("Know your number before anyone asks."),
    idea("A salary conversation", { type: "flow", steps: ["Research from several sources", "Know your minimum and your target", "Answer early questions with a range", "Negotiate once there is an offer"] }),
    pts("Answering the early question", ["Offer a researched range, not a single number", "Note some flexibility depending on the full role", "Negotiate when an offer is actually on the table"]),
    ba("A range", "I need whatever you can pay.", { ng: "Based on my research, I am looking for around ₦450,000 to ₦550,000 a month, depending on scope.", gl: "Based on my research, I am looking for around $4,500 to $5,500 a month, depending on scope." }, ["Gives away power", "Anchors fairly"]),
    ex("What else is negotiable", { type: "checklist", items: ["Start date", "Review timing", "Flexibility and remote work", "Learning budget"] }, "Numbers above are illustrations only."),
    take("Research, then answer with a range."),
  ], [
    c("What is a reasonable way to answer an early 'what are your salary expectations' question?", ["Offer a researched range, noting flexibility depending on the full role", "Refuse to answer", "State a very high number"], 0, "A range keeps you flexible and informed."),
    c("When should you negotiate?", ["Once an offer is on the table", "Before you apply", "Never"], 0, "You have the most leverage then."),
    c("What can be negotiable beyond base pay?", ["Start date, review timing and flexibility", "Nothing", "Only the title"], 0, "Total package matters."),
  ]],
  ["staying-resilient-through-a-long-search", 5, [
    hook("A long search is a marathon. Build a routine."),
    idea("Two ways to search", { type: "compare", items: [{ title: "Always on and anxious", tone: "warn", points: ["Checking all day", "Burns you out"] }, { title: "A structured commitment", tone: "good", points: ["Set hours", "Rest built in"] }] }),
    pts("Keep going well", ["Track process metrics like applications sent and conversations held", "Stay connected instead of isolating", "Adjust strategy when evidence says to, otherwise keep going"]),
    ex("A weekly routine", { type: "checklist", items: ["Set search hours", "Targeted applications", "Conversations with people", "A real day off"] }),
    tryIt("Set your week", "Write your search hours and the process goals you will track this week.", 4),
    take("Celebrate the process, not just the outcome."),
  ], [
    c("Why is it useful to track process metrics like applications sent and conversations held?", ["They give you something real to recognize during stretches without outcomes", "They guarantee offers", "They are required"], 0, "Progress you control keeps you going."),
    c("What helps most when a search drags on?", ["Staying connected with people", "Isolating", "Stopping"], 0, "Connection protects your energy."),
    c("When should you change strategy?", ["When the evidence says something is not working", "Every day", "Never"], 0, "Adjust on data, not on mood."),
  ]],
];

export const SLIDES_CAREER_READINESS: Record<string, Extra> = Object.fromEntries(
  ROWS.map(([id, m, slides, checks]) => [`career-readiness-job-search-mastery/${id}`, { module: M[m], slides, checks } as Extra])
);
