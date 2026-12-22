import { entryFor } from '@/app/estimate/engine/estimate';
import type { EstimateConfig } from '@/app/estimate/engine/types';

// Demo numbers, not real quotes: 2026 Massachusetts cost-guide ranges, in
// dollars per square (100 sq ft of roof), installed.

/** How many floors each stories option means. */
const floors: Record<string, number> = { '1': 1, '2': 2, '3': 3 };

/**
 * How much bigger a sloped roof is than the area it covers: the standard
 * rise-over-run factors for about 4/12, 7/12 and 10/12.
 */
const pitchArea: Record<string, number> = {
  low: 1.05,
  medium: 1.16,
  steep: 1.3,
};

/** Eaves overhang: about 1.5 ft all around a 30 × 40 ft house. */
const overhang = 1.15;

export const roofing: EstimateConfig = {
  fields: [
    {
      kind: 'number',
      id: 'livingArea',
      label: 'Living area',
      min: 400,
      max: 10_000,
      default: 1800,
      unit: 'sq ft',
    },
    {
      kind: 'choice',
      id: 'stories',
      label: 'Stories',
      options: [
        { id: '1', label: '1' },
        { id: '2', label: '2' },
        { id: '3', label: '3' },
      ],
      default: '2',
    },
    {
      kind: 'choice',
      id: 'pitch',
      label: 'Roof pitch',
      options: [
        { id: 'low', label: 'Low' },
        { id: 'medium', label: 'Medium' },
        { id: 'steep', label: 'Steep' },
      ],
      default: 'medium',
    },
    {
      kind: 'choice',
      id: 'material',
      label: 'Material',
      options: [
        { id: 'asphalt', label: 'Architectural asphalt shingles' },
        { id: 'metal', label: 'Standing-seam metal' },
        { id: 'cedar', label: 'Cedar shake' },
        { id: 'slate', label: 'Slate' },
      ],
      default: 'asphalt',
    },
    {
      kind: 'choice',
      id: 'layers',
      label: 'Layers to tear off',
      // Building code allows at most two layers on a roof.
      options: [
        { id: '1', label: '1' },
        { id: '2', label: '2' },
      ],
      default: '1',
    },
    { kind: 'count', id: 'chimneys', label: 'Chimneys', max: 4 },
    { kind: 'count', id: 'skylights', label: 'Skylights', max: 6 },
  ],

  quantity(answers) {
    const stories = answers.choice('stories');
    const pitch = answers.choice('pitch');
    const footprint =
      answers.number('livingArea') / entryFor(floors, 'stories', stories);
    const roofArea = footprint * overhang * entryFor(pitchArea, 'pitch', pitch);
    return roofArea / 100;
  },
  quantityLabel: 'Roof size',
  describeQuantity: (squares) =>
    `About ${(Math.round(squares) * 100).toLocaleString('en-US')} sq ft`,

  perUnit: [
    {
      field: 'material',
      label: 'Material',
      prices: {
        asphalt: { low: 600, high: 900 },
        metal: { low: 1100, high: 1600 },
        cedar: { low: 1000, high: 1500 },
        slate: { low: 2000, high: 3000 },
      },
    },
    {
      // Including disposal.
      field: 'layers',
      label: 'Tear-off',
      prices: {
        '1': { low: 150, high: 225 },
        '2': { low: 225, high: 325 },
      },
    },
  ],

  multipliers: [
    // Staging and hauling materials up.
    { field: 'stories', factors: { '1': 1, '2': 1.05, '3': 1.15 } },
    // Harnesses and slower work on a steep roof.
    { field: 'pitch', factors: { low: 1, medium: 1, steep: 1.2 } },
  ],

  addOns: [
    // Reflashing around each chimney.
    {
      field: 'chimneys',
      label: 'Chimney flashing',
      each: { low: 400, high: 1200 },
    },
    // A new skylight with new flashing.
    { field: 'skylights', label: 'Skylights', each: { low: 600, high: 1800 } },
  ],

  roundTo: 500,
};
