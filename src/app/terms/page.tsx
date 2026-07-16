import type { Metadata } from "next";
import { createMetadata } from "@/lib/metadata";
import { CONTACT_EMAIL, SITE_NAME, SITE_URL } from "@/lib/constants";

export const metadata: Metadata = createMetadata({
  title: "Terms of Service",
  description: `Terms of Service for ${SITE_NAME}. Read our terms and conditions for using our free social media tools.`,
  path: "/terms",
  keywords: ["terms of service", "terms and conditions", "user agreement"],
});

export default function TermsPage() {
  const lastUpdated = "July 16, 2025";

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
        Terms of Service
      </h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Last updated: {lastUpdated}
      </p>

      <div className="prose-content mt-8">
        <p>
          Welcome to {SITE_NAME}. By accessing and using {SITE_URL}, you accept
          and agree to be bound by these Terms of Service. If you do not agree,
          please do not use our website.
        </p>

        <h2>1. Use of Services</h2>
        <p>
          {SITE_NAME} provides free online tools for social media content
          creation, generation, and downloading. You may use our tools for
          personal and commercial purposes, subject to these terms and
          applicable laws.
        </p>

        <h2>2. Acceptable Use</h2>
        <p>You agree NOT to use our services to:</p>
        <ul>
          <li>Download copyrighted content without authorization</li>
          <li>Violate any platform&apos;s Terms of Service (YouTube, Instagram, etc.)</li>
          <li>Engage in any illegal activity</li>
          <li>Distribute malware or harmful content</li>
          <li>Attempt to gain unauthorized access to our systems</li>
          <li>Use automated tools to scrape or overload our services</li>
          <li>Harass, abuse, or harm others</li>
        </ul>

        <h2>3. Download Tools Disclaimer</h2>
        <p>
          Our download tools (YouTube Thumbnail Downloader, Instagram Photo
          Downloader, Video Downloader) are provided for downloading content
          that you own or have explicit permission to download. You are solely
          responsible for ensuring your use complies with:
        </p>
        <ul>
          <li>Copyright laws in your jurisdiction</li>
          <li>Platform Terms of Service</li>
          <li>Content creator rights and permissions</li>
        </ul>
        <p>
          {SITE_NAME} does not host, store, or distribute any downloaded
          content. We act as a utility tool only and are not responsible for
          how you use downloaded content.
        </p>

        <h2>4. Intellectual Property</h2>
        <p>
          The {SITE_NAME} website, including its design, code, logos, and
          original content, is owned by us and protected by intellectual
          property laws. You may not copy, modify, or distribute our website
          content without permission.
        </p>
        <p>
          Content you create using our tools belongs to you. We claim no
          ownership over user-generated content.
        </p>

        <h2>5. Disclaimer of Warranties</h2>
        <p>
          Our services are provided &quot;as is&quot; and &quot;as
          available&quot; without warranties of any kind, either express or
          implied. We do not guarantee that our tools will be error-free,
          uninterrupted, or meet your specific requirements.
        </p>

        <h2>6. Limitation of Liability</h2>
        <p>
          To the maximum extent permitted by law, {SITE_NAME} shall not be
          liable for any indirect, incidental, special, consequential, or
          punitive damages arising from your use of our services, including but
          not limited to loss of data, revenue, or profits.
        </p>

        <h2>7. Third-Party Links and Services</h2>
        <p>
          Our website may contain links to third-party websites and services. We
          are not responsible for the content, privacy policies, or practices of
          any third-party sites. Google AdSense and other third-party services
          have their own terms and policies.
        </p>

        <h2>8. Advertising</h2>
        <p>
          We display advertisements through Google AdSense to support our free
          services. By using our website, you acknowledge that advertisements
          may be displayed and that we may receive compensation from ad
          impressions and clicks.
        </p>

        <h2>9. Modifications</h2>
        <p>
          We reserve the right to modify these Terms at any time. Changes will
          be effective immediately upon posting. Your continued use of our
          services after changes constitutes acceptance of the modified terms.
        </p>

        <h2>10. Termination</h2>
        <p>
          We reserve the right to terminate or restrict access to our services
          for any user who violates these terms, without prior notice.
        </p>

        <h2>11. Governing Law</h2>
        <p>
          These Terms shall be governed by and construed in accordance with
          applicable laws, without regard to conflict of law principles.
        </p>

        <h2>12. Contact</h2>
        <p>
          For questions about these Terms, contact us at{" "}
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
        </p>
      </div>
    </div>
  );
}
