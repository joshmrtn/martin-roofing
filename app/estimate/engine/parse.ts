import { z } from 'zod';
import type { Answers, Field } from './types';

/**
 * Why a field's raw value was rejected. The page turns each code into a
 * message, so the engine holds no wording.
 */
export type IssueCode =
  | 'required'
  | 'notANumber'
  | 'notAWholeNumber'
  | 'tooSmall'
  | 'tooBig'
  | 'unknownOption';

export type ParseResult =
  | { ok: true; answers: Answers }
  | { ok: false; issues: Readonly<Partial<Record<string, IssueCode>>> };

/**
 * A raw string, trimmed and with thousands separators dropped ("1,800" is
 * 1800), as a number. Each issue's message is its `IssueCode`.
 */
function numeric(min: number, max: number, whole: boolean) {
  const number = z.number({ error: 'notANumber' });
  return z
    .string({ error: 'required' })
    .trim()
    .min(1, { error: 'required' })
    .transform((value) => Number(value.replaceAll(',', '')))
    .pipe(
      (whole ? number.int({ error: 'notAWholeNumber' }) : number)
        .min(min, { error: 'tooSmall' })
        .max(max, { error: 'tooBig' })
    );
}

function schemaFor(field: Field) {
  switch (field.kind) {
    case 'number':
      return numeric(field.min, field.max, false);
    case 'count':
      return numeric(0, field.max, true);
    case 'choice':
      return z
        .string({ error: 'required' })
        .refine((id) => field.options.some((option) => option.id === id), {
          error: 'unknownOption',
        });
  }
}

/**
 * Checks raw form or URL strings against the fields and turns them into
 * typed answers, or reports the first problem with each field.
 */
export function parseAnswers(
  fields: readonly Field[],
  raw: Readonly<Record<string, string | undefined>>
): ParseResult {
  const schema = z.object(
    Object.fromEntries(fields.map((field) => [field.id, schemaFor(field)]))
  );
  const result = schema.safeParse(raw);
  if (result.success) return { ok: true, answers: result.data };

  const issues: Partial<Record<string, IssueCode>> = {};
  for (const issue of result.error.issues) {
    const id = String(issue.path[0]);
    // Safe cast: every schema above sets its messages to IssueCodes.
    issues[id] ??= issue.message as IssueCode;
  }
  return { ok: false, issues };
}
