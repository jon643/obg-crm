import type { BlogPost } from '@/lib/blog'

// Auto-generated from Outrank webhook (article id: 3a442440-4767-4305-81cb-96cb8e60d0a4).
// Do not hand-edit; re-publish in Outrank to update.

const post: BlogPost = {
  title: `MAP Policy Enforcement on Amazon: A Practical Playbook`,
  description: `Learn how MAP policy enforcement works on Amazon: classify violations, build evidence, use Brand Registry correctly and escalate repeat sellers.`,
  publishDate: '2026-12-01',
  htmlContent: `<p>A dealer forwards you a screenshot on a Monday morning. Your hero SKU is live on Amazon well under the minimum every signed dealer agreed to, sold by a storefront you don&#39;t recognize, and the price has already pulled two of your better partners into a matching discount. You have three tabs open: the dealer agreement, Brand Registry, and a Report a Violation form.</p>
<p>Stop before you submit anything. Three separate systems govern that listing, and only one of them belongs to you. Your dealer agreement is a private contract that binds the sellers who signed it. Amazon&#39;s Marketplace Fair Pricing Policy is Amazon&#39;s own standard, written to protect shoppers rather than your margin. Intellectual property law covers marks, copy, patents and counterfeit goods. Pick the wrong system and the case fails for reasons that have nothing to do with how right you are.</p>
<p>I treat violation classification as the first decision in every case, because it takes about ninety seconds and it determines the evidence, the recipient and the remedy. Get it wrong and you spend six weeks learning that Amazon won&#39;t enforce your pricing.</p>
<h2>Which Violation You Have and the Right Remedy</h2>
<p>Sort the listing before you touch a form. Each row is a different case with a different owner. Mixing them is the usual reason a case stalls.</p>
<table>
<thead>
<tr>
<th>Violation</th>
<th>What It Looks Like</th>
<th>Evidence to Capture</th>
<th>Remedy</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Authorized reseller below MAP</strong></td>
<td>Advertised price under the dealer agreement minimum</td>
<td>URL, seller ID, timestamp, displayed price, screenshot</td>
<td>Written MAP notice, then graduated penalties under the agreement</td>
</tr>
<tr>
<td><strong>Unauthorized seller, genuine goods</strong></td>
<td>Below-MAP offer from a seller with no dealer agreement</td>
<td>Same evidence plus invoice or channel trace</td>
<td>Trace the supply channel and claim against the distributor who signed; do not file an IP report</td>
</tr>
<tr>
<td><strong>Counterfeit or misrepresented product</strong></td>
<td>Fake, altered or mislabeled goods</td>
<td>Test purchase, product photos, lot or serial details</td>
<td>Report a Violation or a Brand Registry IP complaint</td>
</tr>
<tr>
<td><strong>Price above RRP plus shipping</strong></td>
<td>Offer breaches Amazon&#39;s Marketplace Fair Pricing Policy</td>
<td>Item price, shipping, reference price, timestamp</td>
<td>Amazon action such as removing the Featured Offer or the offer</td>
</tr>
<tr>
<td><strong>Coupon or strike-through on a MAP item</strong></td>
<td>Advertised price after a promotion falls below MAP</td>
<td>Promo mechanics, displayed price, page snapshot</td>
<td>MAP notice if the advertised price breaches; checkout price alone is not covered</td>
</tr>
</tbody></table>
<p>The top row is a contract question. The seller signed the dealer agreement, the agreement names the consequence, and you apply it: a written MAP notice, then the graduated penalties already written into that contract.</p>
<p>Row two wears a price problem&#39;s clothes and is a distribution problem. An unauthorized seller of genuine goods never agreed to your policy, so a MAP notice lands as a letter from a stranger with no authority behind it. There is no contract to claim against that storefront. Follow the invoice or the channel trace to the distributor who did sign, and put the claim on that party. An IP complaint on this row backfires. The goods are genuine, so Brand Registry is the wrong remedy, and you have spent the complaint on a product that is not counterfeit.</p>
<p>The third row is the IP case. A fake, altered, or mislabeled product is a different claim with a different burden of proof. Test-buy it, photograph it, and record lot or serial details, then use Report a Violation or a Brand Registry IP complaint. That path can move fast because the product itself is the violation.</p>
<p>Row four is Amazon&#39;s rule, not yours. Under <a href="https://sellercentral.amazon.com.au/help/hub/reference/external/G5TUVJKZHUVMN77V">Amazon&#39;s Marketplace Fair Pricing Policy</a>, sellers set their own prices while Amazon monitors marketplace prices including shipping costs, and can remove the Featured Offer, remove the offer, suspend the shipping option, or suspend or terminate selling privileges in serious or repeated cases. That standard can bite an offer that never touched your floor, including a price above RRP once shipping is added.</p>
<p>Row five trips up careful brands. A coupon or strike-through that drops the advertised price below MAP is a breach even when the base price complies. Build the notice on the price the page showed. The checkout price alone is not what the advertising restriction covers.</p>
<blockquote>
<p><strong>The rule I&#39;d apply today:</strong> classify the violation before you open any case. Contract, platform pricing, or IP, in that order, every time.</p>
</blockquote>
<p>A <a href="https://dl.acm.org/doi/10.1287/mksc.2015.0933">2016 Marketing Science study of MAP enforcement</a> looked at hundreds of products sold through hundreds of retailers and found authorized retailers were more likely to comply with MAP policies, while unauthorized partners were more likely to advertise below the manufacturer&#39;s permitted price. Monitor only your approved accounts and you are watching the sellers who mostly hold the line, while the unauthorized offers that drag the price down stay off the list.</p>
<h2>How to Build an Evidence File That Holds Up</h2>
<p>A notice is only as strong as the record behind it. Your dealer&#39;s counsel and Amazon&#39;s review team ask the same question: what did the page say, and when did it say it? Build the file to answer that before the seller edits the listing.</p>
<p><img src="https://cdnimg.co/13b9acdf-56f8-4f76-98b5-6695e45942c4/64c0558f-d4ea-4a31-8e12-2a7924b71fe2/map-policy-enforcement-evidence-collection.jpg" alt="A three-step infographic showing how to collect documentation to build a robust evidence file for policy enforcement."></p>
<p>The distinction that trips people up is advertised price versus transaction price. <a href="https://www.ftc.gov/system/files/documents/public_events/945353/asker_bar-isaac.pdf">FTC competition materials on MAP</a> describe policies where a price displayed on an internet site is an advertised price that must meet MAP, while the price attached to a completed online order counts as the selling price and isn&#39;t necessarily covered by the advertising restriction. Build the file around what a shopper sees, not what a shopper pays.</p>
<ol>
<li><strong>Capture the page as the customer sees it.</strong> URL, ASIN or SKU, seller display name, seller ID, timestamp. The missing timestamp is the most common defect in a first notice, and it lets the seller argue the price was a one-day promotion.</li>
<li><strong>Record the full displayed price.</strong> Item price, shipping, coupons, strike-through pricing and any sponsored placement. A Buy Box price on its own misses the ad and the search-result offer causing the damage.</li>
<li><strong>Save the page, not just a picture.</strong> A screenshot plus an HTML snapshot of the detail page and the search results page survives an edit. If a file might reach counsel or a platform team, the <a href="https://www.rnc.co.il/digital-evidence-preservation-playbook-2026/">browse steps for authenticating shared files</a> from RNC Group cover hash-backed copies and chain of custody, the part most brands skip.</li>
<li><strong>Log condition and fulfillment.</strong> New or used, FBA or merchant-fulfilled. A used offer at a lower price is a different case from a new FBA offer, and reviewers notice when the file blurs them.</li>
<li><strong>Run a test purchase when price is the question.</strong> If checkout differs sharply from the ad, the transaction number alone doesn&#39;t prove a breach, but it does tell you whether you&#39;re looking at a display issue or a genuine discount. A <a href="https://www.onlinebrandgrowth.com/blog/amazon-test-buy-for-unauthorized-sellers/">test buy for unauthorized sellers</a> also confirms what&#39;s in the box.</li>
<li><strong>Quote the exact MAP figure and its effective date from the signed agreement.</strong> The notice has to cite the number that was in force on the date of the sighting, not the number you raised last quarter.</li>
<li><strong>Keep one case file per seller with a dated log.</strong> Each sighting, each notice, each reply. Cases that staple price evidence to counterfeit evidence lose clarity and give the seller an argument.</li>
</ol>
<p>Separate the folders. A MAP breach, an unapproved seller and a counterfeit listing each need their own record, because the moment a reviewer has to guess which one you&#39;re alleging, you&#39;ve handed them a reason to close the case.</p>
<h2>Monitoring Sellers Beyond the Buy Box</h2>
<p>The Buy Box is the least reliable place to catch a violation. A seller who knows the rules can hold a compliant Buy Box price while running a sponsored placement, a search-result offer or a coupon well under your floor. Nothing on the detail page changes, and your weekly screenshot review stays green.</p>
<p><img src="https://cdnimg.co/13b9acdf-56f8-4f76-98b5-6695e45942c4/05246ea3-d06e-40ed-9d21-0127c33c2fd5/map-policy-enforcement-headphone-comparison.jpg" alt="A laptop and monitor showing an Amazon product page and a search result page for noise cancelling headphones."></p>
<p>What replaces the screenshot habit is a normalized seller-and-offer database, one row per seller per offer, not one row per incident. Fields worth keeping: seller account, storefront name, offer condition, fulfillment method, price history, ASIN relationship, authorization status, inventory location where you have it, and recurrence across marketplaces. The sales rank checker at /amazon-sales-rank-checker helps you spot the ASINs where offer count is climbing, which is often the first sign a diverted lot found a new home.</p>
<p>Four signals should push a seller up the queue:</p>
<ul>
<li><strong>Repeated under-MAP advertising</strong> across multiple sightings, even small ones.</li>
<li><strong>Catalog variation abuse</strong>, where a seller attaches to a child ASIN with different specs to dodge price comparisons.</li>
<li><strong>Counterfeit indicators</strong>, such as generic packaging photos, odd lot codes or prices below your landed cost.</li>
<li><strong>Sudden offer expansion</strong> across several high-volume ASINs in a short window, which usually means a bulk lot moved.</li>
</ul>
<p>A short walkthrough of reading offer data across a catalog, including the placements that hide a low price:</p>
<iframe width="100%" style="aspect-ratio: 16 / 9;" src="https://www.youtube.com/embed/sGlMuQ10Tec" frameborder="0" allow="autoplay; encrypted-media" allowfullscreen></iframe>

<p>Amazon&#39;s own systems run on the same discipline. Amazon reports that its protections continuously scan listings using brand-provided data, and Brand Registry lets rights owners identify, report and track suspected infringements through a submission history, which is why the 2023 brand protection report notes that Amazon identified, seized and disposed of <strong>more than 7 million counterfeit products worldwide</strong> in that year (<a href="https://trustworthyshopping.aboutamazon.com/en-uk/amazon-brand-protection-report">Amazon Brand Protection Report</a>). Your database should mirror that record-keeping so your version of events matches theirs.</p>
<table>
<thead>
<tr>
<th>Cadence</th>
<th>Scope</th>
<th>What to Check</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Daily</strong></td>
<td>Top 10 to 20 ASINs</td>
<td>Price pulls across Buy Box, sponsored, search and coupon offers</td>
</tr>
<tr>
<td><strong>Weekly</strong></td>
<td>New sellers on tracked ASINs</td>
<td>Authorization tag, offer condition and fulfillment method</td>
</tr>
<tr>
<td><strong>Monthly</strong></td>
<td>Full seller list</td>
<td>Authorization audit against the current dealer list</td>
</tr>
</tbody></table>
<p>A cadence like the one in this guide to <a href="https://www.onlinebrandgrowth.com/blog/minimum-advertised-price-monitoring/">minimum advertised price monitoring</a> beats any ad hoc check, because violations cluster around change events: a new lot, a seasonal reset, a competitor&#39;s price cut.</p>
<p>Build the sheet for your ten highest-volume ASINs this week and tag every seller as authorized, unauthorized or unknown. The unknowns are your real exposure.</p>
<h2>Routing Evidence to Amazon&#39;s Right Reporting Channel</h2>
<p>The channel depends on what the listing is, and eager brands do lasting damage. Report a Violation, opened from Brand Registry, exists for actual IP misuse, counterfeit goods or misleading brand representation. Brand Registry trademark and copyright tools handle infringement of your marks and creative. Neither is a pricing hotline.</p>
<p><img src="https://cdnimg.co/13b9acdf-56f8-4f76-98b5-6695e45942c4/a4f99764-6dbb-4537-8b10-2fb65199687d/map-policy-enforcement-amazon-reporting.jpg" alt="A diagram explaining how to route evidence of unauthorized sellers versus counterfeit goods to Amazon reporting channels."></p>
<p>Amazon spells the boundary out. Its Intellectual Property Policy treats a genuine-product distribution dispute differently from an infringement claim, and an unauthorized seller offering genuine goods isn&#39;t automatically removable just because you didn&#39;t authorize that seller. Exclusive or selective distribution agreements must be disclosed for review, and enforcement of those agreements is generally a matter between you and the reseller (<a href="https://sellercentral.amazon.com/gp/help/external/201361070">Amazon Intellectual Property Policy</a>).</p>
<h3>The fifteen percent case</h3>
<p>Say a reseller lists your product, genuine and sealed, at <strong>15 percent under MAP</strong>. You file an IP complaint. It gets rejected, because no trademark is infringed and no counterfeit is alleged. Each rejection weakens the next complaint on that ASIN and tells the reseller you&#39;re swinging at the wrong target.</p>
<p>The correct route is a MAP notice under the dealer agreement, with the evidence file from the previous section attached, a correction deadline, and a named consequence if the price stays down. If the seller has no agreement, the case is a channel-tracing job: find the invoice trail, cut the supply, or pursue the contract claim directly.</p>
<blockquote>
<p><strong>Filing discipline:</strong> submit only documented, legitimate claims through standard processes, never through automated mass filing, and keep MAP notices and IP complaints in separate workflows with separate owners.</p>
</blockquote>
<p>That principle governs everything we file on Amazon, including reimbursement claims: legitimate, well-documented submissions through standard processes, never automated mass-filing. Mass filings get throttled, and throttled accounts lose the fast lane when a real counterfeit case lands.</p>
<p>One structural point decides most of these cases before the evidence does. A report should come from an authorized rights owner or agent, not from an individual with an active selling account who would gain from removing a competing listing. Amazon treats that as a conflict, and it&#39;s right to.</p>
<h2>Escalating Against Repeat Violators</h2>
<p>Escalation only works if the ladder was built before the first violation. Publish the stages in the dealer agreement, apply them identically to every dealer, and the sequence becomes boring in the best way.</p>
<p><img src="https://cdnimg.co/13b9acdf-56f8-4f76-98b5-6695e45942c4/13e21d79-155a-4fae-a5d7-55c00412e7f4/map-policy-enforcement-escalation-funnel.jpg" alt="A four-stage funnel chart illustrating the policy escalation process for repeat violators in business agreements."></p>
<table>
<thead>
<tr>
<th>Stage</th>
<th>Trigger</th>
<th>Action</th>
</tr>
</thead>
<tbody><tr>
<td><strong>1. Written notice</strong></td>
<td>First documented below-MAP advertisement</td>
<td>Send the evidence and require correction within the period set in the agreement</td>
</tr>
<tr>
<td><strong>2. Suspended cooperative benefits</strong></td>
<td>Violation repeats after notice</td>
<td>Pause co-op funds or allocation until correction is verified</td>
</tr>
<tr>
<td><strong>3. Termination</strong></td>
<td>Repeated violation after suspension</td>
<td>End the dealer relationship under the contract, after counsel review</td>
</tr>
<tr>
<td><strong>Legal review</strong></td>
<td>Any concern about coordinated pricing or resale price control</td>
<td>Stop enforcement steps and route the case to counsel before acting</td>
</tr>
</tbody></table>
<h3>Three sightings in sixty days</h3>
<p>Say one dealer posts three below-MAP prices inside sixty days. The first sighting gets a written notice with the timestamped evidence attached and the correction deadline your agreement specifies. If the dealer corrects and holds for a quarter, the file closes.</p>
<p>A second sighting after that deadline pauses co-op funds, and the dealer is told in writing which stage they&#39;re on and what triggers the next one. No surprises, no phone call hinting at consequences. A third sighting moves to termination, and termination goes to counsel before it goes to the dealer, because ending a relationship over price is the step most likely to be characterized as resale price maintenance if the paper trail is thin.</p>
<p>Monitoring has to be current for any of this to hold. Tightening our monitoring and control systems is how we&#39;ve limited repeated interference from the same unauthorized resellers, and the same logic applies inside your own dealer base: a ladder run on a stale screenshot is a ladder that gets argued down.</p>
<p>The legal rails matter. Amazon&#39;s Seller Code of Conduct prohibits conduct that violates price-fixing laws, and while a manufacturer may set a contractual minimum advertised price for its own dealer network, it should not use Amazon enforcement tools to manufacture an agreement among independent sellers or submit reports that improperly benefit an active selling account (<a href="https://sellercentral.amazon.com/help/hub/reference/external/GZC5JBLEGC8PPZWD?locale=en-US">Amazon Seller Code of Conduct</a>). Route enforcement through a documented, authorized rights owner or agent, and keep the policy, the dealer agreement, the violation evidence and the correspondence for every action.</p>
<p>If the authorized side of your channel needs rebuilding so this ladder has something to protect, the structure in this <a href="https://www.onlinebrandgrowth.com/blog/amazon-authorized-reseller-program-for-brands/">Amazon authorized reseller program for brands</a> is the starting point.</p>
<h2>Testing Whether Enforcement Protects Profit</h2>
<p>Compliance isn&#39;t the goal. Contribution margin is. Removing a seller can lift the advertised price while cutting offer depth, in-stock rate and delivery speed, and that combination sometimes costs more than the discount did. I&#39;d rather see a brand tolerate a compliant-by-availability offer than win a price war against its own customer experience.</p>
<p>Enforcement decisions deserve the same measurement discipline as a PPC campaign, and that means a baseline taken before the notice goes out, not after.</p>
<h3>What to measure on every affected ASIN</h3>
<ul>
<li><strong>Buy Box share</strong>, tracked daily so a removal that hands the Buy Box to a worse offer shows up fast.</li>
<li><strong>Conversion rate</strong>, because a price increase without a conversion change usually means you had pricing room.</li>
<li><strong>In-stock rate and delivery speed</strong>, the two metrics most likely to fall when an offer disappears.</li>
<li><strong>Advertising efficiency</strong>, since a higher price often improves ad profitability before it hurts organic rank.</li>
<li><strong>Refund and authenticity complaints</strong>, which separate a bad offer from a merely cheap one.</li>
<li><strong>Share of sales from unauthorized offers</strong>, so you know how much of the business you&#39;re about to remove.</li>
<li><strong>Price elasticity on the affected ASIN</strong>, which is the number that tells you whether the discount was buying volume or just giving away margin.</li>
</ul>
<p>Set a comparison window at thirty days and again at sixty, and keep two or three control ASINs that saw no enforcement action. Without controls, a fourth-quarter lift looks like a victory when it was seasonality.</p>
<h3>Decision rules I&#39;d apply</h3>
<p>Remove immediately when the offer is counterfeit or materially misleading, because the customer harm is real and the IP route is appropriate. Monitor without action when the offer is authentic, in stock, fast and pulling shoppers who would otherwise buy nothing from the category. Escalate when a discount is cannibalizing your own margin rather than expanding the market.</p>
<p>Run the scenario through the Amazon profit calculator before you act, and check the FBA storage fee calculator if the offer you&#39;re about to remove is holding inventory that becomes stranded. Both tools turn a pricing argument into a margin number, which is the only kind of argument that survives a quarterly review.</p>
<h2>Adapting MAP Rules for US, EU and UK Marketplaces</h2>
<p>A policy drafted for the US can&#39;t be copied into every market and applied with the same workflow. In the US, federal law generally evaluates vertical price restraints under a rule of reason after Leegin, while state laws can be stricter, which is why the policy has to read as a unilateral, documented choice applied evenly to every dealer. Negotiate a price with one retailer, coordinate with competitors, or run a shared enforcement scheme, and the program starts to look like resale price maintenance.</p>
<p>The history is not subtle. In the compact-disc litigation of the late 1990s and early 2000s, the Federal Trade Commission alleged that music distributors used increasingly restrictive MAP programs to influence retailers&#39; advertised prices, and historical analyses report that consumers paid about <strong>$2 more per CD</strong>, an estimated <strong>$480 million</strong> in additional costs during 1996 to 1999, ending in a 2003 federal-court settlement (<a href="https://www.nber.org/system/files/working_papers/w22771/w22771.pdf">NBER working paper on MAP and antitrust</a>). The same paper explains that MAP can have legitimate commercial rationales, such as supporting retailer services, and can also facilitate collusion depending on market structure.</p>
<p>What I&#39;d do, market by market:</p>
<ol>
<li><strong>Split the dealer agreement into country versions</strong> and have local counsel draft the price clause for each one.</li>
<li><strong>Check the framing</strong> so the term reads as an advertising requirement with clear scope, not a floor on the transaction price.</li>
<li><strong>Record the decision trail</strong> for each enforcement action: who decided, what evidence, which written rule.</li>
<li><strong>Get counsel sign-off</strong> before any takedown or account action against a cross-border seller.</li>
<li><strong>Log the marketplace domain</strong> for every sighting, Amazon.com, Amazon.co.uk or Amazon.de, so cases from different countries never merge into one file.</li>
</ol>
<p>The EU and UK treat fixed or minimum resale prices far more strictly than the US treats advertising restrictions. A clause that&#39;s defensible in Ohio may be unlawful in Germany, and the enforcement workflow that follows it inherits the same problem.</p>
<h2>Your 90-Day Enforcement Rollout</h2>
<p>A rollout fails when every task lands in week one. Sequencing matters here because each phase feeds the next: you cannot measure enforcement until you have baselines, and you cannot set baselines until you know which sellers are unauthorized.</p>
<p><strong>Weeks 1 and 2.</strong> Run the violation table against your top 20 ASINs, then build the seller-and-offer database and tag every seller as authorized, unauthorized or unknown. Most brands find at least three unknowns in the first pass, and those unknowns are where the classification work pays off. A genuine-goods reseller is a contract or distribution problem, and filing an IP complaint against one tends to backfire because the seller can prove authenticity. Save IP reporting for counterfeit and infringing listings.</p>
<p><strong>Weeks 3 to 6.</strong> Write the escalation ladder into your dealer agreements, have counsel review each market version, and assign one owner to MAP notices and a different owner to IP reporting. Two owners, two inboxes, no crossover. The separation keeps a sloppy IP filing from contaminating a clean contract case, and it gives you one accountable person when a violator escalates rather than complies.</p>
<p><strong>Weeks 7 and 8.</strong> Log baseline metrics for every ASIN you intend to act on, so the first enforcement decision can be measured rather than remembered.</p>
<p><strong>Weeks 9 and 10.</strong> Run the thirty-day profit review: Buy Box share, in-stock rate, conversion and the share of sales from unauthorized offers against your control ASINs. Control ASINs are the tell. If the enforced listings improve while untouched similar listings stay flat, the enforcement caused it.</p>
<p><strong>Weeks 11 to 13.</strong> Run the sixty-day review, keep the actions that improved contribution margin, and reverse any that cut availability without a margin gain. Pulling an offer that was carrying your volume is a real outcome, and the review exists to catch it. Enforcement that doesn&#39;t survive this test shouldn&#39;t continue.</p>
<p>Online Brand Growth runs MAP policy enforcement and unauthorized seller removal for brands that would rather sell than police listings, and the free Unauthorized Seller Playbook walks through the exact moves used to identify, document and remove violators from your listings. <a href="https://app.iclosed.io/e/obg/audit-discovery-call" target="_blank" rel="noopener noreferrer">Book a free strategy call</a> to review your current violations and channel setup.</p>
<hr>
<p>Online Brand Growth runs MAP policy enforcement and unauthorized seller removal for brands that would rather sell than police listings. The work separates contract breaches from IP claims, builds evidence files that hold up with your dealers and with Amazon, and measures every action against contribution margin instead of a compliance score. To see what the violation table looks like applied to your own catalog, visit <a href="https://onlinebrandgrowth.com">Online Brand Growth</a> and book a free strategy call.</p>
`,
}

export default post
