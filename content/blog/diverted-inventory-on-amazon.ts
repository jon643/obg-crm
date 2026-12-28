import type { BlogPost } from '@/lib/blog'

// Written by the Claude OBG blog task.

const post: BlogPost = {
  title: `Diverted Inventory on Amazon: How It Happens and How to Stop It`,
  description: `Diverted inventory on Amazon is genuine stock leaking from your own channel. See how it happens, how to trace units to the source, and how to stop it.`,
  publishDate: '2026-12-07',
  htmlContent: `<p>Diverted inventory on Amazon is genuine product that left your authorized sales channel and reached a seller you never approved. It gets there when a distributor, dealer, retailer or closeout buyer resells your stock sideways instead of to the customer you intended. Amazon will not remove these offers, because the units are real and reselling real goods is generally lawful. You stop diversion at the source: identify which of your accounts supplied the seller, then change the pricing, quantities and contract terms that made the resale profitable.</p>
<p>The frustrating part is that every diverted unit started as a sale you were happy to book. A distributor placed a large order at quarter end. A regional chain took the promotional allowance. A liquidator cleared a discontinued flavor. Six weeks later the same units are sitting in FBA under a storefront name you have never seen, priced four dollars under your own offer, and your ad spend is sending shoppers to a detail page where someone else collects the order.</p>
<h2>What Diverted Inventory Is and What It Is Not</h2>
<p>Three different problems show up as "sellers I do not recognize," and each one has a different fix. Treating diversion like counterfeiting is the most common mistake, and it wastes months.</p>
<table>
<thead>
<tr>
<th>Problem</th>
<th>What the unit is</th>
<th>Will Amazon remove it?</th>
<th>Where the fix lives</th>
</tr>
</thead>
<tbody>
<tr>
<td><strong>Counterfeit</strong></td>
<td>A fake carrying your trademark</td>
<td>Yes, with a test buy and evidence</td>
<td>Brand Registry, Transparency, Project Zero</td>
</tr>
<tr>
<td><strong>Diverted inventory</strong></td>
<td>Genuine product bought from inside your own channel in volume</td>
<td>Rarely, and only if the unit is materially different or breaks a listing policy</td>
<td>Your distributor and dealer agreements, pricing and shipment controls</td>
</tr>
<tr>
<td><strong>Retail arbitrage</strong></td>
<td>Genuine product bought a few units at a time off store shelves or clearance racks</td>
<td>No</td>
<td>Retail promotion planning, and holding the Featured Offer yourself</td>
</tr>
</tbody>
</table>
<p>Amazon's intellectual property policy says the company respects a manufacturer's right to sign exclusive distribution agreements, and also that violating one is not intellectual property infringement. In practice that means a report saying "this seller is not authorized" gets closed. We covered the mechanics in <a href="https://www.onlinebrandgrowth.com/blog/amazon-brand-registry-not-removing-unauthorized-sellers">why Brand Registry is not removing unauthorized sellers</a>. For diversion, assume Amazon is not coming to help and plan accordingly.</p>
<h2>How Product Leaks Out of Your Channel</h2>
<p>Diverters are buyers. They need a source that will sell them cases or pallets at a price low enough to clear Amazon's fees. In my experience the source is almost always one of six places.</p>
<h3>Distributors selling to other resellers</h3>
<p>This is the largest leak for most brands. A distributor has a volume target, a warehouse full of your product and a customer list you have never seen. Some of those customers are online resellers who present themselves as independent stores. The distributor's sales rep may not know, or may not ask. Brands with four or five overlapping distributors have the hardest time, because each one can point at the others.</p>
<h3>Dealers buying past their own sell-through</h3>
<p>A dealer who normally moves 40 cases a month suddenly orders 150 during a promotion. The extra 110 are going somewhere, and it is usually a marketplace account under a different business name or a broker who pays cash. Quantity breaks and free freight thresholds encourage this without anyone intending it.</p>
<h3>Trade promotions and off-invoice deals</h3>
<p>Food, beverage and consumer packaged goods brands run deep temporary allowances to win shelf placement. When the discount is taken off the invoice instead of paid on proven retail sales, a buyer can load up at the deal price and sell the surplus to a diverter. The grocery trade calls loading up at the deal price forward buying, and the surplus has been reaching secondary markets for decades. Amazon just made the secondary market visible.</p>
<h3>Closeouts and liquidation</h3>
<p>Short-dated product, old packaging and discontinued items get sold to closeout buyers at a fraction of wholesale. Unless the sale contract restricts where the goods can be resold, the buyer is free to send them to FBA. This is also how shoppers end up receiving a unit that expires in three weeks from a listing that carries your brand name and your reviews.</p>
<h3>Retailer overstocks and returns</h3>
<p>Large retailers dispose of excess and returned goods through salvage channels. Pallets are auctioned, split and resold. You have little control over this once the retailer owns the goods, though your vendor agreement can sometimes specify return-to-vendor or destruction for certain items.</p>
<h3>Product priced for another market</h3>
<p>Units sold to an export distributor at a lower price sometimes never leave the country, or come back. If the international version has different labeling, formulation or warranty coverage, this is one of the few diversion cases where a material difference claim may hold up.</p>
<h2>Why Diversion Pays</h2>
<p>A diverter does not need your margin. They need a few dollars a unit and fast turns. Here is an illustration with round numbers, not figures from any particular brand. Say a product retails for $30, your wholesale price is $15 and distributors buy at $12. A distributor with a 10 percent promotional allowance has a landed cost of $10.80 and sells surplus cases to a reseller at $13. The reseller lists at $24.99.</p>
<p>At a 15 percent referral fee, which is the rate in many categories, Amazon takes about $3.75. Assume fulfillment and inbound shipping cost the reseller another $5.50. That leaves roughly $2.75 a unit on a product they did nothing to build. Your own offer at $29.99 loses the Featured Offer to theirs. Your retail partners see $24.99 and ask for a price match or drop the line.</p>
<p>Run the same math on your own catalog. Take your lowest price to any account after every allowance, rebate and freight concession, add a small markup for the middleman, then check whether a seller could still profit on Amazon at 15 to 20 percent under your price. Our free <a href="https://www.onlinebrandgrowth.com/calculator">Amazon profit calculator</a> will do the fee side for any ASIN. If the answer is yes, diversion will happen whether or not anyone means for it to. A wide gap between your lowest net price and the Amazon retail price is the single best predictor I know of.</p>
<h2>Signs You Have Diverted Inventory on Amazon</h2>
<p>You can usually spot diversion from your own data before you identify a single seller.</p>
<ul>
<li><strong>Featured Offer share is falling on in-stock ASINs.</strong> In Seller Central, open Business Reports and pull Detail Page Sales and Traffic by Child Item. The Featured Offer (Buy Box) Percentage column should sit near 100 percent for a brand that controls its listings. A drop into the 70s or 80s with no stockout means another seller is winning rotation.</li>
<li><strong>New FBA offers appear a few weeks after a promotion.</strong> Diverters need time to receive, prep and inbound the goods. Compare the dates new sellers appear against your trade promotion calendar and your largest distributor shipments.</li>
<li><strong>Offer prices sit below your wholesale price plus Amazon's fees.</strong> Nobody can sell there for long unless they bought under wholesale, which points at a distributor, a deal price or a closeout.</li>
<li><strong>Customer complaints mention old stock.</strong> Reviews citing short expiration dates, superseded packaging or missing inserts often trace back to liquidation lots.</li>
<li><strong>A dealer's orders no longer match its footprint.</strong> A two-store account ordering like a regional chain is reselling to someone.</li>
</ul>
<h2>How to Trace Diverted Units Back to the Source</h2>
<p>Tracing is detective work with a simple goal: connect a unit bought on Amazon to a specific shipment you made. The sequence below works for most physical products.</p>
<ol>
<li><strong>Build a dated seller log.</strong> Record every offer on every ASIN with its Seller ID, legal business name, price and fulfillment method, and repeat it weekly. Our guide on <a href="https://www.onlinebrandgrowth.com/blog/how-to-find-out-who-is-selling-my-products-on-amazon">how to find out who is selling your products on Amazon</a> covers where each field lives.</li>
<li><strong>Buy from the sellers who hold real inventory.</strong> Prioritize FBA offers with enough stock to stay listed for weeks. Order from a personal account, photograph the package before and after opening, and keep the order ID. The full procedure is in our <a href="https://www.onlinebrandgrowth.com/blog/amazon-test-buy-for-unauthorized-sellers">Amazon test buy walkthrough</a>.</li>
<li><strong>Read the lot code, date code and packaging version.</strong> Every production run should carry one. If your warehouse or 3PL records which lots shipped to which customer, a single test buy can narrow the source to one or two accounts.</li>
<li><strong>Fix your shipment records if they cannot answer that question.</strong> Many brands discover here that lots are not captured at pick. Start scanning lot numbers against each outbound order now. You will have usable data within one inventory cycle.</li>
<li><strong>Mark product by account when lots are too broad.</strong> If one lot ships to 30 customers, add an account-level identifier: a small code on the case and the unit, a sticker placement variation, or serialized labels. Keep the scheme quiet. Diverters remove obvious marks.</li>
<li><strong>Compare purchases with plausible sell-through.</strong> Ask suspected accounts for point-of-sale or depletion data. An account that bought 2,000 units and can document 600 sold owes you an explanation for the rest.</li>
<li><strong>Confirm before you accuse.</strong> Two test buys from different weeks matching the same account is a reasonable standard. Then go to the account with dates, Seller IDs, lot codes and photos, and ask them to name the customer.</li>
</ol>
<p>Amazon's Transparency program can help with this step. It was built to block counterfeits, and it does nothing to stop a reseller holding genuine coded units. But Amazon's own <a href="https://sell.amazon.com/brand-registry/transparency">Transparency overview</a> describes batch or lot level traceability on enrolled units, which gives you another way to tie a unit to a production run. Enrollment requirements and costs are in our <a href="https://www.onlinebrandgrowth.com/blog/amazon-transparency-program">Transparency program guide</a>.</p>
<h2>How to Stop Diversion at the Source</h2>
<p>Once you know where the product is leaking, the fix is commercial and contractual. Have counsel draft or review the agreement language. The operating decisions are yours.</p>
<h3>Tighten who you sell to and on what terms</h3>
<p>Every account that buys from you, and every account that buys from your distributors, should be under a written reseller policy. The clauses that matter for diversion are specific:</p>
<ul>
<li>Sales to end users only, with no resale to other resellers unless you approve the customer in writing.</li>
<li>No sales on online marketplaces without written authorization, naming Amazon explicitly.</li>
<li>A requirement that distributors pass the same terms down to their customers and disclose those customers on request.</li>
<li>Your right to review sales records and to stop shipping if the terms are broken.</li>
</ul>
<p>A policy only works if you are willing to cut off an account that ignores it. Our guide to building an <a href="https://www.onlinebrandgrowth.com/blog/amazon-authorized-reseller-program-for-brands">authorized reseller program</a> covers the structure in more detail. Fewer distributors also means fewer places to look. Some brands go further and place the Amazon channel with a single exclusive distribution partner that buys the inventory and runs the listings, which is the model our sister company Stoic Brands operates.</p>
<h3>Remove the profit</h3>
<p>Contracts slow diverters down. Economics stop them. Move trade promotions from off-invoice discounts to scan-based or bill-back allowances paid on proven retail sales. Cap order quantities at a multiple of an account's normal sell-through during deal periods. Review quantity breaks that reward buying far more than an account can sell. Then keep your own Amazon price close enough to the lowest street price that the remaining gap does not cover a reseller's fees.</p>
<h3>Control the exits</h3>
<p>Write resale restrictions into every closeout and liquidation sale, or donate and destroy short-dated product instead of selling it. The recovery on a liquidation pallet is small. The cost of that pallet undercutting your listing for three months is not.</p>
<h3>Give yourself a material difference</h3>
<p>Under US trademark law, the first sale protection that resellers rely on generally does not cover goods that are materially different from what the brand sells through authorized channels. Courts have treated warranty coverage as one such difference. A warranty or satisfaction guarantee that applies only to purchases from authorized sellers, along with documented quality controls for storage and handling, can give you a legitimate basis for enforcement against sellers outside your program. This is legal strategy, so build it with an attorney who handles distribution cases.</p>
<h3>Keep watching</h3>
<p>Diversion returns whenever the incentives do. Weekly monitoring of offers and prices, with notices going out to new sellers quickly, keeps a small leak from becoming a standing one. Brands that do not want to staff this use OBG's <a href="https://www.onlinebrandgrowth.com/360-brand-protection">360 Brand Protection</a>, which handles unauthorized-seller and MAP enforcement as an ongoing program.</p>
<p>Set expectations internally. After you close a leak, the reseller still has stock, and it can take 60 to 90 days to sell through. Judge the result by the count of distinct Seller IDs on your top ASINs and by your Featured Offer percentage a quarter later.</p>
<h2>Frequently asked questions</h2>
<h3>What is diverted inventory on Amazon?</h3>
<p>Diverted inventory is genuine product that was sold into a brand's authorized channel and then resold outside it, ending up with an Amazon seller the brand did not approve. It is different from counterfeit product because the units are real.</p>
<h3>Is it illegal to sell diverted products on Amazon?</h3>
<p>Usually not. In the United States, a business that lawfully buys genuine goods can generally resell them unchanged, and Amazon does not enforce private distribution agreements. The account that sold to the diverter may be in breach of its contract with the brand, and that is where enforcement normally happens.</p>
<h3>How do I find out which distributor is diverting my products?</h3>
<p>Make a test buy from the Amazon seller, read the lot or date code on the unit, and match it to your shipment records to see which accounts received that lot. If your lots are too broad, add account-level marking to cases and units so the next test buy points to one customer.</p>
<h3>Does the Amazon Transparency program stop diverted inventory?</h3>
<p>No. Transparency blocks units without a valid code, which stops counterfeits, but diverted units are genuine and carry valid codes. Its lot level traceability can still help you identify where a diverted unit came from.</p>
<h3>Will Amazon remove a seller of diverted goods if I report them through Brand Registry?</h3>
<p>Only if the offer breaks a rule Amazon enforces, such as selling a materially different product as new or misusing the listing. A report based only on the seller being unauthorized is typically declined.</p>
<h2>Find Out Where Your Account Is Exposed</h2>
<p>Diversion shows up first in the numbers: Featured Offer share, offer counts and pricing gaps on your top ASINs. Online Brand Growth is a founder-led fractional Amazon operator based in Charlotte, NC. We offer a free <a href="https://www.onlinebrandgrowth.com/amazon-audit">OBG360™ Amazon Channel Audit</a> of your Seller Central account, followed by a free strategy call to go through what we found, including which listings are losing sales to other sellers and what the pattern says about where the product is coming from.</p>
`,
}

export default post
