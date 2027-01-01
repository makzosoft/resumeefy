/**
 * Curated Resumeefy courses.
 *
 * Unlike the personalized course generator in src/lib/gemini.ts (which still
 * exists as an optional, secondary "build me a custom path" feature), the
 * courses here are written once, in full, and served to everyone — real
 * courses with real lessons, not a prompt that gets re-run per visitor.
 *
 * Structure: one file per course (easier to review, edit, and add to than
 * one giant file), a shared instructors.ts, and a shared types.ts. This
 * file just wires them together. To add a new course:
 *   1. Add the instructor to instructors.ts, if it's a new one.
 *   2. Add a new <course-slug>.ts file here, following the existing ones.
 *   3. Import it below and add it to the CURATED_COURSES array.
 * Nothing else needs to change — courses/page.tsx and courses/[slug]/page.tsx
 * both read from CURATED_COURSES and getCourseBySlug generically.
 */

export type { Instructor } from "./instructors";
export { INSTRUCTORS } from "./instructors";
export type { Quiz, Lesson, CuratedCourse } from "./types";

import type { CuratedCourse, Lesson } from "./types";
import { PILOT_SLIDES } from "./pilot-slides";
import { SLIDES_SERVICE_VA_AUTOMATION } from "./slides-service-va-automation";
import { SLIDES_PROMPT_BOOK_CODE_EXCEL } from "./slides-prompt-book-code-excel";
import { SLIDES_DIGITAL_MARKETING } from "./slides-digital-marketing";
import { SLIDES_PUBLIC_SPEAKING } from "./slides-public-speaking";
import { SLIDES_CAREER_READINESS } from "./slides-career-readiness";
import { DIGITAL_MARKETING_EXTRA } from "./digital-marketing-extra";
import { careerReadinessJobSearchMastery } from "./career-readiness-job-search-mastery";
import { publicSpeakingMastery } from "./public-speaking-mastery";
import { digitalMarketingMastery } from "./digital-marketing-mastery";
import { customerServiceFundamentals } from "./customer-service-fundamentals";
import { virtualAssistantFundamentals } from "./virtual-assistant-fundamentals";
import { aiAutomationForEverydayWork } from "./ai-automation-for-everyday-work";
import { promptEngineeringEssentials } from "./prompt-engineering-essentials";
import { aiIllustratedBookDesign } from "./ai-illustrated-book-design";
import { introductionToProgramming } from "./introduction-to-programming";
import { spreadsheetsWithExcel } from "./spreadsheets-with-excel";

const RAW_COURSES: CuratedCourse[] = [
  careerReadinessJobSearchMastery,
  publicSpeakingMastery,
  digitalMarketingMastery,
  customerServiceFundamentals,
  virtualAssistantFundamentals,
  aiAutomationForEverydayWork,
  promptEngineeringEssentials,
  aiIllustratedBookDesign,
  introductionToProgramming,
  spreadsheetsWithExcel,
];

// Lessons that have been rebuilt as slides get their slide data attached here, keyed by "course-slug/lesson-id".
const SLIDE_DATA = { ...PILOT_SLIDES, ...SLIDES_CAREER_READINESS, ...SLIDES_SERVICE_VA_AUTOMATION, ...SLIDES_PROMPT_BOOK_CODE_EXCEL, ...SLIDES_DIGITAL_MARKETING, ...SLIDES_PUBLIC_SPEAKING };

// New lessons written directly as slides are added after a course's existing lessons.
const EXTRA_LESSONS: Record<string, Lesson[]> = { "digital-marketing-mastery": DIGITAL_MARKETING_EXTRA };
// Course details that changed when lessons were added or rebuilt.
const COURSE_PATCH: Record<string, Partial<CuratedCourse>> = { "digital-marketing-mastery": { hours: "About 3 hours" } };

export const CURATED_COURSES: CuratedCourse[] = RAW_COURSES.map((c) => ({
  ...c,
  ...(COURSE_PATCH[c.slug] || {}),
  lessons: [...c.lessons, ...(EXTRA_LESSONS[c.slug] || [])].map((l) => (SLIDE_DATA[`${c.slug}/${l.id}`] ? { ...l, ...SLIDE_DATA[`${c.slug}/${l.id}`] } : l)),
}));

export function getCourseBySlug(slug: string): CuratedCourse | undefined {
  return CURATED_COURSES.find((c) => c.slug === slug);
}
