import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import course from '../../content/course.json' with { type: 'json' };
import lessons from '../../content/lessons.json' with { type: 'json' };
import questions from '../../content/questions.json' with { type: 'json' };
import { CourseError, parseCourse } from './parse.ts';
import { parseProgress } from './progress.ts';
import { score } from './scoring.ts';
import type { Course } from './types.ts';

const shipped = (): Course => parseCourse({ course, lessons, questions });
const clone = <T>(value: T): T => structuredClone(value);

describe('shipped content', () => {
  it('parses with no problems', () => {
    const parsed = shipped();
    assert.equal(parsed.lessons.length, 8);
    assert.equal(parsed.questions.length, 10);
  });

  it('fills every token and leaves none behind', () => {
    const text = JSON.stringify(shipped());
    assert.doesNotMatch(text, /\{\{/);
    assert.match(text, /security@example\.com/);
  });

  it('uses only reserved, made-up addresses and phone numbers', () => {
    const text = JSON.stringify(shipped());
    // Hostnames: after an @, after https://, or a bare host followed by a path.
    const hosts = [
      ...text.matchAll(/@([a-z0-9.-]+[a-z])/gi),
      ...text.matchAll(/https?:\/\/([a-z0-9-]+(?:\.[a-z0-9-]+)+)/gi),
      ...text.matchAll(/(?<![@/\w.-])((?:[a-z0-9-]+\.)+[a-z]+)\//gi),
    ].map((m) => m[1]!.toLowerCase());
    assert.ok(hosts.length > 5, 'expected to find the content\'s addresses');
    for (const host of hosts) {
      // example.com and the .example suffix are reserved for documentation (RFC 2606): never real sites.
      assert.match(host, /(^|\.)example\.com$|\.example$/, `unexpected domain: ${host}`);
    }
    const phones = text.match(/\(?\d{3}\)?[ -]\d{3}-\d{4}/g) ?? [];
    assert.ok(phones.length >= 3, 'expected to find the phone numbers in the content');
    for (const phone of phones) {
      // 555-0100 to 555-0199, after any area code, is reserved for fiction.
      assert.match(phone, /\)?[ -]555-01\d\d$/, `phone number outside the fictional 555-01xx range: ${phone}`);
    }
  });

  it('mixes scams and legitimate messages', () => {
    const verdicts = shipped().questions.map((q) => q.answer);
    assert.ok(verdicts.includes('scam') && verdicts.includes('legit'));
  });
});

describe('validation', () => {
  it('reports every problem, with where it is', () => {
    const badQuestions = clone(questions) as Record<string, unknown>[];
    badQuestions[0]!.answer = 'maybe';
    delete badQuestions[1]!.explanation;
    const error = (() => {
      try {
        parseCourse({ course, lessons, questions: badQuestions });
      } catch (caught) {
        return caught;
      }
    })();
    assert.ok(error instanceof CourseError);
    assert.ok(error.problems.some((p) => p.includes('questions.json.questions[0].answer')));
    assert.ok(error.problems.some((p) => p.includes('questions.json.questions[1].explanation')));
  });

  it('rejects an unknown token instead of showing it', () => {
    const badLessons = clone(lessons) as { takeaway: string }[];
    badLessons[0]!.takeaway = 'Call {{nobody}}';
    assert.throws(() => parseCourse({ course, lessons: badLessons, questions }), /unknown token \{\{nobody\}\}/);
  });

  it('requires red flags on a scam and unique ids', () => {
    const badQuestions = clone(questions) as Record<string, unknown>[];
    badQuestions[0]!.redFlags = [];
    badQuestions[2]!.id = badQuestions[3]!.id;
    assert.throws(() => parseCourse({ course, lessons, questions: badQuestions }), (e: unknown) =>
      e instanceof CourseError && e.problems.some((p) => p.includes('red flag')) && e.problems.some((p) => p.includes('more than once')));
  });

  it('rejects an example of an unknown kind', () => {
    const badLessons = clone(lessons) as Record<string, unknown>[];
    badLessons[1]!.example = { kind: 'fax' };
    assert.throws(() => parseCourse({ course, lessons: badLessons, questions }), /kind: must be one of/);
  });
});

describe('evidence markers and plates', () => {
  it('pins every shipped marker to a part its example has', () => {
    const c = shipped();
    const marked = [...c.lessons, ...c.questions].filter((item) => (item.example?.marks.length ?? 0) > 0);
    assert.ok(marked.length >= 8, 'lessons and scams carry markers');
    assert.ok(c.questions.filter((q) => q.answer === 'legit').every((q) => (q.example?.marks.length ?? 0) === 0), 'legitimate examples carry no red-flag markers');
  });

  it('rejects a marker on a part the example does not have', () => {
    const badLessons = clone(lessons) as { example?: { marks?: { at: string; note: string }[] } }[];
    badLessons[1]!.example!.marks = [{ at: 'body-9', note: 'Nowhere' }];
    assert.throws(() => parseCourse({ course, lessons: badLessons, questions }), /marks\[0\]\.at: must be one of: from, subject, body-1/);
  });

  it('rejects an unknown plate', () => {
    const badLessons = clone(lessons) as { plate: string }[];
    badLessons[0]!.plate = 'balloon';
    assert.throws(() => parseCourse({ course, lessons: badLessons, questions }), /plate: must be one of/);
  });
});

describe('scoring', () => {
  const all = (c: Course, wrong: number) =>
    Object.fromEntries(c.questions.map((q, i) => [q.id, i < wrong ? (q.answer === 'scam' ? 'legit' : 'scam') : q.answer]));

  it('passes at exactly the pass mark and fails one below it', () => {
    const c = shipped();
    assert.equal(c.passPercent, 80);
    assert.equal(score(c, all(c, 2)).passed, true);
    assert.equal(score(c, all(c, 3)).passed, false);
  });

  it('counts unanswered questions as missed', () => {
    const c = shipped();
    const result = score(c, {});
    assert.equal(result.correct, 0);
    assert.equal(result.missed.length, c.questions.length);
  });
});

describe('saved progress', () => {
  it('keeps what fits the course and drops the rest', () => {
    const c = shipped();
    const raw = JSON.stringify({
      seen: ['why-people', 'gone-lesson', 'why-people'],
      answers: { 'payroll-form': 'scam', 'old-question': 'legit', 'parcel-text': 'maybe' },
      traineeName: 'Sam',
      passedAt: 'not a date',
    });
    assert.deepEqual(parseProgress(raw, c), { seen: ['why-people'], answers: { 'payroll-form': 'scam' }, traineeName: 'Sam', passedAt: null });
  });

  it('starts fresh from missing or broken data', () => {
    const c = shipped();
    assert.deepEqual(parseProgress(null, c).answers, {});
    assert.deepEqual(parseProgress('{not json', c).seen, []);
  });
});
