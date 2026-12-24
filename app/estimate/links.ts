/** The estimate page's path. */
export const estimatePath = '/estimate';

/** The id of the calculator, on every page that has one. */
export const calculatorId = 'calculator';

/**
 * Pages with the calculator on them. There, "Free Estimate" buttons jump to
 * it instead of leaving, so answers already typed in aren't lost.
 */
export const calculatorPages: readonly string[] = ['/', estimatePath];
