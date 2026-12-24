import { fontVariables } from '@/app/fonts';
import type { Locale } from '@/content/types';
import { THEME_SCRIPT } from './theme-script';

/** The <html> and <body> shared by both languages and the 404 page. */
export function Document({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  return (
    <html lang={locale} className={fontVariables} suppressHydrationWarning>
      {/* eslint-disable-next-line @next/next/no-head-element -- App Router layout, not a page */}
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
