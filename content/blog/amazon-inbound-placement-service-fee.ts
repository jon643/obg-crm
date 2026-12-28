import type { BlogPost } from '@/lib/blog'

// Written by the Claude OBG blog task.

const post: BlogPost = {
  title: `Amazon Inbound Placement Service Fee: How to Cut It`,
  description: `The Amazon inbound placement service fee is charged per unit on FBA shipments. See the three placement options, the five box rule and how to reduce it.`,
  publishDate: '2026-12-14',
  htmlContent: `<p>The Amazon inbound placement service fee is a per-unit charge on FBA shipments that Amazon bills when you ask it to receive your inventory at fewer fulfillment centers than it would choose on its own. Send everything to one location and you pay the highest rate. Split the shipment across the locations Amazon recommends and the fee can drop to zero. The fee applies to standard-size and Large Bulky products, it is set by size tier, weight and destination, and it posts to your account 45 days after the shipment is received. For most brands the real decision is whether the fee costs more or less than the extra freight a split shipment creates.</p>
<p>That delay is why the fee gets missed. Your logistics lead picks the single-destination option in Send to Amazon because it is one bill of lading and one pickup. Six weeks later a line called FBA Inbound Placement Service Fee shows up in Payments, long after anyone remembers which shipment caused it. On a 5,000 unit replenishment the charge can run into four figures, and it never appears on the freight invoice your finance team reviews.</p>
<h2>What the Amazon Inbound Placement Service Fee Is</h2>
<p>Amazon wants inventory positioned close to shoppers before the order arrives. Before 2024 it moved your units between buildings at its own expense after you shipped them in. In its <a href="https://sellingpartners.aboutamazon.com/Update%20to%20US%20referral%20and%20Fulfillment%20by%20Amazon%20fees">December 2023 fee announcement</a>, Amazon said it would start charging for that work, describing the new fee as reflecting its cost of distributing inventory to fulfillment centers close to customers. The fee took effect for shipments created from March 1, 2024, and the first charges landed that April.</p>
<p>At launch, Amazon put the average at $0.27 per unit for standard-size products and $1.58 per unit for Large Bulky products. Those were averages across all sellers and all placement choices. Your own rate depends on the choices below, and Amazon has adjusted the rate card since: in January 2025 it lowered the Large Bulky rates for single-location shipments by an average of $0.58 per unit.</p>
<p>The fee is charged per unit, so it scales with volume the way fulfillment fees do. It is also optional in a narrow sense: Amazon shows a way to pay less, as long as you accept more destinations.</p>
<h2>The Three Inbound Placement Options</h2>
<p>When you build a shipment in Send to Amazon, the workflow presents placement options with the destinations and the estimated fee for each. The names have stayed the same since launch.</p>
<table>
<thead>
<tr>
<th>Option</th>
<th>Where your inventory goes</th>
<th>Placement fee</th>
<th>Usually fits</th>
</tr>
</thead>
<tbody>
<tr>
<td>Minimal shipment splits</td>
<td>The fewest locations, typically one</td>
<td>Highest per-unit rate</td>
<td>Small shipments, single pallets, brands without a freight program</td>
</tr>
<tr>
<td>Partial shipment splits</td>
<td>Typically two or three locations</td>
<td>Reduced per-unit rate</td>
<td>Mid-size replenishments where two or three drops are cheap to arrange</td>
</tr>
<tr>
<td>Amazon-optimized shipment splits</td>
<td>The locations Amazon recommends, typically four or more</td>
<td>No fee when the shipment qualifies</td>
<td>High-volume SKUs shipped in uniform case packs</td>
</tr>
</tbody>
</table>
<p>The fee for the minimal and partial options is not one flat number per tier. It moves with the size tier and shipping weight of the unit and with where Amazon receives the shipment. Sending to a fulfillment center in the West has generally carried a higher rate than sending to one in the East, because Amazon then has to move more of that inventory across the country. The exact figure for each SKU appears in the workflow before you confirm, and that screen is the only quote that counts.</p>
<h3>The five identical boxes rule</h3>
<p>The zero-fee option has a condition that catches brands with wide catalogs. To qualify for Amazon-optimized shipment splits, Amazon requires at least five identical boxes or pallets per item, and each box or pallet must hold the same quantity and the same item mix. Amazon needs matching cartons so that it can send one to each destination.</p>
<p>A shipment of 12 SKUs with two cartons each does not meet that test, even though it is 24 cartons. Neither does a single mixed-SKU carton. When the shipment does not qualify, expect every option the workflow shows to carry a fee. So two brands of the same size can see very different placement costs: one ships six hero SKUs in full master cases, and the other tops up 40 SKUs a few cartons at a time.</p>
<h2>How to Work Out What the Fee Costs You</h2>
<p>The comparison that matters is landed inbound cost per unit: freight plus placement fee, divided by units. The placement fee is only one side of it. Splitting a shipment four ways removes the fee and adds freight, because four small drops cost more per pound than one large one. Sometimes the split wins by a wide margin. Sometimes paying the fee is the cheaper choice.</p>
<p>Here is an illustration with made-up rates, so do not treat the numbers as Amazon's. Say you are sending 2,400 units of a one pound item, and the workflow quotes $0.30 per unit for minimal splits and $0.17 for partial splits.</p>
<ul>
<li><strong>Minimal:</strong> $720 in placement fees, plus one LTL shipment to one fulfillment center.</li>
<li><strong>Partial:</strong> $408 in placement fees, plus freight to two or three fulfillment centers.</li>
<li><strong>Amazon-optimized:</strong> $0 in placement fees, plus freight to four or more fulfillment centers.</li>
</ul>
<p>If the four-way split adds $500 in freight over the single drop, optimized still saves $220. If it adds $900 because two of the destinations are 2,000 miles away and each leg falls below a carrier minimum, paying the $720 is the better call. The answer changes by shipment, so a blanket rule to always split or never split costs money in one direction or the other.</p>
<p>Whatever you choose, put the result into your unit economics. A $0.30 placement fee on a $14 item is about 2% of revenue. Our free <a href="https://www.onlinebrandgrowth.com/calculator">Amazon profit calculator</a> lets you add it alongside referral and fulfillment fees, and the guide to <a href="https://www.onlinebrandgrowth.com/blog/how-to-calculate-contribution-margin">calculating contribution margin</a> shows where inbound costs belong in the math.</p>
<h2>How to Reduce or Avoid the Fee</h2>
<p>These steps are listed in the order we would work through them on an account. The first two cost nothing and settle most of the question.</p>
<ol>
<li><strong>Pull six months of actual charges.</strong> In Seller Central, open the Payments transaction view and filter for the inbound placement service fee, or look for the inbound placement service fee report under Payments in the fulfillment reports. Total it by SKU and by shipment. You need the real dollar figure before deciding how much effort it deserves.</li>
<li><strong>Price all three options on your next shipment.</strong> Build the shipment in Send to Amazon and write down the fee and the destinations for each option before you confirm anything. Then get freight quotes for each set of destinations.</li>
<li><strong>Redesign case packs around five matching cartons.</strong> If a SKU sells 600 units a month and your master case holds 48, a monthly replenishment is 12 or 13 identical cartons and qualifies easily. If your case holds 300, you ship two cartons and never qualify. Smaller master cases on your top sellers can make the zero-fee option available on every replenishment.</li>
<li><strong>Stop sending mixed cartons for your top SKUs.</strong> Mixed-SKU boxes are convenient for a warehouse clearing odds and ends, and they are a common reason a shipment fails the identical-box test. Keep mixed cartons for the long tail and ship volume SKUs in single-SKU cases.</li>
<li><strong>Consolidate the long tail into fewer, larger shipments.</strong> A slow SKU that goes in every week at two cartons will pay the fee every week. Sent every five or six weeks at ten cartons, it may qualify for the optimized split. Check this against your storage costs first.</li>
<li><strong>Use small parcel for split shipments when the cartons are light.</strong> Splitting four ways by LTL means four pallets with four minimum charges. Splitting four ways by small parcel through the Amazon partnered carrier program means cartons priced individually, so the freight penalty for extra destinations is much smaller. For light standard-size goods this is often the cheapest combination.</li>
<li><strong>Look at Amazon Warehousing and Distribution for bulk storage.</strong> Amazon states that <a href="https://sell.amazon.com/programs/warehousing">AWD pricing covers FBA inbound placement</a>, so inventory replenished from AWD into FBA carries no separate placement charge. You pay AWD's storage, processing and transportation rates instead, so compare the full cost per unit before moving volume there.</li>
<li><strong>Check new-product incentives before a launch shipment.</strong> Amazon has waived the placement fee on the first 100 inbounded units of each new parent ASIN that qualifies for the FBA New Selection program. Program terms change from year to year, so confirm the current offer on the Seller Benefits page in Seller Central before you count on it.</li>
</ol>
<h3>When paying the fee is the right call</h3>
<p>Some shipments should go to one location with the fee paid. A single pallet cannot be split without breaking it down. A launch shipment that needs to be in stock by a fixed date is safer as one delivery with one appointment than as four. A brand whose warehouse sits near the receiving fulfillment center may find that a single local drop plus the fee beats any cross-country split. The goal is the lowest landed cost per unit at an acceptable level of risk, and sometimes that includes a fee.</p>
<h2>Mistakes That Add Cost on Top of the Fee</h2>
<h3>Splitting, then missing a destination</h3>
<p>If you choose a split to avoid the fee, you have to deliver every part of it. Amazon charges an inbound defect fee when a shipment arrives at the wrong location, or when part of a multi-destination plan is deleted or never sent. If your warehouse or 3PL cannot reliably execute four separate shipments with the right labels on the right cartons, the optimized option is a risk, and a partial split may be the realistic ceiling.</p>
<h3>Letting the split run you out of stock</h3>
<p>Four destinations means four receiving timelines. One building may check in your cartons in three days while another takes two weeks. Until the slowest location receives, part of your inventory is not available for sale, and shoppers far from the stocked buildings may see slower delivery promises. Plan split shipments with more lead time than single-destination ones, and read this alongside our guides to <a href="https://www.onlinebrandgrowth.com/blog/amazon-inventory-planning">Amazon inventory planning</a> and <a href="https://www.onlinebrandgrowth.com/blog/amazon-fba-capacity-limits-explained">FBA capacity limits</a>, because larger, less frequent shipments also draw down capacity faster.</p>
<h3>Leaving the choice to whoever builds the shipment</h3>
<p>In many companies the placement option is picked by a warehouse coordinator or a 3PL clerk who is measured on getting freight out the door. That person will choose one destination every time. Write the decision down as a rule: which SKUs ship optimized, which ship minimal, and what freight premium justifies paying the fee. If you use a prep center, ask how it selects the option and whether it passes the fee through to you. Our overview of <a href="https://www.onlinebrandgrowth.com/blog/prep-center-fba">FBA prep centers</a> covers the other questions to ask.</p>
<h3>Never auditing the charge</h3>
<p>Because the fee posts 45 days after receipt, it does not line up with the month the shipment went out. Add it to the fee review you already run. The inbound placement line belongs next to storage, removals and reimbursements in the list of <a href="https://www.onlinebrandgrowth.com/blog/amazon-seller-central-reports-to-check-weekly">Seller Central reports to check weekly</a>, and a monthly total by SKU is enough to spot a SKU that has started paying far more than its neighbors.</p>
<h2>What to Expect From the Fee in 2027</h2>
<p>Amazon announced its 2027 US fee changes on November 5, 2026, with most changes taking effect January 15, 2027. The headline items were an average FBA fulfillment fee increase of about $0.19 per unit, a single age-based storage rate that replaces the separate aged inventory surcharge from February 1, 2027, and a narrower low-inventory-level fee that applies only below 28 days of supply. The announcement did not introduce a new structure for inbound placement.</p>
<p>Rate cards do get revised each January, though, so re-run the comparison in step two after January 15. The storage change matters to this decision as well. If you start sending larger, less frequent shipments to qualify for the optimized split, units will sit longer, and under an age-based storage rate that has a price. Our <a href="https://www.onlinebrandgrowth.com/tools/storage-fee-calculator">FBA storage fee calculator</a> gives you a quick estimate of what the extra weeks of cover cost.</p>
<h2>Frequently asked questions</h2>
<h3>How much is the Amazon inbound placement service fee?</h3>
<p>It depends on the product's size tier and weight, the placement option you choose and where Amazon receives the shipment. When the fee launched in 2024, Amazon said it averaged $0.27 per unit for standard-size products and $1.58 per unit for Large Bulky products. The rate for your SKU is shown in the Send to Amazon workflow before you confirm a shipment.</p>
<h3>How do I avoid the Amazon inbound placement fee?</h3>
<p>Choose Amazon-optimized shipment splits and send the shipment to every location Amazon assigns. To qualify, the shipment needs at least five identical boxes or pallets per item, each with the same quantity and item mix. Inventory replenished into FBA from Amazon Warehousing and Distribution also has no separate placement charge.</p>
<h3>When does Amazon charge the inbound placement fee?</h3>
<p>Amazon charges the fee 45 days after the shipment is received. It appears in your Payments transactions as an FBA inbound placement service fee, separate from carrier charges.</p>
<h3>Is it cheaper to split an FBA shipment or pay the placement fee?</h3>
<p>It depends on freight. Splitting removes or reduces the placement fee and raises transportation cost, because several small deliveries cost more per pound than one large one. Compare freight plus placement fee per unit for each option on a typical shipment before setting a rule.</p>
<h3>What happens if I pick Amazon-optimized splits and send everything to one warehouse?</h3>
<p>Amazon can charge an inbound defect fee for shipments that are misrouted or for parts of a shipment plan that are deleted or never sent. You should only choose a split you can deliver in full.</p>
<h2>Find Out What Inbound Is Costing You</h2>
<p>The Amazon inbound placement service fee is one of several charges that sit outside the fulfillment fee and quietly reduce margin, and most brands have never totaled it by SKU. Online Brand Growth is a founder-led fractional Amazon operator based in Charlotte, NC, co-founded by Jon Klein and Dan Balda. Our free OBG360™ Amazon Channel Audit of your Seller Central account reviews your fees and inbound setup alongside your listings, advertising and account health, followed by a free strategy call to go through what we found. <a href="https://app.iclosed.io/e/obg/audit-discovery-call">Book a free discovery call</a> to get the audit started.</p>
`,
}

export default post
