import type { Lesson, LessonCheck } from "./types";

type Extra = Pick<Lesson, "module" | "slides" | "checks">;
const c = (question: string, options: string[], correct: number, explain: string): LessonCheck => ({ question, options, correct, explain });
const M1 = "Module 1: Foundations";

export const SLIDES_DIGITAL_MARKETING: Record<string, Extra> = {
  "digital-marketing-mastery/intro-how-marketing-channels-fit-together": {
    module: M1,
    slides: [
      { kind: "hook", title: "Channels work as a system. Not a pile.", sub: "That is how small teams win." },
      { kind: "idea", title: "Five parts, in a deliberate order", visual: { type: "roadmap", stops: [{ label: "Foundations", sub: "How channels connect, audience, voice" }, { label: "Content and copy" }, { label: "The channels themselves" }, { label: "Measuring what works" }, { label: "Putting it together" }] } },
      { kind: "example", title: "Disconnected versus connected", visual: { type: "compare", items: [{ title: "A pile of tactics", tone: "warn", points: ["A social plan here", "An email plan there", "Ads that connect to neither"] }, { title: "One system", tone: "good", points: ["Social grows your list", "Email brings people back", "Ads reach the people who already know you"] }] } },
      { kind: "points", title: "What this course is not", points: ["Not recycled buzzwords", "Not advice that assumes a big budget", "Not a chase after this month's trend"] },
      { kind: "try", title: "Describe your approach today", task: "Think of a real or imagined product. Write one sentence on how you would describe your marketing approach right now.", minutes: 2 },
      { kind: "takeaway", line: "Connect the channels. One system beats five projects." },
    ],
    checks: [
      c("What is the main problem with treating each channel as a separate project?", ["It misses how channels that feed each other let a small team do far more", "Channels are too expensive", "Separate projects are always cheaper"], 0, "Connected channels multiply a small team's effort."),
      c("This course is built around...", ["What is achievable with limited time and money", "Large budgets", "The newest trend each month"], 0, "Principles last longer than platforms."),
      c("What is the best way to use the channels section later?", ["Use every channel covered", "Choose deliberately which ones fit you", "Skip it"], 1, "Part of the value is knowing what to leave out."),
    ],
  },
  "digital-marketing-mastery/understanding-your-audience-first": {
    module: M1,
    slides: [
      { kind: "hook", title: "Audience first. Channel second." },
      { kind: "idea", title: "The most common marketing mistake", visual: { type: "beforeAfter", before: "We should be on TikTok.", after: "Who exactly are we trying to reach, and where do they already spend time?", labels: ["Channel first", "Audience first"] }, caption: "A channel is only a place to reach people." },
      { kind: "points", title: "A real customer profile is specific", points: ["Everyone is not an audience", "Who has the problem you solve, and what do they search for?", "Where do they already spend time?"] },
      { kind: "example", title: "Who you wish versus who you have", visual: { type: "compare", items: [{ title: "The imagined customer", tone: "warn", points: ["More affluent, more glamorous", "Marketing that misses the real buyer"] }, { title: "The real customer", tone: "good", points: [{ ng: "Look at who actually messages you on WhatsApp or buys from you", gl: "Look at who actually buys, replies and asks questions" }, "Even small data beats a guess"] }] } },
      { kind: "try", title: "Write one profile", task: "Write one paragraph about the single most specific kind of person you want to reach: their problem, what they search for and where they spend time.", minutes: 5 },
      { kind: "takeaway", line: "Talk to real customers. Their words become your copy." },
    ],
    checks: [
      c("What is the most useful thing to learn from talking to real customers?", ["The exact language they use for their own problem", "Their favourite colour", "Your competitors' prices"], 0, "Their words are the copy that will resonate with the next person."),
      c("Why is 'everyone' a weak audience?", ["It gives you nothing specific to write or target", "It is too small", "It costs more"], 0, "Specific audiences make every later decision easier."),
      c("What should come before choosing a channel?", ["Knowing who you are trying to reach and where they are", "Buying ads", "A logo"], 0, "Audience understanding drives channel choice."),
    ],
  },
  "digital-marketing-mastery/brand-voice-and-positioning": {
    module: M1,
    slides: [
      { kind: "hook", title: "Two businesses. Same product. Different feeling." },
      { kind: "idea", title: "Voice and positioning", visual: { type: "compare", items: [{ title: "Voice", tone: "ok", points: ["How you sound", "Direct, warm, a little dry", "Built by repetition"] }, { title: "Positioning", tone: "ok", points: ["Why choose you specifically", "Specific, not 'great quality and service'"] }] } },
      { kind: "example", title: "The swap test", visual: { type: "beforeAfter", before: "We offer great quality and great service.", after: "Swap in a competitor's name. If it still reads as true, it is not positioning yet.", labels: ["Generic", "The test"] } },
      { kind: "points", title: "Define your voice in three steps", points: ["Pick three or four adjectives for how you should sound", "Write a sentence that sounds like you for each", "Write one you would never say. That draws the line."] },
      { kind: "try", title: "Three adjectives", task: "Choose three adjectives for your brand voice. For each, write one sentence that sounds like you and one that definitely does not.", minutes: 5 },
      { kind: "takeaway", line: "Sound the same everywhere, and be specific about why." },
    ],
    checks: [
      c("What is a useful test for whether positioning is specific?", ["Would swapping in a competitor's name still read as true?", "Does it use long words?", "Is it on the homepage?"], 0, "If a competitor could say it, it is generic."),
      c("Why is voice built through repetition?", ["Recognition comes from consistency over many pieces of content", "One great post is enough", "Customers read everything"], 0, "A consistent voice across channels builds trust."),
      c("Why are the 'would never say' examples so useful?", ["They draw a real boundary around the voice", "They are funny", "They are required"], 0, "Boundaries make a voice usable."),
    ],
  },
};
