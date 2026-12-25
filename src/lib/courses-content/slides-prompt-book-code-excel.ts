import type { Lesson, LessonCheck } from "./types";

type Extra = Pick<Lesson, "module" | "slides" | "checks">;
const c = (question: string, options: string[], correct: number, explain: string): LessonCheck => ({ question, options, correct, explain });

export const SLIDES_PROMPT_BOOK_CODE_EXCEL: Record<string, Extra> = {
  // ---------------- Prompt Engineering Essentials ----------------
  "prompt-engineering-essentials/why-quality-varies": {
    module: "Module 1: Basics",
    slides: [
      { kind: "hook", title: "One bad answer rarely means a bad AI.", sub: "Usually it was the prompt." },
      { kind: "idea", title: "Vague in, vague out", visual: { type: "beforeAfter", before: "Write me a marketing email.", after: "Write a 150 word email announcing 20% off winter boots to existing customers. Warm, not salesy.", labels: ["Vague", "Specific"] }, caption: "Specifics remove the guesswork the AI would otherwise do for you." },
      { kind: "points", title: "Think like a manager of a new hire", points: ["A new employee does not know your business yet", "Ask: what would they need to know that I have not said?", "Fill that gap before you press send"] },
      { kind: "example", title: "Same idea, with a new hire", visual: { type: "beforeAfter", before: "Handle the customer emails.", after: "Reply to billing complaints in a calm tone. Offer a refund if the order is under 30 days old.", labels: ["Gives nothing to go on", "Gives a real job"] } },
      { kind: "try", title: "Add three details", task: "Take a vague request you might give an AI, such as 'write me a bio'. Rewrite it with at least three specifics.", minutes: 3 },
      { kind: "takeaway", line: "Ask what a new employee would need to know. Then say it." },
    ],
    checks: [
      c("Why can the same AI give very different quality answers to similar requests?", ["Specific prompts remove guesswork the model must otherwise fill in", "The model changes mood", "Longer is always better"], 0, "The less you specify, the more the AI has to guess."),
      c("What is a good habit before sending a prompt?", ["Ask what a new employee would need to know", "Add more adjectives", "Send it twice"], 0, "The gap between mediocre and good answers is usually missing context."),
      c("One disappointing answer most likely means...", ["The AI is bad at this topic", "The prompt probably lacked detail", "You should stop using AI"], 1, "Improve the prompt before blaming the model."),
    ],
  },
  "prompt-engineering-essentials/giving-context": {
    module: "Module 1: Basics",
    slides: [
      { kind: "hook", title: "The AI knows nothing about you.", sub: "Tell it, every time." },
      { kind: "idea", title: "Four kinds of context that matter most", visual: { type: "checklist", items: ["Who the output is for", "What the goal is", "What tone you want", "One hard limit (length, format, topic)"] } },
      { kind: "points", title: "Two shortcuts", points: ["Role framing: 'You are an experienced nurse explaining this to a worried new parent'", "Show an example of the tone or format you want", "Context lasts inside one conversation, not forever"] },
      { kind: "example", title: "Role framing in action", visual: { type: "beforeAfter", before: "Explain this to me.", after: "You are a pediatric nurse explaining this to a worried new parent. Stay calm and keep it under 120 words.", labels: ["Generic", "Shaped"] } },
      { kind: "try", title: "Add all four", task: "Pick something you want an AI to write. Add audience, goal, tone and one hard limit, then compare with a plain version.", minutes: 4 },
      { kind: "takeaway", line: "Audience, goal, tone, one limit." },
    ],
    checks: [
      c("Why does role framing work so well?", ["It supplies audience, tone and vocabulary context all at once", "It makes the AI smarter", "It is shorter"], 0, "One sentence of role gives a lot of context."),
      c("What does an AI remember about your business between separate chats?", ["Everything", "Only what you tell it in the conversation", "Your whole history"], 1, "Treat each new conversation as a fresh start."),
      c("What is an underused form of context?", ["A longer greeting", "One or two examples of what you want", "Capital letters"], 1, "Showing is often clearer than describing."),
    ],
  },
  "prompt-engineering-essentials/asking-for-format": {
    module: "Module 2: Techniques",
    slides: [
      { kind: "hook", title: "A good answer in the wrong format is still work." },
      { kind: "idea", title: "Say what shape you want", visual: { type: "compare", items: [{ title: "No format given", tone: "warn", points: ["A long block of text", "You trim and restructure it"] }, { title: "Format given", tone: "good", points: ["A table: Task, Owner, Due date", "Ready to paste and use"] }] } },
      { kind: "points", title: "Three things to name", points: ["The structure: bullets, a table, numbered steps", "The length: a word or character count", "The destination: plain text, markdown, headings"] },
      { kind: "example", title: "Constrain the output", visual: { type: "beforeAfter", before: "Summarize this report.", after: "Summarize this in 5 bullets, 15 words each. Then one line: the decision needed.", labels: ["Open ended", "Constrained"] } },
      { kind: "try", title: "Add a format line", task: "Take a request you might make and add a specific format instruction: a word count, a table or a numbered list.", minutes: 2 },
      { kind: "takeaway", line: "Name the structure and the length." },
    ],
    checks: [
      c("Why does a length limit save editing time?", ["Without one, answers often run longer than needed", "Short answers are always better", "It is required"], 0, "Models default to thorough, which you then trim."),
      c("What should you do for something you will reuse as a template?", ["Ask for the exact structure you will paste it into", "Ask for a long answer", "Skip the format"], 0, "Matching the destination saves restructuring."),
      c("Which request names a format?", ["Tell me about sales", "Give me a table with Task, Owner and Due date", "Write something good"], 1, "Named columns leave nothing to guess."),
    ],
  },
  "prompt-engineering-essentials/iterating-not-restarting": {
    module: "Module 3: Improve",
    slides: [
      { kind: "hook", title: "Do not start over. Steer." },
      { kind: "idea", title: "The improvement loop", visual: { type: "flow", steps: ["First draft", "Say specifically what is off", "Better draft", "Repeat once or twice"] }, caption: "The conversation remembers. You do not need to re-explain." },
      { kind: "points", title: "Feedback that works", points: ["Be specific about the gap", "Break big asks into steps: outline first, then sections", "Keep going in the same conversation"] },
      { kind: "example", title: "Try again versus real feedback", visual: { type: "beforeAfter", before: "Try again.", after: "Too formal. Make it sound like a quick note to a colleague, and cut it to 80 words.", labels: ["Gives nothing", "Gives a target"] } },
      { kind: "try", title: "Write the feedback you should have given", task: "Think of an AI answer that missed. Write the specific feedback that would have fixed it.", minutes: 3 },
      { kind: "takeaway", line: "Tell it what to change. Not just that it is wrong." },
    ],
    checks: [
      c("Why does specific feedback beat 'try again'?", ["It gives the model a concrete gap to close", "It is shorter", "It is more polite"], 0, "Specific feedback points the next draft in the right direction."),
      c("For a complex task, what usually works better than one giant prompt?", ["Smaller steps across a conversation", "Making it longer", "Starting a new chat each time"], 0, "Approve an outline, then ask for the content."),
      c("Within one conversation, the AI...", ["Forgets everything", "Carries context forward", "Needs the prompt repeated"], 1, "That is what makes iteration effective."),
    ],
  },
  "prompt-engineering-essentials/common-mistakes": {
    module: "Module 3: Improve",
    slides: [
      { kind: "hook", title: "Four quiet mistakes that waste your time." },
      { kind: "idea", title: "The mistake and the fix", visual: { type: "myths", items: [{ myth: "Stacking many asks in one prompt", truth: "One task at a time" }, { myth: "Forgetting to say who it is for", truth: "State the audience" }, { myth: "Trusting a confident answer", truth: "Check facts and numbers" }, { myth: "Never giving an example", truth: "Paste one example" }] } },
      { kind: "points", title: "Verify what matters", points: ["AI can state wrong facts with total confidence", "Always check numbers, names and anything with consequences", "Ask it to flag what it is unsure about"] },
      { kind: "example", title: "Split the stack", visual: { type: "beforeAfter", before: "Write this email, suggest three subject lines, check the tone, and shorten it.", after: "Write this email. (Then, one by one: subject lines, tone check, shorter version.)", labels: ["Rushed and uneven", "Strong at each step"] } },
      { kind: "try", title: "Audit one prompt", task: "Look at a recent prompt. Did it stack asks? Did it name the audience? Fix one thing.", minutes: 3 },
      { kind: "takeaway", line: "One ask at a time. Verify what matters." },
    ],
    checks: [
      c("Why is stacking many asks into one prompt often counterproductive?", ["It tends to produce a rushed, uneven attempt at all of them", "It costs more", "AI refuses it"], 0, "You get a mediocre result at everything instead of a strong result at one."),
      c("What is a key habit with AI facts and numbers?", ["Trust them if they sound confident", "Check anything with real consequences", "Ask twice"], 1, "Confident does not mean correct."),
      c("Which small addition often improves a result a lot?", ["An example of what you want", "A longer greeting", "More adjectives"], 0, "One example removes a lot of ambiguity."),
    ],
  },

  // ---------------- AI Illustrated Book Design ----------------
  "ai-illustrated-book-design/what-this-involves": {
    module: "Module 1: Plan",
    slides: [
      { kind: "hook", title: "Making the book is mostly consistency work." },
      { kind: "idea", title: "The five stages", visual: { type: "roadmap", stops: [{ label: "Manuscript built for pictures" }, { label: "Character design" }, { label: "Illustrations, page by page" }, { label: "Layout" }, { label: "Publishing plan" }] } },
      { kind: "example", title: "What surprises most people", visual: { type: "stat", value: "3x longer", label: "than expected. The slow part was making 24 pictures look like one book." } },
      { kind: "points", title: "Set honest expectations", points: ["Keeping a character's face and outfit identical is genuinely hard", "Expect some manual cleanup", "A finished book needs structure, trim size and a publishing plan"] },
      { kind: "try", title: "Name your hardest stage", task: "Write the five stages. Next to each, note which will be hardest for you and why.", minutes: 3 },
      { kind: "takeaway", line: "A folder of pretty pictures is not a book." },
    ],
    checks: [
      c("What is the most underestimated challenge in an AI illustrated book?", ["Keeping a character consistent across many pictures", "Writing the title", "Choosing a font"], 0, "Consistency across separate generations is the hard part."),
      c("A finished book is...", ["A folder of images", "A manuscript, design decisions and a publishing plan", "Just text"], 1, "Structure and planning turn images into a book."),
      c("What is a healthy attitude to cleanup?", ["It means you failed", "It is a normal part of the process", "It is never needed"], 1, "Even good techniques need small edits."),
    ],
  },
  "ai-illustrated-book-design/writing-for-picture-books": {
    module: "Module 2: Story",
    slides: [
      { kind: "hook", title: "Leave room for the pictures." },
      { kind: "idea", title: "Words and pictures share the work", visual: { type: "compare", items: [{ title: "Text explains everything", tone: "warn", points: ["Crowded pages", "Pictures just decorate"] }, { title: "Pictures carry meaning", tone: "good", points: ["Short text", "The illustration shows the feeling"] }] } },
      { kind: "points", title: "The picture book shape", points: ["12 to 16 spreads, each one small beat of the story", "One or two sentences per spread", "End each page turn on a small hook"] },
      { kind: "example", title: "Show, do not tell", visual: { type: "beforeAfter", before: "She was scared of the dark forest.", after: "The trees leaned in. (The picture shows her gripping her lantern.)", labels: ["Tells", "Shows"] } },
      { kind: "try", title: "Rewrite one page", task: "Take one scene and rewrite it in one or two sentences for a single spread, leaving something specific for the picture to show.", minutes: 4 },
      { kind: "takeaway", line: "Say less. Let the picture say the rest." },
    ],
    checks: [
      c("Why should picture book text be shorter per page than normal prose?", ["A crowded page competes with the illustration", "Children dislike words", "Printing is cheaper"], 0, "The text and picture should work together."),
      c("A spread is...", ["One sentence", "The two facing pages a reader sees at once", "The cover"], 1, "Plan the story in spreads."),
      c("How should a page turn ideally end?", ["With the full ending", "With a small hook that makes you turn", "With a summary"], 1, "A hook makes turning the page feel necessary."),
    ],
  },
  "ai-illustrated-book-design/consistent-characters": {
    module: "Module 3: Illustrate",
    slides: [
      { kind: "hook", title: "Same character. Twenty pictures." },
      { kind: "idea", title: "Write a character sheet first", visual: { type: "checklist", title: "Describe all of this in words", items: ["Hair style and color", "Exact outfit and its colors", "Distinguishing features", "Approximate age and build"] } },
      { kind: "points", title: "Keep it identical", points: ["Reuse the exact description, word for word, in every prompt", "Use reference images or character lock features if your tool has them", "Expect some small manual cleanup"] },
      { kind: "example", title: "Small wording changes, big visual changes", visual: { type: "beforeAfter", before: "a little girl with curly hair... then: a young child with dark curls", after: "The exact same description pasted into every prompt", labels: ["Paraphrased each time", "Same words every time"] } },
      { kind: "try", title: "Write a character sheet", task: "Write a full, specific description of a character, detailed enough that someone else could draw them the same way.", minutes: 5 },
      { kind: "takeaway", line: "Copy, paste, repeat. Do not paraphrase." },
    ],
    checks: [
      c("Why reuse the exact same character description in every prompt?", ["Small wording changes can produce noticeably different results", "It is faster to type", "Tools require it"], 0, "Different wording can change the whole look."),
      c("What should come first?", ["Generate pages", "A detailed written character description", "Pick the font"], 1, "A detailed description is your anchor."),
      c("What do reference images do?", ["Anchor the style from one image to the next", "Slow things down", "Change the story"], 0, "They keep the look steady."),
    ],
  },
  "ai-illustrated-book-design/layout-text-and-art": {
    module: "Module 4: Layout and publish",
    slides: [
      { kind: "hook", title: "Text and art should not fight." },
      { kind: "idea", title: "Where the words go", visual: { type: "compare", items: [{ title: "Over the busy part", tone: "warn", points: ["Hard to read", "Competes with the picture"] }, { title: "In calm negative space", tone: "good", points: ["Plain sky, empty wall", "Readable and balanced"] }] } },
      { kind: "points", title: "Keep it calm and consistent", points: ["Use one or two fonts, at a fairly steady size", "Match the mood of the words to the picture", "Check this on every page on purpose"] },
      { kind: "example", title: "Mood match", visual: { type: "beforeAfter", before: "A cheerful sentence on a gloomy picture", after: "A cheerful sentence on a bright picture", labels: ["Mismatch", "Match"] } },
      { kind: "try", title: "Find the empty space", task: "Look at an illustration and point to the natural empty space where text could sit.", minutes: 2 },
      { kind: "takeaway", line: "Put words where the picture rests." },
    ],
    checks: [
      c("Why place text over natural empty space?", ["It stays readable without fighting the illustration", "It is faster", "Printers require it"], 0, "Negative space keeps both elements clear."),
      c("What makes a picture book look professional?", ["A new font every page", "Consistent fonts and sizes", "Very small text"], 1, "Consistency reads as calm and professional."),
      c("What else should line up on a page?", ["Page numbers only", "The mood of the text and the picture", "The page count"], 1, "A mismatch in mood feels wrong to readers."),
    ],
  },
  "ai-illustrated-book-design/file-to-published-book": {
    module: "Module 4: Layout and publish",
    slides: [
      { kind: "hook", title: "Finished pictures are not a finished file." },
      { kind: "idea", title: "Check before you export", visual: { type: "checklist", items: ["Trim size", "Bleed margins", "Image resolution for print", "File format the platform wants", "A cover that works as a small thumbnail"] } },
      { kind: "points", title: "Do not skip these", points: ["Check the platform's current AI disclosure and content policies", "Platform rules change, so read them directly", "Plan at least one full proof read, ideally a printed copy"] },
      { kind: "example", title: "The path to a published book", visual: { type: "flow", steps: ["Layout done", "Check platform rules", "Export the files", "Proof copy", "Publish"] } },
      { kind: "try", title: "Look up one platform", task: "Find the current cover and interior file requirements for one publishing platform and write down the key numbers.", minutes: 5 },
      { kind: "takeaway", line: "Read the platform rules. Print a proof." },
    ],
    checks: [
      c("Why check a platform's requirements directly?", ["They vary by platform and change over time", "General advice is always right", "They never change"], 0, "Always read the current rules."),
      c("What does a cover have to do?", ["Work as a small online thumbnail as well as in print", "Contain all the story", "Use tiny text"], 0, "Bold and simple works at any size."),
      c("Why get a physical proof?", ["Errors invisible on screen show up in print", "It is required", "It is cheaper"], 0, "Proofs catch problems screens hide."),
    ],
  },

  // ---------------- Introduction to Programming ----------------
  "introduction-to-programming/what-programming-is": {
    module: "Module 1: Ideas",
    slides: [
      { kind: "hook", title: "Programming is precise instructions.", sub: "It is a skill, not a talent." },
      { kind: "idea", title: "How it works", visual: { type: "flow", steps: ["You write exact steps", "The computer follows them literally", "You fix the gaps"] }, caption: "Humans fill gaps with common sense. Computers cannot." },
      { kind: "example", title: "Vague versus exact", visual: { type: "beforeAfter", before: "Make tea.", after: "1. Fill the kettle with 500 ml of water. 2. Boil it. 3. Put a tea bag in a cup. 4. Pour the water. 5. Wait 3 minutes.", labels: ["Humans understand", "A computer needs"] } },
      { kind: "points", title: "What to remember", points: ["The skill is breaking things into small, exact, ordered steps", "Feeling confused at the start is normal", "It is learnable with practice"] },
      { kind: "try", title: "Write the steps", task: "Write the exact steps to make a cup of tea for someone who has never seen tea, water or a cup.", minutes: 5 },
      { kind: "takeaway", line: "Small. Exact. In order." },
    ],
    checks: [
      c("What is the core skill programming requires?", ["Breaking tasks into small, exact, ordered steps", "Being naturally gifted at maths", "Typing fast"], 0, "It is learnable through practice."),
      c("Early confusion in programming means...", ["You are bad at it", "It is a normal part of learning", "You should stop"], 1, "Almost everyone feels this at first."),
      c("Why must instructions be so precise?", ["Computers follow them literally without common sense", "Computers are slow", "It is a rule"], 0, "A computer does exactly what you wrote."),
    ],
  },
  "introduction-to-programming/variables-and-steps": {
    module: "Module 2: Building blocks",
    slides: [
      { kind: "hook", title: "A variable is a labeled box." },
      { kind: "idea", title: "Reassigning replaces the old value", visual: { type: "code", lines: ["age = 25", "age = 26", "print(age)   # shows 26"] }, caption: "The old value 25 is gone." },
      { kind: "points", title: "Why variables matter", points: ["They let a program remember things between steps", "Code runs top to bottom, one line after another", "Reassigning overwrites the old value"] },
      { kind: "example", title: "Follow the score", visual: { type: "code", lines: ["score = 0", "score = score + 10", "score = score + 5", "print(score)   # 15"] } },
      { kind: "try", title: "Trace it by hand", task: "Write each step of what happens to score when you set it to 0, add 10, then add 5. Track the exact value after each line.", minutes: 3 },
      { kind: "takeaway", line: "A variable holds one value at a time." },
    ],
    checks: [
      c("What happens when you reassign a variable?", ["The new value replaces the old one", "Both values are kept", "An error appears"], 0, "The old value is discarded."),
      c("Why do programs need variables?", ["To remember information between steps", "To look nicer", "To run faster"], 0, "Without storage a program could only react to the moment."),
      c("In what order does code normally run?", ["Random", "Top to bottom", "Bottom to top"], 1, "Unless something redirects it, line by line from the top."),
    ],
  },
  "introduction-to-programming/conditionals-and-loops": {
    module: "Module 2: Building blocks",
    slides: [
      { kind: "hook", title: "Decide. Then repeat." },
      { kind: "idea", title: "A conditional makes a decision once", visual: { type: "code", lines: ["temperature = -2", "if temperature < 0:", "    print('It is freezing')", "else:", "    print('Not freezing')"] } },
      { kind: "points", title: "Two different jobs", points: ["An if statement checks once and moves on", "A loop repeats steps again and again", "They combine constantly in real programs"] },
      { kind: "example", title: "A loop with a decision inside", visual: { type: "code", lines: ["scores = [72, 41, 88]", "for score in scores:", "    if score >= 50:", "        print('Pass')"] } },
      { kind: "try", title: "Spot the pair", task: "Describe a real life scenario that needs both a loop and a conditional, such as checking every item in a list against a rule.", minutes: 3 },
      { kind: "takeaway", line: "If decides once. A loop repeats." },
    ],
    checks: [
      c("What is the key difference between a conditional and a loop?", ["A conditional makes a one time decision, a loop repeats steps", "They are the same", "A loop only runs once"], 0, "One chooses. The other repeats."),
      c("Why are these two tools essential?", ["Without them a program does the same fixed steps every time", "They make code shorter only", "They are optional extras"], 0, "They let programs react and repeat."),
      c("What does an if statement do on its own?", ["Checks once and moves on", "Repeats forever", "Stops the program"], 0, "It does not repeat unless inside a loop."),
    ],
  },
  "introduction-to-programming/debugging-without-panic": {
    module: "Module 3: Work like a developer",
    slides: [
      { kind: "hook", title: "Every programmer debugs. Constantly." },
      { kind: "idea", title: "A calm debugging routine", visual: { type: "flow", steps: ["Read the error slowly", "Check your most recent change", "Print values to see what is real", "Take a short break"] } },
      { kind: "points", title: "Mindset", points: ["An error message is information, not a verdict", "It often tells you the type of problem and where", "A fresh look after a break catches what tired eyes miss"] },
      { kind: "example", title: "Panic versus calm", visual: { type: "beforeAfter", before: "Delete everything and start over.", after: "Read the error. It names the line. Check the last change.", labels: ["Panic", "Calm"] } },
      { kind: "try", title: "Name your first step", task: "Think of a time something did not work, in any area. Write what your very first troubleshooting step was.", minutes: 2 },
      { kind: "takeaway", line: "Read the message. Check your last change." },
    ],
    checks: [
      c("When code that worked suddenly breaks, what do you check first?", ["The most recent change you made", "Everything at once", "Your computer"], 0, "The newest change is the most likely cause."),
      c("What is an error message?", ["A verdict on your ability", "Useful information about the problem", "A random warning"], 1, "Read it slowly and completely."),
      c("What does printing a variable's value help with?", ["Seeing whether it holds what you expect at that moment", "Making code faster", "Hiding bugs"], 0, "It shows what is really happening."),
    ],
  },
  "introduction-to-programming/what-to-build-next": {
    module: "Module 3: Work like a developer",
    slides: [
      { kind: "hook", title: "Build something small. Without a tutorial." },
      { kind: "idea", title: "Tutorial loops versus real building", visual: { type: "compare", items: [{ title: "Tutorial after tutorial", tone: "warn", points: ["Feels productive", "You never work from a blank file"] }, { title: "Small projects", tone: "good", points: ["You get stuck, then solve it", "That is where skill grows"] }] } },
      { kind: "example", title: "Starter projects", visual: { type: "checklist", items: ["A to do list", "A simple calculator", "A number guessing game"] } },
      { kind: "points", title: "Keep going", points: ["Pick one language and stay with it for a real stretch", "Expect to get stuck often. That is the point.", "Smaller than feels impressive is the right size"] },
      { kind: "try", title: "Choose your project", task: "Write one small, specific project idea you could attempt without a tutorial.", minutes: 3 },
      { kind: "takeaway", line: "Stuck is part of learning. Build anyway." },
    ],
    checks: [
      c("Why can endless tutorials become a trap?", ["They feel productive but do not build the ability to work from a blank file", "They are too hard", "They cost money"], 0, "You must build independently to learn."),
      c("How big should a first project be?", ["Smaller than feels impressive", "As big as possible", "A full app"], 0, "Small projects get finished."),
      c("What is the cost of jumping between languages early on?", ["You reset a lot of the mental progress", "Nothing", "You learn faster"], 0, "Stick with one for a real stretch."),
    ],
  },

  // ---------------- Spreadsheets with Excel ----------------
  "spreadsheets-with-excel/thinking-in-rows-and-columns": {
    module: "Module 1: Foundations",
    slides: [
      { kind: "hook", title: "Structure first. Formulas second." },
      { kind: "idea", title: "One row per record. One column per category.", visual: { type: "sheet", columns: ["Date", "Customer", { ng: "Amount (₦)", gl: "Amount ($)" }], rows: [["01 Mar", "Ada", { ng: "15,000", gl: "40" }], ["02 Mar", "Tunde", { ng: "22,500", gl: "60" }], ["03 Mar", "Grace", { ng: "9,000", gl: "24" }]], highlight: [[0, 0], [0, 1], [0, 2]] }, caption: "Headers in the first row. No merged cells in the data." },
      { kind: "points", title: "Three habits", points: ["No merged cells in the data area. They break sorting and formulas.", "Keep raw data and summaries on separate sheets", "Name your sheets and columns clearly"] },
      { kind: "example", title: "Messy versus clean", visual: { type: "beforeAfter", before: "Merged cells. A sheet called Sheet1.", after: "Clean headers. A sheet called Sales data.", labels: ["Breaks later", "Works later"] } },
      { kind: "try", title: "Audit one sheet", task: "Open a spreadsheet you use. Check for one row per record, clean headers and no merged cells in the data.", minutes: 4 },
      { kind: "takeaway", line: "Good structure prevents most spreadsheet problems." },
    ],
    checks: [
      c("Why do merged cells in a data area cause problems?", ["They break sorting, filtering and formulas", "They look bad", "They use more memory"], 0, "Formulas expect a consistent row and column structure."),
      c("Where should raw data and summaries live?", ["Mixed on one sheet", "On separate sheets", "Anywhere"], 1, "Keep raw data untouched and clean."),
      c("How should a data table be laid out?", ["One row per record, one column per category", "Free form", "Merged headers"], 0, "That is the structure every tool expects."),
    ],
  },
  "spreadsheets-with-excel/formulas-that-do-real-work": {
    module: "Module 2: Formulas",
    slides: [
      { kind: "hook", title: "A handful of formulas does most of the work." },
      { kind: "idea", title: "Three that cover most needs", visual: { type: "compare", items: [{ title: "SUM and AVERAGE", tone: "good", points: ["Totals that update by themselves", "=SUM(B2:B10)"] }, { title: "IF", tone: "ok", points: ["Show different results by condition", "=IF(B2>=50,\"Met\",\"Missed\")"] }, { title: "XLOOKUP", tone: "ok", points: ["Find a match, pull back related info", "Like looking up a customer's email"] }] } },
      { kind: "example", title: "IF in a real sheet", visual: { type: "sheet", columns: ["Rep", "Sales", "Result"], rows: [["Ada", "62", "Met"], ["Tunde", "41", "Missed"], ["Grace", "55", "Met"]], formula: "=IF(B2>=50,\"Met\",\"Missed\")", highlight: [[0, 2]] } },
      { kind: "points", title: "Two habits", points: ["Use formulas for totals so they stay correct as data changes", "When a formula looks wrong, check its range first"] },
      { kind: "try", title: "Name your use", task: "Think of a real task: a total, a threshold flag or matching one list to another. Write which formula fits.", minutes: 3 },
      { kind: "takeaway", line: "Let formulas keep the numbers right for you." },
    ],
    checks: [
      c("Why is a SUM formula better than a typed total?", ["It stays correct as the data changes", "It looks nicer", "It is shorter"], 0, "A typed number goes stale."),
      c("What does IF do?", ["Shows different results depending on a condition", "Adds numbers", "Sorts data"], 0, "It covers a huge share of everyday conditional logic."),
      c("A formula gives a strange result. What do you check first?", ["The range or reference it points to", "Restart Excel", "Delete it"], 0, "Most errors are an out of date or wrong range."),
    ],
  },
  "spreadsheets-with-excel/formatting-for-readability": {
    module: "Module 3: Present and analyse",
    slides: [
      { kind: "hook", title: "Colour should answer a question." },
      { kind: "idea", title: "Decoration versus meaning", visual: { type: "compare", items: [{ title: "Decorative colour", tone: "warn", points: ["Colours that mean nothing", "Busier, not clearer"] }, { title: "Conditional formatting", tone: "good", points: ["Highlights values by a rule", "Over budget turns red by itself"] }] } },
      { kind: "example", title: "Over budget, highlighted automatically", visual: { type: "sheet", columns: ["Item", "Budget", "Actual"], rows: [["Rent", "500", "500"], ["Ads", "200", "310"], ["Tools", "120", "95"]], highlight: [[1, 2]] } },
      { kind: "points", title: "Quick wins", points: ["Format currency as currency, percentages as percentages, dates one way", "Freeze the header row on long sheets", "Do not mix formats in one column"] },
      { kind: "try", title: "Find a rule", task: "Pick a sheet you use. Find one place where a threshold could be highlighted automatically.", minutes: 3 },
      { kind: "takeaway", line: "Format to help the eye find what matters." },
    ],
    checks: [
      c("What makes conditional formatting more useful than decoration?", ["It highlights values by a real rule", "It is prettier", "It is faster to apply"], 0, "It points the eye to what matters."),
      c("What does freezing the header row do?", ["Keeps headers visible while you scroll", "Locks all cells", "Sorts the data"], 0, "It fixes a very common annoyance."),
      c("A column should have...", ["A mix of formats", "One consistent format", "No format"], 1, "Consistency keeps data trustworthy and readable."),
    ],
  },
  "spreadsheets-with-excel/building-a-summary-view": {
    module: "Module 3: Present and analyse",
    slides: [
      { kind: "hook", title: "Raw data is not a report." },
      { kind: "idea", title: "From rows to an answer", visual: { type: "flow", steps: ["Fifty raw rows", "A pivot table groups them", "One clear answer"] }, caption: "A pivot table turns raw data into totals in a few drags." },
      { kind: "example", title: "Total sales by region", visual: { type: "sheet", columns: ["Region", { ng: "Total sales (₦)", gl: "Total sales ($)" }], rows: [["Lagos", { ng: "1,250,000", gl: "3,300" }], ["Abuja", { ng: "840,000", gl: "2,200" }], ["Port Harcourt", { ng: "610,000", gl: "1,600" }]] } },
      { kind: "points", title: "A good summary", points: ["Answers one specific question at a glance", "Has a few clear totals or one simple chart", "Is calm, not twelve questions on one screen"] },
      { kind: "try", title: "Write the one question", task: "Think of a raw data set. Write the one question a summary view should answer.", minutes: 2 },
      { kind: "takeaway", line: "One question. One clear answer." },
    ],
    checks: [
      c("Why is raw data not the same as a useful report?", ["It leaves the analysis to the reader", "It is too short", "It is not accurate"], 0, "A report does the summarising for them."),
      c("What does a pivot table do?", ["Turns a large raw data set into a summary", "Deletes data", "Adds colours"], 0, "Totals by region, averages by agent and so on."),
      c("A good summary view...", ["Answers one specific question at a glance", "Shows every metric", "Is hard to read"], 0, "Focus is what makes it useful."),
    ],
  },
  "spreadsheets-with-excel/common-mistakes": {
    module: "Module 4: Protect",
    slides: [
      { kind: "hook", title: "Four quiet ways spreadsheets break." },
      { kind: "idea", title: "The mistake and the fix", visual: { type: "myths", items: [{ myth: "Typing a number where a formula belongs", truth: "Use a formula so it updates" }, { myth: "Copying a formula and the reference slips", truth: "Use an absolute reference like $E$1" }, { myth: "One file grows into everything", truth: "One purpose per file" }, { myth: "Anyone can overwrite key cells", truth: "Protect headers and formulas" }] } },
      { kind: "example", title: "Absolute versus relative", visual: { type: "sheet", columns: ["Item", "Price", "Tax rate"], rows: [["Soap", "100", "7.5%"], ["Tea", "250", ""], ["Rice", "900", ""]], formula: "=B2*$C$2", highlight: [[0, 2]] }, caption: "The dollar signs keep the tax rate cell fixed when you copy the formula down." },
      { kind: "points", title: "Habits that save you", points: ["Check for typed numbers where a formula should be", "Test a formula after copying it down a column", "Keep files focused and easy to hand over"] },
      { kind: "try", title: "Audit a sheet", task: "Open a sheet you use and check for one issue: a typed number that should be a formula, or a formula that shifts when copied.", minutes: 4 },
      { kind: "takeaway", line: "Trust but verify. Protect what matters." },
    ],
    checks: [
      c("Why is a typed number where a formula belongs so risky?", ["It looks right but goes wrong when the data changes", "It is slower", "Excel blocks it"], 0, "It quietly stops updating."),
      c("What does an absolute reference like $C$2 do when copied down?", ["Keeps pointing at the same cell", "Moves with each row", "Turns into text"], 0, "The dollar signs lock the cell."),
      c("Why protect header rows and key formulas?", ["One accidental keystroke can silently corrupt results", "It is required", "It speeds up Excel"], 0, "Small oversights have outsized costs."),
    ],
  },
};
