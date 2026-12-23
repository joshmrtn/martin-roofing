'use client';

import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { Button } from '@/app/ui/button';
import { TextButton } from '@/app/ui/text-link';

type InfoDialogProps = {
  /** The text of the link-styled button that opens the dialog. */
  trigger: ReactNode;
  /** The dialog's heading, which also names it for screen readers. */
  title: string;
  children: ReactNode;
};

/**
 * A short explanation that opens over the page, from a link-styled button
 * in running text. A native `<dialog>`: the browser keeps focus inside it,
 * closes it on Escape, and returns focus to the button afterwards.
 *
 * The dialog is rendered into `<body>`, not next to the button: the button
 * can sit inside a `<p>`, which can't hold a heading or a form. A closed
 * dialog shows nothing, so it's only created the first time it opens.
 */
export function InfoDialog({ trigger, title, children }: InfoDialogProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const [created, setCreated] = useState(false);

  // The first time, the dialog only exists after this render.
  useEffect(() => {
    if (created) {
      dialog.current?.showModal();
    }
  }, [created]);

  function open() {
    if (dialog.current) {
      dialog.current.showModal();
    } else {
      setCreated(true);
    }
  }

  return (
    <>
      <TextButton onClick={open}>{trigger}</TextButton>
      {created &&
        createPortal(
          <dialog
            ref={dialog}
            aria-labelledby={titleId}
            // A click on the backdrop lands on the dialog itself, not its
            // content, so it closes the dialog too.
            onClick={(event) => {
              if (event.target === event.currentTarget) {
                event.currentTarget.close();
              }
            }}
            className="m-auto w-full max-w-md rounded-lg border
              border-border-muted bg-background p-0 text-foreground shadow-lg
              backdrop:bg-foreground/50"
          >
            <div className="flex flex-col gap-4 p-6">
              <h2 id={titleId} className="text-xl font-semibold">
                {title}
              </h2>
              <div className="flex flex-col gap-3 text-fg-muted">
                {children}
              </div>
              {/* A form with method="dialog" closes the dialog on submit. */}
              <form method="dialog" className="flex justify-end">
                <Button type="submit" variant="secondary">
                  Close
                </Button>
              </form>
            </div>
          </dialog>,
          document.body
        )}
    </>
  );
}
