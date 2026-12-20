import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Style guide',
  robots: { index: false },
};

export default function StyleGuide() {
  return (
    <main className="mx-auto w-full max-w-5xl p-8">
      <h1 className="text-3xl font-bold">Style guide</h1>
      <p className="text-fg-muted">
        Dev server only. Not part of the static export.
      </p>
    </main>
  );
}
