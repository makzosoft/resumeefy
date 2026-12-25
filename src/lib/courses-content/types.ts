import type { INSTRUCTORS } from "./instructors";

export type Quiz = { question: string; options: string[]; correct: number; explain: string };

export type LessonSection = { heading: string; paragraphs: string[]; illustration?: string };

export type Lesson = {
  id: string;
  title: string;
  minutes: number;
  /** A short opening hook paragraph or two, shown before the named sections. Used by deep-format lessons. */
  intro?: string;
  /** Named sections for a genuinely deep lesson — each gets its own heading in the viewer. */
  sections?: LessonSection[];
  /** Legacy flat paragraphs, used by earlier, shorter-format lessons. A lesson has either this or intro+sections, not both. */
  body?: string[];
  tryThis?: string;
  quiz: Quiz;
  /** New slide format. When present the lesson is taught as a short slide deck. */
  module?: string;
  slides?: Slide[];
  checks?: LessonCheck[];
};

export type CuratedCourse = {
  slug: string;
  title: string;
  subtitle: string;
  instructorId: keyof typeof INSTRUCTORS;
  level: "Beginner" | "Beginner to Intermediate" | "Intermediate";
  hours: string;
  summary: string;
  outcomes: string[];
  lessons: Lesson[];
};


// ---- Slide lessons (the new format) ----
// Text can differ by where the learner is: Nigeria (ng) or everywhere else (gl).
export type Loc = string | { ng: string; gl: string };

export type Visual =
  | { type: "scan" }
  | { type: "roadmap"; stops: { label: string; sub?: string }[] }
  | { type: "flow"; steps: Loc[] }
  | { type: "beforeAfter"; before: Loc; after: Loc; labels?: [string, string] }
  | { type: "compare"; items: { title: Loc; tag?: string; tone?: "good" | "ok" | "warn"; points: Loc[] }[] }
  | { type: "myths"; items: { myth: Loc; truth: Loc }[] }
  | { type: "stat"; value: string; label: Loc }
  | { type: "chat"; messages: { from: "them" | "you"; text: Loc; tone?: "good" | "bad" }[] }
  | { type: "checklist"; title?: Loc; items: Loc[] }
  | { type: "board"; columns: { title: string; cards: string[] }[] }
  | { type: "code"; lines: string[] }
  | { type: "sheet"; columns: Loc[]; rows: Loc[][]; formula?: string; highlight?: [number, number][] };

export type Slide =
  | { kind: "hook"; title: Loc; sub?: Loc }
  | { kind: "idea"; title: Loc; visual: Visual; caption?: Loc }
  | { kind: "points"; title: Loc; points: Loc[] }
  | { kind: "example"; title: Loc; visual: Visual; caption?: Loc }
  | { kind: "try"; title: Loc; task: Loc; minutes: number }
  | { kind: "takeaway"; line: Loc };

export type LessonCheck = { question: Loc; options: Loc[]; correct: number; explain: Loc };
