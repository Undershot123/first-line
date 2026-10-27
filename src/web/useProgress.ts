import { useCallback, useEffect, useState } from 'react';
import { EMPTY_PROGRESS, parseProgress, storageKey, type Progress } from '../course/progress.ts';
import type { Course } from '../course/types.ts';

function load(course: Course): Progress {
  try {
    return parseProgress(localStorage.getItem(storageKey(course)), course);
  } catch {
    return EMPTY_PROGRESS;
  }
}

/**
 * The trainee's progress, saved to localStorage after every change. Storage can be unavailable
 * (private windows, blocked site data); the course then still works for the current visit.
 */
export function useProgress(course: Course) {
  const [progress, setProgress] = useState(() => load(course));

  useEffect(() => {
    try {
      localStorage.setItem(storageKey(course), JSON.stringify(progress));
    } catch {
      // Not saved; it lasts until the page is closed.
    }
  }, [course, progress]);

  const update = useCallback((change: (current: Progress) => Progress) => setProgress(change), []);
  const reset = useCallback(() => setProgress(EMPTY_PROGRESS), []);
  return { progress, update, reset };
}
