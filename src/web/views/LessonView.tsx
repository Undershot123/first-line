import { useEffect } from 'react';
import type { Progress } from '../../course/progress.ts';
import type { Course } from '../../course/types.ts';
import { ExampleFigure } from '../examples/Examples.tsx';
import { href } from '../useHashRoute.ts';

interface Props {
  course: Course;
  index: number;
  update(change: (current: Progress) => Progress): void;
}

export function LessonView({ course, index, update }: Props) {
  const lesson = course.lessons[index]!;
  const total = course.lessons.length;
  const isLast = index === total - 1;

  useEffect(() => {
    update((p) => (p.seen.includes(lesson.id) ? p : { ...p, seen: [...p.seen, lesson.id] }));
  }, [lesson.id, update]);

  return (
    <article className="lesson">
      <nav className="stepper" aria-label="Lessons">
        <p className="stepper-count">Lesson {index + 1} of {total} · {lesson.section}</p>
        <ol>
          {course.lessons.map((l, i) => (
            <li key={l.id}>
              <a href={href('lesson', i + 1)} aria-current={i === index ? 'step' : undefined} aria-label={`Lesson ${i + 1}: ${l.title}`}>
                <span aria-hidden="true">{i + 1}</span>
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <h1 tabIndex={-1}>{lesson.title}</h1>

      <div className={lesson.example ? 'lesson-body with-example' : 'lesson-body'}>
        <div className="lesson-text">
          <ul className="points">
            {lesson.points.map((point, i) => <li key={i}>{point}</li>)}
          </ul>
          <aside className="takeaway" aria-label="Remember">
            <p><strong>Remember:</strong> {lesson.takeaway}</p>
          </aside>
        </div>
        {lesson.example && <ExampleFigure example={lesson.example} />}
      </div>

      <div className="step-nav">
        {index > 0 ? <a className="button" href={href('lesson', index)}>Previous</a> : <a className="button" href={href()}>Course overview</a>}
        {isLast ? (
          <a className="button primary" href={href('quiz', 1)}>Take the quiz</a>
        ) : (
          <a className="button primary" href={href('lesson', index + 2)}>Next lesson</a>
        )}
      </div>
    </article>
  );
}
