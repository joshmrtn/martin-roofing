import { parseAnswers } from '@/app/estimate/engine/parse';
import type { Answers, Field } from '@/app/estimate/engine/types';
import { initialValues } from '@/app/estimate/format';

/**
 * Form values from a page URL's query string, so a shared link opens with
 * its answers filled in. Each field is checked on its own: a missing or bad
 * value falls back to that field's default without losing the others, and
 * keys that aren't fields are ignored. Hidden fields are checked too, so
 * turning on a toggle never shows a bad value from the link.
 */
export function valuesFromQuery(
  fields: readonly Field[],
  params: URLSearchParams
): Record<string, string> {
  const defaults = initialValues(fields);
  const values = Object.fromEntries(
    fields.map((field) => [
      field.id,
      params.get(field.id) ?? defaults[field.id],
    ])
  );
  const allShown = fields.map((field) => ({ ...field, showWhen: undefined }));
  const parsed = parseAnswers(allShown, values);
  if (parsed.ok) return values;

  for (const id of Object.keys(parsed.issues)) values[id] = defaults[id];
  return values;
}

/** A field's answer before the visitor changes anything. */
const defaultAnswer = (field: Field) =>
  field.kind === 'count' ? 0 : field.kind === 'toggle' ? false : field.default;

/**
 * A query string (without the "?") for valid answers, listing only those
 * that differ from their defaults, so an untouched form has no query at all.
 * Hidden fields have no answer, so they're left out too.
 */
export function queryFromAnswers(
  fields: readonly Field[],
  answers: Answers
): string {
  const params = new URLSearchParams();
  for (const field of fields) {
    const answer = answers[field.id];
    if (answer === undefined) continue;
    if (answer !== defaultAnswer(field)) params.set(field.id, String(answer));
  }
  return params.toString();
}

/** A link to `path` with a query string, leaving off the "?" when it's empty. */
export const hrefWithQuery = (path: string, query: string): string =>
  query ? `${path}?${query}` : path;
