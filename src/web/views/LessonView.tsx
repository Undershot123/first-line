import { useEffect } from 'react';
import type { Progress } from '../../course/progress.ts';
import type { Course } from '../../course/types.ts';
import { Exhibit } from '../examples/Examples.tsx';
import { LessonPlate } from '../plates/Plates.tsx';
import { href } from '../useHashRoute.ts';
import { Rail } from './Rail.tsx';

interface Props {
  course: Course;
  progress: Progress;
  index: number;
  update(change: (current: Progress) => Progress): void;
}

const pad = (n: number) => String(n).padStart(2, '0');

/** One exhibit sheet: the plate and the artifact as evidence, then what to know and what to remember. */
export function LessonView({ course, progress, index, update }: Props) {
  const lesson = course.lessons[index]!;
  const total = course.lessons.length;
  const isLast = index === total - 1;
  const code = `EX-${pad(index + 1)}`;

  useEffect(() => {
    update((p) => (p.seen.includes(lesson.id) ? p : { ...p, seen: [...p.seen, lesson.id] }));
  }, [lesson.id, update]);

  return (
    <article className="sheet">
      <Rail
        label="Exhibits"
        section="lesson"
        current={index}
        items={course.lessons.map((l, i) => ({ label: `Exhibit ${i + 1}: ${l.title}`, done: progress.seen.includes(l.id) }))}
      />

      <h1 className="display sheet-title" tabIndex={-1}>{lesson.title}</h1>
      <p className="custody-strip">
        <span className="field">{code}</span>
        <span>Exhibit {index + 1} of {total}</span>
        <span>{lesson.section}</span>
      </p>

      <div className="sheet-stage">
        <figure className="plate-frame">
          <LessonPlate plate={lesson.plate} />
          <figcaption className="plate-placard field">
            <span>Case 001</span>
            <span>{code}</span>
            <span>Plate {pad(index + 1)}</span>
          </figcaption>
        </figure>
        <Notes points={lesson.points} takeaway={lesson.takeaway} />
      </div>

      {lesson.example && (
        <section className="sheet-evidence" aria-label="The exhibit">
          <Exhibit example={lesson.example} code={code} />
        </section>
      )}

      <div className="step-nav">
        {index > 0 ? <a className="button" href={href('lesson', index)}>Previous exhibit</a> : <a className="button" href={href()}>Case file</a>}
        {isLast ? (
          <a className="button primary" href={href('quiz', 1)}>Make your rulings</a>
        ) : (
          <a className="button primary" href={href('lesson', index + 2)}>Next exhibit</a>
        )}
      </div>
    </article>
  );
}

function Notes({ points, takeaway }: { points: string[]; takeaway: string }) {
  return (
    <div className="notes">
      <section aria-labelledby="know-heading">
        <h2 id="know-heading" className="label notes-heading">What to know</h2>
        <ol className="points">
          {points.map((point, i) => <li key={i}>{point}</li>)}
        </ol>
      </section>
      <aside className="remember" aria-label="Remember">
        <p className="remember-text">{takeaway}</p>
      </aside>
    </div>
  );
}
