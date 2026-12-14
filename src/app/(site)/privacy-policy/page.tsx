import type { Metadata } from "next";
import PageHero from "@/components/site/PageHero";
import SellShareOptOut from "@/components/site/SellShareOptOut";
import { business } from "@/lib/site/config";
import { buildPageMetadata } from "@/lib/site/seo";

/*
 * Policy text approved by Karl (December 2026). Source: Claude Doc "Elite Builders IX Privacy
 * Policy (draft)". Any wording change needs his sign-off again, and a new LAST_UPDATED date.
 * Business details still to confirm are marked TODO(confirm) below.
 *
 * TODO(confirm): the Meta Pixel changes (sections 2, 3, 4, 5, 6 and 8) need Karl's sign-off,
 * and LAST_UPDATED should be the day they go live.
 */

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Policy",
  description:
    "How Elite Builders IX collects, uses and protects the information you share through our website, including your California privacy rights.",
  path: "/privacy-policy",
});

const LAST_UPDATED = "December 14, 2026";

const metaPolicyLink = (
  <a href="https://www.facebook.com/privacy/policy" target="_blank" rel="noopener noreferrer">
    Meta&rsquo;s Privacy Policy
  </a>
);

const mailLink = (
  <a href={`mailto:${business.email}`}>{business.email}</a>
);
const phoneLink = <a href={business.phoneHref}>{business.phone}</a>;

function ContactBlock() {
  return (
    <p>
      {business.name}
      <br />
      {business.address.full}
      <br />
      Phone: {phoneLink}
      <br />
      Email: {mailLink}
    </p>
  );
}

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        size="compact"
        eyebrow="Legal"
        title="Privacy Policy"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Privacy Policy" }]}
      />

      <section className="section-sm bg-white">
        <div className="site-container">
          <article className="service-area-html-content mx-auto max-w-3xl">
            <p>
              <strong>Last updated: {LAST_UPDATED}</strong>
            </p>
            <p>
              {business.name} (&ldquo;Elite Builders,&rdquo; &ldquo;we,&rdquo; &ldquo;us&rdquo;)
              respects your privacy. This policy explains what information we collect when you
              visit www.elitebuildersco.com (the &ldquo;Site&rdquo;), how we use it, and the choices
              you have.
            </p>

            <h2>1. Who we are</h2>
            <ContactBlock />
            <p>California Contractors State License Board (CSLB) License #{business.licenseNumber}</p>

            <h2>2. Information we collect</h2>
            <p>
              <strong>Information you give us.</strong> When you request an estimate or contact us
              through the forms on the Site, we collect:
            </p>
            <ul>
              <li>Your name</li>
              <li>Phone number</li>
              <li>Email address</li>
              <li>City or project location</li>
              <li>The service you are interested in</li>
              <li>Any details you write about your project</li>
            </ul>
            <p>We also receive whatever you share with us when you call or email us directly.</p>
            <p>
              <strong>Facebook and Instagram lead forms and messages.</strong> If you ask for an
              estimate through one of our lead forms on Facebook or Instagram, or send us a message on
              Messenger or Instagram, Meta collects what you enter and passes it to us. This can
              include your name, phone number, email address, city or ZIP code, the type of project
              and your timeline. We use it only to reply to you and work on your project, as described
              in Section 3. Meta&apos;s own use of that information is covered by Meta&apos;s Privacy
              Policy.
            </p>
            <p>
              <strong>Information collected automatically.</strong> We use Google Analytics 4 to
              understand how visitors use the Site. Google Analytics uses cookies and similar
              technologies to collect information such as the pages you visit, how long you stay,
              how you reached the Site (for example, a search engine or link), your general location
              (city or region, based on IP address), and your device, browser and operating system.
              We use this information in aggregate; we do not use it to identify you personally.
            </p>
            <p>
              <strong>Meta Pixel.</strong> We also use the Meta Pixel, a tool from Meta Platforms,
              Inc., the company behind Facebook and Instagram. When you visit the Site, the Meta Pixel
              sends Meta the pages you view, whether you send us a form or tap our phone number or
              email link, and technical details such as your IP address, browser, and Meta cookie or
              device identifiers. We do not send Meta your name, phone number, email address or
              anything you type into our forms. Meta may link this information to your Facebook or
              Instagram account. We use it to measure our ads and to show our ads to people who have
              visited the Site. You can opt out at any time; see Section 5.
            </p>

            <h2>3. How we use your information</h2>
            <p>We use the information we collect to:</p>
            <ul>
              <li>Reply to your estimate request or question and follow up about your project</li>
              <li>Prepare estimates, proposals and schedules</li>
              <li>Provide and manage the services you hire us for</li>
              <li>Understand how the Site is used so we can improve it</li>
              <li>
                Measure our ads on Facebook and Instagram and show them to people who have visited
                the Site
              </li>
              <li>Protect the Site against spam and misuse</li>
              <li>Meet our legal, licensing and record-keeping obligations</li>
            </ul>
            <p>
              We do not use your information for automated decision-making, and we will not add you
              to a marketing email list without your permission.
            </p>

            <h2>4. How we share your information</h2>
            <p>
              <strong>
                We do not sell or rent your personal information for money. We do give Meta limited
                information about your activity on the Site for advertising, as described in Section
                2. California law may treat this as &ldquo;selling&rdquo; or &ldquo;sharing&rdquo;
                personal information for cross-context behavioral advertising, and you can opt out of
                it (see Section 5).
              </strong>
            </p>
            <p>We share information only:</p>
            <ul>
              <li>
                <strong>With service providers</strong> who help us run the Site and our business,
                such as our website hosting and database provider and Google (for analytics). They
                may use your information only to provide services to us.
              </li>
              <li>
                <strong>With Meta, for advertising,</strong> as described in Section 2. Meta uses
                this information under {metaPolicyLink}.
              </li>
              <li>
                <strong>With people working on your project,</strong> such as subcontractors or
                suppliers, when needed to give you an estimate or complete your job.
              </li>
              <li>
                <strong>When required by law,</strong> to respond to legal process, or to protect the
                rights, property or safety of Elite Builders, our customers or others.
              </li>
              <li>
                <strong>In a business transfer,</strong> such as a merger or sale of the company,
                where the information would remain subject to this policy.
              </li>
            </ul>

            <h2>5. Cookies, analytics and advertising choices</h2>
            <p>
              Most web browsers let you block or delete cookies in their settings. Blocking cookies
              will not stop the Site&rsquo;s forms from working.
            </p>
            <p>
              You can opt out of Google Analytics by installing the{" "}
              <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer">
                Google Analytics Opt-out Browser Add-on
              </a>
              . To learn how Google uses data, see Google&rsquo;s page{" "}
              <a
                href="https://policies.google.com/technologies/partner-sites"
                target="_blank"
                rel="noopener noreferrer"
              >
                &ldquo;How Google uses information from sites or apps that use our services&rdquo;
              </a>
              .
            </p>
            <h3 id="do-not-sell-or-share">Do Not Sell or Share My Personal Information</h3>
            <p>
              To stop the Site from sending your activity to Meta, use the button below. We save your
              choice in this browser, so repeat it on each browser and device you use. Clearing your
              browser data removes it.
            </p>
            <SellShareOptOut />
            <p>
              <strong>Global Privacy Control.</strong> If your browser sends a Global Privacy Control
              (GPC) signal, we treat it as a request to opt out of selling and sharing, and the Meta
              Pixel does not load in that browser. <strong>Do Not Track.</strong> The Site does not
              respond to Do Not Track signals, which have no common standard.
            </p>

            <h2>6. How long we keep information</h2>
            {/* TODO(confirm): the draft suggests a set period for inquiries that don't become
                projects (e.g. deleted after 2 years). Add it here once the business decides. */}
            {/* TODO(confirm): match "14 months" to the GA4 data retention setting
                (GA4 Admin > Data collection and modification > Data retention). */}
            <p>
              We keep estimate requests and contact messages for as long as needed to respond and, if
              you become a customer, for as long as required for our contracts, warranties, licensing
              and tax records. Google Analytics data is kept for 14 months. Meta keeps the
              information it receives through the Meta Pixel under {metaPolicyLink}.
            </p>

            <h2>7. How we protect information</h2>
            <p>
              We use reasonable administrative, technical and physical safeguards, including
              encrypted (HTTPS) connections and access-restricted systems. No method of transmission
              or storage is completely secure, so we cannot guarantee absolute security.
            </p>

            <h2>8. Your California privacy rights</h2>
            <p>If you are a California resident, you may have the right to:</p>
            <ul>
              <li>
                <strong>Know</strong> what personal information we have collected about you and how
                we use and share it
              </li>
              <li>
                <strong>Access</strong> a copy of your personal information
              </li>
              <li>
                <strong>Correct</strong> inaccurate personal information
              </li>
              <li>
                <strong>Delete</strong> your personal information, subject to legal exceptions (for
                example, records we must keep for licensing or tax purposes)
              </li>
              <li>
                <strong>Opt out</strong> of the sale or sharing of your personal information (see
                Section 5)
              </li>
              <li>
                <strong>Not be discriminated against</strong> for using any of these rights
              </li>
            </ul>
            <p>
              To make a request, email {mailLink} or call {phoneLink}. We may need to verify your
              identity before acting on your request. You may use an authorized agent to make a
              request for you. We will respond within the time required by law (generally 45 days).
            </p>
            <p>
              <strong>Categories of personal information collected in the past 12 months:</strong>{" "}
              identifiers (name, email, phone); general location (city); project details you
              provide; and internet activity (Site usage data through Google Analytics and the Meta
              Pixel). Sources: you (including through our Facebook and Instagram lead forms and messages), and your browser or device. Purposes: as described in Section 3.
              Disclosed to: the service providers, project partners and Meta described in Section 4.
            </p>
            <p>
              <strong>Categories sold or shared for cross-context behavioral advertising:</strong>{" "}
              identifiers (IP address and cookie or device IDs) and internet activity on the Site,
              given to Meta through the Meta Pixel. We do not knowingly sell or share the personal
              information of anyone under 16.
            </p>
            <p>
              <strong>Shine the Light (Cal. Civ. Code § 1798.83).</strong> We do not share personal
              information with third parties for their own direct marketing purposes.
            </p>

            <h2>9. Children&rsquo;s privacy</h2>
            <p>
              The Site is meant for adults planning construction projects. We do not knowingly
              collect personal information from children under 16. If you believe a child has sent
              us information, contact us and we will delete it.
            </p>

            <h2>10. Links to other websites</h2>
            <p>
              The Site may link to other websites, such as Google Maps or social media pages. We are
              not responsible for the privacy practices of those websites, so please review their
              policies.
            </p>

            <h2>11. Changes to this policy</h2>
            <p>
              We may update this policy from time to time. When we do, we will change the &ldquo;Last
              updated&rdquo; date at the top of this page. Significant changes will be posted on this
              page before they take effect.
            </p>

            <h2>12. Contact us</h2>
            <p>Questions about this policy or your information? Contact us:</p>
            <ContactBlock />
          </article>
        </div>
      </section>
    </>
  );
}
