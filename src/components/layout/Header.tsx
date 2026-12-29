'use client'
import { useLayoutEffect, useRef } from 'react'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import gsap from 'gsap'
import styles from './Header.module.css'

export default function Header() {
  const headerRef = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const header = headerRef.current!
    const updateScroll = () => {
      const scrolled = String(window.scrollY > 24)
      if (header.dataset.scrolled !== scrolled) header.dataset.scrolled = scrolled
    }
    updateScroll()
    window.addEventListener('scroll', updateScroll, { passive: true })
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from(header, { opacity: 0, y: -6, duration: .65, ease: 'power2.out' })
    })
    return () => {
      window.removeEventListener('scroll', updateScroll)
      media.revert()
    }
  }, [])

  return (
    <header ref={headerRef} className={styles.header}>
      <div className={styles.inner}>
        <Link href="/" className={styles.brand} aria-label="ZA. Zubair Ahmad — home">
          <span className={styles.monogram} aria-hidden="true">ZA<span>.</span></span>
          <span className={styles.brandDivider} aria-hidden="true">/</span>
          <span className={styles.brandName}>ZUBAIR AHMAD</span>
        </Link>
        <nav aria-label="Main navigation" className={styles.navigation}>
          <Link href="/#work">WORK</Link>
          <Link href="/#skills">SKILLS</Link>
          <Link href="/#experience" data-nav="experience">EXPERIENCE</Link>
          <Link href="/#about">ABOUT</Link>
        </nav>
        <div className={styles.right}>
          <span className={styles.available}><span aria-hidden="true" />OPEN TO WORK</span>
          <Link href="/#contact" className={styles.contact}>
            LET’S TALK <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </header>
  )
}
