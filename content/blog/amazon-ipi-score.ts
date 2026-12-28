import type { BlogPost } from '@/lib/blog'

// Written by the Claude OBG blog task.

const post: BlogPost = {
  title: `Amazon IPI Score: What It Measures and How to Raise It`,
  description: `Your Amazon IPI score rates FBA inventory health from 0 to 1,000 and feeds your capacity limits. See the four drivers behind it and how to raise it.`,
  publishDate: '2026-12-20',
  htmlContent: `<p>Your Amazon IPI score is a number from 0 to 1,000 that rates how efficiently your account uses FBA storage, and Amazon uses it as one input when it sets your monthly capacity limits. IPI stands for Inventory Performance Index. Four things move it: how much excess stock you hold, how fast inventory sells through, how much of it is stranded without a live offer, and how often your replenishable products are in stock. A higher score supports more room at Amazon. A low one can leave you with too little space at the moment you need to ship a seasonal build.</p>
<p>Most brands only look at the score after a shipment gets blocked in Send to Amazon. By then the cause is three months old: a purchase order sized to a supplier minimum, a flavor that never found its buyer, 400 units sitting behind a suppressed listing. The score is a lagging summary of those decisions, so fixing it starts with knowing which of the four inputs is doing the damage.</p>
<h2>What the Amazon IPI Score Measures</h2>
<p>Amazon describes the Inventory Performance Index as a measure of how well you balance what you sell against what you keep on hand, avoid excess and aged stock, fix listing problems and keep popular items available. Amazon's own <a href="https://sell.amazon.com/blog/fba-inventory">guide to the FBA Inventory tool</a> lays out those inputs. The scale runs from 0 to 1,000 and higher is better. Amazon does not publish the formula or the weight of each input, so anyone quoting exact point values per metric is guessing.</p>
<p>Not every account has a score. You need a Professional selling plan, an active account with recent sales activity and inventory in an Amazon fulfillment center. New accounts and low-activity accounts do not get one yet. Neither do sellers who use FBA only for Multi-Channel Fulfillment and do not sell in the Amazon store.</p>
<p>Amazon has described the index as a rolling measure, refreshed weekly, that draws on roughly the last three months of sales and inventory data. That window explains why the score responds slowly. Clearing 2,000 dead units this week helps, but the weeks they sat there stay in the calculation until they roll off.</p>
<h2>The Four Drivers Behind the Score</h2>
<p>The FBA Inventory page tracks four metrics next to the score. Read them as the diagnosis, and the IPI number as the symptom.</p>
<table>
<thead>
<tr>
<th>Driver</th>
<th>What Amazon measures</th>
<th>What usually causes a bad reading</th>
<th>Where you fix it</th>
</tr>
</thead>
<tbody>
<tr>
<td>Excess inventory percentage</td>
<td>The share of your FBA units Amazon considers excess, meaning more than about 90 days of supply against forecast demand</td>
<td>Large shipments sized to supplier minimums, seasonal leftovers, slow variations</td>
<td>FBA Inventory page: price cuts, Outlet deals, removal or liquidation</td>
</tr>
<tr>
<td>FBA sell-through rate</td>
<td>Units sold and shipped in the past 90 days, divided by the average sellable units on hand over the same period</td>
<td>Too many weeks of cover across the catalog</td>
<td>Replenishment plan: smaller, more frequent shipments</td>
</tr>
<tr>
<td>Stranded inventory percentage</td>
<td>Sellable units in a fulfillment center with no active offer attached</td>
<td>Suppressed, closed or deleted listings, pricing errors, compliance holds</td>
<td>Fix stranded inventory view</td>
</tr>
<tr>
<td>FBA in-stock rate</td>
<td>How consistently your replenishable products were in stock recently, weighted toward faster sellers</td>
<td>Stockouts on top products, late inbound shipments</td>
<td>Restock Inventory page and your forecast</td>
</tr>
</tbody>
</table>
<h3>Excess inventory</h3>
<p>Amazon flags units as excess when it estimates that holding them costs more than acting on them, and the practical trigger is supply beyond about 90 days of forecast demand. The forecast is Amazon's, not yours. If you plan a promotion that Amazon's model knows nothing about, the page will still call the stock excess until the sales show up.</p>
<p>Excess stock is also what you pay storage penalties on. Units that pass 181 days start to carry the <a href="https://www.onlinebrandgrowth.com/blog/amazon-aged-inventory-surcharge">aged inventory surcharge</a>, and Amazon has announced that from February 1, 2027 that cost moves into a single monthly storage fee priced by inventory age. The same units that drag your score down are the ones that get more expensive every month they stay.</p>
<h3>Sell-through rate</h3>
<p>Sell-through is the easiest driver to reason about, because it converts directly into days of cover. Divide 90 by the rate and you get the average days of supply you carried over the period. A product that shipped 1,800 units in 90 days against an average of 1,200 units on hand has a sell-through of 1.5, which means you were holding about 60 days of stock on average.</p>
<table>
<thead>
<tr>
<th>90-day sell-through rate</th>
<th>Average days of cover it implies</th>
<th>What it tells you</th>
</tr>
</thead>
<tbody>
<tr>
<td>0.5</td>
<td>180 days</td>
<td>Six months of stock on the shelf. Aged inventory charges are close or already billing.</td>
</tr>
<tr>
<td>1.0</td>
<td>90 days</td>
<td>Right at the line where Amazon starts calling stock excess.</td>
</tr>
<tr>
<td>2.0</td>
<td>45 days</td>
<td>A workable position for most replenishable products.</td>
</tr>
<tr>
<td>3.0</td>
<td>30 days</td>
<td>Lean. Good for the score, but one late shipment from a stockout.</td>
</tr>
<tr>
<td>4.5</td>
<td>20 days</td>
<td>Too thin. Expect stockouts and low-inventory-level fees.</td>
</tr>
</tbody>
</table>
<p>The arithmetic in that table is exact. The judgment calls in the last column are ours, based on running FBA accounts, and Amazon's page will show its own color band for whether your rate is in a good range.</p>
<h3>Stranded inventory</h3>
<p>Stranded units sit in a fulfillment center, take up capacity, pay storage and cannot be bought. They hurt the score twice: directly through the stranded percentage, and indirectly because they count as inventory on hand while producing no sales. The causes are almost always catalog problems, which is why our guide to <a href="https://www.onlinebrandgrowth.com/blog/amazon-stranded-inventory">Amazon stranded inventory</a> treats it as a listing issue first and an inventory issue second.</p>
<h3>In-stock rate</h3>
<p>This is the one driver that pushes against the other three. Cutting inventory improves excess and sell-through, then a stockout on your top product pulls the in-stock rate down. Amazon weights the metric toward products that sell faster, so being out of your best seller for a week costs more than being out of a slow variation for a month. Products you do not plan to restock can be marked as not replenishable on the Restock Inventory page, which takes them out of the in-stock calculation.</p>
<h2>What IPI Score You Need and How It Affects Capacity Limits</h2>
<p>Amazon has moved the US threshold several times. It started at 350 when storage limits tied to IPI were introduced in 2018, and it has been raised and lowered since. For the last few years, 400 has been the figure sellers plan against. Your own dashboard shows the threshold that applies to your account, and that is the number to trust over any blog post, including this one.</p>
<p>What the threshold does has also changed. Under the old system, falling below it at set checkpoints triggered a storage cap for the following quarter. Since 2023, FBA capacity limits are set every month in cubic feet for each storage type, and IPI is one of several inputs alongside Amazon's sales forecast for your products, your shipment lead times and how much room the network has. Amazon's position is that Professional sellers with consistently higher scores receive higher limits, adjusted for sales volume and available capacity.</p>
<p>Two practical consequences follow from that.</p>
<ul>
<li><strong>Clearing the threshold is not the goal.</strong> A score of 410 does not buy the same room as a score of 600. Accounts that sit just above the line tend to feel capacity pressure first when Amazon tightens space before the fourth quarter.</li>
<li><strong>A good score does not guarantee space.</strong> Limits also reflect Amazon's forecast and network capacity, so a healthy account can still be short on cubic feet for a launch. That case is covered in our guide to <a href="https://www.onlinebrandgrowth.com/blog/amazon-fba-capacity-limits-explained">FBA capacity limits</a>, including how Capacity Manager requests work.</li>
</ul>
<p>As a working target, we like to see accounts hold 500 or better through the year. That is an operating rule of thumb and not an Amazon requirement. It leaves enough margin that one bad purchase order does not put the account near the line.</p>
<h2>Where to Find Your IPI Score in Seller Central</h2>
<p>The score and its inputs live in three places.</p>
<ul>
<li><strong>FBA Dashboard.</strong> Under the Inventory menu. It shows the current score, the trend and the Capacity Monitor with this month's limit and usage by storage type.</li>
<li><strong>FBA Inventory page.</strong> Also under Inventory. This is the page that replaced Manage Inventory Health. It shows sell-through, excess units, inventory age and Amazon's recommended action for each SKU.</li>
<li><strong>Fix stranded inventory.</strong> The view that lists every stranded unit with the reason and the available fix.</li>
</ul>
<p>Check the dashboard weekly. The score moves slowly, so the number itself rarely surprises you. The four percentages underneath it will tell you a month in advance which direction it is heading.</p>
<h2>How to Raise Your Amazon IPI Score</h2>
<p>Work in this order. The early steps are fast and cost nothing, and the later ones involve margin decisions that are easier to make once the cheap fixes are done.</p>
<ol>
<li><strong>Clear stranded inventory first.</strong> Open the Fix stranded inventory view and work every line. Most are resolved by relisting, correcting a price error or fixing a suppressed listing. This is the quickest gain available because the units are already at Amazon and only need a live offer.</li>
<li><strong>Sort the FBA Inventory page by excess units.</strong> Export it and add your landed cost. Rank SKUs by the cash tied up in excess, not by unit count, so you work on the ten lines that matter instead of 200 that do not.</li>
<li><strong>Decide sell, discount or remove for each excess SKU.</strong> If the product is profitable at a lower price, run a price cut, a coupon or an Outlet deal and give it two to three weeks. If it will not sell within 180 days of receipt at any price you can live with, create a removal order or send it to FBA Liquidations. Our <a href="https://www.onlinebrandgrowth.com/tools/storage-fee-calculator">storage fee calculator</a> shows what waiting costs per month, which usually settles the argument.</li>
<li><strong>Resize the next shipments.</strong> Removals fix the past. The score only stays up if incoming shipments are smaller. Target 30 to 60 days of cover at Amazon for steady products and hold the rest of each purchase order in your own warehouse, a 3PL or Amazon Warehousing and Distribution.</li>
<li><strong>Protect in-stock on your top sellers.</strong> List the products that make up 80% of revenue and set a reorder point for each one based on real lead time, including Amazon's receiving time. A sound <a href="https://www.onlinebrandgrowth.com/blog/amazon-inventory-forecasting">inventory forecast</a> matters more here than anywhere else in the account.</li>
<li><strong>Mark discontinued products as not replenishable.</strong> On the Restock Inventory page, flag items you are selling down and will not reorder. They stop counting against your in-stock rate once they run out.</li>
<li><strong>Review weekly for 12 weeks.</strong> Because the index looks back about three months, the full effect of a cleanup takes a quarter to show. Track the four driver percentages each week and expect the score to follow them.</li>
</ol>
<h2>Mistakes That Raise the Score and Hurt the Business</h2>
<p>IPI is Amazon's view of whether you use its space well. It is not a measure of profit, and you can improve one while damaging the other.</p>
<h3>Starving the account to improve sell-through</h3>
<p>Cutting cover to 15 days makes sell-through look excellent for a few weeks. Then a container clears customs late, your best seller goes out, organic rank slips and the in-stock rate falls. Thin stock is also expensive in its own right: the <a href="https://www.onlinebrandgrowth.com/blog/amazon-low-inventory-level-fee">low-inventory-level fee</a> applies when a product drops below 28 days of supply.</p>
<h3>Removing stock that was about to sell</h3>
<p>Amazon's excess flag does not know your calendar. A gifting item at 120 days of cover in September may be exactly where it should be. Before you act on an excess recommendation for a seasonal product, check last year's sales curve for the next 90 days.</p>
<h3>Treating every SKU the same</h3>
<p>The score is an account average, weighted by where your units are. One slow product with 5,000 units can outweigh thirty healthy ones. Find it. In variation families, look at each child, because a parent listing can post strong sales while a single size or flavor carries six months of stock.</p>
<h3>Fixing the number once</h3>
<p>A cleanup before peak season followed by the same purchasing habits produces the same score a year later. The durable fix is in how purchase orders are sized and where the overflow is held.</p>
<h2>Frequently asked questions</h2>
<h3>What is a good IPI score on Amazon?</h3>
<p>Amazon scores accounts from 0 to 1,000, and in recent years 400 has been the US threshold below which storage is most at risk. Most operators aim for 500 or higher to keep a margin of safety. The threshold that applies to your account is shown on your FBA Dashboard.</p>
<h3>How is the Amazon IPI score calculated?</h3>
<p>Amazon does not publish the formula. The score is driven by four metrics: excess inventory percentage, FBA sell-through rate, stranded inventory percentage and FBA in-stock rate, measured over roughly the past three months.</p>
<h3>How often does Amazon update the IPI score?</h3>
<p>Amazon has described it as a rolling metric that is updated weekly. Because it looks back about three months, changes you make today show up gradually over the following weeks.</p>
<h3>Does my IPI score affect FBA capacity limits?</h3>
<p>Yes. Amazon sets capacity limits monthly and uses IPI as one input, along with its sales forecast for your products, shipment lead times and network capacity. Amazon states that sellers with consistently higher scores receive higher limits.</p>
<h3>How long does it take to improve an IPI score?</h3>
<p>Fixing stranded inventory can move the score within a few weeks. Changes to excess inventory and sell-through take longer, and a full cleanup usually needs about a quarter to be reflected because of the three-month lookback.</p>
<h2>Find Out What Is Holding Your Score Down</h2>
<p>Your Amazon IPI score comes down to how much you send, how fast it sells and whether the listings behind it are live. Online Brand Growth is a founder-led fractional Amazon operator based in Charlotte, NC, co-founded by Jon Klein and Dan Balda. Our free OBG360™ Amazon Channel Audit of your Seller Central account reviews inventory health, storage fees and replenishment alongside your listings, advertising and account health, followed by a free strategy call to go through what we found. <a href="https://app.iclosed.io/e/obg/audit-discovery-call">Book a free discovery call</a> to get the audit started.</p>
`,
}

export default post
