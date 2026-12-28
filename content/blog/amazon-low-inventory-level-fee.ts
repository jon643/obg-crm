import type { BlogPost } from '@/lib/blog'

// Written by the Claude OBG blog task.

const post: BlogPost = {
  title: `Amazon Low-Inventory-Level Fee: Rules and How to Avoid It`,
  description: `The Amazon low-inventory-level fee changes on February 1, 2027. See how the 28 days of supply test works, what it costs per unit and how to avoid it.`,
  publishDate: '2026-12-15',
  htmlContent: `<p>The Amazon low-inventory-level fee is a per-unit charge that FBA adds when a product's stock at Amazon runs thin compared with how fast it sells. The line Amazon draws is 28 days of supply. Through January 31, 2027, the test uses your trailing 30-day and 90-day sales, and from February 1, 2027, Amazon checks each FNSKU weekly and charges only when stock was below 28 days of supply against both the four weeks of shipments before the check and the four weeks after it. Standard-size rates run from $0.32 to $1.11 per unit, so a best seller that runs lean for a month can lose several points of margin before anyone notices.</p>
<p>Most brands find out about this fee the wrong way. A purchase order slips two weeks, the hero SKU drops to ten days of cover, and the team is relieved that it never went out of stock. Then the fee shows up on every unit that shipped during those lean weeks. The product stayed in stock and still paid a penalty.</p>
<h2>What the Amazon Low-Inventory-Level Fee Is</h2>
<p>Amazon introduced the fee on April 1, 2024, for standard-size products. Its reasoning is about network placement. When a seller holds only a couple of weeks of stock, Amazon cannot spread those units across enough fulfillment centers to keep them close to shoppers, so orders travel farther and cost Amazon more to deliver. The fee passes part of that cost back to the seller.</p>
<p>It has always been tied to a metric called days of supply: units on hand at Amazon divided by average daily units shipped. Fall below 28 days and the fee can apply. The rate rises as cover gets thinner.</p>
<p>Two points get confused. First, this is a fee on units that ship, so it lands while you are still selling. A product that is fully out of stock ships nothing and pays nothing, although it loses sales and rank instead. Second, it is separate from capacity limits and storage fees, which penalize the opposite problem. Amazon charges for holding too much and for holding too little.</p>
<h2>What Changes on February 1, 2027</h2>
<p>Amazon announced its 2027 US fee changes on November 5, 2026. Most take effect January 15, 2027, but the storage and low-inventory changes start February 1. In the <a href="https://sellingpartners.aboutamazon.com/update-to-us-referral-and-fulfillment-by-amazon-fees-for-2027">announcement</a>, Amazon said the fee will be based on actual shipments in the four weeks before and after the assessment date, so that it targets SKUs that need replenishment and is triggered less often by unexpected demand spikes or by end-of-season and end-of-life products.</p>
<table>
<thead>
<tr>
<th>Question</th>
<th>Through January 31, 2027</th>
<th>From February 1, 2027</th>
</tr>
</thead>
<tbody>
<tr>
<td>What is measured</td>
<td>Historical days of supply over the trailing 30 days and the trailing 90 days</td>
<td>Days of supply against shipments in the 28 days before a weekly check and the 28 days after it</td>
</tr>
<tr>
<td>When the fee applies</td>
<td>Both figures are below 28 days</td>
<td>Both figures are below 28 days</td>
</tr>
<tr>
<td>What a sales spike does</td>
<td>Pulls the 30-day figure down quickly, and can trigger the fee if the 90-day figure is also low</td>
<td>No fee if sales settle back down in the following four weeks</td>
</tr>
<tr>
<td>Level of the check</td>
<td>Parent-product level when the fee launched</td>
<td>Each FNSKU, checked weekly</td>
</tr>
</tbody>
</table>
<p>The practical effect is that the fee becomes narrower and harder to argue with. Under the old test, an unplanned sales spike could trip the fee on a product that was planned correctly. Under the new one, you are charged when stock was thin before the check and demand kept running afterward. That pattern has one cause: a replenishment that arrived late.</p>
<p>The move to FNSKU level cuts the other way for brands with variation families. A parent with eight flavors or six sizes used to be judged as a whole. Now each child stands alone, so a family that looks healthy in total can carry two or three children that pay the fee every week.</p>
<h2>How the 28 Days of Supply Test Works</h2>
<p>From February 1, Amazon runs this test every week for every FNSKU.</p>
<ol>
<li><strong>Amazon records your inventory on the check date.</strong> This is sellable FBA stock in the US network. Units that are unsellable, and inbound units Amazon has not yet received, do not help you.</li>
<li><strong>It calculates trailing days of supply.</strong> The recorded unit count is divided by average daily units shipped over the previous 28 days.</li>
<li><strong>Four weeks later it calculates following days of supply.</strong> The same recorded unit count is divided by average daily units shipped over the 28 days after the check.</li>
<li><strong>It compares both figures with 28.</strong> If either one is 28 days or more, there is no fee for that check. If both are below 28, the fee applies, and the higher of the two figures sets the rate.</li>
</ol>
<p>Because the second figure needs four weeks of sales data, the charge posts about a month after the week that caused it. According to the examples published with the 2027 policy, the per-unit fee is applied to units shipped in the first week after the check, and it appears as its own line in Payments.</p>
<h3>A worked example</h3>
<p>Say a large standard item under 3 lb has 300 sellable units at Amazon on the check date.</p>
<ul>
<li>In the previous 28 days it shipped 420 units, or 15 a day. Trailing days of supply: 300 divided by 15, which is 20 days.</li>
<li>In the following 28 days it ships 336 units, or 12 a day. Following days of supply: 300 divided by 12, which is 25 days.</li>
</ul>
<p>Both figures are below 28. The higher one, 25, puts the product in the 21 to under 28 days band at $0.36 per unit. If 84 units shipped in the week after the check, that week costs $30.24.</p>
<p>Now change one input. If sales in the following 28 days had slowed to 10 a day, following days of supply would be 30 and no fee would apply, even though the product looked thin on the check date.</p>
<p>Note what does not rescue you: a shipment that lands the week after the check. Both figures use the unit count recorded on the check date. New stock fixes the next weekly check, not the one already taken.</p>
<h2>What the Fee Costs and Who Is Exempt</h2>
<p>These are the standard-size rates, which have not changed since the fee launched in 2024. Confirm them against the current rate card on the FBA fees help page in Seller Central before you build them into a model.</p>
<table>
<thead>
<tr>
<th>Size tier</th>
<th>0 to under 14 days</th>
<th>14 to under 21 days</th>
<th>21 to under 28 days</th>
</tr>
</thead>
<tbody>
<tr>
<td>Small standard, up to 16 oz</td>
<td>$0.89</td>
<td>$0.63</td>
<td>$0.32</td>
</tr>
<tr>
<td>Large standard, up to 3 lb</td>
<td>$0.97</td>
<td>$0.70</td>
<td>$0.36</td>
</tr>
<tr>
<td>Large standard, over 3 lb to 20 lb</td>
<td>$1.11</td>
<td>$0.87</td>
<td>$0.47</td>
</tr>
</tbody>
</table>
<p>The 2027 rate card also lists bulky and oversize tiers, at higher per-unit rates than standard-size. If you sell large items, check the row for your tier.</p>
<p>The numbers look small until you set them against price. On a $20 item, $0.97 is close to 5% of revenue. A SKU that ships 150 units a week below 14 days of cover pays about $145 a week. Add the fee as a line in your unit economics using our free <a href="https://www.onlinebrandgrowth.com/calculator">Amazon profit calculator</a>, alongside the charges covered in our guide to <a href="https://www.onlinebrandgrowth.com/blog/amazon-fba-fees">Amazon FBA fees</a>.</p>
<h3>Exemptions</h3>
<p>The 2027 policy lists several exemptions. Read the current list in Seller Central before relying on one, since Amazon has adjusted these terms more than once.</p>
<ul>
<li><strong>New Professional sellers,</strong> for 365 days after their first inventory-received date.</li>
<li><strong>New parent products enrolled in FBA New Selection,</strong> for a limited number of days and units after the first inventory-received date.</li>
<li><strong>SKUs replenished through Amazon Warehousing and Distribution,</strong> where most of the FBA inventory over the prior 90 days came from AWD auto-replenishment.</li>
<li><strong>Slow movers,</strong> meaning products that shipped fewer than 20 units in the past seven days.</li>
<li><strong>Products in the grocery category.</strong> Food and beverage brands should verify how each ASIN is classified in Amazon's catalog.</li>
</ul>
<p>The slow-mover exemption is why this fee is mainly a top-seller problem. A long-tail SKU selling two units a day will not be charged. The products at risk are your best sellers, where a stockout also hurts most.</p>
<h2>How to Avoid the Amazon Low-Inventory-Level Fee</h2>
<p>These steps are in the order we would work through them on an account.</p>
<ol>
<li><strong>Find the SKUs already below the line.</strong> Open the FBA Inventory page in Seller Central and sort by the days of supply column. Any FNSKU under 28 days that ships more than 20 units a week is exposed. Until February 1 the column shows historical days of supply, the greater of the 30-day and 90-day figures.</li>
<li><strong>Total what you have paid.</strong> Filter the Payments transaction view for the low-inventory-level fee and sum it by SKU for the last six months. The total tells you how much planning effort the problem deserves.</li>
<li><strong>Rebuild the reorder point around 28 days at Amazon.</strong> Reorder when FBA on-hand plus inbound equals daily velocity multiplied by lead time, plus receiving time, plus 28. For a SKU shipping 40 units a day with 21 days from PO to Amazon's dock and 10 days to be received, that is 40 times 59, or 2,360 units.</li>
<li><strong>Plan each child SKU separately.</strong> With the check at FNSKU level, a family average hides the problem. Forecast the top children on their own. Our guide to <a href="https://www.onlinebrandgrowth.com/blog/amazon-inventory-forecasting">Amazon inventory forecasting</a> covers the method.</li>
<li><strong>Send top sellers more often.</strong> Monthly replenishment leaves one late truck between you and the fee. Shipping best sellers every two weeks narrows that gap. Weigh it against the <a href="https://www.onlinebrandgrowth.com/blog/amazon-inbound-placement-service-fee">inbound placement service fee</a>, since smaller shipments are harder to qualify for the zero-fee split.</li>
<li><strong>Keep buffer stock close to Amazon.</strong> A buffer sitting at your factory does not help when the gap is two weeks. Stock held in AWD with auto-replenishment switched on, or at a domestic 3PL that can ship within days, turns a late import into a non-event. AWD also carries its own exemption, as noted above.</li>
<li><strong>Slow the SKU down when a gap is unavoidable.</strong> If you know stock will fall under two weeks before the next receipt, reduce Sponsored Products spend on that SKU or pause its coupon. Lower velocity stretches cover and can lift the following days of supply back to 28. Compare the margin on the sales you give up with the fee and the stockout you avoid.</li>
<li><strong>Enroll new launches in FBA New Selection.</strong> A launch shipment is almost always thin on cover in its first weeks. Confirm enrollment before the first units are received so the exemption applies from day one.</li>
<li><strong>Put the fee on the weekly review.</strong> Add days of supply for your top 20 FNSKUs to the list of <a href="https://www.onlinebrandgrowth.com/blog/amazon-seller-central-reports-to-check-weekly">Seller Central reports to check weekly</a>. A SKU drifting from 45 days to 32 is the warning. At 25 the fee is already accruing.</li>
</ol>
<h2>Three Planning Mistakes That Trigger the Fee</h2>
<h3>Counting inbound units as cover</h3>
<p>A shipment that has been delivered but not received is not sellable stock. During peak periods, receiving can stretch well past a week. Plans that treat the delivery date as the in-stock date will show 35 days of cover on a spreadsheet while Amazon sees 15.</p>
<h3>Cutting inventory too hard to save on storage</h3>
<p>From February 1, 2027, Amazon is replacing the aged inventory surcharge with a single age-based storage rate and removing the storage utilization surcharge. Brands that react by running leaner can overshoot into this fee. Hold enough stock to keep four weeks of cover through a late shipment, and little enough that units turn well inside six months. Our <a href="https://www.onlinebrandgrowth.com/tools/storage-fee-calculator">FBA storage fee calculator</a> shows what the extra weeks cost.</p>
<h3>Letting capacity limits set the plan</h3>
<p>If your account is short on capacity, the temptation is to spread a small allocation evenly across the catalog. That leaves every top seller thin. Give capacity to the SKUs that ship 20 or more units a week first, and send the long tail less often. Our guide to <a href="https://www.onlinebrandgrowth.com/blog/amazon-fba-capacity-limits-explained">FBA capacity limits</a> explains how the limits are set.</p>
<h2>Frequently asked questions</h2>
<h3>What is the Amazon low-inventory-level fee?</h3>
<p>It is a per-unit FBA fee charged when a product's sellable inventory at Amazon is below 28 days of supply relative to its sales. It is charged on units that ship while stock is low, and the rate increases as days of supply fall.</p>
<h3>How do I avoid the Amazon low-inventory-level fee?</h3>
<p>Keep at least 28 days of supply in sellable FBA stock for every FNSKU that ships 20 or more units a week. Set reorder points that include supplier lead time and Amazon receiving time, and hold buffer stock where it can reach Amazon within days.</p>
<h3>How much is the low-inventory-level fee per unit?</h3>
<p>For standard-size products the fee ranges from $0.32 to $1.11 per unit, depending on size tier, weight and how far below 28 days of supply the product is. Bulky and oversize products pay higher rates under the 2027 rate card.</p>
<h3>Does the low-inventory-level fee apply if I run out of stock completely?</h3>
<p>No units ship while a product is out of stock, so no fee is charged for that period. The fee applies to units shipped during the weeks when stock was low but still selling.</p>
<h3>How is days of supply calculated for the low-inventory-level fee in 2027?</h3>
<p>From February 1, 2027, Amazon divides the units on hand at a weekly check by average daily units shipped in the previous 28 days, then by average daily units shipped in the following 28 days. The fee applies only when both results are below 28 days.</p>
<h2>See What Thin Inventory Is Costing You</h2>
<p>The Amazon low-inventory-level fee is easy to miss because it posts a month late and sits among dozens of other fee lines, and most brands have never totaled it by SKU. Online Brand Growth is a founder-led fractional Amazon operator based in Charlotte, NC, co-founded by Jon Klein and Dan Balda. Our free OBG360™ Amazon Channel Audit of your Seller Central account reviews inventory cover, fees and replenishment alongside your listings, advertising and account health, followed by a free strategy call to go through what we found. <a href="https://app.iclosed.io/e/obg/audit-discovery-call">Book a free discovery call</a> to get the audit started.</p>
`,
}

export default post
