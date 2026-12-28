import type { BlogPost } from '@/lib/blog'

// Written by the Claude OBG blog task.

const post: BlogPost = {
  title: `Amazon Returns Processing Fee: Thresholds, Rates and Fixes`,
  description: `The Amazon returns processing fee hits FBA products with high return rates. See the thresholds by category, the per-unit rates and how to reduce it.`,
  publishDate: '2026-12-16',
  htmlContent: `<p>The Amazon returns processing fee is a per-unit FBA charge on customer returns. In apparel and shoes, Amazon charges it on every returned unit. In every other category it applies only to the returned units above a return rate threshold set for that category, which runs from 2.9% in Grocery and Gourmet to 12.8% in Backpacks, Handbags and Luggage. The fee depends on size tier and weight, starting at $1.78 for a small standard item and reaching $5.00 or more for a large standard item over 3 lb, and it posts about three months after the units shipped.</p>
<p>That delay is why brands miss it. A product ships 2,000 units in September, the returns arrive through November, and the charge lands in the second week of December as one more line in Payments. By then the team has moved on to Q4 and nobody ties the fee back to the SKU that caused it.</p>
<h2>What the Amazon Returns Processing Fee Is</h2>
<p>Amazon has charged a returns processing fee on apparel and shoes for years, because those categories get free returns and high return volumes. On June 1, 2024, it extended the fee to products with high return rates in all other categories. Amazon's stated reason was the cost of handling returns and the waste they create, and the design reflects it: a product with a normal return rate for its category pays nothing, and a product above the line pays for the excess.</p>
<p>It applies to FBA units only. Seller-fulfilled orders handle returns under a separate set of rules and do not pay this fee.</p>
<p>A return on FBA already costs you money before this fee exists, and the three charges get mixed up in conversation. They are separate.</p>
<table>
<thead>
<tr>
<th>Cost of an FBA return</th>
<th>What it is</th>
<th>When it applies</th>
</tr>
</thead>
<tbody>
<tr>
<td>FBA fulfillment fee on the original order</td>
<td>The pick, pack and ship fee you paid when the unit went out. Amazon does not give it back when the customer returns the item.</td>
<td>Every return</td>
</tr>
<tr>
<td>Refund administration fee</td>
<td>When Amazon refunds the customer it returns the referral fee to you, less the smaller of $5.00 or 20% of that referral fee.</td>
<td>Every refund</td>
</tr>
<tr>
<td>Returns processing fee</td>
<td>A per-unit charge based on size tier and weight.</td>
<td>Every return in apparel and shoes. Elsewhere, only returned units above the category threshold.</td>
</tr>
</tbody>
</table>
<p>On top of those sits the product itself. A returned unit that Amazon grades unsellable is a write-off or a removal order. Our guide to <a href="https://www.onlinebrandgrowth.com/blog/fba-returns-reimbursement">FBA returns reimbursement</a> covers the cases where Amazon owes you money for a return, such as a refund issued for a unit that never came back.</p>
<h2>How Amazon Calculates the Fee</h2>
<p>Outside apparel and shoes, the calculation runs by product and by shipment month. Amazon's <a href="https://sellercentral.amazon.com/seller-forums/discussions/t/4ba71c53-681d-49e8-ab4d-5a533b0072af">announcement on the fee and the Return Insights dashboard</a> lays out the sequence.</p>
<ol>
<li><strong>Amazon counts the units shipped in a calendar month.</strong> Each product is measured on its own. If it shipped fewer than 25 units that month, it is exempt for that month and the calculation stops here.</li>
<li><strong>It tracks returns for that month and the next two.</strong> Units shipped in June can generate counted returns through the end of August. A return in September of a unit shipped in June does not count.</li>
<li><strong>It compares the return rate with the category threshold.</strong> Return rate is returned units divided by units shipped in that month. Amazon has said returns caused by its own errors are excluded.</li>
<li><strong>It charges the fee on the excess only.</strong> The units up to the threshold are free. Each returned unit above it pays the per-unit rate for the product's size tier.</li>
<li><strong>The charge posts after the window closes.</strong> Amazon bills between the 7th and 15th of the third month after the shipment month, so June shipments are charged in September.</li>
</ol>
<h3>A worked example</h3>
<p>Take a Home and Kitchen product in the large standard tier that weighs 14 oz. The category threshold is 8.1% and the per-unit fee is $3.39.</p>
<ul>
<li>March shipments: 1,000 units. The allowance is 8.1% of that, or 81 returned units.</li>
<li>Returns received from March through May against those units: 130, a 13% return rate.</li>
<li>Units above the threshold: 130 minus 81, or 49.</li>
<li>Fee: 49 times $3.39, which is $166.11, posted between June 7 and June 15.</li>
</ul>
<p>Those 130 returns also cost 130 fulfillment fees you do not get back and 130 refund administration fees. The returns processing fee is the smallest part of the bill, and the part that tells you Amazon considers the product an outlier.</p>
<p>Apparel works differently. There is no allowance, so a large standard shirt weighing 10 oz pays $2.19 on each returned unit. A style that ships 1,000 units at a 25% return rate pays $547.50 in returns processing fees alone.</p>
<h2>Return Rate Thresholds and Per-Unit Rates</h2>
<h3>Thresholds by category</h3>
<p>Amazon publishes a threshold for each fee category on the Returns processing fee help page in Seller Central and reviews the list periodically. These are the thresholds in the 2027 rate card for the categories brands ask us about most. Check the help page for your exact category before you plan around a number.</p>
<table>
<thead>
<tr>
<th>Category</th>
<th>Return rate threshold</th>
</tr>
</thead>
<tbody>
<tr><td>Grocery and Gourmet</td><td>2.9%</td></tr>
<tr><td>Toys and Games</td><td>4.7%</td></tr>
<tr><td>Beauty, Health and Personal Care</td><td>5.5%</td></tr>
<tr><td>Home and Kitchen</td><td>8.1%</td></tr>
<tr><td>Sports and Outdoors</td><td>8.7%</td></tr>
<tr><td>Baby Products</td><td>9.3%</td></tr>
<tr><td>Pet Products</td><td>10.2%</td></tr>
<tr><td>Backpacks, Handbags and Luggage</td><td>12.8%</td></tr>
<tr><td>Apparel and Shoes</td><td>No threshold. Every returned unit is charged.</td></tr>
</tbody>
</table>
<p>The thresholds follow each category's typical return behavior, so the same return rate can be free in one category and expensive in another. A 7% return rate on a blender costs nothing. A 7% return rate on a supplement is 1.5 points over the Beauty, Health and Personal Care line. Food and beverage brands have the least room at 2.9%.</p>
<h3>Fee per returned unit</h3>
<p>The per-unit rate depends on size tier and shipping weight. These figures come from the 2027 US rate card for categories other than apparel and shoes. Confirm them against the fee table in Seller Central before you build them into a model.</p>
<table>
<thead>
<tr>
<th>Size tier and weight</th>
<th>Fee per returned unit above threshold</th>
</tr>
</thead>
<tbody>
<tr><td>Small standard, 2 oz or less</td><td>$1.78</td></tr>
<tr><td>Large standard, 4 oz or less</td><td>$2.36</td></tr>
<tr><td>Large standard, over 12 oz to 16 oz</td><td>$3.39</td></tr>
<tr><td>Large standard, over 2.75 lb to 3 lb</td><td>$4.73</td></tr>
<tr><td>Large standard, over 3 lb to 20 lb</td><td>$5.00 plus $0.05 per 4 oz above the first 3 lb</td></tr>
<tr><td>Bulky tiers, up to 50 lb</td><td>$6.74 plus $0.32 per lb above the first lb</td></tr>
</tbody>
</table>
<p>Apparel and shoes use their own schedule, from $1.65 for the lightest small standard item to $3.69 for a large standard item just under 3 lb. Oversize items start at $26.33 per returned unit in either schedule.</p>
<h3>What changes in 2027</h3>
<p>Amazon announced its 2027 US fee changes on November 5, 2026. The returns processing fee is not being raised. It is being remapped onto the new size tiers, with two bulky tiers becoming four and the oversize tiers expanding to six. The new mapping applies to apparel and shoes units shipped from January 15, 2027, and to all other categories for units shipped from February 1, 2027. A product whose size tier changes under the new definitions can pay a different rate than it does today, so recheck the tier on anything close to a boundary.</p>
<p>Because of the billing lag, charges that post in January, February and March 2027 relate to units shipped in October, November and December 2026 and use the old tiers.</p>
<h3>Exemptions</h3>
<ul>
<li><strong>Low-volume months.</strong> A product that ships fewer than 25 units in a month is exempt for that month. This does not apply to apparel and shoes.</li>
<li><strong>FBA New Selection.</strong> Eligible new parent ASINs get the fee waived on a set number of returned units after launch. Check the current program terms for the unit cap and time limit, since Amazon has changed both.</li>
<li><strong>Amazon's errors.</strong> Returns caused by Amazon, such as the wrong item shipped, are left out of the return rate.</li>
</ul>
<h2>Where to Find the Fee in Seller Central</h2>
<p>Three places give you the full picture.</p>
<p><strong>Return Insights on the FBA Returns page.</strong> This dashboard shows, by product and shipment month, the returned units, the return rate Amazon uses for the fee, the threshold and the number of returned units above it. It updates during the tracking window, so you can watch a charge form before it posts.</p>
<p><strong>Payments.</strong> In the transaction view, the fee appears as its own line. Sum it by SKU for the past six months to see which products carry it.</p>
<p><strong>The FBA customer returns report.</strong> Under Reports, Fulfillment, Customer Concessions, this report lists each returned unit with the customer's reason code and the disposition Amazon assigned. Return Insights tells you which product is over the line. This report tells you why.</p>
<p>Our free <a href="https://www.onlinebrandgrowth.com/calculator">Amazon profit calculator</a> gives you the base margin per unit, from which you can subtract your return rate multiplied by the full cost of a return. The other charges are covered in our guide to <a href="https://www.onlinebrandgrowth.com/blog/amazon-fba-fees">Amazon FBA fees</a>.</p>
<h2>How to Reduce the Returns Processing Fee</h2>
<p>The only durable way to cut the fee is to get the return rate under the threshold. These steps are in the order we would work through them on an account.</p>
<ol>
<li><strong>List every product above its threshold.</strong> Open Return Insights and export the last three shipment months. Flag each product where returned units exceed the allowance, and each one within a point of the line.</li>
<li><strong>Rank them by money.</strong> Multiply units above threshold by the per-unit fee, then add the fulfillment fee and refund administration fee on all returns for that product. Work the list from the top. Two or three products usually account for most of the cost.</li>
<li><strong>Read the reasons and the comments.</strong> Pull the FBA customer returns report for each flagged product and count the reason codes. "Not as described" points to the listing and "defective" points to the factory. Then read the free-text comments there and in Voice of the Customer, under the Performance menu, which say what the shopper expected and did not get.</li>
<li><strong>Fix the listing when the product is fine.</strong> If shoppers return a working product, the page set the wrong expectation. Show true scale in an image with a hand or a common object, state quantity and dimensions in the first bullet, and remove any claim the product only partly meets. Our guide to <a href="https://www.onlinebrandgrowth.com/blog/amazon-return-rate">Amazon return rate</a> walks through the listing gap analysis.</li>
<li><strong>Fix the packaging when units arrive damaged.</strong> A cluster of "damaged" or "arrived broken" returns on a fragile or liquid product is a packaging problem. Changing an inner seal or adding a corrugated insert costs cents per unit, set against several dollars per return.</li>
<li><strong>Check each variation on its own.</strong> One color with a poor dye lot or one size that runs small can drag a product over the line. If a single child is the problem, fix or pause that child instead of reworking the whole family.</li>
<li><strong>Verify the size tier and category.</strong> The fee rate comes from Amazon's measurement of the product. If the dimensions on file are wrong, request a remeasurement through Seller Central. If the product sits in a category with a threshold that does not match what it is, raise a case to correct the classification.</li>
<li><strong>Decide what to do with chronic offenders.</strong> A product that stays far above threshold after the listing and packaging are fixed has a product problem. Price the full return cost into it, redesign it or cut it. High return rates can also earn a "Frequently returned item" badge on the detail page, which hurts conversion.</li>
<li><strong>Put it on the calendar.</strong> Add Return Insights to the <a href="https://www.onlinebrandgrowth.com/blog/amazon-seller-central-reports-to-check-weekly">Seller Central reports to check weekly</a>, or at minimum review it in the first week of each month, before the charge for the oldest open month posts.</li>
</ol>
<h2>Mistakes That Keep Brands Paying</h2>
<h3>Assuming it is an apparel fee</h3>
<p>Many teams still file this under "apparel and shoes" and never look. Since June 2024 it has applied to every category, and a kitchen gadget a few points over its threshold pays it every month.</p>
<h3>Judging this month by last quarter's charge</h3>
<p>The charge you see today describes units shipped three months ago. If you fixed a listing in October, the December charge will not show it, because it covers September shipments. Use Return Insights for the months still in their tracking window to see whether a fix worked, and do not reverse a good change because an old charge arrived.</p>
<h3>Forgetting Q4</h3>
<p>Gift purchases return at higher rates, and Amazon's extended holiday return window lets most items bought in November and December come back through the end of January. Expect the charges that post in February and March to be the highest of the year, and look at Return Insights in January while there is still time to act on the reasons.</p>
<h2>Frequently asked questions</h2>
<h3>What is the Amazon returns processing fee?</h3>
<p>It is a per-unit FBA fee on customer returns. Apparel and shoes pay it on every returned unit, and products in other categories pay it only on returned units above their category's return rate threshold.</p>
<h3>How much is the Amazon returns processing fee?</h3>
<p>Outside apparel and shoes, the fee starts at $1.78 per unit for small standard items and runs from $2.36 to $5.00 or more for large standard items, depending on weight. Bulky items start at $6.74 and oversize items at $26.33.</p>
<h3>What return rate triggers the returns processing fee on Amazon?</h3>
<p>It depends on the category. Thresholds range from 2.9% for Grocery and Gourmet to 12.8% for Backpacks, Handbags and Luggage, with Home and Kitchen at 8.1% and Beauty, Health and Personal Care at 5.5%.</p>
<h3>When does Amazon charge the returns processing fee?</h3>
<p>Amazon tracks returns for the month a unit shipped and the two months after, then charges the fee between the 7th and 15th of the third month after the shipment month. Units shipped in June are charged in September.</p>
<h3>How do I avoid the Amazon returns processing fee?</h3>
<p>Keep each product's return rate below its category threshold. Use the Return Insights dashboard to find products over the line, read the return reasons in the FBA customer returns report, and fix the listing, packaging or product issue behind them.</p>
<h2>Find Out What Returns Are Costing You</h2>
<p>The Amazon returns processing fee is rarely the largest fee on an account, but it points straight at the products where the listing and the product disagree. Online Brand Growth is a founder-led fractional Amazon operator based in Charlotte, NC, co-founded by Jon Klein and Dan Balda. Our free OBG360™ Amazon Channel Audit of your Seller Central account reviews returns, fees and inventory alongside your listings, advertising and account health, followed by a free strategy call to go through what we found. <a href="https://app.iclosed.io/e/obg/audit-discovery-call">Book a free discovery call</a> to get the audit started.</p>
`,
}

export default post
