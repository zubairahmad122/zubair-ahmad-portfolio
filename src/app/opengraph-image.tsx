import { ImageResponse } from 'next/og'

export const alt = 'Zubair Ahmad Full-Stack AI Engineer'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '64px', background: '#F5F3ED', color: '#151B2A', fontFamily: 'sans-serif' }}>
        <div style={{ display: 'flex', fontSize: 22, letterSpacing: 4, color: '#2E57EE' }}>AI-POWERED APPLICATIONS &amp; AGENTIC WORKFLOWS</div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 88, lineHeight: 1, letterSpacing: -3 }}>Zubair Ahmad</div>
          <div style={{ fontSize: 44, marginTop: 18, letterSpacing: -1 }}>Full-Stack AI Engineer</div>
          <div style={{ fontSize: 30, marginTop: 30, color: '#535C6C' }}>React · Next.js · TypeScript · Node.js · LangGraph · RAG</div>
        </div>
        <div style={{ display: 'flex', borderTop: '1px solid rgba(21,27,42,0.18)', paddingTop: 28, fontSize: 22, letterSpacing: 3, color: '#535C6C' }}>
          AGENT ADDA&nbsp;&nbsp;/&nbsp;&nbsp;ENGRAVE ME NOW&nbsp;&nbsp;/&nbsp;&nbsp;STACHE CUPS
        </div>
      </div>
    ),
    size,
  )
}
