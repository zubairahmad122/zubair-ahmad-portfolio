import { person } from '../../lib/site'

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-[var(--color-border)] bg-[#f5f3ed] py-8 lg:py-12">
      <div className="shell flex flex-col items-center justify-between gap-6 md:flex-row">
        <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-[var(--color-text-muted)]">
          © 2026 {person.name} &nbsp;·&nbsp; {person.role}
        </p>
        <div className="flex flex-wrap justify-center gap-6 font-mono text-[10px] uppercase tracking-[0.1em] text-[var(--color-text-muted)]">
          <a href={person.linkedin} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-[var(--color-accent)]">
            LinkedIn
          </a>
          <a href={`mailto:${person.email}`} className="transition-colors hover:text-[var(--color-accent)]">
            Email
          </a>
          <a href={person.resume} download className="transition-colors hover:text-[var(--color-accent)]">
            CV
          </a>
        </div>
      </div>
    </footer>
  )
}
