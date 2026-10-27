/**
 * Fills {{tokens}} in every string of a JSON value from the course's contacts, so a phone number
 * or address is written once in course.json and used anywhere. An unknown token is a problem,
 * never left in the text.
 */
const TOKEN = /\{\{\s*([a-zA-Z][\w.]*)\s*\}\}/g;

export function fillTokens(value: unknown, tokens: Readonly<Record<string, string>>, problems: string[], path: string): unknown {
  if (typeof value === 'string') {
    return value.replace(TOKEN, (match, name: string) => {
      const replacement = tokens[name];
      if (replacement !== undefined) return replacement;
      problems.push(`${path}: unknown token ${match}; define "${name}" under "contacts" in course.json`);
      return match;
    });
  }
  if (Array.isArray(value)) return value.map((item, i) => fillTokens(item, tokens, problems, `${path}[${i}]`));
  if (typeof value === 'object' && value !== null) {
    return Object.fromEntries(
      Object.entries(value).map(([key, item]) => [key, fillTokens(item, tokens, problems, `${path}.${key}`)]),
    );
  }
  return value;
}
