/* eslint-disable @next/next/no-img-element */
import type { ReactNode } from 'react'
import Link from 'next/link'
import IClosedInline from '@/components/booking/IClosedInline'
import MetaPixel from '@/components/landing/MetaPixel'
import ScrollFx from './ScrollFx'
import TrackBooking from './TrackBooking'
import {
  ACCESS,
  AFTER_90,
  AUDIT_GETS,
  CAPACITY,
  CTA_NOTE,
  FIND_FIX,
  FIT_NO,
  FIT_WHY,
  FIT_YES,
  FOR_WHO,
  HIRE_VS,
  JOB_POST,
  LOGOS,
  OWNS,
  PHASES,
  PROOF,
  QUICK,
  SKILLS,
  SKILL_STEPS,
  STATS,
  STEPS,
  TEN,
  TESTIMONIALS,
  THEMES,
  VERSUS,
  type ProofKey,
  type ThemeKey,
} from './content'
import AuditSections from './AuditSections'
import { MIN_REVENUE, TERMS } from './facts'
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

function AuditButton({ small = false, spot = 'page' }: { small?: boolean; spot?: string }) {
  return (
    <a className={small ? 'btn sm' : 'btn'} href="#apply" data-spot={spot}>
      Get My Free OBG360™ Audit
    </a>
  )
}

/** Main button with the 3 things people want to know before they press it. */
function Cta({ spot }: { spot: string }) {
  return (
    <div className="mid">
      <AuditButton spot={spot} />
      <p className="cta-n">{CTA_NOTE}</p>
    </div>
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
      <div className="k">The OBG360™ Amazon Channel Audit, real example</div>
      <h3>A healthy, well-converting brand that keeps almost none of what it sells</h3>
      <p>
        Prepared for <span className="red" aria-label="brand name hidden" /> by Jon Klein and Dan Balda
      </p>
      <p style={{ marginTop: 8 }}>
        $835K in sales over 13 months. Amazon fees take 50 cents of every dollar, product cost 25, ads 12. The business
        nets about 9%.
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

/** Audit page: all 10 sections at a glance, for people who clicked an ad for the free audit. */
function TenSections() {
  return (
    <section className="ten-w">
      <div className="s-wrap" data-rv>
        <div className="ten">
          <h2>10 sections, on your own account</h2>
          <ol>
            {TEN.map(x => (
              <li key={x}>{x}</li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

function Versus({ theme }: { theme: ThemeKey }) {
  const rows = VERSUS.slice(1)
  return (
    <Section>
      <div className="lbl">Why brands switch</div>
      <h2>Where Amazon agencies usually go wrong, and what we do instead</h2>
      <Compare
        rows={[
          VERSUS[0],
          ['Contract', '6 to 12 months, with a notice period', TERMS[theme].versusRow],
          ...rows,
        ]}
      />
    </Section>
  )
}

function Commitment({ theme, alt = true }: { theme: ThemeKey; alt?: boolean }) {
  const t = TERMS[theme]
  return (
    <section className={alt ? 'sec alt' : 'sec'}>
      <div className="s-wrap split" data-rv>
        <div>
          <div className="lbl">{t.sectionLabel}</div>
          <h2>{t.sectionTitle}</h2>
          <p className="lead" style={{ marginTop: 8 }}>
            {t.sectionLead}
          </p>
        </div>
        <CheckList items={t.flex} />
      </div>
    </section>
  )
}

function Steps() {
  return (
    <Section alt>
      <div className="lbl">How you get it</div>
      <h2>From a 25-minute call to your finished audit</h2>
      <p className="lead">
        It takes about 35 minutes of your time: the call, plus 10 minutes to add us with view-only access. Then we do
        the work. Both calls are with Jon or Dan.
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
    [
      'jon',
      'Jon Klein',
      'Co-founder, lead Amazon strategist',
      'Leads strategy on every account and builds every audit.',
    ],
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

/** Head of Amazon page: the job post from the ad, and who does each job at OBG. */
function JobPostHook() {
  return (
    <section className="sec" id="four-jobs">
      <div className="s-wrap" data-rv>
        <div className="lbl">Before you post this job, read it again</div>
        <h2>It says 1 role. It lists 4.</h2>
        <p className="lead">1 person can be great at 1 of these. Your channel needs all 4 done well.</p>
        <div className="jobs">
          <div className="jobs-h">
            <b>Head of Amazon</b>
            <span>Who does it at OBG</span>
          </div>
          {JOB_POST.map(([duty, who, body], i) => (
            <div className="job" key={duty}>
              <i aria-hidden="true">{i + 1}</i>
              <h3>{duty}</h3>
              <div>
                <b>{who}</b>
                <p>{body}</p>
              </div>
            </div>
          ))}
        </div>
        <Cta spot="four-jobs" />
      </div>
    </section>
  )
}

/** 90-Day Install page: the same AI with and without our instructions. */
function SkillHook() {
  return (
    <section className="sec" id="skills">
      <div className="s-wrap" data-rv>
        <div className="lbl">Same AI, different instructions</div>
        <h2>Your AI waits for a question. Ours already knows the job.</h2>
        <div className="ai">
          <div className="ai-a">
            <div className="ai-k">Your AI today</div>
            <p className="ai-b">How can I help?</p>
            <p className="ai-s">So your team has to know what to ask, in what order, and whether the answer is right.</p>
          </div>
          <div className="ai-o">
            <div className="ai-k">Our listing skill</div>
            <ol>
              {SKILL_STEPS.map(step => (
                <li key={step}>{step}</li>
              ))}
            </ol>
            <p className="ai-s">Installed in your team, with the training to use it. Yours to keep.</p>
          </div>
        </div>
        <Cta spot="skills" />
      </div>
    </section>
  )
}

function Fit({ theme }: { theme: ThemeKey }) {
  return (
    <Section alt>
      <div className="lbl">Is this for you?</div>
      <h2>Book if this sounds like you</h2>
      <div className="fit">
        <ul className="bul">
          {[...FIT_YES, FIT_WHY[theme]].map(f => (
            <li key={f}>
              <Tick />
              <span>{f}</span>
            </li>
          ))}
        </ul>
        <div className="fit-no">
          <b>Not a fit right now if</b>
          <ul>
            {FIT_NO.map(f => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </div>
      </div>
      <Cta spot="fit" />
    </Section>
  )
}

function HireMath() {
  return (
    <Section>
      <div className="lbl">The math</div>
      <h2>What 1 hire covers vs. what OBG covers</h2>
      <p className="lead">
        Most brands at {MIN_REVENUE} to $5M are too big to leave Amazon to a generalist and too small to staff an Amazon
        department.
      </p>
      <Compare rows={HIRE_VS} wide />
      <Cta spot="section" />
    </Section>
  )
}

function FindAndFix() {
  return (
    <Section>
      <div className="lbl">What we do about it</div>
      <h2>We find the profit leaks. Then our team fixes them.</h2>
      <p className="lead">Most brands see improvement within 60 to 90 days.</p>
      <Cards cols={3} items={FIND_FIX} />
      <Cta spot="section" />
    </Section>
  )
}

function ChannelOwner({ label }: { label: string }) {
  return (
    <Section alt>
      <div className="lbl">{label}</div>
      <h2>If you want us to run the plan: 1 owner for the whole channel</h2>
      <Cards cols={4} items={OWNS} />
    </Section>
  )
}

function SkillsIncluded() {
  return (
    <Section>
      <div className="lbl">What makes this one different</div>
      <h2>You get the audit, our team for 90 days, and our Claude skills in every area we run</h2>
      <p className="lead">
        A skill is our own process for an Amazon job, written down so Claude can do the work the way we do it. They cover
        the same 5 areas we run for brands every week. Your people run them, review the results and make the decisions.
      </p>
      <Cards cols={3} items={SKILLS} />
      <Cta spot="section" />
    </Section>
  )
}

function InstallBody() {
  return (
    <>
      <section className="sec alt">
        <div className="s-wrap split" data-rv>
          <div>
            <div className="lbl">People first</div>
            <h2>Senior operators do the work. AI makes them faster.</h2>
          </div>
          <p className="lead">
            Jon, Dan and our specialists rebuild the campaigns, rewrite the listings and place the inventory orders
            themselves, in your account. AI has 1 job here: it takes on the repeat work, so our people spend their hours
            on fixes. At handover your team gets both: the SOPs our people follow and the Claude skills that speed
            them up.
          </p>
        </div>
      </section>
      <Section>
        <div className="lbl">Your 90 days</div>
        <h2>Fix, train, install</h2>
        <p className="lead">
          Every fix in your audit gets worked in order of profit impact, while your team learns to run it.
        </p>
        <Cards cols={3} items={PHASES} />
        <h3 style={{ fontSize: 20, marginTop: 40 }}>At day 90, the plan is installed. You choose what comes next.</h3>
        <div style={{ marginTop: -14 }}>
          <Cards cols={3} items={AFTER_90} />
        </div>
        <Cta spot="section" />
      </Section>
    </>
  )
}

/** The cover page of a real audit, right before the 10 sections. */
function RealAudit({ alt = false }: { alt?: boolean }) {
  return (
    <section className={alt ? 'sec alt' : 'sec'}>
      <div className="s-wrap split" data-rv>
        <div>
          <div className="lbl">A real audit</div>
          <h2>$4,199 a month in profit. $8,700+ after the first fixes.</h2>
          <p className="lead" style={{ marginTop: 8, marginBottom: 20 }}>
            No revenue growth needed. This brand&apos;s 3 best sellers made up 61% of sales, took 90% of ad spend and
            lost money. Seller Central does not show that. The audit did, with what each fix is worth.
          </p>
        </div>
        <Exhibit />
      </div>
    </section>
  )
}

function Security() {
  return (
    <section className="sec">
      <div className="s-wrap split" data-rv>
        <div>
          <div className="lbl">Security</div>
          <h2>Your account stays safe. Our access is view-only.</h2>
          <p className="lead" style={{ marginTop: 8 }}>
            You add OBG as a user through Amazon&apos;s own permissions screen, the method Amazon requires for service
            providers. It takes about 10 minutes and we send a click-by-click guide.
          </p>
        </div>
        <CheckList items={ACCESS} />
      </div>
    </section>
  )
}

/** Audit-first duplicate of 1 of the 3 themed ad landing pages. No site nav; every CTA scrolls to the booking card in the hero. */
export default function ThemedLanding({ theme }: { theme: ThemeKey }) {
  const t = THEMES[theme]
  const [topBig, topWho, topBody] = PROOF[t.proof[0]]

  return (
    <div className="tl">
      <link rel="preconnect" href="https://app.iclosed.io" />
      <MetaPixel />
      <TrackBooking page={t.path} />
      <ScrollFx />
      <div className="prog" aria-hidden="true" />

      <header className="s-head">
        <div className="s-wrap">
          <Link href="/" aria-label="Online Brand Growth home">
            <img src={`${IMG}obg-logo.png`} alt="Online Brand Growth" width={84} height={32} />
          </Link>
          <AuditButton small spot="header" />
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="s-wrap hgrid">
            <div className="hl">
              <span className="eyebrow">{FOR_WHO}</span>
              <h1>{t.headline}</h1>
              <p className="sub">{t.sub}</p>
              <div className="h-cta">
                <AuditButton spot="hero" />
                <p className="cta-n">{CTA_NOTE}</p>
              </div>
              <div className="h-pf">
                <b>{topBig}</b>
                <p>
                  <span>{topWho}.</span> {topBody}
                </p>
              </div>
            </div>
            <div className="hi">
              <div className="ic" id="apply">
                <div className="ic-h">
                  <b>{t.boxTitle}</b>
                  <span>{t.boxLine}</span>
                  <ol className="ic-s">
                    <li>Answer a few questions</li>
                    <li>Pick a time</li>
                    <li>Talk to a co-founder for 25 minutes</li>
                  </ol>
                </div>
                <div className="ic-w">
                  <IClosedInline title="Get your free OBG360™ Amazon Channel Audit" height={640} />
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
              <dl className="quick">
                {QUICK.map(([q, a]) => (
                  <div key={q}>
                    <dt>{q}</dt>
                    <dd>{a}</dd>
                  </div>
                ))}
              </dl>
              <a className="see" href="#the-audit">
                See what is inside a real audit
              </a>
              <div className="why">
                <div className="lbl">Why listen to us</div>
                <p>
                  <b>Online Brand Growth is a founder-led fractional Amazon operator.</b> Jon Klein and Dan Balda lead
                  the strategy on every account, with 25+ years of combined Amazon experience and $450M+ in Amazon
                  revenue managed. We also own and run 3 Amazon businesses, with our own money on the line.
                </p>
              </div>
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

        {theme === 'audit' && <TenSections />}
        {theme === 'audit' && <Versus theme={theme} />}
        {theme === 'hoa' && <JobPostHook />}
        {theme === 'install' && <SkillHook />}
        <Testimonials />
        <Proof keys={t.proof} />
        {theme === 'hoa' && <HireMath />}
        {theme === 'install' && <SkillsIncluded />}
        <RealAudit alt />
        <AuditSections title={t.auditTitle} cta={<AuditButton />} />
        <Steps />
        <Security />

        {theme === 'audit' && <FindAndFix />}
        {theme === 'audit' && <ChannelOwner label="What our team takes on" />}
        {theme === 'install' && <InstallBody />}
        {theme !== 'audit' && <Versus theme={theme} />}
        <Commitment theme={theme} alt={theme !== 'audit'} />
        <Founders title={t.foundersTitle} />
        <Fit theme={theme} />

        <section className="sec apply">
          <div className="s-wrap" style={{ textAlign: 'center' }} data-rv>
            <h2>What you get, free</h2>
            <ul className="bul" style={{ marginTop: 22 }}>
              {AUDIT_GETS.map(b => (
                <li key={b}>
                  <Tick />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
            <p className="lead" style={{ margin: '0 auto 24px', fontSize: 15 }}>
              {CAPACITY}
            </p>
            <Cta spot="final" />
          </div>
        </section>

        <Section>
          <div className="lbl">Questions</div>
          <h2>Before you book</h2>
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
        Online Brand Growth, your fractional Amazon operator · Charlotte, NC · <Link href="/privacy">Privacy</Link> ·{' '}
        <Link href="/terms">Terms</Link>
      </footer>

      <div className="stick">
        <span>$2,500 audit, free if you qualify</span>
        <AuditButton small spot="sticky" />
      </div>
    </div>
  )
}
