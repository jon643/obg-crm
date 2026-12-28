import type { BlogPost } from '@/lib/blog'

// Written by the Claude OBG blog task.

const post: BlogPost = {
  title: `Amazon Multi-Channel Fulfillment (MCF): Fees, Speed and Fit`,
  description: `How Amazon Multi-Channel Fulfillment works: fee inputs, 2027 changes, unbranded packaging, carrier rules, returns and when MCF beats a 3PL for your brand.`,
  publishDate: '2026-12-25',
  htmlContent: `<p>Amazon Multi-Channel Fulfillment (MCF) ships orders from your own website, other marketplaces and social channels out of the same inventory you already hold in FBA. Amazon picks, packs and delivers the order in an unbranded box, in three business days at Standard speed or two at Expedited. You pay a per-unit fulfillment fee set by size, weight, delivery speed and the number of units in the order, and no referral fee, because the sale happened somewhere else. On January 15, 2027, Standard-speed fees rise 3.5% on average and MCF size tiers move onto the new FBA size tiers, so any quote you priced this year needs to be rerun.</p>
<p>For a brand already selling on Amazon, the appeal is obvious. The inventory is in the network anyway, and a second warehouse for a few hundred website orders a month means a second inbound shipment and a second safety stock. The catch is that MCF draws from the pool that feeds your Amazon listings. Used without a plan, it can sell your best SKU out on Amazon to fill orders that carry a higher fulfillment cost per unit.</p>
<h2>What Amazon Multi-Channel Fulfillment Is</h2>
<p>MCF is the off-Amazon half of FBA. An order arrives from a channel Amazon does not run, you or your software send Amazon the address and the SKUs, and a fulfillment center ships it. Amazon now markets the service as Multichannel Fulfillment, one word, under Amazon Supply Chain Services. Seller Central and most of the industry still write Multi-Channel Fulfillment. They are the same program.</p>
<ul>
<li><strong>One inventory pool.</strong> There is no separate MCF stock. Every fulfillable FBA unit is available to both Amazon orders and MCF orders, and Amazon ships from wherever in the network the unit sits.</li>
<li><strong>Fulfillment only.</strong> Amazon handles pick, pack, ship and tracking. Customer service and refunds stay with you, since the buyer paid on your channel.</li>
<li><strong>No referral fee.</strong> Amazon charges for the logistics, not for the sale.</li>
<li><strong>No Amazon store required.</strong> Amazon states that MCF can be used whether or not you sell on Amazon, although nearly every brand that uses it is an FBA seller first.</li>
</ul>
<p>Amazon's own overview of the program is on its <a href="https://sell.amazon.com/fulfillment-by-amazon/fba-multichannel">Multichannel Fulfillment page</a>, including the list of countries where it runs.</p>
<h2>How Amazon Multi-Channel Fulfillment Fees Work</h2>
<p>MCF has its own rate card, separate from the FBA fulfillment fee you pay on Amazon orders, and it is higher. On an Amazon order you also pay a referral fee, and the fulfillment fee is priced with that in mind. On an MCF order the fulfillment fee is the whole charge, and Amazon describes it as one all-inclusive fee covering picking, packing and shipping.</p>
<p>Amazon revises the card most years and adds peak holiday fees on top, so we are not reprinting dollar figures that will be stale within weeks. What stays constant is the set of inputs that decide your fee.</p>
<table>
<thead>
<tr>
<th>Fee input</th>
<th>How it moves the fee</th>
<th>What to check</th>
</tr>
</thead>
<tbody>
<tr>
<td>Size tier and shipping weight</td>
<td>Larger and heavier units pay more, as in FBA</td>
<td>Your tier under the 2027 size tiers, which MCF adopts on January 15, 2027</td>
</tr>
<tr>
<td>Delivery speed</td>
<td>Expedited costs more than Standard</td>
<td>Whether your channel promises two-day delivery or can live with three</td>
</tr>
<tr>
<td>Units per order</td>
<td>The per-unit fee drops as more units ship in one order</td>
<td>Average units per order on each channel</td>
</tr>
<tr>
<td>Peak holiday fees</td>
<td>Added during the holiday peak period</td>
<td>The current peak dates on Amazon's MCF pricing page</td>
</tr>
<tr>
<td>Block Amazon Logistics</td>
<td>A 5% surcharge, applied after any lithium battery surcharge and peak holiday fees</td>
<td>Whether the channel prohibits Amazon as the delivery carrier</td>
</tr>
<tr>
<td>Storage</td>
<td>No separate MCF storage. Units sit in FBA and are billed as FBA inventory</td>
<td>Inventory age across the pool</td>
</tr>
</tbody>
</table>
<h3>What changes on January 15, 2027</h3>
<p>Amazon's 2027 US fee announcement covers MCF in three lines. Fees for Standard speed, and for Buy with Prime orders, go up 3.5% on average. Expedited fees stay about the same on average. MCF size tiers are aligned to FBA's re-segmented size tiers. That last line matters more than the percentage for some catalogs: the 2027 tiers make smaller items cheaper to fulfill and larger items more expensive, so an average tells you little about a bulky SKU.</p>
<p>The same announcement merges monthly storage and the aged-inventory charge into a single age-based monthly storage fee from February 1, 2027. Because MCF units are FBA units, that change reaches MCF inventory too. Our guide to <a href="https://www.onlinebrandgrowth.com/blog/amazon-fba-fees">Amazon FBA fees</a> covers the Amazon side of the card.</p>
<h3>Preferred Pricing</h3>
<p>Amazon runs a discount tier called MCF Preferred Pricing for eligible small and medium-sized businesses. Amazon's description is a saving of up to 15% on MCF fees plus an FBA credit of up to $1 for each MCF unit shipped. You do not apply through a sales rep. Eligibility shows inside Seller Central, so check there before you build a cost model on the standard card.</p>
<h3>How to price an order before you commit</h3>
<p>You do not need the rate card to get a real number. Start an MCF order for the SKU in Seller Central, enter a destination address and a quantity, and the Shipping Details step shows estimated fees and delivery dates for each speed. Run it for one unit and for your typical basket size. Then model the product's full economics in the <a href="https://www.onlinebrandgrowth.com/calculator">OBG profit calculator</a> so the comparison includes more than postage.</p>
<h2>Delivery Speed, Packaging and Carriers</h2>
<p>MCF offers two speeds in the US. Standard delivers in three business days and Expedited in two, both measured from click to delivery.</p>
<p>Packaging used to be the main objection: a customer bought from your site and an Amazon box showed up. That is largely solved. MCF orders now ship in unbranded packaging automatically, at no extra cost and with no setting to turn on. Two details are worth knowing:</p>
<ul>
<li>Items longer than 56 inches on the longest side, or heavier than 49.9 lb, are excluded from unbranded packaging.</li>
<li>If a channel requires a blank box on every shipment, the order form has an option to ship only with blank boxes.</li>
</ul>
<p>The carrier is a separate question. By default Amazon chooses, and often that means its own delivery network, Amazon Logistics. Some marketplaces do not accept that. Walmart Marketplace does not allow its orders to be delivered by Amazon Logistics, so MCF has a Block Amazon Logistics setting, available for the whole account or order by order, that routes shipments to other carriers. Blocking normally adds the 5% surcharge. Amazon has waived that surcharge until January 14, 2027. If you fulfill Walmart orders through MCF, plan for it to come back in your landed cost after that date.</p>
<p>Customers get tracking through Swiship, Amazon's tracking page for MCF shipments, when you include their email address on the order.</p>
<h2>What MCF Does to Your FBA Inventory</h2>
<p>This is where brands that sell mostly on Amazon get hurt. A shared pool is efficient until a promotion on your website drains it.</p>
<p><strong>Stockouts cost more on Amazon than off it.</strong> When a SKU runs out, your site shows a back-in-stock notice. Your Amazon listing loses the Featured Offer, its ads stop serving, and it gives up organic rank that takes weeks to win back. If an email campaign sells 900 units through MCF in a weekend and the pool only held three weeks of Amazon cover, you have traded your strongest channel's position for a lower-margin order.</p>
<p><strong>Forecasts have to include both channels.</strong> Amazon's restock suggestions respond to what ships, but they do not know your DTC promotional calendar. Add planned off-Amazon demand to the reorder math yourself. The method is in our guide to <a href="https://www.onlinebrandgrowth.com/blog/amazon-inventory-forecasting">Amazon inventory forecasting</a>.</p>
<p><strong>MCF volume helps your capacity.</strong> Amazon's capacity guidance says Multi-Channel Fulfillment orders count toward the sales data behind your monthly limits. Steady MCF volume supports a higher ceiling, which matters if you are already tight. See <a href="https://www.onlinebrandgrowth.com/blog/amazon-fba-capacity-limits-explained">FBA capacity limits explained</a> for how the limit is set.</p>
<p><strong>Age-based storage charges apply to the whole pool.</strong> A slow color that only moves on your website still ages in a fulfillment center and still pays storage. MCF is a poor place to park inventory that does not sell on Amazon.</p>
<p>A workable rule: decide a minimum days of cover for Amazon on each SKU, and pause MCF for that SKU in your order software when the pool falls below it. Many order tools let you hold back a buffer quantity from other channels. If you hold backup stock in Amazon Warehousing and Distribution, our <a href="https://www.onlinebrandgrowth.com/blog/amazon-awd">Amazon AWD guide</a> explains how replenishment into FBA works.</p>
<h2>How to Set Up MCF Orders and Returns</h2>
<p>Existing FBA sellers do not sign up for anything. The option is already in the account. Amazon documents the screens in its <a href="https://supplychain.amazon.com/learn/seller-central-guide">Seller Central guide for MCF</a>.</p>
<ol>
<li><strong>Confirm the SKUs are in FBA and fulfillable.</strong> MCF can only ship what is sitting in fulfillable status. Stranded, reserved and unfulfillable units are not available.</li>
<li><strong>Create a test order by hand.</strong> In Seller Central, open the Orders menu and choose Create MCF Order, or select products from the Inventory menu and choose Create Fulfillment Order. Enter the shipping address, the items and quantities, and the customer's email for tracking.</li>
<li><strong>Set packaging and carrier options.</strong> On the order page, decide whether the order must ship only with blank boxes and whether to block Amazon Logistics. If every order needs another carrier, set the block at the account level instead.</li>
<li><strong>Choose the speed and read the estimate.</strong> Pick Standard or Expedited. Shipping Details shows the estimated fee and delivery date before you place the order. Record both.</li>
<li><strong>Connect your store.</strong> Manual entry does not scale past a handful of orders. Amazon lists more than 100 prebuilt integrations, with Shopify and WooCommerce among them, plus an API for custom builds. The integration sends orders to Amazon and pushes tracking numbers back to the sales channel. For a one-off batch, the MCF Order Creation page has a Create bulk orders button and a spreadsheet template.</li>
<li><strong>Reconcile the fees monthly.</strong> Go to Reports, Payments, All Statements, download the statement file and filter it to the rows marked Non-Amazon. That isolates what MCF cost you. For a single order, use the Payment Information link on its Order Details page.</li>
</ol>
<h3>How MCF returns work</h3>
<p>Returns are the least automated part of the program. Amazon will take an MCF unit back into a fulfillment center, but you start the process and you refund the customer.</p>
<p>Find the order under Orders, Manage Orders, open its details and use the return tab to pick the quantity and a reason. Amazon generates a Return Merchandise Authorization in two parts: a mailing label addressed to the receiving fulfillment center, and an authorization slip with a barcode that has to go inside the box. Postage is not included. You or the customer pays to ship it.</p>
<p>When the package arrives, Amazon inspects the unit. Sellable units go back into your fulfillable inventory. Unsellable units stay in the fulfillment center until you remove them, which is a separate fee and a separate decision covered in our guide to the <a href="https://www.onlinebrandgrowth.com/blog/amazon-fba-removal-order">Amazon FBA removal order</a>. The Return Status tab on the order shows whether the unit was received and how it was graded.</p>
<p>For low-priced items, compare return postage plus a possible removal fee against refunding without a return before you choose a default.</p>
<h2>MCF or a 3PL: When Each One Fits</h2>
<p>MCF is a strong default when off-Amazon volume is a fraction of Amazon volume and products ship as standard units. It gets weaker as the off-Amazon business grows its own requirements.</p>
<table>
<thead>
<tr>
<th>Situation</th>
<th>Better fit</th>
<th>Why</th>
</tr>
</thead>
<tbody>
<tr>
<td>Website orders are a small share of total units</td>
<td>MCF</td>
<td>One inbound flow and one pool of safety stock beat a second warehouse with its own minimums</td>
</tr>
<tr>
<td>Orders usually contain one small, light unit</td>
<td>Compare both</td>
<td>The single-unit MCF fee can exceed what a regional 3PL charges for a light parcel</td>
</tr>
<tr>
<td>You want branded boxes, inserts, samples or gift notes</td>
<td>3PL</td>
<td>MCF ships plain packaging with a packing slip</td>
</tr>
<tr>
<td>Subscription boxes, kits or bundles assembled at pack-out</td>
<td>3PL</td>
<td>MCF ships units as they were received</td>
</tr>
<tr>
<td>Wholesale and retailer replenishment by the case or pallet</td>
<td>3PL or a distribution service</td>
<td>MCF is built for parcels to consumers</td>
</tr>
<tr>
<td>Amazon stock is frequently close to running out</td>
<td>3PL, or fix supply first</td>
<td>Sharing a thin pool puts your Amazon rank at risk</td>
</tr>
</tbody>
</table>
<p>Before you route another marketplace through MCF, read its shipping policy for packaging and carrier rules, then set the blank box and Block Amazon Logistics options to match.</p>
<h2>Frequently asked questions</h2>
<h3>What is Amazon Multi-Channel Fulfillment?</h3>
<p>Amazon Multi-Channel Fulfillment, or MCF, is a service where Amazon picks, packs and ships orders from your website and other sales channels using the inventory you store in its fulfillment centers. It shares one inventory pool with FBA.</p>
<h3>How much does Amazon MCF cost?</h3>
<p>MCF charges a per-unit fulfillment fee based on size tier, shipping weight, delivery speed and units per order, with no referral fee. Standard-speed fees rise 3.5% on average on January 15, 2027. The Shipping Details step of an MCF order in Seller Central shows the exact estimate for your product.</p>
<h3>Does Amazon MCF ship in Amazon boxes?</h3>
<p>No. MCF orders ship in unbranded packaging by default at no extra cost. Items over 56 inches on the longest side or over 49.9 lb are excluded, and you can require blank boxes on an order when a channel demands it.</p>
<h3>Can I use Amazon MCF for Walmart orders?</h3>
<p>Yes, with the right settings. Walmart Marketplace does not allow delivery by Amazon Logistics, so you turn on Block Amazon Logistics for those orders. That setting normally carries a 5% surcharge, which Amazon has waived until January 14, 2027.</p>
<h3>Does MCF use the same inventory as FBA?</h3>
<p>Yes. MCF and FBA draw from a single pool of fulfillable units, so off-Amazon orders reduce the stock available to your Amazon listings. Set a minimum level of Amazon cover for each SKU before you open MCF to a new channel.</p>
<h2>Find Out What MCF Would Do to Your Amazon Account</h2>
<p>MCF is easy to switch on and easy to get wrong, because the cost shows up later as a stockout, a lost Featured Offer or a storage bill on inventory that never sold. Online Brand Growth is a founder-led fractional Amazon operator based in Charlotte, NC, co-founded by Jon Klein and Dan Balda. Our free OBG360™ Amazon Channel Audit of your Seller Central account reviews inventory cover, capacity, storage exposure and fees alongside your listings, advertising and account health, followed by a free strategy call to go through what we found. <a href="https://app.iclosed.io/e/obg/audit-discovery-call">Book a free discovery call</a> to get the audit started.</p>
`,
}

export default post
