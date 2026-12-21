import clsx from 'clsx';
import type { ComponentProps, ReactNode } from 'react';
import { Container } from '@/app/ui/container';

type SectionProps = Omit<ComponentProps<'section'>, 'title'> & {
  /** Used for the heading's `id`, so the section is labelled by its heading. */
  id: string;
  title: ReactNode;
  /** `surface` sets a section apart from its neighbors. */
  tone?: 'default' | 'surface';
};

/** A page section with an `<h2>` heading, at the site's width. */
export function Section({
  id,
  title,
  tone = 'default',
  className,
  children,
  ...props
}: SectionProps) {
  const headingId = `${id}-heading`;
  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={clsx(
        'py-16 sm:py-24',
        { 'bg-surface': tone === 'surface' },
        className
      )}
      {...props}
    >
      <Container className="flex flex-col gap-8">
        <h2 id={headingId} className="text-3xl font-bold tracking-tight">
          {title}
        </h2>
        {children}
      </Container>
    </section>
  );
}
