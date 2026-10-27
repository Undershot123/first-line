/**
 * Turns the three content files into a Course, or throws a CourseError listing every problem.
 * This is the boundary that makes the module swappable: a new course is new JSON, and a mistake
 * in it stops the build (a test parses the shipped content) instead of reaching a trainee.
 */
import { Reader } from './reader.ts';
import { fillTokens } from './tokens.ts';
import { PLATES, VERDICTS, type Course, type Example, type ExampleBody, type ExampleKind, type Lesson, type Question } from './types.ts';

export interface CourseFiles {
  course: unknown;
  lessons: unknown;
  questions: unknown;
}

export class CourseError extends Error {
  readonly problems: readonly string[];

  constructor(problems: readonly string[]) {
    super(`The course content has ${problems.length} problem(s):\n- ${problems.join('\n- ')}`);
    this.name = 'CourseError';
    this.problems = problems;
  }
}

const EXAMPLE_KINDS: readonly ExampleKind[] = ['email', 'sms', 'link', 'prompt'];

type Unmarked<K extends ExampleKind> = Extract<ExampleBody, { kind: K }>;

/** One reader per example kind; adding a kind means adding an entry here, its targets, and a component. */
const EXAMPLE_READERS: { [K in ExampleKind]: (r: Reader) => Unmarked<K> } = {
  email: (r) => ({ kind: 'email', fromName: r.text('fromName'), fromAddress: r.text('fromAddress'), subject: r.text('subject'), body: r.texts('body') }),
  sms: (r) => ({ kind: 'sms', sender: r.text('sender'), messages: r.texts('messages') }),
  link: (r) => ({ kind: 'link', shownText: r.text('shownText'), actualUrl: r.text('actualUrl') }),
  prompt: (r) => ({ kind: 'prompt', app: r.text('app'), message: r.text('message'), detail: r.text('detail') }),
};

/** The parts of each example kind that a marker can point at. */
export function exampleTargets(example: ExampleBody): string[] {
  switch (example.kind) {
    case 'email':
      return ['from', 'subject', ...example.body.map((_, i) => `body-${i + 1}`)];
    case 'sms':
      return ['sender', ...example.messages.map((_, i) => `message-${i + 1}`)];
    case 'link':
      return ['shown', 'actual'];
    case 'prompt':
      return ['app', 'message', 'detail'];
  }
}

function readExample(parent: Reader): Example | null {
  if (!parent.has('example')) return null;
  const r = parent.child('example');
  if (!r.isObject()) return null;
  const kind = r.oneOf('kind', EXAMPLE_KINDS);
  if (!kind) return null;
  const unmarked = EXAMPLE_READERS[kind](r);
  const targets = exampleTargets(unmarked);
  const marks = (r.has('marks') ? r.list('marks', { allowEmpty: true }) : []).map((m) => {
    const at = m.oneOf('at', targets) ?? targets[0]!;
    return { at, note: m.text('note') };
  });
  return { ...unmarked, marks } as Example;
}

function readTokens(course: unknown, problems: string[]): Record<string, string> {
  const contacts = new Reader(course, 'course.json', problems).child('contacts');
  if (!contacts.isObject()) return {};
  const tokens: Record<string, string> = {};
  for (const [key, value] of Object.entries(course && typeof course === 'object' ? (course as { contacts: object }).contacts : {})) {
    if (typeof value === 'string' && value.trim() !== '') tokens[key] = value.trim();
    else problems.push(`course.json.contacts.${key}: must be non-empty text`);
  }
  return tokens;
}

function uniqueIds(items: readonly { id: string }[], file: string, problems: string[]): void {
  const seen = new Set<string>();
  for (const { id } of items) {
    if (seen.has(id)) problems.push(`${file}: id "${id}" is used more than once`);
    seen.add(id);
  }
}

export function parseCourse(files: CourseFiles): Course {
  const problems: string[] = [];
  const tokens = readTokens(files.course, problems);
  const course = new Reader(fillTokens(files.course, tokens, problems, 'course.json'), 'course.json', problems);
  const lessonsFile = new Reader({ lessons: fillTokens(files.lessons, tokens, problems, 'lessons.json') }, 'lessons.json', problems);
  const questionsFile = new Reader({ questions: fillTokens(files.questions, tokens, problems, 'questions.json') }, 'questions.json', problems);

  const lessons: Lesson[] = lessonsFile.list('lessons').map((r) => ({
    id: r.text('id'),
    section: r.text('section'),
    title: r.text('title'),
    points: r.texts('points'),
    plate: r.oneOf('plate', PLATES) ?? 'hook',
    example: readExample(r),
    takeaway: r.text('takeaway'),
  }));

  const questions: Question[] = questionsFile.list('questions').map((r) => {
    const answer = r.oneOf('answer', VERDICTS) ?? 'scam';
    const redFlags = r.texts('redFlags', { allowEmpty: true });
    if (answer === 'scam' && redFlags.length === 0) r.problem('a scam must list at least one red flag');
    return { id: r.text('id'), scenario: r.text('scenario'), example: readExample(r), answer, explanation: r.text('explanation'), redFlags };
  });

  uniqueIds(lessons, 'lessons.json', problems);
  uniqueIds(questions, 'questions.json', problems);

  const report = course.child('report');
  const result: Course = {
    id: course.text('id'),
    version: course.number('version', 1, 1000),
    organization: course.text('organization'),
    title: course.text('title'),
    subtitle: course.text('subtitle'),
    summary: course.text('summary'),
    durationMinutes: course.number('durationMinutes', 1, 240),
    passPercent: course.number('passPercent', 1, 100),
    lessons,
    questions,
    report: {
      title: report.text('title'),
      intro: report.text('intro'),
      steps: report.list('steps').map((s) => ({ title: s.text('title'), detail: s.text('detail') })),
    },
  };

  if (problems.length > 0) throw new CourseError(problems);
  return result;
}
