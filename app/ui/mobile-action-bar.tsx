import { site } from '@/app/site';
import { ButtonAnchor } from '@/app/ui/button';
import { EstimateButton } from '@/app/ui/estimate-button';

/**
 * Call and estimate buttons fixed to the bottom of the screen on phones.
 * `--action-bar-h` reserves room for it at the end of the page.
 */
export function MobileActionBar() {
  return (
    <nav
      aria-label="Contact"
      className="fixed inset-x-0 bottom-0 z-10 grid h-(--action-bar-h)
        grid-cols-2 items-center gap-3 border-t border-border-muted
        bg-background px-4 sm:hidden"
    >
      <ButtonAnchor href={site.phone.href} variant="secondary">
        {site.phone.display}
      </ButtonAnchor>
      <EstimateButton />
    </nav>
  );
}
