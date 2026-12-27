import { useEffect, useRef, type ReactNode } from 'react'

export function Reveal({ children, className = '', delay = 0, as: Tag = 'div' }: { children: ReactNode; className?: string; delay?: number; as?: 'div' | 'li' | 'section' | 'article' }) {
  const ref = useRef<HTMLElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('is-visible')
          observer.disconnect()
        }
      },
      { rootMargin: '0px 0px -8% 0px' },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])
  return (
    <Tag ref={ref as never} className={`reveal ${className}`} style={delay ? { transitionDelay: `${delay}ms` } : undefined}>
      {children}
    </Tag>
  )
}

type IconProps = { className?: string }

export function LinkedInIcon({ className = 'size-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.07 2.07 0 1 1 0-4.13 2.07 2.07 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
    </svg>
  )
}

export function GitHubIcon({ className = 'size-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 .3a12 12 0 0 0-3.8 23.38c.6.12.83-.26.83-.57L9 21.07c-3.34.72-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.08-.74.09-.73.09-.73 1.2.09 1.83 1.24 1.83 1.24 1.07 1.83 2.81 1.3 3.5 1 .1-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.14-.3-.54-1.52.1-3.18 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.28-1.55 3.29-1.23 3.29-1.23.64 1.66.24 2.88.12 3.18a4.65 4.65 0 0 1 1.23 3.22c0 4.61-2.8 5.63-5.48 5.92.42.36.81 1.1.81 2.22l-.01 3.29c0 .31.2.69.82.57A12 12 0 0 0 12 .3" />
    </svg>
  )
}

export function OrcidIcon({ className = 'size-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <circle cx="12" cy="12" r="12" fill="#a6ce39" />
      <path fill="#fff" d="M8.3 18.3H6.8V7.9h1.5v10.4zm-.75-11.9a.98.98 0 1 1 0-1.96.98.98 0 0 1 0 1.96zM10.1 7.9h4.03c3.84 0 5.53 2.75 5.53 5.2 0 2.67-2.09 5.2-5.51 5.2H10.1V7.9zm1.5 9.05h2.4c3.43 0 4.21-2.6 4.21-3.85 0-2.03-1.29-3.85-4.12-3.85H11.6v7.7z" />
    </svg>
  )
}

export function WhatsAppIcon({ className = 'size-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M17.47 14.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.6-.92-2.2-.24-.58-.49-.5-.67-.5h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.3 1.27.49 1.7.63.72.23 1.37.2 1.88.12.58-.09 1.75-.72 2-1.41.25-.69.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35zM12.04 21.5h-.01a9.4 9.4 0 0 1-4.8-1.32l-.34-.2-3.57.94.95-3.48-.22-.36a9.4 9.4 0 0 1-1.44-5.02c0-5.2 4.23-9.43 9.44-9.43 2.52 0 4.89.98 6.67 2.77a9.37 9.37 0 0 1 2.76 6.67c0 5.2-4.23 9.43-9.44 9.43zm8.03-17.46A11.27 11.27 0 0 0 12.04.72C5.78.72.69 5.8.69 12.06c0 2 .52 3.95 1.52 5.67L.6 23.6l6.01-1.58a11.3 11.3 0 0 0 5.42 1.38h.01c6.26 0 11.35-5.09 11.35-11.35 0-3.03-1.18-5.88-3.32-8.02z" />
    </svg>
  )
}

/**
 * Isometric wireframe of a plate in its first buckling mode, w = sin(πx/a)·sin(πy/b),
 * drawn like an engineering sketch. Purely illustrative (no results).
 */
export function PlateSketch({ className = '', amplitude = 34, stroke = 'currentColor' }: { className?: string; amplitude?: number; stroke?: string }) {
  const nx = 14
  const ny = 9
  const a = 280
  const b = 170
  const cos = Math.cos(Math.PI / 6)
  const sin = Math.sin(Math.PI / 6)
  const pt = (i: number, j: number) => {
    const x = (i / nx) * a
    const y = (j / ny) * b
    const w = amplitude * Math.sin((Math.PI * i) / nx) * Math.sin((Math.PI * j) / ny)
    return `${(x - y) * cos + 180},${(x + y) * sin - w + 60}`
  }
  const lines: string[] = []
  for (let j = 0; j <= ny; j++) lines.push(Array.from({ length: nx + 1 }, (_, i) => pt(i, j)).join(' '))
  for (let i = 0; i <= nx; i++) lines.push(Array.from({ length: ny + 1 }, (_, j) => pt(i, j)).join(' '))
  return (
    <svg viewBox="0 0 440 320" className={className} aria-hidden="true" fill="none" stroke={stroke}>
      {lines.map((p, k) => (
        <polyline key={k} points={p} strokeWidth={k === 0 || k === ny || k === ny + 1 || k === ny + 1 + nx ? 1.6 : 0.7} opacity={0.9} />
      ))}
      {/* In-plane compression arrows Px. */}
      {[0.25, 0.5, 0.75].map((f) => {
        const y = f * b
        const x0 = -36
        const sx = (x0 - y) * cos + 180
        const sy = (x0 + y) * sin + 60
        const ex = (-6 - y) * cos + 180
        const ey = (-6 + y) * sin + 60
        return <line key={f} x1={sx} y1={sy} x2={ex} y2={ey} strokeWidth={1.4} markerEnd="url(#arrow)" />
      })}
      <defs>
        <marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0 10 5 0 10z" fill={stroke} stroke="none" />
        </marker>
      </defs>
      <text x="40" y="78" fontSize="13" fontFamily="var(--font-mono)" fill={stroke} stroke="none">
        Px
      </text>
    </svg>
  )
}

/** Small code-editor window used on the dev side. */
export function CodeWindow({ className = '' }: { className?: string }) {
  return (
    <div className={`overflow-hidden rounded-xl border border-ink-line bg-ink font-mono text-[12.5px] leading-relaxed shadow-2xl ${className}`} aria-hidden="true">
      <div className="flex items-center gap-1.5 border-b border-ink-line px-3 py-2">
        <span className="size-2.5 rounded-full bg-[#ff5f57]" />
        <span className="size-2.5 rounded-full bg-[#febc2e]" />
        <span className="size-2.5 rounded-full bg-[#28c840]" />
        <span className="ms-2 text-[11px] text-mist">request.ts</span>
      </div>
      <pre className="overflow-hidden px-4 py-3 text-snow/90">
        <span className="text-[#c792ea]">export function</span> <span className="text-mint">buildMessage</span>(q, t) {'{\n'}
        {'  '}
        <span className="text-[#c792ea]">const</span> rows = summaryRows(q, t){'\n'}
        {'  '}
        <span className="text-[#c792ea]">return</span> [t.greeting, ...rows]{'\n'}
        {'    '}.join(<span className="text-[#f6c177]">'\n'</span>){'\n'}
        {'}'}
        {'\n\n'}
        <span className="text-mist">{'// ✓ 26 tests passed'}</span>
        <span className="animate-blink ms-0.5 inline-block h-4 w-2 translate-y-0.5 bg-mint" />
      </pre>
    </div>
  )
}
