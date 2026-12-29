import type { BlogPost } from '@/lib/blog'

// Written by the Claude OBG blog task.

const post: BlogPost = {
  title: `Amazon FBA Fee Changes 2027: What Changes and When`,
  description: `Amazon FBA fee changes for 2027 start January 15, with storage and low-inventory rules moving February 1. See each change, the dates and what to re-model.`,
  publishDate: '2026-12-29',
  htmlContent: `<p>The Amazon FBA fee changes for 2027 arrive in three steps. On January 15, 2027, US fulfillment fees rise by an average of about $0.19 per unit and the bulky and oversize size tiers are rebuilt. On February 1, monthly storage becomes a single fee priced by how long each unit has been in the fulfillment center, the storage utilization surcharge ends, and the low-inventory-level fee moves to a weekly test. On March 1, storage in Amazon Warehousing and Distribution becomes age-based too. Amazon announced the package on November 5, 2026, so the 2027 plan you built in October is probably using the wrong rate card.</p>
<p>The average is the least useful number in the announcement. A $0.19 average hides a range that runs from no change at all to $0.70 per unit, depending on size tier and selling price, and the storage change can raise or lower your bill depending on how old your inventory is. Two brands with the same revenue can come out of this on opposite sides.</p>
<h2>The 2027 Fee Calendar at a Glance</h2>
<p>Amazon published the changes in a Seller Central news post dated November 5, 2026, with a help page titled 2027 US FBA fulfillment fee changes that carries the full rate card. The figures below come from that announcement as it has been reported. Confirm any rate against the rate card in your own Seller Central account before it goes into a pricing model.</p>
<table>
<thead>
<tr>
<th>Date</th>
<th>What changes</th>
<th>Who feels it most</th>
</tr>
</thead>
<tbody>
<tr>
<td>Through January 14, 2027</td>
<td>The 2026 holiday peak fulfillment rates stay in force</td>
<td>Everyone shipping FBA units in early January</td>
</tr>
<tr>
<td>January 15, 2027</td>
<td>New fulfillment fee rate card, new bulky and oversize tiers, narrower Low-Price FBA eligibility, two inbound regions for standard-size shipments, returns processing fee remapped for apparel and shoes</td>
<td>Small standard-size products priced above $10, large and awkward items, apparel</td>
</tr>
<tr>
<td>February 1, 2027</td>
<td>Age-based monthly storage fee, end of the storage utilization surcharge, new low-inventory-level fee test, returns processing fee remapped for all other categories, higher AWD processing and transportation fees</td>
<td>Brands with stock older than 180 days, and best sellers that run lean</td>
</tr>
<tr>
<td>March 1, 2027</td>
<td>AWD storage becomes age-based, with a higher rate past 12 months</td>
<td>Brands parking slow inventory in AWD</td>
</tr>
</tbody>
</table>
<h2>Fulfillment Fees From January 15</h2>
<p>Amazon put the average increase at about $0.19 per unit, which it described as roughly 0.8% of the average selling price. The increase is tied to both size tier and price band, and it is far from even.</p>
<table>
<thead>
<tr>
<th>Size tier</th>
<th>Priced under $10</th>
<th>Priced $10 to $50</th>
<th>Priced over $50</th>
</tr>
</thead>
<tbody>
<tr>
<td>Small standard</td>
<td>Up about $0.20</td>
<td>Up about $0.40</td>
<td>Up about $0.70</td>
</tr>
<tr>
<td>Large standard</td>
<td>No change, or up about $0.08 for apparel</td>
<td>Up about $0.12</td>
<td>Up about $0.47</td>
</tr>
</tbody>
</table>
<p>These are averages within each band, so a given SKU can land above or below them depending on its shipping weight. The largest hit falls on small, light items sold above $10, which is where many supplements, beauty products and snacks sit.</p>
<p>Run the arithmetic on your own volume. A small standard-size product at $24 that sells 20,000 units a month picks up about $8,000 a month in added fulfillment cost at $0.40 per unit. The same volume in a large standard-size product at the same price adds about $2,400. Neither figure appears as a new line in Payments. It shows up as a slightly worse margin on every order.</p>
<h3>Low-Price FBA gets narrower</h3>
<p>Low-Price FBA rates are the reduced fulfillment fees Amazon applies automatically to products priced under $10. From January 15, products under $10 in five categories lose that eligibility: Automotive and Powersports, Compact Appliances, Computers, Media, and Musical Instruments and AV Production. If you sell low-priced items in one of those, the increase on those SKUs will be larger than the table above suggests.</p>
<h3>The fuel and logistics surcharge continues</h3>
<p>The 3.5% fuel and logistics surcharge on FBA fulfillment fees stays in place for 2027. It also extends to more services: PanAmericas shipments from January 15, then AWD transportation and Multi-Channel Distribution from February 1. Apply it on top of the new fulfillment fee when you update a cost model.</p>
<h3>Bulky and oversize products get new tiers</h3>
<p>Amazon is replacing the current bulky and extra-large tiers with four bulky tiers (small, medium, large and extra-large) and six oversize tiers (small, medium, large, long, special light and special heavy). A product can change tier on January 15 without anything about the product changing.</p>
<p>Two new handling fees come with the restructure, and they replace the old overmax handling fee:</p>
<ul>
<li><strong>Flat product handling fee.</strong> Reported at $8.40 to $29.53 per unit depending on tier, for items that are very thin on one side and long on another. Think mirrors, mats, folded furniture panels and large framed goods.</li>
<li><strong>Overhang handling fee.</strong> Reported at $3.45 to $10.45 per unit, for items long enough to overhang standard handling equipment.</li>
</ul>
<p>For these products the tier assignment matters more than the rate movement inside a tier. Pull the dimensions Amazon has on file for each large ASIN, compare them with what your packaging spec says, and check which 2027 tier each one maps to. A carton that measures half an inch over a threshold because of a bulging flap costs you on every unit.</p>
<h2>Storage Fees From February 1</h2>
<p>This is the biggest structural change in the package. Until January 31, 2027, FBA storage is billed as a base monthly storage fee, plus an aged inventory surcharge on units older than 180 days, plus a storage utilization surcharge for accounts holding too many weeks of stock relative to sales. From February 1, the storage utilization surcharge is eliminated and the other two merge into one monthly fee that depends on the age of each unit.</p>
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
<td>366 days and older</td>
<td>$7.68 and up, with a per-unit minimum</td>
<td>$7.46 and up, with a per-unit minimum</td>
</tr>
</tbody>
</table>
<p>Those are January to September rates. From October through December each band carries a peak add-on of $1.62 per cubic foot for standard-size products and $0.84 for bulky and oversize.</p>
<p>There are winners here. A brand that turns inventory quickly but holds deep stock on its best sellers was paying the utilization surcharge in 2026 and stops paying it in February. If nothing in your account is older than 180 days, your storage bill should fall.</p>
<p>The losers are brands with a long tail. Under the 2026 rules the surcharge started small at 181 days and climbed month by month. Under the 2027 card, day 181 is a step: a standard-size unit goes from $0.78 to $2.78 per cubic foot overnight. One hundred cubic feet of stock in the 181 to 270 day band costs $278 a month outside peak. Our breakdown of the <a href="https://www.onlinebrandgrowth.com/blog/amazon-aged-inventory-surcharge">aged inventory surcharge and its 2027 replacement</a> compares the two rate cards month by month, and the <a href="https://www.onlinebrandgrowth.com/tools/storage-fee-calculator">OBG storage fee calculator</a> will estimate the charge for a given SKU.</p>
<p>The target follows from that. Nothing should sit at Amazon that will not sell within 180 days of being received. For slow SKUs, that means smaller and more frequent replenishment, a markdown before the cliff, or a removal order while it is still cheaper than three more months of storage.</p>
<h2>The Low-Inventory-Level Fee Becomes a Weekly Test</h2>
<p>The low-inventory-level fee charges a per-unit penalty when a product's stock at Amazon is thin relative to demand. Through January 31, the test looks at days of supply over your trailing 30 and 90 days of sales. From February 1, Amazon checks each FNSKU weekly and charges the fee only when stock was below 28 days of supply measured two ways: against the four weeks of shipments before the check, and against the four weeks after it.</p>
<p>That second condition is the relief. A product that looked thin for a week and was then restocked is less likely to be charged than under the 2026 method. Rates are unchanged for standard-size products, at $0.32 to $1.11 per unit, but the fee now reaches all oversize tiers and appears as its own line in the Payments view, which makes it easier to audit.</p>
<p>Read this change together with the storage change. Amazon is charging you for stock older than 180 days and for stock thinner than 28 days. The profitable zone sits between those two lines, and it rewards steady replenishment over a few large shipments a year. The full mechanics are in our guide to the <a href="https://www.onlinebrandgrowth.com/blog/amazon-low-inventory-level-fee">Amazon low-inventory-level fee</a>.</p>
<h2>Inbound, Returns and AWD</h2>
<p>The remaining changes are smaller, but each one can move a line in your P&amp;L.</p>
<h3>Inbound placement service fee</h3>
<p>The rates do not change. What changes on January 15 is the map. For standard-size shipments, Amazon is reducing the inbound regions from three to two, East and West, with the central locations folded into East. Brands that ship from a single warehouse in the middle of the country should re-run their placement options after that date, because the cheapest split may not be the one they have been choosing. Our post on the <a href="https://www.onlinebrandgrowth.com/blog/amazon-inbound-placement-service-fee">inbound placement service fee</a> covers how the options are priced.</p>
<h3>Returns processing fee</h3>
<p>The fee amounts are not increasing, but they are being remapped to the new size tiers. The new mapping applies to apparel and shoes units shipped from January 15, and to all other categories for units shipped from February 1. Outside apparel and shoes the fee still applies only to returns above a category threshold, so the brands exposed are the ones whose return rate on a specific product sits above the norm for its category. See our guide to the <a href="https://www.onlinebrandgrowth.com/blog/amazon-returns-processing-fee">returns processing fee</a> for the thresholds.</p>
<h3>Amazon Warehousing and Distribution</h3>
<p>From February 1 the AWD processing fee is reported to rise to $1.55 per box and the transportation fee to $1.58 per cubic foot, with the 3.5% surcharge applying to transportation. From March 1, AWD storage becomes age-based and stock held longer than 12 months is billed at a multiple of the standard rate. Our <a href="https://www.onlinebrandgrowth.com/blog/amazon-awd">Amazon AWD guide</a> has the worked cost example.</p>
<h2>How to Re-Model Your Account Before January 15</h2>
<p>You have a little over two weeks before the first date. This is the order we would work in.</p>
<ol>
<li><strong>Export the catalog with Amazon's dimensions and weights.</strong> Use the Fee Preview report in Seller Central, under Reports, then Fulfillment. It shows the size tier and the fee Amazon currently estimates per SKU. Flag every SKU within an inch or an ounce of a tier boundary.</li>
<li><strong>Apply the 2027 fulfillment rate card to each SKU.</strong> Use the rate card on the 2027 US FBA fulfillment fee changes help page, add the 3.5% surcharge, and multiply the per-unit change by trailing 90-day units. Sort by total dollar impact. A handful of SKUs will account for most of it.</li>
<li><strong>Check Low-Price FBA and bulky exposure.</strong> List the under-$10 products in the five affected categories, and every bulky or oversize ASIN with its new tier and any flat product or overhang handling fee.</li>
<li><strong>Age your inventory to February 1.</strong> Open FBA Inventory in Seller Central and use the inventory age columns. For each SKU, work out how many cubic feet will be past 180, 270 and 365 days on February 1, and price them on the new card.</li>
<li><strong>Decide what leaves before the cliff.</strong> For each aged SKU, pick one: discount it, create a removal order, liquidate it, or accept the storage cost. Removals take time to process, so make the call in early January.</li>
<li><strong>Reset replenishment targets.</strong> Set a floor of about four weeks of cover at Amazon on your top sellers and a ceiling well under 180 days on everything else. Share the numbers with whoever places purchase orders, since the fee is decided upstream of Seller Central.</li>
<li><strong>Reprice only where the math demands it.</strong> For SKUs where the combined change takes more than a point or two of margin, test a price increase, a pack-size change or a packaging change that drops a tier. Use the <a href="https://www.onlinebrandgrowth.com/calculator">OBG profit calculator</a> to check contribution per unit at the new fee before and after.</li>
</ol>
<p>A price increase to recover $0.40 can cost more than $0.40 if it pushes the product past a price point shoppers notice. Packaging is often the better fix: a product that sheds an ounce or fits a smaller carton can recover the whole increase for good.</p>
<h2>Frequently asked questions</h2>
<h3>When do the 2027 Amazon FBA fee changes take effect?</h3>
<p>Most US changes, including the new fulfillment fee rate card and size tiers, take effect January 15, 2027. The age-based storage fee, the end of the storage utilization surcharge and the new low-inventory-level fee test start February 1, 2027. AWD storage becomes age-based on March 1, 2027.</p>
<h3>How much are Amazon FBA fulfillment fees going up in 2027?</h3>
<p>Amazon put the average increase at about $0.19 per unit. The change depends on size tier and price: small standard-size products rise by roughly $0.20 to $0.70 per unit, while large standard-size products priced under $10 outside apparel see no change on average.</p>
<h3>Is Amazon removing the storage utilization surcharge in 2027?</h3>
<p>Yes. The storage utilization surcharge is eliminated on February 1, 2027. On the same date the aged inventory surcharge is folded into a single monthly storage fee that rises with the age of each unit.</p>
<h3>What happens to FBA inventory older than 180 days in 2027?</h3>
<p>From February 1, 2027, standard-size inventory aged 181 to 270 days is billed at $2.78 per cubic foot per month outside the October to December peak, up from $0.78 for newer stock. The rate rises to $6.68 from 271 to 365 days.</p>
<h3>Does the inbound placement service fee change in 2027?</h3>
<p>The rates stay the same. From January 15, 2027, Amazon reduces the inbound regions for standard-size shipments from three to two, East and West, which can change which placement option is cheapest for a given ship-from location.</p>
<h2>Get the 2027 Numbers Into Your Plan Before They Reach Your Statement</h2>
<p>The Amazon FBA fee changes for 2027 are manageable for a brand that knows its size tiers, its inventory age and its weeks of cover by SKU, and expensive for one that finds out from the February settlement. Online Brand Growth is a founder-led fractional Amazon operator based in Charlotte, NC, co-founded by Jon Klein and Dan Balda. Our free OBG360™ Amazon Channel Audit of your Seller Central account reviews profitability, fees, inventory, listings, advertising and account health, followed by a free strategy call to go through the findings. <a href="https://app.iclosed.io/e/obg/audit-discovery-call">Book a free discovery call</a> to get the audit started.</p>
`,
}

export default post
