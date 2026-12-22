import type { Metadata } from 'next';
import { Container } from '@/app/ui/container';

export const metadata: Metadata = {
  title: 'Free Estimate',
};

/** Placeholder until the calculator branch builds the real page. */
export default function Estimate() {
  return (
    <Container className="flex flex-col gap-4 py-16 sm:py-24">
      <h1 className="text-4xl font-bold tracking-tight">Free Estimate</h1>
      <p className="text-fg-muted">Estimate calculator coming soon</p>
    </Container>
  );
}
