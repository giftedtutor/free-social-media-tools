import type { Metadata } from "next";
import { createMetadata } from "@/lib/metadata";
import { CONTACT_EMAIL, SITE_NAME } from "@/lib/constants";

export const metadata: Metadata = createMetadata({
  title: "About Us",
  description: `Learn about ${SITE_NAME} — free professional social media tools for content creators, marketers, and businesses.`,
  path: "/about",
  keywords: ["about cs social tools", "social media tools"],
});

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
        About {SITE_NAME}
      </h1>
      <div className="prose-content mt-8">
        <p>
          {SITE_NAME} is a free online platform offering professional social
          media tools for content creators, marketers, influencers, and
          businesses of all sizes. Our mission is to empower everyone to create
          stunning social media content without expensive software or technical
          skills.
        </p>

        <h2>Our Mission</h2>
        <p>
          We believe that great content creation tools should be accessible to
          everyone. That&apos;s why all our tools are completely free, require
          no sign-up, and work directly in your browser. Whether you&apos;re a
          seasoned creator or just starting out, {SITE_NAME} has the tools you
          need to succeed.
        </p>

        <h2>What We Offer</h2>
        <ul>
          <li>Thumbnail Maker — Design eye-catching thumbnails for any platform</li>
          <li>Hashtag Generator — Find the perfect hashtags for maximum reach</li>
          <li>Caption Generator — Craft engaging captions in seconds</li>
          <li>Bio Generator — Create compelling profile bios</li>
          <li>YouTube Thumbnail Downloader — Save high-quality YouTube thumbnails</li>
          <li>Instagram Photo Downloader — Download public Instagram images</li>
          <li>Video Downloader — Download videos where legally permitted</li>
          <li>Character Counter — Stay within platform character limits</li>
          <li>Text Formatter — Style text for social media bios and posts</li>
        </ul>

        <h2>Our Values</h2>
        <ul>
          <li>
            <strong>Privacy First</strong> — Your data stays in your browser. We
            don&apos;t store your content or personal information.
          </li>
          <li>
            <strong>Always Free</strong> — No hidden fees, no premium tiers, no
            credit card required.
          </li>
          <li>
            <strong>Quality Tools</strong> — Professional-grade results that
            rival paid alternatives.
          </li>
          <li>
            <strong>Legal Compliance</strong> — We promote responsible use of
            all download tools with clear legal guidelines.
          </li>
        </ul>

        <h2>Contact Us</h2>
        <p>
          Have questions, suggestions, or feedback? We&apos;d love to hear from
          you. Reach us at{" "}
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
        </p>
      </div>
    </div>
  );
}
