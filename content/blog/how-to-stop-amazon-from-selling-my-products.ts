import type { BlogPost } from '@/lib/blog'

// Written by the Claude OBG blog task.

const post: BlogPost = {
  title: `How to Stop Amazon From Selling My Products`,
  description: `How to stop Amazon from selling my products: find where Amazon Retail gets its inventory, cut off that supply and plan for the units it already holds.`,
  publishDate: '2026-12-11',
  htmlContent: `<p>To stop Amazon from selling your products, you have to cut off the inventory Amazon Retail is buying, because there is no setting that removes its offer from your listing. Amazon gets your product in one of two ways: you sell it to Amazon through a Vendor Central account, or a distributor or wholesaler you supply sells it to Amazon. Close whichever route applies, stop confirming purchase orders, and then wait out or negotiate back the units already sitting in Amazon's fulfillment centers. A Brand Registry complaint will not do it, since the product is genuine and Amazon bought it lawfully.</p>
<p>Brands usually reach this point for one of two reasons. Amazon's price has dropped below what their other retail accounts can live with, or they run their own Seller Central account and cannot hold the Featured Offer on their best ASINs while "Sold by Amazon.com" sits on the page. Both problems have the same cause, and both go away only when Amazon runs out of units and cannot get more.</p>
<h2>First, Confirm That Amazon Is Really the Seller</h2>
<p>A lot of "Amazon is selling my product" reports turn out to be something else. Open the ASIN signed out, look at the "Ships from" and "Sold by" lines under the Add to Cart button, then open the full offer list and read every row.</p>
<table>
<thead>
<tr>
<th>What the page says</th>
<th>Who owns the inventory</th>
<th>What to do</th>
</tr>
</thead>
<tbody>
<tr>
<td>Ships from Amazon, sold by Amazon.com</td>
<td>Amazon Retail. It bought the units wholesale from you or from a distributor.</td>
<td>Follow the steps in this article</td>
</tr>
<tr>
<td>Ships from Amazon, sold by a named seller</td>
<td>A third-party seller using Fulfillment by Amazon. Amazon is only the warehouse and carrier.</td>
<td>Treat it as a reseller problem</td>
</tr>
<tr>
<td>Sold by Amazon Resale, in used condition</td>
<td>Amazon, reselling returned or open-box units. Amazon Resale is the 2024 name for Amazon Warehouse.</td>
<td>Usually small volume. Watch it, and look at your return rate.</td>
</tr>
<tr>
<td>Ships from and sold by a named seller</td>
<td>A third-party seller shipping its own orders</td>
<td>Treat it as a reseller problem</td>
</tr>
</tbody>
</table>
<p>If your situation is the second or fourth row, Amazon is not the seller and nothing below applies. Start with our guide on <a href="https://www.onlinebrandgrowth.com/blog/how-to-find-out-who-is-selling-my-products-on-amazon">how to find out who is selling your products on Amazon</a>. The rest of this article is about the first row.</p>
<h2>Where Amazon Gets Your Product</h2>
<p>Amazon's own glossary defines a vendor as a party that <a href="https://sell.amazon.com/learn/selling-glossary">sells products to a retailer like Amazon</a>. Amazon Retail is that retailer. It issues purchase orders, takes ownership of the goods, and resells them at a price it chooses. So the question is always who is filling those purchase orders.</p>
<h3>Your own vendor account</h3>
<p>This is more common than founders expect. Someone accepted a Vendor Central invitation years ago, purchase orders started arriving by email or EDI, and a customer service rep has been confirming them every Monday since. Nobody decided to keep selling to Amazon. The orders were simply treated like any other wholesale account. Ask your order desk, your EDI provider and your finance team whether Amazon appears as a customer, and check whether anyone holds a Vendor Central login.</p>
<h3>A distributor or wholesaler</h3>
<p>Amazon also buys from distributors, and many national and regional distributors hold their own vendor accounts. In grocery, beverage and household categories this is the usual explanation when a brand has never sold to Amazon directly. You ship a pallet to a distributor for its brick-and-mortar accounts, the distributor lists your items in its Amazon vendor catalog, and Amazon orders them along with everything else that distributor carries. You never see the purchase order.</p>
<h3>Inventory it already holds</h3>
<p>Even after supply is cut off, Amazon keeps selling what it has. Units from earlier purchase orders, plus customer returns that go back into sellable stock, can keep the offer alive for weeks or months on a slow item.</p>
<h2>Why You Cannot Report Amazon Like Another Seller</h2>
<p>The tools brands use against unauthorized resellers do not fit this case. The Report a Violation tool in Brand Registry handles trademark, copyright and patent infringement. A genuine unit that Amazon bought from you or from your distributor infringes nothing, so there is no claim to file. Reseller agreements and authorized-dealer policies bind the companies that signed them, and Amazon did not sign yours. Test buys, cease and desist letters and the rest of the reseller playbook assume a seller that wants to keep its account in good standing. Amazon Retail is not a marketplace seller and has no account to protect.</p>
<p>There is one indirect lever. If your distributor agreement prohibits resale to Amazon and the distributor sells to Amazon anyway, the distributor is in breach. That is a contract matter between you and the distributor, and it is where your effort should go. Have counsel review the wording before you send anything formal.</p>
<h2>How to Stop Amazon From Selling Your Products, Step by Step</h2>
<ol>
<li><strong>Find the source.</strong> Pull the last 12 months of invoices and look for Amazon as a bill-to or ship-to. If there are none, write to every distributor and wholesale account and ask one direct question: do you sell our products to Amazon through a vendor account? Ask for the answer in writing.</li>
<li><strong>Measure what Amazon holds.</strong> With a vendor account, open Reports, then Retail Analytics, and pull the Inventory report. It shows sellable on-hand units and open purchase order quantity by ASIN. Divide on-hand units by average weekly shipped units to get weeks of cover. Without a vendor account you are estimating, so record Amazon's price and in-stock status on each ASIN every few days and watch for "only X left in stock" messages.</li>
<li><strong>Stop confirming purchase orders.</strong> For the ASINs you are pulling, reject new purchase orders as they arrive. In the Items section of Vendor Central, set each one to Permanently Unavailable. Amazon's ordering system may still send a purchase order for an item marked unavailable when it sees demand, so keep rejecting them, and tell whoever handles the order inbox why.</li>
<li><strong>Handle the orders already confirmed.</strong> A purchase order you confirmed and then fail to ship can trigger chargebacks under your vendor terms. Read the agreement, then decide for each open order whether to ship it and extend the sell-down, or cancel it and accept the cost.</li>
<li><strong>Close the distributor route.</strong> Add a clause to each distributor agreement that prohibits sales to Amazon and to anyone reselling on online marketplaces, with a right to stop supply on breach. If a distributor denies selling to Amazon and Amazon keeps restocking, lot codes will settle it. Record which lots ship to which account, order a unit from Amazon, and match the code.</li>
<li><strong>Decide what happens to the remaining units.</strong> The default is to let them sell through. The faster option is to ask your vendor manager, or open a Contact Us case in Vendor Central, and request a return of the on-hand units. Amazon may or may not agree, and your vendor terms decide who pays for it. In both cases, hold your pricing steady everywhere else so Amazon has no reason to mark the units down while it sells them.</li>
<li><strong>Get your own offer in position.</strong> If you sell through Seller Central, send in FBA inventory before Amazon runs dry. The day its offer goes out of stock, yours should already be active and Prime eligible, or a reseller will take the Featured Offer and the listing will lose sales velocity.</li>
<li><strong>Check weekly until the offer is gone, then for 90 days after.</strong> If "Sold by Amazon.com" comes back after going out of stock, a supply route is still open. Go back to step one.</li>
</ol>
<p>A worked example helps with planning. Say the Inventory report shows 1,200 sellable units of your top ASIN and Amazon ships about 150 a week. That is 8 weeks of cover. One confirmed purchase order for 600 more units pushes it to 12. If you want Amazon off the listing before a retail line review in March, the last purchase order you can afford to ship is the one you already sent, and the decision has to be made in December.</p>
<h2>What to Expect During and After the Sell-Down</h2>
<p>The sell-down period is when brands do the most damage to themselves, mostly through price.</p>
<h3>Amazon's price follows every other price</h3>
<p>Amazon Retail sets its own price and follows lower prices it finds elsewhere, including the offers of third-party sellers on the same listing and the websites of other retailers. It does not commit to a minimum advertised price policy. If you drop your Seller Central price to win the Featured Offer from Amazon, Amazon usually follows you down, and you have lowered the price for every seller on the page without winning anything. The same thing happens when your own website runs a sale. Hold prices steady across channels until Amazon is out. Our breakdown of <a href="https://www.onlinebrandgrowth.com/blog/1p-vs-3p">1P vs 3P on Amazon</a> explains who controls price in each model.</p>
<h3>Your ads stop where Amazon holds the Featured Offer</h3>
<p>Sponsored Products ads from your seller account display only when your own offer is the Featured Offer. On ASINs where Amazon holds it, your campaigns will show impressions falling toward zero with no change in bids. That is expected. Leave the campaigns in place with their history, and do not raise bids to compensate.</p>
<h3>Run the margin on both sides of the change</h3>
<p>Wholesale revenue from Amazon is going away, and marketplace revenue is replacing it at a different margin with fees and ad spend attached. Put your expected selling price and landed cost into our free <a href="https://www.onlinebrandgrowth.com/calculator">Amazon profit calculator</a> before you reject the first purchase order, so you know what each unit is worth once you are the seller. For some heavy or low-priced items the math favors leaving them with Amazon.</p>
<h3>Resellers return when Amazon leaves</h3>
<p>When Amazon's offer disappears, the Featured Offer is open, and your account is rarely the only one that notices. Resellers who were priced out by Amazon come back. The distributor that was shipping to Amazon may still have your product on hand and a new reason to move it, and that stock tends to surface under small seller accounts a few weeks later. Our article on <a href="https://www.onlinebrandgrowth.com/blog/diverted-inventory-on-amazon">diverted inventory on Amazon</a> explains how to trace it.</p>
<p>Count the sellers on each top ASIN the week Amazon goes out of stock, and again every week for the next quarter. If the Featured Offer disappears entirely instead of moving to you, the cause is normally an outside price, which we cover in the guide to a <a href="https://www.onlinebrandgrowth.com/blog/amazon-buy-box-suppressed">suppressed Amazon Buy Box</a>. Brands that do not want to staff the monitoring and enforcement work use OBG's <a href="https://www.onlinebrandgrowth.com/360-brand-protection">360 Brand Protection</a>, which handles unauthorized-seller and MAP enforcement as an ongoing program.</p>
<h2>When Keeping Amazon as a Seller Makes Sense</h2>
<p>Removing Amazon is the right call when price control matters to your other accounts or when you can run the channel better yourself. It is the wrong call in a few cases.</p>
<ul>
<li>The item is heavy, bulky or priced so low that FBA fees take most of the margin, and Amazon orders it reliably by the pallet.</li>
<li>Your team has no one to manage a Seller Central account, and no partner lined up to do it.</li>
<li>Amazon's purchase orders are a large share of company revenue and the cash flow gap during the changeover would hurt.</li>
</ul>
<p>Many brands end up splitting the catalog. Amazon keeps the items it orders consistently, and the brand or its distributor sells everything else. The rule that makes a split work is that no ASIN has two sources. When Amazon and another authorized seller both hold the same item, they compete on price and Amazon rarely loses. Our comparison of <a href="https://www.onlinebrandgrowth.com/blog/selling-to-amazon-vs-selling-through-a-distributor">selling to Amazon vs selling through a distributor</a> goes through the trade-offs with numbers.</p>
<h2>Frequently asked questions</h2>
<h3>Why is Amazon selling my product when I never sold to them?</h3>
<p>A distributor or wholesaler you supply is almost certainly selling it to Amazon through its own vendor account. Amazon buys from distributors as well as from brands, and the brand does not see those purchase orders.</p>
<h3>Can I get Amazon removed from my listing through Brand Registry?</h3>
<p>No. Brand Registry's Report a Violation tool is for intellectual property infringement, and a genuine product that Amazon bought through a legitimate supply chain does not infringe your trademark. The way to remove Amazon is to stop the supply.</p>
<h3>How long does it take for Amazon to stop selling my product after I stop shipping to them?</h3>
<p>It takes as long as Amazon's remaining inventory lasts. Divide its sellable on-hand units by its weekly unit sales to estimate the weeks of cover, and add time for any open purchase orders you still ship.</p>
<h3>Can I sell on Seller Central while Amazon is still selling the same product?</h3>
<p>Yes, both offers can sit on the same listing. Amazon Retail will usually hold the Featured Offer and will often follow your price down if you try to undercut it, so most brands wait for Amazon to sell out before investing in their own offer.</p>
<h3>Will Amazon keep sending purchase orders after I mark an item unavailable?</h3>
<p>It can. Marking an item Permanently Unavailable in Vendor Central reduces purchase orders but does not guarantee they stop, so keep rejecting any that arrive for that item.</p>
<h2>Find Out Who Is Really Supplying Your Listings</h2>
<p>If you want to stop Amazon from selling your products, the work starts with knowing exactly which offers are on your ASINs and where each seller's inventory comes from. Online Brand Growth is a founder-led fractional Amazon operator based in Charlotte, NC. Our free OBG360™ Amazon Channel Audit of your Seller Central account shows who holds the Featured Offer on each listing, how often, and what it is costing you, followed by a free strategy call to plan the changeover. <a href="https://app.iclosed.io/e/obg/audit-discovery-call">Book a free discovery call</a> to get the audit started.</p>
`,
}

export default post
