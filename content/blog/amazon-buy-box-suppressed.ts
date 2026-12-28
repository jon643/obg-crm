import type { BlogPost } from '@/lib/blog'

// Written by the Claude OBG blog task.

const post: BlogPost = {
  title: `Amazon Buy Box Suppressed: Why It Happens and How to Fix It`,
  description: `Amazon Buy Box suppressed? See why the Featured Offer disappears, how to find the cause in Pricing Health, and the steps that bring it back.`,
  publishDate: '2026-12-10',
  htmlContent: `<p>When the Amazon Buy Box is suppressed, the detail page shows no Featured Offer at all. The Add to Cart and Buy Now buttons are replaced by a "See All Buying Options" button, even if you are the only seller on the listing. The most common cause for an established brand is price: Amazon found the same product for less at another major retailer, or your price jumped well above its recent level. The fix is to find which price Amazon is comparing you to in Pricing Health, then either meet that price or correct it at the source.</p>
<p>This is a different problem from losing the Buy Box to another seller, and it calls for a different response. When a reseller takes the Featured Offer, a sale still happens on your listing. When the Featured Offer is suppressed, nobody holds it. The shopper has to open a list of offers and pick one, and fewer of them finish the purchase. Your Sponsored Products ads stop serving for that ASIN at the same time, so the sales drop arrives from two directions at once.</p>
<h2>What a Suppressed Buy Box Looks Like</h2>
<p>Amazon now calls the Buy Box the Featured Offer. It is the offer shown in the purchase area near the top of a product detail page. Amazon's own guide to <a href="https://sell.amazon.com/blog/buy-box-featured-offer">the Featured Offer</a> explains that when no offer qualifies to be featured, shoppers see an option to view all offers in place of the usual buttons. Sellers call this a suppressed Buy Box, a term Amazon itself does not use.</p>
<p>Check the page the way a shopper would. Open the ASIN in a private browser window while signed out, and look at the right-hand column on desktop or just below the images on mobile. If you see "See All Buying Options" where Add to Cart should be, the Featured Offer is gone for everyone.</p>
<table>
<thead>
<tr>
<th>What you see</th>
<th>What it means</th>
<th>Where to go next</th>
</tr>
</thead>
<tbody>
<tr>
<td>Add to Cart is there, sold by another seller</td>
<td>You lost the Featured Offer to a competing offer</td>
<td>Offer comparison, then seller enforcement</td>
</tr>
<tr>
<td>"See All Buying Options", and your offer is in the list</td>
<td>The Featured Offer is suppressed. No offer qualifies.</td>
<td>Pricing Health, then the steps in this article</td>
</tr>
<tr>
<td>"Currently unavailable"</td>
<td>No active offer exists. You are out of stock or your offer is inactive.</td>
<td>Manage All Inventory and the Inactive Offers tab</td>
</tr>
</tbody>
</table>
<p>If your situation is the first row, our playbook for when you have <a href="https://www.onlinebrandgrowth.com/blog/lost-the-buy-box-to-an-unauthorized-seller-on-amazon">lost the Buy Box to an unauthorized seller</a> is the better starting point. The rest of this article covers the second row, with a short section on the third.</p>
<h2>Why Amazon Suppresses the Buy Box</h2>
<p>Amazon features an offer only when it believes the shopper is getting a fair deal from a reliable seller. Its seller documentation lists three things that make an offer ineligible: running out of stock, a price that is too high and a price that is too low. For a brand selling its own products, price is the usual one.</p>
<h3>A lower price at another retailer</h3>
<p>Amazon tracks what it calls the competitive price, which it defines as the lowest price for an item from other major retailers outside Amazon. To count as competitively priced, your price plus shipping has to be less than or equal to that number. Seller Central labels it the competitive external price.</p>
<p>The trouble for a brand is that the price which triggers suppression is rarely one it set. A big-box retailer runs a weekend promotion. A grocery chain's website puts your 12-pack on rollback. Your own direct-to-consumer site launches a sitewide sale. Each of these can become the competitive external price, and your Amazon offer, unchanged for months, is suddenly the expensive one.</p>
<h3>A price well above your own recent price</h3>
<p>Amazon's Marketplace Fair Pricing Policy lists setting a price significantly higher than recent prices for the same product as a practice that harms customer trust. The consequences it names are removal of the Featured Offer, removal of the offer itself, suspended shipping and, in serious cases, loss of selling privileges. This catches brands that end a long promotion and return to full price, or that raise price sharply to slow sales ahead of a stockout. The price may be your normal one, but Amazon compares it to what shoppers paid recently.</p>
<h3>A price Amazon thinks is a mistake</h3>
<p>A price far below the usual level can be flagged as a potential pricing error. Here the offer is deactivated outright, so the page may show "Currently unavailable" if you are the only seller. These offers appear on the Inactive Offers tab of Pricing Health, and Amazon asks you to confirm or update the price before the offer goes live again.</p>
<h3>Stock, account health and new offers</h3>
<p>An out-of-stock offer cannot be featured. Order experience counts too: Amazon weighs shipping speed and the metrics on your Account Health page. A brand-new seller account or a newly created ASIN may also go without a Featured Offer for a while, since eligibility rules vary by category and depend partly on selling history.</p>
<h2>How to Find the Cause in Seller Central</h2>
<h3>Manage All Inventory</h3>
<p>Go to Inventory, then Manage All Inventory. The "Price and shipping costs" column shows whether your offer is the Featured Offer. If you do not see that status, open Preferences and turn on the Featured Offer setting. In the same column, select "View reference and business prices". That panel shows the competitive external price and the lowest Amazon store price for the ASIN. If the competitive external price is below your price plus shipping, you have found the cause.</p>
<h3>Pricing Health</h3>
<p>Hover over Pricing in the main menu and select Pricing Health. The page has two tabs:</p>
<ul>
<li><strong>Inactive Offers</strong> lists offers Amazon has deactivated for potential pricing errors, with the steps to reactivate each one.</li>
<li><strong>Pricing Opportunities</strong> lists offers that are not currently eligible to be the Featured Offer, along with eligible offers priced within 5% of the Featured Offer price.</li>
</ul>
<p>Sort Pricing Opportunities by sales so the ASINs that matter most come first. For each one, write down three numbers: your current price, the competitive external price and your price 30 days ago.</p>
<p>Seller Central shows the competing price but usually not the retailer behind it. You have to find that yourself. Search the product name and size on the major retail sites and in Google Shopping, and check your own store. Match the pack size carefully, because a 6-count priced below your 12-count is a different item.</p>
<h2>How to Get the Buy Box Back, Step by Step</h2>
<ol>
<li><strong>Confirm it is suppression.</strong> View the page signed out. Make sure no other seller holds the Featured Offer and that you have fulfillable stock.</li>
<li><strong>Read the numbers.</strong> Pull the competitive external price from Manage All Inventory or Pricing Health and compare it with your price plus shipping.</li>
<li><strong>Find the source.</strong> Identify which retailer or site is showing the lower price, whether it is a temporary promotion, and whether that account bought from you directly or through a distributor.</li>
<li><strong>Pick the response that fits the source.</strong> If the lower price is on your own site, end the promotion or bring Amazon in line with it. If it belongs to an authorized retailer breaking your advertised price policy, send the violation notice your policy calls for. If it is a legitimate retail price you agreed to, your Amazon price has to meet it or you accept the suppression until the promotion ends.</li>
<li><strong>Run the margin before you match.</strong> Put the lower price into our free <a href="https://www.onlinebrandgrowth.com/calculator">Amazon profit calculator</a> and see what is left after fees and advertising. Matching a retailer's loss-leader price for a week can be worth it to keep ads and rank alive. Matching it for a quarter usually is not.</li>
<li><strong>Change the price cleanly.</strong> Update the price in Manage All Inventory. If you use Automate Pricing, check that the minimum price on the rule allows the new number, or the rule will hold your offer above it.</li>
<li><strong>Check the page daily until it returns.</strong> The Featured Offer does not come back the instant you save a price. Look at the live page each morning, signed out, and confirm that your ads have started serving again.</li>
<li><strong>Open a case when the comparison is wrong.</strong> If the competitive external price belongs to a different pack size, a different variant or a marketplace seller's used unit, contact Selling Partner Support. Give them the ASIN, the URL of the product Amazon appears to be matching and a plain statement of how the two items differ. Keep the case short and factual.</li>
</ol>
<p>Take a simple example. Your 12-pack sells for $29.99 on Amazon. A national retailer drops it to $24.99 on its website for a ten-day promotion. Amazon picks up $24.99 as the competitive external price and your Featured Offer disappears. You can go to $24.99 for ten days and give up $5.00 a unit, or hold $29.99 and sell far fewer units with no Sponsored Products traffic. Both choices cost money, and the cheaper one depends on your margin and how long the promotion runs.</p>
<h2>What Suppression Costs While You Wait</h2>
<p>The first cost is conversion. A shopper who lands on the page has to select "See All Buying Options", read an offer list and add to cart from there. Each added step loses some buyers.</p>
<p>The second cost is advertising. Amazon Ads states that products must be eligible for the Featured Offer to be advertised with Sponsored Products, and that an ad will not display if the product is not presenting the Featured Offer or is out of stock. A suppressed ASIN stops spending. Lower ad spend on a top ASIN with no change in bids is often the first visible sign.</p>
<p>The third cost builds more slowly. Search placement on Amazon follows sales velocity. An ASIN that sells at a fraction of its normal rate for two weeks comes back to a weaker organic position, and it takes ad spend to rebuild what the listing had earned. You can watch this happen by tracking the ASIN in our free <a href="https://www.onlinebrandgrowth.com/amazon-sales-rank-checker">Amazon sales rank checker</a> during and after the event.</p>
<h2>How to Keep It From Happening Again</h2>
<h3>Treat every channel's price as an Amazon input</h3>
<p>Amazon does not care which of your customers set the lower price. Keep one promotional calendar that covers Amazon, your own site and your retail accounts, and review it before any promotion is approved. If a retailer's feature price will sit below your Amazon price, decide in advance whether Amazon will match for those dates. Our guide to <a href="https://www.onlinebrandgrowth.com/blog/dynamic-pricing-amazon">dynamic pricing on Amazon</a> covers how to set a price floor from your costs so that decision has a number behind it.</p>
<h3>Put advertised price rules in writing</h3>
<p>A minimum advertised price policy gives you grounds to act when a retailer's online price undercuts the market. It only helps if it exists before the violation and if you enforce it the same way for every account. If you do not have one yet, start with our guide to building and enforcing a <a href="https://www.onlinebrandgrowth.com/blog/minimum-advertised-price-policy">minimum advertised price policy</a>. MAP policies raise antitrust questions, so have counsel review the final document.</p>
<h3>Move price in steps</h3>
<p>When a promotion ends or costs force an increase, raise price in stages over a few weeks instead of in one jump. You can then watch the Featured Offer after each move and stop if it drops.</p>
<h3>Deal with resellers that pull the price down</h3>
<p>Suppression and unauthorized sellers often show up on the same listing. A reseller with diverted stock lists below your price. A retailer's algorithm matches that seller's price on its own website. Amazon then sees the retailer's price as the competitive external price, and your full-price offer no longer qualifies. If the reseller's price meets that mark, it takes the Featured Offer. If not, nobody holds it.</p>
<p>Lowering your own price does not solve this. The floor will keep dropping until the product stops reaching that seller. Count the distinct sellers on each top ASIN, record their prices, and work out where their inventory comes from. Brands that would rather not staff that work use OBG's <a href="https://www.onlinebrandgrowth.com/360-brand-protection">360 Brand Protection</a>, which handles unauthorized-seller and MAP enforcement as an ongoing program.</p>
<h3>Add Pricing Health to the weekly check</h3>
<p>Open Pricing Opportunities once a week and look at your top 20 ASINs by revenue. It belongs on the same list as the other <a href="https://www.onlinebrandgrowth.com/blog/amazon-seller-central-reports-to-check-weekly">Seller Central reports to check weekly</a>, next to your Featured Offer percentage by ASIN.</p>
<h2>Frequently asked questions</h2>
<h3>Why is my Amazon Buy Box suppressed when I am the only seller?</h3>
<p>Amazon features an offer only if it meets its standards, whether or not anyone else is selling the item. With a single seller, the usual cause is that another major retailer shows a lower price for the same product, or that your price rose well above its recent level.</p>
<h3>How do I check if my Buy Box is suppressed?</h3>
<p>Open the product page in a private browser window while signed out. If you see "See All Buying Options" where Add to Cart should be, the Featured Offer is suppressed. In Seller Central, the Pricing Opportunities tab of Pricing Health lists your offers that are not eligible to be the Featured Offer.</p>
<h3>How long does it take to get the Buy Box back after lowering my price?</h3>
<p>Amazon does not publish a timeline. The Featured Offer returns after Amazon re-evaluates the offer against the competitive price, so check the live page daily after you make the change.</p>
<h3>Do Amazon ads still run when the Buy Box is suppressed?</h3>
<p>Sponsored Products ads do not. Amazon Ads says an ad will not display when the advertised product is not presenting the Featured Offer or is out of stock.</p>
<h3>Can my own website's sale price cause Buy Box suppression on Amazon?</h3>
<p>Yes. Amazon compares your offer with prices at other retailers outside Amazon, and a lower public price on your own store can become the competitive external price for that product.</p>
<h2>Find Out Which ASINs Are Exposed</h2>
<p>Suppression is easy to miss in a large catalog, because total sales can look normal while three or four of your best ASINs sit without a Featured Offer. Online Brand Growth is a founder-led fractional Amazon operator based in Charlotte, NC. Our free OBG360™ Amazon Channel Audit of your Seller Central account shows which listings are losing the Featured Offer, what is causing it and what each one is costing you. <a href="https://app.iclosed.io/e/obg/audit-discovery-call">Book a free discovery call</a> to get the audit started.</p>
`,
}

export default post
