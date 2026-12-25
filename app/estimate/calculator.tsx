import clsx from 'clsx';
import { useSearchParams } from 'next/navigation';
import { Suspense, useState, type ReactNode } from 'react';
import { estimate } from '@/app/estimate/engine/estimate';
import {
  parseAnswers,
  shownFields,
  type IssueCode,
} from '@/app/estimate/engine/parse';
import type { EstimateConfig, Field } from '@/app/estimate/engine/types';
import { formatRange, initialValues } from '@/app/estimate/format';
import {
  hrefWithQuery,
  queryFromAnswers,
  valuesFromQuery,
} from '@/app/estimate/query';
import { site } from '@/app/site';
import { ButtonAnchor } from '@/app/ui/button';
import { Card } from '@/app/ui/card';
import { Input } from '@/app/ui/input';
import { RadioGroup } from '@/app/ui/radio-group';
import { ShareButton } from '@/app/ui/share-button';
import { Switch } from '@/app/ui/switch';

type CalculatorProps = {
  config: EstimateConfig;
  /** Fields tucked into a drawer that opens on a yes-or-no question. */
  extras: { summary: string; fields: readonly string[] };
  /** Under the price: what the estimate is and isn't. */
  disclaimer: ReactNode;
  /** Pictures for choice options, by field id, then option id. */
  optionArt?: Readonly<Record<string, Readonly<Record<string, ReactNode>>>>;
  /** Where shared links open: the page that reads answers from its URL. */
  sharePath: string;
  /**
   * Keep the answers in this page's URL. Off where the form is embedded on
   * another page, so that page's URL stays clean; its share button still
   * links to `sharePath` with the answers.
   */
  keepInUrl?: boolean;
  /** Level of the "Your Estimate" heading, to fit the page's outline. */
  headingLevel?: 2 | 3;
};

/** How much each breakdown line is rounded, so it doesn't look exact. */
const lineRoundTo = 100;

const count = (n: number) => n.toLocaleString('en-US');

function messageFor(field: Field, code: IssueCode): string {
  switch (code) {
    case 'required':
      return field.kind === 'choice' ? 'Choose an option' : 'Enter a number';
    case 'notANumber':
      return 'Enter a number, like 1,800';
    case 'notAWholeNumber':
      return 'Enter a whole number';
    case 'tooSmall':
    case 'tooBig': {
      const min = field.kind === 'number' ? field.min : 0;
      const max =
        field.kind === 'number' || field.kind === 'count' ? field.max : 0;
      return `Enter a number from ${count(min)} to ${count(max)}`;
    }
    case 'unknownOption':
      return 'Choose an option';
  }
}

/**
 * An estimate form for any trade's config. The price updates as the visitor
 * answers, and the answers can be shared as a link to `sharePath`. Rendered on the client: the config holds functions,
 * which can't be passed from a server component, so a client file imports
 * it and renders this.
 */
export function Calculator(props: CalculatorProps) {
  if (props.keepInUrl === false) {
    return (
      <CalculatorForm {...props} initial={initialValues(props.config.fields)} />
    );
  }
  // The page is prerendered without a URL, so the HTML holds the form at
  // its defaults; reading the query string waits for the browser (Next
  // requires the Suspense boundary for it, or the build fails).
  return (
    <Suspense
      fallback={
        <CalculatorForm
          {...props}
          initial={initialValues(props.config.fields)}
        />
      }
    >
      <CalculatorFromUrl {...props} />
    </Suspense>
  );
}

/** The form, starting from the answers in the URL's query string. */
function CalculatorFromUrl(props: CalculatorProps) {
  const params = useSearchParams();
  return (
    <CalculatorForm
      {...props}
      initial={valuesFromQuery(
        props.config.fields,
        new URLSearchParams(params)
      )}
    />
  );
}

/**
 * The form itself, starting from `initial` (only read on the first render).
 * With `keepInUrl`, each change to valid answers replaces the URL's query
 * string, without a new history entry, so the back button leaves the page
 * in one step.
 */
function CalculatorForm({
  config,
  extras,
  disclaimer,
  optionArt,
  sharePath,
  keepInUrl = true,
  headingLevel = 2,
  initial,
}: CalculatorProps & { initial: Readonly<Record<string, string>> }) {
  const [values, setValues] = useState(initial);
  // A shared link with extras opens the drawer, so nothing in the price is
  // hidden. Read once: after that, the visitor opens and closes it.
  const [extrasOpen] = useState(() =>
    extras.fields.some((id) => initial[id] !== initialValues(config.fields)[id])
  );
  // The last answers that parsed. Typing 2400 passes through 2, 24 and 240,
  // all too small; the price stays put instead of flickering away.
  const [validValues, setValidValues] = useState(values);
  // Errors wait until the visitor leaves a field, so typing isn't scolded.
  const [touched, setTouched] = useState<ReadonlySet<string>>(new Set());

  const parsed = parseAnswers(config.fields, values);
  const lastValid = parseAnswers(config.fields, validValues);
  const result = lastValid.ok ? estimate(config, lastValid.answers) : undefined;
  // Mute the price, and say why, while a shown error means it's out of date.
  const stale =
    !parsed.ok && Object.keys(parsed.issues).some((id) => touched.has(id));

  function set(id: string, value: string) {
    const next = { ...values, [id]: value };
    setValues(next);
    const result = parseAnswers(config.fields, next);
    if (!result.ok) return;
    setValidValues(next);
    if (!keepInUrl) return;
    window.history.replaceState(
      null,
      '',
      hrefWithQuery(
        window.location.pathname,
        queryFromAnswers(config.fields, result.answers)
      )
    );
  }
  const touch = (id: string) =>
    setTouched((current) => new Set(current).add(id));

  function renderField(field: Field) {
    if (field.kind === 'toggle') {
      return (
        <Switch
          key={field.id}
          name={field.id}
          label={field.label}
          checked={values[field.id] === 'true'}
          onChange={(event) => set(field.id, String(event.target.checked))}
        />
      );
    }
    if (field.kind === 'choice') {
      return (
        <RadioGroup
          key={field.id}
          legend={field.label}
          name={field.id}
          value={values[field.id]}
          onChange={(value) => set(field.id, value)}
          options={field.options.map((option) => ({
            value: option.id,
            label: option.label,
            art: optionArt?.[field.id]?.[option.id],
          }))}
        />
      );
    }
    const code = parsed.ok ? undefined : parsed.issues[field.id];
    return (
      <Input
        key={field.id}
        name={field.id}
        label={
          field.kind === 'number' && field.unit
            ? `${field.label} (${field.unit})`
            : field.label
        }
        hint={field.kind === 'number' ? field.hint : undefined}
        value={values[field.id]}
        onChange={(event) => set(field.id, event.target.value)}
        onBlur={() => touch(field.id)}
        error={
          code && touched.has(field.id) ? messageFor(field, code) : undefined
        }
        // A text field, not type="number", so "1,800" can be typed; counts
        // are small, so their steppers help.
        {...(field.kind === 'count'
          ? { type: 'number', min: 0, max: field.max, step: 1 }
          : { type: 'text' })}
        inputMode="numeric"
        autoComplete="off"
        className="max-w-xs"
      />
    );
  }

  // Hidden fields aren't rendered, but their values stay in state, so
  // turning a toggle off and on again brings back what was typed.
  const shown = shownFields(config.fields, values);
  const main = shown.filter((field) => !extras.fields.includes(field.id));
  const drawer = shown.filter((field) => extras.fields.includes(field.id));
  const shareUrl = hrefWithQuery(
    sharePath,
    lastValid.ok ? queryFromAnswers(config.fields, lastValid.answers) : ''
  );
  const Heading = `h${headingLevel}` as const;
  const labelFor = (field: string) =>
    [...config.perUnit, ...config.addOns].find((rule) => rule.field === field)
      ?.label ?? field;

  return (
    <div className="grid items-start gap-10 lg:grid-cols-[1fr_22rem]">
      {/* No submit: the estimate updates as they answer. The handler keeps
          Enter in a text field from reloading the page. */}
      <form
        className="flex flex-col gap-8"
        onSubmit={(event) => event.preventDefault()}
      >
        {main.map(renderField)}
        <details
          open={extrasOpen}
          className="rounded-md border border-border-muted"
        >
          <summary
            className="cursor-pointer rounded-md p-4 font-medium outline-focus
              focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            {extras.summary}
          </summary>
          <div className="flex flex-col gap-6 px-4 pb-4">
            {drawer.map(renderField)}
          </div>
        </details>
      </form>

      <Card className="flex flex-col gap-4 lg:sticky lg:top-8">
        <Heading className="text-xl font-bold tracking-tight">
          Your Estimate
        </Heading>
        {result && (
          <div
            className={clsx('flex flex-col gap-4 transition-colors', {
              'text-fg-muted': stale,
            })}
          >
            {/* Only the price is announced when it changes, not the
                breakdown under it, and always in full (aria-atomic), not
                just the digits that changed. */}
            <output
              aria-live="polite"
              aria-atomic
              className="text-3xl font-bold tracking-tight"
            >
              {formatRange(result)}
            </output>
            {/* Always in the page, so screen readers watch it before it
                fills, and always one line tall, so the buttons below don't
                move just as someone presses one. */}
            <p
              role="status"
              className="-mt-2 min-h-5 text-sm font-medium text-danger"
            >
              {stale && 'Not updated. Check your answers.'}
            </p>
            <dl className="grid grid-cols-[1fr_auto] gap-x-4 gap-y-1 text-sm">
              <dt className="text-fg-muted">{config.quantityLabel}</dt>
              <dd className="text-right">{result.quantityText}</dd>
              {result.lines.map((line) => (
                <div key={line.field} className="contents">
                  <dt className="text-fg-muted">{labelFor(line.field)}</dt>
                  <dd className="text-right">
                    {formatRange(line.amount, lineRoundTo)}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        )}
        <p className="text-sm text-fg-muted">{disclaimer}</p>
        <ButtonAnchor href={site.phone.href} size="lg">
          Call for a Free Consultation
        </ButtonAnchor>
        <ShareButton
          title={`Your ${site.name} Estimate`}
          url={shareUrl}
          copiedMessage="Link copied"
          failedMessage="Couldn't copy the link. Copy it from the address bar."
        >
          Share Your Estimate
        </ShareButton>
      </Card>
    </div>
  );
}
