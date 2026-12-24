/** A low-to-high spread. Every amount of money in an estimate is a range. */
export type Range = { low: number; high: number };

type BaseField = {
  /** Key in the answers and in the page URL. */
  id: string;
  label: string;
  /**
   * Show (and check) this field only while another field has this answer.
   * While hidden, it's left out of the answers and the page URL.
   */
  showWhen?: { field: string; is: string | boolean };
};

/** A typed-in number, such as living area. */
export type NumberField = BaseField & {
  kind: 'number';
  min: number;
  max: number;
  default: number;
  /** Shown after the field, such as "sq ft". */
  unit?: string;
  /** Helper text shown under the field. */
  hint?: string;
};

export type ChoiceOption = { id: string; label: string };

/** Pick one of a few options, such as roofing material. */
export type ChoiceField = BaseField & {
  kind: 'choice';
  options: readonly ChoiceOption[];
  /** Id of the option picked at first. */
  default: string;
};

/** How many of something, from 0 to `max`, such as chimneys. */
export type CountField = BaseField & {
  kind: 'count';
  max: number;
};

/** On or off, off at first, such as "I know my roof size". */
export type ToggleField = BaseField & {
  kind: 'toggle';
};

export type Field = NumberField | ChoiceField | CountField | ToggleField;

/**
 * Validated answers, keyed by field id: option ids for choice fields,
 * booleans for toggles, numbers for the others. Hidden fields are left out. Build them with `parseAnswers`, which checks them against
 * the config.
 */
export type Answers = Readonly<Record<string, string | number | boolean>>;

/** Typed access to the answers, for a config's `quantity`. */
export type AnswerReader = {
  number(id: string): number;
  choice(id: string): string;
  toggle(id: string): boolean;
};

/** A dollar range per unit of quantity for each option of a choice field. */
export type PerUnitPrice = {
  field: string;
  /** Names this part of the price in the breakdown. */
  label: string;
  prices: Readonly<Record<string, Range>>;
};

/** A factor on the whole price for each option of a choice field. */
export type Multiplier = {
  field: string;
  factors: Readonly<Record<string, number>>;
};

/** A dollar range for each one of something a count field counts. */
export type AddOn = {
  field: string;
  /** Names this part of the price in the breakdown. */
  label: string;
  each: Range;
};

/**
 * Everything one trade's calculator needs: the form's fields and how answers
 * become a price.
 */
export type EstimateConfig = {
  fields: readonly Field[];
  /** The job's size in the trade's unit, such as roofing squares. */
  quantity(answers: AnswerReader): number;
  /** Names the quantity in the breakdown, such as "Roof size". */
  quantityLabel: string;
  /**
   * The quantity in words for the breakdown, such as "About 1,200 sq ft".
   * Gets the answers too, to tell a measured size from a worked-out one.
   */
  describeQuantity(quantity: number, answers: AnswerReader): string;
  /** Per-unit prices, summed; the first is usually the material. */
  perUnit: readonly PerUnitPrice[];
  multipliers: readonly Multiplier[];
  addOns: readonly AddOn[];
  /** The estimate's ends are rounded outward to a multiple of this. */
  roundTo: number;
};

/** One part of the price, already scaled by the multipliers. */
export type EstimateLine = { field: string; amount: Range };

export type Estimate = Range & {
  quantity: number;
  /** The quantity in words, from the config's `describeQuantity`. */
  quantityText: string;
  lines: readonly EstimateLine[];
};
