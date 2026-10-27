import type { Score } from '../../course/scoring.ts';
import type { Course } from '../../course/types.ts';

const DATE = new Intl.DateTimeFormat('en-US', { dateStyle: 'long' });

interface Props {
  course: Course;
  name: string;
  passedAt: string | null;
  result: Score;
}

/** The certificate as it prints: the print stylesheet hides everything else on the page. */
export function Certificate({ course, name, passedAt, result }: Props) {
  const trimmed = name.trim();
  return (
    <div className="certificate">
      <p className="cert-org">{course.organization}</p>
      <p className="cert-kind">Certificate of completion</p>
      <p className={trimmed ? 'cert-name' : 'cert-name empty'}>{trimmed || 'Your name'}</p>
      <p className="cert-line">completed <strong>{course.title}</strong></p>
      <p className="cert-meta">
        {passedAt ? DATE.format(new Date(passedAt)) : ''} · Score {result.correct} of {result.total}
      </p>
      <p className="cert-demo">Demo course for a fictional company.</p>
    </div>
  );
}
