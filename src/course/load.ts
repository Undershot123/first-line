/** The course this build ships: the three files in content/, validated once at start-up. */
import course from '../../content/course.json' with { type: 'json' };
import lessons from '../../content/lessons.json' with { type: 'json' };
import questions from '../../content/questions.json' with { type: 'json' };
import { parseCourse } from './parse.ts';

export const COURSE = parseCourse({ course, lessons, questions });
