import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'TODO: site title',
  description: 'TODO: site description',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
