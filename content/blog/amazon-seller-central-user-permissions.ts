import type { BlogPost } from '@/lib/blog'

// Written by the Claude OBG blog task.

const post: BlogPost = {
  title: `Amazon Seller Central User Permissions: A Setup Guide`,
  description: `Amazon Seller Central user permissions control who can see and change your account. How to add users, set access levels and audit who still has a login.`,
  publishDate: '2026-12-31',
  htmlContent: `<p>Amazon Seller Central user permissions let the account owner give each employee, contractor or outside partner a separate login that reaches only the tools that person needs. You manage them under Settings, then User Permissions: send an invitation by email, wait for the person to accept it, then set each tool to None, View, or View &amp; Edit. Nobody other than the owner should ever sign in with the owner's email and password. Adding someone takes a few minutes. The step most brands skip is taking people off again.</p>
<p>Open the user list on an account that has been live for a few years and the pattern is familiar. A marketing coordinator who left in 2024 is still there. So is the advertising firm that was replaced last spring, with edit rights on every campaign. A freelancer who built one set of A+ modules can still see payment reports. None of them is acting in bad faith, but each login is a door into your pricing, your customer data and your disbursements, and it opens for a stranger if that person's email is ever compromised.</p>
<h2>How User Permissions Work in Seller Central</h2>
<p>Every seller account has one primary user: the login that registered the account. That login can do everything, including changing the bank account and closing the account. Everyone else is a secondary user, invited by email and limited to whatever the primary user, or another user who has been given administrator rights, switches on for them. The User Permissions page is available on the Professional selling plan.</p>
<p>A secondary user signs in with their own Amazon login and their own two-step verification, which Amazon requires for every Seller Central user.</p>
<h3>The access levels</h3>
<p>Permissions are set tool by tool. The tools are grouped under headings that follow the Seller Central menu, such as Inventory, Pricing, Advertising, Orders, Reports, Settings and Performance. Each tool gets one access level.</p>
<table>
<thead>
<tr>
<th>Access level</th>
<th>What the user can do</th>
<th>Typical use</th>
</tr>
</thead>
<tbody>
<tr>
<td>None</td>
<td>The tool is hidden or blocked</td>
<td>The default for anything outside the person's job</td>
</tr>
<tr>
<td>View</td>
<td>Open the page and read it, with no ability to change anything</td>
<td>Auditors, bookkeepers, executives who want visibility</td>
</tr>
<tr>
<td>View &amp; Edit</td>
<td>Read the page and make changes on it</td>
<td>The person who does the work in that tool</td>
</tr>
<tr>
<td>Admin</td>
<td>Offered on a small number of tools, it adds control over settings or over other users' access</td>
<td>One trusted backup administrator inside the company</td>
</tr>
</tbody>
</table>
<p>Not every level is offered for every tool, and Amazon adds and renames tools on this page as Seller Central changes. If you sell in more than one marketplace, some pages are controlled by account-wide (global) permissions instead of store-level ones, so check that a new user can open what they need in each store.</p>
<h2>How to Add a User to Seller Central</h2>
<p>Do this while the new user is available, because the invitation has to be accepted before you can set anything.</p>
<ol>
<li><strong>Agree on the email address first.</strong> Use a work address that belongs to one named person. An email that is already the primary login of another seller account generally cannot be added as a user on yours, which is why outside partners often use a dedicated address for each client.</li>
<li><strong>Open the User Permissions page.</strong> Signed in as the primary user, hover over the gear icon at the top right of Seller Central, choose Settings, then User Permissions.</li>
<li><strong>Send the invitation.</strong> In the section for adding a new user, enter the person's name and email address and send the invitation.</li>
<li><strong>Have the invitee accept it.</strong> They open the email, follow the link, and either sign in with an existing Amazon login for that address or create one. It helps to sign out of other Amazon accounts in the browser first. The link is time-limited, so a stale invitation should be sent again.</li>
<li><strong>Set the permissions.</strong> Once the invitation is accepted, the person appears in your list of current users. Select Manage Permissions next to their name, choose an access level for each tool, and save. Until you do this the user can sign in and see almost nothing.</li>
<li><strong>Confirm two-step verification is on their own device.</strong> The codes should go to an authenticator app or phone that the user controls. If codes are being forwarded between people, you have rebuilt a shared login.</li>
<li><strong>Test it.</strong> Ask the user to sign out, sign back in and open the pages they need. Missing access shows up straight away, and so does access that is broader than you intended.</li>
</ol>
<p>To change someone's access later, return to the same page and use Manage Permissions again. To remove them, delete the user from the list. Deleting a secondary user does not delete their work: listings, campaigns and shipments stay in the account.</p>
<h2>What to Grant Each Role</h2>
<p>Start every user at None across the board and add only what the job requires. The table below is a starting point. Tool names on your page may differ slightly.</p>
<table>
<thead>
<tr>
<th>Role</th>
<th>Give View &amp; Edit on</th>
<th>Give View on</th>
<th>Keep at None</th>
</tr>
</thead>
<tbody>
<tr>
<td>Bookkeeper or accountant</td>
<td>Nothing</td>
<td>Payments reports, tax document library, date range reports</td>
<td>Listings, pricing, advertising, settings</td>
</tr>
<tr>
<td>Advertising manager or outside ad firm</td>
<td>Campaign Manager, brand content tools they build in</td>
<td>Business Reports, Brand Analytics, inventory levels</td>
<td>Payments, account settings, user permissions</td>
</tr>
<tr>
<td>Catalog or listing contractor</td>
<td>Manage Inventory, add products, A+ Content, image and video upload</td>
<td>Business Reports</td>
<td>Payments, advertising, orders</td>
</tr>
<tr>
<td>Customer service rep</td>
<td>Manage Orders, returns, buyer messages</td>
<td>Inventory levels, customer feedback</td>
<td>Pricing, payments, settings</td>
</tr>
<tr>
<td>Logistics lead, prep center or 3PL contact</td>
<td>FBA shipments and shipping queue</td>
<td>Inventory and restock reports</td>
<td>Pricing, payments, advertising</td>
</tr>
<tr>
<td>Fractional operator or full management partner</td>
<td>Inventory, pricing, advertising, orders, brand tools, Account Health</td>
<td>Payments and fee reports, so profitability can be measured</td>
<td>Deposit and charge methods, user permissions</td>
</tr>
<tr>
<td>Auditor or prospective partner</td>
<td>Nothing</td>
<td>Reports, advertising, inventory, Account Health</td>
<td>Everything else</td>
</tr>
</tbody>
</table>
<h3>The permissions that should stay with the owner</h3>
<p>A short list of settings should never be delegated outside the company, and rarely inside it:</p>
<ul>
<li>Deposit methods, meaning the bank account your disbursements are paid into</li>
<li>Charge methods, the credit card Amazon bills for fees and advertising</li>
<li>The User Permissions page itself</li>
<li>Legal entity, business address and tax information under Account Info</li>
<li>Any option to close the account or downgrade the selling plan</li>
</ul>
<p>A changed bank account is among the most expensive things that can go wrong in an Amazon account, and it is usually noticed only when a disbursement fails to arrive. A partner can do everything they are paid to do without touching it.</p>
<h2>What User Permissions Do Not Cover</h2>
<p>Seller Central is only one of several places where access to your brand is granted. A person removed from User Permissions can still hold rights in the others.</p>
<table>
<thead>
<tr>
<th>System</th>
<th>What it controls</th>
<th>Where access is managed</th>
</tr>
</thead>
<tbody>
<tr>
<td>Seller Central User Permissions</td>
<td>Who can sign in to your selling account and which tools they see</td>
<td>Settings, then User Permissions</td>
</tr>
<tr>
<td>Brand Registry roles</td>
<td>Who can report violations for the brand and which selling accounts get brand benefits</td>
<td>Brand Registry, under the gear icon, then User Permissions, plus Manage selling accounts</td>
</tr>
<tr>
<td>Amazon Ads user access</td>
<td>Who can work in your advertiser account, including Amazon DSP</td>
<td>The Amazon Ads console, with admin, editor and viewer roles or custom permissions</td>
</tr>
<tr>
<td>Third-party app authorizations</td>
<td>Which software tools can pull or change your data through Amazon's API</td>
<td>Apps and Services, then Manage Your Apps</td>
</tr>
</tbody>
</table>
<h3>Brand Registry roles are separate</h3>
<p>Amazon's <a href="https://sell.amazon.com/blog/brand-registry-roles">guide to Brand Registry roles</a> splits them into two kinds. Protection roles sit on a Brand Registry account: Rights Owner and Administrator are assigned automatically to the account that enrolls the brand, and Registered Agent is for a third party the trademark owner authorizes to report suspected violations. Selling roles sit on a selling account: Brand Representative for the brand's own account, and Reseller for an authorized outside seller. Reseller comes with limited benefits and no Brand Analytics, and one selling account can hold only one selling role.</p>
<p>Only a brand Administrator can assign any of these, and Amazon recommends having more than one Administrator while keeping protection roles with internal accounts where you can. That matters when enforcement is outsourced. A firm filing reports for you needs the Registered Agent role and nothing in your selling account. The enforcement side is covered in our guide on <a href="https://www.onlinebrandgrowth.com/blog/how-to-find-out-who-is-selling-my-products-on-amazon">how to find out who is selling your products on Amazon</a>, and <a href="https://www.onlinebrandgrowth.com/360-brand-protection">360 Brand Protection</a> is OBG's unauthorized-seller and MAP enforcement program for brands that want it handled for them.</p>
<p>If you appoint a distributor, their selling account receives a selling role on your brand, and the contract should say what happens to that role when the relationship ends. More on that in <a href="https://www.onlinebrandgrowth.com/blog/how-to-choose-an-exclusive-amazon-distributor">how to choose an exclusive Amazon distributor</a>.</p>
<h3>Ads access and connected apps</h3>
<p>For a seller, day-to-day sponsored ads work in Campaign Manager has traditionally followed the Advertising permissions you set in Seller Central. Amazon's <a href="https://advertising.amazon.com/library/guides/advertiser-account">advertiser account guide</a> describes a separate layer on the Amazon Ads side, where users are invited with admin, editor or viewer roles, or with custom permissions such as reporting only, across sponsored ads and Amazon DSP. If a previous partner ran DSP or set up your advertiser account, check that user list as well.</p>
<p>Software is the access most brands forget. Every repricer or analytics dashboard you have connected holds an authorization under Manage Your Apps, often long after the subscription was cancelled. Disable the ones you no longer use.</p>
<h2>Why a Shared Login Is the Wrong Shortcut</h2>
<p>Handing over the owner's email and password feels faster than sending an invitation. It creates four problems.</p>
<ul>
<li><strong>No audit trail.</strong> When a price changes or a listing is edited, every action belongs to the same login. You cannot tell who did it.</li>
<li><strong>No limits.</strong> The primary login cannot be restricted. Whoever has it can reach the bank account.</li>
<li><strong>Broken verification.</strong> Two-step codes go to one phone, so they end up forwarded by text or the protection gets weakened to make sharing practical.</li>
<li><strong>No clean exit.</strong> Ending the relationship means changing the password and hoping no session is still signed in on a device you cannot see.</li>
</ul>
<p>There is also account risk. Amazon expects each seller to operate one selling account unless there is a legitimate business need for more, and when it treats accounts as related, a deactivation on one can spread to the others. An owner login used on many devices, some of which also sign in to other seller accounts, is a pattern to keep away from yours. Amazon's own help content presents user permissions as the way to give people access without sharing your username and password.</p>
<h2>Run an Access Review Every Quarter</h2>
<p>Permissions drift. People change jobs, projects end, and nobody goes back to tidy up. A quarterly review takes about fifteen minutes and fits beside the other items in an <a href="https://www.onlinebrandgrowth.com/blog/amazon-account-audit-checklist">Amazon account audit checklist</a>.</p>
<ol>
<li><strong>List every current user.</strong> Open User Permissions and write down each name, email address and the reason that person has access.</li>
<li><strong>Remove anyone without a current reason.</strong> Former employees, past contractors and old partners come off the list first. Amazon has said it also removes secondary users who have not signed in for more than 12 months, but that is far too slow to rely on.</li>
<li><strong>Cut back the users who remain.</strong> Open Manage Permissions for each person and look for View &amp; Edit that should be View, and View that should be None. Check the payments and settings tools twice.</li>
<li><strong>Repeat for the other systems.</strong> Check Brand Registry roles, Amazon Ads users and Manage Your Apps.</li>
<li><strong>Confirm the primary login.</strong> Make sure the email is a company address that the business controls, the phone number for two-step verification belongs to a current owner or officer, and a backup verification method is set.</li>
</ol>
<h3>When the person who opened the account leaves</h3>
<p>The hardest version of this problem is a primary login tied to someone's personal email, or to an employee who has left. The primary user cannot simply be deleted or swapped from the User Permissions page. Moving it means changing the email and phone number on that login and updating the primary contact under Account Info, and changes to identity details can prompt Amazon to verify the account again. Do it while that person is still cooperative, because recovering a login without them is slow. Our post on <a href="https://www.onlinebrandgrowth.com/blog/amazon-closed-seller-account">closed Amazon seller accounts</a> covers diagnosis, appeals and fund recovery if an account is ever shut.</p>
<h2>Frequently asked questions</h2>
<h3>How do I add a user to Amazon Seller Central?</h3>
<p>Sign in as the primary user, go to Settings, then User Permissions, enter the person's name and email address and send the invitation. After they accept it, select Manage Permissions next to their name and choose the access level for each tool.</p>
<h3>Can I give an agency access to my Amazon seller account without sharing my password?</h3>
<p>Yes. Invite each person at the firm as a secondary user through User Permissions and grant only the tools their work requires. They sign in with their own login and two-step verification, and you can remove them at any time.</p>
<h3>What is the difference between View and View &amp; Edit in Seller Central?</h3>
<p>View lets a user open a page and read it without changing anything. View &amp; Edit lets them make changes on that page, such as editing a listing, adjusting a price or creating a shipment.</p>
<h3>Can a secondary user change the bank account in Seller Central?</h3>
<p>Only if they have been given edit access to deposit methods, which is why that permission should stay at None for everyone except the owner. The primary user always has it.</p>
<h3>Are Brand Registry user roles the same as Seller Central user permissions?</h3>
<p>No. Brand Registry roles such as Administrator, Rights Owner and Registered Agent are assigned inside Brand Registry by a brand Administrator. Removing someone from Seller Central does not remove their Brand Registry role.</p>
<h2>Know Who Is in Your Account Before Anyone Else Joins It</h2>
<p>Amazon Seller Central user permissions are worth setting up carefully because they decide who can change your prices, who can see your margins, and who can reach your bank details. Online Brand Growth is a founder-led fractional Amazon operator based in Charlotte, NC, co-founded by Jon Klein and Dan Balda. Our free OBG360 audit of your Seller Central account is followed by a free strategy call to go through the findings. <a href="https://app.iclosed.io/e/obg/audit-discovery-call">Book a free discovery call</a> to get the audit started.</p>
`,
}

export default post
