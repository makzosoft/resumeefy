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

const M = ["Module 1: Calm and confident", "Module 2: Build the talk", "Module 3: Delivery", "Module 4: Slides and data", "Module 5: Real situations", "Module 6: Level up"];
type Row = [string, number, Slide[], LessonCheck[]]; // lesson id, module index, slides, checks

const ROWS: Row[] = [
  ["intro-why-public-speaking-matters", 0, [
    hook("Charisma is mostly structure, preparation and practice."),
    idea("Your roadmap", { type: "roadmap", stops: [{ label: "Calm and confident" }, { label: "Build the talk" }, { label: "Delivery" }, { label: "Slides and data" }, { label: "Real situations" }, { label: "Level up" }] }),
    pts("Why it is worth it", ["Updates, pitches and defending a decision all depend on it", "You do not have to become theatrical", "You learn it by speaking out loud, not in your head"]),
    ex("Two myths", { type: "myths", items: [{ myth: "Good speakers are born", truth: "Structure, preparation and practice" }, { myth: "Nerves mean you are bad at it", truth: "Almost everyone feels them" }] }),
    tryIt("Name your moment", "Write down one upcoming moment when you will need to speak. You will build toward it through this course.", 2),
    take("Practise out loud. It is a skill, not a talent."),
  ], [
    c("What is charisma in a good speaker mostly made of?", ["Clear structure, preparation and practiced comfort", "Natural talent", "A loud voice"], 0, "Those three are learnable."),
    c("Do you have to be theatrical to be a good speaker?", ["Yes", "No", "Only on stage"], 1, "Clear and prepared beats dramatic."),
    c("How do you build this skill?", ["Reading about it only", "Speaking out loud and practising", "Waiting until you feel ready"], 1, "Skill comes from doing it."),
  ]],
  ["overcoming-the-fear-of-public-speaking", 0, [
    hook("Fear of speaking is normal. And workable."),
    idea("What your body is doing", { type: "compare", items: [{ title: "What you feel", tone: "warn", points: ["Racing heart", "Shaky hands", "Dry mouth"] }, { title: "What it means", tone: "good", points: ["A normal stress response", "Not a sign you are bad at this"] }] }),
    pts("What actually helps", ["Preparation is the biggest lever. It reduces the uncertainty fear feeds on.", "Audiences mostly hope you do well", "Build tolerance gradually, in small steps"]),
    ex("A gentle ladder", { type: "roadmap", stops: [{ label: "A comment in a meeting" }, { label: "A short update" }, { label: "A team presentation" }, { label: "A bigger room" }] }),
    tryIt("Pick the first rung", "Choose one low stakes chance to speak next week and write when it will be.", 2),
    take("Prepare more. Start small. Repeat."),
  ], [
    c("What is the most effective lever for reducing speaking anxiety?", ["Thorough preparation", "Avoiding speaking", "Speaking faster"], 0, "Preparation reduces uncertainty, which drives the fear."),
    c("What do audiences mostly want?", ["For you to fail", "For you to do well", "To be entertained"], 1, "Most audiences are on your side."),
    c("The best way to build comfort is...", ["One huge talk", "Gradual, repeated exposure", "Waiting"], 1, "Small steps build tolerance."),
  ]],
  ["knowing-your-audience", 0, [
    hook("The same talk lands differently for different audiences."),
    idea("Start from them, not from you", { type: "beforeAfter", before: "What I want to say", after: "What this audience needs to hear", labels: ["Starting from you", "Starting from them"] }),
    pts("Read the room before you speak", ["What do they already know?", "What do they care about?", "Ask the organizer who will be there"]),
    ex("Same facts, two audiences", { type: "compare", items: [{ title: "Engineers", tone: "ok", points: ["Open with how it works", "Technical detail earns trust"] }, { title: "Executives", tone: "ok", points: ["Open with business impact", "Detail only if asked"] }] }),
    tryIt("Profile one audience", "Write three things your next audience already knows and three things they care about.", 4),
    take("Build the talk around what they need."),
  ], [
    c("What should take priority when building a talk?", ["What this audience actually needs to hear", "Everything you know", "What impresses you"], 0, "Audience needs come first."),
    c("A talk pitched too technical for the audience...", ["Impresses them", "Loses them", "Is always fine"], 1, "Mismatch in level loses people."),
    c("How can you learn about an audience in advance?", ["Ask the organizer", "Guess", "Skip it"], 0, "Organizers know who will attend."),
  ]],
  ["finding-an-authentic-speaking-style", 0, [
    hook("Do not copy a persona. Borrow techniques."),
    idea("Several styles work", { type: "compare", items: [{ title: "Energetic storyteller", tone: "ok", points: ["Big, animated"] }, { title: "Calm and measured", tone: "ok", points: ["Quiet authority"] }, { title: "Warm and conversational", tone: "ok", points: ["Like talking to a friend"] }] }),
    pts("Why borrowing a whole style fails", ["Audiences sense a persona that does not fit", "Authenticity builds credibility", "Structure and preparation work in every style"]),
    ba("Borrow one thing", "Copy a speaker's whole persona", "Borrow one technique, such as how they pause", ["Feels fake", "Feels like you"]),
    tryIt("Find your default", "Write three words for how you sound when you explain something you love to a friend.", 2),
    take("Be a clearer version of yourself."),
  ], [
    c("Why does copying another speaker's whole persona often backfire?", ["Audiences sense when a borrowed persona does not fit", "It is illegal", "It takes too long"], 0, "Authenticity is part of credibility."),
    c("What works in every speaking style?", ["Structure and preparation", "Loudness", "Jokes"], 0, "Fundamentals are style neutral."),
    c("A smarter way to learn from great speakers is to...", ["Borrow single techniques", "Copy them entirely", "Ignore them"], 0, "Take what suits you."),
  ]],
  ["hooks-and-openings", 1, [
    hook("You have seconds to earn attention."),
    idea("Open with something, not an apology", { type: "beforeAfter", before: "Sorry, I did not have much time to prepare.", after: "Last year we lost 40 customers for one reason.", labels: ["Lowers attention", "Earns attention"] }),
    pts("A strong opening", ["Something specific: a story, a number or a question", "Never apologize for the preparation", "Get to your point quickly"]),
    ba("Cut the warm up", "Hi everyone, thanks for having me, I am going to talk about a few things today", "Most of our delays come from one handoff. Here is how we fixed it.", ["Slow start", "Straight in"]),
    tryIt("Write two openings", "Write two different opening lines for your next talk, one a story and one a surprising fact.", 4),
    take("Start strong. Never start sorry."),
  ], [
    c("What is the risk of opening with an apology about preparation?", ["It lowers audience expectations and attention", "It makes you look humble", "It saves time"], 0, "Apologies set a low bar."),
    c("A good opening is usually...", ["Specific and engaging", "A long introduction", "A list of topics"], 0, "Specifics grab attention."),
    c("How quickly should you reach your point?", ["Quickly", "After ten minutes", "At the end"], 0, "Attention is highest at the start."),
  ]],
  ["organizing-your-content", 1, [
    hook("Audiences remember three things, not eight."),
    idea("The rule of three", { type: "flow", steps: ["Open", "Three main points", "Close"] }, "Group your content under a small number of points."),
    pts("Make it easy to follow", ["Small numbers of points are remembered clearly", "Cut or save the rest for questions", "Tell them the structure up front"]),
    ba("Fewer, clearer", "Eight tips for better meetings", "Three things that matter most in meetings", ["Forgotten", "Remembered"]),
    tryIt("Reduce to three", "Take a talk topic and write the three points you would keep if you only had five minutes.", 4),
    take("Three clear points beat ten crowded ones."),
  ], [
    c("Why does the rule of three matter for structuring a talk?", ["Audiences reliably remember a small number of points clearly", "It is required", "Three is lucky"], 0, "Fewer points land better."),
    c("What should you do with extra material?", ["Cram it in", "Cut it or keep it for Q&A", "Read it faster"], 1, "Do not overload the talk."),
    c("Why preview your structure up front?", ["It helps the audience follow", "It fills time", "It is a habit"], 0, "People listen better when they know the map."),
  ]],
  ["finding-your-throughline", 1, [
    hook("A topic names the subject. A throughline makes the point."),
    idea("Topic versus throughline", { type: "beforeAfter", before: "Topic: our Q3 results", after: "Throughline: we grow when we answer customers within an hour", labels: ["A topic", "A throughline"] }),
    pts("Use it as a filter", ["One central idea the whole talk serves", "Every point should support it", "If it does not, cut it"]),
    ex("Test each point", { type: "checklist", title: "For every section ask", items: ["Does this support the throughline?", "Would the audience miss it if I cut it?", "Is it the clearest way to say it?"] }),
    tryIt("Write your throughline", "Write the one sentence you want your audience to remember after your next talk.", 3),
    take("One idea. Everything serves it."),
  ], [
    c("What is the key difference between a topic and a throughline?", ["A topic names the subject, a throughline states the point", "They are the same", "A throughline is longer"], 0, "The throughline is the story."),
    c("How should you treat a point that does not serve the throughline?", ["Keep it", "Cut it", "Say it faster"], 1, "Focus makes the talk stronger."),
    c("A throughline is best written as...", ["A single sentence", "A topic list", "A title only"], 0, "One clear sentence you can remember."),
  ]],
  ["memorable-closings", 1, [
    hook("People remember how you end."),
    idea("A closing that works", { type: "flow", steps: ["Restate your one idea", "Give a clear takeaway", "Name the next step"] }),
    pts("Avoid the common fade", ["Do not trail off or say that is all", "End on your strongest line", "Leave the audience knowing what to do"]),
    ba("Land it", "So... yeah, that is about it. Any questions?", "If you remember one thing: reply within an hour. Start tomorrow.", ["Fades out", "Lands"]),
    tryIt("Write your last line", "Write the final two sentences of your next talk, ending on a clear next step.", 3),
    take("Prepare your ending. It is what they remember."),
  ], [
    c("Why is a strong closing worth real preparation time?", ["Audiences tend to remember the most recent part", "It is longer", "It is required"], 0, "The ending lingers longest."),
    c("A good closing gives the audience...", ["A clear takeaway and next step", "A new topic", "An apology"], 0, "Leave them knowing what to do."),
    c("What should you avoid at the end?", ["Trailing off", "A clear line", "A call to action"], 0, "A fade weakens the whole talk."),
  ]],
  ["smooth-transitions", 1, [
    hook("Transitions are where talks quietly fall apart."),
    idea("Link every section", { type: "flow", steps: ["The problem", "That raises a question", "Here is what we did", "And here is what happened"] }, "Say the link out loud."),
    pts("Why they get weak", ["People rehearse points but leave the connections unplanned", "Say how the next part follows from the last", "Rehearse the joins on purpose"]),
    ba("Say the link", "Next slide.", "So that is the problem. Here is what we did about it.", ["Abrupt", "Smooth"]),
    tryIt("Write three joins", "Write the sentence that connects each of your sections to the next.", 4),
    take("Plan the joins, not just the points."),
  ], [
    c("Why do transitions often end up the weakest part of a talk?", ["People rehearse points heavily but leave the connections unplanned", "They are hard to say", "They are unnecessary"], 0, "Joins get ignored in rehearsal."),
    c("What does a good transition do?", ["Shows how the next part follows from the last", "Fills time", "Introduces a new topic"], 0, "It carries the audience with you."),
    c("How do you improve transitions?", ["Write and rehearse them", "Skip them", "Make them longer"], 0, "Plan them like any other part."),
  ]],
  ["voice-and-pacing", 2, [
    hook("Nervous speakers rush. Slow down."),
    idea("Pace and pause", { type: "compare", items: [{ title: "Rushing", tone: "warn", points: ["Words crash together", "Audience cannot keep up"] }, { title: "Steady", tone: "good", points: ["Clear words", "Pauses before key points"] }] }),
    pts("Control your voice", ["Rushing is an urge to get through an uncomfortable moment", "Vary your pace and volume", "Pause before and after the points that matter"]),
    ex("Mark your script", { type: "checklist", title: "Plan the delivery", items: ["Underline words to stress", "Mark where to pause", "Slow down on the big number"] }),
    tryIt("Record 30 seconds", "Record yourself saying your opening for 30 seconds. Listen once and note where you rush.", 3),
    take("Slower than feels natural is usually right."),
  ], [
    c("Why do nervous speakers tend to rush?", ["An unconscious urge to get through the uncomfortable moment", "They have more to say", "They are excited"], 0, "Rushing is a nerve response."),
    c("What helps most with pace?", ["Deliberate pauses", "Speaking louder", "Using notes"], 0, "Pauses make you clear and calm."),
    c("Why vary your pace and volume?", ["It keeps attention and stresses key points", "It is required", "It hides mistakes"], 0, "Variety holds attention."),
  ]],
  ["body-language-while-speaking", 2, [
    hook("Stand still. Then add what feels natural."),
    idea("A grounded default", { type: "compare", items: [{ title: "Distracting", tone: "warn", points: ["Pacing", "Fidgeting", "Hands in constant motion"] }, { title: "Grounded", tone: "good", points: ["Feet planted", "Open posture", "Gestures only with purpose"] }] }),
    pts("Keep it simple", ["Standing still with good posture is always a safe default", "Use gestures that match what you say", "Face and look at the audience"]),
    ba("Hands", "Hands in pockets, fidgeting with a pen", "Hands open at your sides, gesturing at the big points", ["Distracting", "Natural"]),
    tryIt("Watch yourself", "Record a minute of yourself talking. Note one distracting habit to drop.", 3),
    take("Calm and grounded beats busy."),
  ], [
    c("What is a reliable default if you are unsure about gestures?", ["Standing still with grounded posture", "Pacing", "Constant big gestures"], 0, "A still, grounded stance is always safe."),
    c("What should your gestures do?", ["Match what you are saying", "Fill space", "Distract"], 0, "Purposeful gestures reinforce meaning."),
    c("Where should you look?", ["At the audience", "At the floor", "At the screen only"], 0, "Eye contact builds connection."),
  ]],
  ["filler-words-and-pauses", 2, [
    hook("Silence is not a mistake. It is a tool."),
    idea("Replace fillers with a pause", { type: "beforeAfter", before: "So, um, the next point is, like, you know, speed", after: "The next point is speed. (pause)", labels: ["Fillers", "Pause"] }),
    pts("Why a pause feels long", ["A two second pause feels much longer to you than to them", "Pauses signal confidence", "Record yourself to notice your fillers"]),
    ex("Where pauses help", { type: "checklist", items: ["Before a key point", "After a question", "After a big number"] }),
    tryIt("Count your fillers", "Record a one minute talk and count your filler words. Try again with deliberate pauses.", 4),
    take("When you want to say um, pause instead."),
  ], [
    c("Why does a two second pause often feel like a problem to the speaker?", ["The silence feels much longer to the person speaking", "It is long", "Audiences hate it"], 0, "Audiences barely notice short pauses."),
    c("What can replace a filler word?", ["A short pause", "A louder voice", "A faster pace"], 0, "A pause is cleaner than um."),
    c("How do you notice your fillers?", ["Record yourself", "Ask no one", "Guess"], 0, "Recordings show habits you cannot hear live."),
  ]],
  ["rehearsal-technique", 2, [
    hook("Rehearse out loud, standing up."),
    idea("A rehearsal routine", { type: "flow", steps: ["Outline", "Rehearse out loud", "Time it", "Adjust and repeat"] }),
    pts("Aim for command, not memory", ["Do not memorize word for word", "You are ready when you can speak confidently to your main points even if the wording changes", "Rehearse in conditions close to the real thing"]),
    ex("Before the day", { type: "checklist", items: ["Run it standing, out loud", "Time the whole thing", "Do one full run without stopping"] }),
    tryIt("Do one full run", "Rehearse your next talk out loud once, without stopping, and time it.", 10),
    take("Know your points. The words can flex."),
  ], [
    c("What is a reasonable sign you have rehearsed enough?", ["You can speak confidently to your main points even if wording varies", "You memorized every word", "You feel nothing"], 0, "Command of the ideas matters."),
    c("How should you rehearse?", ["Out loud, standing up", "Silently in your head", "Only the first minute"], 0, "Speaking aloud is the real practice."),
    c("Why avoid word for word memorizing?", ["A lost place can derail the whole talk", "It is slow", "It is cheating"], 0, "Flexible wording recovers easily."),
  ]],
  ["managing-nerves-in-the-moment", 2, [
    hook("A stumble is small. Your reaction is what they remember."),
    idea("If you lose your place", { type: "flow", steps: ["Pause", "Breathe", "Find your point", "Carry on"] }),
    pts("Stay steady", ["Audiences remember your reaction far more than the stumble", "Do not apologize repeatedly", "Slow down rather than speed up"]),
    ba("The same slip", "Oh no, sorry, I lost my place, this is terrible", "(pause) Where was I... right, the second point.", ["Makes it big", "Makes it small"]),
    tryIt("Plan your recovery", "Write the calm sentence you will say if you lose your place.", 2),
    take("Pause. Breathe. Carry on."),
  ], [
    c("What generally determines whether an audience remembers a minor stumble?", ["The speaker's own reaction", "How loud it was", "The topic"], 0, "A calm recovery erases it."),
    c("If you lose your place, you should...", ["Pause and carry on calmly", "Apologize at length", "Stop the talk"], 0, "A pause is invisible to most listeners."),
    c("When nerves spike, what should you do with your pace?", ["Slow down", "Speed up", "Ignore it"], 0, "Slower pace calms you down."),
  ]],
  ["slides-that-help-instead-of-hurt", 3, [
    hook("Your slides are a visual aid. Not your script."),
    idea("Dense versus simple", { type: "compare", items: [{ title: "Dense slide", tone: "warn", points: ["Paragraphs of text", "Audience reads ahead and tunes you out"] }, { title: "Simple slide", tone: "good", points: ["One idea", "A few words and a picture"] }] }),
    pts("Why dense slides hurt", ["People read faster than you speak, so they disengage", "One idea per slide", "Let your voice carry the detail"]),
    ba("One line, one picture", "A slide with five paragraphs of text", "One line and one image", ["Hurts", "Helps"]),
    tryIt("Cut a slide", "Take a slide you have used and reduce it to one idea and at most a dozen words.", 4),
    take("If they are reading, they are not listening."),
  ], [
    c("What is the main problem with dense, paragraph heavy slides?", ["The audience reads faster than you talk, so they disengage", "They look bad", "They load slowly"], 0, "They split attention."),
    c("How many ideas should a slide carry?", ["One", "Five", "As many as fit"], 0, "One idea keeps it clear."),
    c("Who should carry the detail?", ["You, in your voice", "The slides", "A handout only"], 0, "Slides support you."),
  ]],
  ["presenting-data-clearly", 3, [
    hook("A chart does not explain itself."),
    idea("Tell them where to look", { type: "beforeAfter", before: "Here is the chart.", after: "Look at the blue line: sales doubled after March.", labels: ["Leaves it open", "Guides them"] }),
    pts("Narrate the chart", ["Without narration each person reads the chart differently", "One message per chart", "Remove everything that is not the point"]),
    ex("Chart checklist", { type: "checklist", items: ["One message per chart", "A title that states the finding", "No clutter or extra gridlines"] }),
    tryIt("Write the headline", "Pick a chart you use. Write one sentence that says what the audience should see in it.", 3),
    take("Tell them what to see."),
  ], [
    c("Why does narrating a chart out loud matter so much?", ["Without it each person interprets the chart differently", "It fills time", "Charts are dull"], 0, "You guide the interpretation."),
    c("How many messages should one chart carry?", ["One", "Three", "As many as possible"], 0, "Focus makes data memorable."),
    c("What is a good chart title?", ["One that states the finding", "A vague label", "No title"], 0, "A title that says the point helps."),
  ]],
  ["knowing-when-to-skip-slides", 3, [
    hook("Sometimes the best slide is no slide."),
    idea("When to go without", { type: "checklist", items: ["Short talks and updates", "Conversations and small groups", "Emotional or personal moments"] }),
    pts("What it signals", ["Speaking fluently without slides signals real command of the material", "Eyes stay on you", "Keep notes or backup slides ready"]),
    ba("Same message", "Reading five slides to three people", "Talking it through with one sketch on the whiteboard", ["Heavy", "Direct"]),
    tryIt("Plan a no slide talk", "Pick a talk you would normally give with slides and outline how you would deliver it without.", 4),
    take("Use slides when they help. Skip them when they do not."),
  ], [
    c("What does speaking fluently without slides tend to signal?", ["Genuine command of the material", "Laziness", "Nervousness"], 0, "There is no deck to lean on."),
    c("When can skipping slides work best?", ["Short talks and conversations", "Large technical reviews", "Never"], 0, "Smaller, personal settings suit it."),
    c("What should you still have ready?", ["Notes or backups", "Nothing", "A longer deck"], 0, "A safety net keeps you calm."),
  ]],
  ["speaking-up-in-meetings", 4, [
    hook("Speak early. The longer you wait, the harder it gets."),
    idea("A simple way in", { type: "chat", messages: [{ from: "them", text: "Any other thoughts before we move on?" }, { from: "you", text: "I had a thought on this, want to make sure I get it out. We could test it with one team first.", tone: "good" }] }),
    pts("How to get heard", ["Prepare one point before the meeting", "Say it earlier rather than later", "Use a short phrase to enter the conversation"]),
    ex("If you cannot find a gap", { type: "flow", steps: ["Signal you have something", "Wait for the pause", "Say it in two sentences"] }),
    tryIt("Prepare one point", "Before your next meeting, write one point you will make and the sentence you will use to enter.", 3),
    take("One prepared point, said early."),
  ], [
    c("What is a reasonable thing to say if you are struggling to find a gap?", ["I had a thought on this, want to make sure I get it out", "Nothing", "Interrupt loudly"], 0, "A short, direct entry works."),
    c("When is it easiest to speak in a meeting?", ["Earlier", "Last", "Never"], 0, "Early contributions are easier."),
    c("How should a contribution be shaped?", ["Short and clear", "Long and detailed", "Vague"], 0, "Two clear sentences land best."),
  ]],
  ["impromptu-speaking-and-qa", 4, [
    hook("You can think on your feet. With a little structure."),
    idea("When asked unexpectedly", { type: "flow", steps: ["Pause and breathe", "Answer directly", "Add one reason", "Stop"] }),
    pts("If you do not know", ["Honestly acknowledge it", "Offer to follow up", "Do not guess to fill the silence"]),
    ba("Do not bluff", "I think it is probably around 30%, but do not quote me", "I do not have that number. I will check and send it today.", ["Risky guess", "Trusted answer"]),
    tryIt("Practise a pause", "Have a friend ask you three unexpected questions. Pause for two seconds before each answer.", 5),
    take("Honest and brief beats confident and wrong."),
  ], [
    c("What is the best response when you genuinely do not know the answer?", ["Acknowledge it and offer to follow up", "Guess", "Change the subject"], 0, "Honesty builds trust."),
    c("What helps in unexpected questions?", ["A short pause and a direct answer", "Rushing", "A long preamble"], 0, "Structure keeps you calm."),
    c("Why not guess?", ["It can damage your credibility", "It is polite", "It saves time"], 0, "A wrong answer costs more than a delay."),
  ]],
  ["speaking-to-large-audiences", 4, [
    hook("Big rooms need bigger everything. Slower, too."),
    idea("What changes with size", { type: "compare", items: [{ title: "Small room", tone: "ok", points: ["Natural gestures", "Normal pauses"] }, { title: "Large room", tone: "good", points: ["Bigger gestures", "Longer pauses", "Repeat key lines"] }] }),
    pts("Adjust for the room", ["Reactions and attention take longer to travel through a big crowd", "Hold pauses longer", "Use the whole space and speak to the back"]),
    ex("Before you go on", { type: "checklist", items: ["Check the microphone", "Walk the stage", "Find where the back row looks"] }),
    tryIt("Plan your pauses", "Mark three places in a talk where you will hold a longer pause for a large room.", 3),
    take("Slow down. Go bigger."),
  ], [
    c("Why do pauses generally need to be held longer with large audiences?", ["Reactions and attention take longer to travel through a big crowd", "To fill time", "Mics lag"], 0, "Give the room time to respond."),
    c("How should gestures change?", ["Bigger", "Smaller", "None"], 0, "Larger spaces need larger movement."),
    c("What should you check beforehand?", ["Microphone and space", "Only the slides", "Nothing"], 0, "Tech and space affect delivery."),
  ]],
  ["virtual-presentations", 4, [
    hook("Look at the lens. That is where they are."),
    idea("Screen versus lens", { type: "compare", items: [{ title: "Looking at your screen", tone: "warn", points: ["Reads as looking away or down"] }, { title: "Looking at the camera", tone: "good", points: ["Reads as eye contact", "Builds connection"] }] }),
    pts("Make remote talks land", ["Put the camera at eye level", "Good audio beats good video", "Check in with the audience more often"]),
    ex("Before you start", { type: "checklist", items: ["Camera at eye level", "Light facing you", "Microphone tested", "Notifications off"] }),
    tryIt("Do a lens test", "Record a one minute clip looking at the lens, then looking at the screen. Compare.", 3),
    take("Eyes on the lens. Check in often."),
  ], [
    c("Why does looking at your screen instead of the camera read poorly?", ["It reads as looking slightly away or down rather than at them", "The screen is dark", "It is rude"], 0, "Lens equals eye contact."),
    c("What matters most for remote talks?", ["Clear audio", "Fancy background", "Slide count"], 0, "Audio problems lose people fastest."),
    c("How should you engage a remote audience?", ["Check in more often", "Talk non stop", "Never ask questions"], 0, "Engagement needs more prompts online."),
  ]],
  ["speaking-on-panels", 4, [
    hook("A panel works when panelists talk to each other."),
    idea("Dialogue, not speeches", { type: "compare", items: [{ title: "A string of mini speeches", tone: "warn", points: ["Each panelist waits their turn", "Audience drifts"] }, { title: "A conversation", tone: "good", points: ["Build on each other", "Respectfully disagree"] }] }),
    pts("How to be a good panelist", ["Keep answers short", "Refer to what others said by name", "Offer one clear idea per answer"]),
    ba("Build on the last answer", "Thanks. So, my own background is in...", "Building on what Ada said, I would add one thing...", ["Self focused", "Connected"]),
    tryIt("Prepare one idea", "For a panel topic you know, write one clear idea and one point you could build on someone else's.", 3),
    take("Short answers. Respond to each other."),
  ], [
    c("What generally makes a panel more engaging?", ["Panelists building on or respectfully disagreeing with each other", "Long speeches", "Agreeing with everyone"], 0, "Conversation keeps attention."),
    c("How long should answers be?", ["Short", "As long as possible", "Whatever you like"], 0, "Short answers share the floor."),
    c("A good way to connect with another panelist is...", ["Refer to what they said by name", "Ignore them", "Interrupt them"], 0, "It signals listening."),
  ]],
  ["informal-speaking-toasts-and-introductions", 4, [
    hook("The best toasts are specific."),
    idea("A short toast", { type: "flow", steps: ["One specific memory", "What it shows about them", "Raise a glass"] }),
    pts("Keep it small and real", ["Specific moments beat general praise", "Keep it short", "Tell one story, not five"]),
    ba("Specific wins", "Ada is a wonderful, kind and hard working person", "I remember the night Ada drove across town to bring me a charger at midnight", ["Generic", "Memorable"]),
    tryIt("Write a mini tribute", "Write two sentences about someone you know, using one specific memory.", 3),
    take("Specific beats generic."),
  ], [
    c("What generally makes a toast or tribute more memorable?", ["Genuine specificity, like a particular memory", "General praise", "Length"], 0, "Specific details feel real."),
    c("How long should a toast be?", ["Short", "Ten minutes", "As long as possible"], 0, "Brevity keeps it warm."),
    c("What should a toast centre on?", ["One story", "A list of facts", "Your own achievements"], 0, "One clear story lands."),
  ]],
  ["handling-tough-questions", 5, [
    hook("A hard question is a chance to show composure."),
    idea("The steel man move", { type: "flow", steps: ["Acknowledge the fair part of the question", "Then respond to it", "Stay calm and brief"] }),
    pts("Keep your footing", ["Do not get defensive", "Answer the real question", "It is fine to say you do not know"]),
    ba("Steel man, not defend", "That is not true, we have always done it right", "Fair point that the delays were real. Here is what we changed.", ["Defensive", "Steel man"]),
    tryIt("Prepare for one", "Write the toughest question you might get on your next talk and a calm two sentence reply.", 4),
    take("Acknowledge the fair part, then answer."),
  ], [
    c("What does the steel man technique involve?", ["Briefly acknowledging the legitimate part of a challenging question before responding", "Attacking the question", "Ignoring it"], 0, "It shows fairness and builds trust."),
    c("How should you react to a hostile question?", ["Stay calm", "Argue", "Walk off"], 0, "Composure wins the room."),
    c("What if you truly do not know the answer?", ["Say so and offer to follow up", "Guess", "Change the subject"], 0, "Honesty keeps credibility."),
  ]],
  ["humor-that-lands", 5, [
    hook("Humor works when it is warm, short and safe."),
    idea("Choose your target", { type: "compare", items: [{ title: "At someone else's expense", tone: "warn", points: ["Risk of offending", "Splits the room"] }, { title: "At your own expense", tone: "good", points: ["Only you are the target", "Builds warmth"] }] }),
    pts("Do not force it", ["Self deprecating humor is generally the safest", "Tell stories that are funny, not jokes that need delivery", "Test it on friends first"]),
    ex("A light touch", { type: "checklist", items: ["Short and natural", "Never at someone else's expense", "Fine if nobody laughs"] }),
    tryIt("Find one light moment", "Write one mildly funny, true observation from your own experience that fits your topic.", 3),
    take("Laugh at yourself, kindly."),
  ], [
    c("Why is self deprecating humor generally the safest?", ["You are the only target, so it carries almost no risk of offending", "It is always funnier", "People expect it"], 0, "Nobody else gets hurt."),
    c("What should you do with humor you are unsure about?", ["Test it on friends first", "Use it anyway", "Add more"], 0, "Rehearse it before the room."),
    c("What if a joke gets no laugh?", ["Carry on calmly", "Repeat it", "Apologize"], 0, "Moving on smoothly is fine."),
  ]],
  ["building-a-reputation-as-a-speaker", 5, [
    hook("Reputation is built one small talk at a time."),
    idea("A ladder of chances", { type: "roadmap", stops: [{ label: "Team updates" }, { label: "Lunch and learns" }, { label: "Community meetups" }, { label: "Conference talks" }] }),
    pts("Why start small", ["Low stakes chances let you practise the fundamentals when imperfection costs little", "Say yes to small opportunities", "Collect feedback every time"]),
    ex("After every talk", { type: "checklist", items: ["Ask one person for feedback", "Note one thing to keep", "Note one thing to change"] }),
    tryIt("Say yes once", "Find one small chance to speak in the next month and commit to it.", 2),
    take("Many small talks beat one big one."),
  ], [
    c("Why are regular, lower stakes speaking opportunities so valuable?", ["They let you practise the fundamentals when imperfection costs little", "They are paid", "They are easy"], 0, "Practice is cheap when stakes are low."),
    c("What should you do after every talk?", ["Collect feedback", "Forget it", "Criticize yourself"], 0, "Feedback drives improvement."),
    c("How is a speaking reputation built?", ["Over time through repeated talks", "In one big talk", "By luck"], 0, "Consistency builds a name."),
  ]],
];

export const SLIDES_PUBLIC_SPEAKING: Record<string, Extra> = Object.fromEntries(
  ROWS.map(([id, m, slides, checks]) => [`public-speaking-mastery/${id}`, { module: M[m], slides, checks } as Extra])
);
