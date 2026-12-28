import type { BlogPost } from '@/lib/blog'

// Written by the Claude OBG blog task.

const post: BlogPost = {
  title: `Amazon Patent Evaluation Express (APEX): How It Works`,
  description: `Amazon Patent Evaluation Express (APEX) lets utility patent owners remove infringing listings in months. See eligibility, costs, timeline and risks.`,
  publishDate: '2026-12-22',
  htmlContent: `<p>Amazon Patent Evaluation Express, usually shortened to APEX, is Amazon's private process for deciding whether a third-party listing likely infringes a US utility patent. The patent owner names one claim and up to 20 ASINs, each accused seller gets three weeks to opt in, and a neutral patent attorney reads written briefs from both sides and answers one question: is infringement likely or not. If the answer is yes, or if the seller never responds, Amazon removes the listings. The whole thing runs in a few months and each side puts up a $4,000 deposit, where a district court patent case can run for years.</p>
<p>Brands usually find the program after the standard tools have failed. A competitor copies the mechanism you spent two years engineering, puts its own brand name on it and lists it as a new ASIN at 30% less. Nothing about that listing is counterfeit. Your trademark is not on it and your photos are not in it, so a trademark or copyright report goes nowhere. The only right being used without permission is the patent, and APEX is the route Amazon built for that claim.</p>
<h2>What Amazon Patent Evaluation Express Covers</h2>
<p>APEX started in 2019 as the Utility Patent Neutral Evaluation procedure and took its current name in 2022. Amazon has described the scope plainly in its Seller Forums guidance: only registered US utility patents qualify. Design patents, patents issued outside the United States and expired patents are excluded, and the program runs only on the US store. Amazon may also decline or pause an evaluation when the same patent is already in litigation.</p>
<p>You reach it through Brand Registry. The request is filed in the Report a Violation tool by a user with the Rights Owner, Registered Agent or Administrator role, which means the brand has to be enrolled first. If you are not enrolled yet, start with the <a href="https://www.onlinebrandgrowth.com/blog/amazon-brand-registry-requirements">Brand Registry requirements</a>, because the trademark side of that application takes longer than anything in APEX.</p>
<p>The most common mistake is picking the wrong tool for the problem. Each kind of copying has its own path.</p>
<table>
<thead>
<tr>
<th>What the other seller is doing</th>
<th>Right you are enforcing</th>
<th>Where it goes on Amazon</th>
</tr>
</thead>
<tbody>
<tr>
<td>Selling a different-brand product that uses your patented mechanism or construction</td>
<td>US utility patent</td>
<td>Report a Violation, patent path, with a request for APEX</td>
</tr>
<tr>
<td>Selling a product that copies the protected look of yours</td>
<td>US design patent</td>
<td>Report a Violation, patent path. Not eligible for APEX</td>
</tr>
<tr>
<td>Selling fakes under your brand name</td>
<td>Trademark, counterfeit</td>
<td>Report a Violation, Project Zero or Transparency</td>
</tr>
<tr>
<td>Using your brand name or logo on its own listing</td>
<td>Trademark</td>
<td>Report a Violation, trademark path</td>
</tr>
<tr>
<td>Reselling your authentic product on your own listing without permission</td>
<td>Usually none under IP law</td>
<td>Distribution controls, reseller policy and MAP enforcement</td>
</tr>
</tbody>
</table>
<p>The last row matters. A reseller offering your real product is not infringing your patent, because the patent right in a unit is exhausted once that unit is sold with your authorization. APEX will not remove that seller. For that situation, read how to handle an <a href="https://www.onlinebrandgrowth.com/blog/amazon-listing-hijacker">Amazon listing hijacker</a>, and for fakes go to <a href="https://www.onlinebrandgrowth.com/blog/amazon-counterfeit-seller-removal">counterfeit seller removal</a> instead.</p>
<h2>How the APEX Process Works, Step by Step</h2>
<p>The procedure is set out in the APEX agreement Amazon sends to both sides. The Federal Circuit summarized it in its 2024 <a href="https://cafc.uscourts.gov/opinions-orders/23-1184.OPINION.5-2-2024_2311637.pdf">SnapRays v. Lighting Defense Group opinion</a>, and patent practitioners who work in the program describe the same sequence.</p>
<ol>
<li><strong>File the request in Brand Registry.</strong> Sign in, open Protect, choose Report a violation and select the patent path. Identify the utility patent, one claim from it and the ASINs you believe infringe, up to 20 per agreement.</li>
<li><strong>Amazon screens the request.</strong> Amazon can turn it down. Reasons practitioners report include a patent near expiry, pending court litigation over the same patent and products, and a weak explanation of how the ASINs meet the claim.</li>
<li><strong>Sign the APEX agreement.</strong> If Amazon accepts, it sends you the agreement to sign and return. Amazon then forwards it to every seller on the accused ASINs.</li>
<li><strong>Sellers get three weeks.</strong> Each seller can opt in, settle with you directly or go to court. A seller that does nothing loses the listing when the three weeks run out.</li>
<li><strong>Amazon appoints the evaluator.</strong> Amazon selects a neutral attorney with patent litigation experience. Each participating side wires a $4,000 deposit to that evaluator.</li>
<li><strong>Both sides brief in writing.</strong> You file opening arguments, the seller responds, and you may file a short reply. There is no discovery and no hearing. Page limits are tight: about 20 pages in total for the patent owner and 15 for the seller, with claim charts and exhibits on top.</li>
<li><strong>The evaluator decides.</strong> The decision is binary: you are likely to prove infringement of the claim, or you are not. Do not expect a written opinion. A Bloomberg Law report from June 2026 described a ruling that ran to one line.</li>
<li><strong>Amazon acts on the result.</strong> If infringement is likely, Amazon removes the accused listings. If not, they stay up and Amazon takes no further action on that claim.</li>
</ol>
<h3>The timeline in days</h3>
<table>
<thead>
<tr>
<th>Stage</th>
<th>Typical deadline</th>
</tr>
</thead>
<tbody>
<tr>
<td>Seller decides whether to opt in</td>
<td>3 weeks from Amazon's notice</td>
</tr>
<tr>
<td>Patent owner's opening brief</td>
<td>About 2 weeks from the evaluator's schedule start</td>
</tr>
<tr>
<td>Seller's response</td>
<td>14 days after the opening brief</td>
</tr>
<tr>
<td>Patent owner's optional reply</td>
<td>7 days after the response</td>
</tr>
<tr>
<td>Evaluator's decision</td>
<td>Within 14 days after the reply deadline</td>
</tr>
</tbody>
</table>
<p>Add Amazon's screening at the front and the removal at the back, and most evaluations finish in two to four months. Treat these deadlines as the usual pattern and read the agreement you actually receive, since Amazon sets the terms and can change them. When no seller opts in, the listings come down at the end of the three-week window and nobody writes a brief.</p>
<h2>What APEX Costs</h2>
<p>The deposit has been $4,000 per side since the program began, and the agreement Amazon sends you states the current figure. The winner gets its deposit back and the evaluator keeps the loser's as the fee. If nobody opts in, no evaluator is appointed and the patent owner pays nothing to Amazon or the evaluator.</p>
<p>The deposit is the small number. The real cost is the patent attorney who builds the claim chart and writes the briefs, and that fee scales with how complicated the claim is and how many physically different products you accuse. Amazon does not require a lawyer, but an infringement argument written by a non-specialist against a seller who hired one is a poor bet with no second attempt. Get a fixed quote for the full proceeding before you file.</p>
<p>Compare that with what the listing is costing you. If a copy at a lower price is taking a meaningful share of your category sales every month, a proceeding that resolves in one quarter can pay back quickly. If the accused product sells a few units a day, a letter from counsel may be the cheaper first move.</p>
<h2>What the Accused Seller Can Do</h2>
<p>You should plan for the seller's response before you file, because one of the options moves the dispute out of Amazon's hands.</p>
<ul>
<li><strong>Do nothing.</strong> Many do, especially low-volume sellers and overseas accounts that do not want to wire $4,000 or hire US counsel. The listings come down.</li>
<li><strong>Opt in and defend.</strong> The defenses are narrow. The seller can argue that its product is missing an element of your claim. It can show that a court, the USPTO or the ITC has already found the patent invalid or unenforceable. Or it can show the accused product was already on sale early enough to count against your patent, which the original procedure defined as more than one year before the earliest effective filing date. The evaluator does not hear ordinary invalidity arguments based on prior art.</li>
<li><strong>Settle with you.</strong> That can mean a license or an agreed redesign. The parties can settle at any time before the decision.</li>
<li><strong>File a declaratory judgment action.</strong> The seller asks a US district court to declare that it does not infringe. Practitioners report that Amazon generally holds the evaluation while that case is pending, and the listing stays live.</li>
</ul>
<p>That fourth option carries the real exposure. In SnapRays, the Federal Circuit held in May 2024 that a patent owner who sends an APEX agreement aimed at a seller can be sued for declaratory judgment in the seller's home state, and the Supreme Court declined to review the ruling. One law firm counted more than 70 declaratory judgment suits filed by APEX targets between 2022 and early 2025. In court the seller can raise every invalidity argument the evaluator would not consider. If your patent has a prior art problem you already know about, a well-funded competitor will find it too.</p>
<h2>When APEX Is the Right Tool</h2>
<p>APEX works best when four things are true. The patent is a granted US utility patent with years left and maintenance fees paid. One independent claim reads cleanly on the accused product, element by element, without leaning on a contested interpretation. The accused sellers are the kind that will not litigate. And the listings are taking enough revenue to justify attorney time.</p>
<p>It is a weaker choice in a few situations:</p>
<ul>
<li><strong>Your strongest protection is a design patent.</strong> Design patents are reported through the standard patent path in Report a Violation and do not get a neutral evaluation under APEX.</li>
<li><strong>The claim is a method claim or needs testing to prove.</strong> Practitioners report that Amazon can decline requests built on method claims. Evaluators also work only from documents and photos, so if infringement depends on lab results or on how a customer uses the product, the written record may not carry it.</li>
<li><strong>The competitor is a funded US company.</strong> Expect a declaratory judgment suit, and budget for litigation before you start.</li>
<li><strong>You are really fighting resellers.</strong> No patent tool removes a seller of your own authentic goods.</li>
</ul>
<p>Weigh the downside as well. A loss costs you the deposit and your attorney fees, the listings stay, and there is no appeal or reconsideration inside Amazon. The decision does not bind a court, so you can still sue, but you will have spent a quarter getting there.</p>
<h3>What a win is worth after the first case</h3>
<p>Amazon's guidance says a successful applicant receives an APEX ID. On later reports against other ASINs, you enter that ID in Report a Violation and Amazon uses the earlier result when it reviews the new listings. In practice, lookalike products that appear after your win can come down through a normal report without a second proceeding. For a category that attracts a new copy every month, that shortcut can be worth more than the first takedown.</p>
<h2>How to Prepare Before You File</h2>
<p>Most of the outcome is decided before the request goes in. Work through this list with your patent counsel.</p>
<ol>
<li><strong>Confirm the patent's status.</strong> Check the expiration date, that maintenance fees are current and that the Brand Registry account holder is the owner or a registered agent of the owner.</li>
<li><strong>Buy the accused products.</strong> Order each one, photograph it on arrival and take it apart if the claim covers internal parts. The same discipline applies as in any <a href="https://www.onlinebrandgrowth.com/blog/amazon-test-buy-for-unauthorized-sellers">Amazon test buy</a>: keep the order ID, the packaging and dated photos.</li>
<li><strong>Pick one claim.</strong> You only get one. Choose the independent claim with the fewest elements that every accused product clearly meets, and skip the broader claim that invites an argument.</li>
<li><strong>Build the claim chart first.</strong> Map every element of the claim to a photo or a line from the listing. If one element needs a paragraph of explanation, the evaluator may not follow you there.</li>
<li><strong>Group ASINs that are physically the same.</strong> Twenty ASINs of one factory design make one argument. Twenty different designs make twenty arguments in 20 pages.</li>
<li><strong>Check your own on-sale history.</strong> If you or anyone else sold the product well before your filing date, the seller can use that. Know the dates before they do.</li>
<li><strong>Record the revenue baseline.</strong> Note your Buy Box share, sessions and unit sales on the affected products, and track the accused ASINs with the <a href="https://www.onlinebrandgrowth.com/amazon-sales-rank-checker">Amazon sales rank checker</a>, so you can measure what the takedown returned.</li>
</ol>
<p>While counsel works on the patent, fix what you control on your own listing. Patent disputes rarely travel alone. Brands dealing with a copycat often have unauthorized resellers and price erosion on the original ASIN too, and those respond to different tools. If the copy also borrows your brand name in its title or bullets, a parallel <a href="https://www.onlinebrandgrowth.com/blog/amazon-trademark-infringement-removal">trademark infringement report</a> is faster than any patent process.</p>
<h2>Frequently asked questions</h2>
<h3>What is Amazon Patent Evaluation Express?</h3>
<p>Amazon Patent Evaluation Express, or APEX, is a private Amazon procedure in which a neutral patent attorney decides whether third-party listings likely infringe one claim of a US utility patent. If infringement is likely, or the accused seller does not respond within three weeks, Amazon removes the listings.</p>
<h3>How much does Amazon APEX cost?</h3>
<p>Each side wires a $4,000 deposit to the evaluator, and the winning side gets its deposit back. Attorney fees for the claim chart and briefs are separate and are usually the larger expense.</p>
<h3>How long does the Amazon APEX process take?</h3>
<p>Most evaluations finish in two to four months from the request. If no accused seller opts in during the three-week response window, the listings are removed without an evaluation.</p>
<h3>Does Amazon APEX cover design patents?</h3>
<p>No. APEX is limited to US utility patents. Design patent owners report infringement through the patent option in Brand Registry's Report a Violation tool.</p>
<h3>Can a seller fight an APEX claim in court?</h3>
<p>Yes. An accused seller can file a declaratory judgment action for noninfringement in US district court instead of opting in. The Federal Circuit ruled in 2024 that the seller can often bring that case in its own home state.</p>
<h2>Protect the Rest of the Listing While Counsel Handles the Patent</h2>
<p>Amazon Patent Evaluation Express is a legal process, and the infringement call belongs with a patent attorney. The operating side belongs with whoever runs your account: which ASINs are losing share, who else is on your listings, and whether your pricing is holding. Online Brand Growth is a founder-led fractional Amazon operator based in Charlotte, NC, co-founded by Jon Klein and Dan Balda. Our <a href="https://www.onlinebrandgrowth.com/360-brand-protection">360 Brand Protection</a> work covers unauthorized-seller and MAP enforcement, and our free OBG360™ Amazon Channel Audit of your Seller Central account shows where copies and resellers are costing you sales, followed by a free strategy call. <a href="https://app.iclosed.io/e/obg/audit-discovery-call">Book a free discovery call</a> to get the audit started.</p>
`,
}

export default post
