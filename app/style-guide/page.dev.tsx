import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { Badge } from '@/app/ui/badge';
import { Button, ButtonLink } from '@/app/ui/button';
import { Card } from '@/app/ui/card';
import { Input } from '@/app/ui/input';
import { Switch } from '@/app/ui/switch';
import { TextLink } from '@/app/ui/text-link';
import { ColorTokens } from '@/app/style-guide/color-tokens';
import { readColorTokens } from '@/app/style-guide/read-tokens';

export const metadata: Metadata = {
  title: 'Style guide',
  robots: { index: false },
};

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-4">
      <h2 className="border-b border-border-muted pb-2 text-xl font-semibold">
        {title}
      </h2>
      {children}
    </section>
  );
}

export default function StyleGuide() {
  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-12 p-8">
      <header>
        <h1 className="text-3xl font-bold">Style Guide</h1>
        <p className="text-fg-muted">
          Dev server only. Not part of the static export.
        </p>
      </header>

      <Section title="Color Tokens">
        <ColorTokens tokens={readColorTokens()} />
      </Section>

      <Section title="Buttons">
        <div className="flex flex-wrap items-center gap-4">
          <Button>Primary</Button>
          <Button size="lg">Primary Large</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="secondary" size="lg">
            Secondary Large
          </Button>
          <Button disabled>Disabled</Button>
          <ButtonLink href="#mock">Button Link</ButtonLink>
        </div>
      </Section>

      <Section title="Text Link">
        <p>
          Running text with <TextLink href="#mock">an inline link</TextLink> in
          the middle of it.
        </p>
      </Section>

      <Section title="Inputs">
        <div className="grid gap-6 sm:grid-cols-2">
          <Input label="Default" />
          <Input label="With placeholder" placeholder="Placeholder text" />
          <Input label="With hint" hint="Helper text under the field." />
          <Input
            label="Invalid"
            defaultValue="not-an-email"
            error="Enter a valid email address."
          />
          <Input label="Valid" defaultValue="2,400" success="Looks good." />
          <Input label="Disabled" defaultValue="Can't edit this" disabled />
        </div>
      </Section>

      <Section title="Switch">
        <div className="flex flex-col gap-4">
          <Switch label="Off" />
          <Switch label="On" defaultChecked />
        </div>
      </Section>

      <Section title="Card and Badge">
        <div className="flex flex-wrap items-start gap-6">
          <Card className="max-w-xs">
            <p>A card on the page canvas.</p>
          </Card>
          <Badge>Badge</Badge>
        </div>
      </Section>

      {/* Every token used the way its comment in globals.css says. */}
      <Section title="Mock Section">
        <div id="mock" className="grid gap-8 lg:grid-cols-2 lg:items-center">
          <div className="flex flex-col items-start gap-4">
            <Badge>Notice this!</Badge>
            <h3 className="text-4xl font-bold">Get Your Estimate Today!</h3>
            <p className="text-lg text-fg-muted">
              A new roof buys peace of mind for years to come.
            </p>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href="#estimate" size="lg">
                Get Your Free Estimate
              </ButtonLink>
              <ButtonLink href="#mock" variant="secondary" size="lg">
                Questions? We're Here to Help
              </ButtonLink>
            </div>
          </div>

          <Card id="estimate">
            <form className="flex flex-col gap-4">
              <h3 className="text-lg font-semibold">Roofing Price Estimate</h3>
              <Input
                label="Roof area (sq ft)"
                inputMode="numeric"
                defaultValue="2,400"
                success="Looks good."
              />
              <Input label="ZIP code" inputMode="numeric" placeholder="12345" />
              <Input
                label="Email"
                type="email"
                defaultValue="name@example"
                hint="We'll send your estimate here."
                error="Enter a valid email address."
              />
              <Button>Get Your Free Estimate</Button>
              <hr className="border-border-muted" />
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm text-fg-muted">Estimated cost</p>
                  <p className="text-2xl font-bold">$9,800 – $12,400</p>
                </div>
                <Badge>Estimate</Badge>
              </div>
              <p className="text-sm text-fg-muted">
                This price is an estimate only: a real quote requires seeing
                your actual roof.{' '}
                <TextLink href="#mock">
                  Learn more about how our estimates work
                </TextLink>
                .
              </p>
            </form>
          </Card>
        </div>
      </Section>
    </div>
  );
}
