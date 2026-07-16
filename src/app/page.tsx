import Link from "next/link";
import { HomeToolsGrid } from "@/components/tools/HomeToolsGrid";
import { AdUnit } from "@/components/seo/AdSense";

export default function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-indigo-50 via-white to-purple-50" />

        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-28 lg:px-8">
          <div className="text-center">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-4 py-1.5 text-sm font-medium text-indigo-800 sm:mb-6">
              Free Social Media Tools for Creators
            </div>
            <h1 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              Create, Generate & Download
              <br />
              <span className="text-indigo-700">Social Media Content</span>
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground sm:mt-6 sm:text-lg">
              Professional-grade tools to design thumbnails, generate hashtags,
              captions, bios, and download media — all free, no account required.
            </p>
            <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:mt-8 sm:flex-row sm:gap-4">
              <Link
                href="/tools/thumbnail-maker"
                className="gradient-bg inline-flex items-center gap-2 rounded-xl px-6 py-3 text-base font-semibold text-white shadow-lg shadow-indigo-500/25 transition-all hover:shadow-indigo-500/40 hover:brightness-110"
              >
                Start Creating
                <span aria-hidden="true">→</span>
              </Link>
              <Link
                href="/tools/hashtag-generator"
                className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-6 py-3 text-base font-semibold text-foreground transition-colors hover:bg-secondary"
              >
                Generate Hashtags
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="content-deferred mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-16 lg:px-8">
        <div className="text-center">
          <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            All Social Media Tools
          </h2>
          <p className="mt-2 text-base text-muted-foreground sm:mt-3 sm:text-lg">
            Everything you need to create and grow your social presence
          </p>
        </div>
        <HomeToolsGrid />
      </section>

      <section className="content-deferred mx-auto hidden max-w-7xl px-4 py-16 sm:block sm:px-6 lg:px-8">
        <div className="mx-auto mb-12 max-w-7xl">
          <AdUnit slot="home-bottom" />
        </div>
        <div className="gradient-bg relative overflow-hidden rounded-3xl px-8 py-16 text-center shadow-xl shadow-indigo-500/20 sm:px-16">
          <h2 className="relative text-3xl font-bold text-white sm:text-4xl">
            Ready to Level Up Your Content?
          </h2>
          <p className="relative mx-auto mt-4 max-w-xl text-lg text-white/95">
            Join thousands of creators using CS Free Social Media Tools to streamline their
            social media workflow.
          </p>
          <Link
            href="/tools/thumbnail-maker"
            className="relative mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-8 py-3.5 text-base font-semibold text-indigo-600 shadow-lg transition-all hover:bg-indigo-50"
          >
            Get Started Free
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
    </>
  );
}
