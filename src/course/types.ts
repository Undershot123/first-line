/**
 * The shape of a course once its JSON has been validated (see parse.ts). Every string has had its
 * {{tokens}} filled in, so components render these values as they are.
 */

export type Verdict = 'scam' | 'legit';
export const VERDICTS: readonly Verdict[] = ['scam', 'legit'];

/**
 * A numbered evidence marker pinned to one part of an example, e.g. the sender's address.
 * `at` names the part: see EXAMPLE_TARGETS in parse.ts for the parts each kind has.
 */
export interface Mark {
  at: string;
  note: string;
}

/** A realistic artifact shown beside a lesson or question, drawn by the matching component. */
export type ExampleBody =
  | { kind: 'email'; fromName: string; fromAddress: string; subject: string; body: string[] }
  | { kind: 'sms'; sender: string; messages: string[] }
  | { kind: 'link'; shownText: string; actualUrl: string }
  | { kind: 'prompt'; app: string; message: string; detail: string };

export type Example = ExampleBody & { marks: Mark[] };

export type ExampleKind = Example['kind'];

/** The illustration on a lesson, from a fixed set drawn in one style (src/web/plates/). */
export type Plate = 'hook' | 'envelope' | 'link' | 'phone' | 'passphrase' | 'prompt' | 'laptop' | 'flag';
export const PLATES: readonly Plate[] = ['hook', 'envelope', 'link', 'phone', 'passphrase', 'prompt', 'laptop', 'flag'];

export interface Lesson {
  id: string;
  /** Groups lessons in the outline, e.g. "Spotting scams". */
  section: string;
  title: string;
  points: string[];
  plate: Plate;
  example: Example | null;
  /** The one sentence to remember. */
  takeaway: string;
}

export interface Question {
  id: string;
  scenario: string;
  example: Example | null;
  answer: Verdict;
  explanation: string;
  /** What gives it away. Empty for a legitimate message. */
  redFlags: string[];
}

export interface ReportStep {
  title: string;
  detail: string;
}

export interface Course {
  id: string;
  /** Bump when lessons or questions change, so saved progress from an older version is dropped. */
  version: number;
  organization: string;
  title: string;
  /** A short line under the title, e.g. "Security basics for new hires". */
  subtitle: string;
  summary: string;
  durationMinutes: number;
  /** The share of correct answers needed for the certificate, 1 to 100. */
  passPercent: number;
  lessons: Lesson[];
  questions: Question[];
  report: { title: string; intro: string; steps: ReportStep[] };
}
