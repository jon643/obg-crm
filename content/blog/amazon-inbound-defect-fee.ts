import type { BlogPost } from '@/lib/blog'

// Written by the Claude OBG blog task.

const post: BlogPost = {
  title: `Amazon Inbound Defect Fee: Triggers, Rates and How to Avoid It`,
  description: `The Amazon inbound defect fee is charged per unit when FBA shipments are misrouted, deleted or abandoned. See the triggers, rates, deadlines and fixes.`,
  publishDate: '2027-01-02',
  htmlContent: `<p>The Amazon inbound defect fee is a per-unit charge on FBA inventory that did not reach Amazon the way your approved shipping plan said it would. It applies when a shipment is misrouted to the wrong fulfillment center, deleted after you approved the plan, or abandoned, meaning it arrived too late or never arrived. For shipments created on or after January 15, 2026, the reported rate for standard-size products runs from $0.32 to $1.74 per unit depending on size and weight, with bulky items higher. You avoid it by sending every shipment in the plan, to the address on the label, inside Amazon's arrival deadlines.</p>
<p>Most brands learn about the fee from a settlement, weeks after the mistake. The warehouse skipped one of four shipments because it was only six cartons. A freight forwarder consolidated two destinations into one delivery. A shipping tool created a plan, someone changed their mind, and the plan sat open until Amazon closed it. None of that feels like a billable event on the day it happens, and the charge lands under service fees where nobody on the finance side knows what it refers to.</p>
<h2>What the Inbound Defect Fee Is</h2>
<p>Amazon introduced the fee in 2024 alongside the FBA inbound placement service fee. The two work as a pair. The placement fee prices your choice of how many locations to ship to: fewer locations costs more per unit, and an Amazon-optimized split can cost nothing. The defect fee is what keeps that choice honest. Without it, a seller could select the free optimized split, ship only the convenient part, and leave Amazon to rebalance the rest.</p>
<p>So Amazon holds you to the plan you approved. When the inventory that shows up does not match it, the units involved are flagged as a defect on the shipment and billed per unit. If you have not set your placement strategy yet, start with our guide to the <a href="https://www.onlinebrandgrowth.com/blog/amazon-inbound-placement-service-fee">Amazon inbound placement service fee</a>, because the split you pick there decides how exposed you are here.</p>
<h2>What Triggers an Inbound Defect</h2>
<p>Amazon documents the rules on two Seller Central help pages, titled Inbound defect fees and Deleted, misrouted, and incomplete shipments.</p>
<table>
<thead>
<tr>
<th>Defect</th>
<th>What happened</th>
<th>Deadline that applies</th>
<th>Typical cause</th>
</tr>
</thead>
<tbody>
<tr>
<td>Misrouted shipment</td>
<td>Cartons were delivered to a different fulfillment center than the one named in the plan</td>
<td>None. It is a defect on arrival</td>
<td>Labels swapped between pallets, a forwarder combining destinations, a carrier delivering to the wrong dock</td>
</tr>
<tr>
<td>Deleted shipment</td>
<td>A shipment was deleted or canceled after the plan was approved</td>
<td>None. It is a defect when deleted</td>
<td>Plans created to check placement fees or quantities, then dropped</td>
</tr>
<tr>
<td>Abandoned shipment</td>
<td>A shipment in the plan was never sent, or arrived after the window closed</td>
<td>45 days from creation for domestic shipments, 75 days for international ones</td>
<td>Production delays, customs holds, a shipment forgotten at the 3PL</td>
</tr>
<tr>
<td>Incomplete multi-destination plan</td>
<td>Some shipments in a split arrived and the others did not</td>
<td>Remaining shipments are due within 30 days of the first one being received</td>
<td>Small legs of an optimized split that the warehouse decided were not worth a truck</td>
</tr>
</tbody>
</table>
<p>An Amazon moderator put the rule plainly in the Seller Forums article <a href="https://sellercentral.amazon.com/seller-forums/discussions/t/8eb6e29c-ea59-4a5d-b3e4-c40ebd2d85d3">Sailing Smoothly: Avoid Abandoned Shipment Fees on Amazon</a>: if you ignore, delete or abandon any shipment in the plan, it generates an abandoned shipment defect. That holds whether the plan was built in Send to Amazon, through the API or by a third-party tool.</p>
<p>Amazon has posted temporary peak season extensions for international shipments in the past, so check the current numbers on the help page before you plan a long ocean transit around them.</p>
<h2>How Much the Fee Costs</h2>
<p>The fee is charged per affected unit and scales with size tier and shipping weight. For shipments created on or after January 15, 2026, misrouted, deleted and abandoned units share one rate card. The standard-size rates below are the figures reported from Amazon's Inbound defect fees page. Confirm them against the rate card in your own Seller Central account before they go into a model.</p>
<ul>
<li><strong>Small standard, 16 oz or less:</strong> $0.32 per unit</li>
<li><strong>Large standard, 12 oz or less:</strong> $0.38 per unit</li>
<li><strong>Large standard, over 12 oz to 1.5 lb:</strong> $0.46 per unit</li>
<li><strong>Large standard, over 1.5 lb to 3 lb:</strong> $0.59 per unit</li>
<li><strong>Large standard, over 15 lb to 20 lb:</strong> $1.74 per unit, the top of the standard-size range</li>
</ul>
<p>Bulky products are billed on their own scale, which starts above a dollar per unit and reaches several dollars for the heaviest items.</p>
<p>Say an optimized plan splits 4,800 units of a one-pound product across four fulfillment centers, and the 1,200-unit leg to the fourth location never leaves your warehouse. At $0.46 per unit, that leg costs $552 in defect fees, and the inventory is still sitting on your floor waiting for a new plan.</p>
<p>There is a second cost. According to Amazon's forum guidance, the placement fee on the plan is recalculated based on what you sent. An Amazon-optimized plan with only one completed shipment is charged the minimal shipment splits rate, the most expensive option on the placement fee card. A brand that chose the free split and executed a quarter of it can end up paying more than if it had selected a single destination on day one.</p>
<p>If your margin model only carries referral and fulfillment fees, add a realistic inbound cost per unit in the <a href="https://www.onlinebrandgrowth.com/calculator">OBG profit calculator</a> and see what a careless quarter of inbound does to contribution per unit.</p>
<h3>What changes in 2027</h3>
<p>Amazon's 2027 US fee announcement changes the ground under this fee more than the fee itself. From January 15, 2027, standard-size shipments are planned across two inbound regions, East and West, instead of three, and the bulky size tiers are renamed and split. Amazon said existing placement fee rates do not change.</p>
<p>Your usual split options may look different the first time you build a plan after January 15, so re-check which option is cheapest for your ship-from location. Any product that moves into a new bulky tier should be looked up on the current defect fee rate card. The full calendar is in our breakdown of the <a href="https://www.onlinebrandgrowth.com/blog/amazon-fba-fee-changes-2027">Amazon FBA fee changes for 2027</a>.</p>
<h2>Why Brands Get Charged Without Noticing</h2>
<h3>The 3PL treats the plan as a suggestion</h3>
<p>Warehouse teams are measured on getting product out the door. A split that sends 40 cartons to one building and three cartons to another looks inefficient from the dock, so the three cartons ride along with the big shipment or wait for the next order. The first choice is a misrouted shipment and the second is an abandoned one. If you are choosing or reviewing a prep partner, our guide to working with an <a href="https://www.onlinebrandgrowth.com/blog/prep-center-fba">FBA prep center</a> covers what to put in writing.</p>
<h3>Software creates plans nobody ships</h3>
<p>Inventory and shipping tools that connect through the API can create a plan each time someone requests a quote or previews a split. Amazon's guidance is direct on this point. If you use a third-party integration, contact the provider, because the tool may be abandoning shipments without your knowledge. An approved plan is a commitment, even when software approved it.</p>
<h3>Transit time eats the window</h3>
<p>A domestic shipment that is created on the first of the month and leaves the factory three weeks later has already used half of its 45 days. International shipments have 75 days, which sounds generous until a container is pulled for a customs exam. Sellers in Amazon's forums have reported large defect charges that trace back to customs holds they had no way to speed up.</p>
<h2>How to Find and Dispute Inbound Defects</h2>
<h3>Finding them in Seller Central</h3>
<p>Amazon flags the problem on the shipment before the money moves, so a weekly look catches most of it. Add these checks to the routine in our list of <a href="https://www.onlinebrandgrowth.com/blog/amazon-seller-central-reports-to-check-weekly">Seller Central reports to check weekly</a>.</p>
<ol>
<li><strong>Open the Shipping Queue.</strong> Go to Inventory, then Shipments. Any shipment with an issue shows a View problems link next to it.</li>
<li><strong>Read the Problems tab.</strong> Click View problems to reach the Shipment summary page, open the Problems tab, then click View Details on each affected item. It tells you which defect Amazon recorded and how many units it covers.</li>
<li><strong>Look for open plans.</strong> Sort the queue by creation date and find anything older than three weeks that has not shipped. Those are your future abandoned shipments.</li>
<li><strong>Match the charge in Payments.</strong> The fee posts to your Payments transactions as a service fee. The FBA inbound placement service fees report, under Reports, Fulfillment, Payments, breaks placement charges down by shipping plan, shipment and SKU, which helps you tie a recalculated placement fee back to the plan that caused it.</li>
<li><strong>Log it by cause.</strong> Record the shipment ID, defect type, units, fee and who was responsible. After two months the pattern is obvious, and it usually points at one warehouse, one tool or one person.</li>
</ol>
<h3>Disputing a fee</h3>
<p>Amazon does reverse defects that it recorded in error, such as a carrier delivering to the wrong building with correct labels on every carton. The process runs through the shipment record.</p>
<ol>
<li><strong>Act inside the window.</strong> Amazon staff have told sellers in the forums that they have 30 days to dispute a shipment problem, and that an investigation into defect fees can be requested if it is submitted within 30 days of the shipment problem notification. The help page has since been reported with a longer window. Treat 30 days as your working deadline.</li>
<li><strong>Collect proof first.</strong> Pull the bill of lading or tracking for each shipment, the signed proof of delivery showing the delivery address, photos of the FBA box ID labels on the cartons, and the packing list. For a deleted-shipment defect, gather evidence that nothing shipped and when the plan was canceled.</li>
<li><strong>Submit the dispute on the shipment.</strong> From the Problems tab, open View Details on the item and use the Submit dispute tab. State what the plan required, what was delivered and which document proves it.</li>
<li><strong>Answer follow-ups fast.</strong> Amazon may ask for more information, and the forum guidance gives you 7 days to provide it. A dispute that stalls on an unanswered request is closed.</li>
</ol>
<p>Be realistic about the odds. Sellers who post about these disputes report mixed results, and a defect that was your warehouse's doing will stand. When the shipment did arrive and units are missing or miscounted, that is a different claim, covered in our guide to <a href="https://www.onlinebrandgrowth.com/blog/amazon-fba-reimbursements">Amazon FBA reimbursements</a>.</p>
<h2>How to Prevent Inbound Defects</h2>
<ol>
<li><strong>Pick a split your operation can execute.</strong> If your warehouse cannot reliably build four separate shipments with the right labels on the right cartons, choose fewer destinations and pay the placement fee. A known fee beats a defect fee plus a recalculated one.</li>
<li><strong>Approve plans only when the goods are ready.</strong> Create the plan when inventory is packed or within days of it. The 45-day clock starts at creation, so a plan made early is burning time you may need for transit.</li>
<li><strong>Give one person ownership of the Shipping Queue.</strong> Every approved plan needs a named owner who confirms each shipment was picked up and later received.</li>
<li><strong>Write the rule into your 3PL agreement.</strong> Spell out that every shipment in a plan ships to its own labeled destination, that no cartons are combined across shipment IDs, and that defect fees caused by the warehouse are charged back to it.</li>
<li><strong>Audit your tools.</strong> Ask any software with API access whether it approves plans automatically, and turn that off where you can. Use drafts for what-if checks.</li>
<li><strong>Cancel the right way when plans change.</strong> On a multi-destination plan you generally cannot drop one shipment and keep the rest. If nothing has shipped, cancel the whole plan and rebuild it. If part has shipped, send the remainder.</li>
<li><strong>Buffer international freight.</strong> Create the plan as late as your forwarder allows, and consider routing imports through a domestic warehouse or Amazon Warehousing and Distribution so the final leg into FBA is short and predictable.</li>
</ol>
<h2>Frequently asked questions</h2>
<h3>What is the Amazon FBA inbound defect fee?</h3>
<p>It is a per-unit fee Amazon charges when FBA inventory does not arrive according to the approved shipping plan. The triggers are shipments that are misrouted to the wrong fulfillment center, deleted after plan approval, or abandoned by arriving late or never arriving.</p>
<h3>How much is the Amazon inbound defect fee per unit?</h3>
<p>For shipments created on or after January 15, 2026, reported rates for standard-size products range from $0.32 per unit for small standard items to $1.74 per unit for large standard items over 15 lb. Bulky products are charged more. Check the rate card in Seller Central for your size tier.</p>
<h3>How long do I have to deliver an FBA shipment before it counts as abandoned?</h3>
<p>Domestic shipments must arrive within 45 days of the shipment being created, and international shipments within 75 days. On a multi-destination plan, the remaining shipments must arrive within 30 days of the first shipment being received.</p>
<h3>Can I delete an FBA shipment without paying an inbound defect fee?</h3>
<p>Deleting or canceling a shipment after the plan is approved is one of the listed defects, so it can be charged. Use draft plans to compare options, and approve a plan only when you intend to ship all of it.</p>
<h3>Can I dispute an inbound defect fee on Amazon?</h3>
<p>Yes. Open the shipment from the Shipping Queue, click View problems, open the Problems tab and use the Submit dispute tab with proof of delivery and label photos. Amazon staff have cited a 30-day window from the shipment problem notification, so file early.</p>
<h2>Stop Paying for Shipments That Never Arrived</h2>
<p>The Amazon inbound defect fee is one of the few FBA fees that is almost entirely within your control, and it is usually a symptom of a loose handoff between purchasing, the warehouse and whoever builds shipping plans. Online Brand Growth is a founder-led fractional Amazon operator based in Charlotte, NC, co-founded by Jon Klein and Dan Balda. Our free OBG360 audit of your Seller Central account looks at inbound and logistics costs along with profitability, advertising, listings and account health, followed by a free strategy call to walk through what we found. <a href="https://app.iclosed.io/e/obg/audit-discovery-call">Book a free discovery call</a> to get the audit started.</p>
`,
}

export default post
