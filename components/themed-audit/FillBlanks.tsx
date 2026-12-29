'use client'

import { useRef, useState } from 'react'
import { trackEvent } from '@/lib/analytics'

/**
 * "Fill in the blanks": the audit ad, working. The visitor types their own
 * monthly numbers and sees where each $100 of Amazon sales goes. Any blank
 * stays "$?", which is what the audit fills in. Nothing typed here is saved
 * or sent anywhere, and the tracked event carries no figures.
 */

type Key = 'sales' | 'fees' | 'ads' | 'cost' | 'other'

const FIELDS: [key: Key, label: string, hint: string][] = [
  ['sales', 'Amazon sales', 'in a typical month'],
  ['fees', 'Amazon fees', 'referral, FBA and storage'],
  ['ads', 'Amazon ads', 'everything you spend on ads'],
  ['cost', 'Product cost', 'landed, for the units you sold'],
  ['other', 'Refunds and promos', 'returns, coupons and deals'],
]

const EMPTY: Record<Key, string> = { sales: '', fees: '', ads: '', cost: '', other: '' }

function parse(raw: string): number | null {
  const clean = raw.replace(/[^0-9.]/g, '')
  if (!clean) return null
  const n = Number(clean)
  return Number.isFinite(n) ? n : null
}

const whole = (n: number) => Math.round(n).toLocaleString('en-US')
const money = (n: number) => (n < 0 ? `-$${whole(-n)}` : `$${whole(n)}`)

export default function FillBlanks() {
  const [raw, setRaw] = useState(EMPTY)
  const used = useRef(false)

  const v = Object.fromEntries(FIELDS.map(([k]) => [k, parse(raw[k])])) as Record<Key, number | null>
  const sales = v.sales && v.sales > 0 ? v.sales : null
  const per100 = (...parts: (number | null)[]) =>
    sales !== null && parts.every(p => p !== null) ? (parts.reduce<number>((a, p) => a + (p ?? 0), 0) / sales) * 100 : null

  const amazon = per100(v.fees, v.ads)
  const goods = per100(v.cost, v.other)
  const keep = amazon !== null && goods !== null ? 100 - Math.round(amazon) - Math.round(goods) : null
  const blanks = FIELDS.filter(([k]) => v[k] === null).length

  let line = "Don't know one? Leave it blank. Finding it is our job."
  if (keep !== null && sales !== null) {
    const costs = (v.fees ?? 0) + (v.ads ?? 0) + (v.cost ?? 0) + (v.other ?? 0)
    const month = whole(Math.abs(sales - costs))
    line =
      keep >= 0
        ? `That is about $${month} a month. Your free audit shows which products earn it, and which ones lose money.`
        : `By these numbers, Amazon costs you about $${month} a month. Your free audit shows which products cause it.`
  } else if (blanks < FIELDS.length) {
    line = `${blanks === 1 ? '1 blank' : `${blanks} blanks`} left. We work ${blanks === 1 ? 'it' : 'them'} out from your own account, free.`
  }

  function change(key: Key, value: string) {
    if (!used.current) {
      used.current = true
      trackEvent('audit_blanks_used')
    }
    setRaw(r => ({ ...r, [key]: value }))
  }

  const show = (n: number | null) => (n === null ? '$?' : money(n))

  return (
    <div className="fb">
      <div className="fb-in">
        {FIELDS.map(([key, label, hint]) => (
          <label key={key} htmlFor={`fb-${key}`}>
            <span>
              <b>{label}</b> {hint}
            </span>
            <span className="fb-f">
              <i aria-hidden="true">$</i>
              <input
                id={`fb-${key}`}
                type="text"
                inputMode="decimal"
                autoComplete="off"
                maxLength={14}
                placeholder="?"
                value={raw[key]}
                onChange={e => change(key, e.target.value)}
              />
            </span>
          </label>
        ))}
        <p className="fb-n">This stays on your screen. Nothing you type here is saved or sent.</p>
      </div>
      <div className="fb-out" aria-live="polite">
        <p className="fb-t">For every $100 you sell on Amazon:</p>
        <div className="fb-g">
          <div>
            <span>Amazon gets</span>
            <b>{show(amazon)}</b>
            <small>Every fee, every ad dollar</small>
          </div>
          <div>
            <span>Product cost, refunds, promos</span>
            <b>{show(goods)}</b>
          </div>
          <div className={keep === null || keep < 0 ? 'keep neg' : 'keep'}>
            <span>You keep</span>
            <b>{show(keep)}</b>
            <small>Before overhead</small>
          </div>
        </div>
        <p className="fb-l">{line}</p>
      </div>
    </div>
  )
}
