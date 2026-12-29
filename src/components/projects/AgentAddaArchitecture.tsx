'use client'

import { useId, useState } from 'react'
import styles from './AgentAddaArchitecture.module.css'

type Tab = 'workflow' | 'memory' | 'persistence'

const tabs: { id: Tab; label: string; blurb: string }[] = [
  {
    id: 'workflow',
    label: 'Workflow',
    blurb:
      'The chat agent decides per message whether to call web search. Results come back into the same run, and the answer streams token by token.',
  },
  {
    id: 'memory',
    label: 'Long-term memory',
    blurb:
      'A separate agent extracts facts worth remembering. Gemini embeddings are stored in pgvector, and the five closest saved facts are retrieved for each response.',
  },
  {
    id: 'persistence',
    label: 'Persistence',
    blurb:
      'A PostgreSQL checkpointer stores conversation state, restored by thread ID instead of resending the full history. This is separate from long-term memory.',
  },
]

function Flow({ nodes, active, emphasis = [] }: { nodes: string[]; active: boolean; emphasis?: number[] }) {
  return (
    <ol className={styles.flow}>
      {nodes.map((node, i) => (
        <li key={node} className={styles.step}>
          <span className={styles.node} data-strong={emphasis.includes(i)}>{node}</span>
          {i < nodes.length - 1 && (
            <span className={styles.link} aria-hidden="true" data-active={active} style={{ ['--i' as string]: i }}>
              <i />
            </span>
          )}
        </li>
      ))}
    </ol>
  )
}

export default function AgentAddaArchitecture() {
  const [tab, setTab] = useState<Tab>('workflow')
  const uid = useId()
  const on = (id: Tab) => tab === id
  const current = tabs.find(t => t.id === tab)!

  return (
    <figure className={styles.panel} aria-label="Agent Adda architecture">
      <div className={styles.head}>
        <figcaption className={styles.title}>Architecture</figcaption>
        <div role="tablist" aria-label="Architecture paths" className={styles.tabs}>
          {tabs.map(t => (
            <button
              key={t.id}
              role="tab"
              type="button"
              id={`${uid}-${t.id}`}
              aria-selected={on(t.id)}
              aria-controls={`${uid}-panel`}
              onClick={() => setTab(t.id)}
              className={styles.tab}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <p id={`${uid}-panel`} role="tabpanel" aria-labelledby={`${uid}-${tab}`} className={styles.blurb}>
        {current.blurb}
      </p>

      <div className={styles.lanes}>
        <section className={styles.lane} data-dim={!on('workflow')} aria-label="Main chat path">
          <h4 className={styles.laneTitle}>Main chat path</h4>
          <Flow
            nodes={['User prompt', 'LangGraph chat agent', 'Gemini / Grok', 'Streaming response']}
            active={on('workflow')}
            emphasis={[1]}
          />
          <div className={styles.branch}>
            <span className={styles.branchTag}>Conditional tool path</span>
            <Flow nodes={['Chat agent', 'Tavily web search', 'Results return into the same run']} active={on('workflow')} />
          </div>
        </section>

        <section className={styles.lane} data-dim={!on('memory')} aria-label="Long-term memory path">
          <h4 className={styles.laneTitle}>Long-term memory <span>facts across conversations</span></h4>
          <Flow
            nodes={['Conversation', 'Memory extraction agent', 'Gemini embeddings', 'pgvector', '5 closest facts retrieved']}
            active={on('memory')}
            emphasis={[3]}
          />
        </section>

        <section className={styles.lane} data-dim={!on('persistence')} aria-label="Persistence path">
          <h4 className={styles.laneTitle}>Checkpointing <span>state of one conversation</span></h4>
          <Flow nodes={['PostgreSQL checkpointer', 'Restore state by thread ID']} active={on('persistence')} emphasis={[0]} />
        </section>
      </div>
    </figure>
  )
}
