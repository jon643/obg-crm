/* eslint-disable @next/next/no-img-element */
import Link from 'next/link'
import MetaPixel from '@/components/landing/MetaPixel'
import { AUDIT_TIME } from './facts'
import { TESTIMONIALS } from './content'
import './themed.css'

const IMG = '/themed/'

/**
 * The thank-you video. Leave null until Jon has approved one: the page then simply
 * has no video. Put the file (or a hosted mp4 link) and a still picture here to show it.
 */
const VIDEO: { src: string; poster: string } | null = null
/** On previews only, a marked space shows where the video will sit. It never shows on the live site. */
const SHOW_SPACE = !VIDEO && process.env.VERCEL_ENV === 'preview'

/** One line that carries the promise of the ad page they booked from onto this page. */
const OFFER: Record<string, string> = {
  'head-of-amazon':
    'You came for a whole Amazon team instead of one hire. We will talk through which of the 4 jobs needs the most help first.',
  '90-day-install':
    'You came for the 90-day plan, with your team trained and our Claude skills installed. We will talk through what your team runs today and where AI should take work off them first.',
  'profit-audit':
    'You came to win back margin. We will talk through where you feel it most: fees, ads, stock or pricing.',
}
const OFFER_DEFAULT = 'We will talk through what is bugging you most about Amazon and what you want it to do this year.'

const NOW: [title: string, body: string][] = [
  [
    'Find the calendar invitation',
    'It goes to the email you booked with and has your video link. Not there in a few minutes? Check spam or promotions.',
  ],
  ['Press Yes on it', 'That puts the call on your calendar and tells us you are coming.'],
  ['Need a different time?', 'Use the reschedule link in the invitation. It takes a minute and frees the slot for another brand.'],
]

const ON_CALL: [title: string, body: string][] = [
  ['Your biggest problem first', 'You tell us what is not working. We ask about products, margins, ads and stock.'],
  ['A straight answer on fit', 'If we are not the right people for it, we say so on the call.'],
  [
    'Your free audit gets started',
    `If you qualify, you give us view-only access and your OBG360™ Amazon Channel Audit is ready in ${AUDIT_TIME}.`,
  ],
]

const BRING: string[] = [
  'Your Seller Central login, with admin rights, so you can add us as a view-only user',
  'Your rough monthly Amazon sales and ad spend',
  'A link to your Amazon store, and the 1 or 2 products you worry about most',
  'Anyone else who decides on Amazon with you',
]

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

/**
 * Thank-you page after a call is booked from one of the ad pages.
 * It loads the Meta pixel for the page view only. The booking itself is counted once,
 * on the ad page (TrackBooking), so nothing here may send Schedule or Lead.
 */
export default function Booked({ from = '' }: { from?: string }) {
  const [quote, name, role] = TESTIMONIALS[0]

  return (
    <div className="tl bk">
      <MetaPixel />

      <header className="s-head">
        <div className="s-wrap">
          <Link href="/" aria-label="Online Brand Growth home">
            <img src={`${IMG}obg-logo.png`} alt="Online Brand Growth" width={84} height={32} />
          </Link>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className={VIDEO || SHOW_SPACE ? 's-wrap split' : 's-wrap'}>
            <div>
              <span className="eyebrow">You are booked</span>
              <h1>Your call is booked. Here is how to get the most out of it.</h1>
              <p className="sub">
                25 minutes on video with Jon or Dan, a co-founder of Online Brand Growth. Your invitation says which one.
              </p>
              <p className="sub" style={{ marginTop: 12 }}>
                {OFFER[from] ?? OFFER_DEFAULT}
              </p>
            </div>
            {VIDEO && <video controls playsInline preload="none" src={VIDEO.src} poster={VIDEO.poster} />}
            {SHOW_SPACE && <div className="vid-space">Your video goes here (shown on this preview only)</div>}
          </div>
        </section>

        <section className="sec alt">
          <div className="s-wrap">
            <div className="lbl">Do this now</div>
            <h2>Lock in your spot</h2>
            <div className="steps">
              {NOW.map(([title, body]) => (
                <div className="step" key={title}>
                  <div>
                    <h3>{title}</h3>
                    <p>{body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="sec">
          <div className="s-wrap split">
            <div>
              <div className="lbl">On the call</div>
              <h2>No slides, no pitch</h2>
              <div className="cards">
                {ON_CALL.map(([title, body]) => (
                  <div className="card" key={title}>
                    <h3>{title}</h3>
                    <p>{body}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="bring">
              <div className="lbl">Have ready</div>
              <h2>What to bring</h2>
              <ul className="bul">
                {BRING.map(b => (
                  <li key={b}>
                    <Tick />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
              <p className="lead">
                View-only means we cannot change a bid, a price or a listing, and we never see your bank or tax details.
              </p>
            </div>
          </div>
        </section>

        <section className="sec alt">
          <div className="s-wrap">
            <div className="lbl">Who you will talk to</div>
            <h2>One of the 2 people who lead every account</h2>
            <div className="fdr">
              {[
                ['jon', 'Jon Klein', 'Co-founder, lead Amazon strategist'],
                ['dan', 'Dan Balda', 'Co-founder, operations'],
              ].map(([img, who, job]) => (
                <div className="card" key={img}>
                  <img src={`${IMG}${img}.png`} alt={who} width={104} height={104} />
                  <div>
                    <h3>{who}</h3>
                    <div className="role">{job}</div>
                  </div>
                </div>
              ))}
            </div>
            <div className="card" style={{ marginTop: 14 }}>
              <p className="quote">&ldquo;{quote}&rdquo;</p>
              <p className="who">
                <b>{name}</b>, {role}
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="s-foot">
        Online Brand Growth, your fractional Amazon operator · Charlotte, NC · <Link href="/privacy">Privacy</Link> ·{' '}
        <Link href="/terms">Terms</Link>
      </footer>
    </div>
  )
}
