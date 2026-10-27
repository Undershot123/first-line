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
      <section className="results">
        <h1 className="display sheet-title" tabIndex={-1}>The case is still open</h1>
        <p className="results-score">You've ruled on {Object.keys(progress.answers).length} of {course.questions.length} questions.</p>
        <div className="actions"><a className="button primary" href={href('quiz', first + 1)}>Go to question {first + 1}</a></div>
      </section>
    );
  }

  function retake() {
    update((p) => ({ ...p, answers: {} }));
    go('quiz', 1);
  }

  const needed = Math.ceil((course.passPercent / 100) * result.total);

  return (
    <section className="results">
      <div className="results-head no-print">
        <h1 className="display sheet-title" tabIndex={-1}>{result.passed ? 'Case closed' : 'Case reopened'}</h1>
        <p className={`stamp ${result.passed ? 'legit' : 'scam'}`} aria-hidden="true">{result.passed ? 'Passed' : 'Not yet'}</p>
      </div>
      <p className="results-score no-print">
        <strong className="field">{result.correct} of {result.total}</strong> rulings correct ({result.percent}%). The pass mark is {needed} of {result.total}.
      </p>

      <div className="results-body">
      {result.passed ? (
        <section aria-labelledby="cert-heading" className="cert-section">
          <h2 id="cert-heading" className="sr-only">Your certificate</h2>
          <div className="form-row no-print">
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
        <p className="no-print">You need {needed} of {result.total}. Review the exhibits below, then rule again.</p>
      )}

      {result.missed.length > 0 && (
        <section aria-labelledby="missed-heading" className="missed no-print">
          <h2 id="missed-heading" className="display">{result.passed ? 'The rulings you missed' : 'Review these'}</h2>
          <ol className="missed-list">
            {result.missed.map((q) => (
              <li key={q.id}>
                <p className="missed-scenario">{q.scenario}</p>
                <p><span className={`stamp small ${q.answer}`}>{q.answer === 'scam' ? 'Scam' : 'Legit'}</span> {q.explanation}</p>
              </li>
            ))}
          </ol>
        </section>
      )}

      </div>

      <div className="actions no-print">
        <button type="button" className="button" onClick={retake}>Rule again</button>
        <a className="button" href={href('report')}>How to report a scam</a>
      </div>
    </section>
  );
}
