import type { BlogPost } from '@/lib/blog'

// Written by the Claude OBG blog task.

const post: BlogPost = {
  title: `Amazon Commingled Inventory: What Ended and What to Check`,
  description: `Amazon commingled inventory ended for FBA shipments on March 31, 2026. See what changed for brand owners and resellers, and how to check your barcode setup.`,
  publishDate: '2026-12-13',
  htmlContent: `<p>Amazon commingled inventory was the FBA practice of pooling identical units from different sellers under the manufacturer barcode, so an order placed with one seller could be filled with a unit that another seller had shipped in. Amazon ended the practice for inventory shipped to its fulfillment centers on or after March 31, 2026. Brand owners who hold the Brand Representative selling role in Brand Registry can now send units that carry a manufacturer barcode without an Amazon sticker, and resellers have to put an Amazon barcode on every unit. For a brand, the pooling risk is mostly gone. What remains is a setup question: whether your role, your barcode settings and your resellers all match the new rules.</p>
<p>That matters because commingling used to be the first suspect whenever a brand saw a counterfeit complaint on a product it made itself. A shopper bought from the brand's own offer, received a unit with a crushed box or a strange lot code, and left a one-star review saying the product was fake. Nobody could prove whose unit it was. Under the current rules you can usually answer that question, as long as your account is set up the way Amazon now expects.</p>
<h2>What Amazon Commingled Inventory Was</h2>
<p>Every unit in an Amazon fulfillment center is tracked by a barcode. For years, FBA sellers could choose between two kinds.</p>
<p>The first is the manufacturer barcode: the UPC, EAN or ISBN printed on the retail packaging. Amazon called this option stickerless, commingled inventory. Because every seller's unit of that product carried the same code, Amazon treated the units as interchangeable. When a shopper ordered from Seller A, Amazon could ship the closest unit in its network, even if Seller B had sent it in, and settle ownership on paper afterward.</p>
<p>The second is the Amazon barcode, a label printed from Seller Central that carries the FNSKU. An FNSKU is tied to one seller and one SKU, so a labeled unit stays linked to the account that sent it from receiving through to the customer's doorstep.</p>
<p>Commingling was popular for a plain reason. It let sellers skip the labeling step, and it let Amazon place inventory closer to shoppers without moving boxes between buildings.</p>
<h3>Why brands distrusted it</h3>
<p>The pooled bin was only as clean as the worst seller feeding it. If a reseller sent in counterfeit, expired, relabeled or shelf-worn units under the same UPC, those units could go out against the brand's own offer. The complaint, the return and the review then landed on the brand. Product authenticity complaints in Account Health are tied to the seller of record, not to whoever supplied the physical unit, so a brand could be asked to prove the authenticity of a product it manufactured.</p>
<p>Commingling also made enforcement evidence unreliable. A test buy from a suspect seller might arrive as a unit that seller never touched. That weakened the one piece of proof a counterfeit report depends on.</p>
<h2>What Changed on March 31, 2026</h2>
<p>Amazon announced the end of commingling at its Accelerate conference in September 2025. In its own <a href="https://sellingpartners.aboutamazon.com/amazon-announces-new-tools-to-help-sellers-save-time-and-money">summary of the announcement</a>, Amazon said brand owners would no longer need to apply an FBA sticker to products that have a manufacturer barcode, and it estimated the move to stickerless inventory would save sellers about $600 million a year. The Seller Central notice that followed set the date: the new rules apply to inventory shipped on or after March 31, 2026.</p>
<p>The rule has two inputs. One is who you are on that product. The other is whether the unit carries a manufacturer barcode.</p>
<table>
<thead>
<tr>
<th>Who is sending the unit</th>
<th>Unit has a manufacturer barcode</th>
<th>Unit has no manufacturer barcode</th>
</tr>
</thead>
<tbody>
<tr>
<td>Brand owner with the Brand Representative selling role in Brand Registry</td>
<td>No Amazon barcode sticker needed</td>
<td>Amazon barcode required</td>
</tr>
<tr>
<td>Reseller, meaning any seller without that role for the brand</td>
<td>Amazon barcode required, even though the UPC is on the box</td>
<td>Amazon barcode required</td>
</tr>
</tbody>
</table>
<p>Two details in that table get missed. Brand Registry enrollment alone is not the test. The selling account needs the Brand Representative role for that specific brand, and plenty of brands have a selling account that was attached years ago under a different role or never attached at all. Also, a brand owner's stickerless units are no longer pooled with anyone. Since every other seller of the product must use an FNSKU label, the units scanned in under the manufacturer barcode are the brand's and nobody else's.</p>
<h2>What the Change Fixes for Brands, and What It Does Not</h2>
<h3>Complaints trace back to the right seller</h3>
<p>When each reseller's units carry that reseller's own FNSKU, a bad unit is tied to the account that shipped it. A counterfeit sold through a reseller's offer is now that reseller's problem in Account Health, and it no longer leaks into orders placed with you.</p>
<h3>Test buys mean what they appear to mean</h3>
<p>A test buy is now much stronger evidence, because the unit you receive from a seller's FBA offer is a unit that seller sent in. If you are building a counterfeit or material difference case, our guide to running an <a href="https://www.onlinebrandgrowth.com/blog/amazon-test-buy-for-unauthorized-sellers">Amazon test buy for unauthorized sellers</a> covers what to photograph and how to document the order.</p>
<h3>One pool of inventory for every channel</h3>
<p>Brand owners who used to sticker everything, purely to stay out of the commingled bin, can stop. A case of product with only the UPC on it can go to a retailer, a distributor or an FBA shipment without rework. For a brand shipping tens of thousands of units a month, removing a per-unit labeling step from the 3PL invoice is real money. You can see what it does to unit economics by running your numbers through the <a href="https://www.onlinebrandgrowth.com/calculator">OBG profit calculator</a>.</p>
<h3>What it does not fix</h3>
<p>The end of commingling is an inventory tracking change. It is not a brand protection program, and four problems remain.</p>
<ul>
<li><strong>Unauthorized sellers can still list.</strong> A reseller with genuine product only has to print labels. The cost of a sticker per unit will not push a diverter off your listing. If you do not know who those sellers are yet, start with <a href="https://www.onlinebrandgrowth.com/blog/how-to-find-out-who-is-selling-my-products-on-amazon">how to find out who is selling your products on Amazon</a>.</li>
<li><strong>Counterfeits can still be sold.</strong> They now travel under the counterfeiter's own label. That makes them easier to prove and easier to report, but someone still has to buy the unit, document it and file the report.</li>
<li><strong>Customer returns still re-enter your stock.</strong> When a shopper returns a unit bought from you and Amazon grades it sellable, it goes back into your inventory. A swapped or used item that passes inspection becomes your next customer's complaint. This was often blamed on commingling and it has nothing to do with it.</li>
<li><strong>Older inventory may still be in the network.</strong> The rule applies to shipments from March 31, 2026 onward. Slow-moving SKUs that were received under the old manufacturer barcode setup before that date deserve a look, especially if they are the ones drawing complaints.</li>
</ul>
<h2>How to Check Your Own Setup</h2>
<p>Run this once for the account, then again whenever you add a product line or change who ships your FBA inventory.</p>
<ol>
<li><strong>Confirm your selling role in Brand Registry.</strong> Find out which role your selling account holds for each brand you own. Brand Registry support can confirm it, and if the account is not listed as a Brand Representative, open a case there and ask to have the role updated. Until that is corrected, Amazon treats your account as a reseller of your own product.</li>
<li><strong>Check your default barcode setting.</strong> In Seller Central, open Settings, then Fulfillment by Amazon, and find the FBA Product Barcode Preference. This default decides which barcode type new FBA listings receive. Many brands set it to Amazon barcode years ago to avoid commingling and never revisited it.</li>
<li><strong>Read the FNSKU on every active SKU.</strong> In Manage FBA Inventory, add the FNSKU column. An FNSKU that matches the ASIN, usually starting with B0, means the SKU is tracked by manufacturer barcode. One that starts with X00 means it is tracked by Amazon barcode and every unit needs a label.</li>
<li><strong>Verify the code printed on the pack.</strong> The UPC or EAN on the physical unit has to be the one registered to that ASIN in Amazon's catalog. Multipacks, bundles and case packs need their own code. A six-pack that shows the single-unit UPC through the shrink wrap will be received as singles.</li>
<li><strong>Decide SKU by SKU whether to switch.</strong> Barcode type is generally fixed when a SKU is first converted to FBA, so moving a stickered SKU to manufacturer barcode usually means creating a new SKU on the same ASIN and selling through the old one. Do it first for high-volume items, where the labeling savings are largest.</li>
<li><strong>Update your 3PL or prep center instructions.</strong> Tell them in writing which SKUs ship stickerless and which still get labels. A shipment that arrives with the wrong label type can be held up at receiving or relabeled at your expense. Our guide to <a href="https://www.onlinebrandgrowth.com/blog/labels-for-fba">labels for FBA</a> has the placement and print specs.</li>
<li><strong>Watch the complaint data for 60 days.</strong> After any change, check Voice of the Customer under the Performance menu, the FBA customer returns report under Fulfillment reports, and the product authenticity section of Account Health every week. You are looking for return reasons such as "not as described" or "different from what was ordered" on SKUs that had none before.</li>
</ol>
<h2>Food, Beverage and Other Dated Products</h2>
<p>CPG brands should be more careful than everyone else here. Before the 2026 change, Amazon's manufacturer barcode eligibility rules excluded several kinds of products, including expiration-dated items and consumable or topical products such as skin creams and shampoos. Those SKUs had to carry an Amazon barcode no matter who sent them. The announcement about commingling did not spell out how those exclusions are handled now, and sellers of dated products asked about it in the Seller Central forums without getting a clear public answer.</p>
<p>So do not assume a snack bar or a supplement qualifies for stickerless shipping just because you own the brand. Check what Seller Central shows for that SKU when you convert it to FBA and when you build a shipment in Send to Amazon. If the workflow asks for Amazon barcode labels, the SKU needs them.</p>
<p>There is also a reason to keep labeling some dated products by choice. An Amazon barcode label printed per lot, together with the expiration date on the unit, gives your team a clean way to match a complaint to a production run. If you sell anything with a shelf life, traceability is worth more than the labeling savings.</p>
<h2>What to Tell Distributors and Authorized Resellers</h2>
<p>If other companies sell your product on Amazon with your blessing, the rule change landed on them harder than on you. Every unit they send to FBA now needs an Amazon barcode, and that label has to cover the manufacturer barcode so the fulfillment center scans only one code.</p>
<p>Settle these points with each of them before their next shipment.</p>
<ul>
<li><strong>Who applies the labels.</strong> They can label units themselves, pay a prep center, or pay Amazon's FBA Label Service a per-unit fee. Do not agree to print another company's FNSKU on your production line without thinking it through. Those units can then only be sold by that one seller.</li>
<li><strong>What the labels must not cover.</strong> Lot codes, expiration dates and any <a href="https://www.onlinebrandgrowth.com/blog/amazon-transparency-program">Amazon Transparency</a> code have to stay readable. Put it in your reseller agreement. A covered or removed lot code is also one of the clearest signs of diverted product when you find it on a unit from a seller you do not recognize.</li>
<li><strong>Which account holds which role.</strong> If a distributor runs your Amazon channel as the exclusive seller, find out what Brand Registry role its selling account holds for your brand. That role decides whether its shipments can go in stickerless.</li>
</ul>
<p>The change also helps you police the channel. When an authorized reseller's units and an unknown seller's units no longer share a bin, a test buy tells you whose product you are holding. Compare the lot code against your shipping records and you can often name the account it was sold to. Our guide to <a href="https://www.onlinebrandgrowth.com/blog/diverted-inventory-on-amazon">diverted inventory on Amazon</a> explains how to trace a unit back to the leak.</p>
<p>If the list of unknown sellers is longer than your team can chase, that is the work our <a href="https://www.onlinebrandgrowth.com/360-brand-protection">360 Brand Protection</a> program takes on: unauthorized seller removal and MAP enforcement.</p>
<h2>Frequently asked questions</h2>
<h3>Does Amazon still commingle inventory?</h3>
<p>No. Amazon ended commingling in FBA for inventory shipped on or after March 31, 2026. Resellers must now label every unit with an Amazon barcode, so units from different sellers are tracked separately.</p>
<h3>Do I still need FNSKU labels if I own the brand?</h3>
<p>Not on products that carry a manufacturer barcode, provided your selling account holds the Brand Representative role for that brand in Brand Registry. Products with no UPC, EAN or ISBN still need an Amazon barcode, and some product types may still require one.</p>
<h3>Can another seller's counterfeit still be shipped to my customer?</h3>
<p>It should not be under the current rules, because your stickerless units are no longer pooled with any other seller's inventory. If your customers still report fakes, look at customer returns that were put back into your sellable stock and at inventory received before March 31, 2026.</p>
<h3>How do I tell whether a SKU uses a manufacturer barcode or an Amazon barcode?</h3>
<p>Look at the FNSKU column in Manage FBA Inventory. If the FNSKU is the same as the ASIN, the SKU is tracked by manufacturer barcode. If it starts with X00, it is tracked by Amazon barcode and needs a label on every unit.</p>
<h3>Does the end of commingling stop unauthorized sellers?</h3>
<p>No. It makes each seller's units traceable, but a reseller with genuine product can still list on your ASIN by applying Amazon barcode labels. Removing them takes supply chain control and trademark enforcement.</p>
<h2>Get Your Barcode Setup and Seller List Checked</h2>
<p>The end of Amazon commingled inventory removed a risk brands could not control and left a short list of things they can: the Brand Registry role on the selling account, the barcode type on each SKU and the sellers sharing each listing. Online Brand Growth is a founder-led fractional Amazon operator based in Charlotte, NC. Our free OBG360™ Amazon Channel Audit of your Seller Central account reviews those settings alongside your listings, advertising and account health, followed by a free strategy call to go through what we found. <a href="https://app.iclosed.io/e/obg/audit-discovery-call">Book a free discovery call</a> to get the audit started.</p>
`,
}

export default post
