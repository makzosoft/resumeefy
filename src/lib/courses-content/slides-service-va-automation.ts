import type { Lesson, LessonCheck } from "./types";

type Extra = Pick<Lesson, "module" | "slides" | "checks">;
const c = (question: string, options: string[], correct: number, explain: string): LessonCheck => ({ question, options, correct, explain });

export const SLIDES_SERVICE_VA_AUTOMATION: Record<string, Extra> = {
  // ---------------- Customer Service Fundamentals ----------------
  "customer-service-fundamentals/what-customers-want": {
    module: "Module 1: The customer",
    slides: [
      { kind: "hook", title: "An upset customer wants three things. In this order.", sub: "An apology is not the first one." },
      { kind: "idea", title: "What people need when something goes wrong", visual: { type: "flow", steps: ["To feel heard", "To understand what is happening", "To know what happens next"] }, caption: "Skip step one and even a correct answer feels cold." },
      { kind: "points", title: "Why correct answers still make people angry", points: ["Accurate is not the same as acknowledged", "Not knowing what happens next causes most of the anxiety", "Read every message twice: facts first, then feelings"] },
      { kind: "example", title: "Same facts, different reply", visual: { type: "beforeAfter", before: { ng: "Your refund of ₦15,000 will be processed within 5 to 7 working days.", gl: "Your refund of $40 will be processed within 5 to 7 business days." }, after: { ng: "That is frustrating, sorry. I am checking with our payments team now and will update you by 3pm today.", gl: "That is frustrating, sorry. I am checking with our payments team now and will update you by 3pm today." }, labels: ["Correct but cold", "Heard and clear"] } },
      { kind: "try", title: "Remember being the customer", task: "Think of the last time a company frustrated you. Write one sentence on what you needed to hear, not what they said.", minutes: 2 },
      { kind: "takeaway", line: "Acknowledge first. Explain second. Say what happens next." },
    ],
    checks: [
      c("Why does leading with acknowledgment often work better than a correct procedure?", ["It makes the customer feel heard before they can take in details", "It is shorter", "It avoids the problem"], 0, "People absorb information only after they feel heard."),
      c("What causes much of a customer's anxiety after a problem?", ["Not knowing what happens next", "Too many details", "A polite tone"], 0, "Clear next steps and times calm people far more than 'I'll look into it'."),
      c("What is the best habit before replying to an angry message?", ["Reply fast", "Read it twice: facts, then feelings", "Copy a template"], 1, "The second read catches the emotion underneath the facts."),
    ],
  },
  "customer-service-fundamentals/de-escalating": {
    module: "Module 2: Hard moments and how you write",
    slides: [
      { kind: "hook", title: "Calm beats right.", sub: "Do not defend yourself first." },
      { kind: "idea", title: "Handle the feeling, then the request", visual: { type: "flow", steps: ["Hear the emotion", "Name it out loud", "Then solve the request"] }, caption: "Naming frustration costs you nothing and concedes nothing false." },
      { kind: "points", title: "Four moves that cool things down", points: ["Skip the urge to defend. It is not personal.", "Drop the word 'but' right after you acknowledge", "Slow your pace when theirs speeds up", "Calm is not agreeing. Hold your limits kindly."] },
      { kind: "example", title: "The word but cancels what came before", visual: { type: "beforeAfter", before: "I understand you are upset, but our policy is 14 days.", after: "I can hear how frustrating this has been. Here is what I can do right now.", labels: ["Backfires", "Works"] } },
      { kind: "try", title: "Write both versions", task: "Take a frustrated message you might receive. Write a reply that starts with 'I understand, but' and one that starts with 'I can hear how'. Compare them.", minutes: 3 },
      { kind: "takeaway", line: "Acknowledge, then act. Skip the but." },
    ],
    checks: [
      c("Why does 'I understand you are upset, but...' tend to backfire?", ["It signals the acknowledgment does not really count", "It is too short", "It is too friendly"], 0, "The word but tells the listener everything before it was just padding."),
      c("With someone aggressive, what usually works best?", ["Match their energy", "Slow down and stay calm", "Rush to agree with everything"], 1, "A calm, unhurried pace de-escalates faster than matching or rushing."),
      c("Does de-escalating mean agreeing the customer is right about everything?", ["Yes", "No, you can stay calm and still hold a limit", "Only for refunds"], 1, "Calm acknowledgment and a firm boundary can sit together."),
    ],
  },
  "customer-service-fundamentals/sound-human-not-scripted": {
    module: "Module 2: Hard moments and how you write",
    slides: [
      { kind: "hook", title: "Customers can smell a script from the first line." },
      { kind: "idea", title: "Script versus human", visual: { type: "compare", items: [{ title: "Scripted", tone: "warn", points: ["We apologize for any inconvenience this may have caused", "Oddly cheerful, always formal"] }, { title: "Human", tone: "good", points: ["Sorry, that is genuinely annoying. Let us get it fixed.", "Plain words, short sentences"] }] } },
      { kind: "points", title: "Three quick fixes", points: ["The out loud test: would you say it to a frustrated friend?", "Keep templates, but adapt every one to this person", "Use contractions, plain words and short sentences"] },
      { kind: "example", title: "Same message, two voices", visual: { type: "beforeAfter", before: "We are currently unable to process your request at this time.", after: "We cannot process this right now.", labels: ["Scripted", "Human"] } },
      { kind: "try", title: "Say it out loud", task: "Pick a stiff customer service phrase. Rewrite it exactly how you would say it to a frustrated friend.", minutes: 2 },
      { kind: "takeaway", line: "If you would not say it out loud, do not send it." },
    ],
    checks: [
      c("What is a fast test for a scripted reply?", ["Count the words", "Would you say it out loud to a frustrated friend?", "Check the spelling"], 1, "Scripted language sounds odd when spoken."),
      c("Are templates bad?", ["Yes, never use them", "No, but adapt each one to the person", "Only for email"], 1, "Templates save time. Unadapted templates cost trust."),
      c("What makes writing sound more human almost automatically?", ["Longer sentences", "Contractions and plain words", "More formal words"], 1, "Short, plain, conversational language reads as human."),
    ],
  },
  "customer-service-fundamentals/setting-boundaries": {
    module: "Module 2: Hard moments and how you write",
    slides: [
      { kind: "hook", title: "Good service has limits.", sub: "Saying no kindly protects everyone." },
      { kind: "points", title: "A boundary that works", points: ["Calm, short and complete", "No long justifications. They invite an argument.", "Name abuse clearly and calmly"] },
      { kind: "example", title: "A boundary in a real chat", visual: { type: "chat", messages: [{ from: "them", text: "Refund me now, or I will tell everyone about your shop!", tone: "bad" }, { from: "you", text: "I am not able to refund this one, but here is what I can do: a replacement or store credit today.", tone: "good" }] } },
      { kind: "idea", title: "When to hand it up", visual: { type: "flow", steps: ["Try to resolve it", "It needs more than you can approve", "Escalate with a clear summary"] }, caption: "Escalating is a normal part of the system, not a failure." },
      { kind: "try", title: "Write one boundary", task: "Write one calm, complete sentence for a demand you consider unreasonable. No extra explanation.", minutes: 2 },
      { kind: "takeaway", line: "Calm, short, kind. Then offer what you can do." },
    ],
    checks: [
      c("Why is a short boundary often more effective than a long one?", ["Over-explaining invites an argument about the policy", "Short is rude", "Customers prefer silence"], 0, "Every extra reason is something to argue with."),
      c("A customer becomes abusive. What is appropriate?", ["Ignore it forever", "Name it calmly and say you want to help", "Hang up without a word"], 1, "A clear, calm statement protects you and often resets the conversation."),
      c("Escalating a case to a manager is...", ["A personal failure", "A normal part of the system", "Against policy"], 1, "Knowing when something is outside your authority is a skill."),
    ],
  },
  "customer-service-fundamentals/support-to-loyalty": {
    module: "Module 3: Loyalty",
    slides: [
      { kind: "hook", title: "A problem handled well can create a fan.", sub: "Sometimes more than no problem at all." },
      { kind: "idea", title: "From fixed to loyal", visual: { type: "flow", steps: ["Fix the issue", "Add one small extra step", "Say it in specific words"] }, caption: "Fixing is the baseline. The extra step is what they remember." },
      { kind: "points", title: "Small extras that count", points: ["Flag a related issue before they find it", "Check in after the fix", "Treat it as a conversation, not a ticket to close"] },
      { kind: "example", title: "Generic warmth versus specific warmth", visual: { type: "beforeAfter", before: "Thanks for your patience!", after: "Thanks for bearing with the back and forth. The delay was on our side.", labels: ["Forgettable", "Memorable"] } },
      { kind: "try", title: "Find the extra step", task: "Think of a support interaction you had. Write one small thing that could have been added beyond the fix.", minutes: 2 },
      { kind: "takeaway", line: "Fix it, then add one human touch." },
    ],
    checks: [
      c("Why can a well-handled problem build more loyalty than no problem?", ["It shows how the company behaves under pressure", "Customers like problems", "It costs less"], 0, "A smooth experience never tests the relationship. A fixed problem does."),
      c("What lifts a resolved case into a loyalty moment?", ["A bigger discount", "One small extra step beyond the fix", "A longer reply"], 1, "Small, specific extras beat grand gestures."),
      c("Which line is more memorable?", ["Thanks for your patience!", "Thanks for bearing with the back and forth. The delay was on our side.", "Noted."], 1, "Specific and honest beats generic."),
    ],
  },

  // ---------------- Virtual Assistant Fundamentals ----------------
  "virtual-assistant-fundamentals/what-a-va-does": {
    module: "Module 1: The role",
    slides: [
      { kind: "hook", title: "Agree the job before you start.", sub: "Most VA friction is an unspoken assumption." },
      { kind: "idea", title: "The VA title means different things", visual: { type: "roadmap", stops: [{ label: "Inbox and calendar" }, { label: "Research" }, { label: "Content and social support" }, { label: "Customer service" }, { label: "Bookkeeping support" }] }, caption: "The title tells a client almost nothing. The scope tells them everything." },
      { kind: "example", title: "Responsive is not the same as always available", visual: { type: "compare", items: [{ title: "Responsive", tone: "good", points: ["Replies within agreed hours", "Reliable and sustainable"] }, { title: "On call all day", tone: "warn", points: ["Always reachable", "Fast route to burnout"] }] } },
      { kind: "example", title: "A one page scope note", visual: { type: "checklist", title: "Agree these three things in writing", items: ["Tasks you cover", "Hours you are available", "How fast you reply"] } },
      { kind: "try", title: "Draft your scope note", task: "Write a short scope note for a VA role you would want: tasks, available hours and your reply time.", minutes: 4 },
      { kind: "takeaway", line: "Write the scope down. It saves the relationship." },
    ],
    checks: [
      c("Why does a written scope note matter so much?", ["It prevents unspoken assumptions causing friction", "It is required by law", "It lets you charge more"], 0, "Clients and VAs often assume different things about tasks and hours."),
      c("Being responsive means...", ["Replying at any hour", "Replying reliably within agreed hours", "Never saying no"], 1, "Reliability within agreed hours is the goal."),
      c("What should a scope note include?", ["Only the price", "Tasks, hours and reply time", "Your life story"], 1, "Those three remove most misunderstandings."),
    ],
  },
  "virtual-assistant-fundamentals/managing-inbox-calendar": {
    module: "Module 2: Daily work",
    slides: [
      { kind: "hook", title: "Someone else's inbox. Zero room for dropped balls." },
      { kind: "idea", title: "Three buckets beat a clever system", visual: { type: "compare", items: [{ title: "Reply today", tone: "warn", points: ["Time sensitive", "You can answer it"] }, { title: "Needs client input", tone: "ok", points: ["Flag with a clear ask", "Send a daily summary"] }, { title: "Can wait", tone: "good", points: ["Batch it", "Review at set times"] }] } },
      { kind: "points", title: "Calendar rules", points: ["Always state both time zones", "Add 15 minutes of buffer between meetings", "Confirm in writing"] },
      { kind: "example", title: "Name the time zone", visual: { type: "beforeAfter", before: "Can we meet Thursday at 3pm?", after: { ng: "Thursday 3pm Lagos time (10am New York).", gl: "Thursday 3pm London time (10am New York)." }, labels: ["Unclear", "Clear"] } },
      { kind: "try", title: "Write a reusable line", task: "Write one sentence you can reuse to confirm a meeting across two time zones, with both zones named.", minutes: 2 },
      { kind: "takeaway", line: "Sort into three buckets. Name every time zone." },
    ],
    checks: [
      c("Why use three triage categories instead of treating everything as urgent?", ["Everything urgent means nothing is prioritised", "It is faster to type", "Clients prefer it"], 0, "Sorting separates what needs action now from what can wait."),
      c("What is the most common calendar mistake?", ["Too much buffer", "Booking without naming both time zones", "Using colours"], 1, "Unclear time zones cause missed meetings."),
      c("What should you do with items needing the client's input?", ["Leave them in the inbox", "Flag them with a specific ask in a summary", "Decide for the client"], 1, "A clear daily summary stops them getting buried."),
    ],
  },
  "virtual-assistant-fundamentals/communicating-across-time-zones": {
    module: "Module 2: Daily work",
    slides: [
      { kind: "hook", title: "One vague message can cost a full day.", sub: "That is the risk of async work." },
      { kind: "example", title: "Make the message answer itself", visual: { type: "beforeAfter", before: "Can you look at this?", after: "Please check the attached proposal for typos. I need it back by 5pm your time.", labels: ["Vague", "Clear"] } },
      { kind: "points", title: "Three habits", points: ["Over-explain slightly more than feels natural", "Read silence carefully. It means different things to different clients.", "Ask at once when unsure. Guessing costs more."] },
      { kind: "idea", title: "Why guessing is expensive", visual: { type: "flow", steps: ["You guess", "Wrong answer sent", "A day passes", "Redo the work"] }, caption: "A two minute question beats a day of rework." },
      { kind: "try", title: "Turn a vague request into a question", task: "Rewrite 'Can you handle the newsletter this week?' as a question that removes the ambiguity.", minutes: 3 },
      { kind: "takeaway", line: "Say what, by when, and in whose time zone." },
    ],
    checks: [
      c("Why does over-explaining matter more in async work?", ["A vague message can cost a day before it is clarified", "It looks professional", "It is faster to read"], 0, "In real time a question is answered in seconds. Async can take a day."),
      c("When you do not understand an instruction, you should...", ["Guess and hope", "Ask immediately", "Wait until Friday"], 1, "Guessing wrong costs more than asking."),
      c("Silence from a client can mean...", ["Always that things are fine", "Different things in different cultures", "Always a problem"], 1, "Agree how you will check in so silence is never a mystery."),
    ],
  },
  "virtual-assistant-fundamentals/staying-organized-multiple-clients": {
    module: "Module 3: The business",
    slides: [
      { kind: "hook", title: "Your memory works for one client. Not three." },
      { kind: "idea", title: "A task board per client", visual: { type: "board", columns: [{ title: "To do", cards: ["Book travel", "Draft newsletter"] }, { title: "In progress", cards: ["Inbox triage"] }, { title: "Waiting on client", cards: ["Approve invoice"] }, { title: "Done", cards: ["Schedule calls"] }] }, caption: "The tool matters less than using one every day." },
      { kind: "points", title: "Protect yourself and your clients", points: ["Track time even on a flat rate. It shows scope creep.", "Keep each client's information separate", "Use separate folders and logins where possible"] },
      { kind: "example", title: "Scope creep, caught early", visual: { type: "beforeAfter", before: "Agreed: 20 hours a month", after: "Tracked: 31 hours of requests", labels: ["The plan", "Reality"] }, caption: "Numbers make the fair conversation easy." },
      { kind: "try", title: "Sketch your board", task: "Draw four columns (to do, in progress, waiting on client, done) for a client you have or want, with three tasks in them.", minutes: 3 },
      { kind: "takeaway", line: "One board per client. Track the time." },
    ],
    checks: [
      c("Why track time even on a flat monthly rate?", ["It shows scope creep before it becomes a problem", "Clients require it", "It is more fun"], 0, "Knowing real effort protects you from quietly absorbing extra work."),
      c("Why keep client information separate?", ["It looks tidy", "It prevents mix ups and protects confidentiality", "It is cheaper"], 1, "Separation avoids the costly mistake of crossing client details."),
      c("What does the 'waiting on client' column do?", ["Hides delays", "Shows what is blocked on them", "Lists payments"], 1, "It makes blockers visible and easy to chase."),
    ],
  },
  "virtual-assistant-fundamentals/pricing-and-first-clients": {
    module: "Module 3: The business",
    slides: [
      { kind: "hook", title: "Raising a price later is much harder than setting it right." },
      { kind: "idea", title: "Two ways to price", visual: { type: "compare", items: [{ title: "Hourly", points: ["Easy to explain and track", { ng: "Example: ₦4,000 an hour", gl: "Example: $10 an hour" }, "Income capped by your hours"] }, { title: "Retainer", tag: "Often better", tone: "good", points: ["Fixed monthly fee for defined tasks", { ng: "Example: ₦120,000 a month", gl: "Example: $300 a month" }, "Steadier income"] }] }, caption: "Examples only. Check real rates for your market." },
      { kind: "points", title: "Set your number properly", points: ["Research what comparable VAs charge, from two sources", "Start with your own network. Warm beats cold.", "Notice clients who fight fair prices before work starts"] },
      { kind: "example", title: "A short, specific outreach message", visual: { type: "chat", messages: [{ from: "you", text: "Hi Ada, I now help busy founders with inbox and calendar management. Do you know anyone who could use a few hours of help a week?", tone: "good" }] } },
      { kind: "try", title: "Find your benchmark", task: "Look up going rates for your experience level from at least two sources. Write down the price you would quote.", minutes: 5 },
      { kind: "takeaway", line: "Price from research, not nerves." },
    ],
    checks: [
      c("Why research comparable rates first?", ["Without a benchmark most people underprice", "Rates never change", "It impresses clients"], 0, "A reference point stops you guessing too low."),
      c("What usually works best for your first clients?", ["Cold platforms only", "Your existing network", "Waiting to be found"], 1, "A warm introduction skips the trust building."),
      c("A client pushes back hard on a fair price before work starts. That suggests...", ["A great client", "How the relationship may go", "Nothing at all"], 1, "Early pricing behaviour often predicts later behaviour."),
    ],
  },

  // ---------------- AI Automation for Everyday Work ----------------
  "ai-automation-for-everyday-work/what-automation-solves": {
    module: "Module 1: Think in workflows",
    slides: [
      { kind: "hook", title: "Automate what repeats. Not what is rare." },
      { kind: "idea", title: "A real cautionary tale", visual: { type: "stat", value: "4 hours", label: "to build an automation that saved 90 seconds a week" }, caption: "It worked perfectly and was still a waste." },
      { kind: "points", title: "Three signs a task is worth automating", points: ["It happens often", "It follows the same pattern each time", "Doing it by hand is tedious, not valuable"] },
      { kind: "example", title: "Do the quick maths", visual: { type: "beforeAfter", before: "2 times a week x 5 minutes = 10 minutes. Probably skip.", after: "20 times a week x 3 minutes = 60 minutes. Automate it.", labels: ["Not worth it", "Worth it"] } },
      { kind: "try", title: "Audit your week", task: "List three repetitive tasks. For each, count how often it happens and how long it takes. Decide honestly if it earns automation.", minutes: 4 },
      { kind: "takeaway", line: "Count the minutes before you build anything." },
    ],
    checks: [
      c("What is the simplest test for whether to automate a task?", ["How often it happens and how much total time it costs", "Whether it is fun", "Whether a tool exists"], 0, "Frequency times duration tells you the real saving."),
      c("What hidden cost does every automation carry?", ["It needs occasional maintenance", "It is always free", "It never breaks"], 0, "Automations can fail quietly if you stop watching them."),
      c("Which task is the best candidate?", ["A once a month report", "Copying form entries into a sheet 20 times a week", "A creative decision"], 1, "Frequent, predictable and tedious is the sweet spot."),
    ],
  },
  "ai-automation-for-everyday-work/triggers-actions-connecting-tools": {
    module: "Module 1: Think in workflows",
    slides: [
      { kind: "hook", title: "Every automation is the same idea.", sub: "When this happens, do that." },
      { kind: "idea", title: "Trigger, then actions", visual: { type: "flow", steps: ["Trigger: a form is submitted", "Action: add a row to a sheet", "Action: message me on WhatsApp"] }, caption: "Actions can chain. One trigger, several results." },
      { kind: "points", title: "Build it right", points: ["Make the trigger specific so it only fires when you mean it", "Check the two tools already connect before you commit", "Start with one trigger and one action"] },
      { kind: "example", title: "Broad triggers misfire", visual: { type: "beforeAfter", before: "Any email arrives", after: "An email arrives with the subject 'Invoice'", labels: ["Too broad", "Specific"] } },
      { kind: "try", title: "Write one sentence", task: "Describe a task from your list as: When [specific trigger], then [specific action].", minutes: 2 },
      { kind: "takeaway", line: "One trigger. One action. Specific beats clever." },
    ],
    checks: [
      c("Why should a trigger usually be specific?", ["A broad trigger can fire on events you did not mean to catch", "Specific triggers are cheaper", "It looks neater"], 0, "Specific triggers avoid surprise actions."),
      c("What is a trigger?", ["An event the tool can detect", "A final result", "A password"], 0, "Triggers start the workflow: a submission, an email, a new row."),
      c("How should your first automation be built?", ["As complex as possible", "One trigger and one action", "With branching logic"], 1, "A simple one you finish beats a clever one you abandon."),
    ],
  },
  "ai-automation-for-everyday-work/ai-inside-a-workflow": {
    module: "Module 2: Build and trust",
    slides: [
      { kind: "hook", title: "AI as a step, not just a chat.", sub: "Let it do one job inside the workflow." },
      { kind: "idea", title: "An AI step sorting support tickets", visual: { type: "flow", steps: ["A ticket arrives", "AI sorts it: billing, bug or question", "The right person is notified"] } },
      { kind: "points", title: "What makes an AI step reliable", points: ["Give it a narrow, specific instruction", "It can be confidently wrong, so check it", "Best for sorting, first drafts and pulling out fields"] },
      { kind: "example", title: "Constrain the instruction", visual: { type: "beforeAfter", before: "Summarize this.", after: "Summarize this in exactly two sentences. End with the action the customer needs.", labels: ["Open ended", "Constrained"] } },
      { kind: "try", title: "Write one workflow instruction", task: "Write a specific, constrained instruction an AI step could follow for a real task of yours.", minutes: 3 },
      { kind: "takeaway", line: "Narrow instructions give steady results." },
    ],
    checks: [
      c("Why are specific instructions better for an AI step?", ["They give consistent output that downstream steps can use", "They are shorter", "AI prefers them"], 0, "Consistent format makes the next step reliable."),
      c("What is the sneaky risk of an AI step?", ["It crashes loudly", "A confident but wrong answer", "It is too slow"], 1, "Wrong answers look as polished as right ones, so you must check."),
      c("Which is a good job for an AI step?", ["Final legal decisions", "Sorting incoming messages into categories", "Moving large payments"], 1, "Low risk sorting and drafting suit AI steps."),
    ],
  },
  "ai-automation-for-everyday-work/testing-and-trusting": {
    module: "Module 2: Build and trust",
    slides: [
      { kind: "hook", title: "A silent failure is worse than no automation." },
      { kind: "points", title: "How to trust one", points: ["Test with odd data first: blanks, duplicates, strange formats", "For anything that matters, start in notify only mode", "Build a visible way to see failures"] },
      { kind: "example", title: "Notify, then act", visual: { type: "flow", steps: ["Week 1 to 2: it tells you what it would do", "You check it is right", "Then let it act on its own"] } },
      { kind: "example", title: "Before you trust it", visual: { type: "checklist", title: "Your pre flight check", items: ["Tested a blank field", "Tested a duplicate", "Ran in notify only mode", "Added a weekly failure summary"] } },
      { kind: "try", title: "Pick your edge case", task: "For an automation idea of yours, write one unusual case you would test first, such as a blank field or a duplicate.", minutes: 2 },
      { kind: "takeaway", line: "Test the strange cases. Make failure visible." },
    ],
    checks: [
      c("Why start in 'notify, do not act' mode?", ["You build confidence before giving it control", "It is faster", "It is free"], 0, "You can see its judgment without any real consequences."),
      c("What makes a silent failure so risky?", ["You keep assuming it is working", "It is expensive", "It is loud"], 0, "A quietly broken automation can fail for weeks."),
      c("Why add a log or summary of runs?", ["Failures become visible without digging", "It looks professional", "Tools require it"], 0, "'40 runs, 2 failed' is easy to act on."),
    ],
  },
  "ai-automation-for-everyday-work/picking-first-project": {
    module: "Module 3: Start",
    slides: [
      { kind: "hook", title: "Start small enough to finish." },
      { kind: "idea", title: "A good first project and a bad one", visual: { type: "compare", items: [{ title: "Good first project", tone: "good", points: ["One trigger", "Low stakes if it breaks", "Done in an afternoon"] }, { title: "Bad first project", tone: "warn", points: ["Three tools and branching", "Touches money or clients", "Never gets finished"] }] } },
      { kind: "example", title: "Great starter ideas", visual: { type: "checklist", items: ["New form entry goes into a sheet", "A message when an important email arrives", "A reminder before a deadline"] } },
      { kind: "points", title: "Then, the discipline", points: ["Use it for two weeks before building another", "A few trusted automations beat a pile of half working ones"] },
      { kind: "try", title: "Choose yours this week", task: "Pick one low stakes, single trigger automation you could build this week. Write the trigger and the action.", minutes: 3 },
      { kind: "takeaway", line: "Finish one. Trust it. Then build the next." },
    ],
    checks: [
      c("Why is a low stakes single trigger a better first project?", ["You can finish it and a failure costs little", "It saves the most time", "It looks impressive"], 0, "Easy wins build skill without risk."),
      c("What should you do after finishing your first automation?", ["Build ten more at once", "Use it for two weeks first", "Delete it"], 1, "Using it reveals problems early."),
      c("Which is a good first automation?", ["A multi tool workflow with conditions", "A form entry added to a sheet", "An automatic payment sender"], 1, "Simple, useful and low risk."),
    ],
  },
};
