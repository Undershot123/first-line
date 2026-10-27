import { useRef } from 'react';
import type { Progress } from '../../course/progress.ts';
import { isComplete } from '../../course/scoring.ts';
import type { Course, Verdict } from '../../course/types.ts';
import { ExampleFigure } from '../examples/Examples.tsx';
import { href } from '../useHashRoute.ts';

interface Props {
  course: Course;
  index: number;
  progress: Progress;
  update(change: (current: Progress) => Progress): void;
}

const VERDICT_LABEL: Record<Verdict, string> = { scam: "It's a scam", legit: 'Looks legit' };

/** One question per screen. An answer is final; feedback explains it at once. */
export function QuizView({ course, index, progress, update }: Props) {
  const question = course.questions[index]!;
  const total = course.questions.length;
  const chosen = progress.answers[question.id];
  const feedbackRef = useRef<HTMLDivElement>(null);
  const isLast = index === total - 1;

  function answer(verdict: Verdict) {
    update((p) => ({ ...p, answers: { ...p.answers, [question.id]: verdict } }));
    // After React renders the feedback, move focus to it so it is read out and keyboard users continue from there.
    requestAnimationFrame(() => feedbackRef.current?.focus());
  }

  const correct = chosen === question.answer;
  const answered = Object.keys(progress.answers).length;
  const nextHref = isLast || isComplete(course, progress.answers) ? href('results') : href('quiz', index + 2);

  return (
    <article className="quiz">
      <div className="quiz-progress">
        <p>Question {index + 1} of {total}</p>
        <progress className="meter" aria-label="Questions answered" max={total} value={answered} />
      </div>

      <h1 tabIndex={-1}>Scam or legit?</h1>
      <p className="scenario">{question.scenario}</p>
      {question.example && <ExampleFigure example={question.example} />}

      {chosen === undefined ? (
        <div className="verdicts" role="group" aria-label="Your answer">
          <button type="button" className="button verdict" onClick={() => answer('legit')}>{VERDICT_LABEL.legit}</button>
          <button type="button" className="button verdict" onClick={() => answer('scam')}>{VERDICT_LABEL.scam}</button>
        </div>
      ) : (
        <div ref={feedbackRef} tabIndex={-1} className={`feedback ${correct ? 'right' : 'wrong'}`}>
          <h2>{correct ? 'Correct' : 'Not quite'}: {question.answer === 'scam' ? 'this is a scam.' : 'this one is legitimate.'}</h2>
          <p className="feedback-yours">You answered: {VERDICT_LABEL[chosen]}.</p>
          <p>{question.explanation}</p>
          {question.redFlags.length > 0 && (
            <>
              <h3>What gives it away</h3>
              <ul className="flags">
                {question.redFlags.map((flag, i) => <li key={i}>{flag}</li>)}
              </ul>
            </>
          )}
          <div className="step-nav">
            <a className="button primary" href={nextHref}>{isLast ? 'See your results' : 'Next question'}</a>
          </div>
        </div>
      )}
    </article>
  );
}
