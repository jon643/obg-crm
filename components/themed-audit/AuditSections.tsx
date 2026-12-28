import type { ReactNode } from 'react'
import { AUDIT_TIME } from './facts'

/**
 * The 10 sections of the audit, each with a page from a real one. Copy and
 * figures come from /amazon-audit (app/amazon-audit/AuditDeepDive.tsx). The
 * brand, its products, search terms and dollar figures are hidden: the blurred
 * values are placeholders, so the real ones never reach the browser.
 */

function Bar({ w = 70 }: { w?: number }) {
  return <span className="red" style={{ width: w }} role="img" aria-label="hidden in this sample" />
}

function B({ children }: { children: string }) {
  return (
    <span className="blurred" role="img" aria-label="hidden in this sample">
      <span aria-hidden="true">{children}</span>
    </span>
  )
}

interface AuditSection {
  title: string
  question: string
  points: string[]
  paper: {
    kicker: string
    title: string
    head: string[]
    rows: ReactNode[][]
    /** Index of the row to highlight. */
    highlight?: number
    note?: ReactNode
    footer: string
  }
}

const SECTIONS: AuditSection[] = [
  {
    title: 'Which products can win page 1',
    question:
      'Your best seller is often the hardest product to rank. We show where you can win organically and where you are only renting a slot with ads.',
    points: [
      'The review wall on page 1 for every search that matters, against your own listing',
      'A verdict per search: walled, winnable or anchor',
      'The 2 or 3 focus products for the next 90 days',
    ],
    paper: {
      kicker: 'The opportunity',
      title: 'Where this brand can win, and where it cannot',
      head: ['Search (monthly volume)', 'Page-1 reviews', 'Verdict'],
      rows: [
        ['Head term (243K)', '~2,100', 'Walled. Paid only'],
        [
          <>
            <Bar w={56} /> (4.9K)
          </>,
          '~320',
          'Winnable, top 5 in reach',
        ],
        [
          <>
            <Bar w={48} /> (1.6K)
          </>,
          '~96',
          'Anchor: hold top 3',
        ],
        [<Bar key="d" />, '~40', 'Winnable, lowest wall'],
      ],
      note: 'The hero listing has 987 reviews. The listings that own the head term have thousands. No bid changes that.',
      footer: 'Live page-1 results and Brand Analytics search volume',
    },
  },
  {
    title: 'What shoppers search, and how you convert against the market',
    question:
      'Are you losing because shoppers do not find you, or because they find you and do not buy? The answer changes everything you do next.',
    points: [
      'Your share of impressions and purchases on your top searches',
      'Your conversion rate next to the market rate, search by search',
      'Category growth, who the customer is, and how often they buy again',
    ],
    paper: {
      kicker: 'Search performance',
      title: 'Where the brand out-converts the market, and where it does not',
      head: ['Search', 'Impr. share', 'Market CVR', 'Our CVR'],
      rows: [
        [<Bar key="1" />, '0.66%', '32.5%', '29.7%'],
        [<Bar key="2" w={84} />, '2.06%', '26.6%', '32.4%'],
        [<Bar key="3" w={56} />, '0.25%', '26.6%', '40.7%'],
        [<Bar key="4" w={84} />, '1.23%', '37.4%', '15.6%'],
      ],
      note: 'Shoppers who reach the main product buy it. The constraint is visibility and price per piece, not the product.',
      footer: 'Brand Analytics, brand view',
    },
  },
  {
    title: 'Whether shoppers can find you',
    question:
      "We check every key listing against Amazon's current format and against the competitors that outrank you.",
    points: [
      'Titles, bullets, backend keywords, attributes and images, checked field by field',
      'Your organic rank against named competitors on every important search',
      'Duplicate, suppressed and inactive listings that split your reviews and rank',
    ],
    paper: {
      kicker: 'Listing check',
      title: "No listing is in Amazon's current format",
      head: ['Check', 'Hero SKU', 'SKU B', 'SKU C'],
      rows: [
        ['Title length (standard: 75)', '152', '190', '192'],
        ['Item Highlights field', 'Not used', 'Not used', 'Not used'],
        ['Organic rank, main niche term', '#14', '#22', '#30'],
        ['Top competitor on that term', '#1', '#1', '#1'],
      ],
      note: 'Cutting each title to its purchase phrase and moving keywords into the right fields is the cheapest organic lift in the account.',
      footer: 'Live pages checked against our listing standard',
    },
  },
  {
    title: 'Whether the page sells',
    question: 'Traffic is expensive. We show which pages turn it into orders, which do not, and the specific reasons.',
    points: [
      'Sessions and conversion by product, with a plain read on each',
      'Price per unit against the rest of the page',
      'What in the images, reviews and returns is costing you the sale',
    ],
    paper: {
      kicker: 'Conversion',
      title: 'The main line converts. 1 product line does not.',
      head: ['Listing', 'Unit-session %', 'Read'],
      rows: [
        ['Hero SKU, 100 ct', '62.5%', 'Excellent. Has room for price'],
        ['Hero SKU, 300 ct', '88.2%', 'Excellent. Starved of traffic'],
        ['SKU B, 100 ct', '29.0%', 'Below market on its terms'],
        ['Set, 300 pc', '18.8%', 'Weak. Priced 60% above the page'],
      ],
      footer: 'Business Reports, 30 and 90 days',
    },
  },
  {
    title: 'Where ad spend earns its keep, and where it loses money',
    question:
      'An acceptable account ACOS can hide campaigns that lose money on every click. We set a breakeven for each product and hold every campaign to it.',
    points: [
      'Breakeven ACOS per product, from your real margins',
      'Spend, sales and ACOS by product family against that breakeven',
      'The campaigns to fix first, with the dollar cost of leaving them alone',
    ],
    paper: {
      kicker: 'Advertising',
      title: '1 campaign is 41% of ad spend and loses money every month',
      head: ['Product family', 'ACOS', 'Breakeven ACOS'],
      rows: [
        ['Family A', '54.4%', '22.8%'],
        ['Family B', '22.7%', '12.4%'],
        ['Family C', '27.6%', '11.2%'],
        ['Family D', '30.1%', '30.8%'],
      ],
      note: (
        <>
          The head-term campaign pays <B>$8.88</B> a click. At breakeven a click is worth at most <B>$8.88</B>. It lost
          more than half of the account&apos;s monthly profit.
        </>
      ),
      footer: 'Amazon Ads console, 30 days',
    },
  },
  {
    title: 'Which discounts pay for themselves',
    question:
      'Deals feel like growth. We show which promotions return real sales, which products have repeat buyers worth discounting for, and which to skip.',
    points: [
      'Repeat purchase rate and repeat sales by product',
      'Return on every promotion you ran, by audience',
      'A straight call on coupons, deals, Subscribe & Save and creator programs',
    ],
    paper: {
      kicker: 'Retention',
      title: '1 customer in 4 buys again. Not on every product.',
      head: ['Product', 'Repeat customers', 'Sales from repeat buyers'],
      rows: [
        ['Whole brand', '25.9%', '40.3%'],
        ['Hero SKU, 100 ct', '28.3%', '43.2%'],
        ['Hero SKU, 300 ct', '26.4%', '51.7%'],
        ['SKU B, 100 ct', '10.9%', '19.6%'],
      ],
      note: 'A first-order discount on the hero buys a customer who comes back. The same discount on SKU B buys 1 sale at a loss.',
      footer: 'Brand Analytics, Repeat Purchase Behavior',
    },
  },
  {
    title: 'Whether your inventory is protecting your rank',
    question:
      'Thin inventory loses search placement even when it never stocks out. We size the cover each product needs and flag what to order now.',
    points: [
      'Days of cover per product against the target for its size',
      'Units to order, by product',
      'Aged and overstocked SKUs to liquidate',
    ],
    paper: {
      kicker: 'Logistics',
      title: 'Inventory is at a third of the level that protects rank',
      head: ['Listing', 'Days of cover', 'Units needed', 'Status'],
      rows: [
        ['Hero SKU, 100 ct', '31', <B key="1">8,888 to 88,888</B>, 'Order now'],
        ['SKU B, 100 ct', '33', <B key="2">8,888 to 8,888</B>, 'Order now'],
        ['SKU C, 100 ct', '42', <B key="3">888 to 8,888</B>, 'Order now'],
        ['Master case', '12 months+', 'None', 'Liquidate'],
      ],
      note: 'At the current pace the hero was 3 weeks from empty, before Black Friday.',
      footer: 'FBA inventory report',
    },
  },
  {
    title: 'What you really keep, product by product',
    question:
      'Revenue is on your dashboard. Profit is not. We rebuild contribution profit after every Amazon fee, ads, refunds and product cost.',
    points: [
      'A full P&L for the account, in dollars and as a share of sales',
      'Profit per unit and breakeven ACOS for each product',
      'A scenario showing what each fix is worth per month',
    ],
    paper: {
      kicker: 'Profitability',
      title: 'Where every dollar of sales goes',
      head: ['', '13 months', '% of sales'],
      highlight: 6,
      rows: [
        ['Sales', <B key="1">$888,888</B>, '100%'],
        ['Amazon fees (all)', <B key="2">-$888,888</B>, '49.9%'],
        ['Cost of goods', <B key="3">-$888,888</B>, '25.4%'],
        ['Advertising', <B key="4">-$888,888</B>, '12.4%'],
        ['Refund cost', <B key="5">-$88,888</B>, '1.9%'],
        ['Promotions', <B key="6">-$88,888</B>, '1.4%'],
        ['Net profit', <B key="7">$88,888</B>, '9.0%'],
      ],
      note: '3 best-selling packs were 61% of sales, took 90% of ad spend, and lost money. The quieter packs made the profit.',
      footer: '13 months, product cost loaded',
    },
  },
  {
    title: 'Whether anything is putting the account at risk',
    question:
      'A clean bill of health, or a short list of what to fix before it becomes a suspension, a suppressed listing or a wave of returns.',
    points: [
      'Account Health Rating, order defect rate and policy violations',
      'Return rates and top return reasons by product',
      'Voice of the Customer flags worth acting on',
    ],
    paper: {
      kicker: 'Account health',
      title: 'Healthy, with returns climbing on 1 line',
      head: ['Check', 'Status'],
      rows: [
        ['Account health', 'Healthy'],
        ['Order defect rate, 60 days', '0%'],
        ['Policy violations, all categories', '0'],
        ['Return rate, hero', '0.87%'],
        ['Return rate, worst listing', '5.75%'],
      ],
      note: <>Top return reason on the weak line: &ldquo;performance or quality not adequate.&rdquo;</>,
      footer: 'Account Health and Voice of the Customer',
    },
  },
  {
    title: 'What to do first, and what it is worth',
    question:
      'Every finding becomes a ranked recommendation with the number behind it, then a 90-day plan. You can hand it to your own team and run it without us.',
    points: [
      'Recommendations in order of profit impact',
      'A 30, 60 and 90-day plan',
      'The monthly profit effect of each fix, with every assumption stated',
    ],
    paper: {
      kicker: '90-day roadmap',
      title: 'Profit roughly doubles on flat revenue',
      head: ['Fix', 'Monthly profit'],
      highlight: 4,
      rows: [
        ['Head-term campaign to breakeven bids', <B key="1">+$8,888</B>],
        ['$1 price step across the catalog', <B key="2">+$8,888 to +$8,888</B>],
        ['SKU B ads to breakeven', <B key="3">+$888</B>],
        ['Advertise the larger packs', <B key="4">+$888</B>],
        ['Monthly profit, before and after', 'About 2x'],
      ],
      footer: "Applied to the most recent month's actuals",
    },
  },
]

const FACTS: [string, string][] = [
  ['10 sections', 'each one ends in something you can act on'],
  ['24 pages', 'in the audit shown here'],
  ['Founder-built', 'Jon and Dan do the work themselves'],
  [AUDIT_TIME, 'from access to finished audit'],
]

export default function AuditSections({ title, cta }: { title: string; cta: ReactNode }) {
  return (
    <section className="sec aud" id="the-audit">
      <div className="s-wrap">
        <div data-rv>
          <div className="lbl">Inside your free OBG360™ Amazon Channel Audit</div>
          <h2>{title}</h2>
          <p className="lead">
            It is a working document about your account, with the numbers behind every recommendation. Below is each
            section with a page from a real audit. The findings are real. The brand, its products, its search terms and
            its dollar figures are hidden.
          </p>
          <div className="afacts">
            {FACTS.map(([big, small]) => (
              <div key={big}>
                <b>{big}</b>
                <span>{small}</span>
              </div>
            ))}
          </div>
        </div>
        {SECTIONS.map((s, i) => (
          <article className={i % 2 ? 'arow flip' : 'arow'} key={s.title} data-rv>
            <div className="atext">
              <div className="an">{i + 1} of 10</div>
              <h3>{s.title}</h3>
              <p>{s.question}</p>
              <ul>
                {s.points.map(p => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
            <div className="paper">
              <div className="k">{s.paper.kicker}</div>
              <h4>{s.paper.title}</h4>
              <table>
                <thead>
                  <tr>
                    {s.paper.head.map((h, j) => (
                      <th key={j}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {s.paper.rows.map((r, ri) => (
                    <tr key={ri} className={ri === s.paper.highlight ? 'hl' : undefined}>
                      {r.map((c, ci) => (
                        <td key={ci}>{c}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
              {s.paper.note ? <p className="note">{s.paper.note}</p> : null}
              <div className="foot">{s.paper.footer}</div>
            </div>
          </article>
        ))}
        <div className="aend" data-rv>
          <h3>Yours to keep, whether or not we ever work together</h3>
          <p>
            Many of the recommendations are things your own team can do the week you get the audit. If you want us to
            run the plan, that conversation happens after you have seen the work.
          </p>
          {cta}
        </div>
      </div>
    </section>
  )
}
