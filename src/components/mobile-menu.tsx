'use client';

import { useEffect, useRef, useState } from 'react';
import { CloseIcon, MenuIcon } from './icons';

interface Props {
  links: { href: string; label: string }[];
  label: string;
  openLabel: string;
  closeLabel: string;
}

export function MobileMenu({ links, label, openLabel, closeLabel }: Props) {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== 'Escape') return;
      setOpen(false);
      button.current?.focus();
    }
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? closeLabel : openLabel}
        onClick={() => setOpen(!open)}
        className="-mr-3 grid size-11 cursor-pointer place-items-center"
      >
        {open ? <CloseIcon /> : <MenuIcon />}
      </button>
      <nav
        id="mobile-menu"
        aria-label={label}
        hidden={!open}
        className="absolute inset-x-0 top-full border-b border-line bg-bg px-5 pb-4"
      >
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            onClick={() => setOpen(false)}
            className="flex min-h-12 items-center border-t border-line text-lg font-medium"
          >
            {link.label}
          </a>
        ))}
      </nav>
    </div>
  );
}
