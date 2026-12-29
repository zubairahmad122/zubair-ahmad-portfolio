import { approach } from '../../data/projects'
import SectionHeader from '../layout/SectionHeader'

export default function Approach() {
  return (
    <section id="approach" className="relative w-full border-t border-[var(--color-border)] bg-[#f5f3ed] py-24 lg:py-32">
      <div className="absolute top-1/3 right-[8%] h-[420px] w-[420px] rounded-full bg-[#2e57ee] opacity-[0.045] blur-[120px] pointer-events-none" aria-hidden="true" />

      <div className="shell relative z-10">
        <SectionHeader
          index="03"
          label="How I work"
          title="How I build"
          intro="Five steps, from requirements to a product that stays running."
        />

        <ol className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:mt-16 lg:grid-cols-5">
          {approach.map((item, index) => (
            <li key={item.title} className="border-t border-[var(--color-border)] pt-6 transition-transform duration-300 hover:-translate-y-1">
              <span className="font-mono text-[11px] tracking-[0.14em] text-[var(--color-accent)]">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-3 text-[18px] tracking-tight text-[var(--color-text-primary)]">
                {item.title}
              </h3>
              <p className="mt-2.5 text-[14px] leading-relaxed text-[var(--color-text-secondary)]">
                {item.copy}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
