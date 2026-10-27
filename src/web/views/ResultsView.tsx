import { useEffect, useId } from 'react';
import type { Progress } from '../../course/progress.ts';
import { isComplete, score } from '../../course/scoring.ts';
import type { Course } from '../../course/types.ts';
import { go, href } from '../useHashRoute.ts';
import { Certificate } from './Certificate.tsx';

interface Props {
  course: Course;
  progress: Progress;
  update(change: (current: Progress) => Progress): void;
}

export function ResultsView({ course, progress, update }: Props) {
  const complete = isComplete(course, progress.answers);
  const result = score(course, progress.answers);
  const nameId = useId();

  // The first pass is the certificate's date; retaking later doesn't move it.
  useEffect(() => {
    if (complete && result.passed && !progress.passedAt) {
      update((p) => ({ ...p, passedAt: new Date().toISOString() }));
    }
  }, [complete, result.passed, progress.passedAt, update]);

  if (!complete) {
    const first = course.questions.findIndex((q) => progress.answers[q.id] === undefined);
    return (
      <>
        <h1 tabIndex={-1}>Finish the quiz first</h1>
        <p>You've answered {Object.keys(progress.answers).length} of {course.questions.length} questions.</p>
        <p><a className="button primary" href={href('quiz', first + 1)}>Go to question {first + 1}</a></p>
      </>
    );
  }

  function retake() {
    update((p) => ({ ...p, answers: {} }));
    go('quiz', 1);
  }

  return (
    <>
      <h1 tabIndex={-1}>{result.passed ? 'You passed' : 'Not this time'}</h1>
      <p className="score">
        <strong>{result.correct} of {result.total}</strong> correct ({result.percent}%). The pass mark is {course.passPercent}%.
      </p>

      {result.passed ? (
        <section aria-labelledby="cert-heading" className="cert-section">
          <h2 id="cert-heading">Your certificate</h2>
          <div className="field no-print">
            <label htmlFor={nameId}>Name on the certificate</label>
            <input
              id={nameId}
              type="text"
              autoComplete="name"
              maxLength={80}
              value={progress.traineeName}
              onChange={(e) => update((p) => ({ ...p, traineeName: e.target.value }))}
            />
            <p className="hint">Stays in this browser. Nothing is sent anywhere.</p>
          </div>
          <Certificate course={course} name={progress.traineeName} passedAt={progress.passedAt} result={result} />
          <div className="actions no-print">
            <button type="button" className="button primary" onClick={() => window.print()} disabled={progress.traineeName.trim() === ''}>
              Print or save as PDF
            </button>
            {progress.traineeName.trim() === '' && <p className="hint">Add your name to print it.</p>}
          </div>
        </section>
      ) : (
        <p>You need {Math.ceil((course.passPercent / 100) * result.total)} of {result.total}. Review what you missed below, then try again.</p>
      )}

      {result.missed.length > 0 && (
        <section aria-labelledby="missed-heading" className="missed no-print">
          <h2 id="missed-heading">{result.passed ? 'The ones you missed' : 'Review these'}</h2>
          <ol>
            {result.missed.map((q) => (
              <li key={q.id}>
                <p className="missed-scenario">{q.scenario}</p>
                <p><strong>{q.answer === 'scam' ? 'Scam.' : 'Legitimate.'}</strong> {q.explanation}</p>
              </li>
            ))}
          </ol>
        </section>
      )}

      <div className="actions no-print">
        <button type="button" className="button" onClick={retake}>Retake the quiz</button>
        <a className="button" href={href('report')}>How to report a scam</a>
      </div>
    </>
  );
}
