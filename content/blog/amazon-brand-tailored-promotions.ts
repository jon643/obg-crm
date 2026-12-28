import type { BlogPost } from '@/lib/blog'

// Written by the Claude OBG blog task.

const post: BlogPost = {
  title: `Amazon Brand Tailored Promotions: Audiences, Rules and Setup`,
  description: `Amazon Brand Tailored Promotions send 10% to 50% discounts to chosen shopper audiences. See eligibility, audience types, setup steps and the margin math.`,
  publishDate: '2026-12-18',
  htmlContent: `<p>Amazon Brand Tailored Promotions are discounts of 10% to 50% that a Brand Registry brand offers to a defined group of shoppers instead of to everyone. You pick a goal, Amazon builds the audience from its own shopping data (cart abandoners, repeat buyers, lapsed customers, top spenders), and only those shoppers see the offer. You create them in Seller Central under Advertising, then Brand Tailored Promotions. Each customer can redeem the promotion on one purchase, and an audience needs at least 1,000 shoppers before Amazon lets you target it.</p>
<p>Most brands that qualify have never opened the page. They run a coupon when sales dip, the coupon goes to every shopper on the listing, and a large share of the redemptions come from people who were going to pay full price that week anyway. A tailored promotion lets you aim the same discount at the shoppers whose behavior it can change.</p>
<h2>What Amazon Brand Tailored Promotions Are</h2>
<p>A Brand Tailored Promotion is a percentage-off offer tied to an audience. Amazon defines the audiences from clicks, cart adds, follows and orders. You never see who is in one. You see its name and its current size, and you choose whether to make that group an offer.</p>
<p>Eligible shoppers see the discount with a green brand promotion badge in search results, on the product detail page, on Amazon's promotion shopping page and in your Brand Store. Shoppers outside the audience see your normal price. The offer cannot be shared, so it does not end up on deal sites the way a public promo code does.</p>
<p>When Amazon announced the tool for its US store in 2023, it offered six fixed audiences. Since then Amazon has added goal-based setup, promotions limited to specific ASINs, and audiences made of shoppers who have never interacted with your brand. Amazon's <a href="https://sell.amazon.com/blog/brand-tailored-promotions">Brand Tailored Promotions overview</a> lists the current rules, and says the program now runs in the US, the UK, Germany, France, Italy, Spain and Japan.</p>
<h3>Who is eligible</h3>
<p>The brand has to be enrolled in Brand Registry, and the Seller Central user creating the promotion has to be the brand representative on the primary account. If you are not enrolled yet, start with the <a href="https://www.onlinebrandgrowth.com/blog/amazon-brand-registry-requirements">Amazon Brand Registry requirements</a>. Resellers of your products cannot create these, which makes this one of the few promotional tools on Amazon that only the brand owner controls.</p>
<p>Products have their own rules:</p>
<ul>
<li>The offer must be in New condition, and adult products are excluded.</li>
<li>A product with one to four reviews needs an average rating of at least 2.5 stars.</li>
<li>A product with five or more reviews needs at least 3 stars.</li>
<li>Products with no reviews are eligible.</li>
</ul>
<p>The requirement that stops most smaller brands is audience size. Amazon will not let you target an audience of fewer than 1,000 shoppers. A brand with a few hundred orders a month may find that only one or two audiences clear that bar. If you are building a promotion for specific ASINs and the audience comes up short, adding more products to the promotion widens it.</p>
<h2>The Audiences You Can Target</h2>
<p>When you create a promotion, Amazon first asks for a goal, then shows the audiences that fit that goal along with the size of each. The names on your screen depend on the goal, the products you selected and how much history your brand has.</p>
<table>
<thead>
<tr>
<th>Goal</th>
<th>Who Amazon puts in the audience</th>
<th>When it earns its discount</th>
</tr>
</thead>
<tbody>
<tr>
<td>New Customer Acquisition</td>
<td>Shoppers who clicked your products or added them to cart in the last 90 days and did not buy</td>
<td>Your traffic is healthy and conversion is the weak point</td>
</tr>
<tr>
<td>Re-engagement</td>
<td>Loyal customers whose purchases are declining, and lapsed customers who showed strong intent but have not bought recently</td>
<td>Consumable products where a missed reorder usually means a competitor got the sale</td>
</tr>
<tr>
<td>Customer Retention</td>
<td>Repeat purchasers, top spenders from the last 12 months, and loyal customers with declining purchases</td>
<td>You have a second product to introduce to buyers who already trust the first</td>
</tr>
<tr>
<td>Cross-sell</td>
<td>Amazon's overview names the goal without defining the audience. The create flow shows what is available for your brand</td>
<td>Catalogs with a clear next product, such as a refill, a larger size or a companion item</td>
</tr>
</tbody>
</table>
<p>For promotions on specific ASINs, Amazon has also introduced views remarketing, cart remarketing, one-time customers and lapsed customers. It has added two audiences that reach beyond your own shoppers: in-market customers, and complementary product remarketing. Brand Followers, the shoppers who clicked Follow on your brand, were one of the original six audiences.</p>
<h3>Cart abandoners are the place to start</h3>
<p>Someone who put your product in the cart and left has already done the research. Price, timing or a competing listing stopped them. A 10% or 15% offer to that group costs little, because nobody in it has bought. For most brands this is the first promotion worth running.</p>
<h3>Repeat and high-spend customers need a reason</h3>
<p>These audiences are the easiest to waste money on. A customer who has ordered four times in a year will probably order a fifth time at full price. Giving that person 20% off the product they already buy is a price cut with no new sale behind it. Use loyal audiences to move people toward something they have not tried: a new flavor, a multipack, or a first <a href="https://www.onlinebrandgrowth.com/blog/amazon-subscribe-and-save">Subscribe and Save</a> order. Promotions limited to specific ASINs make that possible, since you can leave the hero product out.</p>
<h3>Lapsed and declining customers</h3>
<p>For anything people run out of (coffee, supplements, pet treats, cleaning supplies), a lapsed customer is usually buying a substitute from someone else. A re-engagement offer is cheaper than winning that shopper back through Sponsored Products against the competitor who now has them.</p>
<h2>The Rules That Shape a Promotion</h2>
<table>
<thead>
<tr>
<th>Setting</th>
<th>Rule</th>
</tr>
</thead>
<tbody>
<tr>
<td>Discount</td>
<td>10% to 50% off</td>
</tr>
<tr>
<td>Redemptions</td>
<td>One purchase per eligible customer</td>
</tr>
<tr>
<td>Minimum audience size</td>
<td>1,000 shoppers</td>
</tr>
<tr>
<td>Start date</td>
<td>At least 48 hours after you submit, and within 60 days</td>
</tr>
<tr>
<td>End date</td>
<td>Within 90 days of the start date</td>
</tr>
<tr>
<td>Budget</td>
<td>Optional maximum</td>
</tr>
<tr>
<td>Promotions at once</td>
<td>Up to 20 active or scheduled</td>
</tr>
<tr>
<td>Edits before launch</td>
<td>Discount and budget, until six hours before the start</td>
</tr>
<tr>
<td>Edits while live</td>
<td>Budget only, and only upward</td>
</tr>
<tr>
<td>Deactivation</td>
<td>Takes up to four hours, and cannot be reversed</td>
</tr>
</tbody>
</table>
<p>Two of these catch people. The 48-hour lead time means you cannot decide on Wednesday to run something for the weekend. And once a promotion is live, the discount is locked. If 25% turns out to be too generous, your only options are to let it run or to end it for good and build a new one, which starts the 48-hour clock again.</p>
<p>Audience size also moves during the run. Shoppers enter and leave as their behavior changes: a cart abandoner who buys stops being one. Treat the size shown at setup as an estimate.</p>
<p>On cost, Amazon's public overview does not publish a fee for the tool and sends sellers to the Seller Central help page. Read the fee language on the create page before you submit, and count the discount itself as the main expense.</p>
<h2>How to Set Up a Brand Tailored Promotion</h2>
<ol>
<li><strong>Work out the discount you can afford first.</strong> Run the margin math in the next section before you log in. Decide the deepest discount each product can carry, so the 10% to 50% field does not become a guess.</li>
<li><strong>Open the tool.</strong> In Seller Central, go to Advertising, then Brand Tailored Promotions, and click Create a tailored promotion. Select your brand from the dropdown. Only brands assigned to your user appear, so a missing brand is a Brand Registry role problem.</li>
<li><strong>Choose one goal.</strong> Pick New Customer Acquisition, Customer Retention, Re-engagement or Cross-sell. The goal decides which audiences Amazon offers on the next screens.</li>
<li><strong>Pick the products.</strong> Choose all products or specific ASINs. Leave out anything with thin margin, anything close to stocking out, and anything you would rather loyal customers kept buying at full price.</li>
<li><strong>Select the audience and check its size.</strong> Amazon lists the eligible audiences with a shopper count next to each. If the one you want is under 1,000, add related ASINs or choose a broader audience.</li>
<li><strong>Enter the name, discount, budget and dates.</strong> Put the audience and discount in the name ("Cart abandoners 15% Jan"), because twenty promotions called "Promo" are unreadable in the dashboard a quarter later. Set a budget on anything aimed at a large audience. Remember the start date has to be at least 48 hours out.</li>
<li><strong>Submit and confirm it went live.</strong> The status shows Scheduled, then Running. Check the dashboard on the start date. A promotion that never left Scheduled is easy to miss when nobody is waiting for it.</li>
<li><strong>Review it at two weeks and at the end.</strong> Record redemptions, sales and discount cost from the dashboard and the promotion detail page. Compare them with the audience size at launch and with the product's normal weekly sales.</li>
</ol>
<h2>What a Tailored Discount Costs in Margin</h2>
<p>A percentage off the price is a much larger percentage off the profit. Take a $30 product with an $8 landed cost, a 15% referral fee and a $5.50 FBA fulfillment fee. These are illustration numbers, so swap in your own.</p>
<table>
<thead>
<tr>
<th>Line</th>
<th>Full price</th>
<th>20% tailored discount</th>
</tr>
</thead>
<tbody>
<tr>
<td>Price paid</td>
<td>$30.00</td>
<td>$24.00</td>
</tr>
<tr>
<td>Referral fee at 15%</td>
<td>$4.50</td>
<td>$3.60</td>
</tr>
<tr>
<td>FBA fulfillment fee</td>
<td>$5.50</td>
<td>$5.50</td>
</tr>
<tr>
<td>Landed cost</td>
<td>$8.00</td>
<td>$8.00</td>
</tr>
<tr>
<td>Contribution before ads</td>
<td>$12.00</td>
<td>$6.90</td>
</tr>
</tbody>
</table>
<p>A 20% discount removes 42.5% of the contribution on that unit. Whether that is a good trade depends on who redeemed it.</p>
<p>For a cart abandoner, the comparison is a $6.90 sale against no sale, plus whatever that customer reorders later at full price. For a repeat customer who would have bought anyway, you gave up $5.10 and got nothing for it. The same promotion earns money with one audience and loses it with the other.</p>
<p>Put your own price, fees and landed cost into our free <a href="https://www.onlinebrandgrowth.com/calculator">Amazon profit calculator</a>, or work it by hand with our guide on <a href="https://www.onlinebrandgrowth.com/blog/how-to-calculate-contribution-margin">how to calculate contribution margin</a>. The discount where contribution reaches zero is your ceiling. A sensible working discount usually sits well below it.</p>
<h2>Brand Tailored Promotions Compared With Coupons</h2>
<p>Both tools give a percentage off, and they do different jobs. A coupon is public. It puts a badge in search results for every shopper, which lifts click-through and helps a product compete for attention. A tailored promotion reaches only the audience you chose, and its badge shows only to them. It does much less for visibility and much more for precision.</p>
<p>Run a coupon when you want more shoppers to click. Run a tailored promotion when a specific group needs a push to buy. Our comparison of <a href="https://www.onlinebrandgrowth.com/blog/amazon-coupons-vs-lightning-deals">Amazon coupons, Lightning Deals and Prime Exclusive Discounts</a> covers the public tools in detail.</p>
<p>Be careful when both are live on the same ASIN. Amazon's overview says tailored promotions can combine with other promotions such as coupons. Before launch, list everything running on each product, including Subscribe and Save discounts and sale prices, and price out the case where one shopper gets all of it. If that combined price is below your ceiling, shorten one promotion or remove the ASIN from the other.</p>
<h2>Mistakes That Waste the Discount</h2>
<h3>Selecting all products by default</h3>
<p>"All products" is the first option and the fastest to click. It also puts your thinnest-margin SKU and your bestseller on the same discount. Choose ASINs on purpose.</p>
<h3>Skipping the budget</h3>
<p>The budget is optional, so many promotions run without one. Audiences change size during a promotion, and a successful ad push in the same month can swell a cart or views audience well past what you planned for. A budget turns an open-ended cost into a known one. You can raise it later, but you cannot lower it.</p>
<h3>Discounting too deep on the first try</h3>
<p>You cannot reduce a live discount. Start near the low end with a warm audience, since 10% to 15% is often enough for someone who already carted the product. If redemptions are weak after a few weeks, schedule a second promotion at a higher rate.</p>
<h3>Treating redemptions as the result</h3>
<p>A dashboard full of redemptions from repeat customers can describe a month where the brand sold the same units for less. Judge a promotion by what the audience did compared with what it normally does. For acquisition audiences, also watch whether those buyers come back. Repeat purchase behavior in Brand Analytics is the place to check that a few months later.</p>
<h3>Setting it and forgetting it</h3>
<p>A promotion can run 90 days, which is long enough for a price change, a new coupon or a low-stock stretch to change the math underneath it. Add the Brand Tailored Promotions dashboard to whatever you review each week.</p>
<h2>Frequently asked questions</h2>
<h3>What are Amazon Brand Tailored Promotions?</h3>
<p>They are discounts of 10% to 50% that brands enrolled in Brand Registry can offer to specific shopper audiences, such as cart abandoners, repeat customers or lapsed customers. Only shoppers in the chosen audience see the offer.</p>
<h3>Who can use Brand Tailored Promotions on Amazon?</h3>
<p>The brand must be enrolled in Amazon Brand Registry, and the user must be the brand representative on the primary Seller Central account. Products must be in New condition, cannot be adult products, and must meet Amazon's minimum star ratings if they have reviews.</p>
<h3>How much of a discount can I offer with a Brand Tailored Promotion?</h3>
<p>The discount must be between 10% and 50% off. Each eligible customer can redeem it on one purchase, and you can set an optional maximum budget.</p>
<h3>What is the minimum audience size for a Brand Tailored Promotion?</h3>
<p>Amazon requires an audience of at least 1,000 shoppers. If an audience for specific ASINs is smaller than that, adding more products to the promotion can bring it over the minimum.</p>
<h3>Where do I find Brand Tailored Promotions in Seller Central?</h3>
<p>In Seller Central, open the Advertising menu and select Brand Tailored Promotions, then click Create a tailored promotion. The start date must be at least 48 hours in the future, and the promotion can run for up to 90 days.</p>
<h2>See Where Your Discounts Are Going</h2>
<p>Amazon Brand Tailored Promotions pay off when the discount, the audience and the product margin are chosen together, and most accounts are running public discounts that nobody has measured that way. Online Brand Growth is a founder-led fractional Amazon operator based in Charlotte, NC, co-founded by Jon Klein and Dan Balda. Our free OBG360™ Amazon Channel Audit of your Seller Central account reviews your promotions, pricing and fees alongside your listings, advertising and account health, followed by a free strategy call to go through what we found. <a href="https://app.iclosed.io/e/obg/audit-discovery-call">Book a free discovery call</a> to get the audit started.</p>
`,
}

export default post
