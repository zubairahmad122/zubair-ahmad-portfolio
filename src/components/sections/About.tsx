import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import { person } from '../../lib/site'
import SectionHeader from '../layout/SectionHeader'

const facts = [
  ['Location', 'Islamabad, Pakistan'],
  ['Experience', '3 years'],
  ['Focus', 'AI agents · RAG · Full-stack products'],
  ['Core stack', 'React · Next.js · TypeScript · Node.js · LangGraph'],
  ['Education', 'BS Computer Science, University of Buner (2022 – 2026)'],
  ['Shipped', '10+ client apps · 2 apps on Google Play'],
]

export default function About() {
  return (
    <section id="about" className="relative w-full overflow-hidden border-t border-[var(--color-border)] bg-[#f5f3ed] py-24 lg:py-32">
      <div className="absolute top-1/4 left-[8%] h-[500px] w-[500px] rounded-full bg-[#2e57ee] opacity-[0.04] blur-[110px] pointer-events-none" aria-hidden="true" />

      <div className="shell relative z-10">
        <SectionHeader index="05" label="About" title="Full stack, now with AI" />

        <div className="mt-12 grid items-start gap-12 lg:mt-16 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.1fr)] lg:gap-20">
          <div className="relative mx-auto aspect-square w-full max-w-[420px] overflow-hidden rounded-lg border border-[var(--color-border)] bg-[#e7e4db] shadow-[0_22px_52px_rgba(21,27,42,0.12)] transition-shadow duration-700 hover:shadow-[0_28px_64px_rgba(21,27,42,0.18)] lg:mx-0">
            <Image
              src="/portrait.webp"
              alt="Portrait of Zubair Ahmad"
              fill
              loading="eager"
              sizes="(min-width: 1024px) 420px, 90vw"
              className="object-cover contrast-[1.04] transition-transform duration-700 ease-out hover:scale-[1.025]"
            />
            <div className="pointer-events-none absolute inset-0 z-10 rounded-lg ring-1 ring-inset ring-[var(--color-border)]" aria-hidden="true" />
          </div>

          <div className="flex flex-col gap-10">
            <div className="flex max-w-2xl flex-col gap-5 text-[17px] leading-[1.75] text-[var(--color-text-secondary)] lg:text-[18px]">
              <p className="text-[20px] leading-[1.5] tracking-tight text-[var(--color-text-primary)] lg:text-[24px]">
                I&apos;m a Full-Stack AI Engineer in Islamabad with about three years of experience
                building end-to-end web applications and AI-powered products.
              </p>
              <p>
                My foundation is React, Next.js, Node.js and TypeScript, across 10+ production client
                applications. Today I pair it with LangGraph, LangChain, RAG, multi-agent workflows,
                tool calling and persistent AI memory, as in Agent Adda and the support agent inside
                Engrave Me Now. I&apos;ve also published two mobile apps on Google Play.
              </p>
            </div>

            <dl className="grid grid-cols-1 gap-x-10 gap-y-5 border-t border-[var(--color-border)] pt-8 sm:grid-cols-2">
              {facts.map(([label, value]) => (
                <div key={label} className="flex flex-col gap-1">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.13em] text-[var(--color-text-muted)]">
                    {label}
                  </dt>
                  <dd className="text-[15px] text-[var(--color-text-primary)]">{value}</dd>
                </div>
              ))}
            </dl>

            <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
              <a
                href={person.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border-b border-[var(--color-accent)]/40 pb-1 font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--color-accent)] transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-text-primary)]"
              >
                LinkedIn <ArrowUpRight size={13} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
