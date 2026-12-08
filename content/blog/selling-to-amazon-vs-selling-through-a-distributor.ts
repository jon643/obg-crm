import type { BlogPost } from '@/lib/blog'

// Written by the Claude OBG blog task.

const post: BlogPost = {
  title: `Selling to Amazon vs Selling Through a Distributor`,
  description: `Selling to Amazon vs selling through a distributor: compare net wholesale price, retail price control, cash flow and risk to see which fits your brand.`,
  publishDate: '2026-12-08',
  htmlContent: `<p>Selling to Amazon means Amazon Retail buys your product at wholesale through Vendor Central and resells it at whatever price it chooses. Selling through a distributor means another company buys your product at wholesale and resells it on Amazon from its own Seller Central account. The wholesale check is often closer between the two than brands expect. What differs is who sets the retail price and who decides when to reorder. Selling to Amazon suits brands with scale and a tolerance for price movement, while a single well-chosen distributor suits brands that need their price held and one party accountable for the channel.</p>
<p>Most brands reach this question from one of two directions. Either a vendor manager has sent an invitation and the first purchase order looks like easy volume, or the brand is already on Amazon through five resellers it never chose and wants to replace them with something deliberate. In both cases you remain a wholesaler who ships cases and sends an invoice. The decision is which customer stands between your product and the shopper.</p>
<h2>How Each Model Works</h2>
<h3>Selling to Amazon (1P)</h3>
<p>Amazon describes Vendor Central as invitation only and as a first-party relationship in which vendors sell in bulk to Amazon instead of selling to customers. The wording is on Amazon's own <a href="https://sell.amazon.com/tools/seller-central">Seller Central overview</a>. Once you accept the terms, Amazon's ordering system begins issuing purchase orders, usually weekly and in smaller quantities than a brick-and-mortar buyer would place.</p>
<p>From there Amazon owns the inventory and the offer. Amazon's pricing systems set the consumer price and will follow lower prices they find at other retailers. Your work is filling purchase orders on time and in compliance with Amazon's routing, labeling and advance shipment notice rules.</p>
<h3>Selling through a distributor (3P)</h3>
<p>A distributor is a third-party seller with a commercial relationship to you. It buys at your wholesale price, sends the goods to FBA or its own warehouse, and lists offers under its storefront name. It pays Amazon's fees, funds the advertising, and keeps the difference between its cost and the selling price.</p>
<p>There are two versions of this, and they behave very differently. In the open version, any distributor or dealer with your product can list it, which is how most brands end up with a crowded offer list and falling prices. In the exclusive version, one distributor is the only authorized Amazon seller, and your agreements with every other account prohibit marketplace sales. The rest of this article means the exclusive version when it says "distributor."</p>
<p>If you are also weighing a third path, running your own Seller Central account, our <a href="https://www.onlinebrandgrowth.com/blog/1p-vs-3p">1P vs 3P margin guide</a> covers that comparison SKU by SKU.</p>
<h2>What Each Model Pays You</h2>
<p>Start with the money, because the common assumption is wrong. Brands tend to believe Amazon pays a better wholesale price than a distributor can, since a distributor has to cover Amazon's fees and still make a margin. Once Amazon's vendor terms are applied, the gap narrows or disappears.</p>
<p>The table uses round numbers for a product that retails at $30. They are an illustration, not figures from any particular brand, and your own terms will differ.</p>
<table>
<thead>
<tr>
<th>Line</th>
<th>Selling to Amazon</th>
<th>Selling through a distributor</th>
</tr>
</thead>
<tbody>
<tr>
<td><strong>Starting point</strong></td>
<td>$15.00 invoice cost to Amazon</td>
<td>$30.00 retail sale made by the distributor</td>
</tr>
<tr>
<td><strong>Taken off before you are paid</strong></td>
<td>Co-op, damage and freight allowances, assumed at 10 percent combined: $1.50</td>
<td>Referral fee at 15 percent: $4.50. Fulfillment and inbound: $5.50. Advertising at 10 percent of sales: $3.00</td>
</tr>
<tr>
<td><strong>Buyer's own margin</strong></td>
<td>Kept by Amazon out of the retail price</td>
<td>$3.00, or 10 percent of the sale</td>
</tr>
<tr>
<td><strong>What reaches you per unit</strong></td>
<td>About $13.50, before chargebacks</td>
<td>About $14.00</td>
</tr>
</tbody>
</table>
<p>Two things move this math more than anything else. The first is the retail price. If Amazon follows a competitor down to $24.99, your invoice cost does not change this quarter, but your vendor manager will bring it up at the next terms negotiation and your other retailers will bring it up sooner. A distributor selling at $24.99 loses most of its margin and cannot keep paying you $14. Either way, a lower retail price eventually comes out of your wholesale price.</p>
<p>The second is payment timing. Standard vendor payment terms often run 60 to 90 days, sometimes with a discount offered for faster payment. A distributor's terms are whatever the two of you negotiate, and net 30 is common. On a growing product, the difference in cash tied up can matter more than fifty cents a unit.</p>
<p>To build this for a real ASIN, put the retail price you want held into our free <a href="https://www.onlinebrandgrowth.com/calculator">Amazon profit calculator</a>. What remains after fees is the amount a distributor has to split between advertising, its margin and your wholesale price.</p>
<h2>Who Controls Price, Content and Inventory</h2>
<p>The money is roughly comparable. Control is not, and it usually decides the question.</p>
<table>
<thead>
<tr>
<th>Decision</th>
<th>Selling to Amazon</th>
<th>Selling through an exclusive distributor</th>
</tr>
</thead>
<tbody>
<tr>
<td><strong>Retail price</strong></td>
<td>Amazon sets it and follows other retailers down</td>
<td>The distributor sets it, within the advertised price policy it accepted from you</td>
</tr>
<tr>
<td><strong>Reorder timing and quantity</strong></td>
<td>Amazon's ordering system decides, with no commitment to future orders</td>
<td>Agreed between you, often with forecasts and minimums in the contract</td>
</tr>
<tr>
<td><strong>Listing content</strong></td>
<td>You submit it through Vendor Central, and Amazon Retail's contribution usually wins on the page</td>
<td>The distributor edits it through Brand Registry access you grant and can withdraw</td>
</tr>
<tr>
<td><strong>Advertising</strong></td>
<td>You fund it yourself through the ad console, on top of any co-op you pay</td>
<td>Typically funded by the distributor out of its margin</td>
</tr>
<tr>
<td><strong>Other sellers on the listing</strong></td>
<td>Amazon competes with them on price and does not remove them for you</td>
<td>The distributor has a direct financial reason to help you remove them</td>
</tr>
<tr>
<td><strong>Ending the relationship</strong></td>
<td>Amazon can stop ordering at any time and keeps selling what it holds</td>
<td>Governed by the termination and sell-off terms you wrote</td>
</tr>
</tbody>
</table>
<p>The price row deserves a closer look. Amazon Retail does not commit to honoring a minimum advertised price policy. If a regional chain runs a weekend promotion on its website, Amazon's price can follow within hours, and then every other retailer you sell to sees Amazon as the cheapest place to buy your product. A distributor is an independent business, and you cannot dictate its resale price either. You can, however, adopt a MAP policy and choose to supply only accounts that follow it. Our guide to writing a <a href="https://www.onlinebrandgrowth.com/blog/minimum-advertised-price-policy">minimum advertised price policy</a> explains how that works. Have counsel review the final language.</p>
<h2>The Risks of Selling to Amazon</h2>
<p>None of these is a reason to refuse a vendor invitation. Each is a cost to price in before you accept one.</p>
<h3>Allowances grow at every negotiation</h3>
<p>Vendor terms are reviewed regularly, commonly once a year. Each round tends to add a point or two in marketing funding, damage allowance or freight. Model the terms you expect in year three as well as the opening offer.</p>
<h3>Chargebacks are an operating cost</h3>
<p>Amazon deducts money from payments when a shipment misses its requirements: a late or missing advance shipment notice, a carton label in the wrong place, a purchase order confirmed and then shorted. Brands with tight warehouse processes keep these small. Brands that ship Amazon the way they ship a regional distributor lose real margin and spend hours each week disputing deductions.</p>
<h3>Amazon can stop buying</h3>
<p>A vendor agreement does not oblige Amazon to place the next order. When an item stops making money for Amazon after its own fulfillment costs, purchase orders shrink or stop, or a request for a lower cost arrives. Whole groups of vendors have been affected at once. In March 2019 Amazon paused purchase orders to a large number of vendors with no warning, and in 2024 some vendors were told their vendor relationships would end that November and were pointed toward selling as third parties. When Amazon stops ordering and you have no other seller in place, the listing either goes out of stock or is taken over by whichever resellers have units.</p>
<h3>You still have a reseller problem</h3>
<p>Selling to Amazon does not clear other sellers off your listings. Amazon Retail competes with them for the Featured Offer, generally by lowering its own price. If unauthorized offers are why you are rethinking your Amazon setup, a vendor account will not fix that.</p>
<h2>The Risks of Selling Through a Distributor</h2>
<h3>The wrong partner is worse than no partner</h3>
<p>A distributor that buys your product and then neglects it leaves you with weak listings, frequent stockouts and an exclusivity clause that prevents you from fixing either. Before you sign, ask to see listings the distributor currently manages. Ask how it funds advertising and who at the company you will actually work with.</p>
<h3>"Exclusive" has to be enforced</h3>
<p>Naming one authorized seller changes nothing on its own. The other sellers on your listings are getting product from somewhere, usually your own wholesale accounts, and they will keep listing it until that supply is closed. Start by <a href="https://www.onlinebrandgrowth.com/blog/how-to-find-out-who-is-selling-my-products-on-amazon">identifying who is selling your products</a>. Then put every account under an <a href="https://www.onlinebrandgrowth.com/blog/amazon-authorized-reseller-program-for-brands">authorized reseller program</a> that prohibits marketplace sales, and trace any <a href="https://www.onlinebrandgrowth.com/blog/diverted-inventory-on-amazon">diverted inventory</a> back to the account that released it. A good exclusive distributor does much of this work with you, because every unauthorized sale is one it did not make.</p>
<h3>Asset ownership can drift</h3>
<p>Some distributors create the listings under their own Brand Registry enrollment, their own UPCs or their own storefront content. When the relationship ends, the brand finds it does not control its own detail pages. The trademark and the Brand Registry enrollment should be yours, with the distributor added as a user whose access you can remove. Write it into the agreement that listing copy, images, A+ Content and the Brand Store belong to the brand.</p>
<h2>How to Decide Between Them</h2>
<p>Work through these in order. Most brands have their answer by step four.</p>
<ol>
<li><strong>Confirm that selling to Amazon is actually available.</strong> Vendor Central is by invitation. Without one, your choice is a distributor or your own seller account.</li>
<li><strong>Calculate your net price from Amazon.</strong> Begin with invoice cost and subtract every allowance in the proposed terms. Add an estimate for chargebacks based on how your warehouse performs today, and put a cost on waiting 60 to 90 days for payment.</li>
<li><strong>Calculate what a distributor can pay.</strong> Choose the retail price you want held. Subtract the referral fee, fulfillment, inbound freight, storage and returns, a realistic advertising budget, and the distributor's margin. What remains is the highest wholesale price that model supports. If it sits below your price to other accounts, look at pack sizes before you give up on the idea.</li>
<li><strong>Decide how much your retail price matters elsewhere.</strong> If most of your revenue comes from retailers and dealers who watch Amazon's price, price stability may be worth more than an extra dollar of wholesale. Brands that sell mainly on Amazon have less to protect.</li>
<li><strong>Count the sellers already on your listings.</strong> In Seller Central, the Featured Offer percentage in Business Reports shows how often your own offer is the one winning the sale. Without a seller account, count the storefronts in the offer list on each top ASIN. Five or more resellers means cleanup comes first under either model, and a distributor has more reason to help with it.</li>
<li><strong>Check your operations against Amazon's requirements.</strong> Small weekly purchase orders, carton-level labels and routing requests are a different rhythm from shipping pallets once a month. Ask whether your team or 3PL can keep up without errors.</li>
<li><strong>Write the exit before you enter.</strong> With a distributor, set the notice period, the sell-off window and ownership of listing assets in the contract. With Amazon, decide in advance what you will do if orders stop: who lists the product, and how quickly that seller can be in stock.</li>
</ol>
<h3>Can you do both?</h3>
<p>Yes, and plenty of brands do. Amazon does not forbid a vendor relationship alongside a third-party offer. The usual split puts fast-moving, easy-to-ship items with Amazon Retail and gives the distributor everything Amazon will not order consistently, such as new launches, bundles, and heavy or low-priced items. Keep the assortments separate. When Amazon Retail and your distributor sell the same ASIN, they compete for the Featured Offer, and Amazon's pricing system does not make exceptions for your partner.</p>
<h3>Where OBG fits</h3>
<p>Online Brand Growth is a founder-led fractional Amazon operator based in Charlotte, NC, and runs Seller Central accounts for brands that sell direct. Our sister company, Stoic Brands, is an exclusive distributor: it buys a brand's inventory at wholesale, sells it on Amazon as the one authorized seller, and the OBG team runs the channel. Unauthorized sellers are handled through <a href="https://www.onlinebrandgrowth.com/360-brand-protection">360 Brand Protection</a> as part of that work. It fits brands that already have demand and would rather fill purchase orders than staff an Amazon team.</p>
<h2>Frequently asked questions</h2>
<h3>Is it better to sell to Amazon or through a distributor?</h3>
<p>It depends on what you need to protect. Selling to Amazon gives you a large, creditworthy buyer but no say over retail price or reorders. Selling through one exclusive distributor often pays a similar net wholesale price and gives you contractual control over pricing policy, content and exit terms.</p>
<h3>Does Amazon pay more than a distributor for the same product?</h3>
<p>Amazon's invoice cost is often higher, but co-op, damage and freight allowances plus chargebacks reduce what you actually collect. After those deductions, the net price from Amazon and the price a well-run distributor can pay are frequently within a few percent of each other.</p>
<h3>Will Amazon keep my product at MAP if I sell to them directly?</h3>
<p>No. Amazon Retail sets its own prices and follows lower prices it finds at other retailers. If holding an advertised price matters to your other accounts, that is a strong argument against selling to Amazon.</p>
<h3>What is an exclusive Amazon distributor?</h3>
<p>An exclusive Amazon distributor is a company that buys your product at wholesale and is the only seller you authorize to list it on Amazon. It pays Amazon's fees, funds advertising and manages the listings, while your agreements with other accounts prohibit them from selling on the marketplace.</p>
<h2>See What a Distributor Could Pay for Your Product</h2>
<p>Stoic Brands offers a complimentary Amazon Opportunity Analysis that shows what products like yours sell for on Amazon, the fee math at each price point, and the wholesale price that works at each one. You keep the analysis whether or not you go further. If you want an answer on selling to Amazon vs selling through a distributor for your own catalog, apply on the <a href="https://www.onlinebrandgrowth.com/exclusive-distribution">exclusive distribution page</a>.</p>
`,
}

export default post
