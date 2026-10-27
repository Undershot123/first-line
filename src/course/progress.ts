/**
 * A trainee's progress, kept in their own browser only. Nothing here is sent anywhere.
 * Reading saved progress is defensive: anything that no longer fits the course is dropped.
 */
import type { Answers } from './scoring.ts';
import { VERDICTS, type Course, type Verdict } from './types.ts';

export interface Progress {
  /** Lessons opened at least once, by id. */
  seen: string[];
  answers: Answers;
  traineeName: string;
  /** When the quiz was first passed, ISO-8601; the certificate's date. */
  passedAt: string | null;
}

export const EMPTY_PROGRESS: Progress = { seen: [], answers: {}, traineeName: '', passedAt: null };

export function storageKey(course: Course): string {
  return `${course.id}:v${course.version}`;
}

export function parseProgress(raw: string | null, course: Course): Progress {
  if (!raw) return EMPTY_PROGRESS;
  let data: unknown;
  try {
    data = JSON.parse(raw);
  } catch {
    return EMPTY_PROGRESS;
  }
  if (typeof data !== 'object' || data === null) return EMPTY_PROGRESS;
  const record = data as Record<string, unknown>;

  const lessonIds = new Set(course.lessons.map((l) => l.id));
  const questionIds = new Set(course.questions.map((q) => q.id));
  const seen = Array.isArray(record.seen) ? record.seen.filter((id): id is string => typeof id === 'string' && lessonIds.has(id)) : [];
  const answers: Record<string, Verdict> = {};
  if (typeof record.answers === 'object' && record.answers !== null) {
    for (const [id, verdict] of Object.entries(record.answers)) {
      if (questionIds.has(id) && (VERDICTS as readonly unknown[]).includes(verdict)) answers[id] = verdict as Verdict;
    }
  }
  const traineeName = typeof record.traineeName === 'string' ? record.traineeName.slice(0, 80) : '';
  const passedAt = typeof record.passedAt === 'string' && !Number.isNaN(Date.parse(record.passedAt)) ? record.passedAt : null;
  return { seen: [...new Set(seen)], answers, traineeName, passedAt };
}
