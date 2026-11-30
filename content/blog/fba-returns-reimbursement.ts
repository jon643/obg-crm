import type { BlogPost } from '@/lib/blog'

// Auto-generated from Outrank webhook (article id: 9138fbb4-2dd8-4af8-9f68-0606f9f8b754).
// Do not hand-edit; re-publish in Outrank to update.

const post: BlogPost = {
  title: `FBA Returns Reimbursement: Claim Windows and Missed Money`,
  description: `Learn how FBA returns reimbursement works: claim windows, eligible units, report statuses, expected payouts and how to recover missed Amazon credits.`,
  publishDate: '2026-11-30',
  htmlContent: `<p>A customer-return reimbursement claim can be submitted no sooner than <strong>60 days</strong> and no later than <strong>120 days</strong> after the customer refund or replacement. File outside that window and the recovery is gone, however clean your documentation is.</p>
<p>Returns are not a rounding error. Returns cost retailers approximately <strong>$890 billion globally in 2024</strong>, according to National Retail Federation data reported by <a href="https://www.nbcdfw.com/news/business/money-report/easy-returns-cause-big-trouble-for-amazon-sellers-but-return-rates-show-signs-of-slowing/3868816/">NBC 5 DFW</a>. For an Amazon seller, that pressure arrives as refunds you funded, units that came back unsellable, and stock that never came back at all.</p>
<p>The error that costs the most is rarely a missing claim. It&#39;s treating each refund as one event instead of three linked records: the refund, the return disposition, and the credit that eventually posts. Match those three by Amazon order ID and most of the missed money surfaces on its own.</p>
<h2>Customer Return Claim Windows at a Glance</h2>
<p>The window opens on day 60 and closes on day 120. Everything before day 60 belongs to the customer and the fulfillment center. Amazon&#39;s <a href="https://sellercentral.amazon.com/help/hub/reference/external/G200213130?language=en_US">FBA customer-return reimbursement policy</a> runs the clock from the refund or replacement date, not from the order date and not from the day you notice the gap.</p>
<p>Day 0 is the moment Amazon issues the refund or replacement. In the United States, most customers can request a return within <strong>30 days</strong> of receiving an eligible FBA item. After the refund, the fulfillment center generally has up to <strong>60 days</strong> to receive and evaluate the returned unit. If the buyer keeps the refund and never sends the item back inside that period, Amazon will, in most cases, charge the customer and reimburse the seller. That&#39;s why day 60 is the earliest sensible filing date: before it, nothing has gone wrong yet.</p>
<p>The policy update effective <strong>October 23, 2024</strong> hardened this into a rule. Sellers must wait at least 60 days after the refund or replacement before submitting a customer-return claim, and claims generally must be filed no later than <strong>120 days</strong> after that date. That creates a defined 60-to-120-day filing window, and the timing cuts both ways.</p>
<blockquote>
<p><strong>Practical rule:</strong> A claim filed on day 45 isn&#39;t a fast claim, it&#39;s an ineligible one. A claim filed after day 120 is money you decided to leave behind.</p>
</blockquote>
<p>The cost of getting it wrong is asymmetric. An early filing gets bounced, and if you don&#39;t track the rejection you may never re-file. A late filing forfeits recovery outright, and no amount of supporting documentation reopens it. This window is written for the US program, so confirm the equivalent dates in Seller Central before you copy the same calendar onto a UK, German or Canadian account.</p>
<table>
<thead>
<tr>
<th>Day</th>
<th>Milestone</th>
<th>What you do</th>
</tr>
</thead>
<tbody><tr>
<td>Day 0</td>
<td>Customer receives refund or replacement</td>
<td>Log the refund date and Amazon order ID</td>
</tr>
<tr>
<td>Day 0 to 30</td>
<td>Customer can request a return in the US</td>
<td>Monitor returns, no claim is open yet</td>
</tr>
<tr>
<td>Day 60</td>
<td>Earliest date to submit a customer-return claim. If the unit has not returned, Amazon typically charges the customer and reimburses the seller</td>
<td>Check return status and disposition, then queue eligible claims</td>
</tr>
<tr>
<td>Day 60 to 120</td>
<td>Claim window is open</td>
<td>Submit each documented, eligible claim</td>
</tr>
<tr>
<td>Day 120</td>
<td>Last day to file a customer-return claim</td>
<td>Filing after this date forfeits recovery</td>
</tr>
</tbody></table>
<p>Export every refund from the last 120 days with its order ID and refund date, then put a day-60 and a day-120 date on each row. If you want the buyer-facing side of this, our breakdown of <a href="https://www.onlinebrandgrowth.com/blog/amazons-return-policy/">Amazon&#39;s return policy</a> covers the 30-day request window and what customers see.</p>
<h2>Which Returned Units Amazon Reimburses</h2>
<p>Amazon decides eligibility on disposition, not on whether the refund hurt you. When a unit reaches a fulfillment center within 60 days of the customer refund, Amazon <a href="https://sellercentral.amazon.com/help/hub/reference/external/G9N934L7Y4SFWPJ4">evaluates the item&#39;s condition</a> first. A sellable unit goes back into your inventory with no reimbursement. An unsellable unit gets assessed for responsibility. The identical refund therefore ends as a cash credit in one case and as returned stock in another, and the report row is the only place that distinction shows up.</p>
<p><img src="https://cdnimg.co/13b9acdf-56f8-4f76-98b5-6695e45942c4/2be4abce-b574-4170-88a7-d1139dd573ce/fba-returns-reimbursement-eligibility-chart.jpg" alt="A chart explaining which FBA returns are eligible or not eligible for Amazon inventory reimbursement claims."></p>
<p><strong>The eligible side</strong></p>
<ul>
<li><strong>Unsellable because of Amazon.</strong> When Amazon caused the condition, it reimburses and keeps the unit out of your inventory.</li>
<li><strong>Never returned.</strong> If the customer doesn&#39;t send the item back within 60 days, Amazon will, in most cases, charge the customer and reimburse the seller.</li>
<li><strong>Lost or damaged in custody.</strong> A unit lost or damaged while in Amazon&#39;s hands, where Amazon is the responsible party, falls under Customer Return or another applicable reimbursement type.</li>
</ul>
<p><strong>The side that gets denied</strong></p>
<ul>
<li><strong>Sellable returns.</strong> Back to inventory, no credit, no claim.</li>
<li><strong>Refunds on non-returnable products.</strong> These generally sit outside standard FBA reimbursement eligibility even when Amazon refunds the buyer in full.</li>
<li><strong>Damage the customer caused.</strong> Amazon isn&#39;t the responsible party, so the loss is yours.</li>
<li><strong>Anything outside the window.</strong> Before day 60 or after day 120, merit is irrelevant.</li>
</ul>
<table>
<thead>
<tr>
<th>Scenario</th>
<th>Reimbursable</th>
<th>Basis</th>
</tr>
</thead>
<tbody><tr>
<td>Unsellable unit, Amazon caused the condition</td>
<td>Yes</td>
<td>Amazon reimburses and does not return the unit to inventory</td>
</tr>
<tr>
<td>Customer never returns item within 60 days</td>
<td>Yes</td>
<td>Amazon in most cases charges the customer and reimburses the seller</td>
</tr>
<tr>
<td>Lost or damaged in Amazon custody, Amazon responsible</td>
<td>Yes</td>
<td>Customer Return or other reimbursement type applies</td>
</tr>
<tr>
<td>Sellable return</td>
<td>No</td>
<td>Unit goes back to inventory without reimbursement</td>
</tr>
<tr>
<td>Refund on non-returnable product</td>
<td>No</td>
<td>Generally outside standard FBA reimbursement eligibility</td>
</tr>
<tr>
<td>Damage caused by customer or unit condition</td>
<td>No</td>
<td>Amazon is not the responsible party</td>
</tr>
<tr>
<td>Claim filed before day 60 or after day 120</td>
<td>No</td>
<td>Outside the claim window</td>
</tr>
</tbody></table>
<p>Run four questions against every refunded SKU: was the item returnable, did it come back, is it sellable now, and who caused any damage. A refund that fails that filter is not automatically a missed claim. It&#39;s often a recovery question that belongs in resale or liquidation tracking rather than the claims queue.</p>
<p>One more filter is worth adding before you blame Amazon for a spike in unsellable units. If your return rate is climbing because of abuse rather than genuine dissatisfaction, <a href="https://disputely.com/blog/what-is-a-fraudulent-return">detect and prevent return abuse</a> is the more useful read than another claims export.</p>
<h2>Customer Returns Statuses and What They Mean</h2>
<p>The <strong>FBA Customer Returns report</strong> is the operational record, and every row carries a status that tells you whether stock or money is coming back. Amazon&#39;s <a href="https://sellercentral.amazon.com/help/hub/reference/external/200453320?locale=en-US">listed statuses</a> separate outcomes that look similar on a dashboard and behave nothing alike in your P&amp;L.</p>
<p>Start with the stock outcomes. <strong>Unit returned to inventory</strong> means a sellable unit is back in stock and no reimbursement is coming. <strong>Pending repackaging</strong> and <strong>Repackaged successfully</strong> describe a unit moving through repackaging and back into sellable condition. Both are stock events, not cash events, and neither belongs in your recovered-revenue column.</p>
<p><strong>Reimbursed</strong> is the one you&#39;re waiting for. Amazon approved the credit and the unit was not returned to inventory. Amazon advises allowing about five days for the reimbursement to post, so don&#39;t open a case on day two.</p>
<p>Then there&#39;s the disposal group: <strong>To be auto-removed</strong>, <strong>Immediate disposal</strong>, <strong>Immediate donation</strong> and <strong>Immediate liquidation</strong>. These happen under your account&#39;s automated settings. None of them is a reimbursement, and any recovery depends on claim eligibility or on liquidation proceeds. A donated or disposed unit returns no money at all. Only liquidation produces proceeds, and only a filed claim produces a reimbursement credit. <strong>Policy-related disposal</strong> needs its stated reason read before you assume the unit had value worth chasing.</p>
<blockquote>
<p><strong>Watch your auto settings:</strong> an unsellable unit that gets auto-removed, donated or liquidated while your claim window is still open is money you chose not to collect.</p>
</blockquote>
<table>
<thead>
<tr>
<th>Status</th>
<th>What It Means</th>
<th>Next Action</th>
</tr>
</thead>
<tbody><tr>
<td>Unit returned to inventory</td>
<td>Sellable unit is back in stock; no reimbursement</td>
<td>Confirm the quantity in inventory</td>
</tr>
<tr>
<td>Reimbursed</td>
<td>Amazon approved the credit; the unit was not returned to inventory</td>
<td>Allow about 5 days, then match the credit in the Reimbursements report</td>
</tr>
<tr>
<td>Pending repackaging</td>
<td>Unit is waiting for repackaging</td>
<td>Watch for Repackaged successfully or a disposal status</td>
</tr>
<tr>
<td>Repackaged successfully</td>
<td>Unit was repackaged and is sellable again</td>
<td>Confirm the inventory increase</td>
</tr>
<tr>
<td>To be auto-removed</td>
<td>Unsellable unit is set for removal under account settings</td>
<td>Decide whether a claim is still open before removal</td>
</tr>
<tr>
<td>Immediate disposal</td>
<td>Unit was disposed of</td>
<td>Check claim eligibility before day 120</td>
</tr>
<tr>
<td>Immediate donation</td>
<td>Unit was donated under account settings; no money comes back</td>
<td>Record nothing: no reimbursement, no recovery value</td>
</tr>
<tr>
<td>Immediate liquidation</td>
<td>Unit was sold through liquidation</td>
<td>Record the proceeds as recovery value</td>
</tr>
<tr>
<td>Policy-related disposal</td>
<td>Unit was disposed of for a policy reason</td>
<td>Review the stated reason before assuming any value</td>
</tr>
</tbody></table>
<p>Booking a donated unit as recovery inflates the recovered-revenue line with cash that never arrived. Count it a few dozen times a month and your reimbursement reconciliation stops matching your bank deposits, which defeats the point of running the reconciliation at all.</p>
<p>The habit that prevents most of these mistakes is simple: a unit becoming sellable is not the same as a unit being reimbursed. Reconcile the Customer Returns report against the Reimbursements report, not against the refunds view. Each refunded SKU should end in exactly one of three places: back in inventory, credited in the Reimbursements report, or written off with a documented reason. Any row that ends in none of the three is your claims queue.</p>
<h2>How to Calculate Your Expected Payout</h2>
<p>Start with the formula, because it settles most arguments about whether a credit was short. Expected reimbursement equals the <strong>customer refund amount</strong>, or the replacement-item price from the original order, <strong>less applicable fees</strong>. It is not your landed cost, and it is not the advertised selling price.</p>
<p><img src="https://cdnimg.co/13b9acdf-56f8-4f76-98b5-6695e45942c4/b7bd8d13-5f4e-4b75-982b-0b043fc04582/fba-returns-reimbursement-business-calculator.jpg" alt="A woman calculating business expenses at her desk with cardboard shipping boxes stacked nearby."></p>
<p>Amazon states that reimbursement value for a customer-return claim is based on the refund amount or replacement-item price from the original FBA order, <a href="https://sellercentral.amazon.com/gp/help/external/G200213130">less applicable fees</a>. Take a $40.00 order refunded in full where the original settlement shows $9.40 in fees. The expected credit is <strong>$30.60</strong> if the claim qualifies. A credit that lands at $30.60 is correct, not short, and chasing it wastes everyone&#39;s time.</p>
<h3>Run the check at order level</h3>
<p>Work through the original Amazon order ID, the refund or replacement value, the fee lines from that order&#39;s settlement, the SKU and the quantity. Compare your calculated figure with what posts in the Reimbursements report. Order-level is the only granularity that catches a credit posted against the wrong SKU or a partial credit split across two entries.</p>
<iframe width="100%" style="aspect-ratio: 16 / 9;" src="https://www.youtube.com/embed/xnUSJsZbhDQ" frameborder="0" allow="autoplay; encrypted-media" allowfullscreen></iframe>

<h3>Split returnable from non-returnable</h3>
<p>Non-returnable products are a separate exception. Sellers are not reimbursed for refunds issued on non-returnable products under standard FBA reimbursement eligibility, so those orders should never enter your recoverable forecast. Segment every calculation by returnable status before you apply a recovery rate.</p>
<p>A single blanket recovery percentage hides all of this and misstates profit. If you want to see how fee lines flow into net margin per unit, our <a href="https://www.onlinebrandgrowth.com/blog/amazon-fba-fees/">Amazon FBA fees breakdown</a> maps the deductions that sit between the refund value and the credit, and the free Amazon profit calculator models referral, fulfillment, storage, inbound placement, ads and COGS so the expected payout lines up with your P&amp;L.</p>
<h2>Reimbursement Types and Reversals Explained</h2>
<p>The <strong>Reimbursements report</strong> itemizes every credit, both the ones Amazon generated automatically and the ones you requested. For anything tied to a customer refund, the <strong>Amazon order ID</strong> is the key that traces the credit back to the original transaction, which is why every reconciliation you build should start there.</p>
<p>Amazon&#39;s <a href="https://sellercentral.amazon.com/help/hub/reference/external/G200732720">reimbursement type definitions</a> separate Customer Return from the other categories, and that matters when you&#39;re deciding whether a gap is a claims problem or a fee problem. Approved credits post to the account after processing, so a reimbursement can sit in an approved state for a stretch before it appears against the order. Treat that lag as normal and match on posting date when you reconcile, not the approval date.</p>
<table>
<thead>
<tr>
<th>Reimbursement Type</th>
<th>What It Covers</th>
<th>What to Check</th>
</tr>
</thead>
<tbody><tr>
<td>Customer Return</td>
<td>Units lost or damaged during the return process when Amazon is responsible</td>
<td>Order ID, SKU and posting date</td>
</tr>
<tr>
<td>Damage Warehouse</td>
<td>Damage inside the fulfillment center</td>
<td>SKU and quantity against your inventory records</td>
</tr>
<tr>
<td>Lost Inbound</td>
<td>Units lost on the way into the fulfillment center</td>
<td>Shipment ID and quantity received</td>
</tr>
<tr>
<td>Lost Warehouse</td>
<td>Units lost inside the fulfillment center</td>
<td>SKU and quantity against your inventory records</td>
</tr>
<tr>
<td>Fee Correction</td>
<td>A fee error corrected</td>
<td>The corrected fee line and its date</td>
</tr>
<tr>
<td>Customer Service Issue</td>
<td>A credit from a service decision</td>
<td>The case reference and the order ID</td>
</tr>
<tr>
<td>Damage Exception</td>
<td>Exception cases outside the standard types</td>
<td>The case details and the SKU</td>
</tr>
<tr>
<td>Reimbursement_Reversal</td>
<td>A previously issued reimbursement clawed back because it was issued incorrectly or the unit was returned</td>
<td>The original credit it reverses, to avoid double counting</td>
</tr>
</tbody></table>
<p>Reversals are the part that is easy to get wrong. A <strong>Reimbursement_Reversal</strong> cancels a payment you may already have booked as recovered, and it can land weeks after the original credit. If you count credits on posting date and never net the reversal, your recovery number is inflated by exactly the amount Amazon took back.</p>
<p>The practical failure mode looks like this. A Customer Return credit posts in one settlement period, you book it as recovered margin, and the reversal arrives two settlements later after the unit turns up back in inventory. Anyone summing credits without netting reversals will report a recovery figure Amazon itself would disagree with.</p>
<blockquote>
<p><strong>Audit rule:</strong> match order ID, SKU, reimbursement type, quantity and posting date before any credit counts as recovered margin, then net each reversal against its original credit.</p>
</blockquote>
<p>That discipline mirrors how finance teams handle dispute entries, where a credit isn&#39;t real until the matching debit is cleared. The write-up at <a href="https://blog.loopfour.ai/blog/what-is-a-chargeback-in-accounting/">Loopfour on month-end dispute entries</a> explains the same netting logic for payment disputes, and it transfers cleanly to reimbursement bookkeeping.</p>
<p>One more sorting decision the type column forces on you. Customer Return entries belong in your return reconciliation, but Lost Warehouse, Damage Warehouse and Lost Inbound entries belong in the inventory reconciliation, because they never touch a customer refund. Mixing the two inflates one report and starves the other, and neither will tie back to your settlement data.</p>
<h2>How to Recover Missing Reimbursements Before Day 120</h2>
<p>Treat a missing credit as a reconciliation gap first. Match the refund to its claim window, the Reimbursements credit, and any recovery proceeds by SKU before you open a case. A unit resold through <strong>FBA Grade and Resell</strong>, or sold through a liquidation channel, shows up as recovery proceeds rather than a cash reimbursement. A non-returnable product sits outside standard eligibility by design. Some credits are still processing. Amazon&#39;s <a href="https://sellercentral.amazon.com/gp/help/external/200453320?locale=en-US">Returns and Recovery Insights</a> tracks outcomes across FBA and merchant-fulfilled orders with return metrics for 90, 180 and 365 day periods, including product-level insights and recovery outcomes, so check it before you assume a credit will never appear.</p>
<p>That view can lag the live transaction data. A recent-period return rate is often incomplete when managers first open it. A quiet dashboard is not proof of a missing credit.</p>
<p><img src="https://cdnimg.co/13b9acdf-56f8-4f76-98b5-6695e45942c4/95ea095f-e81d-4b7c-8aae-682932f1e322/fba-returns-reimbursement-recovery-process.jpg" alt="A four-step infographic illustrating the process to recover missing FBA reimbursements before the 120-day deadline."></p>
<h3>The recovery sequence</h3>
<ol>
<li><strong>Export the last 120 days.</strong> Pull refunds and returns with Amazon order IDs and refund dates. Without the order ID you cannot trace a credit or prove a gap.</li>
<li><strong>Strip the matched orders.</strong> Remove anything already reconciled in the Reimbursements and Customer Returns reports. Re-filing a paid claim slows the legitimate ones.</li>
<li><strong>Remove the ineligible rows.</strong> Drop non-returnable orders and any refund younger than 60 days. Both are guaranteed rejections.</li>
<li><strong>Confirm responsibility.</strong> Each remaining unit needs documentation showing it was not returned, or that it was lost or damaged with Amazon responsible. Attach that proof with the first submission so the case is complete when it opens.</li>
<li><strong>File one case at a time.</strong> Submit through Amazon&#39;s standard claim process with the order ID, SKU, quantity and the report lines that show the discrepancy. File only legitimate, well-documented claims. Do not use automated mass-filing across hundreds of SKUs.</li>
<li><strong>Calendar day 120 for every refund.</strong> This is the control that matters most, because a missed deadline cannot be repaired later.</li>
<li><strong>Track each claim to posting.</strong> Log status and payout by SKU and reason code so the next audit starts from a known baseline instead of a blank sheet.</li>
</ol>
<p>A rejection is a status, not a final ruling. Read the stated reason. Refile only when the claim is legitimate and the documentation is complete, and only while Amazon&#39;s filing window is still open.</p>
<h2>Decide How Often to Run Your Reimbursement Audit</h2>
<p>Check claim windows <strong>weekly</strong>, reconcile the Customer Returns and Reimbursements reports <strong>monthly</strong> by order ID, and review net recovery by SKU and reason code <strong>quarterly</strong>. Weekly sounds heavy until you remember that a claim window is 60 days wide: miss two monthly passes and part of the batch is already expired.</p>
<p>Three things should move that cadence. Return volume is the first. The number of SKUs generating returns is the second, because a hundred low-volume SKUs take longer to reconcile than five high-volume ones. The third is ownership. If one person holds both the claim calendar and the reconciliation, the rhythm holds. Split it across two people and the handoff is where claims die.</p>
<p>Running it in-house needs three artefacts: a refund calendar with day-60 and day-120 dates, an order-level expected-payout sheet, and the reconciliation checks against the Customer Returns and Reimbursements reports. Build the payout sheet before you build anything else, because it&#39;s the only document that tells you whether a given month is worth a claim at all. If inventory write-offs are also distorting the picture, the <a href="https://ambitioncfo.com/blog/inventory-aging-report/">AmbitionCFO inventory aging guide</a> shows how to read aging stock alongside those adjustments. The wider reporting routine is covered in the list of <a href="https://www.onlinebrandgrowth.com/blog/amazon-seller-central-reports-to-check-weekly/">Amazon Seller Central reports to check weekly</a>.</p>
<p>If the team can&#39;t own it, an outside audit is the alternative. Online Brand Growth runs FBA reimbursement recovery as a standalone engagement or alongside full channel management: the audit covers months of transaction, inventory and fee data, claims are filed through Amazon&#39;s standard processes with documentation attached, and each one is tracked to resolution, with ongoing monitoring to catch future discrepancies.</p>
<p>Book a free strategy call at our booking page. If returns are also inflating your storage bill, run the numbers through the free FBA storage fee calculator, and use the sales rank checker to see how a returned SKU&#39;s demand has moved.</p>
<hr>
<p>Online Brand Growth works with brands that are tired of writing off refunded orders nobody claimed. Beyond reimbursement recovery, the team handles enforcement against unauthorized resellers and MAP violations, so margin recovered on the operations side isn&#39;t eroded on the pricing side. Visit <a href="https://onlinebrandgrowth.com">Online Brand Growth</a> to see how the audit and the operator model fit together.</p>
`,
}

export default post
