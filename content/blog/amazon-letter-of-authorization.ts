import type { BlogPost } from '@/lib/blog'

// Written by the Claude OBG blog task.

const post: BlogPost = {
  title: `Amazon Letter of Authorization: What Brands Should Sign`,
  description: `An Amazon letter of authorization lets a reseller prove your brand approved them. See when Amazon asks for one, what to put in it and when to refuse.`,
  publishDate: '2027-01-01',
  htmlContent: `<p>An Amazon letter of authorization (LOA) is a signed document from a brand, or another rights owner, stating that a named seller is allowed to sell the brand's products and use its trademarks on Amazon. Amazon asks resellers for one in two main situations: when they apply to sell a brand that is restricted, and when they appeal an intellectual property complaint on their account. That makes the letter far more than a courtesy. Whoever holds it can show Amazon your signature as proof that they belong on your listings, so sign one only for sellers you want there, and write it so that it is narrow, dated and easy to end.</p>
<p>Most brands meet the LOA through an email that sounds routine. A wholesale customer, or a customer of your distributor, says Amazon has blocked them from listing and they "just need a quick letter on letterhead". Someone in sales wants to keep the account happy, finds a template online and sends it the same afternoon. Eighteen months later that seller is undercutting your own offer, your infringement report against them has been rejected, and the document Amazon relied on is the one your team signed.</p>
<h2>What an Amazon Letter of Authorization Is</h2>
<p>Amazon does not publish an official LOA template. In a moderator article on the Seller Forums, <a href="https://sellercentral.amazon.com/seller-forums/discussions/t/94323ff7-dad4-4fa4-a1ef-123fda473589">Letter of Authorization: Essential Elements</a>, Amazon describes the letter as a form of license: the rights owner gives a third-party seller permission to use its trademark, copyright or design patent. The article lists five terms that every LOA submitted to Amazon should contain.</p>
<ul>
<li><strong>Licensor:</strong> the company that owns the rights and is granting them.</li>
<li><strong>Licensee:</strong> the seller receiving them.</li>
<li><strong>Grant:</strong> which intellectual property is covered and what the seller may do with it.</li>
<li><strong>Geographic scope:</strong> where the authorization applies.</li>
<li><strong>Term:</strong> how long it lasts.</li>
</ul>
<p>Amazon staff replying in that thread and in similar ones add some practical detail. The letter should come from the rights owner, because one issued by a supplier may not be accepted unless the supplier also owns the rights. It should name the seller's company, refer to the specific trademarks, and say that the seller is authorized to sell on Amazon. If Amazon's team cannot verify the document, it may not accept it at all.</p>
<p>Amazon decides how much weight the letter gets. Some sellers have reported being told during intellectual property cases that a short letter was not enough and that Amazon wanted to see a licensing agreement. Treat the LOA as evidence Amazon may accept, with no guarantee attached.</p>
<h2>When Amazon Asks a Seller for One</h2>
<p>A reseller rarely asks for this letter out of curiosity. Something in Seller Central has stopped them, usually one of the situations below.</p>
<table>
<thead>
<tr>
<th>Situation</th>
<th>What the seller wants</th>
<th>What Amazon usually asks for</th>
<th>What your letter does</th>
</tr>
</thead>
<tbody>
<tr>
<td>Applying to sell a restricted brand or category</td>
<td>Approval to add an offer on your ASINs</td>
<td>Purchase invoices first. A letter from the brand owner may be required to complete the approval</td>
<td>Confirms the seller has your explicit permission</td>
</tr>
<tr>
<td>Appealing an intellectual property complaint or a suspected IP violation</td>
<td>A removed listing reinstated and the violation cleared from Account Health</td>
<td>Proof of authorization from the rights owner, submitted with the appeal</td>
<td>Tells Amazon that the seller's use of your IP is licensed</td>
</tr>
<tr>
<td>Responding to an authenticity complaint</td>
<td>To show the inventory is genuine</td>
<td>Invoices or similar documents that trace the goods back through the supply chain</td>
<td>Supporting evidence only. It does not replace invoices</td>
</tr>
</tbody>
</table>
<p>One Amazon staff reply is useful to remember when a request lands: a seller typically cannot hand Amazon a letter of authorization in advance. It is provided when Amazon asks for it, inside an application or an appeal. A reseller who wants a letter "to keep on file with Amazon" has either been misinformed or wants it for something else, and it is fair to ask which Amazon message prompted the request.</p>
<h2>Why the Letter Matters More to the Brand Than to the Seller</h2>
<p>For the seller, the LOA clears one obstacle. For you, it changes what you can do about that seller afterward.</p>
<p>Start with enforcement. If you later report the seller for trademark misuse, they can answer the complaint with a document carrying your letterhead and an officer's signature.</p>
<p>The letter also tends to outlive the relationship. Amazon does not come back to you each time the document is presented to check that it is still current. A letter with no end date can be used long after you stopped shipping to that customer. And because it is a PDF, it travels. A version addressed "to whom it may concern", with no seller named, works for anyone who gets a copy.</p>
<p>Then there is channel strategy. Every letter adds a seller to the listing who can compete for the Featured Offer. If you have promised one partner an exclusive, or you run a reseller policy with pricing rules, an extra letter signed by a sales rep can undo both. Our guide to building an <a href="https://www.onlinebrandgrowth.com/blog/amazon-authorized-reseller-program-for-brands">Amazon authorized reseller program</a> covers how to decide who belongs on the listing before anyone asks for paperwork.</p>
<h3>What the letter does not do</h3>
<p>Brands sometimes assume the LOA works like a whitelist: sellers with a letter stay, sellers without one get removed. Amazon does not operate that way. It does not enforce distribution agreements between a brand and its resellers, and the resale of genuine goods is generally lawful under the <a href="https://www.onlinebrandgrowth.com/blog/first-sale-doctrine-amazon">first sale doctrine</a>. A seller with no letter from you can stay on an open listing for years if the product is authentic.</p>
<p>The letter also gives the seller no access to your brand tools. Roles in Brand Registry are assigned separately by a brand Administrator, and a reseller's selling account needs the Reseller role before it receives any brand benefits. If what you want is for Amazon to require approval before new sellers can list your products at all, that is a different mechanism, explained in our post on <a href="https://www.onlinebrandgrowth.com/blog/amazon-brand-gating-service">Amazon brand gating</a>.</p>
<h2>What to Put in an Amazon Letter of Authorization</h2>
<p>Amazon's five elements are the minimum. A brand that wants to stay in control writes each one as tightly as the relationship allows and adds a few of its own.</p>
<table>
<thead>
<tr>
<th>Clause</th>
<th>What to write</th>
<th>Why it matters</th>
</tr>
</thead>
<tbody>
<tr>
<td>Rights owner</td>
<td>The legal entity that owns the trademark, its address and the registration numbers, on company letterhead</td>
<td>Lets Amazon match the letter to the registered mark</td>
</tr>
<tr>
<td>Authorized seller</td>
<td>The seller's legal entity name, its Amazon store name and its merchant token</td>
<td>Ties the letter to one selling account so it cannot be reused by another</td>
</tr>
<tr>
<td>Products</td>
<td>Named product lines or a list of ASINs</td>
<td>Keeps the letter from covering your whole catalog and every future launch</td>
</tr>
<tr>
<td>Marketplace</td>
<td>The specific Amazon store, for example Amazon.com in the United States</td>
<td>Protects other countries where you have a different partner or none</td>
</tr>
<tr>
<td>Term</td>
<td>A start date and a fixed end date, 12 months apart at most</td>
<td>Forces a renewal decision and stops the letter working indefinitely</td>
</tr>
<tr>
<td>Conditions</td>
<td>Authorization applies only to units bought from you or a named distributor, and only while the seller follows your reseller agreement</td>
<td>Connects the letter to the contract that carries your pricing and sourcing rules</td>
</tr>
<tr>
<td>Limits</td>
<td>Non-exclusive, non-transferable, no right to sublicense, revocable on written notice</td>
<td>Prevents the seller from passing the authorization along</td>
</tr>
<tr>
<td>Verification contact</td>
<td>Name, title, direct email and phone number of the person who will confirm the letter</td>
<td>Amazon may reject a document it cannot verify</td>
</tr>
<tr>
<td>Signature</td>
<td>A company officer's signature and the date</td>
<td>Shows the authorization came from someone with authority to grant it</td>
</tr>
</tbody>
</table>
<p>The merchant token is the seller's account identifier. The seller can find it in Seller Central under Settings, then Account Info, and the same ID appears in the web address of their Amazon storefront. Including it stops the letter from being passed to a second account.</p>
<p>Because the LOA is a license to use your intellectual property, have your attorney approve the template once. After that, anyone filling it in should be limited to changing the seller, the products and the dates.</p>
<h2>How to Issue One, and When to Refuse</h2>
<p>Wording is half of it. The other half is a process that keeps any letter from going out by accident.</p>
<ol>
<li><strong>Send every request to one person.</strong> Pick an owner, usually whoever runs the Amazon channel or legal, and tell sales that nobody else signs. Most problem letters are written by a rep doing a customer a favor.</li>
<li><strong>Confirm who is asking.</strong> Get the seller's legal entity name, a link to its Amazon storefront and a screenshot of the Amazon message that triggered the request. Open the storefront and look at what else they sell and how they price your products today.</li>
<li><strong>Trace the inventory.</strong> Establish whether the seller buys from you directly or through a distributor, and which one. If you cannot follow the units back to an account you recognize, you may be looking at <a href="https://www.onlinebrandgrowth.com/blog/diverted-inventory-on-amazon">diverted inventory</a>, and a letter would legitimize it.</li>
<li><strong>Get the reseller agreement signed first.</strong> The letter should refer to a contract that already covers approved channels, pricing policy, termination and what happens to unsold stock. Without it, the letter is the only document between you, and it says yes.</li>
<li><strong>Draft from your own template.</strong> Do not sign the seller's version. Theirs will be broad and undated, because that serves them best.</li>
<li><strong>Send it as a PDF and log it.</strong> Amazon expects supporting documents in non-editable formats. Keep a register with the seller name, merchant token, products, issue date and end date, along with a copy of exactly what was sent.</li>
<li><strong>Review before it expires.</strong> Set a reminder 30 days ahead of the end date. Check the seller's pricing history and whether they are still buying from you, then renew or let it lapse.</li>
</ol>
<h3>When to say no</h3>
<p>Declining is a legitimate answer, and for many brands it should be the default. A plain reply that the company does not authorize third-party resale on Amazon is enough. Be especially careful when any of these show up:</p>
<ul>
<li>The seller is not a customer of yours or of a distributor you can name.</li>
<li>They want a letter with no seller name or no end date, or one that covers every country.</li>
<li>They ask you to backdate it so that it predates a complaint.</li>
<li>They will not say where the inventory came from.</li>
<li>They tell you the account will be deactivated within hours unless you sign today.</li>
</ul>
<p>Distributors are a special case. Because Amazon may not accept a letter from a supplier that does not own the rights, a distributor's customers often end up writing to the brand directly. Decide in the distribution agreement whether downstream customers may sell on Amazon at all, and if they may, who approves each one.</p>
<p>Refusing a letter does not take anyone off your listing. If the seller is already live, finding out who they are and where the stock came from is a separate job, covered in our guide on <a href="https://www.onlinebrandgrowth.com/blog/how-to-find-out-who-is-selling-my-products-on-amazon">how to find out who is selling your products on Amazon</a>. For brands that want that work handled for them, <a href="https://www.onlinebrandgrowth.com/360-brand-protection">360 Brand Protection</a> is OBG's unauthorized-seller and MAP enforcement program.</p>
<h2>Revoking a Letter and Dealing With Forgeries</h2>
<p>You cannot pull a letter back out of an Amazon case file once the seller has submitted it. That is why the end date carries so much weight: a letter that expires needs no action from anyone. To end an authorization early, send written notice under the reseller agreement, state the date it takes effect and keep proof of delivery. Remove any Brand Registry selling role assigned to that account and stop supplying it.</p>
<p>Expect the seller to keep listing until their stock runs out. Inventory they bought legitimately is generally theirs to resell, so a revoked letter does not make those units infringing. A sell-off period or a buyback clause in the agreement gives you a cleaner exit than an argument with Amazon.</p>
<p>Forged and altered letters do exist. The usual sign is an infringement report that is rejected because Amazon says the seller provided authorization, when your register shows no letter was ever issued to that account. Say so plainly in your follow-up through Brand Registry support: the brand did not authorize this seller, any document claiming otherwise did not come from the brand, and here is a statement from an officer confirming it.</p>
<h2>Frequently asked questions</h2>
<h3>What is a letter of authorization on Amazon?</h3>
<p>It is a signed document from a brand or other rights owner stating that a specific seller is permitted to sell the brand's products and use its intellectual property on Amazon. Resellers submit it when applying to sell a restricted brand or when appealing an intellectual property complaint.</p>
<h3>Does Amazon have an official letter of authorization template?</h3>
<p>No. Amazon staff have said there is no official template, and a moderator article on the Seller Forums lists five elements the letter should contain: licensor, licensee, grant, geographic scope and term.</p>
<h3>Can a distributor issue an Amazon letter of authorization for my brand?</h3>
<p>A distributor can write one, but Amazon staff have said a letter issued by a supplier may not be accepted unless the supplier is also the rights owner. In practice the request usually comes back to the brand.</p>
<h3>Should I give a reseller a letter of authorization to sell my brand on Amazon?</h3>
<p>Only if you want that seller on your listings and have a signed reseller agreement with them. Name the seller's account, limit the products and the marketplace, set an end date and keep a record of every letter you issue.</p>
<h3>Can I revoke an Amazon letter of authorization?</h3>
<p>You can end the authorization by written notice if the letter or the reseller agreement allows it, but you cannot withdraw a copy Amazon already holds. A fixed end date in the letter is the most reliable way to limit how long it can be used.</p>
<h2>Know Who Holds Your Signature</h2>
<p>An Amazon letter of authorization is a small document with long consequences, and most brands cannot say how many they have issued or to whom. Online Brand Growth is a founder-led fractional Amazon operator based in Charlotte, NC, co-founded by Jon Klein and Dan Balda. Our free OBG360 audit of your Seller Central account is followed by a free strategy call to go through the findings, including who is selling your products today. <a href="https://app.iclosed.io/e/obg/audit-discovery-call">Book a free discovery call</a> to get the audit started.</p>
`,
}

export default post
