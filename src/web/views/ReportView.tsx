import type { Course } from '../../course/types.ts';

export function ReportView({ course }: { course: Course }) {
  const { report } = course;
  return (
    <>
      <h1 tabIndex={-1}>{report.title}</h1>
      <p className="lede">{report.intro}</p>
      <ol className="report-steps">
        {report.steps.map((s) => (
          <li key={s.title}>
            <h2>{s.title}</h2>
            <p>{s.detail}</p>
          </li>
        ))}
      </ol>
    </>
  );
}
