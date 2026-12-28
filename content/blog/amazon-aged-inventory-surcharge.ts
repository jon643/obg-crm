import type { BlogPost } from '@/lib/blog'

// Written by the Claude OBG blog task.

const post: BlogPost = {
  title: `Amazon Aged Inventory Surcharge: 2026 Rates and 2027 Changes`,
  description: `The Amazon aged inventory surcharge ends February 1, 2027 and moves into an age-based storage fee. See 2026 rates, 2027 rates and how to cut the cost.`,
  publishDate: '2026-12-19',
  htmlContent: `<p>The Amazon aged inventory surcharge is a monthly FBA charge on units that have been in Amazon's fulfillment centers for more than 180 days. It is billed per cubic foot, on top of the regular monthly storage fee. Through January 31, 2027, it runs from $0.50 per cubic foot at 181 days to $7.90 at 456 days and older. On February 1, 2027, Amazon retires it as a separate line and folds it into one monthly storage fee priced by inventory age. The cost does not go away: standard-size stock between 181 and 270 days old will pay $2.78 per cubic foot all in, more than double what the 181 to 210 day band costs today.</p>
<p>Brands rarely see this charge coming, because nobody ordered slow stock on purpose. A flavor underperformed, a case-pack minimum forced a nine-month buy, or a holiday order landed late and missed its season. The units sit in sellable condition, the listing stays live, and one morning a storage line that used to be a rounding error is larger than the ad budget for that SKU.</p>
<h2>What the Amazon Aged Inventory Surcharge Is and How Age Is Counted</h2>
<p>FBA charges for space in two layers. The monthly storage fee is the base rent, billed on the average daily volume your inventory occupies. The aged inventory surcharge is a penalty layer added once units pass 181 days. The logic: a unit that has not sold in six months is taking a slot that a faster product could use.</p>
<p>Three mechanics decide what you pay under the current rules.</p>
<ul>
<li><strong>The snapshot.</strong> Amazon takes an inventory snapshot on the 15th of each month and charges the surcharge on units that are 181 days or older on that date.</li>
<li><strong>First in, first out.</strong> Age is counted from the day a unit was received, and Amazon applies sales and removals against your oldest units first across the whole network. It does not matter which physical unit left which building.</li>
<li><strong>Volume, then units.</strong> Up to 365 days the charge is based on cubic feet. Past 365 days Amazon compares a per-cubic-foot amount with a per-unit amount and bills whichever is greater, which is how small, dense items end up paying far more than their size suggests.</li>
</ul>
<h2>2026 Aged Inventory Surcharge Rates</h2>
<p>These are the rates in force until January 31, 2027. They are charged in addition to the base monthly storage fee, which for standard-size products is $0.78 per cubic foot from January through September and $2.40 from October through December.</p>
<table>
<thead>
<tr>
<th>Inventory age on the snapshot date</th>
<th>Surcharge per cubic foot</th>
<th>Standard-size total with base fee, January to September</th>
</tr>
</thead>
<tbody>
<tr>
<td>181 to 210 days</td>
<td>$0.50</td>
<td>$1.28</td>
</tr>
<tr>
<td>211 to 240 days</td>
<td>$1.00</td>
<td>$1.78</td>
</tr>
<tr>
<td>241 to 270 days</td>
<td>$1.50</td>
<td>$2.28</td>
</tr>
<tr>
<td>271 to 300 days</td>
<td>$5.45</td>
<td>$6.23</td>
</tr>
<tr>
<td>301 to 330 days</td>
<td>$5.70</td>
<td>$6.48</td>
</tr>
<tr>
<td>331 to 365 days</td>
<td>$5.90</td>
<td>$6.68</td>
</tr>
<tr>
<td>366 to 455 days</td>
<td>$6.90, or $0.30 per unit if greater</td>
<td>$7.68 or more</td>
</tr>
<tr>
<td>456 days and older</td>
<td>$7.90, or $0.35 per unit if greater</td>
<td>$8.68 or more</td>
</tr>
</tbody>
</table>
<p>Two details in that table matter, and one thing is missing from it. The jump at 271 days is the real cliff: the surcharge more than triples in one step. And the 181 to 270 day bands do not apply to clothing, shoes, bags, jewelry and watches, so apparel brands currently pay only the base fee until day 271. What is missing is the storage utilization surcharge, a separate add-on for established sellers holding too many weeks of stock. If your account pays it, aged units cost more than shown.</p>
<h2>What Changes on February 1, 2027</h2>
<p>Amazon announced its 2027 US fee changes on November 5, 2026. In the <a href="https://sellingpartners.aboutamazon.com/update-to-us-referral-and-fulfillment-by-amazon-fees-for-2027">announcement</a>, it said it will eliminate the storage utilization surcharge on February 1, 2027, and will remove the aged inventory surcharge and combine it with monthly storage fees into a single, age-based rate. Amazon describes the result as flat or lower fees for inventory that turns in under six months and higher fees for aged inventory.</p>
<p>So three storage lines become one. The rate card Amazon published for the new monthly storage fee looks like this for January through September.</p>
<table>
<thead>
<tr>
<th>Inventory age</th>
<th>Standard-size, per cubic foot</th>
<th>Bulky and oversize, per cubic foot</th>
</tr>
</thead>
<tbody>
<tr>
<td>0 to 180 days</td>
<td>$0.78</td>
<td>$0.56</td>
</tr>
<tr>
<td>181 to 270 days</td>
<td>$2.78</td>
<td>$2.56</td>
</tr>
<tr>
<td>271 to 365 days</td>
<td>$6.68</td>
<td>$6.46</td>
</tr>
<tr>
<td>366 to 455 days</td>
<td>$7.68, or $0.78 plus $0.30 per unit if greater</td>
<td>$7.46, or $0.56 plus $0.30 per unit if greater</td>
</tr>
<tr>
<td>456 days and older</td>
<td>$8.68, or $0.78 plus $0.35 per unit if greater</td>
<td>$8.46, or $0.56 plus $0.35 per unit if greater</td>
</tr>
</tbody>
</table>
<p>From October through December, every age band carries a peak add-on of $1.62 per cubic foot for standard-size products and $0.84 for bulky and oversize. Dangerous goods pay a further add-on. Check the monthly storage fee page in Seller Central Help before you model a specific SKU, because a rate card can be revised before it takes effect.</p>
<h3>Where the cost goes up</h3>
<p>Put the two tables side by side and the pattern is clear. Stock younger than 181 days pays the same $0.78. Stock older than 330 days pays what it already pays. The increase is concentrated in the first months after day 181, where the old graduated steps have been flattened up to the top of each range.</p>
<table>
<thead>
<tr>
<th>Age of standard-size stock</th>
<th>2026 all-in rate</th>
<th>2027 rate</th>
<th>Change per cubic foot</th>
</tr>
</thead>
<tbody>
<tr>
<td>181 to 210 days</td>
<td>$1.28</td>
<td>$2.78</td>
<td>Up $1.50</td>
</tr>
<tr>
<td>211 to 240 days</td>
<td>$1.78</td>
<td>$2.78</td>
<td>Up $1.00</td>
</tr>
<tr>
<td>241 to 270 days</td>
<td>$2.28</td>
<td>$2.78</td>
<td>Up $0.50</td>
</tr>
<tr>
<td>271 to 300 days</td>
<td>$6.23</td>
<td>$6.68</td>
<td>Up $0.45</td>
</tr>
<tr>
<td>301 to 330 days</td>
<td>$6.48</td>
<td>$6.68</td>
<td>Up $0.20</td>
</tr>
<tr>
<td>331 days and older</td>
<td>$6.68 and up</td>
<td>$6.68 and up</td>
<td>No change</td>
</tr>
</tbody>
</table>
<p>Under the 2026 rules, the seventh month was a warning. A unit that crossed 181 days cost an extra $0.50 per cubic foot, and you had roughly 90 days of gentle steps before the cliff at 271. In 2027, day 181 is itself a cliff: the storage rate on that unit goes from $0.78 to $2.78 in one step, a 256% increase.</p>
<p>Here is what that means for one SKU. Take a product that measures 0.05 cubic feet per unit, with 2,000 units at Amazon that have all passed 181 days. That is 100 cubic feet. In May 2026 it cost $128 for the month at the rates above. In May 2027 it costs $278. If those units are still there past day 270, the bill is $668 a month, or about $0.33 per unit every month for a product that is not selling.</p>
<h3>Apparel loses most of its exemption</h3>
<p>Clothing, shoes, bags, jewelry and watches keep a lower rate in the 181 to 270 day range: $1.78 per cubic foot for standard-size items and $1.56 for bulky and oversize. That is still a dollar more than the base fee these categories pay today for the same stock. From day 271 they pay the same rates as everyone else.</p>
<h3>What gets better</h3>
<p>The end of the storage utilization surcharge is a real improvement for brands that stock up ahead of Prime Day or the fourth quarter. That surcharge penalized the account's overall weeks of cover, so a deliberate pre-season build could raise the storage rate on everything, fast movers included. The 2027 structure charges by the age of each unit instead. A deep position in a product that sells through within six months now costs the base rate and nothing more.</p>
<h2>How to Find Your Aged Inventory in Seller Central</h2>
<p>Run this check now, while the current rates still apply, and repeat it monthly. It takes about 20 minutes for a catalog of a few hundred SKUs.</p>
<ol>
<li><strong>Open the FBA Inventory page.</strong> In Seller Central, go to Inventory, then FBA Inventory. This is the page that replaced Manage Inventory Health. Show the inventory age columns so each SKU displays its units by age bucket.</li>
<li><strong>Sort by the oldest buckets first.</strong> Start with anything at 271 days and older, then 181 to 270 days. The page also shows an estimated aged inventory surcharge per SKU, which tells you what the next snapshot will cost if nothing changes.</li>
<li><strong>Pull the history.</strong> Under Reports, then Fulfillment, the Aged Inventory Surcharge report lists what you were actually charged each month by SKU and age band. Total the last six months by SKU. A handful of products usually account for most of the charge.</li>
<li><strong>Find what is about to cross.</strong> Look at the 91 to 180 day bucket next to each SKU's days of supply. A product with 120 days of age and 200 days of supply is going to cross day 181 with stock left over. Those are the units that the 2027 rates hit hardest, and they are the ones you can still fix cheaply.</li>
<li><strong>Price each SKU under both rate cards.</strong> Multiply cubic feet by the 2026 and 2027 rates for the age band each SKU will be in on February 1. The <a href="https://www.onlinebrandgrowth.com/tools/storage-fee-calculator">storage fee calculator</a> handles the volume math if you have unit dimensions and counts.</li>
<li><strong>Write a decision next to every aged SKU.</strong> Sell through, remove, liquidate or accept the cost. An aged SKU with no written decision gets charged again next month by default.</li>
</ol>
<p>If your team already works from a weekly report set, add the inventory age view to it. Our list of <a href="https://www.onlinebrandgrowth.com/blog/amazon-seller-central-reports-to-check-weekly">Seller Central reports to check weekly</a> covers where it fits alongside sales and account health checks.</p>
<h2>How to Clear Aged Stock and Stop Creating More</h2>
<p>There are only four things you can do with a unit that is aging at Amazon, and each has a cost. Compare them per unit against the storage you will pay if the unit stays.</p>
<h3>Sell it faster</h3>
<p>This is the best outcome when the product still has demand at a lower price. A coupon, a sale price or an Outlet deal moves units and keeps the revenue. Do the arithmetic first: a 20% discount on a $25 item gives up $5 of margin per unit, which is far more than one month of storage at any rate in the tables above. Discounting earns its keep when it prevents many months of charges, or when the units would otherwise be removed for nothing. Run the numbers through the <a href="https://www.onlinebrandgrowth.com/calculator">profit calculator</a> before you set the price.</p>
<h3>Create a removal order</h3>
<p>A removal order sends units back to you or to a prep partner for a per-unit fee based on size and weight. It makes sense when the product has value in another channel, such as wholesale, your own site or a later season. Under the current rules, units covered by a removal or disposal order submitted before the snapshot on the 15th are not charged the surcharge, so timing the order matters.</p>
<h3>Liquidate or dispose</h3>
<p>FBA Liquidations sells your units to a wholesale liquidator and returns a small share of the selling price to you, less fees. Disposal returns nothing. Both are for stock with no better home: expired or short-dated goods, discontinued packaging, products you no longer want associated with the brand. Food and beverage brands should watch this closely, because Amazon removes dated products from sale before they expire, and a slow SKU can become unsellable while it is still accumulating storage.</p>
<h3>Stop sending six months of stock</h3>
<p>Every aged unit started as a shipment that was too large for the sales rate. The 2027 structure makes that mistake more expensive at day 181 and removes the old utilization penalty for fast-turning depth, so the target is clearer than before: nothing should be at Amazon that will not sell within 180 days of receipt.</p>
<p>That target has a floor as well. Send too little and you run into the <a href="https://www.onlinebrandgrowth.com/blog/amazon-low-inventory-level-fee">low-inventory-level fee</a>, which applies below 28 days of supply. Most products should sit between roughly 30 and 90 days of cover at Amazon, with the rest of the buy held in your own warehouse, a 3PL or Amazon Warehousing and Distribution and fed in on a schedule. Slow items with large supplier minimums are the usual exception, and they are the ones to hold upstream. Splitting shipments has its own costs, so read our guides to the <a href="https://www.onlinebrandgrowth.com/blog/amazon-inbound-placement-service-fee">inbound placement service fee</a> and <a href="https://www.onlinebrandgrowth.com/blog/amazon-fba-capacity-limits-explained">FBA capacity limits</a> before you change the cadence.</p>
<p>One more check for variation families. Age is tracked by FNSKU, so a parent listing can look healthy while one flavor or size quietly passes 270 days. Review the children individually.</p>
<h2>Frequently asked questions</h2>
<h3>What is the Amazon aged inventory surcharge?</h3>
<p>It is a monthly FBA fee on units that have been stored in Amazon's fulfillment centers for 181 days or longer, charged per cubic foot in addition to the monthly storage fee. In 2026 it ranges from $0.50 per cubic foot at 181 to 210 days to $7.90 at 456 days and older.</p>
<h3>Is Amazon getting rid of the aged inventory surcharge in 2027?</h3>
<p>Amazon is removing it as a separate fee on February 1, 2027, and building the cost into a single monthly storage fee that rises with inventory age. Aged stock still costs more: $2.78 per cubic foot from 181 to 270 days and $6.68 from 271 to 365 days for standard-size products outside the October to December peak.</p>
<h3>How does Amazon calculate inventory age for FBA storage fees?</h3>
<p>Age is counted from the date each unit was received at a fulfillment center, and Amazon applies sales and removals to your oldest units first across its whole network. New shipments do not reset the age of units already there.</p>
<h3>How do I avoid aged inventory fees on Amazon?</h3>
<p>Keep each shipment small enough to sell within 180 days of receipt, review the inventory age columns on the FBA Inventory page every month, and act on anything approaching day 181. For stock that will not sell in time, discount it, create a removal order or liquidate it before the next charge.</p>
<h2>See What Aged Inventory Is Costing You</h2>
<p>The Amazon aged inventory surcharge is about to disappear from your fee reports, and the cost behind it is about to get harder to spot inside a single storage line. Online Brand Growth is a founder-led fractional Amazon operator based in Charlotte, NC, co-founded by Jon Klein and Dan Balda. Our free OBG360™ Amazon Channel Audit of your Seller Central account reviews inventory age, storage fees and replenishment alongside your listings, advertising and account health, followed by a free strategy call to go through what we found. <a href="https://app.iclosed.io/e/obg/audit-discovery-call">Book a free discovery call</a> to get the audit started.</p>
`,
}

export default post
