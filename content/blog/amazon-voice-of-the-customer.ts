import type { BlogPost } from '@/lib/blog'

// Written by the Claude OBG blog task.

const post: BlogPost = {
  title: `Amazon Voice of the Customer: NCX Rate and CX Health Explained`,
  description: `Amazon Voice of the Customer shows each offer's NCX rate and CX Health rating. Learn what they measure, what a Poor rating costs and how to fix it.`,
  publishDate: '2026-12-23',
  htmlContent: `<p>Amazon Voice of the Customer is the Seller Central dashboard that shows, offer by offer, how often buyers report a problem with what you sold them. It lives under Performance, then Voice of the Customer. Each offer gets two readings: an NCX rate, which is the share of orders where a customer reported a product or listing issue, and a CX Health rating that grades the offer against similar offers on a five-step scale from Excellent to Very poor. Amazon uses the same feedback to decide which listings need attention, so a brand that reads the page weekly sees a quality or listing problem several weeks before it turns into a return badge or an offer that Amazon takes down.</p>
<p>Most brands open the page for the first time after something has already gone wrong. A top seller picks up a "Frequently returned item" label, conversion drops four points, and nobody can say why. The answer was usually sitting in the customer comments for two months: the cap leaks in transit, or the main image shows a two-pack and the offer is a single. Voice of the Customer is where those comments are collected, and it costs nothing to read.</p>
<h2>What Amazon Voice of the Customer Measures</h2>
<p>The dashboard is built around negative customer experiences, which Amazon shortens to NCX. Everything on the page is a way of counting them, comparing them or explaining them.</p>
<h3>NCX rate</h3>
<p>Amazon's help content defines NCX rate as the number of orders for which a customer reported a product or listing issue, divided by total orders. The definition is narrower than it first sounds. A buyer who returns a blender because they changed their mind has not reported a product issue. A buyer who returns it and selects "defective" or "not as described" has. Late deliveries and carrier problems belong to your shipping metrics, not here.</p>
<p>The arithmetic is simple. If an offer shipped 400 orders in the period and 12 of them came back with a product or listing complaint, the NCX rate is 3%. The dashboard shows the rate next to the order counts behind it, and you should always read the two together. Two complaints on 20 orders is a 10% rate that may mean nothing. Sixty complaints on 2,000 orders is a 3% rate that deserves a root cause.</p>
<h3>CX Health</h3>
<p>CX Health turns the rate into a relative grade. Amazon compares your offer with similar offers, using recent orders and customer feedback, and assigns one of five ratings. Because the comparison is relative, there is no published NCX percentage that guarantees a given rating. A 4% rate can be normal in a category where fit drives returns and poor in a category where almost nothing comes back.</p>
<table>
<thead>
<tr>
<th>CX Health rating</th>
<th>What Amazon says it means</th>
<th>What to do</th>
</tr>
</thead>
<tbody>
<tr>
<td>Excellent</td>
<td>Performing significantly better than similar offers</td>
<td>Leave it alone. Use its comments to learn what buyers praise</td>
</tr>
<tr>
<td>Good</td>
<td>Better than similar offers</td>
<td>Check monthly</td>
</tr>
<tr>
<td>Fair</td>
<td>Comparable to similar offers</td>
<td>Read the comments and look for one repeated complaint you can fix</td>
</tr>
<tr>
<td>Poor</td>
<td>Worse than similar offers</td>
<td>Treat as an open issue this week. Find the top reason and assign an owner</td>
</tr>
<tr>
<td>Very poor</td>
<td>Significantly worse than similar offers</td>
<td>Stop and diagnose before sending more inventory or ad budget to it</td>
</tr>
</tbody>
</table>
<p>Two other states appear. An offer without enough comments shows "Insufficient feedback" instead of a rating, and an offer with no recent sales does not appear at all. That is why a new launch can be missing from the page for its first weeks.</p>
<h2>Where the Feedback Comes From</h2>
<p>Voice of the Customer pulls from more places than most teams expect. Amazon has described the sources as returns, refunds, customer service contacts, buyer-seller messages, seller feedback, A-to-z Guarantee claims and product reviews. Inside an offer's detail view, Amazon breaks the total into root-cause metrics it calls NCX Return Rate and NCX Review Rate, so you can see whether the complaints arrive mostly with returned units or mostly as written reviews.</p>
<p>Three features on the detail view do most of the work:</p>
<ul>
<li><strong>Customer comments.</strong> The free-text a buyer typed when returning the item or contacting customer service. This is the most useful field on the page, because it is in the buyer's own words.</li>
<li><strong>Key Phrases.</strong> Amazon groups recurring wording across comments, customer service sessions, buyer-seller messages, seller feedback and A-to-z claims, so "arrived leaking" shows up as one theme with a count and not as 40 separate lines.</li>
<li><strong>Recommended Actions.</strong> Suggested next steps for offers rated Poor or Very poor. Amazon announced these in its <a href="https://sellercentral.amazon.com/seller-forums/discussions/t/d8cd8b9d-2c81-4aa9-a81c-a42b270d8321">Seller Forums update on Voice of the Customer features</a>, and they range from editing the listing or removing inventory to preparation guidelines and a size chart tool.</li>
</ul>
<h3>Reviews now live here too</h3>
<p>Amazon retired the standalone Customer Reviews dashboard in Seller Central on September 30, 2025 and pointed sellers to Voice of the Customer for ongoing review monitoring. If your team's weekly routine still says "check the Customer Reviews page", it is checking a page that no longer exists. Review monitoring and return-comment monitoring are now the same task in the same place, which is how it should have worked all along. Your <a href="https://www.onlinebrandgrowth.com/blog/amazon-review-strategy">Amazon review strategy</a> and your returns work feed the same number.</p>
<h3>The reasons are self-reported</h3>
<p>Buyers pick a return reason from a menu, and some pick whichever one gets them a free return label. Sellers have complained about this in Amazon's forums for years, and they are right that individual entries are unreliable. The pattern across entries is what you can trust. One "defective" on a ceramic mug is noise. Fourteen comments that mention a chipped handle are a packaging problem.</p>
<h2>What a Poor or Very Poor Rating Costs You</h2>
<p>CX Health is a listing-level signal. It is not the same thing as your <a href="https://www.onlinebrandgrowth.com/blog/amazon-account-health-rating">Account Health Rating</a>, which tracks policy compliance for the whole account. A red rating in Voice of the Customer still has consequences, and they stack.</p>
<ol>
<li><strong>The offer can be taken down.</strong> Amazon's guidance has long warned that offers with persistently bad customer feedback are at risk of being closed until the seller addresses the problem and relists. When that happens, the path back runs through the same dashboard: resolve the issue Amazon flagged, edit the listing or pull the affected inventory, then reactivate. If the page is down and you are unsure why, our <a href="https://www.onlinebrandgrowth.com/blog/amazon-listing-suppression-fix">listing suppression fix guide</a> walks through the diagnosis.</li>
<li><strong>The detail page can pick up a return badge.</strong> Amazon shows a "Frequently returned item" label on products that come back far more often than comparable ones. Voice of the Customer has a "Return badge displayed" column, a warning for ASINs at risk of the badge, three-month and 12-month return rates, and a suggested return rate to get under. Amazon explained the feature in its <a href="https://sellercentral.amazon.com/seller-forums/discussions/t/34d5f5d3-a8af-4b6a-84b9-1988c4eeabec">announcement on tracking and preventing return badges</a>.</li>
<li><strong>Returns get more expensive.</strong> The complaints that raise NCX also raise your <a href="https://www.onlinebrandgrowth.com/blog/amazon-return-rate">Amazon return rate</a>. In most categories, FBA charges a <a href="https://www.onlinebrandgrowth.com/blog/amazon-returns-processing-fee">returns processing fee</a> on returned units above a category threshold, on top of the refund, the lost unit if it cannot be resold, and the outbound fulfillment fee you already paid.</li>
<li><strong>Conversion and ad efficiency fall.</strong> Complaints that reach the review section pull the star rating down, and a lower rating converts fewer sessions at the same cost per click. You pay for the defect twice: once in returns and again in advertising.</li>
</ol>
<p>Run the numbers on one product before deciding how much effort a fix deserves. Put the unit's price, landed cost and fees into the <a href="https://www.onlinebrandgrowth.com/calculator">Amazon profit calculator</a>, then model what happens when 8% of units come back unsellable against 3%. On a thin grocery or supplement margin, that gap is often the whole profit on the SKU.</p>
<h2>A Weekly Routine for Reading the Dashboard</h2>
<p>The page rewards a fixed habit more than occasional deep reviews. This takes about 20 minutes for a catalog of 50 offers.</p>
<ol>
<li><strong>Open Performance, then Voice of the Customer.</strong> If your catalog sells in more than one marketplace, check each one. The same product can be Good in the US and Poor in Canada because of a translation or a different pack size.</li>
<li><strong>Filter to Poor and Very poor.</strong> These are the offers Amazon itself tells you to prioritize. Note the count and compare it with last week's.</li>
<li><strong>Rank them by order volume.</strong> A Poor rating on a product that ships 3,000 orders a month matters more than a Very poor rating on one that ships 15. Work from the top of the revenue list down.</li>
<li><strong>Read every comment on the top three offenders.</strong> Skip the summary and read the raw text. Write down the complaint in one line and count how many comments match it.</li>
<li><strong>Check the return badge column.</strong> Flag any ASIN marked at risk, and record its current return rate next to the suggested rate Amazon shows.</li>
<li><strong>Scan Fair-rated best sellers.</strong> A Fair product with rising complaints is next month's Poor. Catching it here is cheaper.</li>
<li><strong>Log it.</strong> Keep a simple sheet with the date, ASIN, rating, NCX rate, order count and top complaint. Amazon says changes can take several weeks to show in the metrics, depending on order volume, so without your own log you cannot tell whether a fix worked.</li>
<li><strong>Assign each open issue to one person.</strong> Listing errors go to whoever owns the catalog. Damage goes to operations or the packaging supplier. Product defects go to quality or the manufacturer.</li>
</ol>
<h2>How to Fix the Root Cause Behind a High NCX Rate</h2>
<p>Almost every complaint falls into one of a handful of buckets, and each bucket has a different owner. The mistake is treating all of them as listing problems because the listing is the easiest thing to edit.</p>
<table>
<thead>
<tr>
<th>What customers say</th>
<th>Usual cause</th>
<th>Fix</th>
</tr>
</thead>
<tbody>
<tr>
<td>"Not as described", "smaller than expected", "wrong color"</td>
<td>Title, images or variation data set the wrong expectation</td>
<td>Correct the main image and size or count attributes, add a dimension image, state the quantity in the title</td>
</tr>
<tr>
<td>"Arrived damaged", "leaking", "crushed"</td>
<td>Packaging not built for single-unit parcel shipping</td>
<td>Add a seal or inner bag, upgrade the carton, drop-test before the next production run</td>
</tr>
<tr>
<td>"Defective", "stopped working", "missing parts"</td>
<td>Manufacturing defect or a bad lot</td>
<td>Match complaint dates to lot codes, quarantine the lot, raise it with the factory</td>
</tr>
<tr>
<td>"Expired", "old", "tastes off", "melted"</td>
<td>Short-dated stock or heat exposure in storage and transit</td>
<td>Tighten shelf-life at inbound, review date coding, plan around summer heat for meltable goods</td>
</tr>
<tr>
<td>"Used", "opened", "resealed"</td>
<td>Returned units put back into sellable stock, or another seller's units</td>
<td>Check the FBA customer returns report, pull suspect inventory with a removal order, review who else is on the listing</td>
</tr>
<tr>
<td>"Does not fit"</td>
<td>Missing or inaccurate size guidance</td>
<td>Add or correct the size chart and put fit guidance in the bullets and images</td>
</tr>
</tbody>
</table>
<h3>Be careful with one-click fixes</h3>
<p>Amazon increasingly offers suggested listing edits inside the dashboard, some of them machine-generated. Read each one before accepting it. A suggested bullet that promises a benefit your product cannot prove, or a health claim on a supplement, can create a compliance problem that is worse than the complaint it was meant to solve. Treat the suggestions as drafts for your catalog owner to review.</p>
<h3>What the dashboard cannot tell you</h3>
<p>NCX rate is calculated on your own offer, but reviews belong to the ASIN. If unauthorized sellers are shipping old or repackaged units against your listing, their unhappy buyers leave reviews on your product page, and your rating absorbs the damage even though your own offer's NCX looks clean. When the complaints in reviews do not match what your warehouse is shipping, look at the other sellers on the listing. Removing them is a distribution and enforcement job, which is the work our <a href="https://www.onlinebrandgrowth.com/360-brand-protection">360 Brand Protection</a> program handles.</p>
<p>The dashboard also lags. A fix made today changes the units that ship next week, which are returned or reviewed weeks after that. Expect one to two months before a packaging or listing change shows clearly in the rating on a steady seller, and longer on a slow one. Low-volume offers swing widely on a few orders, so judge them on the comments and not on the percentage.</p>
<h2>Frequently asked questions</h2>
<h3>What is Voice of the Customer on Amazon?</h3>
<p>Voice of the Customer is a Seller Central dashboard under the Performance menu that shows customer-reported product and listing problems for each of your offers. It reports an NCX rate and a CX Health rating and lets you read the customer comments behind them.</p>
<h3>What is a good NCX rate on Amazon?</h3>
<p>Amazon does not publish a target NCX rate, because CX Health compares each offer with similar offers. Aim for a CX Health rating of Good or Excellent and investigate anything rated Poor or Very poor.</p>
<h3>How is NCX rate calculated?</h3>
<p>NCX rate is the number of orders where a customer reported a product or listing issue, divided by total orders. The reports come from returns, refunds, customer service contacts, buyer-seller messages, seller feedback, A-to-z Guarantee claims and product reviews.</p>
<h3>Can Amazon remove a listing for poor CX Health?</h3>
<p>Yes. Amazon can close an offer with persistently bad customer feedback until the seller resolves the flagged issue and relists it. CX Health is a listing-level measure and is separate from the Account Health Rating.</p>
<h3>How long does it take for CX Health to improve after a fix?</h3>
<p>Amazon says changes can take several weeks to appear, depending on order volume. Fast-selling products recover sooner because new orders without complaints accumulate faster.</p>
<h2>Get a Second Set of Eyes on Your Customer Feedback</h2>
<p>Amazon Voice of the Customer tells you what buyers are complaining about. Deciding which complaints are costing real money, and who has to fix them, is operating work. Online Brand Growth is a founder-led fractional Amazon operator based in Charlotte, NC, co-founded by Jon Klein and Dan Balda. Our free OBG360™ Amazon Channel Audit of your Seller Central account reviews CX Health, return rates and reviews alongside your listings, advertising, inventory and account health, followed by a free strategy call to go through what we found. <a href="https://app.iclosed.io/e/obg/audit-discovery-call">Book a free discovery call</a> to get the audit started.</p>
`,
}

export default post
