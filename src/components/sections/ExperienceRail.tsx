import { metrics } from '../../data/projects'

export default function ExperienceRail() {
  return (
    <section aria-label="Experience at a glance" className="relative w-full overflow-hidden border-y border-[var(--color-border)] bg-[#fbfaf6] py-8 lg:py-10">
      <div className="shell">
        <div
          className="hide-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto lg:grid lg:grid-cols-6 lg:gap-6 lg:overflow-visible"
          tabIndex={0}
          role="group"
          aria-label="Experience metrics"
        >
          {metrics.map(metric => (
            <div
              key={metric.value}
              className="flex min-w-[200px] flex-shrink-0 snap-start flex-col gap-2 border-l-2 border-[var(--color-accent)]/35 pl-4 lg:min-w-0"
            >
              <span className="whitespace-nowrap font-display text-[23px] font-semibold tracking-tight text-[var(--color-text-primary)] lg:text-[17px] xl:text-[20px]">
                {metric.value}
              </span>
              <span className="max-w-[190px] font-mono text-[10px] uppercase leading-relaxed tracking-[0.09em] text-[var(--color-text-secondary)]">
                {metric.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
