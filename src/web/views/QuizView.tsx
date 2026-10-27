import { useRef } from 'react';
import type { Progress } from '../../course/progress.ts';
import { isComplete } from '../../course/scoring.ts';
import type { Course, Verdict } from '../../course/types.ts';
import { Exhibit } from '../examples/Examples.tsx';
import { href } from '../useHashRoute.ts';
import { Rail } from './Rail.tsx';

interface Props {
  course: Course;
  index: number;
  progress: Progress;
  update(change: (current: Progress) => Progress): void;
}

const pad = (n: number) => String(n).padStart(2, '0');
const RULING: Record<Verdict, string> = { scam: 'Scam', legit: 'Legit' };

/** One ruling per screen. A ruling is final; the stamp lands and the markers are set down at once. */
export function QuizView({ course, index, progress, update }: Props) {
  const question = course.questions[index]!;
  const total = course.questions.length;
  const chosen = progress.answers[question.id];
  const feedbackRef = useRef<HTMLDivElement>(null);
  const isLast = index === total - 1;
  const code = `Q-${pad(index + 1)}`;

  function rule(verdict: Verdict) {
    update((p) => ({ ...p, answers: { ...p.answers, [question.id]: verdict } }));
    // Once React has drawn the verdict, move focus to it so it is read out and the keyboard continues from there.
    requestAnimationFrame(() => feedbackRef.current?.focus());
  }

  const correct = chosen === question.answer;
  const nextHref = isLast || isComplete(course, progress.answers) ? href('results') : href('quiz', index + 2);

  return (
    <article className="ruling">
      <Rail
        label="Questions"
        section="quiz"
        current={index}
        items={course.questions.map((q, i) => ({ label: `Question ${i + 1}`, done: progress.answers[q.id] !== undefined }))}
      />

      <h1 className="display sheet-title" tabIndex={-1}>Scam or legit?</h1>
      <p className="custody-strip">
        <span className="field">{code}</span>
        <span>Question {index + 1} of {total}</span>
        <span>{Object.keys(progress.answers).length} ruled</span>
      </p>

      <div className={question.example ? 'ruling-stage' : 'ruling-stage no-exhibit'}>
        <div className="case-note">
          <p className="label">Case note</p>
          <p className="case-note-text">{question.scenario}</p>
        </div>
        {question.example && <Exhibit example={question.example} code={code} reveal={chosen !== undefined} />}
        {/* Examine, then rule: the choice and the verdict come after the exhibit in reading order. */}
        <div className="ruling-act">
          {chosen === undefined ? (
            <div className="rulings" role="group" aria-label="Your ruling">
              <button type="button" className="ruling-button legit" onClick={() => rule('legit')}>
                <span className="ruling-word">Legit</span>
                <span className="ruling-hint">It's genuine</span>
              </button>
              <button type="button" className="ruling-button scam" onClick={() => rule('scam')}>
                <span className="ruling-word">Scam</span>
                <span className="ruling-hint">Report it</span>
              </button>
            </div>
          ) : (
            <div ref={feedbackRef} tabIndex={-1} className={`verdict ${correct ? 'right' : 'wrong'}`}>
              <div className="verdict-head">
                <p className={`stamp ${question.answer}`} aria-hidden="true">{RULING[question.answer]}</p>
                <h2 className="display verdict-title">
                  {correct ? 'Correct ruling' : 'Wrong ruling'}: {question.answer === 'scam' ? 'this is a scam.' : 'this one is legitimate.'}
                </h2>
              </div>
              <p className="verdict-yours field">You ruled: {RULING[chosen]}</p>
              <p>{question.explanation}</p>
              {question.redFlags.length > 0 && !question.example?.marks.length && (
                <>
                  <h3 className="label verdict-flags-heading">What gives it away</h3>
                  <ul className="flags">
                    {question.redFlags.map((flag, i) => <li key={i}>{flag}</li>)}
                  </ul>
                </>
              )}
              <div className="step-nav end">
                <a className="button primary" href={nextHref}>{isLast ? 'Close the case' : 'Next question'}</a>
              </div>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
