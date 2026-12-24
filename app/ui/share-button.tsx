'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Button } from '@/app/ui/button';

type ShareButtonProps = {
  children: ReactNode;
  /** Shown, and announced, after the link is copied. */
  copiedMessage: string;
  /** Shown, and announced, if the link couldn't be copied either. */
  failedMessage: string;
  /** Title for the share sheet, where the device shows one. */
  title?: string;
  /**
   * The link to share; a relative one is resolved against the current page.
   * Defaults to the current page.
   */
  url?: string;
  className?: string;
};

/** How long a message stays before it clears. */
const messageMs = 4000;

/**
 * Shares a link, the current page's by default: through the device's share sheet where
 * the browser has one (most phones, some desktops), else by copying it.
 */
export function ShareButton({
  children,
  copiedMessage,
  failedMessage,
  title,
  url,
  className,
}: ShareButtonProps) {
  const [message, setMessage] = useState('');
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  function show(text: string) {
    setMessage(text);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setMessage(''), messageMs);
  }

  async function share() {
    // Cleared first, so a second copy is announced again.
    setMessage('');
    const data = {
      title,
      url: new URL(url ?? '', window.location.href).href,
    };
    if ('canShare' in navigator && navigator.canShare(data)) {
      try {
        await navigator.share(data);
        return;
      } catch (error) {
        // Closing the share sheet isn't an error; anything else falls back
        // to copying.
        if (error instanceof DOMException && error.name === 'AbortError') {
          return;
        }
      }
    }
    try {
      await navigator.clipboard.writeText(data.url);
      show(copiedMessage);
    } catch {
      show(failedMessage);
    }
  }

  return (
    <div className={className}>
      <Button variant="secondary" size="lg" className="w-full" onClick={share}>
        {children}
      </Button>
      {/* Always in the page, so screen readers watch it before it fills. */}
      <p
        role="status"
        className="mt-2 min-h-5 text-center text-sm text-fg-muted"
      >
        {message}
      </p>
    </div>
  );
}
