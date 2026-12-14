import type { Lesson } from "./types";

// Pilot: Module 1 of Career Readiness taught as slides. Text with { ng, gl } changes with the learner's location.
const M1 = "Module 1: Start here";
type Extra = Pick<Lesson, "module" | "slides" | "checks">;

export const PILOT_SLIDES: Record<string, Extra> = {
  "career-readiness-job-search-mastery/intro-how-to-use-this-course": {
    module: M1,
    slides: [
      { kind: "hook", title: "Five parts. One finished application kit.", sub: "Here is the plan, in two minutes." },
      { kind: "idea", title: "Your roadmap", visual: { type: "roadmap", stops: [{ label: "Foundations", sub: "What a resume is for" }, { label: "Build the resume", sub: "Every section" }, { label: "Tailor it", sub: "For each job" }, { label: "Support documents", sub: "Cover letter, LinkedIn" }, { label: "Job search system", sub: "Find, apply, follow up" }] }, caption: "Each part builds on the one before." },
      { kind: "points", title: "How to get the most from it", points: ["Do every Try this step. That is where the change happens.", "Go in order the first time through.", "Come back after you write your first real bullet."] },
      { kind: "example", title: "Three myths we will fix", visual: { type: "myths", items: [{ myth: "Longer sounds more impressive", truth: "A scannable page beats a long one" }, { myth: "One resume fits every job", truth: "Tailor it for each role" }, { myth: { ng: "Just send it to everyone you can find", gl: "Applying to more jobs always wins" }, truth: "Targeting and follow up beat volume" }] } },
      { kind: "try", title: "Which myth did you believe?", task: "Write down the myth you believed most. You will see it again in a later lesson.", minutes: 1 },
      { kind: "takeaway", line: "Skipped exercises do not change resumes. Do the Try this." },
    ],
    checks: [
      { question: "Why does skipping around usually give weaker results?", options: ["The parts build on each other", "Lessons expire", "Order does not matter at all"], correct: 0, explain: "Each part uses what the last one built, so the order matters at first." },
      { question: "A friend says: send the same resume to every job. What does this course say?", options: ["Great, it saves time", "Tailor it for each role", "Only tailor the cover letter"], correct: 1, explain: "Tailoring is one of the biggest levers you have." },
      { question: "What is the best use of each Try this step?", options: ["Skip it if you are busy", "Do it, because that is where change happens", "Read it twice instead"], correct: 1, explain: "Doing the step is what turns knowledge into a better resume." },
    ],
  },

  "career-readiness-job-search-mastery/what-a-resume-is-for": {
    module: M1,
    slides: [
      { kind: "hook", title: "A resume has one job.", sub: "Earn a conversation." },
      { kind: "idea", title: "Someone scans yours in about six seconds", visual: { type: "scan" }, caption: { ng: "One graduate job in Nigeria can draw hundreds of applications, so the first look is brief.", gl: "One job posting can draw hundreds of applications, so the first look is brief." } },
      { kind: "points", title: "What a good resume does", points: ["Lets a stranger guess your role in six seconds", "Shows how senior you are", "Makes them want a closer look"] },
      { kind: "idea", title: "Two readers, not one", visual: { type: "flow", steps: ["Your resume", "Software reads it into fields", "A person scans it in seconds"] }, caption: "Write for both. Clean structure helps both." },
      { kind: "example", title: "A marketing document, not a legal record", visual: { type: "compare", items: [{ title: "A record", tone: "warn", points: ["Everything you ever did", "Every job, every duty"] }, { title: "A marketing document", tone: "good", points: ["What helps this reader decide", "The strongest proof first"] }] }, caption: "Editing is honest. Making things up is not." },
      { kind: "try", title: "The six second test", task: "Look at your resume for six seconds. Look away. Write what you remember. Is it what you want them to remember?", minutes: 2 },
      { kind: "takeaway", line: "Ask of every line: does it help this reader decide I am worth a conversation?" },
    ],
    checks: [
      { question: "About how long does a first scan of a resume usually take?", options: ["Around six seconds", "Around six minutes", "Around thirty seconds"], correct: 0, explain: "First scans are very short, which is why the top of the page matters most." },
      { question: "Leaving an old, unrelated job off your resume is...", options: ["Dishonest", "Editing", "Against the rules"], correct: 1, explain: "Choosing what to include is editing. Inventing things is the line you must never cross." },
      { question: "What should you never do on a resume?", options: ["Remove irrelevant details", "Put the strongest proof first", "Make up experience"], correct: 2, explain: "Fabrication gets found out and costs you the job and your reputation." },
    ],
  },

  "career-readiness-job-search-mastery/how-ats-really-works": {
    module: M1,
    slides: [
      { kind: "hook", title: "The ATS is not a robot judge.", sub: "It is a filing and search system." },
      { kind: "idea", title: "What really happens to your resume", visual: { type: "flow", steps: ["You upload it", "Software reads it into fields", "A recruiter searches and filters", "A person decides"] }, caption: "Almost always, a human makes the call." },
      { kind: "points", title: "What it does not do", points: ["No secret score that auto rejects you", "It does not punish small formatting slips", "The real risk: your details get read wrong"] },
      { kind: "example", title: "Layout that helps and hurts", visual: { type: "compare", items: [{ title: "Reads well", tone: "good", points: ["One column", "Standard headings", "Plain fonts"] }, { title: "Reads badly", tone: "warn", points: ["Text boxes and columns", "Details in headers", "Creative headings"] }] } },
      { kind: "example", title: "Keywords: honest beats stuffed", visual: { type: "beforeAfter", before: "Excel Excel Excel (hidden in white text)", after: "Built Excel reports for a 12 person sales team", labels: ["Stuffed", "Honest"] } },
      { kind: "try", title: "Simplify your layout", task: "Check your resume for columns, text boxes and details in the header. Note what to simplify.", minutes: 3 },
      { kind: "takeaway", line: "Write clearly for the software and the human. Both reward clean structure." },
    ],
    checks: [
      { question: "Which layout is safest for software to read?", options: ["Two columns with text boxes", "One column with standard headings", "A graphic with icons"], correct: 1, explain: "Simple structure keeps your details in the right fields." },
      { question: "In most hiring teams, who makes the final call?", options: ["The software, automatically", "A person", "A random draw"], correct: 1, explain: "The ATS stores and searches. People decide." },
      { question: "Keyword stuffing means...", options: ["Using terms that match your real experience", "Adding terms or hidden text that is not real", "Using a longer resume"], correct: 1, explain: "Match the job honestly. Hidden or fake keywords backfire." },
    ],
  },

  "career-readiness-job-search-mastery/resume-formats-when-to-use-each": {
    module: M1,
    slides: [
      { kind: "hook", title: "Pick the format that fits your story." },
      { kind: "idea", title: "Three formats", visual: { type: "compare", items: [{ title: "Reverse chronological", tag: "Default", tone: "good", points: ["Latest job first", "Best for most people"] }, { title: "Combination", tag: "Career changers", tone: "ok", points: ["Summary of skills on top", "Then your history"] }, { title: "Functional", tag: "Use with care", tone: "warn", points: ["Groups by skill", "Often raises suspicion"] }] } },
      { kind: "points", title: "Which one are you?", points: ["Steady history in one field: reverse chronological", "Changing careers: combination", { ng: "First job after NYSC or graduation: chronological, with education first", gl: "First job after graduating: chronological, with education first" }] },
      { kind: "example", title: "Why functional backfires", visual: { type: "beforeAfter", before: "Groups skills and hides dates", after: "What is missing from this person?", labels: ["What you hoped", "What the recruiter thinks"] } },
      { kind: "try", title: "Choose your format", task: { ng: "Write your situation (for example, a first job after NYSC) and the format that fits, with one reason.", gl: "Write your situation (for example, a first job after graduating) and the format that fits, with one reason." }, minutes: 2 },
      { kind: "takeaway", line: "When in doubt, use reverse chronological. Career changers, add a combination summary." },
    ],
    checks: [
      { question: "Which format is the safe default for most people?", options: ["Functional", "Reverse chronological", "A design heavy graphic"], correct: 1, explain: "Recruiters and software both expect it, so it reads fastest." },
      { question: "Who benefits most from a combination format?", options: ["Career changers", "Nobody", "Only executives"], correct: 0, explain: "A skills summary on top lets you frame the change before the history starts." },
      { question: "A new graduate with little experience should...", options: ["Hide all dates", "Put education first", "Leave out education"], correct: 1, explain: "When experience is thin, education is your strongest proof, so it goes first." },
    ],
  },
};
