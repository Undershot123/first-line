import type { Progress } from '../../course/progress.ts';
import { isComplete, score } from '../../course/scoring.ts';
import type { Course } from '../../course/types.ts';
import { href } from '../useHashRoute.ts';

interface Props {
  course: Course;
  progress: Progress;
  onReset(): void;
}

const pad = (n: number) => String(n).padStart(2, '0');

/** Where the primary action leads, judged on the current attempt. */
function nextStep(course: Course, progress: Progress): { label: string; to: string; status: string } {
  if (isComplete(course, progress.answers)) {
    return score(course, progress.answers).passed
      ? { label: 'View your certificate', to: href('results'), status: 'Closed' }
      : { label: 'See your results', to: href('results'), status: 'Reopened' };
  }
  const unseen = course.lessons.findIndex((l) => !progress.seen.includes(l.id));
  if (progress.seen.length === 0) return { label: 'Open the case', to: href('lesson', 1), status: 'Open' };
  if (unseen !== -1) return { label: `Continue with exhibit ${pad(unseen + 1)}`, to: href('lesson', unseen + 1), status: 'In progress' };
  const answered = Object.keys(progress.answers).length;
  return { label: answered ? 'Continue the quiz' : 'Take the quiz', to: href('quiz', answered + 1), status: 'In progress' };
}

/** The case-file cover: title, case fields, the one action, and the evidence log. */
export function Overview({ course, progress, onReset }: Props) {
  const next = nextStep(course, progress);
  const started = progress.seen.length > 0 || Object.keys(progress.answers).length > 0;
  const needed = Math.ceil((course.passPercent / 100) * course.questions.length);
  const answered = Object.keys(progress.answers).length;

  return (
    <>
      <section className="cover" aria-labelledby="cover-title">
        <p className="cover-tab label" aria-hidden="true">Case 001</p>
        <div className="cover-body">
          <div className="cover-head">
            <div>
              <h1 id="cover-title" className="display cover-title" tabIndex={-1}>{course.title}</h1>
              <p className="cover-subtitle">{course.subtitle}</p>
            </div>
            <p className="stamp cover-stamp" aria-label={`Case status: ${next.status}`}>{next.status}</p>
          </div>
          <p className="cover-summary">{course.summary}</p>
          <dl className="case-fields">
            <div><dt>Organization</dt><dd>{course.organization}</dd></div>
            <div><dt>Time</dt><dd className="field">{course.durationMinutes} min</dd></div>
            <div><dt>Exhibits</dt><dd className="field">{pad(course.lessons.length)}</dd></div>
            <div><dt>Rulings</dt><dd className="field">{pad(course.questions.length)}</dd></div>
            <div><dt>To pass</dt><dd className="field">{needed} of {course.questions.length}</dd></div>
          </dl>
          <div className="actions">
            <a className="button primary" href={next.to}>{next.label}</a>
            {started && <button type="button" className="button" onClick={onReset}>Start over</button>}
          </div>
        </div>
      </section>

      <section className="log" aria-labelledby="log-heading">
        <div className="log-head">
          <h2 id="log-heading" className="display">Evidence log</h2>
          <p className="hint field">{progress.seen.length} of {course.lessons.length} examined</p>
        </div>
        <ol className="log-list">
          {course.lessons.map((lesson, i) => {
            const done = progress.seen.includes(lesson.id);
            return (
              <li key={lesson.id} className={done ? 'done' : undefined}>
                <span className={done ? 'tent' : 'tent ghost'} aria-hidden="true">{i + 1}</span>
                <span className="log-code field">EX-{pad(i + 1)}</span>
                <a className="log-title" href={href('lesson', i + 1)}>{lesson.title}</a>
                <span className="log-section">{lesson.section}</span>
                <span className="log-status">{done ? 'Examined' : 'Not yet examined'}</span>
              </li>
            );
          })}
          <li className={answered === course.questions.length ? 'done log-quiz' : 'log-quiz'}>
            <span className={answered === course.questions.length ? 'tent' : 'tent ghost'} aria-hidden="true">Q</span>
            <span className="log-code field">Q-01–{pad(course.questions.length)}</span>
            <a className="log-title" href={href('quiz', Math.min(answered + 1, course.questions.length))}>Your rulings: scam or legit?</a>
            <span className="log-section">The quiz</span>
            <span className="log-status">{answered} of {course.questions.length} ruled</span>
          </li>
        </ol>
      </section>
    </>
  );
}
