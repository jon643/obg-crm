import type { BlogPost } from '@/lib/blog'

// Written by the Claude OBG blog task.

const post: BlogPost = {
  title: `How to Find Out Who Is Selling My Products on Amazon`,
  description: `How to find out who is selling my products on Amazon: read the offer listing, pull each seller's legal business name, and trace where the stock came from.`,
  publishDate: '2026-12-04',
  htmlContent: `<p>To find out who is selling your products on Amazon, open the offer listing on each ASIN, click every seller name through to its seller profile, and record the business name and address shown under Detailed Seller Information. Amazon has displayed that information on Amazon.com seller profiles since September 2020, so nearly every US offer resolves to a registered company or a named individual. The storefront name is a label the seller can change tonight. The Seller ID and the legal entity behind it are what you can act on. Once you have those, the harder question is which of your own accounts supplied the stock, and answering it usually takes a dated seller log and a test buy.</p>
<p>Most brand owners find the problem sideways. A retail buyer emails a screenshot of a price they refuse to match. Your Featured Offer share slips on a top ASIN while ad spend holds steady. The first instinct is to file something with Amazon, and that is premature. You cannot pick a remedy until you know whether the seller is one of your dealers under a second name, a customer of your distributor, or a stranger with a pallet of closeouts.</p>
<h2>Where Amazon Shows You Who the Sellers Are</h2>
<p>Everything you need for the first pass is public, and you should collect it from a browser that is not logged in to your seller account. Go to the product detail page and look under the Featured Offer for the link that lists other offers. Depending on the layout it reads something like "New (6) from $18.49" or sits in a box labeled "Other sellers on Amazon." Clicking it opens the full offer listing: one row per offer with price, shipping, condition, and two fields that matter more than the rest.</p>
<h3>Read "Sold by" and "Ships from" as two separate facts</h3>
<p>"Sold by" is the seller of record, the account that owns the offer and gets paid. "Ships from" tells you who fulfills it. When an offer says it ships from Amazon and is sold by a third party, that seller has inventory sitting in FBA, which means they bought enough units to send in a shipment and they compete for the Featured Offer on equal footing with you. When both fields show the seller's name, the order is merchant fulfilled, and the stock may be a few units in a garage or a drop-ship arrangement with someone else's warehouse.</p>
<p>Click the seller name. The seller profile page shows feedback ratings, return policy and, lower down, a block headed Detailed Seller Information with a Business Name and a Business Address. Look at the page URL as well. It contains a parameter that starts with "seller=" followed by a string of letters and numbers, usually beginning with A. That string is the Seller ID. Storefront names get changed often, sometimes specifically to shake off brand owners. The Seller ID stays with the account, so it is the key you track.</p>
<h3>When the seller is Amazon.com</h3>
<p>If the offer reads "Ships from Amazon.com, Sold by Amazon.com," the seller is Amazon's own retail arm buying wholesale through Vendor Central. Either you sell to Amazon directly, or someone in your distribution chain does. When a brand has never signed a vendor agreement, the answer is almost always a distributor with a Vendor Central account. That is a conversation with the distributor, not a case to file. The trade-offs between the two models are covered in our <a href="https://www.onlinebrandgrowth.com/blog/1p-vs-3p">1P vs 3P guide</a>.</p>
<h2>What Each Source Tells You and What It Misses</h2>
<p>No single page gives you the full picture. I use five sources, and each one has a blind spot worth knowing before you rely on it.</p>
<table>
<thead>
<tr>
<th>Source</th>
<th>What you learn</th>
<th>What it misses</th>
</tr>
</thead>
<tbody>
<tr>
<td><strong>Offer listing on the detail page</strong></td>
<td>Every active offer right now: seller name, price, condition, fulfillment method</td>
<td>Sellers who are out of stock today, and offers Amazon hides from the list at that moment</td>
</tr>
<tr>
<td><strong>Seller profile page</strong></td>
<td>Seller ID, Business Name, Business Address, feedback volume and age</td>
<td>The people behind the entity, and whether the address is a real warehouse or a mail drop</td>
</tr>
<tr>
<td><strong>Seller storefront</strong></td>
<td>The rest of their catalog, which shows whether they carry your competitors or only brands from one distributor</td>
<td>Where any of it was purchased</td>
</tr>
<tr>
<td><strong>State business registry</strong></td>
<td>Formation date, registered agent, and in many states the officers or members</td>
<td>Sellers registered abroad or operating as individuals</td>
</tr>
<tr>
<td><strong>Test buy</strong></td>
<td>Lot code, expiration date, packaging version, return address on the label, invoice details</td>
<td>Nothing about sellers you did not buy from, and it costs money per unit</td>
</tr>
</tbody>
</table>
<h2>How to Build a Seller Log for Your Catalog</h2>
<p>A one-time look tells you who is on the listing this afternoon. Sellers rotate in and out as their stock runs down and replenishes, so what you need is a log with dates. A small catalog can be run by hand in a spreadsheet. A large one needs the checking automated, though the columns stay the same.</p>
<ol>
<li><strong>List every ASIN, including the ones you did not create.</strong> Search Amazon for your brand name and for your UPCs. Resellers often build duplicate listings, multipacks and bundles that never appear in your own Manage All Inventory view.</li>
<li><strong>Open the offer listing for each ASIN and record every row.</strong> Capture the date, ASIN, seller display name, Seller ID, price, shipping charge, condition and whether the offer is FBA or merchant fulfilled. Take a screenshot that includes the date.</li>
<li><strong>Pull the entity details from each seller profile.</strong> Add Business Name and Business Address to the row exactly as displayed, typos included. Note feedback count and how far back the feedback goes, which tells you roughly how long the account has been active.</li>
<li><strong>Mark each seller against your authorized list.</strong> Compare Business Name, address and phone number with your customer master and your distributors' dealer lists. Three statuses are enough at this stage: authorized, unauthorized, unknown.</li>
<li><strong>Repeat on a fixed schedule.</strong> Weekly is the minimum for top sellers. Check at different times of day, because some resellers only raise inventory or drop price overnight and on weekends when they expect nobody is watching.</li>
<li><strong>Track first seen and last seen dates per Seller ID.</strong> A seller who appears within two weeks of every distributor shipment is giving you a timeline.</li>
</ol>
<p>Once the log has a month of history, sort it by Seller ID and count appearances. In most catalogs a handful of accounts produce the bulk of the offers, and those are where your tracing time should go. For alert thresholds and reporting cadence, our <a href="https://www.onlinebrandgrowth.com/blog/amazon-reseller-monitoring">reseller monitoring playbook</a> picks up where this log leaves off.</p>
<h2>Turning a Storefront Name Into a Real Company</h2>
<p>The Business Name on the profile is your starting thread. Run it through the business entity search on the Secretary of State website for the state in the address. Most states return the formation date, status, registered agent and principal office at no charge, and many list officers, managers or members. Now you have a person's name to match against your customer records.</p>
<p>Cross-check the address next. Paste it into a map search and look at the building. A warehouse with dock doors suggests a wholesale operation with real volume. A shipping store or a registered agent's office suggests someone who would rather not be found, and it means a mailed letter may sit unopened. An address that matches one of your dealers' ship-to locations settles the question on the spot. It happens more often than brands expect: a dealer sets up a separate LLC for Amazon and registers it at the same building.</p>
<p>Federal law backs up what you see on the profile. Under the INFORM Consumers Act, in effect since June 27, 2023, online marketplaces must collect and verify bank, tax and contact information from high-volume third-party sellers, defined as those with 200 or more separate sales and $5,000 or more in gross revenue in a continuous 12-month period. For sellers above $20,000 in annual gross revenue on the platform, the marketplace must also disclose the seller's name, physical address and a working contact method to shoppers. The <a href="https://www.ftc.gov/business-guidance/resources/informing-businesses-about-inform-consumers-act">FTC's guidance on the INFORM Consumers Act</a> lays out the specifics. One exception matters for your log: a seller operating only from a residence may show just a country and state in place of a street address, so a thin address on a profile is not automatic proof of a fake one.</p>
<h2>Tracing Where Their Stock Came From</h2>
<p>Identifying the seller is half the job. A cease and desist letter to one storefront does nothing about the account that sold them 600 units, and that account will sell to the next storefront as well.</p>
<h3>Start with the price</h3>
<p>Work backward from the offer price. Subtract Amazon's referral fee and the FBA fulfillment fee for the size tier, then allow for inbound freight. Our free <a href="https://www.onlinebrandgrowth.com/calculator">Amazon profit calculator</a> does this arithmetic in a minute. What remains is the most that seller could have paid per unit and still broken even. If the figure is below your distributor price, the goods did not come through a normal wholesale order. They came from a closeout, a liquidation lot, a returned-goods sale, or a customer who received deeper terms than they should have. If it sits comfortably above distributor cost, you are probably looking at a dealer or a dealer's customer.</p>
<h3>Then read the unit</h3>
<p>Order one unit from each priority seller and record what arrives. Lot codes and production dates narrow the source to a production run, and your shipping records narrow the run to the customers who received it. Packaging revisions do the same job for products without lot codes. The return address on the shipping label of a merchant fulfilled order is frequently a different address from the one on the seller profile, and it is often the real one. Our walkthrough of an <a href="https://www.onlinebrandgrowth.com/blog/amazon-test-buy-for-unauthorized-sellers">Amazon test buy for unauthorized sellers</a> covers the documentation standard to follow so the evidence holds up later.</p>
<p>The table below is how I sort sellers after the first round of evidence. A single seller can fit more than one row.</p>
<table>
<thead>
<tr>
<th>Seller type</th>
<th>Typical signals</th>
<th>Likely source of stock</th>
</tr>
</thead>
<tbody>
<tr>
<td><strong>Authorized dealer under another name</strong></td>
<td>Address or officer matches a customer record, steady FBA inventory, price near MAP</td>
<td>Their own purchase orders with you</td>
</tr>
<tr>
<td><strong>Distributor's customer</strong></td>
<td>Storefront full of brands from one distributor, appears shortly after distributor shipments</td>
<td>A distributor selling to accounts you never approved</td>
</tr>
<tr>
<td><strong>Diverter or closeout buyer</strong></td>
<td>Large quantity, price below wholesale, older lot codes, short-dated product</td>
<td>Liquidation, discontinued-item sales, promotional or export deals that came back</td>
</tr>
<tr>
<td><strong>Retail arbitrage seller</strong></td>
<td>Few units, merchant fulfilled, inconsistent availability, retailer stickers on the box</td>
<td>Store shelves and retailer clearance events</td>
</tr>
<tr>
<td><strong>Counterfeiter or listing hijacker</strong></td>
<td>Price far below any real cost, new account, product differs from your control sample</td>
<td>Not your supply chain at all</td>
</tr>
</tbody>
</table>
<p>If you cannot separate two distributors from the evidence, give yourself better evidence on the next shipment. Some brands mark outer cartons or use a distinct lot sequence per distributor for a quarter. When the marked units surface on Amazon, the argument is over.</p>
<h2>What to Do Once You Know Who They Are</h2>
<p>The seller type decides the remedy, which is why identification comes first. An authorized dealer selling under a second name is a contract matter: point to the clause in the dealer agreement, set a deadline, and apply the consequence the agreement names. If your agreements do not address marketplace sales at all, fix that before sending anything, starting with an <a href="https://www.onlinebrandgrowth.com/blog/amazon-authorized-reseller-program-for-brands">authorized reseller program</a> that states who may sell on Amazon and under which storefront.</p>
<p>A distributor's customer is the distributor's problem to solve, and your log gives you the dates and Seller IDs to make that conversation short. Diverted and closeout stock calls for a look at your own selling practices, since the product left your building with your permission at some point.</p>
<p>Amazon itself will act in a narrower set of cases than most brands assume. Brand Registry's Report a Violation tool is built for intellectual property claims such as counterfeits and trademark misuse. Amazon treats distribution agreements as a private matter between you and your resellers, so a report that says only "this seller is not authorized" generally goes nowhere, and repeated inaccurate reports can put your reporting privileges at risk. The full sequence, from first notice to escalation, is laid out in our guide on <a href="https://www.onlinebrandgrowth.com/blog/how-to-remove-unauthorized-amazon-sellers">how to remove unauthorized Amazon sellers</a>.</p>
<p>Keeping the log current is the part that wears teams down, because sellers come back under new storefront names. OBG's <a href="https://www.onlinebrandgrowth.com/360-brand-protection">360 Brand Protection</a> automates the monitoring and the first rounds of enforcement for brands that would rather not staff it internally. Whichever way you run it, the standard is the same: every offer on every ASIN tied to a Seller ID and a known entity.</p>
<h2>Frequently asked questions</h2>
<h3>How can I see all the sellers on my Amazon listing?</h3>
<p>Open the product detail page and click the link under the Featured Offer that shows other offers, often labeled "Other sellers on Amazon" or "New (number) from (price)." The panel that opens lists each active offer with its price, condition, "Ships from" and "Sold by" fields.</p>
<h3>Does Amazon show the real name and address of third-party sellers?</h3>
<p>Yes, for Amazon.com. Each seller profile page has a Detailed Seller Information block with a Business Name and Business Address, which Amazon began displaying for US sellers in September 2020. Sellers who operate only from a home address may show less detail.</p>
<h3>Can Amazon tell me where a seller bought my products?</h3>
<p>No. Amazon does not share a seller's supplier or invoices with brand owners. You trace the source yourself by using lot codes from test buys, shipment timing and pricing math, then confirm it with the distributor or dealer involved.</p>
<h3>Is it illegal for someone to resell my products on Amazon without permission?</h3>
<p>Usually not by itself. In the US, a person who lawfully buys genuine goods can generally resell them, and Amazon does not enforce private distribution agreements. Your options come from contracts with your own dealers and from intellectual property claims when the goods are counterfeit or materially different. Speak with counsel about your specific situation.</p>
<h2>Find Out What Else Is Happening in Your Account</h2>
<p>Unknown sellers are rarely the only leak. The same accounts that lose Featured Offer share to resellers tend to have pricing and catalog issues feeding the problem. Online Brand Growth is a founder-led fractional Amazon operator based in Charlotte, NC, and we offer a free <a href="https://www.onlinebrandgrowth.com/amazon-audit">OBG360™ Amazon Channel Audit</a> of your Seller Central account, followed by a free strategy call to walk through what we found, including who is on your listings and what it is costing you.</p>
`,
}

export default post
