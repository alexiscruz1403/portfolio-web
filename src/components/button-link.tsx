const BASE =
  'inline-flex min-h-12 items-center gap-2 border px-5.5 font-semibold no-underline transition-colors duration-200 active:opacity-80';

const VARIANTS = {
  solid: 'border-accent bg-accent text-on-accent hover:border-ink hover:bg-ink hover:text-bg',
  outline: 'border-ink hover:bg-ink hover:text-bg',
};

type Props = React.ComponentProps<'a'> & { variant?: keyof typeof VARIANTS };

export function ButtonLink({ variant = 'outline', className = '', ...props }: Props) {
  return <a className={`${BASE} ${VARIANTS[variant]} ${className}`} {...props} />;
}

export const EXTERNAL = { target: '_blank', rel: 'noopener' } as const;
