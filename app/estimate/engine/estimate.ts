import type {
  AnswerReader,
  Answers,
  Estimate,
  EstimateConfig,
  EstimateLine,
  Range,
} from './types';

/**
 * Snaps an amount to whole cents. Floating-point math leaves noise such as
 * 5500.000000000001, which rounding up would turn into the next step.
 */
function toCents(amount: number): number {
  return Math.round(amount * 100) / 100;
}

/**
 * Reads answers by field id, and throws if one is missing or of the wrong
 * type. That means a config and its answers disagree, which is a bug.
 */
function reader(answers: Answers): AnswerReader {
  const wrongType = (id: string, type: string) =>
    new Error(`Answer "${id}" should be a ${type}, not ${answers[id]}`);
  return {
    number(id) {
      const value = answers[id];
      if (typeof value !== 'number') throw wrongType(id, 'number');
      return value;
    },
    choice(id) {
      const value = answers[id];
      if (typeof value !== 'string') throw wrongType(id, 'string');
      return value;
    },
  };
}

/** Looks up the entry for the chosen option, and throws if there is none. */
export function entryFor<T>(
  table: Readonly<Record<string, T>>,
  field: string,
  option: string
): T {
  if (!Object.hasOwn(table, option)) {
    throw new Error(`No entry for "${field}" option "${option}"`);
  }
  return table[option];
}

export function estimate(config: EstimateConfig, answers: Answers): Estimate {
  const read = reader(answers);
  const quantity = config.quantity(read);

  const factor = config.multipliers.reduce(
    (product, { field, factors }) =>
      product * entryFor(factors, field, read.choice(field)),
    1
  );
  const scale = (range: Range, by: number): Range => ({
    low: range.low * by,
    high: range.high * by,
  });

  const lines: EstimateLine[] = [
    ...config.perUnit.map(({ field, prices }) => ({
      field,
      amount: scale(
        entryFor(prices, field, read.choice(field)),
        quantity * factor
      ),
    })),
    ...config.addOns
      .filter(({ field }) => read.number(field) > 0)
      .map(({ field, each }) => ({
        field,
        amount: scale(each, read.number(field) * factor),
      })),
  ];

  const low = lines.reduce((sum, line) => sum + line.amount.low, 0);
  const high = lines.reduce((sum, line) => sum + line.amount.high, 0);
  const step = config.roundTo;
  return {
    low: Math.floor(toCents(low) / step) * step,
    high: Math.ceil(toCents(high) / step) * step,
    quantity,
    lines,
  };
}
