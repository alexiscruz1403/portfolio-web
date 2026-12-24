import { TECH, type TechName } from '@/content/tech';

/** Always next to the name of the technology, so it is hidden from screen readers. */
export function TechLogo({ name, className }: { name: TechName; className: string }) {
  const { logo, mono } = TECH[name];

  return (
    // eslint-disable-next-line @next/next/no-img-element -- static SVG
    <img
      src={`/logos/${logo}.svg`}
      alt=""
      width={28}
      height={28}
      loading="lazy"
      className={`shrink-0 object-contain ${mono ? 'dark:brightness-0 dark:invert' : ''} ${className}`}
    />
  );
}
