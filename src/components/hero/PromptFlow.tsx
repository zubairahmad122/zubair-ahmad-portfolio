'use client'

import { useEffect, useRef, useState } from 'react'
import styles from './PromptFlow.module.css'

const PROMPT = 'Build an AI agent'
// Illustrative split only: not produced by a real tokenizer.
const TOKENS = ['Build', ' an', ' AI', ' agent']
const RESPONSE = 'An AI agent can reason, use tools and generate responses.'
const LOOP = 13000
const ABILITIES = ['Context', 'Reasoning', 'Tool calling']

const clamp = (n: number) => Math.min(1, Math.max(0, n))
const chars = (text: string, t: number, start: number, per: number) =>
  text.slice(0, Math.floor(clamp((t - start) / (per * text.length)) * text.length))

export default function PromptFlow() {
  const rootRef = useRef<HTMLDivElement>(null)
  const [t, setT] = useState(0)
  const [reduced, setReduced] = useState(false)
  const [inView, setInView] = useState(true)
  const [pageVisible, setPageVisible] = useState(true)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setReduced(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.15 })
    if (rootRef.current) io.observe(rootRef.current)
    const vis = () => setPageVisible(!document.hidden)
    document.addEventListener('visibilitychange', vis)
    return () => {
      mq.removeEventListener('change', sync)
      io.disconnect()
      document.removeEventListener('visibilitychange', vis)
    }
  }, [])

  const running = !reduced && inView && pageVisible
  useEffect(() => {
    if (!running) return
    let raf = 0
    let last = performance.now()
    let acc = 0
    const frame = (now: number) => {
      acc += now - last
      last = now
      if (acc >= 33) {
        const step = acc
        acc = 0
        setT(prev => (prev + step) % LOOP)
      }
      raf = requestAnimationFrame(frame)
    }
    raf = requestAnimationFrame(frame)
    return () => cancelAnimationFrame(raf)
  }, [running])

  const still = reduced
  const promptText = still ? PROMPT : chars(PROMPT, t, 400, 70)
  const tokenCount = still ? TOKENS.length : TOKENS.filter((_, i) => t > 1900 + i * 200).length
  const flow = (i: number) => (still ? 0 : clamp((t - 3200 - (TOKENS.length - 1 - i) * 220) / 1100))
  const llmActive = still ? 0 : clamp(Math.min((t - 3500) / 400, (6900 - t) / 400))
  const lit = (i: number) => (still ? true : t > 4000 + i * 800 && t < 7000)
  const response = still ? RESPONSE : chars(RESPONSE, t, 7000, 45)
  const typing = !still && response.length < RESPONSE.length && t > 6900
  const done = still || t > 7000 + RESPONSE.length * 45 + 100
  const fade = still ? 1 : t > 11400 ? clamp(1 - (t - 11400) / 700) : t < 350 ? clamp(t / 350) : 1

  return (
    <div ref={rootRef} className={styles.root}>
      <p className="sr-only">
        Illustration, not a live model call: the prompt “{PROMPT}” is split into tokens, passed to an LLM
        that uses context, reasoning and tool calling, and a response streams back.
      </p>
      <div className={styles.card} aria-hidden="true" style={{ ['--fade' as string]: fade }}>
        <div className={styles.bar}>
          <span>PROMPT → TOKENS → LLM → RESPONSE</span>
          <span className={styles.badge}>ILLUSTRATIVE</span>
        </div>

        <div className={styles.body}>
          <div className={styles.row}>
            <span className={styles.label}>01 Prompt</span>
            <div className={styles.terminal}>
              <span className={styles.caret}>&gt;</span> {promptText}
              {!still && t < 1800 && <i className={styles.cursor} />}
            </div>
          </div>

          <div className={styles.row}>
            <span className={styles.label}>02 Tokenize · 03 Process</span>
            <div className={styles.pipe}>
              <div className={styles.chips}>
                {TOKENS.map((tok, i) => (
                  <span
                    key={tok}
                    className={styles.chip}
                    style={{
                      opacity: i < tokenCount ? 1 - flow(i) * 0.9 : 0,
                      transform: `translateX(calc(${flow(i)} * (100cqw - 4.6rem))) scale(${1 - flow(i) * 0.18})`,
                    }}
                  >
                    {tok.replace(' ', '\u00b7')}
                  </span>
                ))}
              </div>
              <div className={styles.llm} style={{ ['--on' as string]: llmActive }}>
                <svg className={styles.lines} viewBox="0 0 100 60" preserveAspectRatio="none" aria-hidden="true">
                  <path d="M0 30 H22 M22 10 V50 M22 10 H100 M22 30 H100 M22 50 H100" />
                </svg>
                <span className={styles.llmName}>LLM</span>
                {ABILITIES.map((a, i) => (
                  <span key={a} className={styles.ability} data-lit={lit(i)}>
                    <b /> {a}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className={styles.row}>
            <span className={styles.label}>04 Response</span>
            <div className={styles.response}>
              {response}
              {typing && <i className={styles.cursor} />}
              {done && (
                <span className={styles.done}>
                  <svg viewBox="0 0 12 12" width="11" height="11" aria-hidden="true"><path d="M2 6.5l2.5 2.5L10 3" /></svg>
                  Complete
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
      <p className={styles.note}>Illustrative visualization. Tokens are simplified; no live model is called.</p>
    </div>
  )
}
