import { Download } from 'lucide-react'
import { experience } from '../../data/projects'
import { person } from '../../lib/site'
import SectionHeader from '../layout/SectionHeader'

export default function Experience() {
  return (
    <section id="experience" className="relative w-full border-t border-[var(--color-border)] bg-[#fbfaf6] py-24 lg:py-32">
      <div className="shell">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            index="04"
            label="Experience"
            title="Where I've built"
            intro="Frontend foundations, then end-to-end AI products."
          />
          <a
            href={person.resume}
            download
            className="inline-flex w-fit items-center gap-2 border-b border-[var(--color-accent)]/40 pb-1.5 font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--color-accent)] transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-text-primary)]"
          >
            Download CV <Download size={13} aria-hidden="true" />
          </a>
        </div>

        <div className="mt-12 lg:mt-16">
          {experience.map(item => (
            <article
              key={`${item.company}-${item.dates}`}
              className="grid gap-4 border-t border-[var(--color-border)] py-9 first:border-t-0 first:pt-0 lg:grid-cols-[220px_1fr] lg:gap-12 lg:py-10"
            >
              <div className="flex flex-col gap-1.5">
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--color-text-secondary)]">
                  {item.dates}
                </p>
                <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-[var(--color-text-muted)]">
                  {item.location}
                </p>
              </div>

              <div>
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <h3 className="text-[20px] tracking-tight text-[var(--color-text-primary)] lg:text-[23px]">
                    {item.role}
                  </h3>
                  <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--color-accent)]">
                    {item.company}
                  </span>
                </div>
                <ul className="mt-4 flex flex-col gap-2">
                  {item.bullets.map(bullet => (
                    <li key={bullet} className="flex gap-3 text-[14px] leading-relaxed text-[var(--color-text-secondary)] lg:text-[15px]">
                      <span aria-hidden="true" className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-accent)]" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
