import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import { moreWork, projects, type Project } from '../../data/projects'
import AgentAddaArchitecture from './AgentAddaArchitecture'
import SectionHeader from '../layout/SectionHeader'

function ProjectMedia({ project }: { project: Project }) {
  if (project.media.kind === 'phones') {
    return (
      <div className="relative flex aspect-[16/11] items-start justify-center gap-4 overflow-hidden rounded-lg border border-[var(--color-border)] bg-[radial-gradient(ellipse_at_50%_15%,rgba(49,92,245,0.12),transparent_72%)] px-6 pt-8 shadow-[0_16px_40px_rgba(21,27,42,0.08)]">
        {project.media.screens.map((screen, index) => (
          <div
            key={screen.src}
            className={`relative aspect-[9/19] w-[42%] max-w-[172px] overflow-hidden rounded-[1.4rem] border border-[var(--color-border)] bg-white shadow-[0_16px_34px_rgba(21,27,42,0.2)] ${
              index === 1 ? 'translate-y-8' : ''
            }`}
          >
            <Image src={screen.src} alt={screen.alt} fill sizes="(min-width: 1024px) 172px, 40vw" loading="eager" className="object-cover object-top" />
          </div>
        ))}
      </div>
    )
  }

  if (project.media.kind === 'diagram') {
    const { title, steps } = project.media
    return (
      <figure
        className="rounded-lg border border-[var(--color-border)] bg-[#fbfaf6] p-6 shadow-[0_16px_40px_rgba(21,27,42,0.07)] lg:p-8"
        aria-label={`${project.name}: ${title}`}
      >
        <figcaption className="font-mono text-[10px] tracking-[0.14em] text-[var(--color-text-muted)] uppercase">
          {title}
        </figcaption>
        <ol className="mt-5 flex flex-col">
          {steps.map((step, i) => (
            <li key={step.label} className="grid grid-cols-[2.25rem_1fr] gap-3 border-t border-[var(--color-border)] py-4 first:border-t-0">
              <span className="font-mono text-[11px] tracking-[0.1em] text-[var(--color-accent)]">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <p className="text-[16px] tracking-tight text-[var(--color-text-primary)]">{step.label}</p>
                <p className="mt-1 text-[13px] leading-relaxed text-[var(--color-text-secondary)]">{step.detail}</p>
              </div>
            </li>
          ))}
        </ol>
      </figure>
    )
  }

  return (
    <div className="group relative aspect-[16/10] overflow-hidden rounded-lg border border-[var(--color-border)] bg-[#ebe9e2] shadow-[0_16px_40px_rgba(21,27,42,0.09)]">
      <Image
        src={project.media.src}
        alt={project.media.alt}
        fill
        sizes="(min-width: 1024px) 46vw, 92vw"
        loading="eager"
        className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.025]"
      />
    </div>
  )
}

function ProjectVisual({ project }: { project: Project }) {
  if (project.slug !== 'agent-adda' || project.media.kind !== 'screenshot') return <ProjectMedia project={project} />
  return (
    <div className="flex flex-col gap-6">
      <div className="relative aspect-[1650/921] overflow-hidden rounded-lg border border-[var(--color-border)] bg-[#f0f0f0] shadow-[0_16px_40px_rgba(21,27,42,0.12)]">
        <Image src={project.media.src} alt={project.media.alt} fill sizes="(min-width: 1024px) 46vw, 92vw" loading="eager" className="object-cover" />
      </div>
      <AgentAddaArchitecture />
    </div>
  )
}

export default function SelectedWork() {
  return (
    <section id="work" className="relative w-full border-t border-[var(--color-border)] bg-[#f5f3ed] py-24 lg:py-32">
      <div className="shell">
        <SectionHeader
          index="01"
          label="Work"
          title="Selected work"
          intro="AI products first, then the production front-end and mobile work behind them."
        />

        <div className="mt-14 lg:mt-20">
          {projects.map((project, index) => (
            <article
              key={project.slug}
              id={project.slug}
              className={`grid scroll-mt-28 gap-9 border-t border-[var(--color-border)] py-12 first:border-t-0 first:pt-0 lg:grid-cols-[0.86fr_1.14fr] lg:gap-x-16 lg:gap-y-0 lg:py-[4.5rem] ${project.cta ? 'lg:grid-rows-[auto_1fr] lg:items-start' : 'lg:items-center'}`}
            >
              <div className="flex flex-col lg:col-start-1 lg:row-start-1">
                <div className="flex flex-wrap items-center gap-2.5 font-mono text-[10px] tracking-[0.12em] text-[var(--color-text-muted)] uppercase">
                  <span className="text-[var(--color-accent)]">{String(index + 1).padStart(2, '0')}</span>
                  <span aria-hidden="true">/</span>
                  <span>{project.role}</span>
                  {project.flagship && <span className="rounded-full border border-[var(--color-accent)]/40 px-2 py-0.5 text-[var(--color-accent)]">Flagship</span>}
                  {project.year && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span>{project.year}</span>
                    </>
                  )}
                </div>

                <h3 className="mt-4 text-[30px] leading-[1.04] tracking-[-0.045em] lg:text-[42px]">{project.name}</h3>
                <p className="mt-2 font-mono text-[10px] tracking-[0.1em] text-[var(--color-accent)] uppercase">
                  {project.subtitle}
                </p>
                <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-[var(--color-text-secondary)] lg:text-[16px]">
                  {project.summary}
                </p>

                <ul className="mt-6 flex flex-col gap-2.5" aria-label={`${project.name} highlights`}>
                  {project.highlights.map(highlight => (
                    <li key={highlight} className="flex gap-3 text-[14px] leading-[1.7] text-[var(--color-text-secondary)]">
                      <span aria-hidden="true" className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-accent)]" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>

                {project.note && (
                  <p className="mt-6 border-l-2 border-[var(--color-border)] pl-4 text-[13px] leading-relaxed text-[var(--color-text-muted)]">
                    {project.note}
                  </p>
                )}

                <div className="mt-6 flex flex-wrap gap-2">
                  {project.stack.map(tech => (
                    <span key={tech} className="chip">{tech}</span>
                  ))}
                </div>

                {project.links && (
                  <div className="mt-6 flex flex-wrap gap-x-7 gap-y-3">
                    {project.links.map(link => (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 border-b border-[var(--color-accent)]/40 pb-1 font-mono text-[11px] tracking-[0.1em] text-[var(--color-accent)] uppercase transition-colors hover:border-[var(--color-accent)]"
                      >
                        {link.label} <ArrowUpRight size={13} aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                )}
                {project.linkNote && (
                  <p className="mt-3 max-w-xl text-[12px] leading-relaxed text-[var(--color-text-muted)]">{project.linkNote}</p>
                )}
              </div>

              {project.cta && (
                <div className="order-last flex flex-col items-start gap-3 lg:order-none lg:col-start-1 lg:row-start-2 lg:pt-8">
                  <a
                    href={project.cta.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary gap-2 text-[13px] uppercase tracking-[0.06em]"
                  >
                    {project.cta.label} <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                  <p className="max-w-sm text-[13px] leading-relaxed text-[var(--color-text-muted)]">{project.cta.note}</p>
                </div>
              )}

              <div className={`lg:pt-2 ${project.cta ? 'lg:col-start-2 lg:row-span-2 lg:row-start-1' : ''}`}>
                <ProjectVisual project={project} />
              </div>
            </article>
          ))}
        </div>

        <div className="mt-4 border-t border-[var(--color-border)] pt-10">
          <p className="font-mono text-[10px] tracking-[0.14em] text-[var(--color-text-muted)] uppercase">Also built</p>
          <ul className="mt-4 divide-y divide-[var(--color-border)]">
            {moreWork.map(item => (
              <li key={item.name} className="flex flex-col gap-2 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8">
                <p className="text-[15px] text-[var(--color-text-secondary)]">
                  <span className="text-[var(--color-text-primary)]">{item.name}</span> — {item.description}
                </p>
                {item.href && (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center gap-2 font-mono text-[11px] tracking-[0.1em] uppercase text-[var(--color-accent)] transition-colors hover:text-[var(--color-text-primary)]"
                  >
                    {item.label} <ArrowUpRight size={13} aria-hidden="true" />
                  </a>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
