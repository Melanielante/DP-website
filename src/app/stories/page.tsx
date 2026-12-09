import type { Metadata } from "next";
import Link from "next/link";
import CtaBanner from "@/components/ui/CtaBanner";
import LinkCard from "@/components/ui/LinkCard";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import { flagshipPlatforms } from "@/content/programmes";
import { publishedStories } from "@/content/stories";

export const metadata: Metadata = {
  title: "Stories",
  description: "Stories and news from Desert Pasture's work with communities across Kenya.",
};

const dateFmt = new Intl.DateTimeFormat("en-KE", { day: "numeric", month: "long", year: "numeric" });

export default function StoriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Stories & news"
        title="Stories"
        intro="Real stories of the people and communities leading change, told accurately and with their consent."
      />

      <section className="section">
        <div className="container-site">
          {publishedStories.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {publishedStories.map((s) => (
                <LinkCard
                  key={s.slug}
                  href={`/stories/${s.slug}`}
                  title={s.title}
                  text={`${dateFmt.format(new Date(s.date))} · ${s.excerpt}`}
                  image={s.image?.src}
                  imageAlt={s.image?.alt}
                  linkLabel="Read story"
                />
              ))}
            </div>
          ) : (
            <div className="mx-auto max-w-2xl rounded-card border border-dashed border-teal-muted bg-teal-tint/50 p-10 text-center">
              <span className="eyebrow">Coming soon</span>
              <h2 className="text-2xl md:text-3xl">Our first stories are on their way</h2>
              <p className="mt-4 text-ink-soft">
                We&rsquo;re gathering stories from our programmes. Every story we publish is verified and shared only with
                the full, informed consent of the people in it.
              </p>
              <Link href="/contact" className="btn-outline mt-6">Have a story to share? Get in touch</Link>
            </div>
          )}
        </div>
      </section>

      <section className="section bg-surface">
        <div className="container-site">
          <SectionHeading
            eyebrow="Where our stories come from"
            title="Our flagship platforms"
            intro="Initiatives our people were running in communities before we registered as an independent organisation."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {flagshipPlatforms.map((f, i) => (
              <LinkCard
                key={f.title}
                href={`/what-we-do/${f.programme}`}
                title={f.title}
                text={f.summary}
                tone={i === 1 ? "orange" : "teal"}
              />
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        tone="orange"
        title="Be part of the next story"
        text="Your support helps write the next chapter for communities across Kenya."
        primary={{ label: "Donate", href: "/donate" }}
        secondary={{ label: "Get Involved", href: "/get-involved" }}
      />
    </>
  );
}
