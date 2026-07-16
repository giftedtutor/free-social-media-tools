import type { Metadata } from "next";
import { createMetadata } from "@/lib/metadata";
import { CONTACT_EMAIL, SITE_NAME, SITE_URL } from "@/lib/constants";

export const metadata: Metadata = createMetadata({
  title: "Privacy Policy",
  description: `Privacy Policy for ${SITE_NAME}. Learn how we collect, use, and protect your data, including information about cookies and Google AdSense.`,
  path: "/privacy",
  keywords: ["privacy policy", "data protection", "cookies"],
});

export default function PrivacyPage() {
  const lastUpdated = "July 16, 2025";

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
        Privacy Policy
      </h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Last updated: {lastUpdated}
      </p>

      <div className="prose-content mt-8">
        <p>
          {SITE_NAME} (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;)
          operates {SITE_URL}. This Privacy Policy explains how we collect,
          use, disclose, and safeguard your information when you visit our
          website.
        </p>

        <h2>Information We Collect</h2>
        <h3>Information You Provide</h3>
        <p>
          Our tools process data locally in your browser. We do not require
          account registration and do not collect personal information you enter
          into our tools (such as text, URLs, or images you create).
        </p>

        <h3>Automatically Collected Information</h3>
        <p>When you visit our website, we may automatically collect:</p>
        <ul>
          <li>Browser type and version</li>
          <li>Operating system</li>
          <li>Pages visited and time spent on pages</li>
          <li>Referring website addresses</li>
          <li>IP address (anonymized where possible)</li>
          <li>Device type and screen resolution</li>
        </ul>

        <h2>Cookies and Tracking Technologies</h2>
        <p>We use cookies and similar tracking technologies to:</p>
        <ul>
          <li>Remember your cookie consent preferences</li>
          <li>Analyze website traffic and usage patterns</li>
          <li>Serve relevant advertisements through Google AdSense</li>
          <li>Improve our website and user experience</li>
        </ul>

        <h2>Google AdSense</h2>
        <p>
          We use Google AdSense to display advertisements on our website.
          Google AdSense uses cookies to serve ads based on your prior visits to
          our website or other websites. Google&apos;s use of advertising
          cookies enables it and its partners to serve ads based on your visit to
          our site and/or other sites on the Internet.
        </p>
        <p>
          You may opt out of personalized advertising by visiting{" "}
          <a
            href="https://www.google.com/settings/ads"
            target="_blank"
            rel="noopener noreferrer"
          >
            Google Ads Settings
          </a>{" "}
          or{" "}
          <a
            href="https://www.aboutads.info/choices/"
            target="_blank"
            rel="noopener noreferrer"
          >
            aboutads.info
          </a>
          .
        </p>
        <p>
          Third-party vendors, including Google, use cookies to serve ads based
          on a user&apos;s prior visits to our website or other websites.
          Google&apos;s use of the DoubleClick cookie enables it and its
          partners to serve ads to our users based on their visit to our sites
          and/or other sites on the Internet.
        </p>

        <h2>Google Analytics</h2>
        <p>
          We may use Google Analytics to analyze website traffic. Google
          Analytics collects information such as how often users visit our site,
          what pages they visit, and what other sites they used prior to
          coming to our site. Google&apos;s ability to use and share
          information collected by Google Analytics is described in the{" "}
          <a
            href="https://policies.google.com/privacy"
            target="_blank"
            rel="noopener noreferrer"
          >
            Google Privacy Policy
          </a>
          .
        </p>

        <h2>How We Use Your Information</h2>
        <ul>
          <li>To provide and maintain our website and tools</li>
          <li>To analyze usage and improve our services</li>
          <li>To display relevant advertisements</li>
          <li>To detect and prevent technical issues</li>
          <li>To comply with legal obligations</li>
        </ul>

        <h2>Data Sharing</h2>
        <p>
          We do not sell, trade, or rent your personal information. We may share
          anonymized, aggregated data with:
        </p>
        <ul>
          <li>Google (AdSense, Analytics) for advertising and analytics</li>
          <li>Service providers who assist in operating our website</li>
          <li>Law enforcement when required by law</li>
        </ul>

        <h2>Data Security</h2>
        <p>
          We implement appropriate technical and organizational measures to
          protect your information. However, no method of transmission over the
          Internet is 100% secure.
        </p>

        <h2>Your Rights</h2>
        <p>Depending on your location, you may have the right to:</p>
        <ul>
          <li>Access the personal data we hold about you</li>
          <li>Request correction of inaccurate data</li>
          <li>Request deletion of your data</li>
          <li>Opt out of certain data processing activities</li>
          <li>Withdraw consent at any time</li>
        </ul>

        <h2>Children&apos;s Privacy</h2>
        <p>
          Our website is not intended for children under 13 years of age. We do
          not knowingly collect personal information from children under 13.
        </p>

        <h2>Changes to This Policy</h2>
        <p>
          We may update this Privacy Policy from time to time. We will notify
          you of any changes by posting the new Privacy Policy on this page and
          updating the &quot;Last updated&quot; date.
        </p>

        <h2>Contact Us</h2>
        <p>
          If you have questions about this Privacy Policy, please contact us at{" "}
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
        </p>
      </div>
    </div>
  );
}
