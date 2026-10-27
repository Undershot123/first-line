/**
 * Reads typed values out of untrusted JSON and records every problem with its path, so one run
 * reports all of a course file's mistakes, not just the first.
 */
export class Reader {
  readonly #problems: string[];
  readonly #path: string;
  readonly #value: unknown;

  constructor(value: unknown, path: string, problems: string[] = []) {
    this.#value = value;
    this.#path = path;
    this.#problems = problems;
  }

  get problems(): readonly string[] {
    return this.#problems;
  }

  problem(message: string): void {
    this.#problems.push(`${this.#path}: ${message}`);
  }

  #field(key: string): Reader {
    const record = isRecord(this.#value) ? this.#value : {};
    return new Reader(record[key], `${this.#path}.${key}`, this.#problems);
  }

  isObject(): boolean {
    if (isRecord(this.#value)) return true;
    this.problem('must be an object');
    return false;
  }

  has(key: string): boolean {
    return isRecord(this.#value) && this.#value[key] !== undefined && this.#value[key] !== null;
  }

  text(key: string): string {
    const field = this.#field(key);
    if (typeof field.#value === 'string' && field.#value.trim() !== '') return field.#value.trim();
    field.problem('must be non-empty text');
    return '';
  }

  number(key: string, min: number, max: number): number {
    const field = this.#field(key);
    const value = field.#value;
    if (typeof value === 'number' && Number.isInteger(value) && value >= min && value <= max) return value;
    field.problem(`must be a whole number from ${min} to ${max}`);
    return min;
  }

  oneOf<T extends string>(key: string, allowed: readonly T[]): T | null {
    const field = this.#field(key);
    if (typeof field.#value === 'string' && (allowed as readonly string[]).includes(field.#value)) return field.#value as T;
    field.problem(`must be one of: ${allowed.join(', ')}`);
    return null;
  }

  texts(key: string, { allowEmpty = false } = {}): string[] {
    return this.list(key, { allowEmpty }).map((item, i) => {
      if (typeof item.#value === 'string' && item.#value.trim() !== '') return item.#value.trim();
      item.problem(`item ${i} must be non-empty text`);
      return '';
    });
  }

  list(key: string, { allowEmpty = false } = {}): Reader[] {
    const field = this.#field(key);
    if (!Array.isArray(field.#value)) {
      field.problem('must be a list');
      return [];
    }
    if (!allowEmpty && field.#value.length === 0) field.problem('must not be empty');
    return field.#value.map((item, i) => new Reader(item, `${field.#path}[${i}]`, this.#problems));
  }

  child(key: string): Reader {
    return this.#field(key);
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}
