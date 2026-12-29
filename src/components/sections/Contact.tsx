import { ArrowUpRight, Download } from 'lucide-react'
import { person, siteUrl } from '../../lib/site'
import SectionHeader from '../layout/SectionHeader'

const channels = [
  { label: 'Email', value: person.email, href: `mailto:${person.email}`, external: false },
  { label: 'Phone', value: person.phoneDisplay, href: `tel:${person.phoneHref}`, external: false },
  { label: 'LinkedIn', value: '/in/zubairahmad-dev', href: person.linkedin, external: true },
  { label: 'Portfolio', value: 'zubair-ahm-portfolio.vercel.app', href: siteUrl, external: true },
]

export default function Contact() {
  return (
    <section id="contact" className="relative w-full overflow-hidden border-t border-[var(--color-border)] bg-[#fbfaf6] pb-24 pt-24 lg:pb-32 lg:pt-32">
      <div className="absolute top-0 left-1/2 h-[420px] w-full max-w-[900px] -translate-x-1/2 bg-[#2e57ee] opacity-[0.045] blur-[100px] pointer-events-none" aria-hidden="true" />

      <div className="shell relative z-10">
        <SectionHeader index="06" label="Contact" title="Open to Full-Stack AI roles" />

        <div className="mt-10 grid gap-12 lg:mt-14 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
          <div className="flex max-w-xl flex-col">
            <p className="text-[17px] leading-relaxed text-[var(--color-text-secondary)] lg:text-[18px]">
              I&apos;m looking for Full-Stack AI Engineer, AI Application Engineer, AI Agent Engineer and
              Full-Stack Software Engineer roles. Email is the fastest way to reach me.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a href={`mailto:${person.email}`} className="btn-primary gap-2 text-[13px] uppercase tracking-[0.06em]">
                EMAIL ME <ArrowUpRight size={15} aria-hidden="true" />
              </a>
              <a href={person.resume} download className="btn-secondary gap-2 text-[13px] uppercase tracking-[0.06em]">
                DOWNLOAD CV <Download size={14} aria-hidden="true" />
              </a>
            </div>

            <p className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[10px] uppercase tracking-[0.1em] text-[var(--color-text-muted)]">
              <span className="inline-flex items-center gap-2">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[var(--color-signal)]" />
                Open to new roles
              </span>
              <span aria-hidden="true">·</span>
              <span>Islamabad, PK · UTC+5</span>
            </p>
          </div>

          <div className="grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-[var(--color-border)] bg-[var(--color-border)] shadow-[0_18px_48px_rgba(21,27,42,0.06)] sm:grid-cols-2">
            {channels.map(channel => (
              <a
                key={channel.label}
                href={channel.href}
                {...(channel.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="group flex min-h-[132px] flex-col justify-between gap-6 bg-[#fbfaf6] p-5 transition-colors hover:bg-[#f0f3ff] lg:p-6"
              >
                <span className="flex items-center justify-between gap-3 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--color-text-muted)]">
                  {channel.label}
                  <ArrowUpRight
                    size={16}
                    aria-hidden="true"
                    className="text-[var(--color-accent)] opacity-50 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
                  />
                </span>
                <span className="break-all text-[14px] text-[var(--color-text-primary)]">{channel.value}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
