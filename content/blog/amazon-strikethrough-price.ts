import type { BlogPost } from '@/lib/blog'

// Written by the Claude OBG blog task.

const post: BlogPost = {
  title: `Amazon Strikethrough Price: How It Works and Why It Disappears`,
  description: `An Amazon strikethrough price needs a validated List Price or Typical Price. See the 2026 rules, why yours went missing and how to get it back.`,
  publishDate: '2026-12-30',
  htmlContent: `<p>An Amazon strikethrough price is the crossed-out figure next to your current price, and Amazon decides whether it appears. It is drawn from one of two validated reference prices: the List Price you submit, or the Typical Price Amazon calculates as the median price customers paid for the product over the past 90 days. If neither can be validated, or your current price is not far enough below it, shoppers see a plain price with no savings shown. Amazon tightened both rules in the US store in April and May 2026, which is why many listings lost a strikethrough they had carried for years.</p>
<p>The crossed-out number matters beyond the detail page. Coupons, Prime Exclusive Discounts and deals are all checked against the same reference price, so an ASIN without one can be locked out of promotions entirely. A brand that discounts for most of every month also drags its own Typical Price down to the discounted level, and at that point there is nothing left to strike through.</p>
<h2>Where the Crossed-Out Price Comes From</h2>
<p>Amazon calls these numbers reference prices. Its <a href="https://sell.amazon.com/blog/amazon-list-price">seller guide to List Price</a> names two validated reference prices that can display as a strikethrough: List Price and Typical Price. You will still see "Was Price" in older help pages, coupon error messages and forum threads. Amazon's own <a href="https://www.aboutamazon.com/news/retail/how-amazon-offers-genuine-deals-to-customers">explanation of how it prices deals</a> treats Typical Price and Was Price as the same thing.</p>
<p>A couple of other labels follow different logic, so know which one you are looking at before you change prices.</p>
<table>
<thead>
<tr>
<th>Label on the detail page</th>
<th>What it is</th>
<th>Who sets it</th>
</tr>
</thead>
<tbody>
<tr>
<td>List Price</td>
<td>The suggested retail price, also called MSRP, shown only after Amazon validates it</td>
<td>You submit it, Amazon validates it</td>
</tr>
<tr>
<td>Typical Price (formerly Was Price)</td>
<td>The median price customers paid on Amazon over the past 90 days, with limited-time promotions excluded</td>
<td>Amazon calculates it</td>
</tr>
<tr>
<td>One-Time Price</td>
<td>The current price for a single purchase, crossed out beside a Subscribe and Save price</td>
<td>Your current offer price</td>
</tr>
<tr>
<td>Lowest price in a stated number of days</td>
<td>A claim that the current price is at or below the lowest featured offer price in that period. It is a badge, with no crossed-out number</td>
<td>Amazon calculates it</td>
</tr>
</tbody>
</table>
<h2>List Price: What Amazon Needs Before It Shows Yours</h2>
<p>List Price is the only reference price you type in yourself, which makes it the one brands try to adjust first. Entering a number does not make it appear. Amazon's customer help page on strikethrough pricing says a List Price is shown only if the product was purchased on Amazon, or offered by other retailers, at or above that price in the past 90 days. Seasonal products get a 180-day window.</p>
<h3>The April 2026 validation rule</h3>
<p>Around the start of April 2026 Amazon emailed US sellers about stricter reference price rules. As reported by trade press that reviewed the email and the updated Seller Central documentation, from April 23, 2026 a List Price is validated only if it meets at least one of two tests:</p>
<ul>
<li>Customers bought the product on Amazon as the Featured Offer at that price.</li>
<li>Another retailer recently offered the product at that price.</li>
</ul>
<p>A List Price that fails both tests produces no strikethrough and no savings amount. If your own website and your retail partners show $34.99, a List Price of $49.99 has nothing to stand on. The relationship between the two numbers is covered in our guide to <a href="https://www.onlinebrandgrowth.com/blog/map-vs-msrp">MAP vs MSRP</a>, and it is worth settling before you touch the field in Seller Central.</p>
<p>Amazon's seller guide adds two conditions. A List Price should reflect prices at which you or other retailers have recently made, or intend to make, substantial sales. And even a valid one displays only when the saving clears a threshold that Amazon does not publish.</p>
<h3>Where to enter or correct it</h3>
<p>For a single product, go to Inventory, then Manage All Inventory, open Edit listing, switch on All attributes and find List Price on the Offer tab. For a catalog, use the spreadsheet template under Catalog, then Add Products, where List Price sits in the Offer section. If you pull pricing through the Selling Partner API, the referencePrices list in the getCompetitiveSummary response shows which reference prices Amazon currently holds for an ASIN, which is faster than opening detail pages one at a time.</p>
<h2>Typical Price: The 90-Day Median Your Pricing Creates</h2>
<p>Typical Price needs no input from you. Amazon takes the prices customers paid for the product over the past 90 days and uses the median. Limited-time promotions are left out, and so are purchases through Amazon Haul. Because it is a median, a handful of high-priced or low-priced orders barely move it. What moves it is the price the product sat at on most days when units sold.</p>
<h3>The 45-day rule that changed in May 2026</h3>
<p>Before 2026, promotional prices stayed out of the calculation no matter how often you ran them. Some brands used that to discount almost permanently while keeping a high crossed-out price. As reported from the same Amazon email, a second change took effect on May 18, 2026:</p>
<ul>
<li>If the Featured Offer price sits below the non-promotional median for more than half of the 90 days, meaning more than 45 days, Amazon calculates Typical Price from all sales, promotional ones included.</li>
<li>A price cut that is not presented to customers as a promotion counts as a non-promotional price. Quietly lowering your price for three weeks moves the median directly.</li>
<li>Buy X Get Y offers, Subscribe and Save prices, brand tailored coupons and sales during peak events such as Prime Day were reported as still excluded.</li>
</ul>
<p>The reported examples make the arithmetic plain. A product at $89.99 for 60 days and at a promotional $74.99 for 30 days keeps a Typical Price of $89.99, so the next promotion still shows a saving. The same product at $89.99 for 20 days and $74.99 for 70 days ends up with a Typical Price of $74.99. Run it at $74.99 again and the page shows $74.99 with nothing beside it.</p>
<h3>Other sellers move your median too</h3>
<p>Typical Price belongs to the product, and every seller on the ASIN contributes to it. If a reseller holds the Featured Offer at $61 on your $75 product for two months, customers are paying $61, and the median follows them down. When you take the offer back at $75 there is no saving to display, and a coupon set against that reference price may be rejected. We covered the mechanics of that situation in <a href="https://www.onlinebrandgrowth.com/blog/lost-the-buy-box-to-an-unauthorized-seller-on-amazon">losing the Buy Box to an unauthorized seller</a>. For brands with a recurring reseller problem, the fix sits in distribution and enforcement, which is the work of our <a href="https://www.onlinebrandgrowth.com/360-brand-protection">360 Brand Protection</a> program.</p>
<h2>Why Your Strikethrough Price Disappeared</h2>
<p>When a strikethrough vanishes, the cause is almost always one of six things. Work through them in this order, because the early ones take minutes to check.</p>
<table>
<thead>
<tr>
<th>What you see</th>
<th>Likely cause</th>
<th>What to check</th>
</tr>
</thead>
<tbody>
<tr>
<td>List Price is entered, nothing shows</td>
<td>The List Price failed validation</td>
<td>Whether the product has sold on Amazon as the Featured Offer at that price, or is offered at it by another retailer</td>
</tr>
<tr>
<td>Strikethrough gone after a long promotion</td>
<td>More than 45 of the last 90 days were below the non-promotional median</td>
<td>Your daily price over the last 90 days, including coupons and Price Discounts</td>
</tr>
<tr>
<td>Strikethrough gone with no promotion running</td>
<td>The current price equals or exceeds the reference price</td>
<td>Whether you raised the price, or the median fell to meet it</td>
</tr>
<tr>
<td>New ASIN with no strikethrough</td>
<td>No sales history, so no Typical Price, and a List Price with nothing to validate it</td>
<td>Units sold as the Featured Offer at your intended everyday price</td>
</tr>
<tr>
<td>Some variations show it, others do not</td>
<td>Each child ASIN has its own sales history and reference price</td>
<td>Price and sales history by child ASIN, not by parent</td>
</tr>
<tr>
<td>Strikethrough shows a lower number than expected</td>
<td>Another seller sold at a lower price for much of the window</td>
<td>Who held the Featured Offer, and at what price</td>
</tr>
</tbody>
</table>
<p>The product detail page now helps with this. Amazon displays a price history graph showing the lowest Featured Offer price for each day, and its email to sellers said the 2026 changes were meant to align reference pricing with that graph. Shoppers can see it too.</p>
<h2>What a Missing Reference Price Does to Coupons and Deals</h2>
<p>Losing the crossed-out number is the visible part. The promotion tools read the same data, and they are less forgiving than the detail page.</p>
<ul>
<li><strong>Coupons.</strong> Since March 12, 2024, coupons have required a sales history, a discount between 5% and 50%, and a promotional price below either the Was Price or the recent lowest price. An ASIN that cannot meet this is rejected with a message such as "No Reference Price available. ASINs must have a Reference Price."</li>
<li><strong>Price Discounts.</strong> The reported requirement is at least 5% off three numbers at once: the lowest non-promotional price of the last 30 days, the current price and a validated reference price. Without a validated reference price, a Price Discount shows no strikethrough and no savings amount.</li>
<li><strong>Prime Exclusive Discounts.</strong> A missing reference price was reported to suppress the discount altogether.</li>
<li><strong>Deals.</strong> Amazon states that every deal in its store is displayed with a verified reference price and the corresponding savings.</li>
</ul>
<p>Discounts are revalidated daily, so a promotion that was approved on Monday can be flagged by Thursday if the underlying prices shift. The Price Discounts dashboard marks these with a Needs attention warning. If you are deciding which promotion type to use in the first place, our comparison of <a href="https://www.onlinebrandgrowth.com/blog/amazon-coupons-vs-lightning-deals">coupons, Lightning Deals and Prime Exclusive Discounts</a> sets out the cost and eligibility of each.</p>
<h2>How to Get the Strikethrough Price Back</h2>
<p>A support case rarely restores a reference price. In the Seller Forums threads on this error, sellers who opened cases reported no change. The way back is to give Amazon the price history it is looking for.</p>
<ol>
<li><strong>Map the last 90 days by ASIN.</strong> For each affected child ASIN, lay out the Featured Offer price for every day and mark which days carried a coupon, a Price Discount or a deal. Count the days below your everyday price. More than 45 means the median has already absorbed your promotions.</li>
<li><strong>Pick one everyday price and hold it.</strong> Choose the price you want as your reference and keep the Featured Offer there on most days. Aim for well over half of any 90 days at that price, with real units selling at it.</li>
<li><strong>Set List Price to a number you can prove.</strong> Match it to the price shown on your own site and at your retail partners, and make sure it is a price you have sold at on Amazon. Remove any inflated value. A List Price that cannot be validated does nothing for you.</li>
<li><strong>Move promotions into fixed windows.</strong> Replace the always-on coupon with planned events: a week here, a Prime event there. Shorter, deeper promotions protect the median, and they show a saving that shoppers can verify on the price history graph. Check margin at each promotional price first with the <a href="https://www.onlinebrandgrowth.com/calculator">OBG profit calculator</a>.</li>
<li><strong>Clear the other sellers off the offer.</strong> If resellers are winning the Featured Offer below your everyday price, your median will not recover until they stop. Document who they are and where the inventory came from, then enforce through your distribution agreements.</li>
<li><strong>Watch the price ceiling.</strong> Raising your Amazon price to rebuild the median only works if it stays at or below what other major retailers charge. Go above that and Amazon can remove the Featured Offer, as explained in our guide to a <a href="https://www.onlinebrandgrowth.com/blog/amazon-buy-box-suppressed">suppressed Buy Box</a>, and a listing with no Featured Offer builds no sales history at all.</li>
<li><strong>Recheck after 90 days.</strong> The window rolls forward one day at a time. A July promotion is paid for by the pricing discipline of April, May and June, so count back 90 days from each event and protect that period.</li>
</ol>
<h2>Frequently asked questions</h2>
<h3>Why is my Amazon strikethrough price not showing?</h3>
<p>Amazon shows a strikethrough only when it holds a validated reference price that is higher than your current price. The usual causes are a List Price that failed validation, a Typical Price that has fallen to your current price after long promotions, or a new ASIN with no sales history.</p>
<h3>What is the difference between List Price and Typical Price on Amazon?</h3>
<p>List Price is the suggested retail price a seller or manufacturer submits, which Amazon displays only after validating it. Typical Price is calculated by Amazon as the median price customers paid for the product over the past 90 days, excluding limited-time promotions.</p>
<h3>How long does it take to get a strikethrough price back on Amazon?</h3>
<p>Typical Price uses a rolling 90-day window, so recovery can take up to about 90 days of selling at your everyday price on most days. A List Price can display sooner if the product sells as the Featured Offer at that price or another retailer offers it there.</p>
<h3>Can I run an Amazon coupon without a reference price?</h3>
<p>No. Coupons require a sales history and a valid reference price, and an ASIN without one is rejected with a message that no reference price is available. The discount also has to fall between 5% and 50%.</p>
<h3>Do coupons lower my Typical Price on Amazon?</h3>
<p>Limited-time promotions are normally excluded from Typical Price. Since May 18, 2026, if the Featured Offer price is below the non-promotional median for more than 45 of the last 90 days, Amazon is reported to include promotional sales in the calculation, which lowers it.</p>
<h2>Check Your Reference Prices Before the Next Promotion</h2>
<p>An Amazon strikethrough price is a record of how the product has been priced for the past three months, by you and by everyone else on the listing. Brands that treat it as a setting keep losing it. Online Brand Growth is a founder-led fractional Amazon operator based in Charlotte, NC, co-founded by Jon Klein and Dan Balda. Our free OBG360™ Amazon Channel Audit of your Seller Central account reviews pricing, promotions, profitability, listings, advertising, inventory and account health, followed by a free strategy call to go through the findings. <a href="https://app.iclosed.io/e/obg/audit-discovery-call">Book a free discovery call</a> to get the audit started.</p>
`,
}

export default post
