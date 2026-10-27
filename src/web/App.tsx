import { useEffect, useRef, type ReactNode } from 'react';
import { COURSE } from '../course/load.ts';
import { useHashRoute, href } from './useHashRoute.ts';
import { useProgress } from './useProgress.ts';
import { LessonView } from './views/LessonView.tsx';
import { Overview } from './views/Overview.tsx';
import { QuizView } from './views/QuizView.tsx';
import { ReportView } from './views/ReportView.tsx';
import { ResultsView } from './views/ResultsView.tsx';

const NAV = [
  { path: '', label: 'Course' },
  { path: 'quiz', label: 'Quiz' },
  { path: 'report', label: 'Report it' },
] as const;

/** A 1-based step number from the URL, clamped to the range that exists. */
function step(raw: string | undefined, count: number): number {
  const n = Number(raw);
  return Number.isInteger(n) && n >= 1 && n <= count ? n : 1;
}

export function App() {
  const [section = '', param] = useHashRoute();
  const { progress, update, reset } = useProgress(COURSE);
  const active = section === 'lesson' ? '' : section === 'results' ? 'quiz' : section;

  // Land keyboard and screen reader users on the new view's heading.
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    document.querySelector<HTMLElement>('main h1')?.focus();
    window.scrollTo({ top: 0 });
  }, [section, param]);

  let view: ReactNode;
  if (section === 'lesson') {
    view = <LessonView course={COURSE} index={step(param, COURSE.lessons.length) - 1} update={update} />;
  } else if (section === 'quiz') {
    view = <QuizView course={COURSE} index={step(param, COURSE.questions.length) - 1} progress={progress} update={update} />;
  } else if (section === 'results') {
    view = <ResultsView course={COURSE} progress={progress} update={update} />;
  } else if (section === 'report') {
    view = <ReportView course={COURSE} />;
  } else {
    view = <Overview course={COURSE} progress={progress} onReset={reset} />;
  }

  return (
    <div className="app">
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="topbar">
        <div className="topbar-inner">
          <a className="brand" href={href()}>
            <span className="brand-mark" aria-hidden="true" />
            <span>{COURSE.title}</span>
            <span className="brand-org">{COURSE.organization}</span>
          </a>
          <nav aria-label="Course">
            <ul>
              {NAV.map((item) => (
                <li key={item.path}>
                  <a href={href(item.path)} aria-current={active === item.path ? 'page' : undefined}>{item.label}</a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>
      <main id="main" className="page">{view}</main>
      <footer className="footer">
        <p>Demo course for a fictional company. Every name, address and number in it is made up. Your progress stays in this browser.</p>
      </footer>
    </div>
  );
}
