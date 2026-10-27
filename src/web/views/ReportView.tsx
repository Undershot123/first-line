import type { Course } from '../../course/types.ts';

/** Report it, as a chain of custody: each step hands the evidence on. */
export function ReportView({ course }: { course: Course }) {
  const { report } = course;
  return (
    <section className="report">
      <h1 className="display sheet-title" tabIndex={-1}>{report.title}</h1>
      <p className="report-intro">{report.intro}</p>
      <ol className="custody">
        {report.steps.map((s, i) => (
          <li key={s.title}>
            <span className="tent" aria-hidden="true">{i + 1}</span>
            <div>
              <h2 className="display custody-title">{s.title}</h2>
              <p>{s.detail}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
