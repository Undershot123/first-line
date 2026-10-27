import type { Course, Question, Verdict } from './types.ts';

export type Answers = Readonly<Record<string, Verdict>>;

export interface Score {
  correct: number;
  total: number;
  /** Rounded for display; pass/fail is decided on exact counts. */
  percent: number;
  passed: boolean;
  missed: Question[];
}

export function isComplete(course: Course, answers: Answers): boolean {
  return course.questions.every((q) => answers[q.id] !== undefined);
}

export function score(course: Course, answers: Answers): Score {
  const total = course.questions.length;
  const missed = course.questions.filter((q) => answers[q.id] !== q.answer);
  const correct = total - missed.length;
  return {
    correct,
    total,
    percent: total === 0 ? 0 : Math.round((correct / total) * 100),
    // Compared as integers so 8 of 10 meets 80% exactly, with no floating-point surprise.
    passed: total > 0 && correct * 100 >= course.passPercent * total,
    missed,
  };
}
