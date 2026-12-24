import { CONTACT, CV } from '@/content/site';
import type { Content, Locale } from '@/content/types';
import { ButtonLink, EXTERNAL } from './button-link';
import { DownloadIcon, ExternalIcon } from './icons';
import { Section } from './section';

const LINK =
  'inline-flex min-h-11 items-center gap-1.5 font-medium underline underline-offset-[5px] transition-colors duration-200 hover:text-accent';

export function Contact({ content, locale }: { content: Content; locale: Locale }) {
  const { contact, ui } = content;
  const cv = CV[locale];

  return (
    <Section id="contact" title={contact.title}>
      <p className="mb-7 max-w-[52ch] text-lg text-muted">{contact.text}</p>
      <a
        href={`mailto:${CONTACT.email}`}
        className="font-display text-[clamp(1.25rem,3.3vw,2.375rem)] leading-tight font-semibold tracking-[-0.03em] wrap-anywhere underline decoration-accent decoration-2 underline-offset-8 transition-colors duration-200 hover:text-accent"
      >
        {CONTACT.email}
      </a>
      <ul className="mt-7 flex flex-wrap gap-x-8 gap-y-2">
        <li>
          <a href={CONTACT.phoneHref} className={LINK}>
            {CONTACT.phone}
          </a>
        </li>
        {[
          { name: 'LinkedIn', href: CONTACT.linkedin },
          { name: 'GitHub', href: CONTACT.github },
        ].map((link) => (
          <li key={link.name}>
            <a href={link.href} {...EXTERNAL} className={LINK}>
              {link.name}
              <span className="sr-only">{ui.newTab}</span>
              <ExternalIcon />
            </a>
          </li>
        ))}
      </ul>
      {cv && (
        <ButtonLink href={cv} download className="mt-9">
          <DownloadIcon />
          {contact.cv}
        </ButtonLink>
      )}
    </Section>
  );
}
