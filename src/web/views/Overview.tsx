import type { Progress } from '../../course/progress.ts';
import { isComplete, score } from '../../course/scoring.ts';
import type { Course, Lesson } from '../../course/types.ts';
import { href } from '../useHashRoute.ts';

interface Props {
  course: Course;
  progress: Progress;
  onReset(): void;
}

function sections(lessons: readonly Lesson[]): { name: string; lessons: { lesson: Lesson; number: number }[] }[] {
  const groups: { name: string; lessons: { lesson: Lesson; number: number }[] }[] = [];
  lessons.forEach((lesson, i) => {
    const last = groups.at(-1);
    if (last?.name === lesson.section) last.lessons.push({ lesson, number: i + 1 });
    else groups.push({ name: lesson.section, lessons: [{ lesson, number: i + 1 }] });
  });
  return groups;
}

/** Where "Continue" should take the trainee: the first unseen lesson, else the quiz or results. */
function nextStep(course: Course, progress: Progress): { label: string; to: string } {
  // Judged on the current attempt: a failed retake should not still offer the certificate.
  if (isComplete(course, progress.answers)) {
    return score(course, progress.answers).passed
      ? { label: 'View your certificate', to: href('results') }
      : { label: 'See your results', to: href('results') };
  }
  const unseen = course.lessons.findIndex((l) => !progress.seen.includes(l.id));
  if (progress.seen.length === 0) return { label: 'Start the course', to: href('lesson', 1) };
  if (unseen !== -1) return { label: `Continue with lesson ${unseen + 1}`, to: href('lesson', unseen + 1) };
  const answered = Object.keys(progress.answers).length;
  return { label: answered ? 'Continue the quiz' : 'Take the quiz', to: href('quiz', answered + 1) };
}

export function Overview({ course, progress, onReset }: Props) {
  const next = nextStep(course, progress);
  const started = progress.seen.length > 0 || Object.keys(progress.answers).length > 0;
  const needed = Math.ceil((course.passPercent / 100) * course.questions.length);

  return (
    <>
      <div className="hero">
        <h1 tabIndex={-1}>{course.title}</h1>
        <p className="lede">{course.summary}</p>
        <ul className="facts" aria-label="About this course">
          <li><strong>{course.durationMinutes} min</strong> to complete</li>
          <li><strong>{course.lessons.length}</strong> short lessons</li>
          <li><strong>{course.questions.length}</strong> quiz questions</li>
          <li><strong>{needed} of {course.questions.length}</strong> to pass</li>
        </ul>
        <div className="actions">
          <a className="button primary" href={next.to}>{next.label}</a>
          {started && <button type="button" className="button" onClick={onReset}>Start over</button>}
        </div>
      </div>

      <section aria-labelledby="outline-heading" className="outline">
        <h2 id="outline-heading">What you'll cover</h2>
        <p className="progress-line">{progress.seen.length} of {course.lessons.length} lessons done</p>
        {sections(course.lessons).map((group) => (
          <div key={group.name} className="outline-group">
            <h3>{group.name}</h3>
            <ol className="outline-list">
              {group.lessons.map(({ lesson, number }) => {
                const done = progress.seen.includes(lesson.id);
                return (
                  <li key={lesson.id} value={number} className={done ? 'done' : undefined}>
                    <a href={href('lesson', number)}>{lesson.title}</a>
                    {done && <span className="done-tag">Done</span>}
                  </li>
                );
              })}
            </ol>
          </div>
        ))}
        <div className="outline-group">
          <h3>Check what you learned</h3>
          <p><a href={href('quiz', 1)}>The quiz</a>: {course.questions.length} real-world messages. Scam or legit?</p>
        </div>
      </section>
    </>
  );
}
