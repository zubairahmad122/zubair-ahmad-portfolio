'use client'

import { useLayoutEffect, useRef } from 'react'
import { ArrowDown, ArrowUpRight, Download, Mail } from 'lucide-react'
import { gsap } from '../../lib/gsap'
import { person } from '../../lib/site'
import { heroStack } from '../../data/projects'
import styles from './Hero.module.css'
import PromptFlow from './PromptFlow'

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const section = sectionRef.current!
    const select = gsap.utils.selector(section)
    const media = gsap.matchMedia()

    media.add('(prefers-reduced-motion: no-preference)', () => {
      gsap
        .timeline({ defaults: { ease: 'power3.out' }, delay: 0.1 })
        .from(select('[data-eyebrow]'), { opacity: 0, y: 10, duration: 0.6 })
        .from(select('[data-headline-line]'), { yPercent: 110, duration: 0.9, stagger: 0.09 }, 0.12)
        .from(select('[data-copy]'), { opacity: 0, y: 12, duration: 0.6, stagger: 0.08 }, 0.5)
    })

    return () => media.revert()
  }, [])

  return (
    <section ref={sectionRef} className={styles.hero} aria-labelledby="hero-heading">
      <div className={styles.light} aria-hidden="true" />
      <div className={styles.grid} aria-hidden="true" />
      <div className={styles.guides} aria-hidden="true" />
      <div className={styles.grain} aria-hidden="true" />
      <div className={styles.container}>
        <div className={styles.layout}>
          <div className={styles.identity}>
            <p className={styles.eyebrow} data-eyebrow>
              AI-POWERED APPLICATIONS &amp; AGENTIC WORKFLOWS <span>·</span> ISLAMABAD, PAKISTAN
            </p>
            <h1 id="hero-heading" className={styles.name}>
              <span className={styles.mask}><span data-headline-line>Full-Stack AI Engineer</span></span>
              <span className={styles.mask}>
                <span data-headline-line className={styles.tagline}>
                  building production-ready web applications and intelligent AI systems.
                </span>
              </span>
            </h1>
            <p className={styles.description} data-copy>
              I build end-to-end software products, from React interfaces and backend systems to AI
              agents, RAG and multi-agent workflows.
            </p>
            <div className={styles.actions} data-copy>
              <a href="#work" className="btn-primary">
                EXPLORE MY WORK <ArrowDown size={15} aria-hidden="true" />
              </a>
              <a href={person.resume} download className="btn-secondary">
                DOWNLOAD CV <Download size={14} aria-hidden="true" />
              </a>
            </div>
            <ul className={styles.role} data-copy aria-label="Core technologies">
              {heroStack.map(t => <li key={t}>{t}</li>)}
            </ul>
            <nav className={styles.links} aria-label="Profile links" data-copy>
              <a href={person.linkedin} target="_blank" rel="noopener noreferrer">
                LINKEDIN <ArrowUpRight size={14} aria-hidden="true" />
              </a>
              <a href={`mailto:${person.email}`}>
                EMAIL <Mail size={14} aria-hidden="true" />
              </a>
            </nav>
          </div>

          <div className={styles.artwork}>
            <PromptFlow />
          </div>
        </div>
        <div className={styles.footer} data-copy>
          <p className={styles.availability}>
            <span aria-hidden="true" />OPEN TO FULL-STACK AI ROLES · REMOTE, HYBRID &amp; ON-SITE
          </p>
          <p className={styles.location}>ISLAMABAD, PK · UTC+5</p>
        </div>
      </div>
    </section>
  )
}
