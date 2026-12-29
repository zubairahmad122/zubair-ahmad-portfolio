import { skills } from '../../data/projects'
import SectionHeader from '../layout/SectionHeader'

export default function Skills() {
  return (
    <section id="skills" className="relative w-full border-t border-[var(--color-border)] bg-[#fbfaf6] py-24 lg:py-32">
      <div className="shell">
        <SectionHeader
          index="02"
          label="Technical skills"
          title="Tech stack"
          intro="From React interfaces to LangGraph agents, grouped by what each tool is for."
        />

        <div className="mt-12 grid gap-px overflow-hidden rounded-lg border border-[var(--color-border)] bg-[var(--color-border)] shadow-[0_18px_48px_rgba(21,27,42,0.06)] sm:grid-cols-2 lg:grid-cols-3 lg:mt-16">
          {skills.map(category => (
            <div
              key={category.title}
              className={`flex flex-col p-6 transition-colors duration-300 hover:bg-[#f0f3ff] lg:p-7 ${category.title === 'Tools and infrastructure' ? 'sm:col-span-2 lg:col-span-3' : ''} ${category.primary ? 'bg-[#fbfaf6]' : 'bg-[#f5f3ed]'}`}
            >
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-mono text-[11px] uppercase tracking-[0.13em] text-[var(--color-text-secondary)]">
                  {category.title}
                </h3>
                {category.primary && (
                  <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-[var(--color-accent)]">
                    Core
                  </span>
                )}
              </div>
              <p className="mt-5 text-[14px] leading-[1.9] text-[var(--color-text-primary)]">
                {category.items.join('  ·  ')}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
