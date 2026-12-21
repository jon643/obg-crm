/* eslint-disable @next/next/no-img-element */
import type { ReactNode } from 'react'
import Link from 'next/link'
import IClosedInline from '@/components/booking/IClosedInline'
import MetaPixel from '@/components/landing/MetaPixel'
import ScrollFx from './ScrollFx'
import {
  ACCESS,
  AFTER_90,
  CALL_GETS,
  CAPACITY,
  FLEX,
  HIRE_VS,
  LOGOS,
  OWNS,
  PHASES,
  PROOF,
  STATS,
  STEPS,
  TESTIMONIALS,
  THEMES,
  VERSUS,
  type ProofKey,
  type ThemeKey,
} from './content'
import './themed.css'

const IMG = '/themed/'

function Tick() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#ff795e"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  )
}

function ApplyButton({ small = false }: { small?: boolean }) {
  return (
    <a className={small ? 'btn sm' : 'btn'} href="#apply">
      Apply Now
    </a>
  )
}

function Section({ alt = false, children }: { alt?: boolean; children: ReactNode }) {
  return (
    <section className={alt ? 'sec alt' : 'sec'}>
      <div className="s-wrap" data-rv>
        {children}
      </div>
    </section>
  )
}

function Cards({ cols, items }: { cols: 2 | 3 | 4; items: [string, string][] }) {
  return (
    <div className={`cards c${cols}`}>
      {items.map(([title, body]) => (
        <div className="card" key={title}>
          <h3>{title}</h3>
          <p>{body}</p>
        </div>
      ))}
    </div>
  )
}

function Compare({ rows, wide = false }: { rows: string[][]; wide?: boolean }) {
  return (
    <div className={wide ? 'cmp c4' : 'cmp'} role="table">
      {rows.map((row, i) => (
        <div className="r" role="row" key={row[0] || 'head'}>
          {row.map((cell, j) => (
            <div role={i === 0 ? 'columnheader' : j === 0 ? 'rowheader' : 'cell'} key={j}>
              {cell}
            </div>
          ))}
        </div>
      ))}
    </div>
  )
}

function CheckList({ items }: { items: [string, string][] }) {
  return (
    <ul className="checks">
      {items.map(([lead, rest]) => (
        <li key={lead}>
          <Tick />
          <span>
            <b>{lead}</b> {rest}
          </span>
        </li>
      ))}
    </ul>
  )
}

/** Summary page of the real audit example. Brand and product names are redacted. */
function Exhibit() {
  return (
    <div className="paper">
      <div className="k">The Profit Audit, real example</div>
      <h3>A healthy, well-converting brand that keeps almost none of what it sells</h3>
      <p>
        Prepared for <span className="red" aria-label="brand name hidden" /> by Jon Klein and Dan Balda
      </p>
      <p style={{ marginTop: 8 }}>
        $835K in sales over 13 months. Amazon fees take 50 cents of every dollar, product cost 25, ads 12. The
        business nets about 9%.
      </p>
      <div className="trio">
        <div>
          <b>$4,199</b>
          <span>Monthly profit today</span>
        </div>
        <div>
          <b>$8,700+</b>
          <span>Projected after first fixes</span>
        </div>
        <div>
          <b>Flat</b>
          <span>Revenue needed</span>
        </div>
      </div>
      <div className="foot">Real audit, October 2026. Brand and product names hidden.</div>
    </div>
  )
}

function Hidden() {
  return <span className="red" aria-label="figure hidden" />
}

function Proof({ keys }: { keys: ProofKey[] }) {
  return (
    <Section>
      <div className="lbl">Results</div>
      <h2>What happens when someone owns the channel</h2>
      <div className="cards c3">
        {keys.map(k => {
          const [big, who, body] = PROOF[k]
          return (
            <div className="card" key={k}>
              <div className="big">{big}</div>
              <h3>{who}</h3>
              <p>{body}</p>
            </div>
          )
        })}
      </div>
    </Section>
  )
}

function Versus() {
  return (
    <Section>
      <div className="lbl">Why brands switch</div>
      <h2>Where Amazon agencies usually go wrong, and what we do instead</h2>
      <Compare rows={VERSUS} />
    </Section>
  )
}

function NoLockIn() {
  return (
    <section className="sec alt">
      <div className="s-wrap split" data-rv>
        <div>
          <div className="lbl">No lock-in</div>
          <h2>Month to month from day 1. No 3-month contract.</h2>
          <p className="lead" style={{ marginTop: 8 }}>
            A business can change in a month. A retail deal takes the inventory you planned for Amazon. Strategy
            shifts and Amazon stops being the focus. Or you decide we are not the right fit. Whatever the reason, you
            can end it, and you do not owe us an explanation.
          </p>
        </div>
        <CheckList items={FLEX} />
      </div>
    </section>
  )
}

function Steps() {
  return (
    <Section alt>
      <div className="lbl">How it starts</div>
      <h2>From application to a ranked plan in 2 calls</h2>
      <p className="lead">
        About 35 minutes of your time before the audit. 48 hours to your numbers. A $2,500 audit, $0 for brands that qualify. Both
        calls are with Jon and Dan.
      </p>
      <div className="steps">
        {STEPS.map(([title, body, tag]) => (
          <div className="step" key={title}>
            <div>
              <h3>
                {title}
                {tag ? <em>{tag}</em> : null}
              </h3>
              <p>{body}</p>
            </div>
          </div>
        ))}
      </div>
    </Section>
  )
}

function Founders({ title }: { title: string }) {
  const people = [
    ['jon', 'Jon Klein', 'Co-founder, lead Amazon strategist', 'Leads strategy on every account and builds every audit.'],
    [
      'dan',
      'Dan Balda',
      'Co-founder, operations',
      'Runs operations, logistics and reporting, and reviews every plan before it reaches you.',
    ],
  ]
  return (
    <Section>
      <div className="lbl">Who you work with</div>
      <h2>{title}</h2>
      <div className="fdr">
        {people.map(([img, name, role, line]) => (
          <div className="card" key={img}>
            <img src={`${IMG}${img}.png`} alt={name} width={104} height={104} loading="lazy" />
            <div>
              <h3>{name}</h3>
              <div className="role">{role}</div>
              <p style={{ marginTop: 4 }}>{line}</p>
            </div>
          </div>
        ))}
      </div>
      <p className="lead" style={{ marginTop: 18, fontSize: 15 }}>
        We also own and run 3 Amazon businesses, with our own money on the line.
      </p>
    </Section>
  )
}

function Testimonials() {
  return (
    <Section alt>
      <div className="lbl">Clients</div>
      <h2>In their words</h2>
      <div className="cards c2">
        {TESTIMONIALS.map(([quote, name, role]) => (
          <div className="card" key={name}>
            <p className="quote">&ldquo;{quote}&rdquo;</p>
            <p className="who">
              <b>{name}</b>
              <br />
              {role}
            </p>
          </div>
        ))}
      </div>
    </Section>
  )
}

function HeadOfAmazonBody() {
  return (
    <>
      <Section>
        <div className="lbl">The math</div>
        <h2>What 1 hire covers vs. what OBG covers</h2>
        <p className="lead">
          Most brands at $250K to $5M are too big to leave Amazon to a generalist and too small to staff an Amazon
          department.
        </p>
        <Compare rows={HIRE_VS} wide />
        <div className="mid">
          <ApplyButton />
        </div>
      </Section>
      <Section alt>
        <div className="lbl">What your Head of Amazon owns</div>
        <h2>1 owner for the whole channel</h2>
        <Cards cols={4} items={OWNS} />
      </Section>
    </>
  )
}

function AuditValue() {
  return (
    <section className="sec">
      <div className="s-wrap split" data-rv>
        <div>
          <div className="lbl">It starts with a free Profit Audit</div>
          <h2>First we show you where the profit goes</h2>
          <p className="lead" style={{ marginTop: 8 }}>
            Before you pay anything, we rebuild your Amazon profit product by product from your own reports. In this
            audit, 3 best sellers made up 61% of sales, took 90% of ad spend and lost money. The fixes roughly doubled
            monthly profit on flat revenue.
          </p>
        </div>
        <Exhibit />
      </div>
    </section>
  )
}

function InstallBody() {
  return (
    <>
      <AuditValue />
      <section className="sec alt">
        <div className="s-wrap split" data-rv>
          <div>
            <div className="lbl">People first</div>
            <h2>Senior operators do the work. AI makes them faster.</h2>
          </div>
          <p className="lead">
            Jon, Dan and our specialists rebuild the campaigns, rewrite the listings and place the inventory orders
            themselves, in your account. AI has 1 job here: it runs the weekly checks faster, so our people spend
            their hours on fixes. At handover your team gets both: the SOPs our people follow and the Claude skills
            that speed them up.
          </p>
        </div>
      </section>
      <Section>
        <div className="lbl">Your 90 days</div>
        <h2>Fix, train, install</h2>
        <p className="lead">
          90 days is how long the plan takes. It is not a commitment. You pay month to month and can stop at any
          point.
        </p>
        <Cards cols={3} items={PHASES} />
        <h3 style={{ fontSize: 20, marginTop: 40 }}>At day 90, the plan is installed. You choose what comes next.</h3>
        <div style={{ marginTop: -14 }}>
          <Cards cols={3} items={AFTER_90} />
        </div>
        <div className="mid">
          <ApplyButton />
        </div>
      </Section>
    </>
  )
}

function AuditBody() {
  return (
    <>
      <section className="sec">
        <div className="s-wrap split" data-rv>
          <div>
            <div className="lbl">A real audit</div>
            <h2>$4,199 a month in profit. $8,700+ after the first fixes.</h2>
            <p className="lead" style={{ marginTop: 8 }}>
              No revenue growth needed. The audit found 1 campaign that took 41% of ad spend and lost money every
              month.
            </p>
          </div>
          <Exhibit />
        </div>
      </section>
      <Section alt>
        <div className="lbl">What you get</div>
        <h2>The 3 answers most brands do not have</h2>
        <div className="ex">
          <div className="paper">
            <div className="k">Which ads lose money</div>
            <h3>1 campaign is 41% of ad spend and loses money every month</h3>
            <table>
              <thead>
                <tr>
                  <th>Family</th>
                  <th>ACOS</th>
                  <th>Breakeven</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['A', '54.4%', '22.8%'],
                  ['B', '22.7%', '12.4%'],
                  ['C', '27.6%', '11.2%'],
                  ['D', '30.1%', '30.8%'],
                ].map(([f, acos, be]) => (
                  <tr key={f}>
                    <td>{f}</td>
                    <td>{acos}</td>
                    <td>{be}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="paper">
            <div className="k">What you really keep</div>
            <h3>Where every dollar of sales goes</h3>
            <table>
              <thead>
                <tr>
                  <th />
                  <th>% of sales</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['Amazon fees', '49.9%'],
                  ['Cost of goods', '25.4%'],
                  ['Advertising', '12.4%'],
                  ['Refunds and promotions', '3.3%'],
                ].map(([k, v]) => (
                  <tr key={k}>
                    <td>{k}</td>
                    <td>{v}</td>
                  </tr>
                ))}
                <tr className="hl">
                  <td>Net profit</td>
                  <td>9.0%</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="paper">
            <div className="k">What to fix first</div>
            <h3>Profit roughly doubles on flat revenue</h3>
            <table>
              <thead>
                <tr>
                  <th>Fix</th>
                  <th>Monthly profit</th>
                </tr>
              </thead>
              <tbody>
                {['Head-term campaign to breakeven', '$1 price step across the catalog', 'SKU B ads to breakeven'].map(
                  fix => (
                    <tr key={fix}>
                      <td>{fix}</td>
                      <td>
                        <Hidden />
                      </td>
                    </tr>
                  ),
                )}
                <tr className="hl">
                  <td>Before vs. after</td>
                  <td>About 2x</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        <p className="lead" style={{ fontSize: 13, marginTop: 10 }}>
          Pages from a real audit, October 2026. Brand, products and dollar figures hidden. The full audit also covers
          listings, conversion, inventory and account health.
        </p>
        <div className="mid">
          <ApplyButton />
        </div>
      </Section>
      <section className="sec">
        <div className="s-wrap split" data-rv>
          <div>
            <div className="lbl">Security</div>
            <h2>Your account stays safe. Our access is view-only.</h2>
            <p className="lead" style={{ marginTop: 8 }}>
              You add OBG as a user through Amazon&apos;s own permissions screen, the method Amazon requires for
              service providers. It takes about 10 minutes and we send a click-by-click guide.
            </p>
          </div>
          <CheckList items={ACCESS} />
        </div>
      </section>
    </>
  )
}

/** One of the 3 themed ad landing pages. No site nav; every CTA scrolls to the iClosed application in the hero. */
export default function ThemedLanding({ theme }: { theme: ThemeKey }) {
  const t = THEMES[theme]
  const [headline, sub] = t.headlines[t.pick]

  return (
    <div className="tl">
      <MetaPixel />
      <ScrollFx />
      <div className="prog" aria-hidden="true" />

      <header className="s-head">
        <div className="s-wrap">
          <Link href="/" aria-label="Online Brand Growth home">
            <img src={`${IMG}obg-logo.png`} alt="Online Brand Growth" width={84} height={32} />
          </Link>
          <ApplyButton small />
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="s-wrap hgrid">
            <div className="hl">
              <span className="eyebrow">{t.eyebrow}</span>
              <h1>{headline}</h1>
              <p className="sub">{sub}</p>
            </div>
            <div className="hi">
              <div className="ic" id="apply">
                <div className="ic-h">
                  <b>Apply for your Profit Audit</b>
                  <span>A $2,500 audit, free for brands that qualify. It starts with a short 25-minute discovery call.</span>
                </div>
                <div className="ic-w">
                  <IClosedInline title="Apply for your Profit Audit" height={640} />
                </div>
                <p className="ic-f">{CAPACITY}</p>
              </div>
            </div>
            <div className="hb">
              <ul className="bul">
                {t.bullets.map(b => (
                  <li key={b}>
                    <Tick />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <div className="statbar">
          <div className="s-wrap">
            {STATS.map(([value, label]) => (
              <div key={label}>
                <b data-count>{value}</b>
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="logos">
          <div className="s-wrap">
            <p>Brands we have grown on Amazon</p>
            {LOGOS.map(l => (
              <img key={l} src={`${IMG}${l}.png`} alt={l.replace(/-/g, ' ')} height={26} loading="lazy" />
            ))}
          </div>
        </div>

        {theme === 'hoa' && <HeadOfAmazonBody />}
        {theme === 'install' && <InstallBody />}
        {theme === 'audit' && <AuditBody />}

        {theme === 'audit' ? (
          <>
            <Steps />
            <Proof keys={t.proof} />
          </>
        ) : (
          <>
            <Proof keys={t.proof} />
            <Versus />
            <NoLockIn />
            <Steps />
          </>
        )}
        <Founders title={t.foundersTitle} />
        <Testimonials />

        <section className="sec apply">
          <div className="s-wrap" style={{ textAlign: 'center' }} data-rv>
            <h2>What a 25-minute call gets you</h2>
            <ul className="bul" style={{ marginTop: 22 }}>
              {CALL_GETS.map(b => (
                <li key={b}>
                  <Tick />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
            <p className="lead" style={{ margin: '0 auto 24px', fontSize: 15 }}>
              {CAPACITY}
            </p>
            <ApplyButton />
          </div>
        </section>

        <Section>
          <div className="lbl">Questions</div>
          <h2>Before you apply</h2>
          <div className="faq">
            {t.faq.map(([q, a]) => (
              <details key={q}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </Section>
      </main>

      <footer className="s-foot">
        Online Brand Growth · Charlotte, NC · <Link href="/privacy">Privacy</Link> · <Link href="/terms">Terms</Link>
      </footer>

      <div className="stick">
        <span>$2,500 Profit Audit, free if you qualify</span>
        <ApplyButton small />
      </div>
    </div>
  )
}
