import type { Score } from '../../course/scoring.ts';
import type { Course } from '../../course/types.ts';

const DATE = new Intl.DateTimeFormat('en-US', { dateStyle: 'long' });

interface Props {
  course: Course;
  name: string;
  passedAt: string | null;
  result: Score;
}

/** The certificate as a case sign-off form. The print stylesheet leaves it alone on the page. */
export function Certificate({ course, name, passedAt, result }: Props) {
  const trimmed = name.trim();
  return (
    <div className="certificate">
      <div className="cert-tape">
        <span>Certificate of completion</span>
        <span className="field">Case 001</span>
      </div>
      <div className="cert-body">
        <p className="cert-org">{course.organization}</p>
        <p className="display cert-title">{course.title}</p>
        <p className="cert-subtitle">{course.subtitle}</p>
        <dl className="cert-fields">
          <div>
            <dt>Date</dt>
            <dd className="field">{passedAt ? DATE.format(new Date(passedAt)) : '—'}</dd>
          </div>
          <div>
            <dt>Rulings correct</dt>
            <dd className="field">{result.correct} of {result.total}</dd>
          </div>
        </dl>
        <div className="cert-sign">
          <p className={trimmed ? 'cert-sign-line' : 'cert-sign-line empty'}>{trimmed || 'Your name'}</p>
          <p className="cert-sign-label">Examined and closed by</p>
        </div>
        <p className="stamp legit cert-stamp" aria-hidden="true">Case closed</p>
        <p className="cert-demo">Demo course for a fictional company.</p>
      </div>
    </div>
  );
}
