import type { Metadata } from "next";
import { createMetadata } from "@/lib/metadata";
import { CONTACT_EMAIL, SITE_NAME } from "@/lib/constants";

export const metadata: Metadata = createMetadata({
  title: "Cookie Policy",
  description: `Cookie Policy for ${SITE_NAME}. Learn about the cookies we use, including Google AdSense cookies, and how to manage your preferences.`,
  path: "/cookie-policy",
  keywords: ["cookie policy", "cookies", "tracking"],
});

export default function CookiePolicyPage() {
  const lastUpdated = "July 16, 2025";

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
        Cookie Policy
      </h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Last updated: {lastUpdated}
      </p>

      <div className="prose-content mt-8">
        <p>
          This Cookie Policy explains how {SITE_NAME} uses cookies and similar
          technologies when you visit our website.
        </p>

        <h2>What Are Cookies?</h2>
        <p>
          Cookies are small text files stored on your device when you visit a
          website. They help websites remember your preferences and understand
          how you interact with the site.
        </p>

        <h2>Types of Cookies We Use</h2>

        <h3>Essential Cookies</h3>
        <p>
          These cookies are necessary for the website to function properly.
          They include cookies that remember your cookie consent preference.
        </p>

        <h3>Analytics Cookies</h3>
        <p>
          We may use Google Analytics cookies to understand how visitors
          interact with our website. These cookies collect information
          anonymously, including the number of visitors, pages visited, and
          traffic sources.
        </p>

        <h3>Advertising Cookies</h3>
        <p>
          We use Google AdSense, which sets cookies to serve ads based on your
          prior visits to our website or other websites. These cookies enable
          Google and its partners to serve ads to you.
        </p>
        <p>Google AdSense cookies may include:</p>
        <ul>
          <li>
            <strong>__gads</strong> — Used to register what ads have been shown
            to you
          </li>
          <li>
            <strong>IDE</strong> — Used by Google DoubleClick to register and
            report user actions after viewing ads
          </li>
          <li>
            <strong>DSID</strong> — Used to identify a signed-in user on
            non-Google sites
          </li>
          <li>
            <strong>NID</strong> — Used to show Google ads in Google services
            for signed-out users
          </li>
        </ul>

        <h2>Third-Party Cookies</h2>
        <p>
          Third-party advertisers, including Google, may use cookies to serve
          ads on our site. You can opt out of personalized advertising by
          visiting:
        </p>
        <ul>
          <li>
            <a
              href="https://www.google.com/settings/ads"
              target="_blank"
              rel="noopener noreferrer"
            >
              Google Ads Settings
            </a>
          </li>
          <li>
            <a
              href="https://www.aboutads.info/choices/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Digital Advertising Alliance
            </a>
          </li>
          <li>
            <a
              href="https://www.youronlinechoices.eu/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Your Online Choices (EU)
            </a>
          </li>
        </ul>

        <h2>Managing Cookies</h2>
        <p>
          You can control and manage cookies through your browser settings.
          Most browsers allow you to:
        </p>
        <ul>
          <li>View cookies stored on your device</li>
          <li>Delete all or specific cookies</li>
          <li>Block all cookies or third-party cookies</li>
          <li>Set preferences for certain websites</li>
        </ul>
        <p>
          Please note that blocking cookies may affect the functionality of our
          website and your user experience.
        </p>

        <h2>Cookie Consent</h2>
        <p>
          When you first visit our website, we display a cookie consent banner.
          You can choose to accept or decline non-essential cookies. Your
          preference is stored locally on your device.
        </p>

        <h2>Updates to This Policy</h2>
        <p>
          We may update this Cookie Policy periodically. Check this page for
          the latest information.
        </p>

        <h2>Contact Us</h2>
        <p>
          If you have questions about our use of cookies, contact us at{" "}
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
        </p>
      </div>
    </div>
  );
}
