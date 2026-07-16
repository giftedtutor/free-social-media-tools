import type { Metadata } from "next";
import { Mail, MessageCircle } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { createMetadata } from "@/lib/metadata";
import { CONTACT_EMAIL, SITE_NAME } from "@/lib/constants";

export const metadata: Metadata = createMetadata({
  title: "Contact Us",
  description: `Get in touch with the ${SITE_NAME} team. We'd love to hear your feedback, suggestions, or questions.`,
  path: "/contact",
  keywords: ["contact cs social tools", "support", "feedback"],
});

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Contact Us
        </h1>
        <p className="mt-3 text-lg text-muted-foreground">
          Have a question or feedback? We&apos;d love to hear from you.
        </p>
      </div>

      <div className="mt-10 grid gap-6 sm:grid-cols-2">
        <Card className="text-center">
          <div className="gradient-bg mx-auto flex h-14 w-14 items-center justify-center rounded-2xl">
            <Mail className="h-7 w-7 text-white" />
          </div>
          <h2 className="mt-4 text-lg font-semibold text-foreground">Email</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            For general inquiries, support, and partnerships
          </p>
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="mt-4 inline-block text-sm font-medium text-indigo-700 underline-offset-2 hover:text-indigo-900 hover:underline"
          >
            {CONTACT_EMAIL}
          </a>
        </Card>

        <Card className="text-center">
          <div className="gradient-bg mx-auto flex h-14 w-14 items-center justify-center rounded-2xl">
            <MessageCircle className="h-7 w-7 text-white" />
          </div>
          <h2 className="mt-4 text-lg font-semibold text-foreground">
            Feedback
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Suggest new tools or report issues
          </p>
          <a
            href={`mailto:${CONTACT_EMAIL}?subject=Feedback for ${SITE_NAME}`}
            className="mt-4 inline-block text-sm font-medium text-indigo-700 underline-offset-2 hover:text-indigo-900 hover:underline"
          >
            Send Feedback
          </a>
        </Card>
      </div>

      <div className="prose-content mt-12">
        <h2>Frequently Asked Questions</h2>

        <h3>Are your tools really free?</h3>
        <p>
          Yes! All tools on {SITE_NAME} are completely free to use with no
          hidden costs or premium tiers.
        </p>

        <h3>Do I need to create an account?</h3>
        <p>
          No account is required. All tools work directly in your browser
          without any sign-up.
        </p>

        <h3>Can I suggest a new tool?</h3>
        <p>
          Absolutely! Send us an email at{" "}
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> with your
          suggestion and we&apos;ll consider adding it.
        </p>

        <h3>How do I report a bug?</h3>
        <p>
          Please email us at{" "}
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> with a
          description of the issue and steps to reproduce it.
        </p>
      </div>
    </div>
  );
}
