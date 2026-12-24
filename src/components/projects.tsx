import { PROJECTS } from '@/content/site';
import type { Content, ProjectId } from '@/content/types';
import { ButtonLink, EXTERNAL } from './button-link';
import { ExternalIcon } from './icons';
import { SECTION_TITLE } from './section';
import { TechLogo } from './tech-logo';

const STEPS = ['problem', 'thinking', 'decision', 'result'] as const;

export function Projects({ content }: { content: Content }) {
  const { projects, ui } = content;

  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="border-t border-line py-16 md:py-24"
    >
      <div className="grid items-end gap-x-6 gap-y-4 lg:grid-cols-12">
        <h2 id="projects-title" className={`lg:col-span-4 ${SECTION_TITLE}`}>
          {projects.title}
        </h2>
        <p className="max-w-[56ch] text-lg text-muted lg:col-span-8">{projects.intro}</p>
      </div>

      {PROJECTS.map((project) => {
        const copy = projects.items[project.id];
        return (
          <article
            key={project.id}
            aria-labelledby={`${project.id}-title`}
            className="mt-20 grid gap-x-6 gap-y-8 first-of-type:mt-12 lg:grid-cols-12"
          >
            <div className="border border-line bg-card lg:col-span-8">
              <Screenshot id={project.id} alt={`${ui.screenshot} ${project.name}`} />
            </div>
            <div className="flex flex-col lg:col-span-4">
              <h3
                id={`${project.id}-title`}
                className="text-[clamp(1.75rem,3vw,2.375rem)] leading-[1.08] tracking-[-0.03em]"
              >
                {copy.headline}
              </h3>
              <p className="mt-4 font-semibold text-accent">{project.name}</p>
              <p className="text-muted">{copy.summary}</p>
              <ul className="mt-5 flex flex-wrap gap-x-4 gap-y-2.5 text-[15px] text-muted">
                {project.stack.map((name) => (
                  <li key={name} className="flex items-center gap-2">
                    <TechLogo name={name} className="size-5" />
                    {name}
                  </li>
                ))}
              </ul>
              <div className="mt-7 flex flex-wrap gap-3 lg:mt-auto lg:pt-7">
                <ButtonLink variant="solid" href={project.demoUrl} {...EXTERNAL}>
                  {ui.demo}
                  <span className="sr-only">
                    {project.name} {ui.newTab}
                  </span>
                  <ExternalIcon />
                </ButtonLink>
                {project.repoUrl && (
                  <ButtonLink href={project.repoUrl} {...EXTERNAL}>
                    {ui.code}
                    <span className="sr-only">
                      {project.name} {ui.newTab}
                    </span>
                  </ButtonLink>
                )}
              </div>
            </div>
            <dl className="grid gap-6 sm:grid-cols-2 sm:gap-y-8 lg:col-span-12 lg:grid-cols-4">
              {STEPS.map((step) => {
                const isResult = step === 'result';
                return (
                  <div
                    key={step}
                    className={`border-t-2 pt-4 ${isResult ? 'border-accent' : 'border-line'}`}
                  >
                    <dt className="font-display text-lg leading-snug font-semibold">
                      {projects.labels[step]}
                    </dt>
                    <dd className={`mt-2 text-[15.5px] ${isResult ? '' : 'text-muted'}`}>
                      {copy[step]}
                    </dd>
                  </div>
                );
              })}
            </dl>
          </article>
        );
      })}
    </section>
  );
}

/** The hidden theme is never downloaded: lazy images inside `display: none` do not load. */
function Screenshot({ id, alt }: { id: ProjectId; alt: string }) {
  return (['light', 'dark'] as const).map((theme) => (
    // eslint-disable-next-line @next/next/no-img-element -- static export, no optimizer
    <img
      key={theme}
      src={`/projects/${id}-${theme}-1280.webp`}
      srcSet={[480, 800, 1280]
        .map((width) => `/projects/${id}-${theme}-${width}.webp ${width}w`)
        .join(', ')}
      sizes="(min-width: 1248px) 790px, (min-width: 1024px) 64vw, calc(100vw - 40px)"
      width={1280}
      height={800}
      loading="lazy"
      decoding="async"
      alt={alt}
      className={`h-auto w-full ${theme === 'light' ? 'dark:hidden' : 'hidden dark:block'}`}
    />
  ));
}
