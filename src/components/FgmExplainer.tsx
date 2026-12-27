import { useId, useState } from 'react'
import { CERAMIC_E, METAL_E, ceramicFraction, meanModulus, profile } from '../lib/fgm'
import { useI18n } from '../i18n'

const P_VALUES = [0, 0.2, 0.5, 1, 2, 5, 10]
const CERAMIC = [233, 225, 207] // light ceramic
const METAL = [120, 132, 148] // brushed aluminium

const mix = (f: number) => `rgb(${CERAMIC.map((c, i) => Math.round(METAL[i] + (c - METAL[i]) * f)).join(' ')})`

export function FgmExplainer() {
  const { t, lang } = useI18n()
  const f = t.meca.fgm
  const [index, setIndex] = useState(3)
  const p = P_VALUES[index]
  const id = useId()
  const fmt = (n: number, d = 0) => new Intl.NumberFormat(lang === 'fr' ? 'fr-FR' : 'en-GB', { maximumFractionDigits: d, minimumFractionDigits: d }).format(n)

  // Cross-section: top = ceramic (zeta = +0.5), bottom = metal.
  const stops = Array.from({ length: 11 }, (_, i) => {
    const zeta = 0.5 - i / 10
    return `${mix(ceramicFraction(zeta, p))} ${i * 10}%`
  }).join(', ')

  // Chart: x = E (70..380), y = zeta (-0.5 bottom .. 0.5 top).
  const W = 320
  const H = 220
  const pad = { l: 44, r: 12, t: 12, b: 34 }
  const x = (e: number) => pad.l + ((e - METAL_E) / (CERAMIC_E - METAL_E)) * (W - pad.l - pad.r)
  const y = (z: number) => pad.t + (0.5 - z) * (H - pad.t - pad.b)
  const path = profile(p)
    .map(([z, e], i) => `${i ? 'L' : 'M'}${x(e).toFixed(1)},${y(z).toFixed(1)}`)
    .join(' ')
  const mean = meanModulus(p)

  return (
    <div className="card-paper grid gap-8 p-6 sm:p-8 lg:grid-cols-[0.9fr_1.1fr]">
      <div>
        <label htmlFor={id} className="flex items-baseline justify-between text-sm font-medium text-navy">
          {f.p}
          <output htmlFor={id} className="font-mono text-2xl text-copper">
            p = {fmt(p, p % 1 ? 1 : 0)}
          </output>
        </label>
        <input
          id={id}
          type="range"
          min={0}
          max={P_VALUES.length - 1}
          step={1}
          value={index}
          onChange={(e) => setIndex(Number(e.target.value))}
          aria-valuetext={`p = ${p}`}
          className="mt-3 w-full"
        />
        <div className="mt-1 flex justify-between font-mono text-[11px] text-slate" aria-hidden="true">
          {P_VALUES.map((v) => (
            <span key={v}>{v}</span>
          ))}
        </div>

        <div className="mt-8 flex items-stretch gap-4">
          <div className="h-40 w-24 shrink-0 rounded-md border border-navy/30 shadow-inner" style={{ backgroundImage: `linear-gradient(180deg, ${stops})` }} aria-hidden="true" />
          <div className="flex flex-col justify-between py-1 text-sm">
            <p>
              <span className="block font-medium text-navy">{f.ceramic}</span>
              <span className="text-slate">{f.top}</span>
            </p>
            <p>
              <span className="block font-medium text-navy">{f.metal}</span>
              <span className="text-slate">{f.bottom}</span>
            </p>
          </div>
        </div>
        <p className="mt-6 text-sm text-slate">{f.hint}</p>
      </div>

      <div>
        <figure>
          <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label={f.chartLabel(String(p), fmt(mean))}>
            {[70, 150, 230, 310, 380].map((e) => (
              <g key={e}>
                <line x1={x(e)} x2={x(e)} y1={pad.t} y2={H - pad.b} stroke="var(--color-navy)" strokeOpacity={0.12} />
                <text x={x(e)} y={H - pad.b + 16} textAnchor="middle" fontSize={10} fill="var(--color-slate)" fontFamily="var(--font-mono)">
                  {e}
                </text>
              </g>
            ))}
            {[-0.5, 0, 0.5].map((z) => (
              <g key={z}>
                <line x1={pad.l} x2={W - pad.r} y1={y(z)} y2={y(z)} stroke="var(--color-navy)" strokeOpacity={0.12} />
                <text x={pad.l - 8} y={y(z) + 3} textAnchor="end" fontSize={10} fill="var(--color-slate)" fontFamily="var(--font-mono)">
                  {z > 0 ? '+0.5' : z < 0 ? '−0.5' : '0'}
                </text>
              </g>
            ))}
            <line x1={x(mean)} x2={x(mean)} y1={pad.t} y2={H - pad.b} stroke="var(--color-copper)" strokeDasharray="4 4" />
            <path d={path} fill="none" stroke="var(--color-navy)" strokeWidth={2.5} strokeLinejoin="round" />
            <text x={W - pad.r} y={H - 4} textAnchor="end" fontSize={10} fill="var(--color-slate)" fontFamily="var(--font-mono)">
              {f.axisE}
            </text>
            <text x={10} y={pad.t + 4} fontSize={10} fill="var(--color-slate)" fontFamily="var(--font-mono)">
              {f.axisZ}
            </text>
          </svg>
          <figcaption className="mt-3 flex flex-wrap items-baseline justify-between gap-2 text-sm">
            <span className="font-mono text-navy">{f.formula}</span>
            <span className="text-slate">
              {f.mean}{lang === 'fr' ? ' : ' : ': '}<strong className="font-mono text-copper">{fmt(mean)} GPa</strong>
            </span>
          </figcaption>
        </figure>
      </div>
    </div>
  )
}
